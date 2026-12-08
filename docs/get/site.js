/* Daftar public site: the nav, store buttons in the visitor's order, videos, and the assistant (loaded on demand). */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const EN = document.documentElement.lang === "en", L = (ar, en) => (EN ? en : ar);
  /* the app opens in the language the visitor chose here */
  try { if (EN) localStorage.setItem("lang", "en"); } catch (e) {}
  document.querySelectorAll("[data-lang]").forEach((a) => a.addEventListener("click", () => { try { localStorage.setItem("lang", a.dataset.lang); } catch (e) {} }));
  const T = (e) => { try { (window.dtrack || function () {})(e); } catch (x) {} };
  const ua = navigator.userAgent || "";
  const isIos = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1), isAndroid = /Android/.test(ua);
  const toast = (msg) => { const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); };

  /* nav turns solid once the hero is behind us */
  const nav = $("#nav"), hero = $(".hero");
  if (nav && hero && "IntersectionObserver" in window) new IntersectionObserver(([e]) => { nav.classList.toggle("solid", !e.isIntersecting); document.body.classList.toggle("at-hero", e.isIntersecting); }, { rootMargin: "-72px 0px 0px 0px" }).observe(hero);

  /* the visitor's own device comes first */
  const os = isIos ? "ios" : isAndroid ? "android" : "pc";
  const mine = $(`.stores .store[data-os="${os}"]`); if (mine) mine.parentNode.prepend(mine);
  /* the App Store badge comes from Apple; if it can't load, a plain "App Store" label shows instead */
  $$("img.store__apple").forEach((im) => { const bad = () => im.parentNode.classList.add("no-img"); if (im.complete && !im.naturalWidth) bad(); else im.addEventListener("error", bad); });
  

  /* videos in a modal (nothing downloads until someone presses play) */
  const VIDS = { film: ["daftar", false], move: ["how-move", false] };
  const modal = $("#vidModal"), box = $("#vidBox"), vid = $("#vidEl"); let lastFocus = null;
  function openVid(k) {
    const v = VIDS[k]; if (!v || !modal) return; lastFocus = document.activeElement;
    box.classList.toggle("tall", v[1]); vid.poster = k === "film" ? "/get/media/poster.jpg" : `/get/media/${v[0]}.jpg`; vid.src = `/get/media/${v[0]}.mp4`;
    modal.hidden = false; document.body.style.overflow = "hidden"; $(".modal__x", modal).focus(); vid.play().catch(() => {}); T("video_play");
  }
  function closeVid() { vid.pause(); vid.removeAttribute("src"); vid.load(); modal.hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  $$("[data-video]").forEach((b) => b.addEventListener("click", () => openVid(b.dataset.video)));
  if (modal) $$("[data-close]", modal).forEach((b) => b.addEventListener("click", closeVid));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal && !modal.hidden) closeVid(); });
  $$("[data-track]").forEach((a) => a.addEventListener("click", () => T(a.dataset.track)));

  /* things the owner fills in later (site-data.json): WhatsApp number and real customer reviews; plus a live company count */
  const fmt = (n) => n.toLocaleString(EN ? "en-US" : "ar-JO-u-nu-latn");
  fetch("/get/site-data.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : null)).then((d) => {
    if (!d) return;
    const num = String(d.whatsapp || "").replace(/\D/g, "");
    if (num.length >= 9) { const url = "https://wa.me/" + num; const wl = $("#waLink"); if (wl) { wl.href = url; $("#waBox").hidden = false; } const f = $("#waFoot"); if (f) { f.href = url; f.hidden = false; } }
    const revs = (Array.isArray(d.reviews) ? d.reviews : []).filter((r) => r && (EN ? r.text_en || r.text : r.text) && r.name).slice(0, 6);
    if (revs.length) {
      const list = $("#revList");
      revs.forEach((r) => { const f = document.createElement("figure"); f.className = "rev"; const q = document.createElement("blockquote"); q.textContent = EN ? r.text_en || r.text : r.text;
        const c = document.createElement("figcaption"); const b = document.createElement("b"); b.textContent = r.name; c.appendChild(b); const biz = EN ? r.biz_en || r.biz : r.biz; if (biz) { const sp = document.createElement("span"); sp.textContent = biz; c.appendChild(sp); }
        f.append(q, c); list.appendChild(f); });
      $("#reviews").hidden = false;
    }
  }).catch(() => {});


  /* numbers: the company count is live (never below the number printed in the page); all of them count up once on screen */
  const counted = new WeakSet();
  function countUp(el, to) {
    if (counted.has(el) || to < 0) return; counted.add(el);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || to === 0) { el.textContent = fmt(to); return; }
    const t0 = performance.now(), dur = 1400;
    const step = (now) => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(Math.round(to * e)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  const target = (el) => +(el.dataset.live || el.dataset.base || el.dataset.count || 0);
  const nums = $$("[data-count],[data-stat]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { countUp(e.target, target(e.target)); io.unobserve(e.target); } }), { threshold: 0.4 });
    nums.forEach((el) => io.observe(el));
  }
  const CFG = window.APP_CONFIG || {};
  if (CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY && !/YOUR-/.test(CFG.SUPABASE_URL))
    fetch(CFG.SUPABASE_URL + "/rest/v1/rpc/public_stats", { method: "POST", headers: { apikey: CFG.SUPABASE_ANON_KEY, Authorization: "Bearer " + CFG.SUPABASE_ANON_KEY, "Content-Type": "application/json" }, body: "{}" })
      .then((r) => (r.ok ? r.json() : null)).then((j) => {
        const n = j && +j.companies; if (!n) return;
        $$('[data-stat="companies"]').forEach((el) => { const v = Math.max(n, +el.dataset.base || 0); el.dataset.live = v; if (counted.has(el)) el.textContent = fmt(v); });
      }).catch(() => {});


  /* Apple-style motion on the homepage: sections ease in as they scroll into view; the product shot grows slightly as you scroll */
  if (document.body.classList.contains("home") && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const groups = ".h-bento,.h-roles__grid,.h-sec__grid,.h-int__grid,.h-how__list,.h-tools__grid,.h-stats__grid,.faq__list";
    const items = [];
    $$("main > section:not(.h-hero) .wrap > *").forEach((el) => { if (el.matches(groups)) Array.from(el.children).forEach((c, i) => { c.style.transitionDelay = Math.min(i, 7) * 60 + "ms"; items.push(c); }); else items.push(el); });
    document.documentElement.classList.add("rv-on");
    const rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    items.forEach((el) => { el.classList.add("rv"); rio.observe(el); });
    const stage = $(".h-stage");
    if (stage) { let ticking = false; const upd = () => { ticking = false; const k = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.6))); stage.style.setProperty("--s", (0.94 + 0.06 * k).toFixed(4)); };
      upd(); addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true }); }
  }

  /* the assistant: its code and answers load only when someone opens it */
  const ask = $("#askBtn"); let loading = null;
  function loadChat() {
    if (window.DaftarChat) return Promise.resolve();
    const load = (src) => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
    if (!loading) loading = (EN ? load("/get/chat-en.js?v=2") : Promise.resolve()).then(() => load("/get/chat.js?v=4"));
    return loading;
  }
  ask.addEventListener("click", () => { loadChat().then(() => { window.DaftarChat.open(ask); T("chat_open"); }).catch(() => toast(L("ما قدرنا نفتح المساعد. راسلنا على daftarapp.jo@gmail.com", "Couldn't open the assistant. Email daftarapp.jo@gmail.com"))); });
})();
