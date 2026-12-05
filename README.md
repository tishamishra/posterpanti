# PosterPanti — website

Static site (HTML + CSS + JS). No build step, nothing to install.

## Pages (clean URLs — `.html` kabhi URL mein nahi aata)
nginx `/<path>` ke liye `<path>.html` serve karta hai. Purane `.html` / `art/` URLs 301 se naye pe jaate hain.
- `/` (`index.html`) — home
- `/shop` (`shop.html`) — saare posters. `#new`, `#gift`, `#search-…` sirf browse filters hain (Google ke liye nahi)
- Category pages: `/quote-wall-art`, `/funny-wall-art`, `/abstract-wall-art` — collection: `/desi-wall-art` (build se bante hain)
- Product: `/<category-slug>/<product-id>`, jaise `/quote-wall-art/thoda-adjust-kar-lo` (build se banta hai)
- Room: `/room/<slug>`, jaise `/room/living-room-wall-art` (build se banta hai)
- `/custom-photo-frames` (`custom-photo-frames.html`) — custom photo frame builder; custom products `/custom-photo-frames/<id>`
- `/cart`, `/gifts`, `/about`, `/contact`, `/track`, `/account`, `/sitemap`
- `/shipping`, `/returns`, `/privacy`, `/terms` — policy pages (payment gateway ke liye)
- Saare SEO rules: `/root/posterpanty-assets/docs/SEO-TECHNICAL.md`

## Edit karna ho to
Sab kuch `assets/js/data.js` mein hai:
- `PP_CONFIG` — WhatsApp number, phone, legal name, poora address, email (abhi placeholders hain)
- `PP_SIZES` / `PP_FINISHES` — abhi sirf A4 + black frame; naya size/frame aane par `available: true`
- prices (`PP_SIZES`, `PP_LAYOUTS`), products (`PP_PRODUCTS`), FAQ, email, Instagram handle
- naya poster: image `assets/img/` mein daalo (4:5 ratio), `PP_PRODUCTS` mein ek line add karo

## Naya product add karna (SEO pages)
1. Image `assets/img/` mein daalo, `PP_PRODUCTS` (data.js) mein entry add karo
2. Ye command chalao — har product ka page `<category-slug>/<id>.html`, category/room pages, `sitemap.xml`, `robots.txt` aur `seo/redirects.map` ban jaayega:
```
node tools/build.mjs
```
`PP_CONFIG.siteUrl` mein apna live domain hona chahiye (abhi https://posterpanti.com).

**Product ki category kabhi mat badlo** (URL badal jaata hai). Badalni hi pade to build chalao — purane URL ka 301 `seo/redirects.map` mein khud aa jaata hai, bas map nginx mein copy karo (neeche Deploy).

## Shop by room (SEO landing pages)
- Har poster ko `rooms: ["living","bedroom"]` do (data.js). Room ids: living, bedroom, kitchen, bathroom, study.
- Room ka text/FAQ `PP_ROOMS` (data.js) mein hai. `node tools/build.mjs` → `room/<slug>.html` banta hai (URL `/room/<slug>`).
- Category / collection / room page Google mein tabhi jaata hai jab 4+ designs hon (`PP_INDEX_MIN`); kam ho to `noindex`; build log batata hai kitne aur chahiye.
- Aage ka kaam: `ROADMAP.md` (deploy nahi hota).

## FAQs
- Product FAQ har product ke liye apne aap banta hai (naam, colours, rooms, gift) — `PP_PRODUCT_FAQ` in data.js.
- Page FAQs (shop, custom, shipping, returns, contact, track): `PP_PAGE_FAQ` in data.js. Page mein `<!--faq:KEY--><!--/faq-->` jahan FAQ dikhana hai.
- Category/room FAQ: `faq` in `PP_CATEGORIES` / `PP_ROOMS`.
- `node tools/build.mjs` sab FAQs HTML + FAQPage schema mein bake karta hai. Policy badle to FAQ answers bhi badlo.

## Colour variations (ek art, kai colours — ek hi page)
Product ke andar `variants` add karo (pehla wala default):
```
variants: [
  { id: "yellow", label: "Sunshine Yellow", swatch: "#FDE351", img: "assets/img/p-xyz.webp" },
  { id: "pink",   label: "Bubblegum Pink",  swatch: "#FF9EC7", img: "assets/img/p-xyz-pink.webp" }
]
```
Phir `node tools/build.mjs` chalao. Saare colours usi page par dikhenge — `/funny-wall-art/xyz#pink` seedha pink kholta hai.
Alag page nahi banta, Google ko ek hi page (ProductGroup) dikhta hai.

## Run locally
Clean URLs ke liye `try_files` chahiye, `python -m http.server` se `/shop` nahi khulega (`/shop.html` khulega).
Best: nginx ka ek test server (`root` = repo copy, `location / { try_files $uri $uri.html $uri/ =404; }`).

## Deploy
```
node tools/build.mjs
rsync -a --delete --exclude .git --exclude tools --exclude README.md --exclude ROADMAP.md --exclude seo ./ /var/www/posterpanti/
chown -R www-data:www-data /var/www/posterpanti
cp seo/redirects.map /etc/nginx/snippets/posterpanti-redirects.map && nginx -t && systemctl reload nginx
```
nginx mein: `/etc/nginx/conf.d/posterpanti-redirects.conf` (map `$request_uri` → `$pp_redirect`, ye snippet include karta hai),
aur dono server blocks mein `error_page 404 /404.html;` + `if ($pp_redirect) { return 301 $pp_redirect; }`.
URL badle to Google Search Console mein `https://posterpanti.com/sitemap.xml` dobara submit karo.
