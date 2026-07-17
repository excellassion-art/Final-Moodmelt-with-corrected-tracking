// ════════════════════════════════════════════════════════════
// MOODMELT — GOOGLE APPS SCRIPT (v2 — deep engagement tracking)
// Paste this entire file into Extensions → Apps Script
// Then: Deploy → New Deployment → Web App → Anyone → Deploy
// Copy the Web App URL and give it to Claude
//
// NOTE: if you're upgrading from v1, this script auto-adds the
// new columns to your existing "Analytics" sheet — you do not
// need to delete or recreate anything.
// ════════════════════════════════════════════════════════════

const SHEET_NAME = 'Analytics';
const HEADERS = [
  'Timestamp', 'Session ID', 'Customer Name', 'Event',
  'Page', 'Product Name', 'Order Number', 'Total (Rs)',
  'Products in Cart',
  'Homepage Visits', 'Shop Visits', 'Product Visits',
  'Checkout Visits', 'Contact Visits', 'Add to Carts',
  // ── new columns (v2) ──
  'Page Journey', 'Section Times', 'Max Scroll %', 'Time on Page (s)',
  'Last Click', 'Click Count', 'Referrer', 'Device', 'UTM Source', 'UTM Campaign',
  // ── new columns (v3) ──
  'Customer Phone', 'Customer Email',
  // ── new columns (v4) ──
  'Instagram Handle'
];

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#6B4226').setFontColor('#FAF1E6');
    sheet.setFrozenRows(1);
  } else {
    // auto-migrate: add any missing headers to the right of existing ones
    const existing = sheet.getRange(1, 1, 1, sheet.getLastColumn() || 1).getValues()[0];
    HEADERS.forEach((h, i) => {
      if (existing[i] !== h) {
        sheet.getRange(1, i + 1).setValue(h).setFontWeight('bold').setBackground('#6B4226').setFontColor('#FAF1E6');
      }
    });
  }
  return sheet;
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getOrCreateSheet();
    const row = [
      new Date().toLocaleString('en-PK'),
      data.session_id || '',
      data.customer_name || 'Anonymous',
      data.event || '',
      data.page || '',
      data.product_name || '',
      data.order_number || '',
      data.total || '',
      data.products || '',
      data.page === 'homepage'  ? 1 : 0,
      data.page === 'shop'      ? 1 : 0,
      data.page === 'product'   ? 1 : 0,
      data.page === 'checkout'  ? 1 : 0,
      data.page === 'contact'   ? 1 : 0,
      data.event === 'add_to_cart' ? 1 : 0,
      // ── new columns (v2) ──
      data.journey || '',
      data.section_times || '',
      data.max_scroll_pct != null ? data.max_scroll_pct : '',
      data.time_on_page_s != null ? data.time_on_page_s : '',
      data.last_click || '',
      data.click_count != null ? data.click_count : '',
      data.referrer || '',
      data.device || '',
      data.utm_source || '',
      data.utm_campaign || '',
      // ── new columns (v3) ──
      data.customer_phone || '',
      data.customer_email || '',
      // ── new columns (v4) ──
      data.insta_handle || '',
    ];
    sheet.appendRow(row);
    return ContentService.createTextOutput(JSON.stringify({ success: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ error: err.message })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  const action = e.parameter.action;
  if (action === 'report') {
    return generateReport(parseInt(e.parameter.days) || 7);
  }
  return ContentService.createTextOutput(JSON.stringify({ status: 'Moodmelt Analytics Running (v2)' })).setMimeType(ContentService.MimeType.JSON);
}

// Parses a "home:12s | mood:8s | products:20s" string into { home: 12, mood: 8, products: 20 }
function parseSectionTimes(str) {
  const out = {};
  if (!str) return out;
  str.split('|').forEach(part => {
    const m = part.trim().match(/^([\w-]+):(\d+)s?$/);
    if (m) out[m[1]] = parseInt(m[2], 10);
  });
  return out;
}

function generateReport(days) {
  const sheet = getOrCreateSheet();
  const data = sheet.getDataRange().getValues();
  if (data.length <= 1) {
    return ContentService.createTextOutput(JSON.stringify({ report: 'No analytics data yet.' })).setMimeType(ContentService.MimeType.JSON);
  }

  const now = new Date();
  const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

  // column indices (0-based) — matches HEADERS order
  const COL = {
    ts: 0, sid: 1, name: 2, event: 3, page: 4, product: 5, orderNum: 6, total: 7, products: 8,
    journey: 15, sectionTimes: 16, maxScroll: 17, timeOnPage: 18, lastClick: 19, clickCount: 20,
    referrer: 21, device: 22, utmSource: 23, utmCampaign: 24, phone: 25, email: 26, instaHandle: 27
  };

  const sessions = {};
  const dailyStats = {};
  const sectionTotals = {};   // sectionId -> { totalSeconds, samples }
  const deviceCounts = {};    // Mobile / Desktop
  const sourceCounts = {};    // referrer domain or utm_source
  const dropOff = {};         // page -> count of "last page seen before leaving, no order"
  const rageClicks = {};      // "page | element" -> count
  const instaLeads = [];      // { name, handle, journey }

  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const timestamp = new Date(row[COL.ts]);
    if (timestamp < cutoff) continue;

    const sessionId = row[COL.sid] || 'unknown';
    const custName  = row[COL.name] || 'Anonymous';
    const event     = row[COL.event];
    const page      = row[COL.page];
    const product   = row[COL.product];
    const products  = row[COL.products];
    const journey   = row[COL.journey];
    const sectionTimes = row[COL.sectionTimes];
    const maxScroll = row[COL.maxScroll];
    const timeOnPage = row[COL.timeOnPage];
    const lastClick = row[COL.lastClick];
    const referrer  = row[COL.referrer];
    const device    = row[COL.device];
    const utmSource = row[COL.utmSource];
    const phone     = row[COL.phone];
    const email     = row[COL.email];
    const instaHandle = row[COL.instaHandle];

    // Daily stats
    const dayKey = timestamp.toLocaleDateString('en-PK', { day: '2-digit', month: 'short' });
    if (!dailyStats[dayKey]) dailyStats[dayKey] = { visits: 0, carts: 0, orders: 0 };
    if (event === 'visit')       dailyStats[dayKey].visits++;
    if (event === 'add_to_cart') dailyStats[dayKey].carts++;
    if (event === 'order')       dailyStats[dayKey].orders++;

    // Device / source breakdown
    if (device) deviceCounts[device] = (deviceCounts[device] || 0) + 1;
    const source = utmSource || (referrer ? (referrer.replace(/^https?:\/\//, '').split('/')[0]) : 'direct');
    if (event === 'visit') sourceCounts[source] = (sourceCounts[source] || 0) + 1;

    // Rage clicks
    if (event === 'rage_click') {
      const key = `${page} | ${lastClick || 'unknown element'}`;
      rageClicks[key] = (rageClicks[key] || 0) + 1;
    }

    // Instagram handles collected via the Meta-ad popup
    if (event === 'insta_lead' && instaHandle) {
      instaLeads.push({ name: custName, handle: instaHandle, journey: journey || '' });
    }

    // Section dwell times (from 'engagement' rows)
    if (event === 'engagement' && sectionTimes) {
      const parsed = parseSectionTimes(sectionTimes);
      Object.entries(parsed).forEach(([sec, secs]) => {
        if (!sectionTotals[sec]) sectionTotals[sec] = { total: 0, samples: 0 };
        sectionTotals[sec].total += secs;
        sectionTotals[sec].samples++;
      });
    }

    // Per-session stats
    if (!sessions[sessionId]) {
      sessions[sessionId] = {
        name: custName, homepage: 0, shop: 0, product: 0,
        checkout: 0, contact: 0, totalVisits: 0, carts: 0, products: new Set(),
        placedOrder: false, lastPage: '', lastJourney: '', maxScrollSeen: 0, lastActivity: timestamp,
        leadCaptured: false, phone: '', email: ''
      };
    }
    const s = sessions[sessionId];
    if (custName !== 'Anonymous') s.name = custName;
    if (phone) s.phone = phone;
    if (email) s.email = email;
    if ((event === 'checkout_started' || event === 'cart_reminder_lead') && phone) {
      s.leadCaptured = true;
      s.leadSource = event === 'checkout_started' ? 'Checkout form' : 'Cart reminder popup';
      if (products) s.leadProducts = products;
    }
    if (timestamp >= s.lastActivity) {
      s.lastActivity = timestamp;
      if (page) s.lastPage = page;
      if (journey) s.lastJourney = journey;
    }
    if (typeof maxScroll === 'number' && maxScroll > s.maxScrollSeen) s.maxScrollSeen = maxScroll;
    if (event === 'visit') {
      s.totalVisits++;
      if (page === 'homepage') s.homepage++;
      else if (page === 'shop')     s.shop++;
      else if (page === 'product')  s.product++;
      else if (page === 'checkout') s.checkout++;
      else if (page === 'contact')  s.contact++;
    }
    if (event === 'add_to_cart') { s.carts++; if (product) s.products.add(product); }
    if (event === 'order') {
      s.placedOrder = true;
      s.orderJourney = journey || s.lastJourney;
      if (products) products.split(',').forEach(p => s.products.add(p.trim()));
    }
  }

  // Drop-off: for sessions that never ordered, count where their journey ended
  Object.values(sessions).forEach(s => {
    if (!s.placedOrder && s.lastPage) {
      dropOff[s.lastPage] = (dropOff[s.lastPage] || 0) + 1;
    }
  });

  // ── Build report string ──
  let report = `LAST ${days} DAYS — ALL VISITORS\n`;
  report += '─'.repeat(60) + '\n';

  let anonCount = 0;
  Object.entries(sessions).forEach(([sid, s]) => {
    const displayName = s.name === 'Anonymous' ? `Anonymous #${++anonCount}` : s.name;
    const total = s.totalVisits || 1;
    const homeP     = Math.round((s.homepage  / total) * 100);
    const shopP     = Math.round((s.shop      / total) * 100);
    const productP  = Math.round((s.product   / total) * 100);
    const checkoutP = Math.round((s.checkout  / total) * 100);
    const contactP  = Math.round((s.contact   / total) * 100);
    const prodList  = s.products.size > 0 ? [...s.products].join(', ') : '—';

    report += `${displayName}${s.placedOrder ? ' [BOUGHT]' : ''}\n`;
    report += `  Visits: ${s.totalVisits} | Home: ${homeP}% | Shop: ${shopP}% | Product: ${productP}% | Checkout: ${checkoutP}% | Contact: ${contactP}%\n`;
    report += `  Add to Carts: ${s.carts} | Products: ${prodList}\n`;
    report += `  Max scroll reached: ${s.maxScrollSeen}%\n`;
    if (s.placedOrder && s.orderJourney) {
      report += `  Journey before buying: ${s.orderJourney}\n`;
    } else if (s.lastJourney) {
      report += `  Journey so far (dropped off at "${s.lastPage}"): ${s.lastJourney}\n`;
    }
    report += '─'.repeat(60) + '\n';
  });

  // Daily summary
  report += '\nDAY-BY-DAY SUMMARY\n';
  report += '─'.repeat(40) + '\n';
  Object.entries(dailyStats).forEach(([day, stats]) => {
    report += `${day} | Visits: ${stats.visits} | Carts: ${stats.carts} | Orders: ${stats.orders}\n`;
  });

  // Page breakdown totals
  let totalVisits = 0, homeTotal = 0, shopTotal = 0, productTotal = 0, checkoutTotal = 0, contactTotal = 0;
  Object.values(sessions).forEach(s => {
    totalVisits  += s.totalVisits;
    homeTotal    += s.homepage;
    shopTotal    += s.shop;
    productTotal += s.product;
    checkoutTotal+= s.checkout;
    contactTotal += s.contact;
  });

  if (totalVisits > 0) {
    report += '\nPAGE BREAKDOWN (overall)\n';
    report += '─'.repeat(40) + '\n';
    report += `Homepage:      ${Math.round((homeTotal     / totalVisits) * 100)}%\n`;
    report += `Shop:          ${Math.round((shopTotal     / totalVisits) * 100)}%\n`;
    report += `Product Pages: ${Math.round((productTotal  / totalVisits) * 100)}%\n`;
    report += `Checkout:      ${Math.round((checkoutTotal / totalVisits) * 100)}%\n`;
    report += `Contact:       ${Math.round((contactTotal  / totalVisits) * 100)}%\n`;
    report += `\nTotal Visits: ${totalVisits} | Total Sessions: ${Object.keys(sessions).length}\n`;
  }

  // Section dwell-time averages (homepage sections etc.)
  const secEntries = Object.entries(sectionTotals);
  if (secEntries.length) {
    report += '\nAVERAGE TIME SPENT PER SECTION\n';
    report += '─'.repeat(40) + '\n';
    secEntries
      .sort((a, b) => (b[1].total / b[1].samples) - (a[1].total / a[1].samples))
      .forEach(([sec, v]) => {
        report += `${sec}: avg ${(v.total / v.samples).toFixed(1)}s (from ${v.samples} visits)\n`;
      });
  }

  // Where visitors are dropping off (last page seen before leaving, no purchase)
  const dropEntries = Object.entries(dropOff);
  if (dropEntries.length) {
    report += '\nWHERE NON-BUYERS STOP / DROP OFF\n';
    report += '─'.repeat(40) + '\n';
    dropEntries.sort((a, b) => b[1] - a[1]).forEach(([page, count]) => {
      report += `${page}: ${count} sessions ended here without ordering\n`;
    });
  }

  // Abandoned leads — people who gave a real phone number (via checkout form or
  // the cart-reminder popup) but never completed the order. Your recovery contact list.
  const abandonedLeads = Object.values(sessions).filter(s => s.leadCaptured && !s.placedOrder && s.phone);
  if (abandonedLeads.length) {
    report += '\nABANDONED — CONTACT THESE PEOPLE\n';
    report += '─'.repeat(40) + '\n';
    abandonedLeads.forEach(s => {
      report += `${s.name || 'Unknown'} | ${s.phone}${s.email ? ' | ' + s.email : ''} | via ${s.leadSource}\n`;
      if (s.leadProducts) report += `  Wanted: ${s.leadProducts}\n`;
    });
  }

  // Instagram handles collected from Meta-ad visitors (self-reported, unverified)
  if (instaLeads.length) {
    report += '\nINSTAGRAM HANDLES COLLECTED (from Meta ad visitors)\n';
    report += '─'.repeat(40) + '\n';
    instaLeads.forEach(l => {
      report += `@${l.handle.replace(/^@/, '')}${l.name && l.name !== 'Anonymous' ? ' (' + l.name + ')' : ''}\n`;
    });
  }

  // Rage / dead clicks — repeated rapid clicks on the same spot, usually a stuck
  // or broken UI element. Worth fixing whatever shows up here most.
  const rageEntries = Object.entries(rageClicks);
  if (rageEntries.length) {
    report += '\nRAGE / DEAD CLICKS (possible broken UI)\n';
    report += '─'.repeat(40) + '\n';
    rageEntries.sort((a, b) => b[1] - a[1]).forEach(([key, count]) => {
      report += `${key}: ${count} rage-click event(s)\n`;
    });
  }

  // Device breakdown
  const deviceEntries = Object.entries(deviceCounts);
  if (deviceEntries.length) {
    report += '\nDEVICE BREAKDOWN\n';
    report += '─'.repeat(40) + '\n';
    deviceEntries.forEach(([d, c]) => { report += `${d}: ${c}\n`; });
  }

  // Traffic source breakdown
  const sourceEntries = Object.entries(sourceCounts);
  if (sourceEntries.length) {
    report += '\nTRAFFIC SOURCE BREAKDOWN\n';
    report += '─'.repeat(40) + '\n';
    sourceEntries.sort((a, b) => b[1] - a[1]).forEach(([src, c]) => { report += `${src}: ${c} visits\n`; });
  }

  return ContentService.createTextOutput(JSON.stringify({ report })).setMimeType(ContentService.MimeType.JSON);
}
