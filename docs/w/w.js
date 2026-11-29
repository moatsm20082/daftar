// Daftar · a worker records their own attendance from their phone, with a personal link.
// The time comes from the server; the location only if the worker allows it.
(function(){
  const C = window.APP_CONFIG || {}, el = document.getElementById("app");
  const tok = (location.hash || "").replace(/^#/, "");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const rpc = (fn, body) => fetch(`${C.SUPABASE_URL}/rest/v1/rpc/${fn}`, { method:"POST", headers:{ apikey:C.SUPABASE_ANON_KEY, Authorization:"Bearer "+C.SUPABASE_ANON_KEY, "Content-Type":"application/json" }, body:JSON.stringify(body) });
  const fail = t => { el.innerHTML = `<div class="msg"><b>${esc(t)}</b></div>`; };
  if(!/^[A-Za-z0-9_-]{22,64}$/.test(tok)) return fail("الرابط مش صحيح. اطلب رابط جديد من صاحب الشغل.");
  let info = null, busy = false, note = "";
  const where = () => new Promise(res => {
    if(!navigator.geolocation) return res(null);
    navigator.geolocation.getCurrentPosition(p => res(p.coords), () => res(null), { enableHighAccuracy:true, timeout:9000, maximumAge:60000 });
  });
  function draw(){
    const i = info, marked = !!i.status && i.status !== "present", inDone = !!i.in, outDone = !!i.out;
    el.innerHTML = `<section class="pc">
      <span class="sub">${esc(i.co||"")}</span><h1>${esc(i.name||"")}</h1><span class="sub num">${esc(i.date||"")}</span>
      <div class="st"><div><span>وصلت</span><b class="num">${esc(i.in || "—")}</b></div><div><span>روّحت</span><b class="num">${esc(i.out || "—")}</b></div></div>
      ${marked ? `<div class="done warn">صاحب الشغل سجّل يومك اليوم، فما بتقدر تسجّل من التلفون. احكي معه إذا في غلط.</div>` : note ? `<div class="done">${esc(note)}</div>` : ""}
      <div class="two"><button type="button" id="bIn" ${busy || inDone || marked ? "disabled" : ""}>وصلت</button><button type="button" class="out" id="bOut" ${busy || !inDone || outDone || marked ? "disabled" : ""}>روّحت</button></div>
      <p class="sub">الوقت بينسجّل من السيرفر. إذا سمحت بالموقع، صاحب الشغل بيشوف إنك بالمكان.</p>
    </section><p class="foot"><a href="https://daftarapp.co/">دفتر</a></p>`;
    document.getElementById("bIn").onclick = () => go("in");
    document.getElementById("bOut").onclick = () => go("out");
  }
  async function go(kind){
    if(busy) return; busy = true; note = "عم بسجّل…"; draw();
    const c = await where();
    try{
      const r = await rpc("staff_punch", { p_token:tok, p_kind:kind, p_lat:c ? c.latitude : null, p_lng:c ? c.longitude : null, p_acc:c ? c.accuracy : null });
      const j = r.ok ? await r.json() : null, e = r.ok ? "" : await r.text();
      if(/day_marked/.test(e)){ info.status = "marked"; note = ""; }
      else if(!j || !j.ok){ note = "ما انسجّل. جرّب كمان مرة."; }
      else { info.in = j.in; info.out = j.out; info.status = "present"; note = kind === "in" ? `انسجّل وصولك الساعة ${j.in} ✓` : `انسجّل روحتك الساعة ${j.out} ✓`; if(!c) note += " (بدون موقع)"; }
    }catch(e){ note = "في مشكلة بالنت. جرّب كمان مرة."; }
    busy = false; draw();
  }
  rpc("staff_punch_info", { p_token:tok }).then(r => r.ok ? r.json() : null).then(j => {
    if(!j) return fail("الرابط ما عاد شغّال. اطلب رابط جديد من صاحب الشغل.");
    info = j; draw();
  }).catch(() => fail("في مشكلة بالنت. جرّب كمان مرة."));
})();
