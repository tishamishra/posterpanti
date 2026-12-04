/* PosterPanti — customer reviews (product pages) + testimonials strip (home). Talks to PP_CONFIG.reviewApi. */
(function () {
  const C = PP_CONFIG, esc = PP_esc, API = C.reviewApi;
  if (!API) return;
  const $ = (s, r) => (r || document).querySelector(s);
  const stars = n => `<span class="stars" role="img" aria-label="${n} out of 5 stars">${"★".repeat(Math.round(n))}<i>${"★".repeat(5 - Math.round(n))}</i></span>`;
  const when = t => { const d = new Date(t); return isNaN(d) ? "" : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); };
  const ERR = {
    order_mismatch: "We couldn't match that order ID and mobile number. Check them, or leave both blank to post without the badge.",
    order_no_product: "That order doesn't include this product. Leave the order fields blank to post without the badge.",
    already_reviewed: "You've already reviewed this product from that order. Thank you!",
    no_links: "Please leave out web links.", bad_photo: "One of the photos couldn't be used. Try a JPG or PNG under a few MB.",
    rate_limited: "Too many reviews from this device for now. Please try again later.", invalid: "Please fill in your name, a star rating and at least 10 characters of review."
  };

  function lightbox(src) {
    const o = document.createElement("div"); o.className = "lightbox"; o.innerHTML = `<img src="${esc(src)}" alt="Customer photo">`;
    const close = () => { o.remove(); document.removeEventListener("keydown", key); }, key = e => e.key === "Escape" && close();
    o.onclick = close; document.addEventListener("keydown", key); document.body.appendChild(o);
  }
  function wirePhotos(root) { root.querySelectorAll("[data-ph]").forEach(b => b.onclick = () => lightbox(b.dataset.ph)); }

  const card = (r, withProduct) => {
    const p = withProduct && PP_byId(r.product);
    return `<article class="rev">
      <div class="rev-top">${stars(r.rating)}${r.verified ? '<span class="vb">✔ Verified buyer</span>' : ""}</div>
      <p class="rev-text">${esc(r.text)}</p>
      ${r.photos.length ? `<div class="rev-photos">${r.photos.map(u => `<button type="button" data-ph="${esc(u)}" aria-label="View photo"><img src="${esc(u)}" alt="Photo shared by ${esc(r.name)}" loading="lazy"></button>`).join("")}</div>` : ""}
      <div class="rev-by"><b>${esc(r.name)}</b>${r.city ? `<span>${esc(r.city)}</span>` : ""}<span>${esc(when(r.time))}</span></div>
      ${p ? `<a class="rev-prod" href="${PP_URL(p.id)}">${esc(p.name)}</a>` : ""}
    </article>`;
  };

  /* ---------- product page ---------- */
  async function productReviews(el) {
    const pid = document.body.dataset.product, prod = PP_byId(pid); if (!prod) return;
    let data = { count: 0, average: 0, reviews: [] };
    try { const r = await fetch(API + "?product=" + encodeURIComponent(pid)); const j = await r.json(); if (j.ok) data = j; } catch (_) {}
    const paint = () => {
      el.innerHTML = `<div class="rev-head">
        <div><span class="eyebrow">Reviews</span><h2 class="display">What people say.</h2></div>
        <div class="rev-sum">${data.count ? `<b>${data.average.toFixed(1)}</b>${stars(data.average)}<small>${data.count} review${data.count > 1 ? "s" : ""}</small>` : "<small>No reviews yet</small>"}
        <button class="btn btn-outline btn-sm" id="revOpen" type="button">Write a review</button></div></div>
        <div id="revForm"></div>
        <div class="rev-list">${data.reviews.length ? data.reviews.map(r => card(r)).join("") : `<p class="rev-empty">Be the first to review <b>${esc(prod.name)}</b> — we'd love to see it on your wall.</p>`}</div>`;
      $("#revOpen").onclick = openForm; wirePhotos(el);
    };
    paint();

    if (data.count) { // let Google see the rating
      const s = [...document.querySelectorAll('script[type="application/ld+json"]')].find(x => /"@type":"Product"/.test(x.textContent));
      try { const ld = JSON.parse(s.textContent), t = Array.isArray(ld) ? ld.find(x => x["@type"] === "Product" || x["@type"] === "ProductGroup") : ld;
        t.aggregateRating = { "@type": "AggregateRating", ratingValue: String(data.average), reviewCount: String(data.count) };
        t.review = data.reviews.slice(0, 5).map(r => ({ "@type": "Review", reviewRating: { "@type": "Rating", ratingValue: String(r.rating) }, author: { "@type": "Person", name: r.name }, reviewBody: r.text, datePublished: r.time.slice(0, 10) }));
        s.textContent = JSON.stringify(ld); } catch (_) {}
    }

    function openForm() {
      const f = $("#revForm"); if (f.innerHTML) { f.innerHTML = ""; return; }
      let rating = 0, photos = [];
      f.innerHTML = `<form class="panelbox rev-form" novalidate>
        <h3>Your review of ${esc(prod.name)}</h3>
        <div class="field"><label id="rl">Your rating</label><div class="starpick" role="radiogroup" aria-labelledby="rl">${[1, 2, 3, 4, 5].map(n => `<button type="button" role="radio" aria-checked="false" aria-label="${n} star${n > 1 ? "s" : ""}" data-n="${n}">★</button>`).join("")}</div></div>
        <div class="form-grid">
          <div class="field"><label for="rn">Your name</label><input class="input" id="rn" maxlength="40" autocomplete="given-name"></div>
          <div class="field"><label for="rc">City (optional)</label><input class="input" id="rc" maxlength="40" autocomplete="address-level2"></div>
          <div class="field full"><label for="rt">How did you like it?</label><textarea class="input" id="rt" rows="4" maxlength="800" placeholder="The print quality, the frame, where you hung it…"></textarea></div>
          <div class="field full"><label>Photos (optional, up to 3)</label>
            <div class="ph-row" id="phRow"></div>
            <input type="file" id="phIn" accept="image/jpeg,image/png,image/webp" multiple hidden>
            <button type="button" class="btn btn-outline btn-sm" id="phBtn">Add photos of it on your wall</button></div>
          <details class="field full vbox"><summary>Bought it from us? Get a “Verified buyer” badge</summary>
            <div class="form-grid" style="margin-top:12px"><div class="field"><label for="ro">Order ID</label><input class="input" id="ro" maxlength="20" autocapitalize="characters" placeholder="PP241124-7K3F"></div>
            <div class="field"><label for="rp">Mobile number</label><input class="input" id="rp" inputmode="numeric" maxlength="10"></div></div></details>
          <input type="text" id="rw" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">
        </div>
        <p id="rerr" class="ferr" style="display:none" role="alert"></p>
        <p class="rev-note">Reviews are checked by us before they appear. Please be kind.</p>
        <button class="btn btn-blue" id="rsub" type="submit">Post review</button></form>`;
      const form = $("form", f), err = m => { const e = $("#rerr"); e.textContent = m || ""; e.style.display = m ? "block" : "none"; };
      form.querySelectorAll(".starpick button").forEach(b => b.onclick = () => { rating = +b.dataset.n; form.querySelectorAll(".starpick button").forEach(x => { x.classList.toggle("on", +x.dataset.n <= rating); x.setAttribute("aria-checked", +x.dataset.n === rating); }); });
      const drawPh = () => { $("#phRow").innerHTML = photos.map((p, i) => `<span class="rph"><img src="${p}" alt=""><button type="button" data-x="${i}" aria-label="Remove photo">×</button></span>`).join(""); $("#phBtn").style.display = photos.length >= 3 ? "none" : ""; };
      $("#phRow").onclick = e => { const x = e.target.closest("[data-x]"); if (x) { photos.splice(+x.dataset.x, 1); drawPh(); } };
      $("#phBtn").onclick = () => $("#phIn").click();
      $("#phIn").onchange = async e => {
        for (const file of [...e.target.files].slice(0, 3 - photos.length)) { try { photos.push(await shrink(file)); } catch (_) { err("Couldn't read that photo. Try a JPG or PNG."); } }
        e.target.value = ""; drawPh();
      };
      form.onsubmit = async e => {
        e.preventDefault(); err("");
        const name = $("#rn").value.trim(), text = $("#rt").value.trim();
        if (!rating) return err("Please tap a star rating."); if (name.length < 2) return err("Please add your name."); if (text.length < 10) return err("Please write at least a short sentence (10+ characters).");
        const ord = $("#ro").value.trim(), ph = $("#rp").value.replace(/\D/g, "");
        if ((ord || ph) && !(ord && ph)) return err("For the Verified buyer badge, add both the order ID and the mobile number — or leave both blank.");
        $("#rsub").disabled = true; $("#rsub").textContent = "Posting…";
        try {
          const r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ product: pid, productName: prod.name, rating, name, city: $("#rc").value.trim(), text, photos, order: ord, phone: ph, website: $("#rw").value }) });
          const j = await r.json().catch(() => ({}));
          if (r.ok && j.ok) { f.innerHTML = `<div class="notice"><b>Thank you, ${esc(name)}!</b> Your review is in. We check every review before it goes live, so it will appear here shortly.</div>`; return; }
          err(ERR[j.error] || "Something went wrong. Please try again.");
        } catch (_) { err("Couldn't reach the server. Please try again."); }
        $("#rsub").disabled = false; $("#rsub").textContent = "Post review";
      };
      f.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function shrink(file) {   // resize in the browser (also drops EXIF) so uploads stay small
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file), im = new Image();
      im.onload = () => {
        const k = Math.min(1, 1400 / Math.max(im.width, im.height)), c = document.createElement("canvas");
        c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url); res(c.toDataURL("image/jpeg", 0.82));
      };
      im.onerror = () => { URL.revokeObjectURL(url); rej(); }; im.src = url;
    });
  }

  /* ---------- home page testimonials (hidden until there are 3+) ---------- */
  async function testimonials(sec) {
    try {
      const r = await fetch(API + "?limit=9"), j = await r.json();
      if (!j.ok || j.reviews.length < 3) return;
      $("#testi", sec).innerHTML = j.reviews.map(x => card(x, true)).join(""); sec.hidden = false; wirePhotos(sec);
    } catch (_) {}
  }

  document.addEventListener("DOMContentLoaded", () => {
    const a = $("#reviews"); if (a) productReviews(a);
    const t = $("#testiSec"); if (t) testimonials(t);
  });
  if (document.readyState !== "loading") { const a = $("#reviews"), t = $("#testiSec"); if (a) productReviews(a); if (t) testimonials(t); }
})();
