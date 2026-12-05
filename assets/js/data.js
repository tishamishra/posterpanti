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
/* A poster can offer frames that aren't on for the whole site: finishes: ["black","oak"] (first = default)
   plus byFinish: { oak: { img, gallery } } for that frame's photos. Checkout accepts them for that poster only. */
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
  { id: "statement", slug: "quote-wall-art", name: "Statement Art", color: "#0046E8", text: "#fff", img: "assets/img/cat-statement.webp",
    blurb: "Big words. Bigger energy. Type-led framed art that says it for you.",
    title: "Quote Wall Art & Typography Posters – Framed | PosterPanti",
    h1: "Quote & statement wall art",
    desc: "Framed A4 quote wall art — bold desi typography, Hindi and Hinglish lines and main-character energy. Ready to hang, shipped across India.",
    intro: "Big words, bigger energy. Our statement prints turn the lines we all live by — thoda adjust kar lo, ghar ka khana, chai aur baatein — into bold, colourful typography, framed in A4 and ready for your wall.",
    more: "Type-led art works anywhere: one line above a desk, a row of three in the living room, or a Hindi print in the chai corner. Mix one bold colour with one calm one and let the words do the talking.",
    tips: [["One line, one wall", "A single bold quote is enough for a narrow wall, entrance or desk — give it space so it reads from across the room."],
           ["Mix English and Hindi", "Pair a Hinglish line with a Hindi typography print for a wall that sounds like home."],
           ["Match the room", "Food lines for the kitchen, Monday moods for the desk, main-character energy for the bedroom."]],
    faq: [["Are the quotes in Hindi or English?", "Both — some prints are English, some Hinglish and some in Hindi (Devanagari). Each product page shows the exact design."],
          ["What size are the quote prints?", "Every print is A4 (21 × 29.7 cm) and arrives already framed, ready to hang or stand."],
          ["Do some designs come in more than one colour?", "Yes — designs like Thoda Adjust Kar Lo come in several colours. Pick yours on the product page."]] },
  { id: "funny", slug: "funny-wall-art", name: "Funny Wall Art", color: "#B88CFF", text: "#140a2b", img: "assets/img/cat-funny.webp",
    blurb: "For walls with a sense of humour. Dogs in shades included.",
    title: "Funny Wall Art & Posters – Framed A4 Prints | PosterPanti",
    h1: "Funny wall art",
    desc: "Funny framed wall art — dogs in shades, judgy cats, polite geese and bathroom rules. A4 framed posters for rooms with a sense of humour. Shipped across India.",
    intro: "For walls with a sense of humour. Golden retrievers in purple shades, a black cat judging your life choices, a duck with a strict no-stress policy and a very polite goose with washroom rules — all A4, all framed.",
    more: "Funny prints are the easiest way to make a space feel lived-in: a guest bathroom, a desk, a hostel room or the wall your friends see first. They also make great gifts, because everyone has a spot for one.",
    tips: [["Bathroom laughs", "A funny print above the cistern is the classic — guests always notice it."],
           ["Desk buddy", "Lean one against the wall behind your laptop for a daily smile (and a good video-call background)."],
           ["Balance the wall", "Pair one loud funny print with a calm abstract so a gallery wall doesn't feel busy."]],
    faq: [["Are these good as gifts?", "Yes — funny framed art is one of our most-gifted categories. It arrives framed, so it's ready to give."],
          ["What size are they?", "All prints are A4 (21 × 29.7 cm) and come framed, ready to hang or stand on a shelf."],
          ["Can I put funny art in a bathroom?", "Yes, on a wall away from direct shower splashes, ideally with some ventilation."]] },
  { id: "abstract", slug: "abstract-wall-art", name: "Abstract Art", color: "#FF6A4A", text: "#fff", img: "assets/img/cat-framed.webp",
    blurb: "Colourful shapes, suns and leaves — framed, ready to hang.",
    title: "Abstract Wall Art – Colourful Framed A4 Prints | PosterPanti",
    h1: "Abstract wall art",
    desc: "Colourful abstract wall art — suns, waves, leaves and haveli arches in bold cut-paper style. Framed A4 prints for living rooms and bedrooms, shipped across India.",
    intro: "Colourful shapes, lazy suns, retro waves and haveli-inspired arches. Our abstract prints use a bold cut-paper style in cobalt, coral, pink and sunshine yellow — warm enough for a bedroom, bright enough for a living room.",
    more: "Abstract art is the easiest to mix: it ties a gallery wall together and sits happily next to quotes or funny prints. Repeat one colour across the wall and even three very different designs look like a set.",
    tips: [["Calm the bedroom", "Sunsets and soft waves above the bed make the room feel warm and restful."],
           ["Glue for gallery walls", "Use an abstract print as the 'quiet' piece between two loud ones."],
           ["Pick up a colour", "Match the print to a cushion, rug or plant pot in the room."]],
    faq: [["What colours are the abstract prints?", "Mostly cobalt blue, coral, tangerine, pink and sunshine yellow — warm and bright. Each product page shows the exact design."],
          ["Which rooms suit abstract art?", "Living rooms and bedrooms most of all, but they work anywhere you want colour without words."],
          ["Are they framed?", "Yes — every print is A4 and arrives framed, ready to hang or stand."]] },
  { id: "custom", slug: "custom-photo-frames", name: "Custom Photo Frames", color: "#FDE351", text: "#0e0b0c", img: "assets/img/cat-custom.webp",
    blurb: "Your photos, your words, framed. The gift that actually gets hung up." }
];

/* tags: desi, gift, new, bathroom
   rooms: where it hangs — living, bedroom, kitchen, bathroom, study (see PP_ROOMS). Each room has its own page /room/<slug>
   Colour variations: add  variants: [{ id, label, swatch, img }]  — the first one is the default.
   All variations live on ONE product page; each opens with its own #id, e.g. /quote-wall-art/thoda-adjust-kar-lo#pink */
window.PP_PRODUCTS = [
  // ops:begin — posters published from /ops (Naya poster → 🌐 Website). Ops rewrites these lines; change them in ops.
  {id: "inner-peace",name: "Inner Peace",cat: "statement",rooms: ["living","bedroom","study"],tags: ["new","gift"],img: "assets/img/p-inner-peace.webp",art: "assets/img/a-inner-peace.webp",gallery: ["assets/img/p-inner-peace-2.webp","assets/img/p-inner-peace-3.webp","assets/img/p-inner-peace-4.webp","assets/img/p-inner-peace-5.webp","assets/img/c-d688159e79482d61.webp","assets/img/c-09db9778654a3ec1.webp","assets/img/c-38e5d6fab921c459.webp"],sizeImg: "assets/img/p-inner-peace-size.webp",desc: "A calm panda in deep meditation, robed in rust orange on soft sage green. A gentle reminder to slow down and breathe, for bedrooms, study corners and quiet living-room walls.",finishes: ["black","oak"],byFinish: {oak: {img: "assets/img/p-inner-peace-oak.webp",gallery: ["assets/img/p-inner-peace-oak-2.webp","assets/img/p-inner-peace-oak-3.webp","assets/img/p-inner-peace-oak-4.webp","assets/img/p-inner-peace-oak-5.webp","assets/img/c-1f6ead6f5c176fa9.webp","assets/img/c-38e5d6fab921c459.webp"],sizeImg: "assets/img/p-inner-peace-oak-size.webp"}},sku: "PP-STM-008"}, // PP-STM-008
  // ops:end
  { id: "please-seat-yourself", name: "Please Seat Yourself", cat: "funny", rooms: ["bathroom"], tags: ["bathroom","gift","new"], top: true, img: "assets/img/p-seat-yourself.webp", art: "assets/img/a-seat-yourself.webp",
    gallery: ["assets/img/p-seat-yourself-2.webp","assets/img/p-seat-yourself-3.webp","assets/img/p-seat-yourself-4.webp"],
    desc: "A very polite goose with very clear washroom manners. The funniest way to tell guests where to sit — and a guaranteed smile above the cistern." },
  { id: "chai-break", name: "Chai Break", cat: "abstract", rooms: ["kitchen","living"], tags: ["desi","gift","new"], img: "assets/img/p-chai-break.webp",
    desc: "A riot of colour for every chai lover — street-stall vibes, a cutting glass and a little sign that says good chai, better days." },
  { id: "good-people-good-chai", name: "Good People, Good Chai", cat: "statement", rooms: ["kitchen","living"], tags: ["desi","gift"], img: "assets/img/p-good-people.webp",
    desc: "Good people + good chai = brighter days. Simple maths, in tangerine on peach." },
  { id: "bad-decisions-good-company", name: "Bad Decisions, Good Company", cat: "funny", rooms: ["living","bedroom"], tags: ["gift","new"], img: "assets/img/p-bad-decisions.webp",
    desc: "One golden retriever. One pair of purple shades. Zero regrets. Perfect for the friend who's always up for a plan." },
  { id: "golden-hour", name: "Golden Hour Leaves", cat: "abstract", rooms: ["living","bedroom"], tags: ["new"], img: "assets/img/p-golden-hour.webp",
    desc: "Cobalt leaves against a tangerine sun — a bold cut-paper style print that warms up any wall." },
  { id: "same-same-different-day", name: "Same Same, Different Day", cat: "statement", rooms: ["study","bedroom"], tags: [], img: "assets/img/p-same-same.webp",
    desc: "For the 9-to-5 heroes. Hot-pink type on candy pink, made for desks, dorms and Monday moods." },
  { id: "full-time-chill", name: "Full Time Chill", cat: "funny", rooms: ["bedroom","living"], tags: ["gift"], img: "assets/img/p-full-time-chill.webp",
    desc: "A duck with sunglasses and a strict no-stress policy. Lavender, cool and completely unbothered." },
  { id: "not-impressed", name: "Not Impressed", cat: "funny", rooms: ["living","study","bedroom"], tags: [], img: "assets/img/p-not-impressed.webp",
    desc: "A black cat judging every life choice you make. Pink background, golden glare, maximum attitude." },
  { id: "sunny-waves", name: "Sunny Waves", cat: "abstract", rooms: ["living","bedroom"], tags: ["gift"], img: "assets/img/p-sunny-waves.webp",
    desc: "Retro waves and a lazy yellow sun. A happy, graphic print for living rooms and bedrooms." },
  { id: "desi-arches", name: "Desi Arches", cat: "abstract", rooms: ["living","bedroom"], tags: ["desi","new"], img: "assets/img/p-desi-arches.webp",
    desc: "Haveli-inspired arches in cobalt, coral, pink and sunshine yellow. Modern, minimal and a little bit royal." },
  { id: "thoda-adjust-kar-lo", name: "Thoda Adjust Kar Lo", cat: "statement", rooms: ["living","kitchen"], tags: ["desi","gift"], img: "assets/img/p-thoda-adjust.webp",
    variants: [
      { id: "yellow", label: "Sunshine Yellow", swatch: "#FDE351", img: "assets/img/p-thoda-adjust.webp" },
      { id: "pink",   label: "Bubblegum Pink",  swatch: "#FF9EC7", img: "assets/img/p-thoda-adjust-pink.webp" },
      { id: "lime",   label: "Lime Pop",        swatch: "#D7F23A", img: "assets/img/p-thoda-adjust-lime.webp" }
    ],
    desc: "The unofficial motto of every Indian household, in big bold type. Pick the colour that suits your wall." },
  { id: "ghar-ka-khana", name: "Ghar Ka Khana > Everything", cat: "statement", rooms: ["kitchen"], tags: ["desi"], img: "assets/img/p-ghar-ka-khana.webp",
    desc: "No restaurant comes close. A kitchen-wall essential in coral and cream." },
  { id: "jugaad-is-a-lifestyle", name: "Jugaad Is A Lifestyle", cat: "statement", rooms: ["study","living"], tags: ["desi","new"], img: "assets/img/p-jugaad-lifestyle.webp",
    desc: "100% desi tech. For the problem-solvers, the hustlers and the fix-it-with-a-rubber-band legends." },
  { id: "main-character-energy", name: "Main Character Energy", cat: "statement", rooms: ["bedroom","study"], tags: ["gift"], img: "assets/img/p-main-character.webp",
    desc: "It's your era. Black and cobalt type on bubblegum pink, with a lime star for extra drama." },
  { id: "chai-aur-baatein", name: "चाय और बातें", cat: "statement", rooms: ["kitchen","living"], tags: ["desi","gift"], img: "assets/img/p-chai-aur-baatein.webp",
    desc: "Chai aur baatein — kabhi bhi, kahin bhi. A warm Hindi typography print for your adda corner." },
  { id: "sit-relax-scroll", name: "Sit. Relax. Scroll.", cat: "funny", rooms: ["bathroom"], tags: ["bathroom"], img: "assets/img/p-sit-relax-scroll.webp",
    desc: "Bathroom rules, clearly stated. A lavender print that'll make every guest smile." },
  { id: "sunday-is-for-sofa", name: "Sunday Is For Sofa", cat: "funny", rooms: ["living","bedroom"], tags: ["new"], img: "assets/img/p-sunday-sofa.webp",
    desc: "Plans? Cancelled. Sofa? Booked. Lime, cobalt and very, very lazy." },
  { id: "social-battery-low", name: "Social Battery: Low", cat: "funny", rooms: ["bedroom","study"], tags: ["new","gift"], img: "assets/img/p-social-battery.webp",
    desc: "For the introverts, the homebodies and everyone who's said “let's cancel” at least once this week. One very done black cat." },
  { id: "sunset-state-of-mind", name: "Sunset State of Mind", cat: "abstract", rooms: ["bedroom","living"], tags: ["new"], img: "assets/img/p-sunset-state.webp",
    desc: "A big tangerine sun sinking into pink hills. Calm, warm and perfect for bedrooms." },
  { id: "another-year-of-us", name: "Another Year of Us — Photo Collage", cat: "custom", tags: ["gift"], img: "assets/img/p-another-year.webp",
    custom: "collage9", price: { a4: 999 },
    desc: "Eight of your favourite photos and a handwritten-style message, framed. Made for best friends, partners and siblings." },
  { id: "happy-birthday-bestie", name: "Happy Birthday Bestie — Photo Frame", cat: "custom", tags: ["gift"], img: "assets/img/p-birthday-bestie.webp",
    custom: "collage6", price: { a4: 899 },
    desc: "Six photos, one big birthday wish, little hearts everywhere. The birthday gift that ends up on the wall, not in a drawer." }
];

/* Shop by room — each becomes an SEO landing page: /room/<slug> (built by tools/build.mjs).
   A room page is indexed by Google (and listed in sitemap.xml) only when it has at least PP_INDEX_MIN designs;
   below that it still works for visitors but carries noindex, so thin pages never hurt the site.
   Products join a room through  rooms: [...]  in PP_PRODUCTS. */
window.PP_INDEX_MIN = 4;   // a category / room / collection page is indexed by Google only with at least this many designs
window.PP_ROOM_MIN = window.PP_INDEX_MIN;

/* Clean, SEO-friendly URLs (no .html). Old .html URLs 301-redirect here — see tools/build.mjs → seo/redirects.map.
   Category page: /<category slug>   Product: /<category slug>/<product id>   Room: /room/<room slug> */
window.PP_PAGES = { home: "/", shop: "/shop", custom: "/custom-photo-frames", gifts: "/gifts", about: "/about", contact: "/contact",
  shipping: "/shipping", returns: "/returns", privacy: "/privacy", terms: "/terms", track: "/track", account: "/account", cart: "/cart", sitemap: "/sitemap" };

/* Collections = tag-based landing pages (own URL, own text) */
window.PP_COLLECTIONS = [
  { id: "desi", tag: "desi", slug: "desi-wall-art", name: "Desi Edit", color: "#FF9EC7", text: "#0E0B0C",
    title: "Desi Wall Art & Indian Posters – Framed A4 | PosterPanti",
    h1: "Desi wall art",
    desc: "Desi wall art for Indian homes — chai, jugaad, ghar ka khana and haveli arches as framed A4 posters. Hindi and Hinglish typography, shipped across India.",
    intro: "Chai, jugaad and ghar ka khana — the things we all live by, framed. The desi edit brings together Hindi and Hinglish typography, chai-stall colour and haveli arches made for Indian homes.",
    more: "These are the prints guests point at and say 'so true'. Put a chai print in the kitchen, jugaad above the desk and desi arches in the living room for a home that feels unmistakably yours.",
    tips: [["Chai corner", "A chai print, a small shelf and a plant — the best spot in the house."],
           ["Hinglish wall", "Mix Hindi and English lines in a row of three for a wall that sounds like your family."],
           ["Gift it", "Desi prints are perfect housewarming and Diwali gifts — they arrive framed and ready."]],
    faq: [["What is the desi edit?", "Our designs inspired by everyday Indian life — chai, jugaad, home food and Indian architecture — in Hindi, Hinglish and English."],
          ["Are there Hindi posters?", "Yes, including Hindi (Devanagari) typography like चाय और बातें."],
          ["Are these good housewarming gifts?", "Very — they suit any Indian home and arrive framed and ready to hang."]] }
];
window.PP_ROOMS = [
  { id: "living", slug: "living-room-wall-art", name: "Living Room", color: "#FDE351", text: "#0E0B0C",
    title: "Living Room Wall Art – Framed A4 Posters | PosterPanti",
    h1: "Living room wall art",
    desc: "Framed A4 wall art for your living room — bold quotes, desi humour and colourful abstracts, ready to hang above the sofa or on a console. Shipped across India.",
    intro: "The living room is where guests look first, so it deserves art with a bit of personality. Our A4 framed prints mix bold desi typography, cheeky animals and warm abstract shapes — easy to group above a sofa, beside the TV unit or on a console table.",
    more: "Every piece arrives framed and ready, so there's nothing extra to buy. Start with one hero print, then build a wall of three that share a colour. Light A4 frames also stand neatly on a shelf if you'd rather not hang anything.",
    tips: [["Go in threes above the sofa", "Line up three A4 frames with a 5–8 cm gap. Keep the middle of the group roughly at eye level, about 145–150 cm from the floor."],
           ["Repeat one colour", "Pick prints that share one colour — yellow, cobalt or pink — so a mixed wall still looks planned."],
           ["Lean, don't nail", "Rented flat? Lean frames on a console, bookshelf or TV unit, or use adhesive picture strips instead of drilling."]],
    faq: [["What size wall art suits a living room?", "A4 frames (21 × 29.7 cm) work best in groups: a row of three above a sofa or a cluster of four to six on a feature wall. One A4 on its own is great for a shelf, console or narrow wall."],
          ["Can I hang these without drilling?", "Yes — the frames are light, so adhesive picture strips hold them well on a smooth, painted wall. You can also stand them on a shelf or console."],
          ["Do the frames come ready to hang?", "Yes. Every print arrives inside its frame, packed safe, so you can put it up the day it arrives."]] },
  { id: "bedroom", slug: "bedroom-wall-art", name: "Bedroom", color: "#B88CFF", text: "#140a2b",
    title: "Bedroom Wall Art & Posters – Framed A4 | PosterPanti",
    h1: "Bedroom wall art",
    desc: "Framed A4 posters for your bedroom — calm sunsets, soft abstracts and main-character quotes. Ready to hang above the bed or stand on a side table. Shipped across India.",
    intro: "Your bedroom is the one room that's completely yours. Pick calm sunsets and soft abstract prints for a restful wall, or a main-character quote and a moody cat for a little attitude — all A4, all framed and ready.",
    more: "A4 is the right size for the spots a bedroom actually has: above the headboard, beside a mirror, on a study table or a bedside shelf. Mix two calm pieces with one fun one and the room feels finished without feeling busy.",
    tips: [["Above the bed", "Centre a row of two or three frames over the headboard, about 20–25 cm above it, so they don't get bumped."],
           ["Keep it calm", "Warm sunsets, leaves and soft colours make a restful wall. Save the loudest print for the wall you see from the bed."],
           ["Use the side table", "One framed print leaning on a bedside table or dresser adds colour with no nails at all."]],
    faq: [["What wall art is good for a bedroom?", "Calm, warm pieces — sunsets, leaves, soft abstracts — help the room feel restful. If you like a bit of fun, add one quote or cheeky animal print to the mix."],
          ["How high should I hang art above the bed?", "Leave about 20–25 cm between the top of the headboard and the bottom of the frames, and centre the group over the bed."],
          ["Is A4 too small for a bedroom wall?", "On its own, A4 suits a narrow wall, a dresser or a side table. Above a bed, use two or three A4 frames in a row."]] },
  { id: "kitchen", slug: "kitchen-wall-art", name: "Kitchen", color: "#FF6A4A", text: "#ffffff",
    title: "Kitchen Wall Art & Chai Posters – Framed A4 | PosterPanti",
    h1: "Kitchen & chai wall art",
    desc: "Framed A4 kitchen wall art — chai posters, ghar ka khana and desi food prints for your kitchen, dining area or chai corner. Shipped across India.",
    intro: "Every Indian kitchen runs on chai and opinions about food. These framed A4 prints celebrate both — cutting chai, adda conversations and the eternal truth that ghar ka khana beats everything.",
    more: "They fit the small walls kitchens have: beside the fridge, above a breakfast counter, over the dining table or in a chai corner. Keep them away from the hob and the sink so steam and splashes don't reach the frame.",
    tips: [["Make a chai corner", "Group a chai print with a small shelf for cups and a plant — it turns a blank corner into the best spot in the house."],
           ["Dining wall", "Two or three food and chai prints in a row above the dining table make meals feel more like a café."],
           ["Mind the steam", "Hang art away from the stove and sink, on a wall that stays dry."]],
    faq: [["Can I put framed art in the kitchen?", "Yes — just keep it away from the stove and sink. A dry wall near the dining table, fridge or a chai corner is ideal."],
          ["Do you have chai posters?", "Yes, several: chai typography in English and Hindi plus colourful chai-stall art. All come A4 and framed."],
          ["Are these good as housewarming gifts?", "Kitchen and chai prints are among the easiest gifts to give — everyone has a wall for one, and they arrive framed and ready."]] },
  { id: "bathroom", slug: "bathroom-wall-art", name: "Bathroom", color: "#FF9EC7", text: "#0E0B0C",
    title: "Funny Bathroom Wall Art – Framed A4 Prints | PosterPanti",
    h1: "Funny bathroom wall art",
    desc: "Funny framed bathroom wall art — polite geese, bathroom rules and toilet humour in A4 frames for your washroom or guest bathroom. Shipped across India.",
    intro: "Small room, big laughs. Our bathroom prints give guests something to smile about — a very polite goose with clear washroom manners, house rules that need saying, and more silly ideas on the way.",
    more: "A4 is the perfect size for a bathroom: above the cistern, beside the mirror or on a narrow strip of wall. Choose a spot away from direct shower splashes, and the frame will stay looking good for years.",
    tips: [["Above the cistern", "The wall above the toilet is the classic spot — centre the frame and keep it about 25 cm above the cistern."],
           ["Stay dry", "Hang it out of the shower's splash zone, on a wall with some airflow."],
           ["Guest bathroom", "A funny print is the easiest way to make a plain guest bathroom feel cared for."]],
    faq: [["Can framed art go in a bathroom?", "Yes, as long as it's out of the shower's splash zone. A wall above the cistern or beside the mirror, in a bathroom with some ventilation, works well."],
          ["What makes good bathroom wall art?", "Something that makes guests smile — funny rules, cheeky animals and short, easy-to-read lines work best at A4."],
          ["How do I hang it on tiles?", "Use adhesive strips made for tiles, or stand the frame on a shelf or the cistern."]] },
  { id: "study", slug: "study-room-posters", name: "Study & Home Office", color: "#0046E8", text: "#ffffff",
    title: "Study Room & Home Office Posters – Framed | PosterPanti",
    h1: "Study room & home office posters",
    desc: "Framed A4 posters for your study room, home office or work desk — funny Monday moods, jugaad wisdom and quotes that keep you going. Shipped across India.",
    intro: "Long study sessions and work-from-home days go better with a wall that has some personality. These framed A4 prints bring jugaad wisdom, Monday moods and an introvert's honest social battery to your desk.",
    more: "A4 is made for desks: lean one against the wall behind your laptop, or hang two above your study table at eye level. Pick one line that motivates you and one that makes you laugh — you'll need both.",
    tips: [["Behind the screen", "The wall behind your monitor is what you see most — and what shows up on video calls. Put your favourite print there."],
           ["Eye level at the desk", "Hang frames about 30 cm above the desk so you can see them while sitting."],
           ["Hostel and dorm friendly", "No drilling allowed? Lean the frame on the desk or a shelf."]],
    faq: [["What posters are good for a study room?", "Pick one motivating line and one that makes you laugh. Short, bold typography reads best from your chair."],
          ["Will it show on video calls?", "A4 frames behind your desk show up nicely on calls without taking over the screen."],
          ["Can students use these in a hostel?", "Yes — the frames stand on a desk or shelf, so you don't need to drill into hostel walls."]] }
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

/* ---------- FAQs for pages and products ----------
   Plain text only (also used for FAQPage schema). tools/build.mjs bakes them into the HTML;
   a page shows its FAQ where it has <!--faq:KEY--><!--/faq-->. Keep every answer true to the policy pages. */
(function () {
  const C = window.PP_CONFIG, m = n => "₹" + Number(n).toLocaleString("en-IN");
  const size = window.PP_SIZES.find(s => s.available !== false) || window.PP_SIZES[0];
  const frame = window.PP_FINISHES.filter(f => f.available !== false).map(f => f.label.toLowerCase()).join(" or "), frameAll = frame;
  const ship = `Shipping is free on orders of ${m(C.freeShippingAbove)} or more; below that it's a flat ${m(C.shippingFee)}.`;
  const cod = C.codMax ? `Cash on delivery is available on framed art orders up to ${m(C.codMax)}.` : "Cash on delivery is available on framed art orders.";
  const lays = Object.values(window.PP_LAYOUTS).sort((a, b) => a.price.a4 - b.price.a4);
  const join = (a, w = "or") => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + ` ${w} ` + a[a.length - 1];
  const F = window.PP_FAQ;
  const photos = "Photos you upload are used only to make your order. We never use them for marketing or share them publicly without your permission, and we delete them once your order is complete and the replacement period is over.";
  const custCancel = "You can cancel until we start printing. Because it's made just for you, it can't be returned unless it arrives damaged or defective — then message us within 48 hours of delivery with photos and we'll replace it free.";

  window.PP_PAGE_FAQ = {
    shop: [
      F[0],
      ["How much does framed wall art cost?", `Every design is ${m(size.price)} for an A4 print in a frame, including all taxes. Custom photo frames cost ${m(lays[0].price.a4)}–${m(lays[lays.length - 1].price.a4)} depending on the layout. ${ship}`],
      ["How do I choose the right design?", "Shop by personality — quote, funny, abstract or desi — or by room: living room, bedroom, kitchen, bathroom and study. A4 frames look best in groups, so a row of three on one wall is an easy win."],
      F[2], F[1], F[7]
    ],
    custom: [
      F[3],
      ["Which layouts are there, and what do they cost?", "Prices include the frame and all taxes: " + lays.map(l => `${l.name} ${m(l.price.a4)}`).join(", ") + "."],
      ["What kind of photos work best?", "Clear, well-lit photos straight from your phone camera work well. Screenshots and photos forwarded many times on WhatsApp are often compressed and can print blurry. We check every photo before printing and message you if one doesn't look sharp."],
      ["How long does a custom photo frame take?", "We dispatch within 3–5 working days, after checking your photos. Delivery across India then usually takes 3–7 working days, depending on your pincode."],
      ["Can I pay cash on delivery for a custom frame?", "No. Cash on delivery isn't available for custom photo frames because each one is made just for you. You can pay by UPI, card or netbanking."],
      ["Can I cancel or return a custom frame?", custCancel],
      ["What happens to my photos?", photos]
    ],
    shipping: [
      ["Do you deliver to my pincode?", "We ship to most serviceable pincodes across India. Enter your pincode on any product page to check the delivery date. If we can't reach your pincode, we'll contact you and refund you in full."],
      ["How long does delivery take?", "Framed art is dispatched in 2–4 working days, custom photo frames in 3–5. Delivery then usually takes 3–7 working days. Orders placed after 5 pm IST are processed from the next working day (Monday to Saturday)."],
      ["How much is shipping?", ship + " The exact charge is shown in your bag before you pay."],
      ["Do you offer cash on delivery?", cod + " It isn't available for custom photo frames."],
      ["How do I track my order?", "Once dispatched, we send tracking details by WhatsApp, SMS or email. You can also check any time on our Track your order page with your order ID and mobile number."]
    ],
    returns: [
      F[6],
      ["What if my order arrives damaged or wrong?", "Message us within 48 hours of delivery with clear photos of the item and packaging (an unboxing video helps). Once we've checked, we send a free replacement — or a full refund if a replacement isn't possible."],
      ["Do I pay anything for a replacement?", "No. Replacing a damaged, defective or wrong item is free."],
      ["Can I return it if I change my mind?", "No. Framed art is fragile and packed specially for each order, so we don't accept returns for change of mind, colour or size. Please check the size (A4 — 21 × 29.7 cm) before you order."],
      ["Can custom photo frames be returned?", "Only if they arrive damaged or defective, because they're made just for you."]
    ],
    contact: [
      ["What's the fastest way to reach you?", "WhatsApp. We're around Monday to Saturday, 10 am – 7 pm IST, and usually reply within one working day."],
      ["What should I send if there's a problem with my order?", "Your name, the mobile number you ordered with and your order ID (it's in your WhatsApp order message). For a damaged item, add photos of the item and the packaging."],
      ["Where are you based?", "We design and pack in Yamunanagar, Haryana, and ship across India."],
      F[7],
      ["How do you handle complaints?", "We acknowledge every complaint within 48 hours and resolve it within one month of receiving it."]
    ],
    track: [
      ["Where do I find my order ID?", "It's in the WhatsApp message you sent when you placed the order. It looks like PP261124-7K3F."],
      ["When will tracking details show up?", "After dispatch — 2–4 working days for framed art, 3–5 for custom photo frames. We then send the courier tracking number by WhatsApp, SMS or email."],
      ["My tracking hasn't changed — what should I do?", "Courier updates can lag by a day. If nothing has changed for a few days, message us with your order ID and mobile number and we'll chase it."],
      ["How long does delivery take after dispatch?", "Usually 3–7 working days, depending on your pincode. Remote areas can take a little longer."]
    ]
  };

  /* Product FAQ — written from the product's own details, so every product page has its own answers */
  window.PP_PRODUCT_FAQ = function (p) {
    const cat = (window.PP_CATEGORIES.find(c => c.id === p.cat) || {}).name || "framed art";
    const rooms = (p.rooms || []).map(id => (window.PP_ROOMS || []).find(r => r.id === id)).filter(Boolean).map(r => r.name.toLowerCase());
    const n = p.name, f = [];
    const frame = p.finishes ? window.PP_FINISHES.filter(x => p.finishes.includes(x.id)).map(x => x.label.toLowerCase()).join(" or ") : frameAll;   // a poster can offer its own frames
    if (p.custom) {
      const L = window.PP_LAYOUTS[p.custom], k = L ? L.slots.length : 0;
      f.push([`How do I personalise ${n}?`, `Open the builder, upload your ${k} favourite photos, change the words if you like and check the live preview before you order. We look at every photo before printing and message you if one looks blurry.`]);
      f.push([`What size is ${n}?`, `It's an A4 print (21 × 29.7 cm) in a ${frame}, ready to hang on a wall or stand on a shelf.`]);
      f.push([`When will ${n} reach me?`, `We dispatch within 3–5 working days after checking your photos, and delivery takes 3–7 working days after that. ${ship} Cash on delivery isn't available for custom frames.`]);
      f.push([`Can I cancel or return ${n}?`, custCancel]);
      f.push(["What happens to my photos?", photos]);
      return f;
    }
    f.push([`What size is ${n}, and is the frame included?`, `Yes, the frame is included. ${n} is an A4 print (21 × 29.7 cm) in a ${frame}, ready to hang on a wall or stand on a shelf or desk — nothing else to buy.`]);
    if (p.variants) f.push([`Which colours does ${n} come in?`, `${p.variants.length} colours: ${join(p.variants.map(v => v.label), "and")}. Every colour is the same price — pick yours on this page.`]);
    if (rooms.length) f.push([`Where does ${n} look best?`, `It's made for the ${join(rooms)}. Hang it on its own at eye level, or in a row of three with other ${cat.toLowerCase()} designs.`]);
    if (p.tags.includes("gift")) f.push([`Is ${n} a good gift?`, `Yes — it's one of our gift picks. It arrives already framed, so it's ready to give.`]);
    f.push([`When will ${n} reach me?`, `We dispatch in 2–4 working days, and delivery across India takes 3–7 working days after that. ${ship} ${cod}`]);
    f.push([`What if ${n} arrives damaged?`, F[4][1]]);
    return f;
  };
})();
