/* =====================================================================
   v33 iPhone app
   The same Daftar, running inside the App Store app (Capacitor). Only what an
   iPhone app does differently lives here; the website and the Android app
   never run any of it.
   - Google / Apple sign-in opens Apple's own in-app browser, then closes itself
     once you're in (Google refuses to sign in inside an app's web view).
   - Print / PDF opens the iPhone's print sheet (print, or "Save to Files").
   - Excel / CSV files open the iPhone's share sheet instead of a download.
   - Light taps on the main buttons.
   ===================================================================== */
const IOS_APP = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform() && window.Capacitor.getPlatform && window.Capacitor.getPlatform() === "ios");
const NP = name => (IOS_APP && window.Capacitor.Plugins && window.Capacitor.Plugins[name]) || null;

if(IOS_APP){
  document.documentElement.classList.add("ios-app");

  /* sign-in: the page Google/Apple send people back to lives on the website, not inside the app */
  A.oauth = async (prov, el) => {
    prov = prov === "apple" ? "apple" : "google";
    if(el) el.disabled = true;
    const n = gNonce(); lsSet("oauthNonce", n); lsSet("oauthAt", Date.now());
    try{
      const site = (SITE || "https://daftarapp.co").replace(/\/+$/, "");
      const { data, error } = await sb.auth.signInWithOAuth({provider:prov, options:{
        redirectTo: site + "/app/auth.html?n=" + n, skipBrowserRedirect:true, queryParams: prov==="google" ? {prompt:"select_account"} : {}}});
      if(error || !data || !data.url) throw error || new Error("no url");
      try{ (window.dtrack||function(){})(prov + "_start_ios"); }catch(e){}
      googleWatch(); render();
      const B = NP("Browser");
      if(B) await B.open({ url:data.url, presentationStyle:"popover" });
      else location.href = data.url;
    }catch(e){ googleStop(); S.authMsg = t("gFail"); S.authMsgType = "err"; render(); }
  };
  /* once the sign-in arrives (or is cancelled), close the in-app browser */
  { const _stop = googleStop; googleStop = function(){
      try{ const B = NP("Browser"); if(B) B.close().catch(()=>{}); }catch(e){}
      return _stop.apply(this, arguments);
    }; }
  /* the sign-in sheet just closed (by itself after "تمام، دخلت", or by the person): look for the sign-in
     right away, a few times over the next seconds, instead of waiting for the app to be reopened */
  const oauthBurst = () => { if(!lsGet("oauthNonce","")) return;
    [0, 400, 1200, 2500, 5000, 8000].forEach(ms => setTimeout(() => { if(lsGet("oauthNonce","")) googleTake(); }, ms)); };
  try{ const B = NP("Browser");
    if(B && B.addListener){ B.addListener("browserFinished", oauthBurst); B.addListener("browserPageLoaded", oauthBurst); } }catch(e){}
  window.addEventListener("focus", oauthBurst);
  window.addEventListener("pageshow", oauthBurst);

  /* Print / PDF → the iPhone print sheet */
  window.print = function(){
    const P = NP("Printer");
    if(P) P.print({ name: document.title || "Daftar" }).catch(()=>{});
  };

  /* files Daftar makes (Excel, CSV) → write them, then the share sheet: Save to Files, WhatsApp, Mail… */
  /* remember the files Daftar makes, so they can be read back without fetch (the page's rules block fetching blob: links) */
  const iosBlobs = new Map();
  { const _make = URL.createObjectURL.bind(URL), _drop = URL.revokeObjectURL.bind(URL);
    URL.createObjectURL = o => { const u = _make(o); if(o instanceof Blob){ iosBlobs.set(u, o); if(iosBlobs.size > 20) iosBlobs.delete(iosBlobs.keys().next().value); } return u; };
    URL.revokeObjectURL = u => { setTimeout(() => iosBlobs.delete(u), 60e3); return _drop(u); }; }
  const iosSave = async (href, name) => {
    const FS = NP("Filesystem"), SH = NP("Share");
    if(!FS || !SH){ toast(t("eGeneric")); return; }
    try{
      let b64 = "";
      if(href.startsWith("data:")){
        const [head, body = ""] = href.split(",");
        b64 = /;base64/i.test(head) ? body : btoa(unescape(encodeURIComponent(decodeURIComponent(body))));
      } else {
        const blob = iosBlobs.get(href); if(!blob) throw new Error("file gone");
        b64 = await new Promise((ok, bad) => { const fr = new FileReader(); fr.onload = () => ok(String(fr.result).split(",")[1] || ""); fr.onerror = bad; fr.readAsDataURL(blob); });
      }
      const safe = String(name || "daftar").replace(/[\/\\:*?"<>|]+/g, "_").slice(0, 80) || "daftar";
      const w = await FS.writeFile({ path: safe, data: b64, directory: "CACHE" });
      await SH.share({ title: safe, files: [w.uri] });
    }catch(e){ if(!/cancel/i.test(String(e && (e.message || e)))) toast(t("eGeneric")); }
  };
  { const _click = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function(){
      if(this.hasAttribute("download") && /^(blob:|data:)/.test(this.href)){ iosSave(this.href, this.getAttribute("download") || this.download); return; }
      return _click.apply(this, arguments);
    }; }

  /* text sharing goes through the native share sheet too */
  { const _share = navigator.share ? navigator.share.bind(navigator) : null;
    try{
      navigator.share = async (d = {}) => {
        const SH = NP("Share");
        if(SH && !(d.files && d.files.length)){
          try{ await SH.share({ title: d.title, text: d.text, url: d.url }); return; }
          catch(e){ const err = new Error("cancelled"); err.name = "AbortError"; throw err; }
        }
        if(_share) return _share(d);
        throw new Error("share unavailable");
      };
    }catch(e){}
  }

  /* a light tap on the main buttons */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest(".btn.primary, .nav-i, .fab, .vx-fab, .qtile");
    if(!b) return;
    const H = NP("Haptics"); if(H) H.impact({ style: "LIGHT" }).catch(()=>{});
  }, true);
}
