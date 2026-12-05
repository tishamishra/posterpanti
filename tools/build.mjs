/* =========================================================
   PosterPanti — build static product pages + sitemap
   Run after you add/edit products in assets/js/data.js:

       node tools/build.mjs

   Creates:  art/<product-id>.html   (one SEO page per product)
             sitemap.xml, robots.txt
             canonical + social tags on the main pages
   ========================================================= */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const win = {};
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/js/data.js"), "utf8"), { window: win });
const { PP_CONFIG: C, PP_PRODUCTS, PP_CATEGORIES, PP_SIZES, PP_FINISHES, PP_LAYOUTS } = win;
const PP_ROOMS = win.PP_ROOMS || [], ROOM_MIN = win.PP_ROOM_MIN || 8;
const roomUrl = r => `room/${r.slug}.html`;
const SITE = C.siteUrl.replace(/\/$/, "");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = n => "₹" + Number(n).toLocaleString("en-IN");
const size = PP_SIZES.find(s => s.available !== false) || PP_SIZES[0];
const fins = PP_FINISHES.filter(f => f.available !== false);
const priceOf = p => p.custom ? p.price[size.id] ?? p.price.a4 : size.price;
const today = new Date().toISOString().slice(0, 10);
const template = fs.readFileSync(path.join(ROOT, "tools/product-template.html"), "utf8");

fs.mkdirSync(path.join(ROOT, "art"), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, "art"))) if (f.endsWith(".html")) fs.unlinkSync(path.join(ROOT, "art", f));

for (const p of PP_PRODUCTS) {
  const cat = PP_CATEGORIES.find(c => c.id === p.cat);
  const url = `${SITE}/art/${p.id}.html`, img = `${SITE}/${p.img}`, price = priceOf(p);
  const title = `${p.name} — A4 Framed Wall Art | PosterPanti`;
  const desc = `${p.desc} A4 framed art, ready to hang. ${money(price)}, shipped across India.`.slice(0, 300);
  const V = p.variants || null;
  const offer = (u) => ({ "@type": "Offer", url: u, priceCurrency: "INR", price: String(price), availability: "https://schema.org/InStock", itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: C.legalName || "PosterPanti" } });
  const main = V ? {
    "@context": "https://schema.org", "@type": "ProductGroup", name: p.name, productGroupID: p.id, description: p.desc, url,
    brand: { "@type": "Brand", name: "PosterPanti" }, category: cat.name, variesBy: ["https://schema.org/color"],
    hasVariant: V.map(v => ({ "@type": "Product", name: `${p.name} — ${v.label}`, sku: `${p.id}-${v.id}`, color: v.label, image: `${SITE}/${v.img}`,
      size: `${size.label} (${size.dims})`, offers: offer(`${url}#${v.id}`) }))
  } : null;
  const ld = [main || {
    "@context": "https://schema.org", "@type": "Product", name: p.name, sku: p.id, description: p.desc,
    countryOfOrigin: "IN", image: [img, ...(p.gallery || []).map(g => `${SITE}/${g}`)], category: cat.name, brand: { "@type": "Brand", name: "PosterPanti" },
    size: `${size.label} (${size.dims})`, material: "Framed print",
    offers: offer(url)
  }, {
    "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: cat.name, item: `${SITE}/shop.html#${cat.id}` },
      { "@type": "ListItem", position: 3, name: p.name, item: url }]
  }];
  const crumbs = `<a href="index.html">Home</a> / <a href="shop.html#${cat.id}">${esc(cat.name)}</a> / ${esc(p.name)}`;
  // crawlable product content — product.js upgrades it to the interactive version
  const pdp = `
      <div class="gallery"><div class="thumbs"></div><div class="main-img"><img src="${p.img}" alt="${esc(p.name)} — A4 framed art" width="900" height="1125"></div></div>
      <div class="pinfo">
        <a class="cat-link" href="shop.html#${cat.id}" style="--c:${cat.color};--t:${cat.text}">${esc(cat.name)}</a>
        <h1>${esc(p.name)}</h1>
        <div class="price"><span>${money(price)}</span><small>A4 · framed · incl. all taxes</small></div>
        <p class="desc">${esc(p.desc)}</p>
        ${V ? `<p><b>Available in ${V.length} colours:</b> ${V.map(v => esc(v.label)).join(", ")}</p>` : ""}
        <div class="fixed-opts"><div><small>Size</small><b>${size.label} · ${esc(size.dims)}</b></div><div><small>Frame</small><b>${p.custom ? "Your photos &amp; words" : esc(fins.map(f => f.label).join(" / "))}</b></div></div>
        ${p.custom ? `<a class="btn btn-blue btn-block" href="custom.html#${p.custom}">Personalise this frame</a>` : `<a class="btn btn-blue btn-block" href="cart.html">Add to bag</a>`}
        <details class="acc" open><summary>Details</summary><ul><li>A4 artwork (21 × 29.7 cm), delivered in a frame</li><li>Hang it on a wall or stand it on a shelf or desk</li>${(p.rooms || []).length ? `<li>Perfect for: ${p.rooms.map(id => PP_ROOMS.find(r => r.id === id)).filter(Boolean).map(r => `<a href="${roomUrl(r)}">${esc(r.name.toLowerCase())}</a>`).join(", ")}</li>` : ""}<li>Designed in India by PosterPanti</li><li>Country of origin: India</li><li>Sold by ${esc(C.legalName || "PosterPanti")}, ${esc(C.address)}</li></ul></details>
      </div>`;
  const head = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<base href="../">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="product">
<meta property="og:site_name" content="PosterPanti">
<meta property="og:title" content="${esc(p.name)} — A4 Framed Art">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta property="product:price:amount" content="${price}">
<meta property="product:price:currency" content="INR">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0046E8">
<link rel="icon" href="assets/img/favicon.png">
<link rel="stylesheet" href="assets/css/fonts.css">
<link rel="stylesheet" href="assets/css/style.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body data-page="shop" data-product="${p.id}">
`;
  const body = template.replace("{{PDP}}", pdp).replace("{{CRUMBS}}", crumbs);
  fs.writeFileSync(path.join(ROOT, "art", p.id + ".html"),
    head + body + `<script src="assets/js/data.js"></script>\n<script src="assets/js/app.js"></script>\n<script src="assets/js/product.js"></script>\n<script src="assets/js/reviews.js"></script>\n</body>\n</html>\n`);
}


// ---------- Shop by room: one SEO landing page per room (room/<slug>.html) ----------
fs.mkdirSync(path.join(ROOT, "room"), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, "room"))) if (f.endsWith(".html")) fs.unlinkSync(path.join(ROOT, "room", f));
const roomIndexed = [];
const roomPic = {}; { const used = new Set(); for (const x of PP_ROOMS) { const inRoom = PP_PRODUCTS.filter(p => (p.rooms || []).includes(x.id)); const pic = inRoom.find(p => !used.has(p.id)) || inRoom[0]; if (pic) { used.add(pic.id); roomPic[x.id] = pic; } } }
const staticCard = p => `<article class="pcard"><div class="phw"><a href="art/${p.id}.html" class="ph"><img src="${p.img}" alt="${esc(p.name)} — A4 framed art" loading="lazy"></a></div>
      <a href="art/${p.id}.html"><h3>${esc(p.name)}</h3></a><div class="meta"><span class="from">A4 framed</span><b>${money(priceOf(p))}</b></div></article>`;
for (const r of PP_ROOMS) {
  const list = PP_PRODUCTS.filter(p => (p.rooms || []).includes(r.id));
  const indexed = list.length >= ROOM_MIN; if (indexed) roomIndexed.push(r);
  const url = `${SITE}/${roomUrl(r)}`, hero = list.slice(0, 3);
  const others = PP_ROOMS.filter(x => x.id !== r.id);
  const ld = [{
    "@context": "https://schema.org", "@type": "CollectionPage", name: r.h1, description: r.desc, url,
    mainEntity: { "@type": "ItemList", numberOfItems: list.length, itemListElement: list.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/art/${p.id}.html`, name: p.name })) }
  }, {
    "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: "Framed art", item: `${SITE}/shop.html` },
      { "@type": "ListItem", position: 3, name: r.name, item: url }]
  }, {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: r.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))
  }];
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<base href="../">
<title>${esc(r.title)}</title>
<meta name="description" content="${esc(r.desc)}">
${indexed ? "" : `<meta name="robots" content="noindex, follow"><!-- fewer than ${ROOM_MIN} designs: hidden from Google until the room fills up -->\n`}<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="PosterPanti">
<meta property="og:title" content="${esc(r.h1)} — PosterPanti"><meta property="og:description" content="${esc(r.desc)}">
<meta property="og:url" content="${url}">${hero[0] ? `<meta property="og:image" content="${SITE}/${hero[0].img}">` : ""}
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0046E8">
<link rel="icon" href="assets/img/favicon.png">
<link rel="stylesheet" href="assets/css/fonts.css">
<link rel="stylesheet" href="assets/css/style.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body data-page="shop" data-room="${r.id}">
<main>
  <section class="phero shop-hero" style="--c:${r.color};--t:${r.text}">
    <div class="wrap shop-hero-grid">
      <div>
        <div class="crumbs"><a href="index.html">Home</a> / <a href="shop.html">Framed art</a> / ${esc(r.name)}</div>
        <h1 class="display">${esc(r.h1)}</h1>
        <p>${esc(r.intro)}</p>
        <div class="hero-facts"><span>${money(size.price)} each</span><span>A4 · 21 × 29.7 cm</span><span>Comes framed</span></div>
      </div>
      <div class="gwall-art room-wall" aria-hidden="true">${hero.map((p, i) => `<div class="gw-frame" style="--r:${[-2, 1, 2.5][i]}deg"><img src="${p.img}" alt="" loading="lazy"></div>`).join("")}</div>
    </div>
  </section>
  <section class="section" style="padding-top:32px">
    <div class="wrap">
      <div class="toolbar">
        <nav class="chips" aria-label="Shop by room">${PP_ROOMS.map(x => `<a class="chip${x.id === r.id ? " on" : ""}" href="${roomUrl(x)}" style="--c:${x.color}"><i></i>${esc(x.name)}</a>`).join("")}</nav>
        <span class="count">${list.length} design${list.length === 1 ? "" : "s"}</span>
      </div>
      <div class="grid" id="grid">${list.map(staticCard).join("\n      ")}</div>
      ${list.length < ROOM_MIN ? `<p class="room-more">More ${esc(r.name.toLowerCase())} designs are on the way. <a href="shop.html">See all framed art</a> or <a href="custom.html">make your own custom frame</a>.</p>` : ""}
    </div>
  </section>
  <section class="section" style="background:var(--cream)">
    <div class="wrap">
      <div class="sec-head"><div><div class="eyebrow" style="color:var(--blue)">Styling tips</div><h2 class="display" style="margin-top:8px">How to style your ${esc(r.name.toLowerCase())}.</h2><p class="sec-sub">${esc(r.more)}</p></div></div>
      <div class="includes room-tips">${r.tips.map(([t, d]) => `<div class="promise"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join("")}</div>
    </div>
  </section>
  <section class="section">
    <div class="wrap faq-home" style="align-items:start">
      <div class="faq-left"><div class="eyebrow" style="color:var(--blue)">Good to know</div><h2 class="display">${esc(r.name)} art, answered.</h2><p>Anything else? <a href="contact.html" style="text-decoration:underline;font-weight:600">Message us</a> — we reply fast.</p></div>
      <div class="faq-list">${r.faq.map(([q, a], i) => `<details class="acc"${i ? "" : " open"}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
    </div>
  </section>
  <section class="section" style="padding-top:0">
    <div class="wrap">
      <div class="sec-head"><h2 class="display">Shop another room.</h2></div>
      <div class="cats rooms">${others.map(x => { const pic = roomPic[x.id]; return `<a class="cat-card" href="${roomUrl(x)}" style="--c:${x.color};--t:${x.text}"><div class="img">${pic ? `<img src="${pic.img}" alt="${esc(x.name)} wall art" loading="lazy">` : ""}</div><div class="lbl">${esc(x.name)}<span class="arrow-circle"></span></div></a>`; }).join("")}</div>
    </div>
  </section>
</main>
<script src="assets/js/data.js"></script>
<script src="assets/js/app.js"></script>
<script>
/* swap the crawlable cards for the full interactive ones (quick add, colour swatches) */
(function () {
  var r = document.body.dataset.room, I = window.PP_ICONS || {};
  var list = PP_PRODUCTS.filter(function (p) { return (p.rooms || []).indexOf(r) >= 0; });
  if (window.PP_CARD && list.length) document.getElementById("grid").innerHTML = list.map(PP_CARD).join("");
  if (I.arrow) document.querySelectorAll(".arrow-circle").forEach(function (e) { e.innerHTML = I.arrow; });
})();
</script>
</body>
</html>
`;
  fs.writeFileSync(path.join(ROOT, "room", r.slug + ".html"), html);
}

// ---------- sitemap.html: every page on one list, for visitors (sitemap.xml is the one for Google) ----------
{
  const li = (h, t, note = "") => `<li><a href="${h}">${esc(t)}</a>${note ? ` <small>${esc(note)}</small>` : ""}</li>`;
  const sec = (t, items) => `<section><h2 class="display">${esc(t)}</h2><ul>${items.join("")}</ul></section>`;
  const byCat = PP_CATEGORIES.map(c => sec(c.name, PP_PRODUCTS.filter(p => p.cat === c.id).map(p => li(`art/${p.id}.html`, p.name))));
  const body = [
    sec("Shop", [li("index.html", "Home"), li("shop.html", "All framed art"), ...PP_CATEGORIES.map(c => li(c.id === "custom" ? "custom.html" : `shop.html#${c.id}`, c.name)),
      li("shop.html#desi", "Desi edit"), li("shop.html#new", "New in"), li("shop.html#gift", "Gift picks"), li("gifts.html", "Gift guide")]),
    sec("Shop by room", PP_ROOMS.map(r => { const n = PP_PRODUCTS.filter(p => (p.rooms || []).includes(r.id)).length; return li(roomUrl(r), `${r.name} wall art`, `${n} design${n === 1 ? "" : "s"}`); })),
    ...byCat,
    sec("Help & orders", [li("account.html", "My account"), li("track.html", "Track your order"), li("cart.html", "Your bag"), li("about.html#faq", "FAQs"), li("contact.html", "Contact us")]),
    sec("About & policies", [li("about.html", "Our story"), li("shipping.html", "Shipping & delivery"), li("returns.html", "Returns, refunds & cancellation"), li("privacy.html", "Privacy policy"), li("terms.html", "Terms & conditions")])
  ].join("\n      ");
  fs.writeFileSync(path.join(ROOT, "sitemap.html"), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sitemap — All Pages | PosterPanti</title>
<meta name="description" content="Every page on PosterPanti in one place: framed art by theme and by room, every design, custom photo frames, gift guide, help and policies.">
<link rel="canonical" href="${SITE}/sitemap.html">
<meta name="theme-color" content="#0046E8">
<link rel="icon" href="assets/img/favicon.png">
<link rel="stylesheet" href="assets/css/fonts.css">
<link rel="stylesheet" href="assets/css/style.css">
</head>
<body data-page="sitemap">
<main>
  <section class="phero shop-hero" style="--c:#D7F23A;--t:#0E0B0C">
    <div class="wrap"><div class="crumbs"><a href="index.html">Home</a> / Sitemap</div><h1 class="display">All pages</h1><p>Everything on PosterPanti in one place — ${PP_PRODUCTS.length} designs, ${PP_ROOMS.length} rooms, gifts, help and policies.</p></div>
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

// canonical + social tags on main pages
const MAIN = ["index.html", "shop.html", "custom.html", "gifts.html", "about.html", "contact.html", "shipping.html", "returns.html", "privacy.html", "terms.html"];
for (const f of MAIN) {
  const fp = path.join(ROOT, f); let h = fs.readFileSync(fp, "utf8");
  h = h.replace(/\n<!--seo-->[\s\S]*?<!--\/seo-->/, "");
  const u = f === "index.html" ? SITE + "/" : `${SITE}/${f}`;
  const t = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || "PosterPanti";
  const d = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  h = h.replace(/<meta property="og:[^>]*>\n/g, "");
  const tags = `\n<!--seo--><link rel="canonical" href="${u}">\n<meta property="og:type" content="website"><meta property="og:site_name" content="PosterPanti">\n<meta property="og:title" content="${t}"><meta property="og:description" content="${d}">\n<meta property="og:url" content="${u}"><meta property="og:image" content="${SITE}/assets/img/hero-art.webp">\n<meta name="twitter:card" content="summary_large_image"><!--/seo-->`;
  h = h.replace(/(<meta name="description"[^>]*>)/, `$1${tags}`);
  if (f === "index.html" && !h.includes('"@type":"Organization"')) {
    h = h.replace("</head>", `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "PosterPanti", url: SITE + "/", logo: SITE + "/assets/img/logo.webp", sameAs: [`https://instagram.com/${C.instagram}`] })}</script>\n</head>`);
  }
  fs.writeFileSync(fp, h);
}

// bake contact details into the static HTML (crawlers / payment-gateway reviewers see real values without JS)
const fmtC = (k, v) => (k === "freeShippingAbove" || k === "shippingFee") ? money(v) : String(v);
for (const f of [...MAIN, "track.html"]) {
  const fp = path.join(ROOT, f); let h = fs.readFileSync(fp, "utf8");
  h = h.replace(/(<span data-c="(\w+)">)[^<]*(<\/span>)/g, (m, a, k, z) => C[k] != null ? a + esc(fmtC(k, C[k])) + z : m);
  h = h.replace(/(<a [^>]*data-href="(\w+)"[^>]*href=")[^"]*(")/g, (m, a, k, z) => a + esc(k === "whatsapp" ? "https://wa.me/" + C.whatsapp : /email$/i.test(k) ? "mailto:" + C[k] : "https://instagram.com/" + C.instagram) + z);
  fs.writeFileSync(fp, h);
}
const warn = [];
if (/X/i.test(C.whatsapp)) warn.push("whatsapp"); if (/X/i.test(C.phone)) warn.push("phone"); if (/X/i.test(C.grievancePhone || "X")) warn.push("grievancePhone");
if (!C.grievanceName) warn.push("grievanceName"); if (!/\d{6}/.test(C.address)) warn.push("address (no pincode)");
if (warn.length) console.warn("⚠ PLACEHOLDER business details in data.js (payment gateways will reject the site): " + warn.join(", "));

// sitemap + robots
const urls = [[SITE + "/", "1.0"], ...MAIN.slice(1).map(f => [`${SITE}/${f}`, ["shop.html", "custom.html", "gifts.html"].includes(f) ? "0.9" : "0.4"]),
  ...roomIndexed.map(r => [`${SITE}/${roomUrl(r)}`, "0.9"]),
  [`${SITE}/sitemap.html`, "0.3"],
  ...PP_PRODUCTS.map(p => [`${SITE}/art/${p.id}.html`, "0.8"])];
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, pr]) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`).join("\n")}
</urlset>
`);
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *
Allow: /
Disallow: /cart.html
Disallow: /product.html
Disallow: /tools/

Sitemap: ${SITE}/sitemap.xml
`);
// cache-busting: every local CSS/JS link gets ?v=<content hash>, so browsers / Cloudflare never mix old JS with new pages
import("node:crypto").then(({ createHash }) => {
  const ver = {};
  const v = f => ver[f] ??= createHash("sha1").update(fs.readFileSync(path.join(ROOT, f))).digest("hex").slice(0, 8);
  const pages = [...fs.readdirSync(ROOT).filter(f => f.endsWith(".html")), ...fs.readdirSync(path.join(ROOT, "art")).filter(f => f.endsWith(".html")).map(f => "art/" + f),
    ...fs.readdirSync(path.join(ROOT, "room")).filter(f => f.endsWith(".html")).map(f => "room/" + f)];
  for (const f of pages) {
    const fp = path.join(ROOT, f), h = fs.readFileSync(fp, "utf8");
    const n = h.replace(/((?:\.\.\/)?)(assets\/(?:js|css)\/[\w.-]+\.(?:js|css))(?:\?v=[0-9a-f]*)?"/g, (m, up, a) => fs.existsSync(path.join(ROOT, a)) ? `${up}${a}?v=${v(a)}"` : m);
    if (n !== h) fs.writeFileSync(fp, n);
  }
});
console.log(`Built ${PP_PRODUCTS.length} product pages, ${PP_ROOMS.length} room pages, sitemap (${urls.length} URLs), robots.txt`);
for (const r of PP_ROOMS) { const n = PP_PRODUCTS.filter(p => (p.rooms || []).includes(r.id)).length;
  console.log(`  room/${r.slug}.html — ${n} designs ${n >= ROOM_MIN ? "· indexed" : `· noindex until ${ROOM_MIN} (add ${ROOM_MIN - n} more)`}`); }
