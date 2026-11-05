# PosterPanti — website

Static site (HTML + CSS + JS). No build step, nothing to install.

## Pages
- `index.html` — home (design ke hisaab se)
- `shop.html` — all posters + filters (`shop.html#funny`, `#statement`, `#framed`, `#custom`, `#desi`, `#gifts`)
- `product.html#<product-id>` — product page (size, frame, size guide)
- `custom.html` — custom photo frame builder (upload photos, layout, words, theme)
- `cart.html` — bag + checkout (WhatsApp order flow)
- `gifts.html` — gift guide (occasion, person, picks)
- `about.html` — our story + FAQ
- `contact.html` — contact + business details
- `shipping.html`, `returns.html`, `privacy.html`, `terms.html` — policy pages (payment gateway ke liye)

## Edit karna ho to
Sab kuch `assets/js/data.js` mein hai:
- `PP_CONFIG` — WhatsApp number, phone, legal name, poora address, email (abhi placeholders hain)
- `PP_SIZES` / `PP_FINISHES` — abhi sirf A4 + black frame; naya size/frame aane par `available: true`
- prices (`PP_SIZES`, `PP_LAYOUTS`), products (`PP_PRODUCTS`), FAQ, email, Instagram handle
- naya poster: image `assets/img/` mein daalo (4:5 ratio), `PP_PRODUCTS` mein ek line add karo

## Naya product add karna (SEO pages)
1. Image `assets/img/` mein daalo, `PP_PRODUCTS` (data.js) mein entry add karo
2. Ye command chalao — har product ka apna page `art/<id>.html`, `sitemap.xml` aur `robots.txt` ban jaayega:
```
node tools/build.mjs
```
`PP_CONFIG.siteUrl` mein apna live domain hona chahiye (abhi https://posterpanti.com).

## Colour variations (ek art, kai colours — ek hi page)
Product ke andar `variants` add karo (pehla wala default):
```
variants: [
  { id: "yellow", label: "Sunshine Yellow", swatch: "#FDE351", img: "assets/img/p-xyz.webp" },
  { id: "pink",   label: "Bubblegum Pink",  swatch: "#FF9EC7", img: "assets/img/p-xyz-pink.webp" }
]
```
Phir `node tools/build.mjs` chalao. Saare colours usi page par dikhenge — `art/xyz.html#pink` seedha pink kholta hai.
Alag page nahi banta, Google ko ek hi page (ProductGroup) dikhta hai.

## Run locally
```
cd posterpanti
python -m http.server 8080
```
then open http://localhost:8080

## Deploy (Coolify / Dokploy)
Static site ki tarah deploy karo. nginx mein 404 page ke liye ye line honi chahiye:
```
error_page 404 /404.html;
```
Live hone ke baad Google Search Console mein `https://posterpanti.com/sitemap.xml` submit karo.

## Abhi baaki hai (backend)
- Online payment (Razorpay) — abhi checkout WhatsApp pe order bhejta hai
- Custom frame ke photos server pe upload — abhi photos sirf customer ke browser mein rehte hain
- Cart browser ke localStorage mein save hota hai
