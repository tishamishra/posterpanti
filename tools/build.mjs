/* =========================================================
   PosterPanti — build static SEO pages + sitemap + redirects
   Run after you add/edit products in assets/js/data.js:

       node tools/build.mjs

   Clean URLs (no .html — nginx serves <path>.html for /<path>):
     /<category-slug>                 category page   → <category-slug>.html
     /<category-slug>/<product-id>    product page    → <category-slug>/<product-id>.html
     /<collection-slug>               collection page → <collection-slug>.html   (e.g. /desi-wall-art)
     /room/<room-slug>                room page       → room/<room-slug>.html
     /sitemap                         visitor sitemap → sitemap.html
   Also writes sitemap.xml, robots.txt, canonical/social tags on the main pages,
   and seo/redirects.map (301s from every old .html URL — nginx includes it).
   Rules: /root/posterpanty-assets/docs/SEO-TECHNICAL.md
   ========================================================= */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const win = {};
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/js/data.js"), "utf8"), { window: win });
const { PP_CONFIG: C, PP_PRODUCTS, PP_CATEGORIES, PP_SIZES, PP_FINISHES } = win;
const PP_ROOMS = win.PP_ROOMS || [], PP_COLLECTIONS = win.PP_COLLECTIONS || [], PG = win.PP_PAGES;
const INDEX_MIN = win.PP_INDEX_MIN || 4;
const SITE = C.siteUrl.replace(/\/$/, "");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = n => "₹" + Number(n).toLocaleString("en-IN");
const size = PP_SIZES.find(s => s.available !== false) || PP_SIZES[0];
const fins = PP_FINISHES.filter(f => f.available !== false);
const priceOf = p => p.custom ? p.price[size.id] ?? p.price.a4 : size.price;
const today = new Date().toISOString().slice(0, 10);
const template = fs.readFileSync(path.join(ROOT, "tools/product-template.html"), "utf8");

/* ---------- URL helpers (keep in sync with assets/js/app.js) ---------- */
const catOf = p => PP_CATEGORIES.find(c => c.id === p.cat);
const catUrl = c => c.id === "custom" ? PG.custom : "/" + c.slug;
const productUrl = p => `${catUrl(catOf(p))}/${p.id}`;
const roomUrl = r => `/room/${r.slug}`;
const colUrl = x => "/" + x.slug;
const abs = u => SITE + (u === "/" ? "/" : u);
const fileOf = u => u.slice(1) + ".html";   // "/room/x" -> "room/x.html"
const inRoom = r => PP_PRODUCTS.filter(p => (p.rooms || []).includes(r.id));
const inCat = c => PP_PRODUCTS.filter(p => p.cat === c.id);
const inCol = x => PP_PRODUCTS.filter(p => p.tags.includes(x.tag));
for (const c of PP_CATEGORIES) if (!c.slug) throw new Error(`category ${c.id} has no slug`);

/* ---------- clean old generated output ---------- */
const genDirs = ["art", "room", ...PP_CATEGORIES.map(c => catUrl(c).slice(1))];
for (const d of genDirs) { const dir = path.join(ROOT, d); if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) if (f.endsWith(".html")) fs.unlinkSync(path.join(dir, f)); }
for (const d of genDirs) { const dir = path.join(ROOT, d); try { if (fs.existsSync(dir) && !fs.readdirSync(dir).length) fs.rmdirSync(dir); } catch {} }
for (const x of [...PP_CATEGORIES.filter(c => c.id !== "custom"), ...PP_COLLECTIONS]) { const f = path.join(ROOT, x.slug + ".html"); if (fs.existsSync(f)) fs.unlinkSync(f); }
const write = (u, html) => { const f = path.join(ROOT, fileOf(u)); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };

const headTags = ({ title, desc, url, image, robots, type = "website", extra = "" }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<base href="/">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${robots ? `<meta name="robots" content="${robots}">\n` : ""}<link rel="canonical" href="${abs(url)}">
<meta property="og:type" content="${type}"><meta property="og:site_name" content="PosterPanti">
<meta property="og:title" content="${esc(title.replace(/ \| PosterPanti$/, ""))}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${abs(url)}">${image ? `<meta property="og:image" content="${SITE}/${image}">` : ""}
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0046E8">
<link rel="icon" href="assets/img/favicon.png">
<link rel="stylesheet" href="assets/css/fonts.css">
<link rel="stylesheet" href="assets/css/style.css">
${extra}</head>
`;
const ldTag = ld => `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n`;
const faqLd = qa => ({ "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: qa.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
const faqItems = qa => qa.map(([q, a], i) => `<details class="acc"${i ? "" : " open"}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
const crumbLd = items => ({ "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map(([name, u], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(u) })) });

/* ---------- product pages ---------- */
const shipping = {
  "@type": "OfferShippingDetails",
  shippingDestination: { "@type": "DefinedRegion", addressCountry: "IN" },
  shippingRate: { "@type": "MonetaryAmount", value: String(C.shippingFee), currency: "INR" },
  deliveryTime: { "@type": "ShippingDeliveryTime",
    handlingTime: { "@type": "QuantitativeValue", minValue: 2, maxValue: 4, unitCode: "DAY" },
    transitTime: { "@type": "QuantitativeValue", minValue: 3, maxValue: 7, unitCode: "DAY" } }
};
const returns = { "@type": "MerchantReturnPolicy", applicableCountry: "IN", returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted" };
for (const p of PP_PRODUCTS) {
  const cat = catOf(p), u = productUrl(p), url = abs(u), img = `${SITE}/${p.img}`, price = priceOf(p);
  const title = `${p.name} — A4 Framed Wall Art | PosterPanti`;
  const desc = `${p.desc} A4 framed art, ready to hang. ${money(price)}, shipped across India.`.slice(0, 300);
  const V = p.variants || null;
  const offer = (ou) => ({ "@type": "Offer", url: ou, priceCurrency: "INR", price: String(price), availability: "https://schema.org/InStock", itemCondition: "https://schema.org/NewCondition",
    seller: { "@type": "Organization", name: C.legalName || "PosterPanti" }, shippingDetails: shipping, hasMerchantReturnPolicy: returns });
  const main = V ? {
    "@context": "https://schema.org", "@type": "ProductGroup", name: p.name, productGroupID: p.id, description: p.desc, url,
    brand: { "@type": "Brand", name: "PosterPanti" }, category: cat.name, variesBy: ["https://schema.org/color"],
    hasVariant: V.map(v => ({ "@type": "Product", name: `${p.name} — ${v.label}`, sku: `${p.id}-${v.id}`, color: v.label, image: `${SITE}/${v.img}`,
      size: `${size.label} (${size.dims})`, offers: offer(`${url}#${v.id}`) }))
  } : {
    "@context": "https://schema.org", "@type": "Product", name: p.name, sku: p.id, description: p.desc, url,
    countryOfOrigin: "IN", image: [img, ...(p.gallery || []).map(g => `${SITE}/${g}`), ...(p.sizeImg ? [`${SITE}/${p.sizeImg}`] : [])], category: cat.name, brand: { "@type": "Brand", name: "PosterPanti" },
    size: `${size.label} (${size.dims})`, material: "Framed print", offers: offer(url)
  };
  const pfaq = win.PP_PRODUCT_FAQ(p);
  const ld = [main, crumbLd([["Home", "/"], [cat.name, catUrl(cat)], [p.name, u]]), faqLd(pfaq)];
  const rooms = (p.rooms || []).map(id => PP_ROOMS.find(r => r.id === id)).filter(Boolean);
  const crumbs = `<a href="/">Home</a> / <a href="${catUrl(cat)}">${esc(cat.name)}</a> / ${esc(p.name)}`;
  // crawlable product content — product.js upgrades it to the interactive version
  const pdp = `
      <div class="gallery"><div class="thumbs"></div><div class="main-img"><img src="${p.img}" alt="${esc(p.name)} — A4 framed art" width="900" height="1125"></div></div>
      <div class="pinfo">
        <a class="cat-link" href="${catUrl(cat)}" style="--c:${cat.color};--t:${cat.text}">${esc(cat.name)}</a>
        <h1>${esc(p.name)}</h1>
        <div class="price"><span>${money(price)}</span><small>A4 · framed · incl. all taxes</small></div>
        <p class="desc">${esc(p.desc)}</p>
        ${V ? `<p><b>Available in ${V.length} colours:</b> ${V.map(v => esc(v.label)).join(", ")}</p>` : ""}
        <div class="fixed-opts"><div><small>Size</small><b>${size.label} · ${esc(size.dims)}</b></div><div><small>Frame</small><b>${p.custom ? "Your photos &amp; words" : esc((p.finishes ? PP_FINISHES.filter(f => p.finishes.includes(f.id)) : fins).map(f => f.label).join(" / "))}</b></div></div>
        ${p.custom ? `<a class="btn btn-blue btn-block" href="${PG.custom}#${p.custom}">Personalise this frame</a>` : `<a class="btn btn-blue btn-block" href="${PG.cart}">Add to bag</a>`}
        <details class="acc" open><summary>Details</summary><ul><li>A4 artwork (21 × 29.7 cm), delivered in a frame</li><li>Hang it on a wall or stand it on a shelf or desk</li>${rooms.length ? `<li>Perfect for: ${rooms.map(r => `<a href="${roomUrl(r)}">${esc(r.name.toLowerCase())}</a>`).join(", ")}</li>` : ""}<li>Designed in India by PosterPanti</li><li>Country of origin: India</li><li>Sold by ${esc(C.legalName || "PosterPanti")}, ${esc(C.address)}</li></ul></details>
      </div>`;
  const head = headTags({ title, desc, url: u, image: p.img, type: "product",
    extra: `<meta property="product:price:amount" content="${price}">\n<meta property="product:price:currency" content="INR">\n${ldTag(ld)}` });
  const body = template.replace("{{PDP}}", pdp).replace("{{CRUMBS}}", crumbs).replace('<div class="faq-list" id="pfaq"></div>', `<div class="faq-list" id="pfaq">${faqItems(pfaq)}</div>`);
  write(u, head + `<body data-page="shop" data-product="${p.id}">\n` + body +
    `<script src="assets/js/data.js"></script>\n<script src="assets/js/app.js"></script>\n<script src="assets/js/product.js"></script>\n<script src="assets/js/reviews.js"></script>\n</body>\n</html>\n`);
}

/* ---------- listing pages: categories, collections, rooms ---------- */
const staticCard = p => `<article class="pcard"><div class="phw"><a href="${productUrl(p)}" class="ph"><img src="${p.img}" alt="${esc(p.name)} — A4 framed art" loading="lazy"></a></div>
      <a href="${productUrl(p)}"><h3>${esc(p.name)}</h3></a><div class="meta"><span class="from">A4 framed</span><b>${money(priceOf(p))}</b></div></article>`;
const pickPics = (list, getItems) => { const used = new Set(), out = {}; for (const x of list) { const items = getItems(x), pic = items.find(p => !used.has(p.id)) || items[0]; if (pic) { used.add(pic.id); out[x.id] = pic; } } return out; };
const listings = [
  ...PP_CATEGORIES.filter(c => c.id !== "custom" && (win.PP_CAT_OPEN(c) || inCat(c).length)).map(c => ({ kind: "theme", x: c, url: catUrl(c), items: inCat(c), closed: !win.PP_CAT_OPEN(c) })),
  ...PP_COLLECTIONS.map(c => ({ kind: "theme", x: c, url: colUrl(c), items: inCol(c) })),
  ...PP_ROOMS.map(r => ({ kind: "room", x: r, url: roomUrl(r), items: inRoom(r) }))
];
const themePics = pickPics(listings.filter(l => l.kind === "theme").map(l => l.x), x => listings.find(l => l.x === x).items);
const roomPics = pickPics(PP_ROOMS, inRoom);
const indexedListings = [];
for (const L of listings) {
  const { x, url, items: list, kind } = L, indexed = list.length >= INDEX_MIN;
  if (indexed) indexedListings.push(L);
  const sibs = listings.filter(o => o.kind === kind && (!o.closed || o === L));   // closed themes (under 4 designs) stay out of menus and "other" cards
  const pics = kind === "room" ? roomPics : themePics;
  const hero = list.slice(0, 3);
  const name = x.name;
  const ld = [{
    "@context": "https://schema.org", "@type": "CollectionPage", name: x.h1, description: x.desc, url: abs(url),
    mainEntity: { "@type": "ItemList", numberOfItems: list.length, itemListElement: list.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(productUrl(p)), name: p.name })) }
  }, crumbLd([["Home", "/"], ["Framed art", PG.shop], [name, url]]), faqLd(x.faq)];
  const html = headTags({ title: x.title, desc: x.desc, url, image: hero[0] && hero[0].img, robots: indexed ? "" : "noindex, follow", extra: ldTag(ld) }) +
`<body data-page="shop" data-list="${kind}:${x.id}">
<main>
  <section class="phero shop-hero" style="--c:${x.color};--t:${x.text}">
    <div class="wrap shop-hero-grid">
      <div>
        <div class="crumbs"><a href="/">Home</a> / <a href="${PG.shop}">Framed art</a> / ${esc(name)}</div>
        <h1 class="display">${esc(x.h1)}</h1>
        <p>${esc(x.intro)}</p>
        <div class="hero-facts"><span>${money(size.price)} each</span><span>A4 · 21 × 29.7 cm</span><span>Comes framed</span></div>
      </div>
      <div class="gwall-art room-wall" aria-hidden="true">${hero.map((p, i) => `<div class="gw-frame" style="--r:${[-2, 1, 2.5][i]}deg"><img src="${p.img}" alt="" loading="lazy"></div>`).join("")}</div>
    </div>
  </section>
  <section class="section" style="padding-top:32px">
    <div class="wrap">
      <div class="toolbar">
        <nav class="chips" aria-label="${kind === "room" ? "Shop by room" : "Shop by theme"}">${kind === "theme" ? `<a class="chip" href="${PG.shop}">All</a>` : ""}${sibs.map(o => `<a class="chip${o.x === x ? " on" : ""}" href="${o.url}" style="--c:${o.x.color}"><i></i>${esc(o.x.name)}</a>`).join("")}</nav>
        <span class="count">${list.length} design${list.length === 1 ? "" : "s"}</span>
      </div>
      <div class="grid" id="grid">${list.map(staticCard).join("\n      ")}</div>
      ${!indexed ? `<p class="room-more">More ${esc(name.toLowerCase())} designs are on the way. <a href="${PG.shop}">See all framed art</a> or <a href="${PG.custom}">make your own custom frame</a>.</p>` : ""}
    </div>
  </section>
  <section class="section" style="background:var(--cream)">
    <div class="wrap">
      <div class="sec-head"><div><div class="eyebrow" style="color:var(--blue)">Styling tips</div><h2 class="display" style="margin-top:8px">${kind === "room" ? `How to style your ${esc(name.toLowerCase())}.` : `How to style ${esc(name.toLowerCase())}.`}</h2><p class="sec-sub">${esc(x.more)}</p></div></div>
      <div class="includes room-tips">${x.tips.map(([t, d]) => `<div class="promise"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join("")}</div>
    </div>
  </section>
  <section class="section">
    <div class="wrap faq-home" style="align-items:start">
      <div class="faq-left"><div class="eyebrow" style="color:var(--blue)">Good to know</div><h2 class="display">${esc(name)}, answered.</h2><p>Anything else? <a href="${PG.contact}" style="text-decoration:underline;font-weight:600">Message us</a> — we reply fast.</p></div>
      <div class="faq-list">${faqItems(x.faq)}</div>
    </div>
  </section>
  <section class="section" style="padding-top:0">
    <div class="wrap">
      <div class="sec-head"><h2 class="display">${kind === "room" ? "Shop another room." : "Pick another personality."}</h2></div>
      <div class="cats rooms">${sibs.filter(o => o.x !== x).map(o => { const pic = pics[o.x.id]; return `<a class="cat-card" href="${o.url}" style="--c:${o.x.color};--t:${o.x.text}"><div class="img">${pic ? `<img src="${pic.img}" alt="${esc(o.x.name)} wall art" loading="lazy">` : ""}</div><div class="lbl">${esc(o.x.name)}<span class="arrow-circle"></span></div></a>`; }).join("")}</div>
    </div>
  </section>
</main>
<script src="assets/js/data.js"></script>
<script src="assets/js/app.js"></script>
<script>
/* swap the crawlable cards for the full interactive ones (quick add, colour swatches) */
(function () {
  var k = document.body.dataset.list.split(":"), I = window.PP_ICONS || {}, list;
  if (k[0] === "room") list = PP_PRODUCTS.filter(function (p) { return (p.rooms || []).indexOf(k[1]) >= 0; });
  else { var col = (window.PP_COLLECTIONS || []).filter(function (c) { return c.id === k[1]; })[0];
    list = PP_PRODUCTS.filter(function (p) { return col ? p.tags.indexOf(col.tag) >= 0 : p.cat === k[1]; }); }
  if (window.PP_CARD && list.length) document.getElementById("grid").innerHTML = list.map(PP_CARD).join("");
  if (I.arrow) document.querySelectorAll(".arrow-circle").forEach(function (e) { e.innerHTML = I.arrow; });
})();
</script>
</body>
</html>
`;
  write(url, html);
}

/* ---------- sitemap.html (for visitors; sitemap.xml is for Google) ---------- */
{
  const li = (h, t, note = "") => `<li><a href="${h}">${esc(t)}</a>${note ? ` <small>${esc(note)}</small>` : ""}</li>`;
  const sec = (t, items) => `<section><h2 class="display">${esc(t)}</h2><ul>${items.join("")}</ul></section>`;
  const n = k => `${k} design${k === 1 ? "" : "s"}`;
  const body = [
    sec("Shop", [li("/", "Home"), li(PG.shop, "All framed art"), ...listings.filter(l => l.kind === "theme" && !l.closed).map(l => li(l.url, l.x.name, n(l.items.length))),
      li(PG.custom, "Custom photo frames"), li(PG.shop + "#new", "New in"), li(PG.shop + "#gift", "Gift picks"), li(PG.gifts, "Gift guide")]),
    sec("Shop by room", listings.filter(l => l.kind === "room").map(l => li(l.url, `${l.x.name} wall art`, n(l.items.length)))),
    ...PP_CATEGORIES.filter(c => inCat(c).length).map(c => sec(c.name, inCat(c).map(p => li(productUrl(p), p.name)))),
    sec("Help & orders", [li(PG.account, "My account"), li(PG.track, "Track your order"), li(PG.cart, "Your bag"), li(PG.about + "#faq", "FAQs"), li(PG.contact, "Contact us")]),
    sec("About & policies", [li(PG.about, "Our story"), li(PG.shipping, "Shipping & delivery"), li(PG.returns, "Returns, refunds & cancellation"), li(PG.privacy, "Privacy policy"), li(PG.terms, "Terms & conditions")])
  ].join("\n      ");
  write(PG.sitemap, headTags({ title: "Sitemap — All Pages | PosterPanti", desc: "Every page on PosterPanti in one place: framed art by theme and by room, every design, custom photo frames, gift guide, help and policies.", url: PG.sitemap }) +
`<body data-page="sitemap">
<main>
  <section class="phero shop-hero" style="--c:#D7F23A;--t:#0E0B0C">
    <div class="wrap"><div class="crumbs"><a href="/">Home</a> / Sitemap</div><h1 class="display">All pages</h1><p>Everything on PosterPanti in one place — ${PP_PRODUCTS.length} designs, ${PP_ROOMS.length} rooms, gifts, help and policies.</p></div>
  </section>
  <section class="section" style="padding-top:36px">
    <div class="wrap smap">
      ${body}
    </div>
  </section>
</main>
<script src="assets/js/data.js"></script>
<script src="assets/js/app.js"></script>
</body>
</html>
`);
}

/* ---------- canonical + social tags on the hand-written main pages ---------- */
const MAIN = { "index.html": "/", "shop.html": PG.shop, "custom-photo-frames.html": PG.custom, "gifts.html": PG.gifts, "about.html": PG.about, "contact.html": PG.contact,
  "shipping.html": PG.shipping, "returns.html": PG.returns, "privacy.html": PG.privacy, "terms.html": PG.terms };
for (const [f, u] of Object.entries(MAIN)) {
  const fp = path.join(ROOT, f); let h = fs.readFileSync(fp, "utf8");
  h = h.replace(/\n<!--seo-->[\s\S]*?<!--\/seo-->/, "");
  const t = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || "PosterPanti";
  const d = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  h = h.replace(/<meta property="og:[^>]*>\n/g, "");
  const tags = `\n<!--seo--><link rel="canonical" href="${abs(u)}">\n<meta property="og:type" content="website"><meta property="og:site_name" content="PosterPanti">\n<meta property="og:title" content="${t}"><meta property="og:description" content="${d}">\n<meta property="og:url" content="${abs(u)}"><meta property="og:image" content="${SITE}/assets/img/hero-art.webp">\n<meta name="twitter:card" content="summary_large_image"><!--/seo-->`;
  h = h.replace(/(<meta name="description"[^>]*>)/, `$1${tags}`);
  if (f === "index.html") {
    h = h.replace(/<script type="application\/ld\+json">\{"@context":"https:\/\/schema.org","@type":"(?:Organization|WebSite)"[^<]*<\/script>\n?/g, "");
    h = h.replace("</head>", ldTag({ "@context": "https://schema.org", "@type": "Organization", name: "PosterPanti", url: SITE + "/", logo: SITE + "/assets/img/logo.webp", sameAs: [`https://instagram.com/${C.instagram}`] }) +
      ldTag({ "@context": "https://schema.org", "@type": "WebSite", name: "PosterPanti", url: SITE + "/" }) + "</head>");
  }
  fs.writeFileSync(fp, h);
}

// page FAQs: <!--faq:KEY--><!--/faq--> in a page → visible FAQ section + FAQPage schema (text lives in PP_PAGE_FAQ, data.js)
const FAQ_HEAD = { shop: "Framed art, answered.", custom: "Custom frames, answered.", shipping: "Delivery, answered.", returns: "Returns, answered.", contact: "Before you message us.", track: "Tracking, answered." };
for (const f of fs.readdirSync(ROOT).filter(f => f.endsWith(".html"))) {
  const fp = path.join(ROOT, f), h = fs.readFileSync(fp, "utf8");
  const n = h.replace(/<!--faq:(\w+)-->[\s\S]*?<!--\/faq-->/g, (m, k) => {
    const qa = win.PP_PAGE_FAQ[k]; if (!qa) throw new Error(`${f}: no PP_PAGE_FAQ.${k}`);
    return `<!--faq:${k}-->
<section class="section" id="faq" style="background:var(--cream)">
  <div class="wrap faq-home" style="align-items:start">
    <div class="faq-left"><div class="eyebrow" style="color:var(--blue)">FAQs</div><h2 class="display">${esc(FAQ_HEAD[k] || "Good to know.")}</h2><p>Anything else? <a href="${PG.contact}" style="text-decoration:underline;font-weight:600">Message us</a> — we reply fast.</p></div>
    <div class="faq-list">${faqItems(qa)}</div>
  </div>
</section>
${ldTag(faqLd(qa))}<!--/faq-->`;
  });
  if (n !== h) fs.writeFileSync(fp, n);
}

// bake contact details into the static HTML (crawlers / payment-gateway reviewers see real values without JS)
const fmtC = (k, v) => (k === "freeShippingAbove" || k === "shippingFee") ? money(v) : String(v);
for (const f of [...Object.keys(MAIN), "track.html"]) {
  const fp = path.join(ROOT, f); let h = fs.readFileSync(fp, "utf8");
  h = h.replace(/(<span data-c="(\w+)">)[^<]*(<\/span>)/g, (m, a, k, z) => C[k] != null ? a + esc(fmtC(k, C[k])) + z : m);
  h = h.replace(/(<a [^>]*data-href="(\w+)"[^>]*href=")[^"]*(")/g, (m, a, k, z) => a + esc(k === "whatsapp" ? "https://wa.me/" + C.whatsapp : /email$/i.test(k) ? "mailto:" + C[k] : "https://instagram.com/" + C.instagram) + z);
  fs.writeFileSync(fp, h);
}
const warn = [];
if (/X/i.test(C.whatsapp)) warn.push("whatsapp"); if (/X/i.test(C.phone)) warn.push("phone"); if (/X/i.test(C.grievancePhone || "X")) warn.push("grievancePhone");
if (!C.grievanceName) warn.push("grievanceName"); if (!/\d{6}/.test(C.address)) warn.push("address (no pincode)");
if (warn.length) console.warn("⚠ PLACEHOLDER business details in data.js (payment gateways will reject the site): " + warn.join(", "));

/* ---------- sitemap.xml + robots.txt (indexable clean URLs only) ---------- */
const urls = [["/", "1.0"], [PG.shop, "0.9"], [PG.custom, "0.9"], [PG.gifts, "0.8"],
  ...indexedListings.map(l => [l.url, "0.9"]),
  ...PP_PRODUCTS.map(p => [productUrl(p), "0.8"]),
  ...[PG.about, PG.contact, PG.shipping, PG.returns, PG.privacy, PG.terms, PG.sitemap].map(u => [u, "0.3"])];
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, pr]) => `  <url><loc>${abs(u)}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`).join("\n")}
</urlset>
`);
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *
Allow: /
Disallow: /cart
Disallow: /confirm
Disallow: /product.html
Disallow: /tools/

Sitemap: ${SITE}/sitemap.xml
`);

/* ---------- seo/redirects.map — nginx `map $request_uri $pp_redirect` entries (301 old → new) ----------
   Exact lines win over regex lines in an nginx map, so per-page entries come first. */
{
  const R = [];
  const rx = s => s.replace(/[.?+*[\]()|^$\\{}]/g, "\\$&");
  const both = (from, to) => { R.push(`${from} ${SITE}${to};`); R.push(`~^${rx(from)}\\?(?<q>.*)$ ${SITE}${to}?$q;`); };   // absolute https target: no extra http hop
  const pages = { index: "/", shop: PG.shop, custom: PG.custom, gifts: PG.gifts, about: PG.about, contact: PG.contact, shipping: PG.shipping, returns: PG.returns,
    privacy: PG.privacy, terms: PG.terms, track: PG.track, account: PG.account, cart: PG.cart, confirm: PG.confirm, sitemap: PG.sitemap, "custom-photo-frames": PG.custom };
  for (const [f, u] of Object.entries(pages)) both(`/${f}.html`, u);
  both("/index", "/"); both("/custom", PG.custom);
  for (const p of PP_PRODUCTS) { both(`/art/${p.id}.html`, productUrl(p)); both(`/art/${p.id}`, productUrl(p)); both(`${productUrl(p)}.html`, productUrl(p)); }
  for (const r of PP_ROOMS) both(`/room/${r.slug}.html`, roomUrl(r));
  for (const x of [...PP_CATEGORIES.filter(c => c.id !== "custom"), ...PP_COLLECTIONS]) both(`/${x.slug}.html`, "/" + x.slug);
  R.push(`~^/(?!api/)(?<pp_path>[^?]+)/(?<pp_q>\\?.*)?$ ${SITE}/$pp_path$pp_q;`);   // trailing slash → no slash (never the API)
  fs.mkdirSync(path.join(ROOT, "seo"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "seo/redirects.map"), `# generated by tools/build.mjs — do not edit. Installed as /etc/nginx/snippets/posterpanti-redirects.map\n${R.join("\n")}\n`);
}

// cache-busting: every local CSS/JS link gets ?v=<content hash>, so browsers / Cloudflare never mix old JS with new pages
import("node:crypto").then(({ createHash }) => {
  const ver = {};
  const v = f => ver[f] ??= createHash("sha1").update(fs.readFileSync(path.join(ROOT, f))).digest("hex").slice(0, 8);
  const walk = d => fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).flatMap(e =>
    e.isDirectory() ? (["assets", "tools", "seo", ".git", "node_modules"].includes(e.name) ? [] : walk(path.join(d, e.name))) : e.name.endsWith(".html") ? [path.join(d, e.name)] : []);
  for (const f of walk(".")) {
    const fp = path.join(ROOT, f), h = fs.readFileSync(fp, "utf8");
    const n = h.replace(/((?:\.\.\/|\/)?)(assets\/(?:js|css)\/[\w.-]+\.(?:js|css))(?:\?v=[0-9a-f]*)?"/g, (m, up, a) => fs.existsSync(path.join(ROOT, a)) ? `${up}${a}?v=${v(a)}"` : m);
    if (n !== h) fs.writeFileSync(fp, n);
  }
});
console.log(`Built ${PP_PRODUCTS.length} product pages, ${listings.length} listing pages, sitemap (${urls.length} URLs), robots.txt, seo/redirects.map`);
for (const L of listings) console.log(`  ${L.url} — ${L.items.length} designs ${L.items.length >= INDEX_MIN ? "· indexed" : `· noindex until ${INDEX_MIN} (add ${INDEX_MIN - L.items.length} more)`}`);
