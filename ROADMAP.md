# PosterPanti — Roadmap (aage ka kaam)

This is the working list, kept in the website repo so nothing gets lost between chats. It is **not** deployed (keep `ROADMAP.md` in the rsync exclude list).

- Full plan, research and sources: `/root/posterpanty-assets/docs/CATEGORY-SEO-PLAN.md`
- Ops / inventory plan: `/root/posterpanty-assets/docs/CENTRAL-INVENTORY-PLAN.md`

Tick items as they ship, and add the date.

---

## ✅ Done

- [x] **2026-12-05 · Shop by Room pages** (Living, Bedroom, Kitchen, Bathroom, Study) at `/room/<slug>`.
  - Room text lives in `PP_ROOMS` in `assets/js/data.js`.
  - Products join a room through `rooms: [...]`.
  - Pages are built by `node tools/build.mjs`.
  - A listing page is indexed and goes in the sitemap only at **4+ designs** (`PP_INDEX_MIN`). Below that it is `noindex`.
  - Links to the room pages: shop page "Shop by room" tiles, footer "Shop by room" column, and "Perfect for" on every product page.
- [x] **2026-12-05 · New theme codes in ops**: DEF NAM POE FOD LOV ANM CUL REG TRV SPT SPC VEH OFF. Old SKUs unchanged.
- [x] **2026-12-05 · Ops "Mockups" tab**: common photos for every listing.
- [x] **2026-12-05 · Clean SEO URLs** — no `.html`, no `#category`.
  - Category pages `/quote-wall-art`, `/funny-wall-art`, `/abstract-wall-art`, collection `/desi-wall-art`.
  - Product URL carries its category: `/<category-slug>/<id>`.
  - Every old URL 301s (nginx map from `seo/redirects.map`). Rules: `/root/posterpanty-assets/docs/SEO-TECHNICAL.md`.
  - Index rule lowered from 8 to **4** designs (core categories have 5–7 designs; 8 would have hidden every category page).

## ▶ Now (Phase 1)

- [ ] Bathroom room page needs +2 designs to be indexed (build log shows what's missing). Aim for 8+ per page anyway — thin pages rank worse.
- [ ] FUN, STM to 10+ designs each.
- [ ] New **DEF (Desi Definitions)** template + first 10–20 words (Jugaad, Chai, Nakhre, Maa, Bhai, Ghar, Dost, Adjust, Chill…).
- [ ] Gift landing pages: **Housewarming, Birthday, Anniversary**.
  - Same pattern as rooms: a `PP_GIFTS` list + `/gifts/<slug>` (file `gifts/<slug>.html`; `gifts.html` and a `gifts/` folder can live side by side, like `quote-wall-art.html` + `quote-wall-art/`).
  - Products join through an `occasions: [...]` field.
- [x] **2026-12-05 · All theme categories added** to `PP_CATEGORIES` (definitions, food, love, shayari, animals, folk, spiritual, regional, travel, sports, kids, space, vehicles, office) with `codes` = SKU themes. A non-core category stays out of menus/home/shop until it has 4 designs (`PP_CAT_OPEN`), then opens by itself on the next deploy. Ops lists all of them with counts.
- [ ] Every new poster: add `rooms: [...]` (and later `occasions: [...]`) in data.js, then run `node tools/build.mjs`.

## ⏭ Phase 2: Personalised engine

- [ ] Customer form + live preview on the website, and an auto print file in ops for each order (personalisation stored on the order).
- [ ] First templates:
  - Star Map
  - Name Meaning (NAM)
  - Couple Names & Date
  - Baby Birth Poster
  - Custom City/Location Map (OpenStreetMap, with attribution)
- [ ] Name Meaning SEO pages: first 100 popular names at `/name-meaning/<name>`, each with unique text. Then +50 names a month. Never hundreds at once.
- [ ] **A3 size** (maps and star maps sell better big). Add it to `PP_SIZES` and to the ops sizes.
- [ ] Personalised menu pages: `/personalised/star-map` etc.

## ⏭ Phase 3

- [ ] Themes: FOD, LOV, POE (Shayari, public-domain poets only), CUL (Madhubani-, Pichwai-, Warli-style originals), DEV refresh, REG (2–3 regions first).
- [ ] More personalised templates:
  - Coordinates print
  - Song plaque (generic QR, **no Spotify logo or name**)
  - "Our Story" timeline
  - Family name print
  - Photo collage / magazine-style (generic, no real magazine names)
  - Zodiac
  - "Year you were born"
  - Custom quote
  - Custom desi definition
  - Profession print
- [ ] Sets of 2 / 3.
- [ ] More room pages:
  - Nursery
  - Teen & Hostel
  - Pooja Room
  - Entryway
  - Office / Shop / Café / Salon / Gym
- [ ] More gift pages:
  - **By occasion:** Wedding, Engagement, Valentine, Karwa Chauth, Rakhi, Diwali, Mother's / Father's Day, Teachers' / Doctors' Day, Farewell, New Job, Results.
  - **By recipient:** Wife, Husband, Mom, Dad, Sister, Brother, Friends, Couple, Boss.

## ⏭ Phase 4

- [ ] Caricature / Pet portrait (artist or AI step).
- [ ] B2B bulk (office, café, gym).
- [ ] Themes TRV, SPT, SPC, VEH, ANM.
- [ ] Style filter: Minimal, Boho, Vintage, Typography, Line art, Folk, B&W, Pop, Earthy.

## ⏭ Channels (after approvals)

- [ ] Amazon:
  - GTIN exemption + category approval (owner is applying).
  - Then add the "Product Listing" role to the SP-API app and re-authorise.
  - Then build "select listings → Publish to Amazon" in ops: validation preview first, common mockups attached.
- [ ] Meesho: catalog CSV export from ops.
- [ ] Auto mockup generator: white-background main image per frame colour, plus the room scenes.

## Rules that always apply

- **No IP risk:** no anime, Bollywood, film stills or dialogues, song lyrics, team or brand logos, Spotify, real magazine names.
- A landing page is indexed only with **4+ products** (`PP_INDEX_MIN`) and unique intro text. Clean URLs only — never `.html` or `#` for a page meant to rank; never change a live slug without a 301.
- SEO page title: `<keyword> – Framed A4 … | PosterPanti` (≤ 60 chars), one H1, 100–150 words intro, 3–4 FAQs.
- Check search volume in Google Keyword Planner / Search Console before writing a new landing page.
