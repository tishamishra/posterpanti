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
    const szImg = () => V ? null : (BF(fin).sizeImg || p.sizeImg || null);   // real photo with a person, made in ops (else the drawn size view)
    const thumbsHtml = () => (V ? V.map(v => `<button data-vt="${v.id}" aria-label="${esc(v.label)}"><img src="${v.img}" alt=""></button>`).join("") : `<button class="on" data-v="main" aria-label="Product photo"><img src="${curImg()}" alt=""></button>` + G.map((g, i) => `<button data-v="g${i}" aria-label="Room view ${i + 1}"><img src="${g}" alt="" loading="lazy"></button>`).join("")) + (szImg() ? `<button data-v="scale" aria-label="Size view" style="position:relative"><img src="${szImg()}" alt="" loading="lazy"><span style="position:absolute;left:0;right:0;bottom:0;background:rgba(14,11,12,.78);color:#fff;font-family:Anton;font-size:11px;letter-spacing:.04em;padding:2px 0">SIZE</span></button>`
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
      $("#mainImg").innerHTML = view === "main" ? `<img src="${curImg()}" alt="${esc(p.name)}${variant ? " in " + esc(variant.label) : ""} — A4 framed art">` : gi >= 0 ? `<img src="${G[gi]}" alt="${esc(p.name)} — framed art on a wall, room view ${gi + 1}">` : szImg() ? `<img src="${szImg()}" alt="${esc(p.name)} — A4 frame shown to scale on a wall next to a person">` : scaleSVG(p.art || curImg());
      document.querySelectorAll(".thumbs button").forEach(b => b.classList.toggle("on", b.dataset.v === view || (view === "main" && variant && b.dataset.vt === variant.id)));
      keepThumb();
      if (V) { document.querySelectorAll("#vars .opt-btn").forEach(b => b.classList.toggle("on", b.dataset.v === variant.id)); $("#varTxt").textContent = variant.label; }
    };
    if ($("#fins")) $("#fins").onclick = e => { const b = e.target.closest("[data-f]"); if (!b) return; fin = b.dataset.f;
      if (p.byFinish && !V) { G = BF(fin).gallery || p.gallery || []; if (/^g\d+$/.test(view) && +view.slice(1) >= G.length) view = "main"; $("#thumbs").innerHTML = thumbsHtml();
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

    // complete the wall: this + 2 from other categories (non-custom)
    const pool = PP_PRODUCTS.filter(x => !x.custom && x.id !== p.id);
    const pick = [p.custom ? pool[0] : p, ...pool.filter(x => x.cat !== p.cat).slice(0, 1), ...pool.filter(x => x.cat === p.cat).slice(0, 1)];
    while (pick.length < 3) pick.push(pool.find(x => !pick.includes(x)));
    const total = pick.reduce((a, x) => a + PP_price(x), 0);
    $("#setbox").innerHTML = `<div class="set-items">${pick.map((x, i) => `${i ? '<span class="plus">+</span>' : ""}<a href="${PP_URL(x.id)}" class="set-item"><img src="${x.img}" alt="${esc(x.name)}" loading="lazy"><b>${esc(x.name)}</b><span>${money(PP_price(x))}</span></a>`).join("")}</div>
      <div class="set-buy"><small>Set of 3 · A4 framed</small><div class="t">${money(total)}</div>${total >= C.freeShippingAbove ? '<span class="price-pill" style="margin:6px 0 14px">Ships free</span>' : ""}<button class="btn btn-blue btn-block" id="addSet">Add all 3 to bag</button></div>`;
    $("#addSet").onclick = () => pick.forEach(x => PP_CART.add({ id: x.id, name: x.name, img: x.img, size: SZ.id, finish: (x.finishes || [PP_AV_FIN[0].id])[0], price: PP_price(x) }));

    // spots
    $("#spot1").innerHTML = `<div class="shelf">${spotFrame(p.art || p.img, "38%")}<div class="plant"></div></div>`;
    $("#spot2").innerHTML = `<div class="wallsolo">${spotFrame(p.art || p.img, "34%")}</div>`;
    $("#spot3").innerHTML = `<div class="wall3">${pick.map(x => spotFrame(x.art || x.img, "24%")).join("")}</div>`;

    // product FAQ
    $("#pfaq").innerHTML = PP_PRODUCT_FAQ(p).map((f, i) => `<details class="acc" ${i === 0 ? "open" : ""}><summary>${PP_esc(f[0])}</summary><p>${PP_esc(f[1])}</p></details>`).join("");

    const rel = PP_PRODUCTS.filter(x => x.id !== p.id && x.cat === p.cat).concat(PP_PRODUCTS.filter(x => x.cat !== p.cat && x.tags.includes("gift"))).filter(x => !pick.includes(x)).slice(0, 4);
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
