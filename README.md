# Moodmelt — Frontend Only
Converted from backend+frontend. No server needed. Deploy on Netlify or Vercel.

## Setup (3 steps)

### 1. Google Apps Script (Analytics + Sheets)
- Open a new Google Sheet
- Extensions → Apps Script → paste GOOGLE_APPS_SCRIPT.js (same file as before, unchanged)
- Deploy → New Deployment → Web App → Anyone → Deploy
- Copy the Web App URL
- Open `public/js/app.jsx` → find `CONFIG.sheetsWebhook` → paste URL

### 2. EmailJS
- app.jsx already has your keys pre-filled from the previous site:
  - publicKey: AXY0Z10Dk1h7V_RZP
  - serviceId: service_g9f0jef
  - templateId: template_tm3thr8
- In EmailJS dashboard → Email Templates → your template
- Replace the template HTML with the contents of `EMAILJS_TEMPLATE.html`
- Template variables used:
  {{order_number}}, {{customer_name}}, {{customer_phone}}, {{customer_email}},
  {{address}}, {{area}}, {{city}}, {{province}}, {{notes}}, {{gift_message}},
  {{items}}, {{subtotal}}, {{discount}}, {{delivery_charge}},
  {{delivery_zone}}, {{delivery_days}}, {{total}}, {{payment_method}},
  {{analytics_report}}

### 3. Deploy
- Drag the `public/` folder to Netlify Drop (netlify.com/drop)
- OR push to GitHub and connect Vercel — set publish directory to `public`

## Discount Codes (all 10% off, min order Rs.500)
AISHAW10 / SEERAT10 / ESCAPE10 / ELHEYA10 / KOMAL10
MAHNOOR10 / CHERRY10 / SIMRAH10 / HIFZAH10
