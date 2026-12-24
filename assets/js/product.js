/* PosterPanti — product page behaviour (used by every page in /art/) */
(function(){
  const I = PP_ICONS, $ = s => document.querySelector(s), esc = PP_esc, money = PP_money, C = PP_CONFIG;
  $("#ar").outerHTML = I.arrow;
  const SZ = PP_AV_SIZES[0];

  function scaleSVG(img){
    // A4 frame next to a coffee mug and a 13" laptop, roughly to scale (cm)
    return `<svg viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg" style="display:block;background:#F6E7B9">
      <rect y="118" width="120" height="32" fill="#d9b98a"/>
      <text x="60" y="12" text-anchor="middle" font-family="Figtree" font-weight="700" font-size="5.2" fill="#0E0B0C">Shown to scale · A4 = 21 × 29.7 cm</text>
      <g transform="translate(14 86)"><rect width="31" height="32" fill="#141414"/><rect x="2" y="2" width="27" height="28" fill="#fff"/><text x="15.5" y="18" text-anchor="middle" font-family="Anton" font-size="5" fill="#0046E8">LAPTOP</text></g>
      <g transform="translate(58 82.5)" filter="drop-shadow(1px 1.5px 1px rgba(0,0,0,.25))"><rect width="23.4" height="32.1" fill="#141414"/><clipPath id="cl"><rect x="1.2" y="1.2" width="21" height="29.7"/></clipPath><image href="${img}" x="1.2" y="1.2" width="21" height="29.7" preserveAspectRatio="xMidYMid slice" clip-path="url(#cl)"/></g>
      <rect x="57" y="114.6" width="26" height="3.4" fill="#0E0B0C" opacity=".15"/>
      <g transform="translate(92 106)"><path d="M0 0h9v12H0z" fill="#fff" stroke="#0E0B0C" stroke-width=".7"/><path d="M9 3c3 0 3 6 0 6" fill="none" stroke="#0E0B0C" stroke-width=".7"/><text x="4.5" y="18" text-anchor="middle" font-family="Figtree" font-size="3.4">mug</text></g>
      <text x="69.7" y="125" text-anchor="middle" font-family="Figtree" font-weight="700" font-size="4">A4 frame</text>
    </svg>`;
  }
  const spotFrame = (img, w) => `<div class="mini-frame" style="width:${w}"><img src="${img}" alt="" loading="lazy"></div>`;

  function render(){
    const id = document.body.dataset.product || location.hash.slice(1), p = PP_byId(id) || PP_PRODUCTS[0], c = PP_cat(p.cat);
    if (p.custom) { /* custom products are designed in the builder */ }
    PP_RECENT.add(p.id);
    PP_TRACK("view_item", { id: p.id, name: p.name, price: PP_price(p), value: PP_price(p) });

    $("#crumbs").innerHTML = `<a href="/">Home</a> / <a href="${PP_CAT_URL(c)}">${esc(c.name)}</a> / ${esc(p.name)}`;
    const fins = p.finishes ? PP_FINISHES.filter(f => p.finishes.includes(f.id)) : PP_AV_FIN;   // a poster can offer its own frames
    let fin = (fins.find(f => f.id === location.hash.slice(1)) || fins[0]).id, qty = 1, view = "main";
    const BF = f => (p.byFinish || {})[f] || {};   // that frame's photos (falls back to the default photos)
    const V = p.variants || null; let G = BF(fin).gallery || p.gallery || [];
    const pickV = () => V ? (V.find(v => v.id === location.hash.slice(1)) || V[0]) : null;
    let variant = pickV();
    const curImg = () => variant ? variant.img : (BF(fin).img || p.img);
    /* Set ki apni flat art nahi hoti - uski img me teen frame hote hain. Size view usi ko A4 frame ke
       andar daal deta tha: frame ke andar frame, aur lagta tha poora set hi ek A4 hai. Yahan sawaal
       yahi hota hai ki EK print kitna bada hai, isliye set ke pehle print ki art lete hain. */
    const scaleArt = () => { if (p.set) { const m = PP_PRODUCTS.find(x => x.sku === p.set[0]); if (m && m.art) return m.art; }
      return p.art || curImg(); };
    const szImg = () => V ? null : (BF(fin).sizeImg || p.sizeImg || null);   // real photo with a person, made in ops (else the drawn size view)
    const thumbsHtml = () => (V ? V.map(v => `<button data-vt="${v.id}" aria-label="${esc(v.label)}"><img src="${v.img}" alt=""></button>`).join("") : `<button class="on" data-v="main" aria-label="Product photo"><img src="${curImg()}" alt=""></button>` + G.map((g, i) => `<button data-v="g${i}" aria-label="Room view ${i + 1}"><img src="${g}" alt="" loading="lazy"></button>`).join("")) + (p.set ? "" : szImg() ? `<button data-v="scale" aria-label="Size view" style="position:relative"><img src="${szImg()}" alt="" loading="lazy"><span style="position:absolute;left:0;right:0;bottom:0;background:rgba(14,11,12,.78);color:#fff;font-family:Anton;font-size:11px;letter-spacing:.04em;padding:2px 0">SIZE</span></button>`
      : `<button data-v="scale" aria-label="Size view" style="background:#F6E7B9;display:grid;place-items:center;font-family:Anton;font-size:13px;line-height:1.1">SIZE<br>VIEW</button>`);
    const varBlock = V ? `<div class="opt"><div class="opt-h">Colour <span id="varTxt"></span></div><div class="opts" id="vars">${V.map(v => `<button class="opt-btn swatch-btn" data-v="${v.id}"><i style="background:${v.swatch}"></i><b style="font-size:15px">${esc(v.label)}</b></button>`).join("")}</div></div>` : "";
    const finBlock = fins.length > 1
      ? `<div class="opt"><div class="opt-h">Frame colour <span id="finTxt"></span></div><div class="opts" id="fins">${fins.map(f => `<button class="opt-btn swatch-btn" data-f="${f.id}"><i style="background:${f.swatch}"></i><b style="font-size:15px">${f.label}</b></button>`).join("")}</div></div>`
      : `<div class="fixed-opts"><div><small>Size</small><b>${SZ.label} · ${SZ.dims}</b></div><div><small>Frame</small><b><i style="background:${fins[0].swatch}"></i>${fins[0].label}</b></div></div>`;

    $("#pdp").innerHTML = `
      <div class="gallery">
        <div class="thumbs" id="thumbs">${thumbsHtml()}</div>
        <div class="main-img" id="mainImg"></div>
      </div>
      <div class="pinfo">
        <a class="cat-link" href="${PP_CAT_URL(c)}" style="--c:${c.color};--t:${c.text}">${esc(c.name)}</a>
        <h1>${esc(p.name)}</h1>
        <div class="price"><span id="price"></span><small>A4 · framed · incl. all taxes</small></div>
        <div class="offer-chip" id="offerChip" hidden></div>
        <p class="desc">${esc(p.desc)}</p>
        ${p.custom ? `
          <div class="fixed-opts"><div><small>Size</small><b>${SZ.label} · ${SZ.dims}</b></div><div><small>Made with</small><b>Your photos &amp; words</b></div></div>
          <a class="btn btn-blue btn-block" href="/custom-photo-frames#${p.custom}">Personalise this frame ${I.arrow}</a>` : `
          ${varBlock}
          ${finBlock}
          <div class="buy-row"><div class="qty"><button data-d="-1" aria-label="Decrease">−</button><span id="qty">1</span><button data-d="1" aria-label="Increase">+</button></div>
          <button class="btn btn-blue" style="flex:1" id="add">Add to bag ${I.bag.replace("<svg",'<svg width="20" height="20"')}</button></div>
          <button class="btn btn-outline btn-block" id="buyNow">Buy it now</button>`}
        <div class="paysafe">${I.shield}<span><b>Secure checkout</b> · UPI, cards &amp; netbanking${C.codMax !== undefined ? " · Cash on delivery" : ""}</span></div>
        ${C.shipApi ? `<form class="pincheck" id="pinf" novalidate><label for="pchk">${I.truck} Check delivery date</label><div><input class="input" id="pchk" inputmode="numeric" maxlength="6" placeholder="Your pincode" autocomplete="postal-code"><button class="btn btn-ink btn-sm">Check</button></div><p id="pout" aria-live="polite"></p></form>` : ""}
        <div class="assure"><div>${I.truck}Free shipping above ${money(C.freeShippingAbove)}</div><div>${I.box}Dispatched in 2–4 working days</div><div>${I.shield}Arrived damaged? We replace it</div></div>
        <details class="acc" open><summary>Details</summary><ul>
          <li>A4 artwork (21 × 29.7 cm), delivered in a frame</li>
          <li>${esc(fins.map(f => f.label).join(" / "))}</li>
          <li>Hang it on a wall or stand it on a shelf or desk</li>
          ${(p.rooms || []).length && window.PP_ROOMS ? `<li>Perfect for: ${p.rooms.map(id => PP_ROOMS.find(r => r.id === id)).filter(Boolean).map(r => `<a href="${PP_ROOM_URL(r)}" style="text-decoration:underline">${esc(r.name.toLowerCase())}</a>`).join(", ")}</li>` : ""}
          <li>Designed in India by PosterPanti</li>
          <li>Country of origin: India</li>
          <li>Sold by ${esc(C.legalName || "PosterPanti")}, ${esc(C.address)}</li></ul></details>
        <details class="acc"><summary>Shipping</summary><p>Dispatched in 2–4 working days; delivery across India usually takes 3–7 days after that. Free shipping on orders above ${money(C.freeShippingAbove)}, otherwise ${money(C.shippingFee)}. <a href="/shipping" style="text-decoration:underline">Shipping policy</a></p></details>
        <details class="acc"><summary>Returns &amp; damage</summary><p>Arrived damaged? Message us within 48 hours of delivery with photos and we'll replace it or refund you. <a href="/returns" style="text-decoration:underline">Returns &amp; refunds policy</a></p></details>
      </div>`;

    // thumb strip: fade where more photos are hidden, keep the chosen photo's thumb in view (scrolls the strip only, never the page)
    /* Set ke mockup chaude (landscape) hain, baaki photos 4:5. CSS me .main-img 4:5 cover hai,
       to chaudi photo beech se kat jaati - sirf beech wala frame dikhta. Isliye viewer ko photo ke
       apne naap par dhaal dete hain. 4:5 photo par kuch badlta nahi (0.8 = 4/5). */
    const fitThumbs = () => document.querySelectorAll("#thumbs button img").forEach(im => {
      const b = im.parentElement, set = () => { if (im.naturalWidth > im.naturalHeight) {
        b.classList.add("wide"); b.style.aspectRatio = im.naturalWidth + " / " + im.naturalHeight; } };
      im.complete ? set() : im.addEventListener("load", set, { once: true }); });
    const fitMain = () => { const box = $("#mainImg"), im = box && box.querySelector("img");
      if (!im) { box.style.aspectRatio = ""; return; }   /* size view SVG hai - CSS wala 4:5 wapas */
      const set = () => { if (im.naturalWidth) box.style.aspectRatio = im.naturalWidth + " / " + im.naturalHeight; };
      im.complete ? set() : im.addEventListener("load", set, { once: true }); };
    const tb = () => $("#thumbs"), vert = () => getComputedStyle(tb()).flexDirection === "column";
    const fades = () => { const t = tb(); if (!t) return; const v = vert(), pos = v ? t.scrollTop : t.scrollLeft, len = v ? t.scrollHeight - t.clientHeight : t.scrollWidth - t.clientWidth;
      t.classList.toggle("more-start", pos > 4); t.classList.toggle("more-end", pos < len - 4); };
    const keepThumb = () => { const t = tb(), on = t && t.querySelector("button.on"); if (!on) return fades();
      if (vert()) { if (on.offsetTop < t.scrollTop) t.scrollTop = on.offsetTop - 4; else if (on.offsetTop + on.offsetHeight > t.scrollTop + t.clientHeight) t.scrollTop = on.offsetTop + on.offsetHeight - t.clientHeight + 4; }
      else { if (on.offsetLeft < t.scrollLeft) t.scrollLeft = on.offsetLeft - 4; else if (on.offsetLeft + on.offsetWidth > t.scrollLeft + t.clientWidth) t.scrollLeft = on.offsetLeft + on.offsetWidth - t.clientWidth + 4; }
      fades(); };
    const upd = () => {
      $("#price").textContent = money(PP_price(p) * (p.custom ? 1 : qty));
      if ($("#fins")) { document.querySelectorAll("#fins .opt-btn").forEach(b => b.classList.toggle("on", b.dataset.f === fin)); $("#finTxt").textContent = fins.find(f => f.id === fin).label; }
      const gi = /^g(\d+)$/.test(view) ? +view.slice(1) : -1;
      $("#mainImg").innerHTML = view === "main" ? `<img src="${curImg()}" alt="${esc(p.name)}${variant ? " in " + esc(variant.label) : ""} — A4 framed art">` : gi >= 0 ? `<img src="${G[gi]}" alt="${esc(p.name)} — framed art on a wall, room view ${gi + 1}">` : szImg() ? `<img src="${szImg()}" alt="${esc(p.name)} — A4 frame shown to scale on a wall next to a person">` : scaleSVG(scaleArt());
      fitMain(); fitThumbs();
      document.querySelectorAll(".thumbs button").forEach(b => b.classList.toggle("on", b.dataset.v === view || (view === "main" && variant && b.dataset.vt === variant.id)));
      keepThumb();
      if (V) { document.querySelectorAll("#vars .opt-btn").forEach(b => b.classList.toggle("on", b.dataset.v === variant.id)); $("#varTxt").textContent = variant.label; }
    };
    if ($("#fins")) $("#fins").onclick = e => { const b = e.target.closest("[data-f]"); if (!b) return; fin = b.dataset.f;
      if (p.byFinish && !V) { G = BF(fin).gallery || p.gallery || []; if (/^g\d+$/.test(view) && +view.slice(1) >= G.length) view = "main"; $("#thumbs").innerHTML = thumbsHtml(); fitThumbs();
        try { history.replaceState(null, "", location.pathname + location.search + (fin === fins[0].id ? "" : "#" + fin)); } catch (err) {} }
      upd(); };
    const setVariant = id => {
      variant = V.find(v => v.id === id) || V[0]; view = "main";
      try { history.replaceState(null, "", location.pathname + location.search + "#" + variant.id); } catch (err) { location.hash = variant.id; }
      upd();
    };
    tb().addEventListener("scroll", fades, { passive: true }); window.addEventListener("resize", fades);
    document.querySelector(".thumbs").onclick = e => {
      const t = e.target.closest("[data-vt]"); if (t) return setVariant(t.dataset.vt);
      const b = e.target.closest("[data-v]"); if (b) { view = b.dataset.v; upd(); }
    };
    if (G.length && !V) { // swipe the main image on phones
      let sx = null; const order = () => ["main", ...G.map((_, i) => "g" + i)];
      $("#mainImg").addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
      $("#mainImg").addEventListener("touchend", e => {
        if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
        if (Math.abs(dx) < 40) return; const o = order(), i = o.indexOf(view); if (i < 0) return;
        view = o[(i + (dx < 0 ? 1 : -1) + o.length) % o.length]; upd();
      }, { passive: true });
    }
    if ($("#vars")) $("#vars").onclick = e => { const b = e.target.closest("[data-v]"); if (b) setVariant(b.dataset.v); };
    window.addEventListener("hashchange", () => { if (V) { const nv = pickV(); if (nv !== variant) { variant = nv; view = "main"; upd(); } } });
    if (!p.custom) {
      document.querySelector(".qty").onclick = e => { const b = e.target.closest("[data-d]"); if (b) { qty = Math.max(1, Math.min(20, qty + Number(b.dataset.d))); $("#qty").textContent = qty; upd(); } };
      const add = quiet => PP_CART.add({ id: p.id, name: p.name, img: curImg(), variant: variant ? { id: variant.id, label: variant.label } : undefined, size: SZ.id, finish: fin, qty, price: PP_price(p) });
      $("#add").onclick = () => add();   // not `= add`: the click event would arrive as `quiet`
      /* Buy it now: confirm the mobile first, then checkout with it filled in.
         Only detour via /confirm when OTP login is actually on and they aren't verified yet —
         otherwise go straight to the bag, so no one pays for a pointless redirect.
         /confirm keeps its own guards as a safety net. */
      $("#buyNow").onclick = () => {
        add(true);   // going straight to checkout — no point flashing the bag open
        const gate = window.PP_ACCOUNT && PP_ACCOUNT.enabled && !PP_ACCOUNT.loggedIn;
        location.href = gate ? PP_PAGES.confirm + "?next=" + encodeURIComponent(PP_PAGES.cart) : PP_PAGES.cart;
      };
    }
    // delivery estimate by pincode (remembers the last pincode)
    if ($("#pinf")) {
      const out = $("#pout"), last = (PP_store.get("pp_addr", {}).pin || PP_store.get("pp_pin", ""));
      const check = async () => {
        const pin = $("#pchk").value.replace(/\D/g, "");
        if (!/^[1-9]\d{5}$/.test(pin)) { out.innerHTML = `<span style="color:#b4301b">Enter a 6-digit pincode.</span>`; return; }
        out.textContent = "Checking…";
        try {
          const j = await (await fetch(C.shipApi + "/pincode?pin=" + pin)).json();
          if (!j.ok || !j.valid) { out.innerHTML = `<span style="color:#b4301b">That pincode doesn't look right.</span>`; return; }
          PP_store.set("pp_pin", pin);
          out.innerHTML = j.serviceable ? `Delivery to <b>${esc(j.city || pin)}</b>: <b>${esc(j.eta)}</b>${j.cod ? " · Cash on delivery available" : " · Prepaid only"}` : `<span style="color:#b4301b">Sorry, couriers don't deliver to ${esc(pin)} yet. Message us and we'll try to sort it.</span>`;
        } catch (_) { out.textContent = "Couldn't check right now — we deliver across India in 3–7 days after dispatch."; }
      };
      $("#pinf").onsubmit = e => { e.preventDefault(); check(); };
      if (last) { $("#pchk").value = last; check(); }
    }
    upd();

    // includes
    $("#includes").innerHTML = PP_INCLUDES.map(([ic, t, d]) => `<div class="promise">${I[ic]}<b>${t}</b><span>${d}</span></div>`).join("");

    /* ---------- Set box ---------- Teen haalat:
       1. Ye khud ek SET hai        -> andar kaun se print hain wo dikhao, ek daam, bag me ek hi cheez.
       2. Ye kisi set ka hissa hai  -> us set ki taraf bhejo, bachat dikha ke.
       3. Aam product               -> "complete the wall": ye + 2 aur, apne-apne daam par.
       Pehle teeno haalat me ek hi code chalta tha, jo har page par ek hi filler poster uthata tha
       (dusri category ka PEHLA product) aur usse "Set of 3" keh ke poora daam maangta tha. */
    const SETS = PP_PRODUCTS.filter(x => x.set), bySku = s => PP_PRODUCTS.find(x => x.sku === s);
    const sum = list => list.reduce((a, x) => a + PP_price(x), 0);
    const sec = $("#setbox").closest("section"), head = sec && sec.querySelector(".sec-head");
    const setHead = (eye, h2, sub) => { if (!head) return;
      const e = head.querySelector(".eyebrow"), t = head.querySelector("h2"), s = head.querySelector(".sec-sub");
      if (e) e.textContent = eye; if (t) t.textContent = h2; if (s) s.textContent = sub; };
    const tiles = (list, hereId) => `<div class="set-items">${list.map((x, i) =>
      `${i ? '<span class="plus">+</span>' : ""}<a href="${PP_URL(x.id)}" class="set-item"${x.id === hereId ? ' aria-current="page"' : ""}><img src="${x.img}" alt="${esc(x.name)}" loading="lazy"><b>${esc(x.name)}</b><span>${x.id === hereId ? "you are here" : money(PP_price(x))}</span></a>`).join("")}</div>`;
    const buyBox = (label, amount, was, btn) => `<div class="set-buy"><small>${label}</small><div class="t">${money(amount)}</div>${
      was > amount ? `<div class="small" style="margin:4px 0 0;color:var(--muted)"><s>${money(was)}</s> &middot; you save ${money(was - amount)}</div>` : ""}${
      amount >= C.freeShippingAbove ? '<span class="price-pill" style="margin:6px 0 0">Ships free</span>' : ""}<button class="btn btn-blue btn-block" id="addSet" style="margin-top:14px">${btn}</button></div>`;
    const inSet = SETS.find(s => s.id !== p.id && s.set.includes(p.sku));
    let trio = [];                                 /* niche spot3 aur "you may also like" isi par tike hain */
    /* Grahak ne jo frame chuna hai wahi bag me jaye. Pehle hamesha pehla (black) jaata tha,
       isliye oak chun kar set daalne par black pahunchta tha. Agar us product me wo frame
       nahi hai to uska apna pehla frame. */
    const addOne = x => { const fl = x.finishes || [PP_AV_FIN[0].id], use = fl.includes(fin) ? fin : fl[0];
      const bf = x.byFinish && x.byFinish[use];
      PP_CART.add({ id: x.id, name: x.name, img: (bf && bf.img) || x.img, size: SZ.id, finish: use, price: PP_price(x) }); };

    if (p.set) {                                   /* 1. ye khud set hai */
      const mem = p.set.map(bySku).filter(Boolean), alone = sum(mem);
      setHead("What's in the set", `${mem.length} prints, one wall.`,
        "All of them arrive framed in one box. Every print is also sold on its own, if you only want one.");
      trio = mem;
      $("#setbox").innerHTML = tiles(mem) + buyBox(`Set of ${mem.length} &middot; A4 framed`, PP_price(p), alone, "Add the set to bag");
      $("#addSet").onclick = () => addOne(p);
    } else if (inSet) {                            /* 2. ye kisi set ka hissa hai */
      const mem = inSet.set.map(bySku).filter(Boolean), alone = sum(mem);
      setHead("Part of a set", "This one comes as a set of 3.",
        "These three were made to hang together. Take all three and they cost less than buying them one by one.");
      trio = mem;
      $("#setbox").innerHTML = tiles(mem, p.id) + buyBox(`Set of ${mem.length} &middot; A4 framed`, PP_price(inSet), alone, "Add the set to bag");
      $("#addSet").onclick = () => addOne(inSet);
    } else {                                       /* 3. aam product */
      const pool = PP_PRODUCTS.filter(x => !x.custom && !x.set && x.id !== p.id);
      const seed = Math.max(0, PP_PRODUCTS.findIndex(x => x.id === p.id));
      const one = (arr, n) => arr.length ? arr[(seed * 7 + n * 13) % arr.length] : null;   /* har page par alag, par hamesha wahi */
      const same = pool.filter(x => x.cat === p.cat), other = pool.filter(x => x.cat !== p.cat);
      const pick = [p.custom ? pool[0] : p, one(other, 1), one(same, 2)].filter(Boolean);
      while (pick.length < 3) { const x = pool.find(y => !pick.includes(y)); if (!x) break; pick.push(x); }
      trio = pick;
      const total = sum(pick);
      setHead("Complete the wall", "Better in threes.", "These go well together. Add all three in one tap - or swap any piece from the shop.");
      $("#setbox").innerHTML = tiles(pick) + buyBox(`All ${pick.length} &middot; A4 framed`, total, 0, `Add all ${pick.length} to bag`);
      $("#addSet").onclick = () => pick.forEach(addOne);
    }

    // spots
    /* 24 Dec 2026: flat CSS background ki jagah asli kamre ki photo. Plant bhi
       hata diya - wo CSS se banaya hua nakli plant tha, ab photo me asli hai. */
    $("#spot1").innerHTML = `<div class="shelf">${spotFrame(p.art || p.img, "30%")}</div>`;
    $("#spot2").innerHTML = `<div class="wallsolo">${spotFrame(p.art || p.img, "28%")}</div>`;
    $("#spot3").innerHTML = `<div class="wall3">${trio.map(x => spotFrame(x.art || x.img, "20%")).join("")}</div>`;

    // product FAQ
    $("#pfaq").innerHTML = PP_PRODUCT_FAQ(p).map((f, i) => `<details class="acc" ${i === 0 ? "open" : ""}><summary>${PP_esc(f[0])}</summary><p>${PP_esc(f[1])}</p></details>`).join("");

    const rel = PP_PRODUCTS.filter(x => x.id !== p.id && x.cat === p.cat).concat(PP_PRODUCTS.filter(x => x.cat !== p.cat && x.tags.includes("gift"))).filter(x => !trio.includes(x)).slice(0, 4);
    $("#related").innerHTML = rel.map(PP_CARD).join("");
    const rec = PP_RECENT.get(p.id);
    $("#recentWrap").style.display = rec.length ? "" : "none";
    $("#recent").innerHTML = rec.slice(0, 4).map(PP_CARD).join("");
  }
  render();
})();

/* offer chip on product pages (coupon marked "Show on website" in admin) */
(function(){
  const fill = o => { const el = document.getElementById("offerChip"); if (!el || !o) return;
    el.innerHTML = `<span>🏷 ${PP_OFFER_TEXT(o)} — use code <b>${PP_esc(o.code)}</b></span><button type="button">Apply</button>`; el.hidden = false;
    el.querySelector("button").onclick = () => { PP_APPLY_OFFER(o.code); el.querySelector("button").textContent = "Saved ✓"; }; };
  if (window.PP_OFFER) setTimeout(() => fill(window.PP_OFFER)); document.addEventListener("offer:ready", e => setTimeout(() => fill(e.detail)));
})();
