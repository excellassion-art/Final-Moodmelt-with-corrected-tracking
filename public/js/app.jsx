// ── MOODMELT — FRONTEND ONLY (converted from backend+frontend) ────────────
// No backend. No server. Works on Netlify/Vercel.
// Orders → EmailJS | Analytics → Google Sheets webhook
// ─────────────────────────────────────────────────────────────────────────

const { useState, useEffect, useRef, useCallback, createContext, useContext } = React;

// ── CONFIG ────────────────────────────────────────────────────────────────
const CONFIG = {
  emailjs: {
    publicKey:  'ibUmChzhXWsoXY8Z2',
    serviceId:  'service_asuyrpf',
    templateId: 'template_8889s0r',
    toEmail:    'moodmeltteam@gmail.com',
  },
  sheetsWebhook: 'https://script.google.com/macros/s/AKfycbwMyZG8ZjzZ5PO2bOYMwmei8j60-QqipJgjCfIm5gUwU2b6YkOcPbGzfU8VoEofmRa0/exec',
  whatsapp: '923323503023',
  whatsappOnline: '923092428376',
  instagram: 'moodmelt_official',
};

// ── HARDCODED DATA (extracted from database) ──────────────────────────────

const HERO_SLIDES = [
  '/uploads/sections/1777390553821-809991.jpg',
  '/uploads/sections/1777390936536-940468.jpg',
  '/uploads/sections/1777391302759-577136.jpg',
];

const PRODUCTS = [
  { id: 7,  name: 'Classic Fudge',            slug: 'classic-fudge-single',          variant: 'Single Brownie', type: 'single', pieces: 1, price: 225,  emoji: '🍫', badge: 'Bestseller',          mood: ['craving'],           short_desc: 'Dense & rich. Pure fudge perfection.',                              description: "Can't commit to a box? Start with one. Our Classic Fudge single brownie is dense, fudgy, and rich at its core — the perfect introduction to Moodmelt or your go-to treat when one is simply enough. Freshly baked, wrapped with love.",  ingredients: 'Dark chocolate, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 1, images: ['/uploads/products/1777373862040-475449.jpeg','/uploads/products/1777373862046-352624.jpeg'] },
  { id: 8,  name: 'Classic Fudge Box',         slug: 'classic-fudge-box4',            variant: '4-Piece Box',    type: 'box',    pieces: 4, price: 900,  emoji: '🎁', badge: 'Popular',              mood: ['happy'],             short_desc: 'Deep, rich, and timeless.',                                          description: 'Our signature Classic Fudge brownie is where it all begins. Dense, dark, and impossibly rich — this is the brownie that started Moodmelt. Every bite delivers a smooth, fudgy center that melts the moment it hits your tongue.',        ingredients: 'Dark chocolate, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777374294230-856524.png','/uploads/products/1777374304878-787905.jpeg','/uploads/products/1777374308173-566593.jpeg'] },
  { id: 9,  name: 'Classic Fudge Box',         slug: 'classic-fudge-box6',            variant: '6-Piece Box',    type: 'box',    pieces: 6, price: 1350, emoji: '🎁', badge: 'Best Value',           mood: ['gifting'],           short_desc: 'Deep, rich, and timeless.',                                          description: 'Our signature Classic Fudge brownie is where it all begins. Six brownies in our premium gift box. The ultimate Moodmelt experience.',                                                                                                   ingredients: 'Dark chocolate, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777374470885-811796.png','/uploads/products/1777374484756-642654.jpeg','/uploads/products/1777374489027-8167.jpeg'] },
  { id: 10, name: 'Choco Burst',               slug: 'choco-burst-single',            variant: 'Single Brownie', type: 'single', pieces: 1, price: 250,  emoji: '🍪', badge: 'New Fave',             mood: ['stressed'],          short_desc: 'One brownie. Maximum chocolate. Zero regrets.',                      description: 'This is your emergency chocolate fix in brownie form. The Choco Burst single is loaded with dark chocolate chunks baked into a dense, fudgy base — intense, gooey, and completely satisfying.',                                          ingredients: 'Dark chocolate, dark chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777374590996-586368.jpeg','/uploads/products/1777374591008-683027.jpeg'] },
  { id: 11, name: 'Choco Burst Box',           slug: 'choco-burst-box4',              variant: '4-Piece Box',    type: 'box',    pieces: 4, price: 1000, emoji: '🎁', badge: 'Fan Pick',             mood: ['craving'],           short_desc: 'Intense, gooey, and loaded with dark chocolate chunks.',             description: 'Choco Burst is for those who believe more chocolate is always the answer. Built on our classic fudge base and packed with extra dark chocolate chunks throughout.',                                                                     ingredients: 'Dark chocolate, dark chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777394820813-400817.jpg','/uploads/products/1777394824206-682434.jpeg','/uploads/products/1777394824210-706137.jpeg'] },
  { id: 12, name: 'Choco Burst Box',           slug: 'choco-burst-box6',              variant: '6-Piece Box',    type: 'box',    pieces: 6, price: 1500, emoji: '🎁', badge: 'Best Value',           mood: ['happy'],             short_desc: 'Intense, gooey, and loaded with dark chocolate chunks.',             description: 'Choco Burst is for those who believe more chocolate is always the answer. Six Choco Burst brownies for the chocolate lover who means business.',                                                                                      ingredients: 'Dark chocolate, dark chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777394979094-891139.jpg','/uploads/products/1777394984870-900342.jpeg','/uploads/products/1777394984874-24238.jpeg'] },
  { id: 13, name: 'Ivory Indulgence',          slug: 'ivory-indulgence',              variant: 'Single Brownie', type: 'single', pieces: 1, price: 250,  emoji: '🍫', badge: 'Whitish',              mood: ['craving'],           short_desc: 'Rich brownie base meets creamy white chocolate bliss.',              description: 'Treat yourself to something a little fancy. The Ivory Indulgence single brownie is fudgy and deep, with generous white chocolate chunks that melt into pools of sweetness.',                                                             ingredients: 'Dark chocolate base, white chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777395135073-588647.jpeg','/uploads/products/1777395139477-140781.jpeg','/uploads/products/1777395146389-924565.jpeg'] },
  { id: 14, name: 'Ivory Indulgence',          slug: 'ivory-indulgence-4pcs',         variant: '4-Piece Box',    type: 'box',    pieces: 4, price: 1000, emoji: '🍫', badge: 'Fan Pick',             mood: ['happy'],             short_desc: 'Smooth, velvety, and luxuriously sweet white chocolate.',           description: 'Ivory Indulgence is a love letter to white chocolate. Creamy white chocolate chunks are folded generously into a rich brownie base, creating a silky-sweet contrast that feels almost decadent.',                                       ingredients: 'Dark chocolate base, white chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777395516591-110303.jpg','/uploads/products/1777395551574-967587.jpeg','/uploads/products/1777395551577-378432.jpeg','/uploads/products/1777395556037-621470.jpeg'] },
  { id: 15, name: 'Ivory Indulgence',          slug: 'ivory-indulgence-6pcs',         variant: '6-Piece Box',    type: 'box',    pieces: 6, price: 1500, emoji: '🍫', badge: null,                  mood: ['gifting'],           short_desc: 'Smooth, velvety, and luxuriously sweet white chocolate.',           description: 'Ivory Indulgence is a love letter to white chocolate. Creamy white chocolate chunks in our premium gift box.',                                                                                                                         ingredients: 'Dark chocolate base, white chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777395646830-852643.jpg','/uploads/products/1777395651390-110726.jpeg','/uploads/products/1777395655775-35837.jpeg','/uploads/products/1777395655777-436154.jpeg'] },
  { id: 16, name: 'Milk Decadence',            slug: 'milk-decadence',                variant: 'Single Brownie', type: 'single', pieces: 1, price: 250,  emoji: '🍫', badge: null,                  mood: ['stressed'],          short_desc: 'Creamy milk chocolate in every perfect bite.',                       description: 'The Milk Decadence single brownie is fudgy, rich, and studded with creamy milk chocolate chunks that make every bite feel like a warm hug. Classic comfort, elevated.',                                                                ingredients: 'Dark chocolate base, milk chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 1, images: ['/uploads/products/1777395775087-519392.jpeg','/uploads/products/1777395780095-347724.jpeg','/uploads/products/1777395780097-206559.jpeg'] },
  { id: 17, name: 'Milk Decadence',            slug: 'milk-decadence-4pcs',           variant: '4-Piece Box',    type: 'box',    pieces: 4, price: 1000, emoji: '🍫', badge: 'Best Milky',           mood: ['happy'],             short_desc: 'Rich, creamy, and perfectly balanced milk chocolate.',               description: 'Milk Decadence is the crowd-pleaser — and proud of it. Extra milk chocolate chunks folded into our fudge brownie base, delivering that smooth, creamy sweetness everyone loves.',                                                       ingredients: 'Dark chocolate base, milk chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777395843645-589399.jpg','/uploads/products/1777395848726-147438.jpeg','/uploads/products/1777395853799-204486.jpeg','/uploads/products/1777395853802-29508.jpeg'] },
  { id: 18, name: 'Milk Decadence',            slug: 'milk-decadence-6pcs',           variant: '6-Piece Box',    type: 'box',    pieces: 6, price: 1500, emoji: '🍫', badge: 'Milky For Family',    mood: ['gifting'],           short_desc: 'Rich, creamy, and perfectly balanced milk chocolate.',               description: 'Milk Decadence is the crowd-pleaser. Rich without being overpowering, comforting without being boring. Six pieces in a premium box.',                                                                                                  ingredients: 'Dark chocolate base, milk chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777396059039-491486.jpg','/uploads/products/1777396062406-356195.jpeg','/uploads/products/1777396069190-307572.jpeg','/uploads/products/1777396069192-995710.jpeg'] },
  { id: 19, name: 'Midnight Ivory Fusion',     slug: 'midnight-ivory-fusion',         variant: 'Single Brownie', type: 'single', pieces: 1, price: 275,  emoji: '🍫', badge: 'Dark+white',           mood: ['craving'],           short_desc: 'Dark meets white in the most delicious way possible.',               description: 'One brownie, two chocolate worlds. The Midnight Ivory Fusion single is layered with dark and white chocolate for a contrast that\'s bold, beautiful, and completely addictive.',                                                        ingredients: 'Dark chocolate, white chocolate chunks, dark chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777396285574-350286.jpg','/uploads/products/1777396285592-801813.jpg'] },
  { id: 20, name: 'Midnight Ivory Fusion',     slug: 'midnight-ivory-fusion-4pcs',    variant: '4-Piece Box',    type: 'box',    pieces: 4, price: 1100, emoji: '🍫', badge: null,                  mood: ['happy'],             short_desc: 'Bold dark and smooth white chocolate — layered and finished on top.', description: 'Midnight Ivory Fusion is drama in brownie form. Deep, intense dark chocolate forms the base while silky white chocolate is woven inside and crowned generously on top.',                                                                ingredients: 'Dark chocolate, white chocolate chunks, dark chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777396404134-767142.jpg','/uploads/products/1777396409030-649570.jpg','/uploads/products/1777396409032-869688.jpg'] },
  { id: 21, name: 'Midnight Ivory Fusion',     slug: 'midnight-ivory-fusion-6pcs',    variant: '6-Piece Box',    type: 'box',    pieces: 6, price: 1650, emoji: '🍫', badge: 'Best For Family',     mood: ['gifting'],           short_desc: 'Bold dark and smooth white chocolate — layered and finished on top.', description: 'Midnight Ivory Fusion is drama in brownie form. Six pieces of our bold dark and white chocolate masterpiece.',                                                                                                                        ingredients: 'Dark chocolate, white chocolate chunks, dark chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777396528166-588809.jpg','/uploads/products/1777396700747-575539.jpg','/uploads/products/1777396700756-714055.jpg'] },
  { id: 22, name: 'Velvet Duo Bliss',          slug: 'velvet-duo-bliss',              variant: 'Single Brownie', type: 'single', pieces: 1, price: 275,  emoji: '🍫', badge: null,                  mood: ['stressed'],          short_desc: 'Silky milk and white chocolate melting together in one bite.',       description: 'This is your moment of calm in brownie form. Velvet Duo Bliss single brownie pairs creamy milk chocolate with delicate white chocolate for a harmony that\'s smooth, sweet, and completely soothing.',                                 ingredients: 'Dark chocolate base, milk chocolate chunks, white chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777396816663-819031.jpeg','/uploads/products/1777396816674-194659.jpeg'] },
  { id: 23, name: 'Velvet Duo Bliss',          slug: 'velvet-duo-bliss-4pcs',         variant: '4-Piece Box',    type: 'box',    pieces: 4, price: 1100, emoji: '🍫', badge: 'Perfect Milkish',     mood: ['happy'],             short_desc: 'Creamy milk and delicate white chocolate in silky harmony.',         description: 'Velvet Duo Bliss is softer, creamier, and sweeter than you expect. Milk chocolate and white chocolate come together in a gentle, silky fusion that layers warmth with sweetness.',                                                     ingredients: 'Dark chocolate base, milk chocolate chunks, white chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777396935221-575087.jpg','/uploads/products/1777396940198-332267.jpeg','/uploads/products/1777396940203-218312.jpeg'] },
  { id: 24, name: 'Velvet Duo Bliss',          slug: 'velvet-duo-bliss-6pcs',         variant: '6-Piece Box',    type: 'box',    pieces: 6, price: 1650, emoji: '🍫', badge: 'Family Only',         mood: ['gifting'],           short_desc: 'Creamy milk and delicate white chocolate in silky harmony.',         description: 'Velvet Duo Bliss is softer, creamier, and sweeter than you expect. Six pieces of smooth, melting bliss from start to finish.',                                                                                                       ingredients: 'Dark chocolate base, milk chocolate chunks, white chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777397056637-491622.jpg','/uploads/products/1777397061709-873531.jpeg','/uploads/products/1777397061711-529189.jpeg'] },
  { id: 25, name: 'Classic Cocoa Harmony',     slug: 'classic-cocoa-harmony',         variant: 'Single Brownie', type: 'single', pieces: 1, price: 275,  emoji: '🍫', badge: 'Dark+Milk',           mood: ['craving'],           short_desc: 'The timeless duo of dark and milk chocolate, perfected.',            description: 'Two chocolates, one perfect brownie. Classic Cocoa Harmony single brings together the boldness of dark chocolate and the creaminess of milk chocolate for a richness that hits every note.',                                            ingredients: 'Dark chocolate, milk chocolate chunks, dark chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777397173989-562663.jpeg','/uploads/products/1777397178371-657385.jpeg'] },
  { id: 26, name: 'Classic Cocoa Harmony',     slug: 'classic-cocoa-harmony-4pcs',    variant: '4-Piece Box',    type: 'box',    pieces: 4, price: 1100, emoji: '🍫', badge: 'Couple Loves',        mood: ['happy'],             short_desc: 'Bold dark and smooth milk chocolate — rich in every bite.',          description: 'Classic Cocoa Harmony is the double chocolate done right. Bold dark chocolate meets smooth, creamy milk chocolate in a pairing perfected for maximum richness.',                                                                       ingredients: 'Dark chocolate, milk chocolate chunks, dark chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777397267867-668717.jpg','/uploads/products/1777397324171-919598.jpeg','/uploads/products/1777397328388-614774.jpeg'] },
  { id: 27, name: 'Classic Cocoa Harmony',     slug: 'classic-cocoa-harmony-6pcs',    variant: '6-Piece Box',    type: 'box',    pieces: 6, price: 1650, emoji: '🍫', badge: 'Darkish For Family',  mood: ['gifting'],           short_desc: 'Bold dark and smooth milk chocolate — rich in every bite.',          description: 'Classic Cocoa Harmony is the double chocolate done right. Six pieces of timeless, satisfying, unapologetically chocolatey goodness.',                                                                                                 ingredients: 'Dark chocolate, milk chocolate chunks, dark chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777397418955-253894.jpg','/uploads/products/1777397423308-724271.jpeg','/uploads/products/1777397423310-961574.jpeg'] },
  { id: 28, name: 'Triple Chocolate Royale',   slug: 'triple-chocolate-royale',       variant: 'Single Brownie', type: 'single', pieces: 1, price: 300,  emoji: '🍫', badge: 'Triple Taste',        mood: ['craving'],           short_desc: 'All three chocolates. One legendary brownie.',                       description: 'Why choose when you can have it all? The Triple Chocolate Royale single brownie packs dark, milk, and white chocolate into one impossibly indulgent bite.',                                                                             ingredients: 'Dark chocolate, milk chocolate chunks, white chocolate chunks, mixed chocolate topping, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777397590946-931427.jpeg','/uploads/products/1777397596754-786973.jpeg','/uploads/products/1777397599778-221337.jpeg'] },
  { id: 29, name: 'Triple Chocolate Royale',   slug: 'triple-chocolate-royale-4pcs',  variant: '4-Piece Box',    type: 'box',    pieces: 4, price: 1200, emoji: '🍫', badge: 'Unforgettable Taste', mood: ['happy','stressed'],  short_desc: 'The ultimate trio — dark, milk, and white chocolate in every bite.', description: 'This is the one. Triple Chocolate Royale is Moodmelt\'s crown jewel — a luxurious blend of dark, milk, and white chocolate infused within and crowned generously on top.',                                                            ingredients: 'Dark chocolate, milk chocolate chunks, white chocolate chunks, dark chocolate topping, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777397799291-269664.jpg','/uploads/products/1777397804979-732615.jpeg','/uploads/products/1777397804982-6790.jpeg','/uploads/products/1777397804985-58464.jpeg'] },
  { id: 30, name: 'Triple Chocolate Royale',   slug: 'triple-chocolate-royale-6pcs',  variant: '6-Piece Box',    type: 'box',    pieces: 6, price: 1800, emoji: '🍫', badge: 'Moodmelting',         mood: ['gifting'],           short_desc: 'The ultimate trio — dark, milk, and white chocolate in every bite.', description: 'This is the one. Triple Chocolate Royale is Moodmelt\'s crown jewel. Save it for when only the best will do. Six-piece family box.',                                                                                                  ingredients: 'Dark chocolate, milk chocolate chunks, white chocolate chunks, dark chocolate topping, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777397925777-296086.jpg','/uploads/products/1777397931058-593959.jpeg','/uploads/products/1777397931060-818946.jpeg','/uploads/products/1777397931063-324547.jpeg'] },
  { id: 31, name: 'Walnut Noir',               slug: 'wallnut-noir',                  variant: 'Single Brownie', type: 'single', pieces: 1, price: 350,  emoji: '🍫', badge: 'Walnut Fun',          mood: ['stressed'],          short_desc: 'Bold dark chocolate, crowned with premium walnuts.',                 description: 'Walnut Noir single is dense, fudgy, and loaded with crunchy whole walnuts baked in and piled on top. The contrast of rich dark chocolate and bold walnuts makes every bite feel deeply satisfying.',                                  ingredients: 'Dark chocolate, premium walnuts (inside + topping), unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 1, images: ['/uploads/products/1777399499749-658189.jpeg','/uploads/products/1777399506012-124432.jpeg','/uploads/products/1777399506014-970369.jpeg'] },
  { id: 32, name: 'Walnut Noir',               slug: 'wallnut-noir-4pcs',             variant: '4-Piece Box',    type: 'box',    pieces: 4, price: 1400, emoji: '🍫', badge: 'Best For Couples',    mood: ['happy'],             short_desc: 'Rich dark chocolate meets bold, earthy walnuts — intensely satisfying.', description: 'Walnut Noir is for those who like their indulgence with character. Premium whole walnuts folded in and crowned on top, adding a bold crunch that cuts through the richness of dark chocolate.',                                     ingredients: 'Dark chocolate, premium whole walnuts (inside + topping), unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777399917882-563866.jpg','/uploads/products/1777399994226-83342.jpeg','/uploads/products/1777399994228-117235.jpeg','/uploads/products/1777399994231-24913.jpeg'] },
  { id: 33, name: 'Walnut Noir',               slug: 'wallnut-noir-6pcs',             variant: '6-Piece Box',    type: 'box',    pieces: 6, price: 2100, emoji: '🍫', badge: 'Winter Favourite',    mood: ['gifting'],           short_desc: 'Rich dark chocolate meets bold, earthy walnuts — intensely satisfying.', description: 'Walnut Noir is for those who like their indulgence with character. Six pieces for the family who appreciates sophistication in every bite.',                                                                                       ingredients: 'Dark chocolate, premium whole walnuts (inside + topping), unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777400224409-364541.jpg','/uploads/products/1777400230121-250686.jpeg','/uploads/products/1777400230123-767664.jpeg','/uploads/products/1777400230126-273471.jpeg'] },
  { id: 34, name: 'Golden Hazel Royale',       slug: 'golden-hazel-royale',           variant: 'Single Brownie', type: 'single', pieces: 1, price: 400,  emoji: '🍫', badge: null,                  mood: ['craving'],           short_desc: 'Toasted hazelnuts nestled in a rich, fudgy brownie — pure luxury.',  description: 'Golden Hazel Royale single brownie is warm, nutty, and deeply rich — with toasted hazelnuts baked inside and generously placed on top. Treat yourself like royalty, one bite at a time.',                                             ingredients: 'Dark chocolate, premium toasted hazelnuts (inside + topping), unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777500001001-hazel-single-1.jpeg','/uploads/products/1777500001002-hazel-single-2.jpeg'] },
  { id: 35, name: 'Golden Hazel Royale',       slug: 'golden-hazel-royale-4pcs',      variant: '4-Piece Box',    type: 'box',    pieces: 4, price: 1600, emoji: '🍫', badge: 'Best For Couples',    mood: ['happy'],             short_desc: 'Velvety brownie base with toasted hazelnuts — the flavour of luxury.', description: 'Golden Hazel Royale draws inspiration from the world\'s most beloved chocolate-hazelnut pairing. Premium toasted hazelnuts folded into our fudge base and layered on top.',                                                         ingredients: 'Dark chocolate, premium toasted hazelnuts (inside + topping), unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777500002002-hazel-4pcs-2.jpg','/uploads/products/1777500002001-hazel-4pcs-box.jpeg','/uploads/products/1777500002003-hazel-4pcs-3.jpeg'] },
  { id: 36, name: 'Golden Hazel Royale',       slug: 'golden-hazel-royale-6pcs',      variant: '6-Piece Box',    type: 'box',    pieces: 6, price: 2400, emoji: '🍫', badge: 'Best For Family',     mood: ['gifting'],           short_desc: 'Velvety brownie base with toasted hazelnuts — the flavour of luxury.', description: 'Golden Hazel Royale is buttery, aromatic, and impossibly smooth. Six pieces that feel like a gift every single time.',                                                                                                              ingredients: 'Dark chocolate, premium toasted hazelnuts (inside + topping), unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777500003001-hazel-6pcs-box.jpg','/uploads/products/1777500003002-hazel-6pcs-2.jpeg','/uploads/products/1777500003003-hazel-6pcs-3.jpeg'] },
  { id: 37, name: 'Cashew Velvet Elite',       slug: 'cashew-velvet-elite',           variant: 'Single Brownie', type: 'single', pieces: 1, price: 350,  emoji: '🍫', badge: 'Cashew Fan',          mood: ['happy'],             short_desc: 'Buttery whole cashews in a silky, fudgy brownie — effortlessly elegant.', description: 'The Cashew Velvet Elite single brownie doesn\'t shout — it simply delivers. Premium whole cashews baked inside and placed on top bring a creamy, buttery softness paired with the fudge base.',                                   ingredients: 'Dark chocolate, premium cashews (inside + topping), unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777500004001-cashew-single-1.jpeg','/uploads/products/1777500004002-cashew-single-2.jpeg','/uploads/products/1777500004003-cashew-single-3.jpeg'] },
  { id: 38, name: 'Cashew Velvet Elite',       slug: 'cashew-velvet-elite-4pcs',      variant: '4-Piece Box',    type: 'box',    pieces: 4, price: 1400, emoji: '🍫', badge: null,                  mood: ['craving'],           short_desc: 'Silky brownie loaded with buttery cashews — rich, creamy, impossibly elegant.', description: 'Cashew Velvet Elite is the most refined brownie on the menu. Premium whole cashews folded into our soft fudge base and arranged beautifully on top. For when ordinary simply won\'t do.',                                         ingredients: 'Dark chocolate, premium whole cashews (inside + topping), unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777500005001-cashew-4pcs-box.jpg','/uploads/products/1777500005002-cashew-4pcs-2.jpeg','/uploads/products/1777500005003-cashew-4pcs-3.jpeg','/uploads/products/1777500005004-cashew-4pcs-4.jpeg'] },
  { id: 39, name: 'Cashew Velvet Elite',       slug: 'cashew-velvet-elite-6pcs',      variant: '6-Piece Box',    type: 'box',    pieces: 6, price: 2100, emoji: '🍫', badge: 'Winter Family Treat', mood: ['gifting'],           short_desc: 'Silky brownie loaded with buttery cashews — rich, creamy, impossibly elegant.', description: 'Cashew Velvet Elite is the most refined brownie on the menu. Six pieces of pure elegance — for when ordinary simply won\'t do.',                                                                                                    ingredients: 'Dark chocolate, premium whole cashews (inside + topping), unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.', is_featured: 0, images: ['/uploads/products/1777500006001-cashew-6pcs-box.jpg','/uploads/products/1777500006002-cashew-6pcs-2.jpeg','/uploads/products/1777500006003-cashew-6pcs-3.jpeg','/uploads/products/1777500006004-cashew-6pcs-4.jpeg'] },
];

const REVIEWS = [
  { id: 15, customer_name: 'Mrs. Rizwan',       customer_city: 'Karachi',    rating: 5, review_text: "It was tasty delicious, bht bht maze ki thi brownies, I am a fan of your brownies", image_url: null, video_url: null },
  { id: 13, customer_name: 'Ruqayya',           customer_city: 'Karachi',    rating: 5, review_text: "Taste is amazing, sb se achi baat hai sugar ka balance perfect hai, ziada meetha signal karta hai too much you know.", image_url: null, video_url: '/uploads/reviews/1777405346180-693135.mp4' },
  { id: 14, customer_name: 'Abdullah Tariq',    customer_city: 'Karachi',    rating: 5, review_text: "It was delicious as always.", image_url: null, video_url: null },
  { id: 16, customer_name: 'Shafaq Zahra',      customer_city: 'Bhakkar',    rating: 5, review_text: "Recieved my order, Packaging is 10/10 and taste is 100/10, thank you so much", image_url: null, video_url: null },
  { id: 17, customer_name: 'Anaya',             customer_city: 'Hyderabad',  rating: 5, review_text: "Thanks, it was so so delicious", image_url: null, video_url: null },
  { id: 18, customer_name: 'Hamid Raza',        customer_city: 'Karachi',    rating: 5, review_text: "10/9", image_url: null, video_url: null },
  { id: 19, customer_name: 'Elizabeth Fernandes', customer_city: 'Karachi',  rating: 5, review_text: "Very Delicious, Enjoyed with family.", image_url: '/uploads/reviews/1777405932073-34611.jpg', video_url: null },
  { id: 20, customer_name: 'Bisma',             customer_city: 'Karachi',    rating: 4, review_text: "Chocolate Fudge is Amazing and Classic Fudge is also good", image_url: null, video_url: null },
  { id: 21, customer_name: 'Hammad',            customer_city: 'Karachi',    rating: 5, review_text: "Very nice, 100% Recommend, Very soft just like Hobnob", image_url: null, video_url: null },
  { id: 22, customer_name: 'Rafay',             customer_city: 'Karachi',    rating: 5, review_text: "Dark Chocolate thora sa hard hai, Velvet Duo perfect", image_url: null, video_url: null },
  { id: 23, customer_name: 'Amna',              customer_city: 'Hyderabad',  rating: 5, review_text: "adaa mashallah boht achaa tha tasty tha thank you so much", image_url: null, video_url: null },
  { id: 24, customer_name: 'Khurram Lakhany',   customer_city: 'Karachi',    rating: 5, review_text: "Alhamdulillah, it was tasty, Jazakallah O Khair", image_url: null, video_url: null },
  { id: 25, customer_name: 'Zubair Sheikh',     customer_city: 'Karachi',    rating: 5, review_text: "Brownies were really Awesome!", image_url: null, video_url: null },
  { id: 26, customer_name: 'Umama',             customer_city: 'Karachi',    rating: 4, review_text: "Yummy Mashallah, Jazakallah Khair, Milk se Dark acha, milk bht meetha", image_url: null, video_url: null },
];

// Delivery zones from database - city autocomplete + area drill-down
const DELIVERY_ZONES = [
  { id: 9,  name: 'Sindh', state: 'Sindh', cities: 'Karachi', charge: 250, estimated_days: '24 hours', areas: 'Gulshan-e-Iqbal Block 1,Gulshan-e-Iqbal Block 2,Gulshan-e-Iqbal Block 3,Gulshan-e-Iqbal Block 4,Gulshan-e-Iqbal Block 5,Gulshan-e-Iqbal Block 6,Gulshan-e-Iqbal Block 7,Gulshan-e-Iqbal Block 8,Gulshan-e-Iqbal Block 9,Gulshan-e-Iqbal Block 10,Gulshan-e-Iqbal Block 11,Gulshan-e-Iqbal Block 12,Gulshan-e-Iqbal Block 13,P.E.C.H.S Block 1,P.E.C.H.S Block 2,P.E.C.H.S Block 3,P.E.C.H.S Block 4,P.E.C.H.S Block 5,P.E.C.H.S Block 6,Bahadurabad,Gulistan-e-Jauhar Block 1,Gulistan-e-Jauhar Block 2,Gulistan-e-Jauhar Block 3,Gulistan-e-Jauhar Block 4,Gulistan-e-Jauhar Block 5,Gulistan-e-Jauhar Block 7,Gulistan-e-Jauhar Block 8,Gulistan-e-Jauhar Block 9,Gulistan-e-Jauhar Block 10,Gulistan-e-Jauhar Block 11,Gulistan-e-Jauhar Block 12,Gulistan-e-Jauhar Block 13,Gulistan-e-Jauhar Block 14,Gulistan-e-Jauhar Block 15,Gulistan-e-Jauhar Block 16,Gulistan-e-Jauhar Block 17,Gulistan-e-Jauhar Block 18,Gulistan-e-Jauhar Block 19,Gulistan-e-Jauhar Block 20,Mohammad Ali Society,F.B. Area Block 1,F.B. Area Block 2,F.B. Area Block 3,F.B. Area Block 4,F.B. Area Block 5,F.B. Area Block 6,F.B. Area Block 7,F.B. Area Block 8,F.B. Area Block 9,F.B. Area Block 10,F.B. Area Block 11,F.B. Area Block 12,F.B. Area Block 13,Nazimabad Block 1,Nazimabad Block 2,Nazimabad Block 3,Nazimabad Block 4,Nazimabad Block 5,Nazimabad Block 6,DHA Phase 1,DHA Phase 2,DHA Phase 3,DHA Phase 4,Mehmoodabad,KDA Scheme 1,KDA Scheme 2' },
  { id: 14, name: 'Sindh', state: 'Sindh', cities: 'Karachi', charge: 300, estimated_days: '24 hours', areas: 'Gulistan-e-Jauhar Block 6,North Karachi Sector 1,North Karachi Sector 2,North Karachi Sector 3,North Karachi Sector 4,North Karachi Sector 5,North Karachi Sector 6,North Karachi Sector 7,North Nazimabad Block A,North Nazimabad Block B,North Nazimabad Block C,North Nazimabad Block D,North Nazimabad Block E,North Nazimabad Block F,North Nazimabad Block G,North Nazimabad Block H,Korangi Sector 1,Korangi Sector 2,Korangi Sector 3,Korangi Sector 4,Korangi Sector 5,Landhi Sector 1,Landhi Sector 2,Malir Cantt,Model Colony,DHA Phase 5,DHA Phase 6,DHA Phase 7,DHA Phase 8,Clifton Block 1,Clifton Block 2,Clifton Block 3,Clifton Block 4,Clifton Block 5,Clifton Block 6,Clifton Block 7,Clifton Block 8,Clifton Block 9,Saddar,Civil Lines,Garden East,Garden West,Tariq Road,Nursery,Shahrah-e-Faisal,Gulberg Town,Liaquatabad Block 1,Liaquatabad Block 2,Liaquatabad Block 3,Bahria Town,Orangi Town Sector 1,Orangi Town Sector 2,SITE Area,Baldia Town Sector 1,Baldia Town Sector 2' },
  { id: 19, name: 'Sindh', state: 'Sindh', cities: 'Badin,Dadu,Ghotki,Hyderabad,Islamkot,Jacobabad,Kashmore,Larkana,Mirpur Khas,Nawabshah,Sukkur,Tando Adam,Thatta', charge: 350, estimated_days: '24-48 hours', areas: '' },
  { id: 20, name: 'Punjab', state: 'Punjab', cities: 'Bahawalpur,Chichawatni,Dera Ghazi Khan,Faisalabad,Gujranwala,Khanewal,Lahore,Mandi Bahauddin,Multan,Okara,Rahim Yar Khan,Rawalpindi,Sargodha,Sheikhupura,Sialkot', charge: 450, estimated_days: '24-48 hours', areas: '' },
  { id: 21, name: 'Balochistan', state: 'Balochistan', cities: 'Quetta,Gwadar,Turbat,Khuzdar,Chaman,Sibi,Zhob,Hub,Dera Murad Jamali,Usta Muhammad,Panjgur,Mastung,Nushki,Loralai,Dalbandin', charge: 350, estimated_days: '24-48 hours', areas: '' },
  { id: 22, name: 'Khyber Pakhtunkhwa', state: 'Khyber Pakhtunkhwa', cities: 'Peshawar,Mardan,Abbottabad,Mingora,Swat,Kohat,Bannu,Dera Ismail Khan,Haripur,Mansehra,Nowshera,Swabi,Charsadda,Hangu,Tank', charge: 450, estimated_days: '24-48 hours', areas: '' },
  { id: 23, name: 'Azad Kashmir', state: 'Azad Kashmir', cities: 'Muzaffarabad,Mirpur,Kotli,Rawalakot,Bagh,Bhimber,Haveli,Hattian Bala,Sudhnoti', charge: 510, estimated_days: '24-48 hours', areas: '' },
  { id: 24, name: 'Gilgit Baltistan', state: 'Gilgit Baltistan', cities: 'Gilgit,Skardu,Hunza,Chilas,Ghizer,Ghanche,Astore,Shigar,Kharmang', charge: 510, estimated_days: '24-48 hours', areas: '' },
];

const DISCOUNT_CODES = [
  { code: 'AISHAW10',  type: 'percentage', value: 10, min_order: 500 },
  { code: 'SEERAT10',  type: 'percentage', value: 10, min_order: 500 },
  { code: 'ESCAPE10',  type: 'percentage', value: 10, min_order: 500 },
  { code: 'ELHEYA10',  type: 'percentage', value: 10, min_order: 500 },
  { code: 'KOMAL10',   type: 'percentage', value: 10, min_order: 500 },
  { code: 'MAHNOOR10', type: 'percentage', value: 10, min_order: 500 },
  { code: 'CHERRY10',  type: 'percentage', value: 10, min_order: 500 },
  { code: 'SIMRAH10',  type: 'percentage', value: 10, min_order: 500 },
  { code: 'HIFZAH10',  type: 'percentage', value: 10, min_order: 500 },
  { code: 'AJWA10',    type: 'percentage', value: 10, min_order: 500 },
  { code: 'AIMO10',       type: 'percentage', value: 10, min_order: 500 },
  { code: 'HINA10',       type: 'percentage', value: 10, min_order: 500 },
  { code: 'MOHSINA10',    type: 'percentage', value: 10, min_order: 500 },
  { code: 'DEENAH10',     type: 'percentage', value: 10, min_order: 500 },
  { code: 'MINA10',       type: 'percentage', value: 10, min_order: 500 },
  { code: 'FILZAH10',     type: 'percentage', value: 10, min_order: 500 },
  { code: 'SYEDA10',      type: 'percentage', value: 10, min_order: 500 },
  { code: 'DESIBLOGGER10',type: 'percentage', value: 10, min_order: 500 },
  { code: 'FARIHAX10',    type: 'percentage', value: 10, min_order: 500 },
  { code: 'MARYAM10',     type: 'percentage', value: 10, min_order: 500 },
];


const FILTERS = [
  { id: 10, group_name: 'flavour',   group_label: 'Flavour',   value: 'classic-fudge',          label: 'Classic Fudge' },
  { id: 19, group_name: 'flavour',   group_label: 'Flavour',   value: 'milk-decadence',          label: 'Milk Decadence' },
  { id: 20, group_name: 'flavour',   group_label: 'Flavour',   value: 'ivory-indulgence',        label: 'Ivory Indulgence' },
  { id: 21, group_name: 'flavour',   group_label: 'Flavour',   value: 'midnight-ivory-fusion',   label: 'Midnight Ivory Fusion' },
  { id: 22, group_name: 'flavour',   group_label: 'Flavour',   value: 'velvet-duo-bliss',        label: 'Velvet Duo Bliss' },
  { id: 23, group_name: 'flavour',   group_label: 'Flavour',   value: 'classic-cocoa-harmony',   label: 'Classic Cocoa Harmony' },
  { id: 24, group_name: 'flavour',   group_label: 'Flavour',   value: 'triple-chocolate-royale', label: 'Triple Chocolate Royale' },
  { id: 25, group_name: 'flavour',   group_label: 'Flavour',   value: 'walnut-noir',             label: 'Walnut Noir' },
  { id: 26, group_name: 'flavour',   group_label: 'Flavour',   value: 'golden-hazel-royale',     label: 'Golden Hazel Royale' },
  { id: 27, group_name: 'flavour',   group_label: 'Flavour',   value: 'cashew-velvet-elite',     label: 'Cashew Velvet Elite' },
  { id: 11, group_name: 'flavour',   group_label: 'Flavour',   value: 'choco-burst',             label: 'Choco Burst' },
  { id: 12, group_name: 'mood',      group_label: 'Mood',      value: 'happy',                   label: 'Happy' },
  { id: 13, group_name: 'mood',      group_label: 'Mood',      value: 'stressed',                label: 'Stressed' },
  { id: 14, group_name: 'mood',      group_label: 'Mood',      value: 'gifting',                 label: 'Gifting' },
  { id: 15, group_name: 'mood',      group_label: 'Mood',      value: 'craving',                 label: 'Craving' },
  { id: 16, group_name: 'packaging', group_label: 'Packaging', value: 'single',                  label: 'Single Brownie' },
  { id: 17, group_name: 'packaging', group_label: 'Packaging', value: 'box4',                    label: '4-Piece Box' },
  { id: 18, group_name: 'packaging', group_label: 'Packaging', value: 'box6',                    label: '6-Piece Box' },
];

const WA_PROOF_IMGS = [
  '/uploads/sections/1777404476231-995076.jpg',
  '/uploads/sections/1777404481677-732615.jpg',
  '/uploads/sections/1777404484965-983201.jpg',
  '/uploads/sections/1777404488792-27011.jpg',
  '/uploads/sections/1777404601000-257743.jpg',
  '/uploads/sections/1777404611206-33244.jpg',
  '/uploads/sections/1777404684948-264407.jpg',
  '/uploads/sections/1777404720931-699328.jpg',
  '/uploads/sections/1777404734275-851344.jpg',
  '/uploads/sections/1777404748739-448077.jpg',
  '/uploads/sections/1777404998611-191075.jpg',
];

const STORY_IMG = '/uploads/sections/1777392787362-255791.jpeg';

const FUDGE_OPTIONS = [
  { value: 'normal', label: 'Normal Fudge' },
  { value: 'extra',  label: 'Extra Fudge'  },
];



// ── ALL-VARIANTS COMBINED PRODUCTS (shown on shop page by default) ────────
const ALL_VARIANTS_PRODUCTS = [
  {
    id: 101, name: 'Classic Fudge', slug: 'classic-fudge-all-variants',
    type: 'all-variants', emoji: '🍫', badge: 'Bestseller',
    mood: ['craving','happy','gifting'],
    short_desc: "Dense & rich. Pure fudge perfection.",
    description: "Can't commit to a box? Start with one. Our Classic Fudge single brownie is dense, fudgy, and rich at its core — the perfect introduction to Moodmelt or your go-to treat when one is simply enough. Freshly baked, wrapped with love.",
    ingredients: 'Dark chocolate, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.',
    variants: [
      { label: 'Single Brownie', price: 225, type: 'single', minQty: 4 },
      { label: '4-Piece Box',    price: 900, type: 'box4',   minQty: 1 },
      { label: '6-Piece Box',    price: 1350, type: 'box6',  minQty: 1 },
    ],
    images: [
      '/uploads/products/1777373862040-475449.jpeg','/uploads/products/1777373862046-352624.jpeg',
      '/uploads/products/1777374294230-856524.png',
      '/uploads/products/1777374470885-811796.png',
    ],
  },
  {
    id: 102, name: 'Choco Burst', slug: 'choco-burst-all-variants',
    type: 'all-variants', emoji: '🍪', badge: 'New Fave',
    mood: ['stressed','craving','happy'],
    short_desc: 'One brownie. Maximum chocolate. Zero regrets.',
    description: 'This is your emergency chocolate fix in brownie form. The Choco Burst single is loaded with dark chocolate chunks baked into a dense, fudgy base — intense, gooey, and completely satisfying.',
    ingredients: 'Dark chocolate, dark chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.',
    variants: [
      { label: 'Single Brownie', price: 250,  type: 'single', minQty: 4 },
      { label: '4-Piece Box',    price: 1000, type: 'box4',   minQty: 1 },
      { label: '6-Piece Box',    price: 1500, type: 'box6',   minQty: 1 },
    ],
    images: [
      '/uploads/products/1777374590996-586368.jpeg','/uploads/products/1777374591008-683027.jpeg',
      '/uploads/products/1777394820813-400817.jpg',
      '/uploads/products/1777394979094-891139.jpg',
    ],
  },
  {
    id: 103, name: 'Ivory Indulgence', slug: 'ivory-indulgence-all-variants',
    type: 'all-variants', emoji: '🍫', badge: 'Whitish',
    mood: ['stressed','craving','gifting'],
    short_desc: 'Rich brownie base meets creamy white chocolate bliss.',
    description: 'Treat yourself to something a little fancy. The Ivory Indulgence single brownie is fudgy and deep, with generous white chocolate chunks that melt into pools of sweetness.',
    ingredients: 'Dark chocolate base, white chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.',
    variants: [
      { label: 'Single Brownie', price: 250,  type: 'single', minQty: 4 },
      { label: '4-Piece Box',    price: 1000, type: 'box4',   minQty: 1 },
      { label: '6-Piece Box',    price: 1500, type: 'box6',   minQty: 1 },
    ],
    images: [
      '/uploads/products/1777395135073-588647.jpeg','/uploads/products/1777395139477-140781.jpeg','/uploads/products/1777395146389-924565.jpeg',
      '/uploads/products/1777395516591-110303.jpg',
      '/uploads/products/1777395646830-852643.jpg',
    ],
  },
  {
    id: 104, name: 'Milk Decadence', slug: 'milk-decadence-all-variants',
    type: 'all-variants', emoji: '🍫', badge: null,
    mood: ['stressed','craving','gifting'],
    short_desc: 'Creamy milk chocolate in every perfect bite.',
    description: 'The Milk Decadence single brownie is fudgy, rich, and studded with creamy milk chocolate chunks that make every bite feel like a warm hug. Classic comfort, elevated.',
    ingredients: 'Dark chocolate base, milk chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.',
    variants: [
      { label: 'Single Brownie', price: 250,  type: 'single', minQty: 4 },
      { label: '4-Piece Box',    price: 1000, type: 'box4',   minQty: 1 },
      { label: '6-Piece Box',    price: 1500, type: 'box6',   minQty: 1 },
    ],
    images: [
      '/uploads/products/1777395775087-519392.jpeg','/uploads/products/1777395780095-347724.jpeg','/uploads/products/1777395780097-206559.jpeg',
      '/uploads/products/1777395843645-589399.jpg',
      '/uploads/products/1777396059039-491486.jpg',
    ],
  },
  {
    id: 105, name: 'Classic Cocoa Harmony', slug: 'classic-cocoa-harmony-all-variants',
    type: 'all-variants', emoji: '🍫', badge: 'Dark+Milk',
    mood: ['craving','happy','gifting'],
    short_desc: 'The timeless duo of dark and milk chocolate, perfected.',
    description: 'Two chocolates, one perfect brownie. Classic Cocoa Harmony single brings together the boldness of dark chocolate and the creaminess of milk chocolate for a richness that hits every note.',
    ingredients: 'Dark chocolate, milk chocolate chunks, dark chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.',
    variants: [
      { label: 'Single Brownie', price: 275,  type: 'single', minQty: 4 },
      { label: '4-Piece Box',    price: 1100, type: 'box4',   minQty: 1 },
      { label: '6-Piece Box',    price: 1650, type: 'box6',   minQty: 1 },
    ],
    images: [
      '/uploads/products/1777397173989-562663.jpeg','/uploads/products/1777397178371-657385.jpeg',
      '/uploads/products/1777397267867-668717.jpg',
      '/uploads/products/1777397418955-253894.jpg',
    ],
  },
  {
    id: 106, name: 'Midnight Ivory Fusion', slug: 'midnight-ivory-fusion-all-variants',
    type: 'all-variants', emoji: '🍫', badge: 'Dark+white',
    mood: ['craving','happy','gifting'],
    short_desc: 'Dark meets white in the most delicious way possible.',
    description: "One brownie, two chocolate worlds. The Midnight Ivory Fusion single is layered with dark and white chocolate for a contrast that's bold, beautiful, and completely addictive.",
    ingredients: 'Dark chocolate, white chocolate chunks, dark chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.',
    variants: [
      { label: 'Single Brownie', price: 275,  type: 'single', minQty: 4 },
      { label: '4-Piece Box',    price: 1100, type: 'box4',   minQty: 1 },
      { label: '6-Piece Box',    price: 1650, type: 'box6',   minQty: 1 },
    ],
    images: [
      '/uploads/products/1777396285574-350286.jpg','/uploads/products/1777396285592-801813.jpg',
      '/uploads/products/1777396404134-767142.jpg',
      '/uploads/products/1777396528166-588809.jpg',
    ],
  },
  {
    id: 107, name: 'Velvet Duo Bliss', slug: 'velvet-duo-bliss-all-variants',
    type: 'all-variants', emoji: '🍫', badge: null,
    mood: ['stressed','happy','gifting'],
    short_desc: 'Silky milk and white chocolate melting together in one bite.',
    description: "This is your moment of calm in brownie form. Velvet Duo Bliss single brownie pairs creamy milk chocolate with delicate white chocolate for a harmony that's smooth, sweet, and completely soothing.",
    ingredients: 'Dark chocolate base, milk chocolate chunks, white chocolate chunks, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.',
    variants: [
      { label: 'Single Brownie', price: 275,  type: 'single', minQty: 4 },
      { label: '4-Piece Box',    price: 1100, type: 'box4',   minQty: 1 },
      { label: '6-Piece Box',    price: 1650, type: 'box6',   minQty: 1 },
    ],
    images: [
      '/uploads/products/1777396816663-819031.jpeg','/uploads/products/1777396816674-194659.jpeg',
      '/uploads/products/1777396935221-575087.jpg',
      '/uploads/products/1777397056637-491622.jpg',
    ],
  },
  {
    id: 108, name: 'Triple Chocolate Royale', slug: 'triple-chocolate-royale-all-variants',
    type: 'all-variants', emoji: '🍫', badge: 'Triple Taste',
    mood: ['happy','craving','gifting'],
    short_desc: 'All three chocolates. One legendary brownie.',
    description: "Why choose when you can have it all? The Triple Chocolate Royale single brownie packs dark, milk, and white chocolate into one impossibly indulgent bite.",
    ingredients: 'Dark chocolate, milk chocolate chunks, white chocolate chunks, mixed chocolate topping, unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.',
    variants: [
      { label: 'Single Brownie', price: 300,  type: 'single', minQty: 4 },
      { label: '4-Piece Box',    price: 1200, type: 'box4',   minQty: 1 },
      { label: '6-Piece Box',    price: 1800, type: 'box6',   minQty: 1 },
    ],
    images: [
      '/uploads/products/1777397590946-931427.jpeg','/uploads/products/1777397596754-786973.jpeg','/uploads/products/1777397599778-221337.jpeg',
      '/uploads/products/1777397799291-269664.jpg',
      '/uploads/products/1777397925777-296086.jpg',
    ],
  },
  {
    id: 109, name: 'Walnut Noir', slug: 'walnut-noir-all-variants',
    type: 'all-variants', emoji: '🍫', badge: 'Walnut Fun',
    mood: ['stressed','craving','gifting'],
    short_desc: 'Bold dark chocolate, crowned with premium walnuts.',
    description: 'Walnut Noir single is dense, fudgy, and loaded with crunchy whole walnuts baked in and piled on top. The contrast of rich dark chocolate and bold walnuts makes every bite feel deeply satisfying.',
    ingredients: 'Dark chocolate, premium walnuts (inside + topping), unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.',
    variants: [
      { label: 'Single Brownie', price: 350,  type: 'single', minQty: 4 },
      { label: '4-Piece Box',    price: 1400, type: 'box4',   minQty: 1 },
      { label: '6-Piece Box',    price: 2100, type: 'box6',   minQty: 1 },
    ],
    images: [
      '/uploads/products/1777399499749-658189.jpeg','/uploads/products/1777399506012-124432.jpeg','/uploads/products/1777399506014-970369.jpeg',
      '/uploads/products/1777399917882-563866.jpg',
      '/uploads/products/1777400224409-364541.jpg',
    ],
  },
  {
    id: 110, name: 'Golden Hazel Royale', slug: 'golden-hazel-royale-all-variants',
    type: 'all-variants', emoji: '🍫', badge: null,
    mood: ['craving','happy','gifting'],
    short_desc: 'Toasted hazelnuts nestled in a rich, fudgy brownie — pure luxury.',
    description: 'Golden Hazel Royale single brownie is warm, nutty, and deeply rich — with toasted hazelnuts baked inside and generously placed on top. Treat yourself like royalty, one bite at a time.',
    ingredients: 'Dark chocolate, premium toasted hazelnuts (inside + topping), unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.',
    variants: [
      { label: 'Single Brownie', price: 400,  type: 'single', minQty: 4 },
      { label: '4-Piece Box',    price: 1600, type: 'box4',   minQty: 1 },
      { label: '6-Piece Box',    price: 2400, type: 'box6',   minQty: 1 },
    ],
    images: [
      '/uploads/products/1777500001001-hazel-single-1.jpeg','/uploads/products/1777500001002-hazel-single-2.jpeg',
      '/uploads/products/1777500002002-hazel-4pcs-2.jpg',
      '/uploads/products/1777500003001-hazel-6pcs-box.jpg',
    ],
  },
  {
    id: 111, name: 'Cashew Velvet Elite', slug: 'cashew-velvet-elite-all-variants',
    type: 'all-variants', emoji: '🍫', badge: 'Cashew Fan',
    mood: ['stressed','happy','gifting'],
    short_desc: 'Buttery whole cashews in a silky, fudgy brownie — effortlessly elegant.',
    description: "The Cashew Velvet Elite single brownie doesn't shout — it simply delivers. Premium whole cashews baked inside and placed on top bring a creamy, buttery softness paired with the fudge base.",
    ingredients: 'Dark chocolate, premium cashews (inside + topping), unsalted butter, sugar, eggs, all-purpose flour, cocoa powder, vanilla extract, salt.',
    variants: [
      { label: 'Single Brownie', price: 350,  type: 'single', minQty: 4 },
      { label: '4-Piece Box',    price: 1400, type: 'box4',   minQty: 1 },
      { label: '6-Piece Box',    price: 2100, type: 'box6',   minQty: 1 },
    ],
    images: [
      '/uploads/products/1777500004001-cashew-single-1.jpeg','/uploads/products/1777500004002-cashew-single-2.jpeg','/uploads/products/1777500004003-cashew-single-3.jpeg',
      '/uploads/products/1777500005001-cashew-4pcs-box.jpg',
      '/uploads/products/1777500006001-cashew-6pcs-box.jpg',
    ],
  },
];

// ── PER-DISCOUNT-CODE EMAILJS CONFIG ─────────────────────────────────────
const DISCOUNT_EMAILJS = {
  'AISHAW10': { serviceId: 'service_9lif5le',  templateId: 'template_065onhf', publicKey: 'HKvOQ1jcfdgPcy3s3' },
  'ESCAPE10': { serviceId: 'service_ldwpx2h',  templateId: 'template_6c4mwho', publicKey: 'uI2yVuEzvr9WG-Ddc' },
  'SIMRAH10': { serviceId: 'service_iddwls5',  templateId: 'template_zpklppm', publicKey: 'MxhJVWtNN1mxP_M6-' },
  // Remaining codes will be added when EmailJS accounts are ready
};

// ── DELIVERY HELPERS ──────────────────────────────────────────────────────
function lookupDeliveryByCity(cityInput) {
  const city = cityInput.trim().toLowerCase();
  for (const zone of DELIVERY_ZONES) {
    const cityList = zone.cities.split(',').map(c => c.trim().toLowerCase());
    if (cityList.includes(city)) return { charge: zone.charge, zone: zone.name, days: zone.estimated_days };
  }
  return { charge: 510, zone: 'Rest of Pakistan', days: '3-5 days' };
}

function getCitySuggestions(input) {
  if (!input.trim()) return [];
  const lower = input.trim().toLowerCase();
  const seen = new Set();
  const results = [];
  DELIVERY_ZONES.forEach(z => {
    z.cities.split(',').map(c => c.trim()).forEach(c => {
      if (c && c.toLowerCase().includes(lower) && !seen.has(c.toLowerCase())) {
        seen.add(c.toLowerCase());
        results.push({ city: c, zone: z.name, state: z.state, charge: z.charge, days: z.estimated_days, zoneId: z.id });
      }
    });
  });
  return results.slice(0, 10);
}

function getAreasForCity(cityName) {
  if (!cityName.trim()) return [];
  const cityLower = cityName.trim().toLowerCase();
  const areas = [];
  DELIVERY_ZONES.forEach(z => {
    const cityList = z.cities.split(',').map(c => c.trim().toLowerCase());
    if (!cityList.includes(cityLower)) return;
    if (!z.areas || !z.areas.trim()) return;
    z.areas.split(',').map(a => a.trim()).filter(a => a.length > 0).forEach(a => {
      if (!areas.find(x => x.area.toLowerCase() === a.toLowerCase())) {
        areas.push({ area: a, charge: z.charge, days: z.estimated_days, zone: z.name });
      }
    });
  });
  return areas;
}

// ── DISCOUNT VALIDATION ───────────────────────────────────────────────────
function validateDiscount(code, subtotal) {
  const found = DISCOUNT_CODES.find(d => d.code === code.toUpperCase());
  if (!found) return { valid: false, error: 'Invalid or expired code' };
  if (subtotal < found.min_order) return { valid: false, error: `Minimum order Rs. ${found.min_order} required` };
  return { valid: true, code: found.code, type: found.type, value: found.value };
}

// ── GOOGLE SHEETS ANALYTICS ───────────────────────────────────────────────
function getSessionId() {
  let sid = sessionStorage.getItem('mm_sid');
  if (!sid) { sid = 'anon_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6); sessionStorage.setItem('mm_sid', sid); }
  return sid;
}

function trackToSheet(eventType, data = {}) {
  if (!CONFIG.sheetsWebhook || CONFIG.sheetsWebhook === 'PASTE_YOUR_WEBHOOK_URL_HERE') return;
  const payload = { session_id: getSessionId(), event: eventType, page: window.location.pathname, timestamp: new Date().toISOString(), ...data };
  const body = JSON.stringify(payload);
  // keepalive: true ensures fetch survives page navigation
  // no-cors required because Google Apps Script doesn't return CORS headers on POST
  try {
    fetch(CONFIG.sheetsWebhook, { method: 'POST', mode: 'no-cors', keepalive: true, body }).catch(() => {});
  } catch(e) {
    // keepalive may fail if body > 64KB (won't happen here) — silent fallback
    fetch(CONFIG.sheetsWebhook, { method: 'POST', mode: 'no-cors', body }).catch(() => {});
  }
}

async function fetchAnalyticsReport() {
  if (!CONFIG.sheetsWebhook || CONFIG.sheetsWebhook === 'PASTE_YOUR_WEBHOOK_URL_HERE') return 'Analytics not configured yet.';
  try {
    // Apps Script GET requires redirect following — use cors mode + redirect:follow
    const res = await fetch(CONFIG.sheetsWebhook + '?action=report&days=7', {
      method: 'GET',
      mode: 'cors',
      redirect: 'follow',
    });
    if (!res.ok) return 'Analytics unavailable (HTTP ' + res.status + ').';
    const data = await res.json();
    return data.report || 'No analytics data yet.';
  } catch(e) {
    return 'Analytics could not be fetched. Ensure the Apps Script is deployed as Anyone.';
  }
}

// ── ORDER NUMBER ──────────────────────────────────────────────────────────
function generateOrderNumber() {
  const d = new Date();
  const date = `${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}`;
  return `MM-${date}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
}

// ── WHATSAPP URL ──────────────────────────────────────────────────────────
function buildWAUrl(order) {
  const lines = order.items.map(i => `• ${i.name} (${i.variant}) x${i.quantity} = Rs.${(i.price*i.quantity).toLocaleString()}`).join('\n');
  const text = `New Moodmelt Order #${order.order_number}\n\nCustomer: ${order.customer_name}\nPhone: ${order.customer_phone}\nAddress: ${order.address}, ${order.city}${order.province ? ', ' + order.province : ''}\nPayment: ${order.payment_method === 'cod' ? 'COD' : 'Online'}\n\nItems:\n${lines}\n\nSubtotal: Rs. ${order.subtotal.toLocaleString()}${order.discount_amount > 0 ? `\nDiscount (${order.discount_code}): -Rs. ${order.discount_amount.toLocaleString()}` : ''}\nDelivery: Rs. ${order.delivery_charge}\nTotal: Rs. ${order.total.toLocaleString()}\n\nPlease confirm!`;
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
}

// ── EMAILJS ───────────────────────────────────────────────────────────────
async function sendOrderEmail(orderData, analyticsReport) {
  try {
    emailjs.init(CONFIG.emailjs.publicKey);
    const items = orderData.items.map(i => `${i.name} (${i.variant}) x${i.quantity} = Rs.${(i.price*i.quantity).toLocaleString()}`).join('\n');
    await emailjs.send(CONFIG.emailjs.serviceId, CONFIG.emailjs.templateId, {
      to_email:        CONFIG.emailjs.toEmail,
      order_number:    orderData.order_number,
      customer_name:   orderData.customer_name,
      customer_phone:  orderData.customer_phone,
      customer_email:  orderData.customer_email || '—',
      address:         orderData.address,
      area:            orderData.area || '—',
      city:            orderData.city,
      province:        orderData.province || '—',
      notes:           orderData.notes || '—',
      gift_message:    orderData.gift_message || '—',
      items:           items,
      subtotal:        `Rs. ${orderData.subtotal.toLocaleString()}`,
      discount:        orderData.discount_amount > 0 ? `-Rs. ${orderData.discount_amount.toLocaleString()} (${orderData.discount_code})` : '—',
      delivery_charge: `Rs. ${orderData.delivery_charge}`,
      delivery_zone:   orderData.delivery_zone || '—',
      delivery_days:   orderData.delivery_days || '—',
      total:           `Rs. ${orderData.total.toLocaleString()}`,
      payment_method:  orderData.payment_method === 'cod' ? 'Cash on Delivery' : 'Online Payment',
      analytics_report: analyticsReport,
    });
    return true;
  } catch (e) { console.error('EmailJS error:', e); return false; }
}

// ── CART CONTEXT ──────────────────────────────────────────────────────────
const CartContext = createContext(null);

function CartProvider({ children }) {
  const [cart, setCart] = useState(() => { try { return JSON.parse(localStorage.getItem('mm_cart') || '[]'); } catch { return []; } });
  const [appliedDiscount, setAppliedDiscount] = useState(() => { try { return JSON.parse(localStorage.getItem('mm_discount') || 'null'); } catch { return null; } });
  const [cartOpen, setCartOpen] = useState(false);

  const saveCart = (c) => { setCart(c); localStorage.setItem('mm_cart', JSON.stringify(c)); };
  const saveDiscount = (d) => { setAppliedDiscount(d); localStorage.setItem('mm_discount', JSON.stringify(d)); };
  const clearDiscount = () => { setAppliedDiscount(null); localStorage.removeItem('mm_discount'); };
  const cartTotal = () => cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const cartCount = () => cart.reduce((s, i) => s + i.quantity, 0);

  const validateMinOrder = () => {
    if (!cart.length) return { valid: false, reason: 'empty' };
    let singles = 0, boxes = 0;
    cart.forEach(i => { if (i.type === 'single') singles += i.quantity; else boxes += i.quantity * (i.pieces || 1); });
    if (singles === 0) return { valid: true };
    const total = singles + boxes;
    if (singles % 4 === 0 || singles % 6 === 0 || total % 4 === 0 || total % 6 === 0) return { valid: true };
    return { valid: false, reason: 'min_order' };
  };

  const addToCart = (product) => {
    const newCart = [...cart];
    const idx = newCart.findIndex(i => i.id === product.id);
    const incomingQty = product.quantity || 1;
    if (idx >= 0) newCart[idx] = { ...newCart[idx], quantity: newCart[idx].quantity + incomingQty };
    else newCart.push({ ...product, quantity: incomingQty });
    saveCart(newCart);
    setCartOpen(true);
    trackToSheet('add_to_cart', { product_name: product.name });
    // Meta Pixel: AddToCart
    if (window.fbq) fbq('track', 'AddToCart', {
      content_name: product.name,
      content_ids: [String(product.id)],
      content_type: 'product',
      value: product.price * (product.quantity || 1),
      currency: 'PKR',
    });
    document.querySelectorAll('.cart-btn').forEach(b => { b.classList.add('bounce'); setTimeout(() => b.classList.remove('bounce'), 580); });
  };

  const changeQty = (idx, d) => { const nc = [...cart]; nc[idx] = { ...nc[idx], quantity: nc[idx].quantity + d }; if (nc[idx].quantity <= 0) nc.splice(idx, 1); saveCart(nc); };
  const removeItem = (idx) => { const nc = [...cart]; nc.splice(idx, 1); saveCart(nc); };
  const clearCart = () => saveCart([]);

  return (
    <CartContext.Provider value={{ cart, cartOpen, setCartOpen, cartTotal, cartCount, validateMinOrder, addToCart, changeQty, removeItem, clearCart, appliedDiscount, saveDiscount, clearDiscount }}>
      {children}
    </CartContext.Provider>
  );
}

// ── ROUTER ────────────────────────────────────────────────────────────────
const RouterContext = createContext(null);

function RouterProvider({ children }) {
  const [path, setPath] = useState(window.location.pathname + window.location.search);
  const navigate = useCallback((to) => {
    document.body.classList.add('page-transition-out');
    setTimeout(() => { window.history.pushState({}, '', to); setPath(to); document.body.classList.remove('page-transition-out'); window.scrollTo(0, 0); }, 220);
  }, []);
  useEffect(() => { const fn = () => setPath(window.location.pathname + window.location.search); window.addEventListener('popstate', fn); return () => window.removeEventListener('popstate', fn); }, []);
  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
}

function useRouter() { return useContext(RouterContext); }
function useCart() { return useContext(CartContext); }

// ── TOAST ─────────────────────────────────────────────────────────────────
const ToastContext = createContext(null);
function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const show = (msg) => { const id = Date.now(); setToasts(t => [...t, { id, msg }]); setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 2600); };
  return (
    <ToastContext.Provider value={show}>
      {children}
      <div id="toast-container">{toasts.map(t => <div key={t.id} className="toast show">{t.msg}</div>)}</div>
    </ToastContext.Provider>
  );
}
function useToast() { return useContext(ToastContext); }

// ── MICROANIMATIONS ───────────────────────────────────────────────────────
function useMoodRipple() {
  useEffect(() => {
    const handler = (e) => { const card = e.currentTarget; const r = document.createElement('span'); r.className = 'mood-ripple'; const rect = card.getBoundingClientRect(); r.style.left = (e.clientX - rect.left) + 'px'; r.style.top = (e.clientY - rect.top) + 'px'; card.appendChild(r); setTimeout(() => r.remove(), 700); };
    const cards = document.querySelectorAll('.mood-card');
    cards.forEach(c => c.addEventListener('click', handler));
    return () => cards.forEach(c => c.removeEventListener('click', handler));
  });
}

function useHeadingLines() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('line-active'), 150); obs.unobserve(e.target); } }); }, { threshold: 0.4 });
    document.querySelectorAll('h1,h2,.detail-name').forEach(el => { el.classList.add('heading-line'); obs.observe(el); });
    return () => obs.disconnect();
  });
}

function useCardReveal(dep) {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => { entries.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('card-visible'), i * 80); obs.unobserve(e.target); } }); }, { threshold: 0.1 });
    document.querySelectorAll('.product-card').forEach(c => obs.observe(c));
    return () => obs.disconnect();
  }, [dep]);
}

// ── SVGs ──────────────────────────────────────────────────────────────────
const CartSvg = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>;
const WASvg = () => <svg width="28" height="28" viewBox="0 0 32 32" fill="white"><path d="M16 2C8.268 2 2 8.268 2 16c0 2.415.641 4.68 1.763 6.64L2 30l7.574-1.738A13.93 13.93 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.6c-2.244 0-4.34-.618-6.132-1.692l-.44-.262-4.496 1.03 1.07-4.372-.288-.46A11.554 11.554 0 014.4 16C4.4 9.593 9.593 4.4 16 4.4S27.6 9.593 27.6 16 22.407 27.6 16 27.6zm6.33-8.698c-.347-.174-2.053-1.013-2.373-1.128-.32-.116-.552-.174-.785.174-.232.347-.9 1.128-1.104 1.36-.203.232-.406.26-.753.087-.347-.174-1.464-.54-2.787-1.719-1.03-.918-1.725-2.05-1.928-2.398-.203-.347-.022-.535.152-.707.157-.156.347-.406.522-.609.174-.203.232-.347.347-.58.116-.231.058-.434-.029-.608-.087-.174-.785-1.893-1.075-2.592-.283-.682-.57-.59-.785-.6-.203-.01-.434-.012-.666-.012s-.609.087-.928.434c-.319.347-1.218 1.19-1.218 2.904s1.247 3.37 1.42 3.602c.174.232 2.453 3.746 5.944 5.252.832.358 1.481.572 1.987.733.834.265 1.594.228 2.194.138.67-.1 2.053-.84 2.343-1.651.29-.811.29-1.506.203-1.651-.087-.145-.319-.232-.667-.406z"/></svg>;

// ── WA LIGHTBOX ───────────────────────────────────────────────────────────
function WALightbox({ urls, startUrl, onClose }) {
  const startIdx = (() => { const i = urls.indexOf(startUrl); return i >= 0 ? i : 0; })();
  const [idx, setIdx] = React.useState(startIdx);
  const prev = () => setIdx(i => (i - 1 + urls.length) % urls.length);
  const next = () => setIdx(i => (i + 1) % urls.length);
  useEffect(() => { const h = (e) => { if (e.key === 'ArrowLeft') prev(); if (e.key === 'ArrowRight') next(); if (e.key === 'Escape') onClose(); }; window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h); }, []);
  const arrowStyle = { position: 'fixed', top: '50%', transform: 'translateY(-50%)', width: '48px', height: '48px', background: 'rgba(255,255,255,0.95)', border: 'none', borderRadius: '50%', fontSize: '1.8rem', color: '#6B4226', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.3)', zIndex: 3010 };
  return (
    <div className="wa-lightbox open" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      {urls.length > 1 && <button style={{ ...arrowStyle, left: '20px' }} onClick={e => { e.stopPropagation(); prev(); }}>&#8249;</button>}
      <div className="wa-lb-inner">
        <button className="wa-lightbox-close" onClick={onClose}>✕</button>
        <img src={urls[idx]} alt="Customer review" style={{ cursor: 'zoom-in', maxWidth: '90vw', maxHeight: '85vh', borderRadius: '12px', objectFit: 'contain', display: 'block' }}
          onClick={e => { const s = e.currentTarget.style; s.transform = s.transform === 'scale(1.8)' ? '' : 'scale(1.8)'; s.cursor = s.transform ? 'zoom-out' : 'zoom-in'; }} />
        {urls.length > 1 && <div className="wa-lb-counter">{idx + 1} / {urls.length}</div>}
      </div>
      {urls.length > 1 && <button style={{ ...arrowStyle, right: '20px' }} onClick={e => { e.stopPropagation(); next(); }}>&#8250;</button>}
    </div>
  );
}

// ── NAVBAR ────────────────────────────────────────────────────────────────
function Navbar({ scrolled }) {
  const { cartCount, setCartOpen } = useCart();
  const { navigate, path } = useRouter();
  const [mobOpen, setMobOpen] = useState(false);
  const count = cartCount();

  const scrollTo = (id) => { setMobOpen(false); if (path !== '/') { navigate('/'); setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 350); } else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
        <div className="navbar-gold-line" />
        <div className="container">
          <div className="navbar-inner">
            <a href="/" className="nav-logo" onClick={e => { e.preventDefault(); navigate('/'); }}><img src="/images/logo.png" alt="Moodmelt" /></a>
            <ul className="nav-links">
              <li><a href="/" className={path === '/' ? 'active' : ''} onClick={e => { e.preventDefault(); navigate('/'); }}>Home</a></li>
              <li><a href="/shop" className={path.startsWith('/shop') ? 'active' : ''} onClick={e => { e.preventDefault(); navigate('/shop'); }}>Shop</a></li>
              <li><a href="#story" onClick={e => { e.preventDefault(); scrollTo('story'); }}>Our Story</a></li>
              <li><a href="#reviews" onClick={e => { e.preventDefault(); scrollTo('reviews'); }}>Reviews</a></li>
              <li><a href="/contact" className={path === '/contact' ? 'active' : ''} onClick={e => { e.preventDefault(); navigate('/contact'); }}>Contact Us</a></li>
            </ul>
            <div className="nav-actions">
              <button className="cart-btn" aria-label="Cart" onClick={() => setCartOpen(true)}>
                <CartSvg /><span className={`cart-count${count > 0 ? ' visible' : ''}`}>{count}</span>
              </button>
              <button className="hamburger" onClick={() => setMobOpen(true)}><span /><span /><span /></button>
            </div>
          </div>
        </div>
      </nav>
      <div className={`mob-overlay${mobOpen ? ' open' : ''}`} onClick={() => setMobOpen(false)} />
      <div className={`mob-menu${mobOpen ? ' open' : ''}`}>
        <button className="mob-close" onClick={() => setMobOpen(false)} />
        <ul className="mob-menu-links">
          <li><a href="/" onClick={e => { e.preventDefault(); setMobOpen(false); navigate('/'); }}>Home</a></li>
          <li><a href="/shop" onClick={e => { e.preventDefault(); setMobOpen(false); navigate('/shop'); }}>Shop</a></li>
          <li><a href="#story" onClick={e => { e.preventDefault(); scrollTo('story'); }}>Our Story</a></li>
          <li><a href="#reviews" onClick={e => { e.preventDefault(); scrollTo('reviews'); }}>Reviews</a></li>
          <li><a href="/contact" onClick={e => { e.preventDefault(); setMobOpen(false); navigate('/contact'); }}>Contact Us</a></li>
        </ul>
      </div>
    </>
  );
}

// ── CART DRAWER ───────────────────────────────────────────────────────────
function CartDrawer() {
  const { cart, cartOpen, setCartOpen, cartTotal, cartCount, changeQty, removeItem, validateMinOrder } = useCart();
  const { navigate } = useRouter();
  const [minErr, setMinErr] = useState(false);

  const handleCheckout = () => {
    const v = validateMinOrder();
    if (v.reason === 'empty') return;
    if (!v.valid) { setMinErr(true); return; }
    // Meta Pixel: InitiateCheckout
    if (window.fbq) fbq('track', 'InitiateCheckout', {
      value: cartTotal(),
      currency: 'PKR',
      num_items: cartCount(),
    });
    setCartOpen(false); navigate('/checkout');
  };

  return (
    <>
      <div className={`cart-overlay${cartOpen ? ' open' : ''}`} onClick={() => setCartOpen(false)} />
      <div className={`cart-drawer${cartOpen ? ' open' : ''}`}>
        <div className="cart-head"><h3>Your Cart</h3><button className="close-cart" onClick={() => setCartOpen(false)} /></div>
        <div className="cart-body">
          {!cart.length ? (
            <div className="cart-empty-msg"><div className="cart-empty-icon" /><p style={{ color: 'var(--text-mid)', fontSize: '0.9rem' }}>Your cart is empty. Add some brownies!</p></div>
          ) : cart.map((item, i) => (
            <div className="cart-item" key={i}>
              <div className="c-item-thumb">{item.image ? <img src={item.image} alt={item.name} /> : (item.emoji || '🍫')}</div>
              <div className="c-item-info">
                <div className="c-item-name">{item.name}</div>
                <div className="c-item-var">{item.variant}</div>
                <div className="c-item-controls">
                  <button className="qty-btn" onClick={() => { changeQty(i, -1); setMinErr(false); }}>−</button>
                  <span className="qty-num">{item.quantity}</span>
                  <button className="qty-btn" onClick={() => changeQty(i, 1)}>+</button>
                  <button className="remove-btn" onClick={() => { removeItem(i); setMinErr(false); }}>✕ Remove</button>
                </div>
              </div>
              <div className="c-item-price">Rs. {(item.price * item.quantity).toLocaleString()}</div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div className="cart-foot">
            {minErr && <div className="min-order-err show">Add brownies in sets of 4 or 6 to proceed.</div>}
            <div className="cart-subtotal-row"><span>Subtotal</span><span>Rs. {cartTotal().toLocaleString()}</span></div>
            <p className="delivery-hint"><span style={{ color: '#1E8449', fontWeight: 600 }}>✓ Fixed delivery charge</span> — same price whether you order 1 or 10 boxes.</p>
            <button className="btn btn-dark btn-full" style={{ padding: '15px' }} onClick={handleCheckout}>Checkout →</button>
          </div>
        )}
      </div>
    </>
  );
}

// ── FOOTER ────────────────────────────────────────────────────────────────
function Footer() {
  const { navigate } = useRouter();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo"><img src="/images/logo.png" alt="Moodmelt" /></div>
            <p className="footer-tagline">Handcrafted artisan brownies made with the finest imported cocoa. Baked fresh, delivered fudgy — nationwide across Pakistan.</p>
            <div className="footer-socials">
              <a href="https://instagram.com/moodmelt_official" target="_blank" className="soc-icon soc-instagram" title="Instagram">
                <svg viewBox="0 0 24 24" fill="currentColor" style={{width:'20px',height:'20px'}}><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" className="soc-icon soc-whatsapp" title="WhatsApp">
                <svg viewBox="0 0 24 24" fill="currentColor" style={{width:'20px',height:'20px'}}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </a>
            </div>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="/" onClick={e => { e.preventDefault(); navigate('/'); }}>→ Home</a></li>
              <li><a href="/shop" onClick={e => { e.preventDefault(); navigate('/shop'); }}>→ Shop</a></li>
              <li><a href="#story" onClick={e => { e.preventDefault(); document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' }); }}>→ Our Story</a></li>
              <li><a href="/contact" onClick={e => { e.preventDefault(); navigate('/contact'); }}>→ Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul className="footer-links">
              <li><a href={`https://wa.me/${CONFIG.whatsapp}`}>→ WhatsApp Us</a></li>
              <li><a href="https://instagram.com/moodmelt_official" target="_blank">→ @moodmelt_official</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Moodmelt. All rights reserved. Made with love in Pakistan.</p>
          <p>Made to melt your mood.</p>
        </div>
      </div>
    </footer>
  );
}

// ── WA FLOAT ──────────────────────────────────────────────────────────────
function WAFloat({ msg = 'Hi Moodmelt! I have a question' }) {
  return (
    <a href={`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`} target="_blank" className="wa-float">
      <WASvg /><span className="wa-tip">Got a question?</span>
    </a>
  );
}

// ── PRODUCT CARD ──────────────────────────────────────────────────────────
function ProductCard({ p, onAddToCart, extraClass = '' }) {
  const { navigate } = useRouter();
  const [fudge, setFudge] = useState(null);
  const [showPicker, setShowPicker] = useState(false);
  const [showErr, setShowErr] = useState(false);
  const imgs = Array.isArray(p.images) ? p.images : [];
  const moods = Array.isArray(p.mood) ? p.mood.join(',') : (p.mood || '');
  // Support both regular products (p.price) and all-variant products (p.variants[0].price)
  const isVariantProduct = Array.isArray(p.variants) && p.variants.length > 0;
  const displayPrice = isVariantProduct ? p.variants[0].price : (p.price || 0);
  const displayVariantLabel = isVariantProduct ? 'All Variants' : (p.variant || '');
  const displayPieces = isVariantProduct ? p.variants[0].pieces || 1 : (p.pieces || 1);
  const perUnit = displayPieces > 1 ? <div className="pc-per-unit">Rs.{Math.round(displayPrice / displayPieces)} per brownie</div> : null;

  const handleAddPress = (e) => {
    e.stopPropagation();
    // Variant products: clicking + goes to product page for full selection
    if (isVariantProduct) { navigate(`/product/${p.slug}`); return; }
    if (!showPicker) { setShowPicker(true); setShowErr(true); return; }
    if (!fudge) { setShowErr(true); return; }
    setShowErr(false);
    e.currentTarget.classList.add('popped');
    setTimeout(() => e.currentTarget.classList.remove('popped'), 500);
    onAddToCart && onAddToCart(p, fudge);
  };

  return (
    <div className={`product-card${extraClass ? ' ' + extraClass : ''}`} data-mood={moods} onClick={() => navigate(`/product/${p.slug}`)}>
      {p.badge && <div className="pc-badge">{p.badge}</div>}
      <div className="pc-img">
        {imgs.length ? <img src={imgs[0]} alt={p.name} decoding="async" fetchPriority="high" onError={e=>{e.target.style.display='none'}} /> : <span style={{ fontSize: '3.8rem' }}>{p.emoji || '🍫'}</span>}
      </div>
      <div className="pc-body">
        <div className="pc-stars">★★★★★ <span className="pc-rating-count">({(p.review_count) || (((p.id * 7 + 11) % 8) + 12)})</span></div>
        <div className="pc-name">{p.name}</div>
        <div className="pc-desc pc-desc-clamp">{displayVariantLabel}{displayVariantLabel ? ' · ' : ''}{p.short_desc || ''}</div>

        {showPicker && (
          <div className="pc-fudge-wrap" onClick={e => e.stopPropagation()}>
            {showErr && <div className="pc-fudge-err">Please select a fudge type</div>}
            <div className="pc-fudge-opts">
              {FUDGE_OPTIONS.map(opt => (
                <button key={opt.value} className={`pc-fudge-btn${fudge === opt.value ? ' selected' : ''}`}
                  onClick={e => { e.stopPropagation(); setFudge(opt.value); setShowErr(false); }}>{opt.label}</button>
              ))}
            </div>
          </div>
        )}

        <div className="pc-footer">
          <div><div className="pc-price"><span className="pc-price-from">Rs.</span>{displayPrice.toLocaleString()}{isVariantProduct && <span style={{fontSize:'0.65rem',color:'var(--text-mid)',marginLeft:'3px'}}>+</span>}</div>{perUnit}</div>
          <button className="pc-add" onClick={handleAddPress}>+</button>
        </div>
      </div>
    </div>
  );
}

// ── HERO SLIDESHOW ────────────────────────────────────────────────────────
function HeroSlideshow({ slides }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(() => setIdx(i => (i + 1) % slides.length), 3700);
    return () => clearInterval(t);
  }, [slides.length]);
  return (
    <>
      {/* Slide images — full bleed behind everything */}
      <div className="hero-slideshow">
        {slides.map((src, i) => (
          <div key={src} className={`hero-slide${i === idx ? ' active' : ''}`}
            style={{ backgroundImage: `url(${src})` }} />
        ))}
      </div>
      {/* Cream gradient overlay — fades left side to cream so text is readable */}
      <div className="hero-slide-overlay" />
      {/* Dot indicators */}
      {slides.length > 1 && (
        <div className="slide-dots">
          {slides.map((_, i) => (
            <div key={i} className={`slide-dot${i === idx ? ' active' : ''}`}
              onClick={() => setIdx(i)} />
          ))}
        </div>
      )}
    </>
  );
}

// ── HOME PAGE ─────────────────────────────────────────────────────────────
function HomePage() {
  const { addToCart } = useCart();
  const { navigate } = useRouter();
  const showToast = useToast();
  const [rvModal, setRvModal] = useState(null);
  const [lbUrl, setLbUrl] = useState(null);
  const featured = PRODUCTS.filter(p => p.is_featured).slice(0, 3);

  useEffect(() => {
    trackToSheet('visit', { page: 'homepage' });
    const obs = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('section-visible'); obs.unobserve(e.target); } }); }, { threshold: 0.05 });
    document.querySelectorAll('section,.trust-bar').forEach(s => { const r = s.getBoundingClientRect(); if (r.top < window.innerHeight) s.classList.add('section-visible'); else obs.observe(s); });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } }); }, { threshold: 0.1 });
    document.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll('[data-counter]');
    const obs = new IntersectionObserver(entries => { entries.forEach(e => { if (!e.isIntersecting) return; const el = e.target, tgt = parseInt(el.dataset.counter), sfx = el.dataset.suffix || ''; let cur = 0; const t = setInterval(() => { cur += tgt / 55; if (cur >= tgt) { el.textContent = tgt.toLocaleString() + sfx; clearInterval(t); } else el.textContent = Math.floor(cur).toLocaleString() + sfx; }, 22); obs.unobserve(el); }); }, { threshold: 0.6 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useMoodRipple(); useHeadingLines(); useCardReveal(featured);

  const doAddToCart = (p, fudge) => {
    const fudgeLabel = fudge === 'extra' ? 'Extra Fudge' : 'Normal Fudge';
    addToCart({ id: `${p.id}-${p.slug}-${fudge}`, name: p.name, variant: `${p.variant} · ${fudgeLabel}`, fudge, price: p.price, emoji: p.emoji, image: p.images[0] || null, type: p.type, pieces: p.pieces, slug: p.slug, productId: p.id });
    showToast(`✓ ${p.name} (${fudgeLabel}) added!`);
  };

  const goToMood = (mood) => navigate(`/shop?mood=${mood}`);

  const TRUST_BADGES = [
    { title: 'Freshly Baked Daily', sub: 'Never frozen, always fresh' },
    { title: '100% Homemade', sub: 'Artisan crafted with care' },
    { title: 'Delivered Fudgy', sub: 'Packed to stay perfect' },
    { title: 'Nationwide Delivery', sub: 'Across all of Pakistan' },
    { title: 'Finest Imported Cocoa', sub: 'Premium ingredients only' },
  ];

  return (
    <>
      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-glow-blob" />
        <HeroSlideshow slides={HERO_SLIDES} />
        <div className="container">
          <div className="hero-inner">
            <div className="hero-content">
              <div className="hero-badge-pill"><span className="hero-badge-dot" />Freshly Baked · Delivered Nationwide</div>
              <h1 className="hero-title">One Bite.<br /><em>Pure Mood Shift.</em></h1>
              <p className="hero-sub">Dense, fudgy brownies handcrafted with imported cocoa.<br />Baked fresh after every order. Delivered across Pakistan.</p>
              <div className="hero-ctas">
                <a href="/shop" className="btn btn-dark btn-lg" onClick={e => { e.preventDefault(); navigate('/shop'); }}>Order Now — Get Yours Today</a>
                <a href="#story" className="btn btn-outline btn-lg" onClick={e => { e.preventDefault(); document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' }); }}>Our Story</a>
              </div>
              <div className="hero-stats">
                <div><div className="stat-num" data-counter="100" data-suffix="+">0</div><div className="stat-label">Happy Customers</div></div>
                <div><div className="stat-num" data-counter="500" data-suffix="+">0</div><div className="stat-label">Brownies Delivered</div></div>
                <div><div className="stat-num">5</div><div className="stat-label">Avg Rating</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="trust-bar">
        <div className="container">
          <div className="trust-inner">
            {TRUST_BADGES.map(b => (
              <div key={b.title} className="trust-item">
                <div><span className="trust-text-title">{b.title}</span><span className="trust-text-sub">{b.sub}</span></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* WA PROOF */}
      <section className="wa-proof-section" id="wa-proof">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <span className="eyebrow reveal">Real Orders · Real People</span>
            <h2 className="reveal" style={{ color: 'var(--choc)' }}>Don't Take Our Word For It</h2>
            <p className="section-sub reveal" style={{ margin: '12px auto 0', textAlign: 'center' }}>Screenshots directly from our customers. No edits, no filters.</p>
          </div>
        </div>
        <div className="wa-proof-track-wrap">
          <div className="wa-proof-track">
            {[...WA_PROOF_IMGS, ...WA_PROOF_IMGS].map((url, i) => (
              <div key={i} className="wa-proof-card" onClick={() => setLbUrl(url)}>
                <img src={url} alt="Customer screenshot" decoding="async" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MOOD */}
      <section className="mood-section" id="mood">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="eyebrow reveal">Find Your Mood</span>
            <h2 className="reveal" style={{ color: 'var(--choc)' }}>There's a Brownie for Every Feeling</h2>
            <p className="section-sub reveal" style={{ margin: '10px auto 0', textAlign: 'center' }}>Pick your mood and we'll show you exactly what you need right now.</p>
            <div className="section-divider reveal" />
          </div>
          <div className="mood-grid reveal">
            {[
              { mood: 'happy',   label: 'Happy',   desc: 'Celebrate the moment',   svg: <svg className="mood-icon-svg" viewBox="0 0 56 56" fill="none"><circle cx="28" cy="28" r="22" stroke="#A47148" strokeWidth="2.5"/><path d="M19 32c2 4 6 7 9 7s7-3 9-7" stroke="#A47148" strokeWidth="2.5" strokeLinecap="round"/><circle cx="21" cy="24" r="2.5" fill="#A47148"/><circle cx="35" cy="24" r="2.5" fill="#A47148"/></svg> },
              { mood: 'stressed',label: 'Stressed', desc: 'You deserve this',        svg: <svg className="mood-icon-svg" viewBox="0 0 56 56" fill="none"><circle cx="28" cy="28" r="22" stroke="#A47148" strokeWidth="2.5"/><path d="M19 36c2-4 6-6 9-6s7 2 9 6" stroke="#A47148" strokeWidth="2.5" strokeLinecap="round"/><circle cx="21" cy="27" r="2" fill="#A47148"/><circle cx="35" cy="27" r="2" fill="#A47148"/></svg> },
              { mood: 'gifting', label: 'Gifting',  desc: "Make someone's day",     svg: <svg className="mood-icon-svg" viewBox="0 0 56 56" fill="none"><rect x="12" y="26" width="32" height="22" rx="2" stroke="#A47148" strokeWidth="2.5"/><rect x="10" y="18" width="36" height="10" rx="2" stroke="#A47148" strokeWidth="2.5"/><path d="M28 18v30" stroke="#A47148" strokeWidth="2.5"/><path d="M22 18c0-4 6-8 6-8s6 4 6 8" stroke="#A47148" strokeWidth="2.5" strokeLinecap="round"/></svg> },
              { mood: 'craving', label: 'Craving',  desc: 'Midnight hunger? Same.',  svg: <svg className="mood-icon-svg" viewBox="0 0 56 56" fill="none"><circle cx="28" cy="28" r="22" stroke="#A47148" strokeWidth="2.5"/><path d="M20 30c0 0 2 6 8 6s8-6 8-6" stroke="#A47148" strokeWidth="2.5" strokeLinecap="round"/><circle cx="21" cy="24" r="2.5" fill="#A47148"/><circle cx="35" cy="24" r="2.5" fill="#A47148"/></svg> },
            ].map(({ mood, label, desc, svg }) => (
              <div key={mood} className="mood-card" data-mood={mood} onClick={() => goToMood(mood)}>
                <div className="mood-icon-wrap">{svg}</div>
                <div className="mood-name">{label}</div>
                <div className="mood-desc">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BUTTER QUALITY */}
      <section className="butter-section" id="butter-quality">
        <div className="container">
          <div className="butter-inner">
            <div className="butter-left reveal-l">
              <span className="eyebrow">The Truth About Brownies</span>
              <h2 className="reveal">Why Do Most Brownies Leave a Greasy Aftertaste?</h2>
              <div className="section-divider left reveal" />
              <p className="butter-lead reveal">You've felt it — that heavy, oily coating on your tongue after eating a brownie from most places. It doesn't go away. That's not how brownies are supposed to feel.</p>
              <div className="butter-reasons">
                {[
                  { title: 'Low-Grade, Unrefined Oils', body: "Most commercial brownies use low-grade, unrefined oils that haven't been properly processed. These leave a heavy, slick coating on your palate that doesn't go away. The quality of the oil used is everything." },
                  { title: 'Low-Grade Butter with Water Content', body: "Many brands that do use butter use low-grade varieties with high water content. When baked, the water evaporates and leaves behind a greasy residue — that's the oily feeling you experience." },
                  { title: 'Mass Production = Shortcuts', body: "Large-scale brownie production means speed over quality. Emulsifiers, preservatives, and artificial flavours are added — all of which contribute to that synthetic, heavy mouthfeel." },
                ].map(r => (
                  <div key={r.title} className="butter-reason reveal">
                    <div className="butter-reason-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg></div>
                    <div><h4>{r.title}</h4><p>{r.body}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="butter-right reveal-r">
              <div className="butter-highlight-card">
                <div className="butter-badge">🧈 The Moodmelt Difference</div>
                <h3>Moodmelt Brownies Never Leave That Feeling.</h3>
                <p className="butter-card-desc">Every batch of Moodmelt brownies uses homemade butter — churned fresh, zero water content, zero additives — combined with premium, refined, food-grade oil at the right ratio. This is why our brownies taste clean, rich, and melt-in-your-mouth — with absolutely no greasy aftertaste.</p>
                <div className="butter-stats">
                  <div className="butter-stat"><div className="butter-stat-num">100%</div><div className="butter-stat-label">Premium Quality Oil</div></div>
                  <div className="butter-stat"><div className="butter-stat-num">0%</div><div className="butter-stat-label">Artificial Additives</div></div>
                  <div className="butter-stat"><div className="butter-stat-num">100%</div><div className="butter-stat-label">Homemade Butter</div></div>
                </div>
                <div className="butter-promise">
                  <span className="butter-promise-dot" />
                  <p>You'll notice the difference in the first bite. No film. No grease. Just clean, pure chocolate richness that melts and disappears — exactly as it should.</p>
                </div>
                <a href="/shop" className="btn btn-dark btn-full" style={{ marginTop: '24px' }} onClick={e => { e.preventDefault(); navigate('/shop'); }}>Taste the Difference →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products-section" id="products">
        <div className="container">
          <div className="sec-header">
            <div><span className="eyebrow">Our Menu</span><h2 className="choc-drip">The Brownies<br />Everyone Is Ordering</h2></div>
            <a href="/shop" className="btn btn-outline" onClick={e => { e.preventDefault(); navigate('/shop'); }}>See Full Menu →</a>
          </div>
          <div className="products-grid" id="home-grid">
            {featured.map(p => <ProductCard key={p.id} p={p} onAddToCart={doAddToCart} />)}
            <div className="product-card view-more-card" onClick={() => navigate('/shop')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '320px', cursor: 'pointer', background: 'linear-gradient(135deg,var(--biscuit-lt),var(--biscuit))', border: '2px dashed rgba(107,66,38,0.25)' }}>
              <div style={{ width: '56px', height: '56px', background: 'var(--white)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--sh-sm)', marginBottom: '16px', fontSize: '1.6rem', color: 'var(--choc)' }}>+</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--choc)', fontWeight: 600, marginBottom: '8px' }}>View More</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-mid)', textAlign: 'center', padding: '0 20px' }}>Explore our full collection</div>
            </div>
          </div>
        </div>
      </section>

      {/* FIRST TIME */}
      <section className="first-time-section" id="first-time">
        <div className="container">
          <div className="first-time-inner">
            <div className="ft-left reveal-l">
              <span className="eyebrow">New Here?</span>
              <h2 style={{ color: 'var(--choc)', marginBottom: '16px' }}>Not Sure What to Expect?</h2>
              <p style={{ color: 'var(--text-mid)', fontSize: '1rem', lineHeight: 1.85, fontWeight: 300, marginBottom: '28px' }}>We get it — ordering food online in Pakistan is a leap of faith. Here's exactly what happens when you place your first Moodmelt order.</p>
              <div className="ft-steps">
                {[
                  { n: 1, h: 'You order. We bake fresh.', p: 'Your brownies are baked from scratch after you order. Not stored, not frozen — made for you specifically.' },
                  { n: 2, h: 'Packed to stay perfect.', p: 'We use food-grade packaging that locks in the fudgy texture. They arrive exactly as they left our kitchen.' },
                  { n: 3, h: "One bite. You'll understand.", p: "Dense centre, slightly crisp edge, and a warmth that hits before you even finish chewing. That's the Moodmelt difference." },
                ].map(s => (
                  <div key={s.n} className="ft-step reveal"><div className="ft-step-num">{s.n}</div><div><h4>{s.h}</h4><p>{s.p}</p></div></div>
                ))}
              </div>
              <a href="/shop" className="btn btn-checkout-green" style={{ marginTop: '32px' }} onClick={e => { e.preventDefault(); navigate('/shop'); }}>Try Your First Box — Risk Free →</a>
            </div>
            <div className="ft-right reveal-r">
              <div className="ft-guarantee-card" style={{ textAlign: 'left' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--choc)', marginBottom: '10px', textAlign: 'left' }}>The Moodmelt Promise</h3>
                <p style={{ color: 'var(--text-mid)', fontSize: '0.88rem', lineHeight: 1.8, fontWeight: 300, textAlign: 'left' }}>If your brownies arrive damaged or you're genuinely unsatisfied for any reason, message us on WhatsApp within 24 hours. We'll make it right. No questions asked.</p>
                <a href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" className="btn btn-outline" style={{ marginTop: '20px', width: '100%', justifyContent: 'center' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.022-.535.152-.707.157-.156.347-.406.522-.609.174-.203.232-.347.347-.58.116-.231.058-.434-.029-.608-.087-.174-.785-1.893-1.075-2.592-.283-.682-.57-.59-.785-.6-.203-.01-.434-.012-.666-.012s-.609.087-.928.434c-.319.347-1.218 1.19-1.218 2.904s1.247 3.37 1.42 3.602c.174.232 2.453 3.746 5.944 5.252.832.358 1.481.572 1.987.733.834.265 1.594.228 2.194.138.67-.1 2.053-.84 2.343-1.651.29-.811.29-1.506.203-1.651-.087-.145-.319-.232-.667-.406z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.549 4.1 1.514 5.818L0 24l6.335-1.652A11.96 11.96 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/></svg>
                  Chat With Us First
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="story-section" id="story">
        <div className="container">
          <div className="story-inner">
            <div className="story-vis reveal-l">
              <div className="story-main" id="story-img-wrap">
                {STORY_IMG && <img src={STORY_IMG} alt="Our Story" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
              </div>
              <div className="story-accent-box">
                <div className="story-big-num" data-counter="100" data-suffix="%">0%</div>
                <p>Homemade Every Batch</p>
              </div>
            </div>
            <div className="reveal-r">
              <span className="eyebrow">Our Story</span>
              <h2 className="choc-drip">Melts Your Mood<br /><em>Within Seconds</em></h2>
              <div className="section-divider left" />
              <p className="section-sub" style={{ maxWidth: '100%', marginBottom: '20px' }}>Our main goal is not just to serve you with the finest brownies — beyond that, our main goal is to change your mood the moment you take your first bite, giving you a stress-free, joyful escape in the middle of a stressful life.</p>
              <p style={{ color: 'var(--text-mid)', fontSize: '0.88rem', lineHeight: 1.85, marginBottom: '28px', fontWeight: 300 }}>Every batch is handcrafted from scratch, using the finest imported cocoa and premium ingredients. No shortcuts. No compromise. From our kitchen to your door — nationwide.</p>
              <div className="story-features">
                {[
                  { h: 'Premium Imported Cocoa', p: 'Only the finest cocoa — because the chocolate is everything.' },
                  { h: 'Baked Fresh, Every Order', p: 'No pre-made batches. Your order is baked specifically for you.' },
                  { h: 'Packed to Stay Perfect', p: 'Every brownie arrives fudgy, fresh, and beautiful.' },
                ].map(f => (
                  <div key={f.h} className="story-feat reveal">
                    <div className="story-feat-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A47148" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg></div>
                    <div><h4>{f.h}</h4><p>{f.p}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="reviews-section" id="reviews">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="eyebrow reveal">Real Reviews</span>
            <h2 className="reveal">What Our Customers Say</h2>
            <div className="section-divider reveal" />
          </div>
        </div>
        <div style={{ position: 'relative' }}>
          <button className="reviews-nav-btn reviews-nav-prev" onClick={() => { const t = document.getElementById('reviews-track'); if (!t) return; const cur = new DOMMatrix(getComputedStyle(t).transform).m41; t.style.animation = 'none'; t.style.transform = `translateX(${cur - 320}px)`; t.style.transition = 'transform 0.4s ease'; clearTimeout(window._rvTimer); window._rvTimer = setTimeout(() => { t.style.transition = ''; t.style.transform = ''; t.style.animation = ''; }, 3000); }} aria-label="Previous">&#8249;</button>
          <div className="reviews-track-wrap">
            <div className="reviews-track" id="reviews-track">
              {[...REVIEWS, ...REVIEWS].map((r, i) => (
                <div key={i} className="review-card" onClick={() => setRvModal(r)}>
                  <div className="review-stars">{'★'.repeat(Math.min(r.rating || 5, 5))}</div>
                  <p className="review-text">"{r.review_text}"</p>
                  <div className="review-author">
                    <div className="review-ava">{r.image_url ? <img src={r.image_url} alt={r.customer_name} decoding="async" /> : r.customer_name[0].toUpperCase()}</div>
                    <div><div className="review-name">{r.customer_name}</div><div className="review-city">{r.customer_city || ''}</div></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button className="reviews-nav-btn reviews-nav-next" onClick={() => { const t = document.getElementById('reviews-track'); if (!t) return; const cur = new DOMMatrix(getComputedStyle(t).transform).m41; t.style.animation = 'none'; t.style.transform = `translateX(${cur + 320}px)`; t.style.transition = 'transform 0.4s ease'; clearTimeout(window._rvTimer); window._rvTimer = setTimeout(() => { t.style.transition = ''; t.style.transform = ''; t.style.animation = ''; }, 3000); }} aria-label="Next">&#8250;</button>
        </div>
      </section>

      {/* REVIEW MODAL */}
      {rvModal && (
        <div className="review-modal-overlay open" onClick={e => { if (e.target === e.currentTarget) setRvModal(null); }}>
          <div className="review-modal-box">
            <button className="review-modal-close" onClick={() => setRvModal(null)} />
            {(rvModal.video_url || rvModal.image_url) && (
              <div className="review-modal-media">
                {rvModal.video_url ? <video controls><source src={rvModal.video_url} /></video> : <img src={rvModal.image_url} alt={rvModal.customer_name} />}
              </div>
            )}
            <div className="review-modal-stars">{'★'.repeat(rvModal.rating || 5)}</div>
            <p className="review-modal-text">"{rvModal.review_text}"</p>
            <div className="review-modal-author">
              <div className="review-modal-ava"><div style={{ width: '100%', height: '100%', background: 'var(--biscuit)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', color: 'var(--choc)' }}>{rvModal.customer_name[0]}</div></div>
              <div><div className="review-modal-name">{rvModal.customer_name}</div><div className="review-modal-city">{rvModal.customer_city || ''}</div></div>
            </div>
          </div>
        </div>
      )}

      {lbUrl && <WALightbox urls={WA_PROOF_IMGS} startUrl={lbUrl} onClose={() => setLbUrl(null)} />}
      <Footer />
      <WAFloat />
    </>
  );
}

// ── SHOP PAGE ─────────────────────────────────────────────────────────────
const MOOD_SVGS = {
  happy:   `<svg viewBox="0 0 56 56" fill="none" style="width:20px;height:20px"><circle cx="28" cy="28" r="22" stroke="#A47148" stroke-width="2.5"/><path d="M19 32c2 4 6 7 9 7s7-3 9-7" stroke="#A47148" stroke-width="2.5" stroke-linecap="round"/><circle cx="21" cy="24" r="2.5" fill="#A47148"/><circle cx="35" cy="24" r="2.5" fill="#A47148"/></svg>`,
  stressed:`<svg viewBox="0 0 56 56" fill="none" style="width:20px;height:20px"><circle cx="28" cy="28" r="22" stroke="#A47148" stroke-width="2.5"/><path d="M19 36c2-4 6-6 9-6s7 2 9 6" stroke="#A47148" stroke-width="2.5" stroke-linecap="round"/><circle cx="21" cy="27" r="2" fill="#A47148"/><circle cx="35" cy="27" r="2" fill="#A47148"/></svg>`,
  gifting: `<svg viewBox="0 0 56 56" fill="none" style="width:20px;height:20px"><rect x="12" y="26" width="32" height="22" rx="2" stroke="#A47148" stroke-width="2.5"/><rect x="10" y="18" width="36" height="10" rx="2" stroke="#A47148" stroke-width="2.5"/><path d="M28 18v30" stroke="#A47148" stroke-width="2.5"/></svg>`,
  craving: `<svg viewBox="0 0 56 56" fill="none" style="width:20px;height:20px"><circle cx="28" cy="28" r="22" stroke="#A47148" stroke-width="2.5"/><path d="M20 30c0 0 2 6 8 6s8-6 8-6" stroke="#A47148" stroke-width="2.5" stroke-linecap="round"/><circle cx="21" cy="24" r="2.5" fill="#A47148"/><circle cx="35" cy="24" r="2.5" fill="#A47148"/></svg>`,
};

function ShopPage() {
  const { addToCart } = useCart();
  const { path, navigate } = useRouter();
  const showToast = useToast();
  const [checked, setChecked] = useState({});
  const [sort, setSort] = useState('default');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false); // mobile filter toggle

  const hasFilter = Object.values(checked).some(v => v && v.length > 0);

  useEffect(() => {
    trackToSheet('visit', { page: 'shop' });
    const mood = new URLSearchParams(path.split('?')[1] || '').get('mood');
    if (mood) setTimeout(() => setChecked({ mood: [mood] }), 100);
  }, []);

  useHeadingLines(); useCardReveal(sort + JSON.stringify(checked));

  const grouped = {};
  FILTERS.forEach(f => { if (!grouped[f.group_name]) grouped[f.group_name] = { label: f.group_label, options: [] }; grouped[f.group_name].options.push(f); });

  const toggleFilter = (group, value) => setChecked(prev => { const arr = prev[group] || []; return { ...prev, [group]: arr.includes(value) ? [] : [value] }; });

  // When no filter active → show 11 all-variants products
  // When filter active → show matching products from hidden PRODUCTS array
  const getFilterSlug = (p) => {
    if (p.slug.includes('classic-fudge')) return 'classic-fudge';
    if (p.slug.includes('choco-burst')) return 'choco-burst';
    if (p.slug.includes('ivory-indulgence')) return 'ivory-indulgence';
    if (p.slug.includes('milk-decadence')) return 'milk-decadence';
    if (p.slug.includes('midnight-ivory-fusion')) return 'midnight-ivory-fusion';
    if (p.slug.includes('velvet-duo-bliss')) return 'velvet-duo-bliss';
    if (p.slug.includes('classic-cocoa-harmony')) return 'classic-cocoa-harmony';
    if (p.slug.includes('triple-chocolate-royale')) return 'triple-chocolate-royale';
    if (p.slug.includes('wallnut-noir') || p.slug.includes('walnut-noir')) return 'walnut-noir';
    if (p.slug.includes('golden-hazel-royale')) return 'golden-hazel-royale';
    if (p.slug.includes('cashew-velvet-elite')) return 'cashew-velvet-elite';
    return p.slug;
  };

  // Mood assignments for the 33 hidden products
  // Happy: Classic Fudge, Choco Burst, Velvet Duo Bliss, Triple Chocolate Royale → single + 4pcs
  // Craving: Milk Decadence, Classic Cocoa Harmony, Walnut Noir, Midnight Ivory Fusion → single + 4pcs
  // Stressed: Ivory Indulgence, Golden Hazel Royale, Cashew Velvet Elite → single + 4pcs
  // Gifting: all 11 flavours → 6pcs only
  const MOOD_FLAVOURS = {
    happy:   ['classic-fudge','choco-burst','velvet-duo-bliss','triple-chocolate-royale'],
    craving: ['milk-decadence','classic-cocoa-harmony','walnut-noir','midnight-ivory-fusion'],
    stressed:['ivory-indulgence','golden-hazel-royale','cashew-velvet-elite'],
    gifting: ['classic-fudge','choco-burst','ivory-indulgence','milk-decadence','classic-cocoa-harmony','midnight-ivory-fusion','velvet-duo-bliss','triple-chocolate-royale','walnut-noir','golden-hazel-royale','cashew-velvet-elite'],
  };

  const filteredHiddenProducts = PRODUCTS.filter(p => {
    const moods = Array.isArray(p.mood) ? p.mood : [];
    const fslug = getFilterSlug(p);
    if (checked.mood?.length) {
      const m = checked.mood[0];
      const allowedFlavours = MOOD_FLAVOURS[m] || [];
      if (!allowedFlavours.includes(fslug)) return false;
      if (m === 'gifting') { if (p.type !== 'box' || p.pieces !== 6) return false; }
      else { if (p.type !== 'single' && !(p.type === 'box' && p.pieces === 4)) return false; }
    }
    if (checked.flavour?.length) { if (!checked.flavour.includes(fslug)) return false; }
    if (checked.packaging?.length) { const pk = p.variant?.includes('4') ? 'box4' : p.variant?.includes('6') ? 'box6' : 'single'; if (!checked.packaging.includes(pk)) return false; }
    return true;
  });

  const sorted = [...filteredHiddenProducts].sort((a, b) => { if (sort === 'price-low') return a.price - b.price; if (sort === 'price-high') return b.price - a.price; return 0; });

  const handleSearch = (q) => {
    setSearchQuery(q);
    if (q.trim().length < 2) { setSearchSuggestions([]); setShowSuggestions(false); return; }
    const lower = q.toLowerCase();
    const allSearchable = [...ALL_VARIANTS_PRODUCTS, ...PRODUCTS];
    const matches = allSearchable.filter(p => p.name.toLowerCase().includes(lower) || (p.short_desc||'').toLowerCase().includes(lower) || (p.variant||'').toLowerCase().includes(lower)).slice(0, 6);
    setSearchSuggestions(matches); setShowSuggestions(true);
  };

  const searchFiltered = searchQuery.trim()
    ? [...ALL_VARIANTS_PRODUCTS, ...PRODUCTS].filter(p => { const l = searchQuery.toLowerCase(); return p.name.toLowerCase().includes(l) || (p.short_desc||'').toLowerCase().includes(l) || (p.variant||'').toLowerCase().includes(l); })
    : null;

  // Default (no filter, no search): show 11 all-variants products
  const displayProducts = searchFiltered || (hasFilter ? sorted : ALL_VARIANTS_PRODUCTS);

  const doAddToCart = (p, fudge) => {
    const fudgeLabel = fudge === 'extra' ? 'Extra Fudge' : 'Normal Fudge';
    const isVP = Array.isArray(p.variants) && p.variants.length > 0;
    const cartPrice = isVP ? p.variants[0].price : (p.price || 0);
    const cartVariant = isVP ? `${p.variants[0].label} · ${fudgeLabel}` : `${p.variant || 'Single Brownie'} · ${fudgeLabel}`;
    const cartType = isVP ? (p.variants[0].type === 'single' ? 'single' : 'box') : (p.type || 'single');
    const cartPieces = isVP ? (p.variants[0].pieces || 1) : (p.pieces || 1);
    addToCart({ id: `${p.id}-${p.slug}-${fudge}`, name: p.name, variant: cartVariant, fudge, price: cartPrice, emoji: p.emoji, image: p.images[0] || null, type: cartType, pieces: cartPieces, slug: p.slug, productId: p.id });
    showToast(`✓ ${p.name} (${fudgeLabel}) added!`);
  };

  const filterPanel = (
    <div className="filter-card">
      <div className="filter-head"><h3>Filters</h3><span className="clear-btn" onClick={() => { setChecked({}); setFilterOpen(false); }}>Clear all</span></div>
      {Object.entries(grouped).map(([group, data]) => (
        <div key={group} className="filter-group">
          <div className="filter-g-title">{data.label}</div>
          {data.options.map(opt => (
            <div key={opt.id} className="filter-opt">
              {group === 'mood' && MOOD_SVGS[opt.value] ? <div className="filter-opt-icon filter-opt-svg" dangerouslySetInnerHTML={{ __html: MOOD_SVGS[opt.value] }} /> : null}
              <input type="checkbox" id={`f-${opt.id}`} checked={(checked[group] || []).includes(opt.value)} onChange={() => { toggleFilter(group, opt.value); setFilterOpen(false); }} />
              <label htmlFor={`f-${opt.id}`}>{opt.label}</label>
            </div>
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <>
      <div className="page-hero" id="shop-hero-bg">
        <div className="page-hero-overlay" />
        <div className="container"><h1>Our Brownies</h1><p>Handcrafted. Fresh-baked. Made to melt your mood.</p></div>
      </div>
      <div className="container">
        <div className="shop-layout">
          {/* Desktop filter sidebar */}
          <aside className="filters-panel desktop-filters">
            {filterPanel}
          </aside>

          {/* Mobile: filter strip + search bar on same row */}
          <div className="mobile-shop-topbar">
            <div className="mobile-filter-strip">
              <div className="mobile-filter-tab" onClick={() => setFilterOpen(o => !o)}>
                <span className="mf-label">Filters Panel</span>
                <span className="mf-arrow">{filterOpen ? '←' : '→'}</span>
                <span className="mf-open-txt">{filterOpen ? 'Close' : 'Open'}</span>
                {hasFilter && <span className="mf-dot" />}
              </div>
              {filterOpen && <div className="mobile-filter-panel">{filterPanel}</div>}
            </div>
            <div className="mobile-search-inline">
              <div className="shop-search-box">
                <span className="shop-search-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>
                <input className="shop-search-input" type="text" placeholder="Search brownies…" value={searchQuery} onChange={e => handleSearch(e.target.value)} onFocus={() => searchQuery.length >= 2 && setShowSuggestions(true)} onBlur={() => setTimeout(() => setShowSuggestions(false), 180)} autoComplete="off" />
                {searchQuery && <button className="shop-search-clear" onClick={() => { setSearchQuery(''); setSearchSuggestions([]); setShowSuggestions(false); }}>✕</button>}
              </div>
            </div>
          </div>

          <div className="products-main">
            {/* Search — desktop only (mobile has it in topbar) */}
            <div className="shop-search-wrap desktop-search-only">
              <div className="shop-search-box">
                <span className="shop-search-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>
                <input className="shop-search-input" type="text" placeholder="Search brownies…" value={searchQuery} onChange={e => handleSearch(e.target.value)} onFocus={() => searchQuery.length >= 2 && setShowSuggestions(true)} onBlur={() => setTimeout(() => setShowSuggestions(false), 180)} autoComplete="off" />
                {searchQuery && <button className="shop-search-clear" onClick={() => { setSearchQuery(''); setSearchSuggestions([]); setShowSuggestions(false); }}>✕</button>}
              </div>
              {showSuggestions && searchSuggestions.length > 0 && (
                <div className="shop-suggestions">
                  {searchSuggestions.map(p => (
                    <div key={p.id} className="shop-suggestion-item" onMouseDown={() => { navigate(`/product/${p.slug}`); }}>
                      <div className="sug-thumb">{p.images[0] ? <img src={p.images[0]} alt={p.name} decoding="async" /> : p.emoji}</div>
                      <div className="sug-info"><div className="sug-name">{p.name}</div><div className="sug-variant">{p.variant || 'All Variants'} · Rs.{p.price?.toLocaleString() || (p.variants?.[0]?.price?.toLocaleString())}</div></div>
                      <span className="sug-arrow">→</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="shop-topbar">
              <span className="shop-count">{displayProducts.length} product{displayProducts.length !== 1 ? 's' : ''}</span>
              <select className="sort-sel" value={sort} onChange={e => setSort(e.target.value)}>
                <option value="default">Sort: Featured</option>
                <option value="price-low">Price: Low → High</option>
                <option value="price-high">Price: High → Low</option>
              </select>
            </div>
            <div className="products-grid">
              {!displayProducts.length ? <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px', color: 'var(--text-mid)' }}>No products found.</div>
                : displayProducts.map(p => <ProductCard key={p.id} p={p} onAddToCart={doAddToCart} />)}
            </div>
          </div>
        </div>
      </div>
      <Footer /><WAFloat msg="Hi Moodmelt!" />
    </>
  );
}


// ── ALL-VARIANTS PRODUCT PAGE ─────────────────────────────────────────────
function AllVariantsProductPage({ slug }) {
  const { addToCart } = useCart();
  const { navigate } = useRouter();
  const showToast = useToast();
  const [mainImg, setMainImg] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [qty, setQty] = useState(4);
  const [fudge, setFudge] = useState(null);
  const [fudgeErr, setFudgeErr] = useState(false);
  const [qtyErr, setQtyErr] = useState('');

  const product = ALL_VARIANTS_PRODUCTS.find(p => p.slug === slug);

  useEffect(() => {
    if (product) {
      document.title = `${product.name} — Moodmelt`;
      trackToSheet('visit', { page: 'product', product_name: product.name });
      setMainImg(product.images[0] || null);
      setSelectedVariant(0);
      setQty(product.variants[0].type === 'single' ? 4 : 1);
      // Meta Pixel: ViewContent
      if (window.fbq) fbq('track', 'ViewContent', {
        content_name: product.name,
        content_ids: [String(product.id)],
        content_type: 'product',
        value: product.variants[0].price,
        currency: 'PKR',
      });
    }
    document.querySelectorAll('section,.detail-page').forEach(s => s.classList.add('section-visible'));
  }, [slug]);

  useHeadingLines();

  if (!product) return (
    <div style={{ textAlign: 'center', padding: '120px', color: 'var(--text-mid)' }}>
      Product not found. <a href="/shop" onClick={e => { e.preventDefault(); navigate('/shop'); }} style={{ color: 'var(--caramel)' }}>Shop All</a>
    </div>
  );

  const variant = product.variants[selectedVariant];
  const imgs = product.images || [];

  // Suggested products from ALL_VARIANTS_PRODUCTS (exclude self)
  const related = ALL_VARIANTS_PRODUCTS.filter(p => p.slug !== slug).slice(0, 3);

  const handleVariantChange = (idx) => {
    setSelectedVariant(idx);
    setQty(product.variants[idx].type === 'single' ? 4 : 1);
    setQtyErr('');
  };

  const validateQty = (q, v) => {
    if (v.type === 'single') {
      if (q < 4 || q % 2 !== 0) return 'Add in 4 or 6 (or their multiples)';
    }
    if (q < 1) return 'Minimum 1';
    return '';
  };

  const handleQtyChange = (val) => {
    const n = Math.max(variant.type === 'single' ? 4 : 1, val);
    setQty(n);
    setQtyErr(validateQty(n, variant));
  };

  const doAddToCart = () => {
    if (!fudge) { setFudgeErr(true); return; }
    const err = validateQty(qty, variant);
    if (err) { setQtyErr(err); return; }
    setFudgeErr(false); setQtyErr('');
    const fudgeLabel = fudge === 'extra' ? 'Extra Fudge' : 'Normal Fudge';
    const cartPieces = variant.type === 'single' ? 1 : (variant.pieces || (variant.type === 'box' && variant.label.includes('4') ? 4 : 6));
    const cartQty = variant.type === 'single' ? qty : 1;
    addToCart({
      id: `${product.id}-${product.slug}-${variant.type}-${selectedVariant}-${fudge}`,
      name: product.name,
      variant: `${variant.label} · ${fudgeLabel}`,
      fudge, price: variant.price,
      emoji: product.emoji || '🍫',
      image: imgs[0] || null,
      type: variant.type === 'single' ? 'single' : 'box',
      pieces: cartPieces,
      quantity: cartQty,
      slug: product.slug, productId: product.id,
    });
    showToast(`✓ ${product.name} — ${variant.label} (${fudgeLabel})${cartQty > 1 ? ` ×${cartQty}` : ''} added!`);
    setQty(variant.type === 'single' ? 4 : 1);
  };

  return (
    <>
      <div className="detail-page">
        <div className="container">
          <div className="detail-grid">
            <div className="detail-gallery">
              <div className="detail-main-img">
                {(mainImg || imgs[0]) ? <img src={mainImg || imgs[0]} alt={product.name} decoding="async" fetchPriority="high" /> : <span style={{ fontSize: '5rem' }}>{product.emoji || '🍫'}</span>}
              </div>
              {imgs.length > 1 && (
                <div className="detail-thumbs">
                  {imgs.map((img, i) => <div key={i} className={`d-thumb${img === (mainImg || imgs[0]) ? ' active' : ''}`} onClick={() => setMainImg(img)}><img src={img} alt="" decoding="async" /></div>)}
                </div>
              )}
            </div>
            <div className="detail-info">
              <div className="breadcrumb">
                <a href="/" onClick={e => { e.preventDefault(); navigate('/'); }}>Home</a><span className="sep">/</span>
                <a href="/shop" onClick={e => { e.preventDefault(); navigate('/shop'); }}>Shop</a><span className="sep">/</span>
                <span>{product.name}</span>
              </div>
              {product.badge && <div className="detail-badge">{product.badge}</div>}
              <h1 className="detail-name heading-line">{product.name}</h1>
              <p className="detail-desc">{product.description || product.short_desc || ''}</p>
              <div className="detail-price">Rs.<span>{variant.price.toLocaleString()}</span></div>
              {variant.type === 'single' && <div style={{ fontSize: '0.82rem', color: 'var(--caramel)', fontWeight: 500, marginTop: '-18px', marginBottom: '22px' }}>Add in 4 or 6 (or their multiples)</div>}
              {variant.type !== 'single' && variant.pieces > 1 && <div style={{ fontSize: '0.82rem', color: 'var(--caramel)', fontWeight: 500, marginTop: '-18px', marginBottom: '22px' }}>That's just Rs.{Math.round(variant.price / variant.pieces)} per brownie</div>}

              <div className="reserve-batch-badge"><span className="reserve-batch-dot" />Fixed Batches Daily — Reserve Your Spot Before It Fills</div>

              {/* Variant selector — labels only, no price inside button */}
              <div className="opt-label">Variants</div>
              <div className="opt-btns">
                {product.variants.map((v, i) => (
                  <button key={i} className={`opt-btn${selectedVariant === i ? ' active' : ''}`} onClick={() => handleVariantChange(i)}>
                    {v.label}
                  </button>
                ))}
              </div>

              {/* Quantity */}
              <div className="opt-label" style={{ marginTop: '18px' }}>Quantity</div>
              <div className="qty-row">
                <button className="qty-s-btn" onClick={() => handleQtyChange(qty - (variant.type === 'single' ? 2 : 1))}>−</button>
                <span className="qty-s-num">{qty}</span>
                <button className="qty-s-btn" onClick={() => handleQtyChange(qty + (variant.type === 'single' ? 2 : 1))}>+</button>
              </div>
              {qtyErr && <div className="detail-fudge-err">{qtyErr}</div>}

              {/* Fudge type */}
              <div className="opt-label" style={{ marginTop: '20px' }}>Fudge Type <span style={{ color: 'var(--error)', fontWeight: 700 }}>*</span></div>
              <div className="detail-fudge-opts">
                {FUDGE_OPTIONS.map(opt => (
                  <button key={opt.value} className={`detail-fudge-btn${fudge === opt.value ? ' selected' : ''}`} onClick={() => { setFudge(opt.value); setFudgeErr(false); }}>
                    {opt.label}
                  </button>
                ))}
              </div>
              {fudgeErr && <div className="detail-fudge-err">Please select a fudge type before adding to cart</div>}

              <button className="btn btn-dark btn-full btn-checkout-green" onClick={doAddToCart} style={{ marginBottom: '10px', marginTop: '18px' }}>Add to Cart — Order Fresh</button>
              <button className="btn btn-outline btn-full" onClick={() => navigate('/shop')}>← View All Brownies</button>

              <div className="detail-trust">
                <span className="d-badge">Freshly Baked</span><span className="d-badge">100% Homemade</span>
                <span className="d-badge">Nationwide</span><span className="d-badge">Imported Cocoa</span>
              </div>
              {product.ingredients && <div className="ingredients-panel"><h4>Ingredients</h4><p>{product.ingredients}</p></div>}
            </div>
          </div>

          {/* You Might Also Love */}
          {related.length > 0 && (
            <div id="upsell-section" style={{ marginTop: '64px', paddingTop: '48px', borderTop: '1px solid var(--border)' }}>
              <span className="eyebrow">You Might Also Love</span>
              <div className="products-grid" style={{ marginTop: '28px' }}>
                {related.map(p => <ProductCard key={p.id} p={p} onAddToCart={() => navigate(`/product/${p.slug}`)} extraClass="card-visible" />)}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer /><WAFloat msg={`Hi! I'm interested in ${product.name}`} />
    </>
  );
}

// ── PRODUCT DETAIL PAGE ───────────────────────────────────────────────────
function ProductPage({ slug }) {
  const { addToCart } = useCart();
  const { navigate } = useRouter();
  const showToast = useToast();
  const [qty, setQty] = useState(1);
  const [mainImg, setMainImg] = useState(null);
  const [fudge, setFudge] = useState(null);
  const [fudgeErr, setFudgeErr] = useState(false);

  const product = PRODUCTS.find(p => p.slug === slug);

  useEffect(() => {
    if (product) { document.title = `${product.name} — Moodmelt`; trackToSheet('visit', { page: 'product', product_name: product.name }); setMainImg(product.images[0] || null); }
    document.querySelectorAll('section,.detail-page').forEach(s => s.classList.add('section-visible'));
  }, [slug]);

  useHeadingLines();

  if (!product) return (
    <div style={{ textAlign: 'center', padding: '120px', color: 'var(--text-mid)' }}>
      Product not found. <a href="/shop" onClick={e => { e.preventDefault(); navigate('/shop'); }} style={{ color: 'var(--caramel)' }}>Shop All</a>
    </div>
  );

  const imgs = product.images || [];
  const related = PRODUCTS.filter(p => p.slug !== slug && p.mood.some(m => product.mood.map(x=>x.toLowerCase()).includes(m.toLowerCase()))).slice(0, 3);

  const doAddToCart = () => {
    if (!fudge) { setFudgeErr(true); return; }
    setFudgeErr(false);
    const fudgeLabel = fudge === 'extra' ? 'Extra Fudge' : 'Normal Fudge';
    addToCart({ id: `${product.id}-${product.slug}-${fudge}`, name: product.name, variant: `${product.variant} · ${fudgeLabel}`, fudge, price: product.price, emoji: product.emoji || '🍫', image: imgs[0] || null, type: product.type || 'box', pieces: product.pieces || 1, quantity: qty, slug: product.slug, productId: product.id });
    showToast(`✓ ${product.name} (${fudgeLabel})${qty > 1 ? ` ×${qty}` : ''} added!`);
    setQty(1);
  };

  return (
    <>
      <div className="detail-page">
        <div className="container">
          <div className="detail-grid">
            <div className="detail-gallery">
              <div className="detail-main-img">
                {(mainImg || imgs[0]) ? <img src={mainImg || imgs[0]} alt={product.name} decoding="async" fetchPriority="high" /> : <span style={{ fontSize: '5rem' }}>{product.emoji || '🍫'}</span>}
              </div>
              {imgs.length > 1 && (
                <div className="detail-thumbs">
                  {imgs.map((img, i) => <div key={i} className={`d-thumb${img === (mainImg || imgs[0]) ? ' active' : ''}`} onClick={() => setMainImg(img)}><img src={img} alt="" decoding="async" /></div>)}
                </div>
              )}
            </div>
            <div className="detail-info">
              <div className="breadcrumb">
                <a href="/" onClick={e => { e.preventDefault(); navigate('/'); }}>Home</a><span className="sep">/</span>
                <a href="/shop" onClick={e => { e.preventDefault(); navigate('/shop'); }}>Shop</a><span className="sep">/</span>
                <span>{product.name}</span>
              </div>
              {product.badge && <div className="detail-badge">{product.badge}</div>}
              <h1 className="detail-name heading-line">{product.name}</h1>
              <p className="detail-desc">{product.description || product.short_desc || ''}</p>
              <div className="detail-price">Rs.{product.price.toLocaleString()}</div>
              {product.pieces > 1 && <div style={{ fontSize: '0.82rem', color: 'var(--caramel)', fontWeight: 500, marginTop: '-18px', marginBottom: '22px' }}>That's just Rs.{Math.round(product.price / product.pieces)} per brownie</div>}
              <div className="reserve-batch-badge"><span className="reserve-batch-dot" />Fixed Batches Daily — Reserve Your Spot Before It Fills</div>
              <div className="opt-label">Variant</div>
              <div className="opt-btns"><button className="opt-btn active">{product.variant}</button></div>
              <div className="opt-label" style={{ marginTop: '18px' }}>Quantity</div>
              <div className="qty-row">
                <button className="qty-s-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span className="qty-s-num">{qty}</span>
                <button className="qty-s-btn" onClick={() => setQty(q => q + 1)}>+</button>
              </div>

              {/* Fudge type selector */}
              <div className="opt-label" style={{ marginTop: '20px' }}>Fudge Type <span style={{ color: 'var(--error)', fontWeight: 700 }}>*</span></div>
              <div className="detail-fudge-opts">
                {FUDGE_OPTIONS.map(opt => (
                  <button key={opt.value} className={`detail-fudge-btn${fudge === opt.value ? ' selected' : ''}`} onClick={() => { setFudge(opt.value); setFudgeErr(false); }}>
                    {opt.label}
                  </button>
                ))}
              </div>
              {fudgeErr && <div className="detail-fudge-err">Please select a fudge type before adding to cart</div>}

              <button className="btn btn-dark btn-full btn-checkout-green" onClick={doAddToCart} style={{ marginBottom: '10px', marginTop: '18px' }}>Add to Cart — Order Fresh</button>
              <button className="btn btn-outline btn-full" onClick={() => navigate('/shop')}>← View All Brownies</button>
              <div className="detail-trust">
                <span className="d-badge">Freshly Baked</span><span className="d-badge">100% Homemade</span>
                <span className="d-badge">Nationwide</span><span className="d-badge">Imported Cocoa</span>
              </div>
              {product.ingredients && <div className="ingredients-panel"><h4>Ingredients</h4><p>{product.ingredients}</p></div>}
            </div>
          </div>

          {related.length > 0 && (
            <div id="upsell-section" style={{ marginTop: '64px', paddingTop: '48px', borderTop: '1px solid var(--border)' }}>
              <span className="eyebrow">You Might Also Love</span>
              <div className="products-grid" style={{ marginTop: '28px' }}>
                {related.map(p => <ProductCard key={p.id} p={p} onAddToCart={(prod, fudge) => { const fudgeLabel = fudge === 'extra' ? 'Extra Fudge' : 'Normal Fudge'; addToCart({ id: `${p.id}-${p.slug}-${fudge}`, name: p.name, variant: `${p.variant} · ${fudgeLabel}`, fudge, price: p.price, emoji: p.emoji, image: p.images[0] || null, type: p.type, pieces: p.pieces, slug: p.slug, productId: p.id }); showToast(`✓ ${p.name} (${fudgeLabel}) added!`); }} />)}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer /><WAFloat />
    </>
  );
}

// ── CHECKOUT PAGE ─────────────────────────────────────────────────────────
function CheckoutPage() {
  const { cart, cartTotal, appliedDiscount, saveDiscount, clearDiscount, clearCart } = useCart();
  const { navigate } = useRouter();
  const showToast = useToast();
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', area: '', city: '', province: '', notes: '', payment: 'cod', giftMsg: '', giftOn: false });
  const [delivery, setDelivery] = useState({ charge: 0, zone: '', days: '' });
  const [discountCode, setDiscountCode] = useState('');
  const [discMsg, setDiscMsg] = useState({ text: '', ok: false });
  const [placing, setPlacing] = useState(false);
  const [citySuggestions, setCitySuggestions] = useState([]);
  const [showCitySug, setShowCitySug] = useState(false);
  const [areaSuggestions, setAreaSuggestions] = useState([]);
  const [showAreaSug, setShowAreaSug] = useState(false);

  useEffect(() => {
    trackToSheet('visit', { page: 'checkout' });
    clearDiscount(); setDiscountCode(''); setDiscMsg({ text: '', ok: false });
  }, []);

  const handleCityInput = (val) => {
    setForm(f => ({ ...f, city: val, area: '' }));
    setDelivery({ charge: 0, zone: '', days: '' });
    const matches = getCitySuggestions(val);
    setCitySuggestions(matches); setShowCitySug(matches.length > 0);
  };

  const selectCity = (item) => {
    setForm(f => ({ ...f, city: item.city, area: '' }));
    setDelivery({ charge: item.charge, zone: item.zone, days: item.days });
    setCitySuggestions([]); setShowCitySug(false);
  };

  const handleAreaInput = (val) => {
    setForm(f => ({ ...f, area: val }));
    const allAreas = getAreasForCity(form.city);
    const filtered = val.trim() ? allAreas.filter(a => a.area.toLowerCase().includes(val.toLowerCase())) : allAreas;
    setAreaSuggestions(filtered); setShowAreaSug(filtered.length > 0);
  };

  const selectArea = (item) => {
    setForm(f => ({ ...f, area: item.area }));
    setDelivery({ charge: item.charge, zone: item.zone, days: item.days });
    setAreaSuggestions([]); setShowAreaSug(false);
  };

  const applyDiscount = () => {
    if (!discountCode.trim()) return;
    const result = validateDiscount(discountCode, cartTotal());
    if (result.valid) { saveDiscount(result); setDiscMsg({ text: `✓ ${result.value}% off applied!`, ok: true }); }
    else setDiscMsg({ text: result.error, ok: false });
  };

  const sub = cartTotal();
  const disc = appliedDiscount ? Math.round(sub * appliedDiscount.value / 100) : 0;
  const total = sub - disc + delivery.charge;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cart.length) return;
    setPlacing(true);
    const orderNumber = generateOrderNumber();
    const orderData = {
      order_number: orderNumber,
      customer_name: form.name, customer_phone: form.phone, customer_email: form.email,
      address: `${form.address}${form.area ? ', ' + form.area : ''}`,
      area: form.area, city: form.city, province: form.province,
      notes: form.notes.trim(),
      gift_message: form.giftOn ? form.giftMsg : '',
      items: cart.map(i => ({ name: i.name, variant: i.variant, price: i.price, quantity: i.quantity, slug: i.slug })),
      subtotal: sub, discount_amount: disc, discount_code: appliedDiscount?.code || null,
      delivery_charge: delivery.charge, delivery_zone: delivery.zone, delivery_days: delivery.days,
      total, payment_method: form.payment,
    };

    // Track order — fire with keepalive (survives navigation)
    trackToSheet('order', { customer_name: form.name, order_number: orderNumber, total, products: cart.map(i => `${i.name} x${i.quantity}`).join(', ') });
    // Meta Pixel: Purchase
    if (window.fbq) fbq('track', 'Purchase', {
      value: total,
      currency: 'PKR',
      content_ids: cart.map(i => String(i.id)),
      content_type: 'product',
      num_items: cart.reduce((s, i) => s + i.quantity, 0),
    });

    // Fetch analytics (runs in parallel with a 300ms grace for track to fire)
    const [analyticsReport] = await Promise.all([
      fetchAnalyticsReport(),
      new Promise(r => setTimeout(r, 300)),
    ]);

    // Send email
    const emailSent = await sendOrderEmail(orderData, analyticsReport);

    // Send second email to influencer linked to discount code (if configured)
    const usedCode = orderData.discount_code ? orderData.discount_code.toUpperCase() : '';
    if (usedCode && DISCOUNT_EMAILJS[usedCode]) {
      const dcfg = DISCOUNT_EMAILJS[usedCode];
      try {
        emailjs.init(dcfg.publicKey);
        await emailjs.send(dcfg.serviceId, dcfg.templateId, {
          to_email:      dcfg.toEmail || 'moodmeltteam@gmail.com',
          customer_name: orderData.customer_name,
          order_number:  orderData.order_number,
          discount_code: usedCode,
          order_items:   orderData.order_items || orderData.products,
          total:         orderData.total,
        });
      } catch(e) { console.warn('Influencer email failed:', e); }
      // Re-init main emailjs key after
      emailjs.init(CONFIG.emailjs.publicKey);
    }
    if (!emailSent) console.warn('Email failed — order still placed');

    // Build WhatsApp URL
    const waUrl = buildWAUrl(orderData);

    clearCart(); clearDiscount();
    navigate(`/success?order=${orderNumber}&wa=${encodeURIComponent(waUrl)}`);
  };

  return (
    <>
      <div className="checkout-page">
        <div className="container">
          <div style={{ marginBottom: '28px' }}>
            <a href="/shop" onClick={e => { e.preventDefault(); navigate('/shop'); }} style={{ color: 'var(--caramel)', fontSize: '0.85rem', fontWeight: 600 }}>← Back to Shop</a>
          </div>
          <div className="checkout-layout">
            <div className="checkout-form-box">
              <h2 className="co-title">Your Details</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group"><label className="form-label">Full Name *</label><input type="text" className="form-control" placeholder="Your full name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
                  <div className="form-group"><label className="form-label">Phone Number *</label><input type="tel" className="form-control" placeholder="+92 3XX XXXXXXX" required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
                </div>
                <div className="form-group"><label className="form-label">Email (optional)</label><input type="email" className="form-control" placeholder="For order confirmation" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Street Address *</label><input type="text" className="form-control" placeholder="House/Flat, Street" required value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} /></div>
                <div className="form-group">
                  <label className="form-label">State / Province *</label>
                  <select className="form-control" required value={form.province} onChange={e => {
                    const prov = e.target.value;
                    setForm(f => ({ ...f, province: prov }));
                    if (!form.city.trim() && prov) {
                      const zone = DELIVERY_ZONES.find(z => z.state === prov);
                      if (zone) setDelivery({ charge: zone.charge, zone: zone.name, days: zone.estimated_days });
                    }
                  }}>
                    <option value="">Select province</option>
                    {['Sindh','Punjab','Khyber Pakhtunkhwa','Balochistan','Azad Kashmir','Gilgit Baltistan','Islamabad'].map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">City *{delivery.charge > 0 && <span style={{ marginLeft: '10px', fontSize: '0.78rem', fontWeight: 600, color: '#27ae60' }}>✓ Rs.{delivery.charge} · {delivery.days}</span>}</label>
                    <div className="autocomplete-wrap">
                      <input type="text" className="form-control" placeholder="e.g. Karachi, Lahore" required value={form.city}
                        onChange={e => handleCityInput(e.target.value)}
                        onFocus={() => form.city.length >= 1 && setShowCitySug(true)}
                        onBlur={() => setTimeout(() => { setShowCitySug(false); if (form.city.trim()) { const d = lookupDeliveryByCity(form.city); if (d.charge) setDelivery(d); } }, 180)} autoComplete="off" />
                      {showCitySug && citySuggestions.length > 0 && (
                        <div className="autocomplete-dropdown">
                          {citySuggestions.map((item, i) => (
                            <div key={i} className="autocomplete-item" onMouseDown={() => selectCity(item)}>
                              <span className="ac-city">{item.city}</span>
                              <span className="ac-meta">{item.state ? item.state + ' · ' : ''}{item.zone} · Rs.{item.charge} · {item.days}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Area <span style={{ color: 'var(--text-light)', fontWeight: 300 }}>{getAreasForCity(form.city).length > 0 ? '— select area' : '(optional)'}</span></label>
                    <div className="autocomplete-wrap">
                      <input type="text" className="form-control"
                        placeholder={getAreasForCity(form.city).length > 0 ? 'Click to see areas' : 'e.g. DHA, Gulberg'}
                        value={form.area || ''}
                        onChange={e => handleAreaInput(e.target.value)}
                        onFocus={() => { const all = getAreasForCity(form.city); if (all.length) { setAreaSuggestions(all); setShowAreaSug(true); } }}
                        onBlur={() => setTimeout(() => setShowAreaSug(false), 180)} autoComplete="off" />
                      {showAreaSug && areaSuggestions.length > 0 && (
                        <div className="autocomplete-dropdown">
                          {areaSuggestions.map((item, i) => (
                            <div key={i} className="autocomplete-item" onMouseDown={() => selectArea(item)}>
                              <span className="ac-city">{item.area}</span>
                              <span className="ac-meta">Rs.{item.charge} · {item.days}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="form-group"><label className="form-label">Order Notes (optional)</label><textarea className="form-control" rows="3" placeholder="Any special instructions?" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} /></div>

                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '24px', marginTop: '8px' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--choc)', marginBottom: '18px' }}>Payment Method</h3>
                  <div className="payment-opts">
                    {['cod','online'].map(method => (
                      <div key={method} className={`pay-opt${form.payment === method ? ' active' : ''}`} onClick={() => setForm({ ...form, payment: method })}>
                        <input type="radio" name="payment" value={method} checked={form.payment === method} onChange={() => {}} />
                        <div className="pay-icon" />
                        <div className="pay-name">{method === 'cod' ? 'Cash on Delivery' : 'Online Payment'}</div>
                        <div className="pay-desc">{method === 'cod' ? 'Pay when you receive' : 'Bank / EasyPaisa'}</div>
                      </div>
                    ))}
                  </div>
                  {form.payment === 'online' && (
                    <div className="online-info" style={{ marginTop: '14px', background: 'var(--biscuit-lt)', border: '1.5px solid var(--border)', borderRadius: 'var(--r-lg)', padding: '18px 20px' }}>
                      <p style={{ fontSize: '0.88rem', color: 'var(--choc)', fontWeight: 700, marginBottom: '6px' }}>📱 {CONFIG.whatsappOnline}</p>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-body)', marginBottom: '4px' }}>Jazzcash / Easypaisa</p>
                      <p style={{ fontSize: '0.83rem', color: 'var(--text-mid)', marginBottom: '14px' }}>Account Name: <strong>Mohammad Azab Faisal</strong></p>
                      <p style={{ fontSize: '0.82rem', color: 'var(--text-mid)', marginBottom: '14px' }}>For Bank Details msg us on WhatsApp 👇</p>
                      <a href={`https://wa.me/${CONFIG.whatsappOnline}?text=Hi%2C%20I%20need%20bank%20details%20for%20my%20Moodmelt%20order.`} target="_blank" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#25D366', color: '#fff', padding: '10px 18px', borderRadius: 'var(--r-full)', fontSize: '0.83rem', fontWeight: 700, textDecoration: 'none' }}>
                        WhatsApp Us
                      </a>
                    </div>
                  )}
                </div>

                {/* Gift message */}
                <div style={{ background: 'var(--cream-soft)', borderRadius: 'var(--r-md)', padding: '16px 18px', marginTop: '18px', marginBottom: '18px', border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div><div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--choc)' }}>Sending as a Gift?</div><div style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '2px' }}>Add a personal message</div></div>
                    <label style={{ position: 'relative', width: '42px', height: '24px', cursor: 'pointer', display: 'inline-block' }}>
                      <input type="checkbox" checked={form.giftOn} onChange={e => setForm({ ...form, giftOn: e.target.checked })} style={{ opacity: 0, width: 0, height: 0, position: 'absolute' }} />
                      <div style={{ position: 'absolute', inset: 0, background: form.giftOn ? 'var(--caramel)' : '#ccc', borderRadius: '12px', transition: '0.3s' }} />
                      <div style={{ position: 'absolute', height: '18px', width: '18px', left: form.giftOn ? '21px' : '3px', bottom: '3px', background: 'white', borderRadius: '50%', transition: '0.3s' }} />
                    </label>
                  </div>
                  {form.giftOn && <div style={{ marginTop: '14px' }}><label className="form-label">Gift Message</label><textarea className="form-control" rows="2" placeholder="e.g. Happy Birthday!" style={{ resize: 'none' }} value={form.giftMsg} onChange={e => setForm({ ...form, giftMsg: e.target.value })} /></div>}
                </div>

                <button type="submit" className="btn btn-dark btn-full" style={{ marginTop: '20px', padding: '17px', fontSize: '1rem' }} disabled={placing}>
                  {placing ? 'Placing Order...' : 'Place My Order — Secure Checkout'}
                </button>
                <p style={{ textAlign: 'center', fontSize: '0.72rem', color: 'var(--text-mid)', marginTop: '10px' }}>Secure checkout. We'll confirm via WhatsApp.</p>
              </form>
            </div>

            <div className="co-summary">
              <h3 className="co-sum-title">Order Summary</h3>
              {cart.map((i, idx) => (
                <div key={idx} className="co-item" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="co-item-name">{i.name} ({i.variant}) ×{i.quantity}</span>
                  <span className="co-item-price">Rs. {(i.price * i.quantity).toLocaleString()}</span>
                </div>
              ))}
              <div className="co-item" style={{ display: 'flex', justifyContent: 'space-between' }}><span className="co-item-name">Subtotal</span><span className="co-item-price">Rs. {sub.toLocaleString()}</span></div>
              {disc > 0 && <div className="co-item" style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--success)' }}>Discount</span><span style={{ color: 'var(--success)' }}>-Rs. {disc.toLocaleString()}</span></div>}
              <div className="co-item" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="co-item-name">Delivery{delivery.zone ? ` · ${delivery.zone}` : ''}</span>
                <span className="co-item-price">{delivery.charge > 0 ? `Rs. ${delivery.charge}${delivery.days ? ` (${delivery.days})` : ''}` : 'Enter city above'}</span>
              </div>
              <div className="co-total-row"><span>Total</span><span>Rs. {total.toLocaleString()}</span></div>
              <div className="co-delivery-note">Delivery charges based on your city. Enter your city to see the charge.</div>
              <div className="co-trust">
                <div className="co-trust-item"><span>—</span> Freshly baked after your order</div>
                <div className="co-trust-item"><span>—</span> Packed to stay fudgy in transit</div>
                <div className="co-trust-item"><span>—</span> Confirmed via WhatsApp</div>
                <div className="co-trust-item"><span>—</span> Nationwide across Pakistan</div>
              </div>
              <div style={{ marginTop: '18px', padding: '14px', background: 'var(--cream-soft)', borderRadius: 'var(--r-md)', textAlign: 'center' }}>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-mid)', marginBottom: '8px' }}>Have a question?</p>
                <a href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" className="btn btn-outline btn-sm">WhatsApp Us</a>
              </div>
              {/* Discount code */}
              <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
                <label className="form-label">Discount Code</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input type="text" className="form-control" placeholder="Enter code" value={discountCode} onChange={e => setDiscountCode(e.target.value.toUpperCase())} style={{ flex: 1 }} />
                  <button type="button" className="btn btn-outline btn-sm" onClick={applyDiscount}>Apply</button>
                </div>
                {discMsg.text && <div style={{ fontSize: '0.8rem', marginTop: '6px', color: discMsg.ok ? 'var(--success)' : 'var(--error)' }}>{discMsg.text}</div>}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

// ── SUCCESS PAGE ──────────────────────────────────────────────────────────
function SuccessPage() {
  const { path, navigate } = useRouter();
  const params = new URLSearchParams(path.split('?')[1] || '');
  const orderNum = params.get('order');
  const waUrl = params.get('wa');
  useEffect(() => { document.title = 'Order Placed — Moodmelt'; }, []);
  return (
    <>
      <nav className="navbar scrolled"><div className="container"><div className="navbar-inner"><a href="/" className="nav-logo" onClick={e => { e.preventDefault(); navigate('/'); }}><img src="/images/logo.png" alt="Moodmelt" /></a></div></div></nav>
      <div className="success-page">
        <div className="success-card">
          <span className="success-icon" />
          <h2>Order Placed!</h2>
          {orderNum && <p style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--choc)', marginBottom: '6px' }}>Order #{orderNum}</p>}
          <p>Your order is confirmed and your brownies are being baked fresh.<br />We'll be in touch via WhatsApp shortly. 🍫</p>
          <a href={waUrl ? decodeURIComponent(waUrl) : `https://wa.me/${CONFIG.whatsapp}`} target="_blank" className="btn btn-dark btn-full" style={{ marginBottom: '12px' }}>🟢 Confirm on WhatsApp</a>
          <a href="/shop" className="btn btn-outline btn-full" onClick={e => { e.preventDefault(); navigate('/shop'); }}>← Shop More Brownies</a>
          <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-mid)' }}>✅ Fresh-baked</span>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-mid)' }}>📦 Packed fudgy</span>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-mid)' }}>🚚 Nationwide</span>
          </div>
        </div>
      </div>
    </>
  );
}

// ── CONTACT PAGE ──────────────────────────────────────────────────────────
function ContactPage() {
  const { navigate } = useRouter();
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: 'General Enquiry', message: '' });
  const [success, setSuccess] = useState(false);
  useEffect(() => { trackToSheet('visit', { page: 'contact' }); document.querySelectorAll('.contact-page').forEach(s => s.classList.add('section-visible')); }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Moodmelt Contact Form\n\nName: ${form.name}\nPhone: ${form.phone || '—'}\nEmail: ${form.email || '—'}\nSubject: ${form.subject}\n\nMessage:\n${form.message}`;
    // Meta Pixel: Contact
    if (window.fbq) fbq('track', 'Contact');
    setSuccess(true);
    setTimeout(() => window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, '_blank'), 800);
    setForm({ name: '', phone: '', email: '', subject: 'General Enquiry', message: '' });
  };

  return (
    <>
      <div className="contact-page">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span className="eyebrow">Get In Touch</span>
            <h1 style={{ color: 'var(--choc-dark)', marginBottom: '12px' }}>Contact Us</h1>
            <p style={{ color: 'var(--text-mid)', fontSize: '1rem' }}>Have a question, special order, or just want to say hello?</p>
          </div>
          <div className="contact-grid">
            <div className="contact-info">
              <h2>We're Here For You</h2>
              <p>Whether you want to place a bulk order, ask about delivery, or just chat about brownies — reach out anytime.</p>
              {[
                { h: 'WhatsApp', c: <p>+92 332 3503023<br /><a href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" style={{ color: 'var(--caramel)' }}>Chat with us directly →</a></p> },
                { h: 'Instagram', c: <p><a href="https://instagram.com/moodmelt_official" target="_blank" style={{ color: 'var(--caramel)' }}>@moodmelt_official →</a></p> },
                { h: 'Response Time', c: <p>We typically respond within a few hours on WhatsApp.</p> },
              ].map(item => (
                <div key={item.h} className="contact-detail">
                  <div className="contact-detail-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A47148" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/></svg></div>
                  <div><h4>{item.h}</h4>{item.c}</div>
                </div>
              ))}
            </div>
            <div className="contact-form-wrap">
              <div className="contact-form-box">
                <h3>Send Us a Message</h3>
                {success && <div style={{ background: '#F0FBF4', border: '1px solid rgba(39,174,96,0.3)', borderRadius: 'var(--r-md)', padding: '16px', marginBottom: '18px', color: 'var(--success)', fontSize: '0.9rem' }}>Message sent! Redirecting to WhatsApp...</div>}
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group"><label className="form-label">Your Name *</label><input type="text" className="form-control" placeholder="Full name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
                    <div className="form-group"><label className="form-label">Phone</label><input type="tel" className="form-control" placeholder="+92 3XX XXXXXXX" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
                  </div>
                  <div className="form-group"><label className="form-label">Email</label><input type="email" className="form-control" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
                  <div className="form-group"><label className="form-label">Subject</label>
                    <select className="form-control" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}>
                      {['General Enquiry','Bulk / Custom Order','Delivery Question','Feedback','Other'].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="form-group"><label className="form-label">Message *</label><textarea className="form-control" rows="5" placeholder="Type your message here..." required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} /></div>
                  <button type="submit" className="btn btn-dark btn-full" style={{ padding: '15px' }}>Send via WhatsApp →</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer /><WAFloat />
    </>
  );
}

// ── APP SHELL ─────────────────────────────────────────────────────────────
function App() {
  const { path } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const fn = () => setScrolled(window.scrollY > 30); window.addEventListener('scroll', fn, { passive: true }); return () => window.removeEventListener('scroll', fn); }, []);
  useEffect(() => {
    document.body.classList.remove('page-transition-out');
    const obs = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('section-visible'); obs.unobserve(e.target); } }); }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('section,.trust-bar,.checkout-page,.contact-page,.detail-page,.success-page').forEach(s => obs.observe(s));
    document.querySelectorAll('section,.trust-bar').forEach(s => { const r = s.getBoundingClientRect(); if (r.top < window.innerHeight) s.classList.add('section-visible'); });
    return () => obs.disconnect();
  }, [path]);

  const cleanPath = path.split('?')[0];
  const productMatch = cleanPath.match(/^\/product\/(.+)$/);
  const isSuccess = cleanPath === '/success';
  const showNav = !isSuccess;

  return (
    <>
      {showNav && <Navbar scrolled={scrolled} />}
      <CartDrawer />
      <main style={{ paddingTop: showNav ? '107px' : 0 }}>
        {cleanPath === '/'         && <HomePage />}
        {cleanPath === '/shop'     && <ShopPage />}
        {productMatch              && (ALL_VARIANTS_PRODUCTS.some(p => p.slug === productMatch[1]) ? <AllVariantsProductPage slug={productMatch[1]} /> : <ProductPage slug={productMatch[1]} />)}
        {cleanPath === '/checkout' && <CheckoutPage />}
        {isSuccess                 && <SuccessPage />}
        {cleanPath === '/contact'  && <ContactPage />}
        {!['/','/shop','/checkout','/success','/contact'].includes(cleanPath) && !productMatch && (
          <div style={{ textAlign: 'center', padding: '120px' }}>
            <h2>Page not found</h2>
            <a href="/" onClick={e => { e.preventDefault(); window.history.pushState({}, '', '/'); window.dispatchEvent(new PopStateEvent('popstate')); }} style={{ color: 'var(--caramel)' }}>← Go Home</a>
          </div>
        )}
      </main>
    </>
  );
}

// ── ERROR BOUNDARY ────────────────────────────────────────────────────────
class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false, error: null }; }
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  componentDidCatch(error, info) { console.error('Moodmelt app error:', error, info); }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16, fontFamily: 'sans-serif', background: '#fdf8f3' }}>
          <img src="/images/logo.png" alt="Moodmelt" style={{ height: 60, objectFit: 'contain' }} />
          <h2 style={{ color: '#4a2c0a' }}>Something went wrong</h2>
          <p style={{ color: '#7a5c3a', maxWidth: 360, textAlign: 'center' }}>Please refresh the page. If the problem persists, contact us on WhatsApp.</p>
          <button onClick={() => window.location.reload()} style={{ background: '#c0813a', color: '#fff', border: 'none', borderRadius: 24, padding: '10px 28px', cursor: 'pointer', fontSize: '1rem' }}>Refresh Page</button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ── RENDER ────────────────────────────────────────────────────────────────
ReactDOM.createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <RouterProvider>
      <CartProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </CartProvider>
    </RouterProvider>
  </ErrorBoundary>
);
