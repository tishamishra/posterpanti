/* ===== PosterPanti — shared app (header, footer, cart, helpers) ===== */
(function () {
  const C = window.PP_CONFIG, PRODUCTS = window.PP_PRODUCTS, SIZES = window.PP_SIZES, FIN = window.PP_FINISHES, CATS = window.PP_CATEGORIES;

  /* ---------- icons (hand-built) ---------- */
  const I = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.6-4.6"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10" stroke-linecap="round"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.5c.5 5.6 2.9 8 10.5 10.5-7.6 2.5-10 4.9-10.5 10.5C11.5 16.9 9.1 14.5 1.5 12 9.1 9.5 11.5 7.1 12 1.5Z"/></svg>',
    sparkleO: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 3c.9 9.4 4.6 13.1 17 17-12.4 3.9-16.1 7.6-17 17-.9-9.4-4.6-13.1-17-17 12.4-3.9 16.1-7.6 17-17Z"/></svg>',
    frame: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="5" width="32" height="30" rx="2"/><path d="m6 31 10-11 7 7 4-4 9 8"/><circle cx="26" cy="14" r="3"/></svg>',
    gift: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="5" y="14" width="30" height="7" rx="1"/><path d="M8 21v14h24V21M20 14v21"/><path d="M20 14c-2-6-9-8-10-4s6 4 10 4Zm0 0c2-6 9-8 10-4s-6 4-10 4Z"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    truck: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 9h21v18H3zM24 15h7l6 6v6H24z"/><circle cx="10" cy="29" r="3.5" fill="#fff"/><circle cx="30" cy="29" r="3.5" fill="#fff"/></svg>',
    shield: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 4 6 9v10c0 9 6 14.5 14 17 8-2.5 14-8 14-17V9L20 4Z"/><path d="m13.5 20 4.5 4.5 8.5-9" stroke-linecap="round"/></svg>',
    box: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 4 35 11v18L20 36 5 29V11L20 4Z"/><path d="M5 11l15 7 15-7M20 18v18M12.5 7.5l15 7"/></svg>',
    brush: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M33 5 17 21l3 3L36 8a2.1 2.1 0 0 0-3-3Z"/><path d="M15 23c-4 0-7 3-7 6 0 2-1 4-4 5 7 2 14-1 14-7l-3-4Z"/></svg>',
    heart: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 34S5 25.5 5 15a8 8 0 0 1 15-4 8 8 0 0 1 15 4c0 10.5-15 19-15 19Z"/></svg>',
    cake: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M8 24h32v16H8zM8 31c4 0 4 3 8 3s4-3 8-3 4 3 8 3 4-3 8-3"/><path d="M16 24v-7M24 24v-7M32 24v-7" stroke-linecap="round"/><path d="M16 13c-1.5-2 1.5-3 0-5M24 13c-1.5-2 1.5-3 0-5M32 13c-1.5-2 1.5-3 0-5" stroke-linecap="round"/><path d="M5 40h38" stroke-linecap="round"/></svg>',
    rings: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="18" cy="28" r="11"/><circle cx="30" cy="28" r="11"/><path d="m14 9 4 6 4-6-3-3h-2z" stroke-linejoin="round"/></svg>',
    house: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M6 22 24 7l18 15M10 19v22h28V19"/><path d="M20 41V29h8v12"/><path d="M24 7v-0"/></svg>',
    diya: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M6 28h36c-1 7-8 12-18 12S7 35 6 28Z"/><path d="M24 25c-4-3-4-8 0-15 4 7 4 12 0 15Z"/><path d="M15 34h18" stroke-linecap="round"/></svg>',
    rakhi: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 24h12M34 24h12" stroke-linecap="round"/><circle cx="24" cy="24" r="10"/><circle cx="24" cy="24" r="4"/><path d="M24 14v-3M24 37v-3M14 24h-0M31 17l2-2M15 33l2-2M31 31l2 2M15 15l2 2" stroke-linecap="round"/></svg>',
    smile: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="24" cy="24" r="18"/><path d="M17 20v2M31 20v2" stroke-linecap="round" stroke-width="3"/><path d="M15 28c5 7 13 7 18 0" stroke-linecap="round"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.6-.3Z"/></svg>',
    insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    upload: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 26V8M13 15l7-7 7 7"/><path d="M6 24v8a2 2 0 0 0 2 2h24a2 2 0 0 0 2-2v-8"/></svg>',
    photo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m3 17 5-5 4 4 3-3 6 6"/></svg>',
    ruler: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="13" width="34" height="14" rx="2"/><path d="M9 13v5M15 13v7M21 13v5M27 13v7M33 13v5" stroke-linecap="round"/></svg>'
  };
  window.PP_ICONS = I;

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => C.currency + Number(n).toLocaleString("en-IN");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const byId = id => PRODUCTS.find(p => p.id === id);
  const cat = id => CATS.find(c => c.id === id);
  const AV_SIZES = SIZES.filter(x => x.available !== false), AV_FIN = FIN.filter(x => x.available !== false);
  function priceOf(p, sizeId = AV_SIZES[0].id) {
    if (p.custom) return p.price[sizeId] ?? p.price.a4;
    const s = SIZES.find(x => x.id === sizeId) || AV_SIZES[0];
    return s.price;
  }
  const fromPrice = p => priceOf(p, AV_SIZES[0].id);
  /* clean SEO URLs: /<category slug>/<product id>, /<category slug>, /room/<slug>, /<collection slug> */
  const catUrl = c => c ? (c.id === "custom" ? ((window.PP_PAGES || {}).custom || "/custom-photo-frames") : "/" + (c.slug || c.id)) : "/shop";
  const purl = id => { const p = byId(id); return p ? catUrl(cat(p.cat)) + "/" + p.id : "/shop"; };
  const roomUrl = r => "/room/" + r.slug;
  window.PP_URL = purl; window.PP_CAT_URL = id => catUrl(typeof id === "string" ? cat(id) : id); window.PP_ROOM_URL = roomUrl;
  window.PP_AV_SIZES = AV_SIZES; window.PP_AV_FIN = AV_FIN;

  /* ---------- storage (safe) ---------- */
  let mem = {};
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return k in mem ? mem[k] : d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { mem[k] = v; } }
  };

  /* ---------- cart ---------- */
  const Cart = {
    items() { return store.get("pp_cart", []); },
    save(items) { store.set("pp_cart", items); Cart.render(); document.dispatchEvent(new CustomEvent("cart:change")); },
    add(item, quiet) {
      const items = Cart.items();
      const key = item.custom ? "c" + Date.now() : `${item.id}|${item.variant ? item.variant.id : ""}|${item.size}|${item.finish}`;
      const ex = items.find(i => i.key === key);
      if (ex) ex.qty += item.qty || 1; else items.push({ ...item, key, qty: item.qty || 1 });
      Cart.save(items);
      if (!quiet) openDrawer();   // seeing the bag beats a toast that disappears
      else toast(item);
      if (window.PP_TRACK) PP_TRACK("add_to_cart", { id: item.id, name: item.name, price: item.price, qty: item.qty || 1, value: item.price * (item.qty || 1) });
    },
    setQty(key, q) { let items = Cart.items(); const it = items.find(i => i.key === key); if (!it) return; it.qty = q; if (q <= 0) items = items.filter(i => i.key !== key); Cart.save(items); },
    remove(key) { Cart.save(Cart.items().filter(i => i.key !== key)); },
    clear() { Cart.save([]); },
    count() { return Cart.items().reduce((a, i) => a + i.qty, 0); },
    subtotal() { return Cart.items().reduce((a, i) => a + i.qty * i.price, 0); },
    shipping() { const s = Cart.subtotal(); return s === 0 || s >= C.freeShippingAbove ? 0 : C.shippingFee; },
    variantText(i) {
      const s = SIZES.find(x => x.id === i.size); const f = FIN.find(x => x.id === i.finish);
      return (i.variant ? i.variant.label + " · " : "") + `${s ? s.label : i.size} · ${f ? f.label : i.finish}` + (i.custom ? ` · ${i.custom.photos} photo${i.custom.photos === 1 ? "" : "s"}` : "");
    },
    lineHTML(i) {
      const thumb = i.custom && i.custom.thumb ? `<img src="${i.custom.thumb}" alt="">` : `<img src="${i.img}" alt="">`;
      return `<div class="line" data-key="${esc(i.key)}">${thumb}
        <div><h4>${esc(i.name)}</h4><div class="v">${esc(Cart.variantText(i))}</div>
        ${i.custom && i.custom.heading ? `<div class="v">“${esc(i.custom.heading)}”</div>` : ""}
        <div class="qty"><button data-q="-1" aria-label="Decrease">−</button><span>${i.qty}</span><button data-q="1" aria-label="Increase">+</button></div><br>
        <button class="rm">Remove</button></div>
        <div class="lp">${money(i.price * i.qty)}</div></div>`;
    },
    render() {
      const n = Cart.count();
      $$(".cart-count").forEach(b => { b.textContent = n; b.classList.toggle("show", n > 0); });
      const box = $("#drawerItems"); if (!box) return;
      const items = Cart.items();
      box.innerHTML = items.length ? items.map(Cart.lineHTML).join("") :
        `<div style="text-align:center;padding:48px 10px"><div style="width:64px;margin:0 auto 12px;color:#bbb">${I.frame}</div><b style="font-size:18px">Your wall is waiting.</b><p style="color:var(--muted)">Your bag is empty — go find your vibe.</p><a href="/shop" class="btn btn-blue btn-sm">Shop framed art</a></div>`;
      const sub = Cart.subtotal(), ship = Cart.shipping(), left = Math.max(0, C.freeShippingAbove - sub), on = items.length > 0;
      $("#dCount").textContent = on ? ` (${n})` : "";
      $("#drawerFoot").style.display = $("#dShip").style.display = on ? "" : "none";
      $("#drawerSub").textContent = money(sub);
      $("#dShipLine").innerHTML = ship ? money(ship) : `<b style="color:#0a7a2f">FREE</b>`;
      $("#dTotal").textContent = money(sub + ship);
      $("#shipMsg").innerHTML = left > 0 ? `Add <b>${money(left)}</b> more for <b>free shipping</b>` : `🎉 You've unlocked <b>free shipping</b>`;
      $("#shipBar").style.width = Math.min(100, sub / C.freeShippingAbove * 100) + "%";
      reco();
    }
  };
  window.PP_CART = Cart;
  document.addEventListener("click", e => {
    const line = e.target.closest(".line[data-key]"); if (!line) return;
    const key = line.dataset.key, it = Cart.items().find(i => i.key === key); if (!it) return;
    if (e.target.matches("[data-q]")) Cart.setQty(key, it.qty + Number(e.target.dataset.q));
    if (e.target.matches(".rm")) Cart.remove(key);
  });

  /* Two designs they haven't got yet, nearest category first. Keyed on the bag's
     contents so a qty change doesn't reshuffle them under the customer's thumb. */
  let recoKey = "";
  function reco() {
    const box = $("#dReco"); if (!box) return;
    const items = Cart.items(), have = new Set(items.map(i => i.id)), key = [...have].sort().join(",");
    if (!items.length) { box.hidden = true; recoKey = ""; return; }
    if (key === recoKey) return;
    recoKey = key;
    const first = byId(items[0].id), near = p => (first && p.cat === first.cat ? 0 : 1);
    const picks = PRODUCTS.filter(p => !p.custom && !have.has(p.id)).sort((a, b) => near(a) - near(b)).slice(0, 2);
    box.hidden = !picks.length;
    box.innerHTML = `<h4>Goes well with this</h4>${picks.map(p => `<div class="rl">
      <a href="${purl(p.id)}"><img src="${p.img}" alt="" loading="lazy"></a>
      <div><a href="${purl(p.id)}"><b>${esc(p.name)}</b></a><span>${money(fromPrice(p))}</span></div>
      <button type="button" data-quick="${p.id}">Add</button></div>`).join("")}`;
  }

  /* ---------- product card ---------- */
  function card(p) {
    const t = p.tags.includes("new") ? '<span class="tag new">New</span>' : p.tags.includes("desi") ? '<span class="tag desi">Desi</span>' : p.custom ? '<span class="tag">Personalised</span>' : "";
    return `<article class="pcard">
      <div class="phw"><a href="${purl(p.id)}" class="ph">${t}<img src="${p.img}" alt="${esc(p.name)} — A4 framed art" loading="lazy"></a>
      <button class="quick" data-quick="${p.id}" aria-label="Add ${esc(p.name)} to bag">${p.custom ? I.arrow : I.plus}<span>${p.custom ? "Personalise" : "Quick add"}</span></button></div>
      ${p.variants ? `<div class="swatches" aria-label="${p.variants.length} colours">${p.variants.map(v => `<a href="${purl(p.id)}#${v.id}" title="${esc(v.label)}" style="--s:${v.swatch}"></a>`).join("")}<span>${p.variants.length} colours</span></div>` : ""}
      <a href="${purl(p.id)}"><h3>${esc(p.name)}</h3></a>
      <div class="meta"><span class="from">${p.custom ? "Personalised · A4 framed" : "A4 framed"}</span><b>${money(fromPrice(p))}</b></div>
    </article>`;
  }
  window.PP_CARD = card;
  document.addEventListener("click", e => {
    const q = e.target.closest("[data-quick]"); if (!q) return;
    const p = byId(q.dataset.quick);
    if (p.custom) { location.href = "/custom-photo-frames#" + p.custom; return; }
    const v = p.variants ? p.variants[0] : null;
    Cart.add({ id: p.id, name: p.name, img: v ? v.img : p.img, variant: v ? { id: v.id, label: v.label } : undefined, size: AV_SIZES[0].id, finish: (p.finishes || [AV_FIN[0].id])[0], price: priceOf(p) });
  });

  /* Six one-digit boxes, shared by /confirm and the account login: typing walks forward,
     backspace walks back, and a pasted or autofilled code spreads itself across them.
     Returns {code, clear, focus}; onFull fires the moment all six are filled. */
  window.PP_OTP_CELLS = (box, onFull) => {
    box.innerHTML = Array.from({ length: 6 }, (_, i) =>
      `<input class="otpcell" inputmode="numeric" maxlength="1" aria-label="Digit ${i + 1}"${i ? "" : ' autocomplete="one-time-code"'}>`).join("");
    const cells = [...box.querySelectorAll(".otpcell")];
    const code = () => cells.map(c => c.value).join("");
    const done = () => { if (code().length === 6) onFull(code()); };
    const spread = (d, from) => {
      for (let k = 0; k < d.length && from + k < 6; k++) { cells[from + k].value = d[k]; cells[from + k].classList.add("full"); }
      cells[Math.min(from + d.length, 5)].focus(); done();
    };
    cells.forEach((c, i) => {
      c.oninput = () => {
        const v = c.value.replace(/\D/g, "");
        if (v.length > 1) return spread(v, i);          // autofill / paste landing in one box
        c.value = v; c.classList.toggle("full", !!v); box.classList.remove("bad");
        if (v && i < 5) cells[i + 1].focus();
        done();
      };
      c.onkeydown = e => {
        if (e.key === "Backspace" && !c.value && i) { e.preventDefault(); cells[i - 1].value = ""; cells[i - 1].classList.remove("full"); cells[i - 1].focus(); }
        else if (e.key === "ArrowLeft" && i) cells[i - 1].focus();
        else if (e.key === "ArrowRight" && i < 5) cells[i + 1].focus();
      };
      c.onpaste = e => { e.preventDefault(); spread(String((e.clipboardData || {}).getData ? e.clipboardData.getData("text") : "").replace(/\D/g, ""), i); };
      c.onfocus = () => c.select();
    });
    return {
      code, focus: () => cells[0].focus(),
      clear: () => { box.classList.remove("ok", "bad"); cells.forEach(c => { c.value = ""; c.classList.remove("full"); }); },
      fill: d => spread(String(d || "").replace(/\D/g, "").slice(0, 6), 0),   // SMS autofill / demo code — also fires onFull
      ok: () => { box.classList.add("ok"); cells.forEach(c => c.blur()); }
    };
  };

  /* ---------- toast ---------- */
  let tt;
  function toast(item) {
    let t = $("#toast");
    t.innerHTML = `<img src="${item.custom && item.custom.thumb ? item.custom.thumb : item.img}" alt=""><div><b>Added to bag</b><br><small>${esc(item.name)}</small></div><button type="button">View bag</button>`;
    $("button", t).onclick = openDrawer;
    t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 3200);
  }
  window.PP_TOAST = msg => { const t = $("#toast"); t.innerHTML = `<div>${msg}</div>`; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 3200); };

  /* ---------- layout chrome ---------- */
  const page = document.body.dataset.page || "";
  const navItems = [["/shop", "Framed Art", "shop"], ["/custom-photo-frames", "Custom Frames", "custom"], ["/gifts", "Gift Something Cool", "gifts"], ["/about", "Our Story", "about"]];
  /* "Framed Art" menu: by theme / by room / collections (rooms come from PP_ROOMS in data.js) */
  const ROOMS = window.PP_ROOMS || [];
  const menu = {
    theme: [...CATS.filter(c => c.id !== "custom" && (!window.PP_CAT_OPEN || PP_CAT_OPEN(c))).map(c => [catUrl(c), c.name, c.color]), ["/desi-wall-art", "Desi Edit", "#FF9EC7"], ["/custom-photo-frames", "Custom Photo Frames", "#FDE351"]],
    room: ROOMS.map(r => [roomUrl(r), r.name, r.color]),
    more: [["/shop", "All framed art"], ["/shop#new", "New in"], ["/shop#gift", "Gift picks"], ["/gifts", "Gift guide"], ["/sitemap", "All pages (sitemap)"]]
  };
  const mLink = ([h, n, c]) => `<a href="${h}">${c ? `<i style="--c:${c}"></i>` : ""}${esc(n)}</a>`;
  const mega = `<div class="mega" role="menu"><div class="mega-in">
      <div><h5>Shop by theme</h5>${menu.theme.map(mLink).join("")}</div>
      ${ROOMS.length ? `<div><h5>Shop by room</h5>${menu.room.map(mLink).join("")}</div>` : ""}
      <div><h5>Collections</h5>${menu.more.map(mLink).join("")}</div></div></div>`;
  const mnavSub = `<details class="msub"><summary>By theme</summary>${menu.theme.map(mLink).join("")}</details>
    ${ROOMS.length ? `<details class="msub"><summary>By room</summary>${menu.room.map(mLink).join("")}</details>` : ""}`;
  const header = `
  <div class="topbar">${I.sparkle}<div class="msgs"><span class="on">Big wall energy. Desi soul.</span><span>A4 framed art, ready to hang</span><span>Free shipping above ${money(C.freeShippingAbove)}</span></div>${I.sparkle}</div>
  <header class="header"><div class="wrap">
    <button class="icon-btn burger" id="burger" aria-label="Open menu">${I.menu}</button>
    <a href="/" class="logo" aria-label="PosterPanti home"><img src="assets/img/logo.webp" alt="PosterPanti" width="190" height="52"></a>
    <nav class="nav" aria-label="Main">${navItems.map(n => n[2] === "shop" ? `<div class="nav-dd"><a href="${n[0]}" data-nav="${n[2]}" aria-haspopup="true">${n[1]}<svg class="caret" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></a>${mega}</div>` : `<a href="${n[0]}" data-nav="${n[2]}">${n[1]}</a>`).join("")}</nav>
    <div class="search" role="search">${I.search}<label class="sr" for="q">Search</label><input id="q" type="search" placeholder="Search framed art, gifts, vibes..." autocomplete="off"><div class="search-results" id="sr"></div></div>
    <div class="acctdd" id="acctDD"><a class="icon-btn acct-link" href="/account" aria-label="Log in or create account" title="Log in / My account" aria-haspopup="true" aria-expanded="false">${I.user}<i class="acct-dot"></i></a>
      <div class="acctmenu" id="acctMenu" hidden>
        <div class="am-who" id="amWho">My account</div>
        <a href="/account#orders">My orders</a>
        <a href="/account#addresses">Saved addresses</a>
        <a href="/account#profile">Profile</a>
        <a href="/track">Track an order</a>
        <button type="button" id="amOut">Log out</button>
      </div></div>
    <button class="icon-btn" id="bagBtn" aria-label="Open bag">${I.bag}<span class="badge cart-count">0</span></button>
  </div></header>
  <div class="mnav" id="mnav"><div class="scrim"></div><div class="panel">
    <button class="icon-btn close" aria-label="Close menu">${I.close}</button>
    <a href="/"><img src="assets/img/logo.webp" alt="PosterPanti" style="height:40px;margin-bottom:18px"></a>
    ${navItems.map(n => `<a class="big" href="${n[0]}">${n[1]}</a>${n[2] === "shop" ? mnavSub : ""}`).join("")}
    <a class="big acct-link" href="/account"><span class="acct-txt">Log in / Sign up</span></a>
    <a class="big" href="/track">Track order</a>
    <a class="big" href="/contact">Contact</a>
    <button type="button" class="big mout" id="mOut" hidden>Log out</button>
    <div class="search" style="width:100%;margin-top:18px">${I.search}<input id="q2" type="search" placeholder="Search framed art..." aria-label="Search"></div>
  </div></div>`;
  const footer = `
  <div class="marquee" aria-hidden="true"><div class="track">${Array(2).fill(`<span>Framed art ${I.sparkle} A4 &amp; ready to hang ${I.sparkle} Custom photo frames ${I.sparkle} Desi soul ${I.sparkle} Big wall energy ${I.sparkle} Gifts that get hung up ${I.sparkle}</span>`).join("")}</div></div>
  <section class="newsband"><div class="wrap">
    <div><div class="eyebrow" style="letter-spacing:.08em">Good art. Fresh drops.</div><h2 class="display">Your inbox needs<br>a little art.</h2><p>New prints, festive drops and wall inspiration. Sign up for the good stuff.</p></div>
    <div class="newsright"><img src="assets/img/news-sticker.webp" alt="" class="nsticker" loading="lazy">
      <form class="news" id="newsForm"><label class="sr" for="nemail">Email</label><input id="nemail" type="email" placeholder="Your email address" required><button>Count me in ${I.arrow.replace("<svg",'<svg width="18" height="18"')}</button></form>
      <small>By subscribing you agree to receive marketing emails. Unsubscribe anytime.</small></div>
  </div></section>
  <footer class="footer"><div class="wrap">
    <div class="top">
      <div><a href="/" class="flogo"><img src="assets/img/logo.webp" alt="PosterPanti"></a>
        <p><b>Art with personality. Gifts with a story.</b><br>Designed and printed in India — find something that feels like you.</p>
        <div class="socials"><a href="https://instagram.com/${C.instagram}" aria-label="Instagram">${I.insta}</a><a href="https://wa.me/${C.whatsapp}" aria-label="WhatsApp">${I.whatsapp}</a><a href="/contact" aria-label="Contact">${I.mail}</a></div></div>
      <div><h4>Shop</h4><ul><li><a href="/shop">All framed art</a></li><li><a href="/quote-wall-art">Statement art</a></li><li><a href="/funny-wall-art">Funny wall art</a></li><li><a href="/abstract-wall-art">Abstract art</a></li><li><a href="/desi-wall-art">Desi edit</a></li><li><a href="/custom-photo-frames">Custom photo frames</a></li><li><a href="/gifts">Gift guide</a></li></ul></div>
      ${(window.PP_ROOMS || []).length ? `<div><h4>Shop by room</h4><ul>${PP_ROOMS.map(r => `<li><a href="${roomUrl(r)}">${esc(r.name)} wall art</a></li>`).join("")}</ul></div>` : ""}
      <div><h4>Need a hand?</h4><ul><li><a href="/contact">Contact us</a></li><li><a href="/about#faq">FAQs</a></li><li><a href="/account">My account</a></li><li><a href="/track">Track your order</a></li><li><a href="/shipping">Shipping &amp; delivery</a></li><li><a href="/returns">Returns, refunds &amp; cancellation</a></li><li><a href="/cart">Your bag</a></li></ul></div>
      <div><h4>The brand</h4><ul><li><a href="/about">Our story</a></li><li><a href="/privacy">Privacy policy</a></li><li><a href="/terms">Terms &amp; conditions</a></li><li><a href="https://instagram.com/${C.instagram}">Instagram @${C.instagram}</a></li></ul></div>
    </div>
    <div class="bottom"><span>© ${new Date().getFullYear()} ${esc(C.legalName || "PosterPanti")} · ${esc(C.address)}${C.gstin ? " · GSTIN " + esc(C.gstin) : ""}</span><span><a href="/sitemap">Sitemap</a> &nbsp;|&nbsp; India · English &nbsp;|&nbsp; <a href="#" id="toTop">Back to top ↑</a></span></div>
  </div><a href="/" class="wordmark" aria-label="PosterPanti home"><span class="wm-en" data-t="POSTER">POSTER</span><span class="wm-hi">पंती</span></a></footer>
  <div class="drawer" id="drawer" aria-hidden="true"><div class="scrim"></div><aside class="panel" role="dialog" aria-modal="true" aria-label="Your bag">
    <div class="dh"><h3>Your bag<span class="dn" id="dCount"></span></h3><button class="icon-btn" id="drawerClose" aria-label="Close bag">${I.close}</button></div>
    <div class="ship-meter dship" id="dShip"><span id="shipMsg"></span><div class="bar"><i id="shipBar"></i></div></div>
    <div class="dscroll"><div class="items" id="drawerItems"></div>
    <div class="dreco" id="dReco" hidden></div></div>
    <div class="df" id="drawerFoot">
      <div class="drow"><span>Subtotal</span><b id="drawerSub"></b></div>
      <div class="drow sm"><span>Shipping</span><span id="dShipLine"></span></div>
      <div class="drow big"><span>Total</span><span id="dTotal"></span></div>
      <button type="button" class="btn btn-blue btn-block" id="dGo">Checkout ${I.arrow}</button>
      <button type="button" class="dkeep" id="dKeep">Keep shopping</button>
      <div class="dtrust"><span>${I.shield}Secure checkout</span><span>${I.truck}Free over ${money(C.freeShippingAbove)}</span><span>${I.sparkle}Cash on delivery</span></div>
    </div>
  </aside></div>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`;

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer);
  /* show the account link only when OTP login is switched on */
  /* One /config call per page load. /confirm and /account wait on this promise instead of
     asking a second time. Resolves to the config, or null if it could not be reached. */
  if (!C.accountApi) { $$(".acct-link").forEach(a => a.hidden = true); window.PP_ACCOUNT_READY = Promise.resolve(null); }
  else window.PP_ACCOUNT_READY = fetch(C.accountApi + "/config", { credentials: "same-origin" }).then(r => r.json()).then(j => {
    if (!j || !j.ok) return null;
    if (j.loggedIn) {
      $$(".acct-link").forEach(a => { a.classList.add("in"); a.title = "My account"; a.setAttribute("aria-label", "My account"); });
      $$(".acct-txt").forEach(t => t.textContent = "My account");
      if ($("#mOut")) $("#mOut").hidden = false;
    }
    /* Which login doors are open changes only when the owner edits .env, so /confirm can draw
       its form from the last answer and stop showing a spinner. loggedIn is never cached. */
    store.set("pp_doors", { sms: !!j.sms, email: !!j.email, google: j.google || "", t: Date.now() });
    window.PP_ACCOUNT = j; document.dispatchEvent(new CustomEvent("account:ready", { detail: j }));
    return j;
  }).catch(() => null);
  const navMatch = () => $$("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === page));
  navMatch(); window.addEventListener("hashchange", navMatch);

  // topbar rotation
  let mi = 0;
  setInterval(() => { const msgs = $$(".topbar .msgs span"); if (!msgs.length) return; msgs[mi % msgs.length].classList.remove("on"); mi = (mi + 1) % msgs.length; msgs[mi].classList.add("on"); }, 3500);

  /* "Continue with Google" (Google Identity Services). el = container, cfg = /api/account/config, done(me) after login */
  window.PP_GOOGLE_BUTTON = (el, cfg, done, onErr) => {
    if (!el || !cfg || !cfg.google) return false;
    const go = () => {
      google.accounts.id.initialize({ client_id: cfg.google, ux_mode: "popup", cancel_on_tap_outside: true, callback: async r => {
        let j = {}; try { j = await (await fetch(C.accountApi + "/google", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json", "X-PP": "1" }, body: JSON.stringify({ credential: r.credential }) })).json(); } catch (_) {}
        if (!j.ok) return onErr ? onErr() : PP_TOAST("Google login didn't work. Please try again.");
        $$(".acct-link").forEach(a => { a.classList.add("in"); a.title = "My account"; }); $$(".acct-txt").forEach(t => t.textContent = "My account");
        if (window.PP_TRACK) PP_TRACK("login", { method: "google" });
        if (done) done(j.me);
      } });
      google.accounts.id.renderButton(el, { theme: "outline", size: "large", shape: "pill", text: "continue_with", width: Math.min(el.clientWidth || 360, 400), logo_alignment: "center" });
    };
    if (window.google && google.accounts) go();
    else { let sc = document.getElementById("gsi"); if (!sc) { sc = document.createElement("script"); sc.id = "gsi"; sc.src = "https://accounts.google.com/gsi/client"; sc.async = true; document.head.appendChild(sc); } sc.addEventListener("load", go); }
    return true;
  };

  /* site-wide offer: the coupon marked "Show on website" in Admin → Coupons */
  window.PP_APPLY_OFFER = code => { store.set("pp_coupon", code); PP_TOAST(`Code <b>${esc(code)}</b> saved — it'll be applied in your bag 🎉`); document.dispatchEvent(new CustomEvent("offer:apply", { detail: code })); };
  window.PP_OFFER_TEXT = o => `${esc(o.label)}${o.firstOnly ? " on your first order" : ""}${o.min ? ` above ${money(o.min)}` : ""}`;
  if (C.offerApi) fetch(C.offerApi).then(r => r.json()).then(j => {
    const o = j && j.offer; if (!o) return;
    window.PP_OFFER = o;
    const box = $(".topbar .msgs");
    $$(".topbar .msgs span").forEach(x => x.classList.remove("on"));
    box.insertAdjacentHTML("afterbegin", `<span class="on offer" role="button" tabindex="0">🏷&nbsp;${PP_OFFER_TEXT(o)} · code&nbsp;<b>${esc(o.code)}</b></span>`);
    mi = 0;
    const sp = $(".topbar .msgs .offer"); sp.onclick = () => PP_APPLY_OFFER(o.code); sp.onkeydown = e => { if (e.key === "Enter") PP_APPLY_OFFER(o.code); };
    document.dispatchEvent(new CustomEvent("offer:ready", { detail: o }));
  }).catch(() => {});

  /* Logging out should never mean hunting for the right page first: once logged in, the header
     icon opens a small menu on every page. Logged out it stays a plain link to /account. */
  const logout = async after => {
    try { await fetch(C.accountApi + "/logout", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json", "X-PP": "1" }, body: "{}" }); } catch (e) {}
    after();
  };
  const afterLogout = () => { if (/^\/account/.test(location.pathname)) location.href = "/"; else location.reload(); };
  const dd = $("#acctDD"), ddMenu = $("#acctMenu");
  const closeAcctMenu = () => { if (ddMenu && !ddMenu.hidden) { ddMenu.hidden = true; $(".acct-link", dd).setAttribute("aria-expanded", "false"); } };
  if (dd && ddMenu) {
    let whoLoaded = false;
    $(".acct-link", dd).addEventListener("click", e => {
      if (!(window.PP_ACCOUNT && PP_ACCOUNT.loggedIn)) return;   // not logged in — just follow the link
      e.preventDefault();
      ddMenu.hidden = !ddMenu.hidden;
      $(".acct-link", dd).setAttribute("aria-expanded", String(!ddMenu.hidden));
      if (ddMenu.hidden || whoLoaded) return;
      whoLoaded = true;   // only when the menu is actually opened: no extra request on every page
      fetch(C.accountApi + "/me", { credentials: "same-origin" }).then(r => r.json())
        .then(j => { if (j.ok) $("#amWho").textContent = j.me.phone ? "+91 " + j.me.phone : (j.me.email || "My account"); }).catch(() => {});
    });
    document.addEventListener("click", e => { if (!dd.contains(e.target)) closeAcctMenu(); });
    $("#amOut").onclick = () => logout(afterLogout);
  }
  if ($("#mOut")) $("#mOut").onclick = () => logout(afterLogout);

  // drawer
  function openDrawer() { $("#drawer").classList.add("open"); $("#drawer").setAttribute("aria-hidden", "false"); $("#toast").classList.remove("show"); }
  function closeDrawer() { $("#drawer").classList.remove("open"); $("#drawer").setAttribute("aria-hidden", "true"); }
  window.PP_OPEN_BAG = openDrawer;
  $("#bagBtn").onclick = openDrawer; $("#drawerClose").onclick = closeDrawer; $("#drawer .scrim").onclick = closeDrawer;
  $("#dKeep").onclick = closeDrawer;
  /* Checkout detours via /confirm only when OTP login is on and they are not verified yet.
     /confirm keeps its own guards, so a stale flag here can never strand anyone. */
  $("#dGo").onclick = () => {
    const P = window.PP_PAGES || { cart: "/cart", confirm: "/confirm" };
    const gate = window.PP_ACCOUNT && PP_ACCOUNT.enabled && !PP_ACCOUNT.loggedIn;
    location.href = gate ? P.confirm + "?next=" + encodeURIComponent(P.cart) : P.cart;
  };
  // mobile nav
  $("#burger").onclick = () => $("#mnav").classList.add("open");
  $$("#mnav .scrim, #mnav .close").forEach(b => b.onclick = () => $("#mnav").classList.remove("open"));
  $$("#mnav a").forEach(a => a.addEventListener("click", () => $("#mnav").classList.remove("open")));
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeDrawer(); closeAcctMenu(); $("#mnav").classList.remove("open"); $("#sr").classList.remove("open"); } });

  // newsletter
  $("#newsForm").addEventListener("submit", async e => {
    e.preventDefault(); const f = e.target, email = f.querySelector("input").value.trim();
    if (!C.subscribeApi) { window.PP_TOAST("Newsletter sign-up opens soon — follow us on Instagram meanwhile."); return; }
    try {
      const r = await fetch(C.subscribeApi, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      if (r.ok) { f.reset(); window.PP_TOAST("You're on the list! ✨"); } else window.PP_TOAST(r.status === 400 ? "Please check that email address." : "Couldn't sign you up right now. Try again later.");
    } catch (_) { window.PP_TOAST("Couldn't sign you up right now. Try again later."); }
  });
  $("#toTop").addEventListener("click", e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* ---------- search ---------- */
  const slug = s => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9ऀ-ॿ]+/g, "-").replace(/^-|-$/g, "");
  function find(q) {
    q = q.trim().toLowerCase(); if (!q) return [];
    return PRODUCTS.filter(p => (p.name + " " + p.desc + " " + cat(p.cat).name + " " + p.tags.join(" ")).toLowerCase().includes(q));
  }
  window.PP_FIND = find;
  const q = $("#q"), sr = $("#sr"); let hl = -1;
  q.addEventListener("input", () => {
    const r = find(q.value).slice(0, 6); hl = -1;
    sr.innerHTML = q.value.trim() ? (r.length ? r.map(p => `<a href="${purl(p.id)}"><img src="${p.img}" alt="">${esc(p.name)}</a>`).join("") + `<a href="/shop#search-${slug(q.value)}" style="justify-content:center;color:var(--blue)">See all results ${I.arrow.replace("<svg", '<svg width="16" height="16"')}</a>` : `<div class="none">No matches — try “chai”, “funny” or “birthday”.</div>`) : "";
    sr.classList.toggle("open", !!q.value.trim());
  });
  q.addEventListener("keydown", e => {
    const links = $$("a", sr);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); hl = (hl + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length; links.forEach((l, i) => l.classList.toggle("hl", i === hl)); }
    if (e.key === "Enter") { e.preventDefault(); if (hl >= 0 && links[hl]) location.href = links[hl].href; else if (q.value.trim()) location.href = "/shop#search-" + slug(q.value); }
  });
  document.addEventListener("click", e => { if (!e.target.closest(".search")) sr.classList.remove("open"); });
  $("#q2").addEventListener("keydown", e => { if (e.key === "Enter" && e.target.value.trim()) location.href = "/shop#search-" + slug(e.target.value); });

  /* ---------- reveal on scroll ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" }) : null;
  window.PP_REVEAL = () => $$(".rv:not(.in)").forEach(el => io ? io.observe(el) : el.classList.add("in"));

  window.PP_RECENT = {
    add(id) { const r = store.get("pp_recent", []).filter(x => x !== id); r.unshift(id); store.set("pp_recent", r.slice(0, 8)); },
    get(except) { return store.get("pp_recent", []).filter(x => x !== except).map(byId).filter(Boolean); }
  };
  /* ---------- analytics: our own (POST /api/ev, no cookies) + optional GA4 / Meta Pixel when their IDs are set in data.js ---------- */
  const TRACK = (() => {
    const off = !C.eventApi || store.get("pp_notrack", false) || (navigator.webdriver && !store.get("pp_track_test", false));
    const rid = () => Array.from(crypto.getRandomValues(new Uint8Array(9)), b => (b % 36).toString(36)).join("") + Date.now().toString(36);
    let vid = store.get("pp_vid", ""); if (!vid) { vid = rid(); store.set("pp_vid", vid); }
    let ss = {}; try { ss = JSON.parse(sessionStorage.getItem("pp_ss") || "{}"); } catch (_) {}
    if (!ss.s || Date.now() - (ss.t || 0) > 30 * 60e3) {   // new session after 30 min idle; remember where it came from
      const u = new URL(location.href), P = k => u.searchParams.get(k) || "";
      let ref = ""; try { ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : ""; } catch (_) {}
      if (ref === location.hostname.replace(/^www\./, "")) ref = "";
      const src = P("utm_source") || (P("gclid") ? "google-ads" : P("fbclid") ? (/instagram/.test(ref) ? "instagram" : "facebook") : "")
        || (/google\./.test(ref) ? "google" : /instagram/.test(ref) ? "instagram" : /facebook|fb\.com/.test(ref) ? "facebook" : /whatsapp|wa\.me/.test(ref) ? "whatsapp" : /youtube/.test(ref) ? "youtube" : /bing\./.test(ref) ? "bing" : /t\.co|twitter|x\.com/.test(ref) ? "twitter" : /pinterest/.test(ref) ? "pinterest" : ref);
      const w = Math.min(screen.width, innerWidth);
      ss = { s: rid(), c: { src: src || "", medium: P("utm_medium") || (P("gclid") ? "cpc" : P("fbclid") ? "paid-social" : ""), campaign: P("utm_campaign"), ref, device: w < 600 ? "mobile" : w < 1000 ? "tablet" : "desktop" } };
    }
    ss.t = Date.now(); try { sessionStorage.setItem("pp_ss", JSON.stringify(ss)); } catch (_) {}
    let q = [], timer;
    const flush = () => {
      clearTimeout(timer); if (!q.length || off) { q = []; return; }
      const body = JSON.stringify({ v: vid, s: ss.s, c: ss.c, e: q }); q = [];
      if (!(navigator.sendBeacon && navigator.sendBeacon(C.eventApi, body))) fetch(C.eventApi, { method: "POST", body, keepalive: true, headers: { "Content-Type": "text/plain" } }).catch(() => {});
    };
    addEventListener("pagehide", flush); document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flush(); });
    // third-party tags (only when an ID is set in data.js)
    if (!off && C.ga4Id) {
      const s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(C.ga4Id); document.head.appendChild(s);
      window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag("js", new Date()); gtag("config", C.ga4Id);
    }
    if (!off && C.metaPixelId) {
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
      fbq("init", C.metaPixelId); fbq("track", "PageView");
    }
    const GA = { view_item: "view_item", add_to_cart: "add_to_cart", begin_checkout: "begin_checkout", purchase: "purchase" };
    const FB = { view_item: "ViewContent", add_to_cart: "AddToCart", begin_checkout: "InitiateCheckout", purchase: "Purchase" };
    function track(n, d = {}) {
      if (off) return;
      q.push({ n, p: location.pathname.replace(/\/index\.html$/, "/"), i: d.id, q: d.qty, v: d.value, o: d.order });
      if (n === "purchase" || q.length >= 10) flush(); else { clearTimeout(timer); timer = setTimeout(flush, 4000); }
      const items = d.items || (d.id ? [{ item_id: d.id, item_name: d.name, price: d.price, quantity: d.qty || 1 }] : []);
      if (window.gtag && GA[n]) gtag("event", GA[n], { currency: "INR", value: d.value, transaction_id: d.order, items });
      if (window.fbq && FB[n]) fbq("track", FB[n], { currency: "INR", value: d.value, content_type: "product", content_ids: items.map(i => i.item_id), num_items: items.reduce((a, i) => a + (i.quantity || 1), 0) }, d.order ? { eventID: d.order } : undefined);
    }
    track("page_view");
    return track;
  })();
  window.PP_TRACK = TRACK;
  /* ?coupon=CODE on any link → remembered and applied at checkout */
  try { const cq = new URL(location.href).searchParams.get("coupon"); if (cq && /^[a-z0-9-]{3,20}$/i.test(cq)) { store.set("pp_coupon", cq.toUpperCase()); setTimeout(() => window.PP_TOAST && PP_TOAST(`Coupon <b>${esc(cq.toUpperCase())}</b> will be applied at checkout 🎉`), 600); } } catch (_) {}
  Object.assign(window, { PP_money: money, PP_esc: esc, PP_byId: byId, PP_cat: cat, PP_price: priceOf, PP_from: fromPrice, PP_store: store });
  document.addEventListener("DOMContentLoaded", () => { Cart.render(); window.PP_REVEAL(); });
  if (document.readyState !== "loading") { Cart.render(); window.PP_REVEAL(); }
})();
