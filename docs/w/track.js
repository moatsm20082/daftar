// Daftar · a driver or rep shares their location during a trip, from the same personal link.
// Only when the owner turned tracking on for this person, only between «ابدأ المشوار» and «خلّصت»,
// and only while this page is open: a point roughly every 30 seconds (or sooner after 150 m of movement).
(function(){
  const C = window.APP_CONFIG || {}, box = document.getElementById("trk");
  const tok = (location.hash || "").replace(/^#/, "");
  if(!box || !/^[A-Za-z0-9_-]{22,64}$/.test(tok) || !C.SUPABASE_URL) return;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const rpc = (fn, body) => fetch(`${C.SUPABASE_URL}/rest/v1/rpc/${fn}`, { method:"POST", headers:{ apikey:C.SUPABASE_ANON_KEY, Authorization:"Bearer "+C.SUPABASE_ANON_KEY, "Content-Type":"application/json" }, body:JSON.stringify(body) });
  const KEY = "dftrk:" + tok.slice(0, 10);
  const EVERY = 30000, MIN_GAP = 12000, MOVE_M = 150;
  let trip = null, watch = null, lock = null, busy = false, sending = false, msg = "", err = "", last = null, sentAt = 0, sentPos = null, pending = null, timer = null;

  const hm = iso => { try{ const d = new Date(iso); return String(d.getHours()).padStart(2,"0") + ":" + String(d.getMinutes()).padStart(2,"0"); }catch(e){ return ""; } };
  const km = n => (Math.round(Number(n || 0) * 10) / 10).toLocaleString("en-US");
  const dist = (a, b) => { const R = 6371000, r = x => x * Math.PI / 180, dLa = r(b.lat - a.lat), dLo = r(b.lng - a.lng);
    const h = Math.sin(dLa/2)**2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLo/2)**2; return 2 * R * Math.asin(Math.sqrt(h)); };
  const store = v => { try{ v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); }catch(e){} };

  function draw(){
    if(!trip){
      box.innerHTML = `<section class="pc trk">
        <h2>المشوار</h2>
        <p class="sub">لما تطلع على شغل، اكبس «ابدأ المشوار». موقعك بيوصل لصاحب الشغل لحد ما تكبس «خلّصت» بس.</p>
        ${err ? `<div class="done warn">${esc(err)}</div>` : msg ? `<div class="done">${esc(msg)}</div>` : ""}
        <button type="button" id="tStart" ${busy ? "disabled" : ""}>ابدأ المشوار</button>
      </section>`;
      document.getElementById("tStart").onclick = start;
      return;
    }
    const ago = last ? Math.max(0, Math.round((Date.now() - last) / 1000)) : null;
    box.innerHTML = `<section class="pc trk on">
      <h2><span class="live" aria-hidden="true"></span>المشوار شغّال</h2>
      <div class="st"><div><span>بدأ الساعة</span><b class="num">${esc(hm(trip.started_at))}</b></div><div><span>المسافة</span><b class="num">${km(trip.km)} كم</b></div></div>
      <p class="sub">${ago === null ? "عم نجيب موقعك…" : ago < 90 ? "موقعك عم يوصل ✓" : "ما في نت أو GPS هلّق، رح نكمّل لحالنا لما يرجع."}</p>
      ${err ? `<div class="done warn">${esc(err)}</div>` : ""}
      <p class="hint">خلّي هاي الصفحة مفتوحة. إذا سكّرتها أو قفلت الشاشة، الموقع بيوقف لحد ما ترجع تفتحها.</p>
      <button type="button" class="out" id="tStop" ${busy ? "disabled" : ""}>خلّصت المشوار</button>
    </section>`;
    document.getElementById("tStop").onclick = stop;
  }

  async function keepAwake(){ try{ if("wakeLock" in navigator && !lock && document.visibilityState === "visible"){ lock = await navigator.wakeLock.request("screen"); lock.addEventListener("release", () => { lock = null; }); } }catch(e){ lock = null; } }
  document.addEventListener("visibilitychange", () => { if(trip && document.visibilityState === "visible"){ keepAwake(); flush(true); } });

  async function send(p){
    try{
      const r = await rpc("staff_track_point", { p_token:tok, p_trip:trip.id, p_lat:p.lat, p_lng:p.lng, p_acc:p.acc, p_spd:p.spd });
      if(r.ok){ const j = await r.json(); if(j && j.ok){ trip.points = j.points; trip.km = j.km; last = Date.now(); err = ""; return true; } }
      const e = await r.text();
      if(/trip_closed|tracking_off/.test(e)){ end(/tracking_off/.test(e) ? "صاحب الشغل وقّف التتبع." : "المشوار انسكّر."); return false; }
    }catch(e){}
    return false;
  }
  async function flush(force){
    if(!trip || !pending || sending) return;
    const now = Date.now(), moved = sentPos ? dist(sentPos, pending) : Infinity;
    if(!force && now - sentAt < EVERY && !(moved >= MOVE_M && now - sentAt >= MIN_GAP)) return;
    const p = pending; sending = true;
    const okd = await send(p);
    sending = false;
    if(okd){ sentAt = Date.now(); sentPos = p; if(pending === p) pending = null; }
    if(trip) draw();
  }
  function watchOn(){
    if(!navigator.geolocation){ err = "تلفونك ما بيدعم تحديد الموقع."; draw(); return; }
    if(watch !== null) return;
    watch = navigator.geolocation.watchPosition(pos => {
      const c = pos.coords; pending = { lat:c.latitude, lng:c.longitude, acc:c.accuracy, spd:c.speed == null ? null : c.speed * 3.6 };
      if(err && /الموقع/.test(err)) err = "";
      flush(false);
    }, e => {
      if(e.code === 1){ err = "لازم تسمح بالموقع لهاي الصفحة من إعدادات المتصفح."; draw(); }
    }, { enableHighAccuracy:true, maximumAge:10000, timeout:30000 });
    clearInterval(timer); timer = setInterval(() => { flush(false); if(trip) draw(); }, 10000);
    keepAwake();
  }
  function end(reason){
    if(watch !== null && navigator.geolocation) navigator.geolocation.clearWatch(watch);
    watch = null; clearInterval(timer); timer = null; pending = null; sentPos = null; sentAt = 0; last = null;
    try{ if(lock) lock.release(); }catch(e){} lock = null;
    trip = null; store(null); msg = reason || ""; err = ""; draw();
  }

  async function start(){
    if(busy) return; busy = true; err = ""; msg = ""; draw();
    // ask for location first, so the trip only starts if it can actually be tracked
    const okLoc = await new Promise(res => {
      if(!navigator.geolocation) return res(false);
      navigator.geolocation.getCurrentPosition(p => { const c = p.coords; pending = { lat:c.latitude, lng:c.longitude, acc:c.accuracy, spd:c.speed == null ? null : c.speed * 3.6 }; res(true); },
        e => res(e.code === 1 ? false : true), { enableHighAccuracy:true, timeout:15000, maximumAge:30000 });
    });
    if(!okLoc){ busy = false; err = "لازم تسمح بالموقع عشان يبدأ المشوار. افتح إعدادات المتصفح واسمح بالموقع لهاي الصفحة."; draw(); return; }
    try{
      const r = await rpc("staff_track_start", { p_token:tok });
      if(!r.ok){ busy = false; const e = await r.text(); err = /tracking_off/.test(e) ? "صاحب الشغل ما فعّل التتبع إلك." : "ما زبط. جرّب كمان مرة."; draw(); return; }
      trip = await r.json(); store(trip.id);
    }catch(e){ busy = false; err = "في مشكلة بالنت. جرّب كمان مرة."; draw(); return; }
    busy = false; draw(); watchOn(); flush(true);
  }
  async function stop(){
    if(!trip || busy) return; busy = true; draw();
    await flush(true);
    const id = trip.id; let res = null;
    try{ const r = await rpc("staff_track_stop", { p_token:tok, p_trip:id }); res = r.ok ? await r.json() : null; }catch(e){}
    busy = false;
    if(!res){ err = "ما زبط. تأكد من النت وجرّب كمان مرة."; draw(); return; }
    end(`خلص المشوار ✓ ${km(res.km)} كم`);
  }

  rpc("staff_track_state", { p_token:tok }).then(r => r.ok ? r.json() : null).then(j => {
    if(!j || !j.enabled){ store(null); return; }
    if(j.trip){ trip = j.trip; store(trip.id); draw(); watchOn(); }
    else draw();
  }).catch(() => {});
})();
