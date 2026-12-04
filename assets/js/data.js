/* =========================================================
   POSTERPANTI — store data
   Edit prices, products, contact details here. Everything
   on the site reads from this one file.
   ========================================================= */
window.PP_CONFIG = {
  brand: "PosterPanti",
  siteUrl: "https://posterpanti.com",       // <-- live domain (sitemap, canonical, SEO)
  legalName: "PosterPanti",                 // <-- registered business / proprietor name (Razorpay ke liye)
  address: "Bir Balsuha, Mustafabad, Yamunanagar, Haryana 133103, India",// <-- poora business address + pincode daalo
  city: "Yamunanagar",                      // courts / jurisdiction city (terms page)
  state: "Haryana",
  whatsapp: "916366666847",                 // <-- apna WhatsApp number (country code ke saath, bina +)
  phone: "+91 63666 66847",                 // <-- display phone number
  email: "hello@posterpanti.com",           // <-- support email
  hours: "Mon–Sat, 10 am – 7 pm IST",
  gstin: "",                                // <-- GSTIN (agar registered ho). Empty = nahi dikhega
  gstRate: 12,                              // GST % included in prices — used on invoices only when gstin is set (CA se confirm karein)
  hsn: "4911",                              // HSN code printed on invoices (printed pictures/prints) — CA se confirm karein
  invoicePrefix: "PP",                      // invoice numbers look like PP/26-27/0001
  grievanceName: "Vishal Kumar",            // <-- Grievance Officer ka naam (E-Commerce Rules 2020 — compulsory)
  grievanceEmail: "hello@posterpanti.com",  // <-- Grievance Officer email
  grievancePhone: "+91 63666 66847",        // <-- Grievance Officer phone
  instagram: "posterpanti",
  freeShippingAbove: 999,
  shippingFee: 79,
  currency: "₹",
  policyUpdated: "3 November 2026",
  trackApi: "/api/track",                   // order-tracking lookup. Empty = tracking page falls back to WhatsApp
  reviewApi: "/api/reviews",                // customer reviews (held for approval). Empty = reviews hidden
  orderApi: "/api/orders",                  // checkout saves each order here so it can be tracked. Empty = not saved
  photoApi: "/api/custom-photo",            // custom-frame photos upload here at print quality. Empty = customer sends them on WhatsApp
  offerApi: "/api/offer",                   // the coupon you mark "Show on website" in Admin → Coupons. Empty = off
  accountApi: "/api/account",               // mobile-OTP login, My orders, saved addresses. Empty = no accounts
  codMax: 3000,                             // no cash on delivery above this order total (₹). 0 = no limit
  codMaxOpen: 2,                            // max undelivered COD orders per mobile number
  shipApi: "/api/ship",                     // pincode → city/state + delivery estimate. Empty = no pincode check
  eventApi: "/api/ev",                      // our own visitor stats (Admin → Stats). Empty = off
  ga4Id: "",                                // Google Analytics 4 measurement ID, e.g. "G-XXXXXXXXXX" (optional)
  metaPixelId: "",                          // Meta (Facebook/Instagram) Pixel ID, digits only (optional)
  payApi: "/api/pay",                       // Razorpay online payments (keys live on the server in .env). Empty = online payment off
  subscribeApi: "/api/subscribe",           // newsletter sign-ups are saved here. Empty = shows "opens soon"
};

/* Right now PosterPanti sells A4 framed art only.
   When silk posters / bigger sizes launch, add them here and set available: true. */
window.PP_SIZES = [
  { id: "a4", label: "A4", dims: "8.3 × 11.7 in (21 × 29.7 cm)", price: 699, available: true }
];
window.PP_FINISHES = [
  { id: "black", label: "Black frame", swatch: "#141414", available: true },
  { id: "white", label: "White frame", swatch: "#ffffff", available: false },   // set true when you stock it
  { id: "oak",   label: "Oak frame",   swatch: "#c89b63", available: false }
];
window.PP_COMING_SOON = "Silk posters";   // shown on shop page as "coming soon"

/* What every framed piece includes — keep this honest, it shows on product pages */
window.PP_INCLUDES = [
  ["ruler", "A4 artwork", "21 × 29.7 cm print, sized to fit the frame"],
  ["frame", "Frame included", "Arrives framed — nothing extra to buy"],
  ["shield", "Ready to hang or stand", "Hang it on a wall or prop it on a shelf or desk"],
  ["box", "Packed safe", "Wrapped and boxed so it reaches you in one piece"]
];

window.PP_CATEGORIES = [
  { id: "statement", name: "Statement Art", color: "#0046E8", text: "#fff", img: "assets/img/cat-statement.webp",
    blurb: "Big words. Bigger energy. Type-led framed art that says it for you." },
  { id: "funny", name: "Funny Wall Art", color: "#B88CFF", text: "#140a2b", img: "assets/img/cat-funny.webp",
    blurb: "For walls with a sense of humour. Dogs in shades included." },
  { id: "abstract", name: "Abstract Art", color: "#FF6A4A", text: "#fff", img: "assets/img/cat-framed.webp",
    blurb: "Colourful shapes, suns and leaves — framed, ready to hang." },
  { id: "custom", name: "Custom Photo Frames", color: "#FDE351", text: "#0e0b0c", img: "assets/img/cat-custom.webp",
    blurb: "Your photos, your words, framed. The gift that actually gets hung up." }
];

/* tags: desi, gift, new, bathroom
   Colour variations: add  variants: [{ id, label, swatch, img }]  — the first one is the default.
   All variations live on ONE product page; each opens with its own #id, e.g. art/thoda-adjust-kar-lo.html#pink */
window.PP_PRODUCTS = [
  { id: "please-seat-yourself", name: "Please Seat Yourself", cat: "funny", tags: ["bathroom","gift","new"], top: true, img: "assets/img/p-seat-yourself.webp", art: "assets/img/a-seat-yourself.webp",
    gallery: ["assets/img/p-seat-yourself-2.webp","assets/img/p-seat-yourself-3.webp","assets/img/p-seat-yourself-4.webp"],
    desc: "A very polite goose with very clear washroom manners. The funniest way to tell guests where to sit — and a guaranteed smile above the cistern." },
  { id: "chai-break", name: "Chai Break", cat: "abstract", tags: ["desi","gift","new"], img: "assets/img/p-chai-break.webp",
    desc: "A riot of colour for every chai lover — street-stall vibes, a cutting glass and a little sign that says good chai, better days." },
  { id: "good-people-good-chai", name: "Good People, Good Chai", cat: "statement", tags: ["desi","gift"], img: "assets/img/p-good-people.webp",
    desc: "Good people + good chai = brighter days. Simple maths, in tangerine on peach." },
  { id: "bad-decisions-good-company", name: "Bad Decisions, Good Company", cat: "funny", tags: ["gift","new"], img: "assets/img/p-bad-decisions.webp",
    desc: "One golden retriever. One pair of purple shades. Zero regrets. Perfect for the friend who's always up for a plan." },
  { id: "golden-hour", name: "Golden Hour Leaves", cat: "abstract", tags: ["new"], img: "assets/img/p-golden-hour.webp",
    desc: "Cobalt leaves against a tangerine sun — a bold cut-paper style print that warms up any wall." },
  { id: "same-same-different-day", name: "Same Same, Different Day", cat: "statement", tags: [], img: "assets/img/p-same-same.webp",
    desc: "For the 9-to-5 heroes. Hot-pink type on candy pink, made for desks, dorms and Monday moods." },
  { id: "full-time-chill", name: "Full Time Chill", cat: "funny", tags: ["gift"], img: "assets/img/p-full-time-chill.webp",
    desc: "A duck with sunglasses and a strict no-stress policy. Lavender, cool and completely unbothered." },
  { id: "not-impressed", name: "Not Impressed", cat: "funny", tags: [], img: "assets/img/p-not-impressed.webp",
    desc: "A black cat judging every life choice you make. Pink background, golden glare, maximum attitude." },
  { id: "sunny-waves", name: "Sunny Waves", cat: "abstract", tags: ["gift"], img: "assets/img/p-sunny-waves.webp",
    desc: "Retro waves and a lazy yellow sun. A happy, graphic print for living rooms and bedrooms." },
  { id: "desi-arches", name: "Desi Arches", cat: "abstract", tags: ["desi","new"], img: "assets/img/p-desi-arches.webp",
    desc: "Haveli-inspired arches in cobalt, coral, pink and sunshine yellow. Modern, minimal and a little bit royal." },
  { id: "thoda-adjust-kar-lo", name: "Thoda Adjust Kar Lo", cat: "statement", tags: ["desi","gift"], img: "assets/img/p-thoda-adjust.webp",
    variants: [
      { id: "yellow", label: "Sunshine Yellow", swatch: "#FDE351", img: "assets/img/p-thoda-adjust.webp" },
      { id: "pink",   label: "Bubblegum Pink",  swatch: "#FF9EC7", img: "assets/img/p-thoda-adjust-pink.webp" },
      { id: "lime",   label: "Lime Pop",        swatch: "#D7F23A", img: "assets/img/p-thoda-adjust-lime.webp" }
    ],
    desc: "The unofficial motto of every Indian household, in big bold type. Pick the colour that suits your wall." },
  { id: "ghar-ka-khana", name: "Ghar Ka Khana > Everything", cat: "statement", tags: ["desi"], img: "assets/img/p-ghar-ka-khana.webp",
    desc: "No restaurant comes close. A kitchen-wall essential in coral and cream." },
  { id: "jugaad-is-a-lifestyle", name: "Jugaad Is A Lifestyle", cat: "statement", tags: ["desi","new"], img: "assets/img/p-jugaad-lifestyle.webp",
    desc: "100% desi tech. For the problem-solvers, the hustlers and the fix-it-with-a-rubber-band legends." },
  { id: "main-character-energy", name: "Main Character Energy", cat: "statement", tags: ["gift"], img: "assets/img/p-main-character.webp",
    desc: "It's your era. Black and cobalt type on bubblegum pink, with a lime star for extra drama." },
  { id: "chai-aur-baatein", name: "चाय और बातें", cat: "statement", tags: ["desi","gift"], img: "assets/img/p-chai-aur-baatein.webp",
    desc: "Chai aur baatein — kabhi bhi, kahin bhi. A warm Hindi typography print for your adda corner." },
  { id: "sit-relax-scroll", name: "Sit. Relax. Scroll.", cat: "funny", tags: ["bathroom"], img: "assets/img/p-sit-relax-scroll.webp",
    desc: "Bathroom rules, clearly stated. A lavender print that'll make every guest smile." },
  { id: "sunday-is-for-sofa", name: "Sunday Is For Sofa", cat: "funny", tags: ["new"], img: "assets/img/p-sunday-sofa.webp",
    desc: "Plans? Cancelled. Sofa? Booked. Lime, cobalt and very, very lazy." },
  { id: "social-battery-low", name: "Social Battery: Low", cat: "funny", tags: ["new","gift"], img: "assets/img/p-social-battery.webp",
    desc: "For the introverts, the homebodies and everyone who's said “let's cancel” at least once this week. One very done black cat." },
  { id: "sunset-state-of-mind", name: "Sunset State of Mind", cat: "abstract", tags: ["new"], img: "assets/img/p-sunset-state.webp",
    desc: "A big tangerine sun sinking into pink hills. Calm, warm and perfect for bedrooms." },
  { id: "another-year-of-us", name: "Another Year of Us — Photo Collage", cat: "custom", tags: ["gift"], img: "assets/img/p-another-year.webp",
    custom: "collage9", price: { a4: 999 },
    desc: "Eight of your favourite photos and a handwritten-style message, framed. Made for best friends, partners and siblings." },
  { id: "happy-birthday-bestie", name: "Happy Birthday Bestie — Photo Frame", cat: "custom", tags: ["gift"], img: "assets/img/p-birthday-bestie.webp",
    custom: "collage6", price: { a4: 899 },
    desc: "Six photos, one big birthday wish, little hearts everywhere. The birthday gift that ends up on the wall, not in a drawer." }
];

window.PP_FAQ = [
  ["What exactly do I get?", "Every design comes as an A4 (21 × 29.7 cm) print inside a frame — ready to hang on a wall or stand on a shelf or desk. You don't need to buy a frame separately."],
  ["How long does delivery take?", "We dispatch in 2–4 working days (custom photo frames in 3–5, after we check your photos). Delivery across India then usually takes 3–7 days depending on your pincode."],
  ["Do you sell posters or bigger sizes?", "Right now everything is A4 framed art. Silk posters are coming soon — join our newsletter and you'll be the first to know."],
  ["How do custom photo frames work?", "Pick a layout, upload your photos, add your words and see a live preview. We check every photo before printing and message you if anything looks blurry."],
  ["What if my order arrives damaged?", "Message us within 48 hours of delivery with photos (an unboxing video helps) and we'll send a replacement or refund you. See our Returns & Refunds policy for details."],
  ["How do I care for my framed art?", "Keep it out of direct sunlight and away from damp walls. Dust the frame with a soft, dry cloth — no sprays on the front."],
  ["Can I cancel my order?", "Yes — you can cancel any order before it's dispatched for a full refund. Custom photo frames can be cancelled until we start printing."],
  ["Do you do bulk or office orders?", "Yes! Cafés, offices, hostels, team gifting — message us with what you need and we'll share a quote."]
];

/* Custom photo frame layouts — slot boxes are [left%, top%, width%, height%, rotate°] */
window.PP_LAYOUTS = {
  collage9: { name: "Collage — 8 photos", ar: 1.414, product: "another-year-of-us", heading: "Another year of Us",
    price: { a4: 999 },
    text: [56, 5, 41, 44],
    slots: [[3,5,26,42,-2],[31,4,23,33,1.5],[3,52,19,40,1.5],[23.5,40,19,34,-1.5],[44,52,18,40,2],[64,58,17,36,-2],[82,51,15,22,2],[82,75,15,21,-1]] },
  collage6: { name: "Collage — 6 photos", ar: 1.414, product: "happy-birthday-bestie", heading: "Happy Birthday Bestie",
    price: { a4: 899 },
    text: [48, 6, 49, 44],
    slots: [[3,6,19,40,-2],[3,52,19,40,2],[24,4,22,46,1],[24,54,22,40,-1.5],[49,56,22,38,1.5],[74,56,23,38,-2]] },
  polaroid4: { name: "Polaroid row — 4 photos", ar: 1.414, product: null, heading: "Partners in crime",
    price: { a4: 799 },
    text: [12, 76, 76, 18],
    slots: [[4,7,21,62,-3],[27.5,5,21,62,2],[51,8,21,62,-1.5],[74.5,5,21,62,2.5]] },
  single: { name: "One photo + words", ar: 0.707, product: null, heading: "Home is wherever you are",
    price: { a4: 699 },
    text: [8, 76, 84, 18],
    slots: [[8,5,84,66,0]] }
};
window.PP_THEMES = {
  pink:     { paper: "#fff5f8", note: "#fde3ee", accent: "#ff4f8b", stage: "#FFD0E3" },
  sunshine: { paper: "#fffbea", note: "#fff0a3", accent: "#f0a800", stage: "#FDE351" },
  cobalt:   { paper: "#f3f6ff", note: "#dde7ff", accent: "#0046E8", stage: "#9DB8FF" },
  lavender: { paper: "#f8f3ff", note: "#ebdcff", accent: "#8a4dff", stage: "#B88CFF" }
};
