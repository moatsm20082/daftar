/* =====================================================================
   v38
   - «تتبع المشاوير»: drivers and reps share their location during a trip from their own «دوامي» link
     (daftarapp.co/w/#…). The owner turns it on per person, and sees where everyone is and each trip's route on a map.
     Nothing is tracked outside a trip. Map: OpenStreetMap through Leaflet (vendor/leaflet), loaded only on this page.
   - The support chat keeps your place: a background refresh no longer pulls you down while you read older messages.
   ===================================================================== */
Object.assign(L, {
  tkT:["تتبع المشاوير","Trip tracking"], tkSub:["وين الشوفيرية والمندوبين هلّق، ومسار كل مشوار.","Where your drivers and reps are now, and each trip's route."],
  mrTk:["تتبع المشاوير","Trip tracking"], mrTkS:["الشوفيرية على الخريطة","Drivers on the map"],
  tkOn:["تتبع الموقع وقت المشوار","Track location during trips"],
  tkOnSub:["لما يكبس «ابدأ المشوار» من رابط الدوام، موقعه بيوصلك كل ٣٠ ثانية تقريباً لحد ما يكبس «خلّصت». ما في تتبع غير هيك.","When they tap “Start trip” on their attendance link, you get their location about every 30 seconds until they tap “Done”. Nothing is tracked otherwise."],
  tkOnSaved:["صار التتبع شغّال لـ {x}. ابعتله رابط الدوام.","Tracking is on for {x}. Send them their attendance link."], tkOffSaved:["وقّفنا التتبع لـ {x}.","Tracking is off for {x}."],
  tkLive:["شغّال هلّق","Live now"], tkEnded:["خلص","Ended"], tkStale:["ما في إشارة","No signal"],
  tkFrom:["من {a}","From {a}"], tkTo:["لـ {b}","to {b}"], tkKm:["{x} كم","{x} km"], tkAgo:["آخر تحديث {x}","Updated {x}"],
  tkNow:["هلّق","just now"], tkMin:["قبل {x} د","{x} min ago"], tkHr:["قبل {x} س","{x} h ago"],
  tkRoute:["المسار","Route"], tkGmaps:["افتح بخرائط جوجل","Open in Google Maps"],
  tkNone:["ما في مشاوير بهاليوم.","No trips on this day."], tkPeople:["مين عليه تتبع","Who is tracked"],
  tkPeopleSub:["فعّل التتبع للي بيطلعوا مشاوير بس: شوفير، مندوب، فني بيلف على الزباين.","Turn it on only for people who go out on trips: drivers, reps, field technicians."],
  tkLink:["رابط الدوام","Attendance link"], tkMapErr:["الخريطة ما فتحت. تأكد من النت.","The map didn't load. Check your connection."],
  tkLoading:["عم نجيب المشاوير…","Loading trips…"], tkRefresh:["حدّث","Refresh"], tkNoStaff:["ضيف موظفين أول، بعدين فعّل التتبع للي بدك ياه.","Add staff first, then turn tracking on for the ones you need."],
  tkPts:["{x} نقطة","{x} points"],
});
ICON.pin = '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>';

const TK = { day:null, data:null, sel:null, route:null, map:null, lay:null, timer:null, lib:null, busy:false };
const tkTracked = () => (S.staff||[]).filter(s=>s.track && s.active!==false);
const tkCan = () => !window.DEMO_MODE && typeof pmAny==="function" && pmAny(["attend","hr"], 1);
const tkShow = () => tkCan() && (ST().type==="logistics" || tkTracked().length > 0);
const tkName = id => { const s = staffById(id); return s ? s.name : "—"; };
const tkHM = iso => { if(!iso) return ""; const d = new Date(iso); return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0"); };
const tkAgo = iso => { if(!iso) return ""; const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000); return m < 1 ? t("tkNow") : m < 60 ? t("tkMin",{x:m}) : t("tkHr",{x:Math.round(m/60)}); };
const tkKm = n => (Math.round(Number(n||0)*10)/10).toLocaleString("en-US");
const tkColor = i => ["#2F55FF","#E5484D","#12A150","#F5A524","#7E57C2","#0091AE","#D6409F","#6B7280"][i % 8];

/* Leaflet, only when the map page opens. The app's own strings are a top-level `L`; Leaflet lives on window.leaflet. */
function tkLib(){
  if(window.leaflet && window.leaflet.map) return Promise.resolve(window.leaflet);
  if(TK.lib) return TK.lib;
  TK.lib = new Promise((res, rej) => {
    if(!document.getElementById("lfCss")){ const l = document.createElement("link"); l.id = "lfCss"; l.rel = "stylesheet"; l.href = "vendor/leaflet/leaflet.css"; document.head.appendChild(l); }
    const s = document.createElement("script"); s.src = "vendor/leaflet/leaflet.js";
    s.onload = () => window.leaflet && window.leaflet.map ? res(window.leaflet) : rej(new Error("no leaflet"));
    s.onerror = () => { TK.lib = null; rej(new Error("load")); };
    document.head.appendChild(s);
  });
  return TK.lib;
}

async function tkLoad(quiet){
  if(TK.busy) return; TK.busy = true;
  try{
    const { data, error } = await sb.rpc("track_live", { p_day: TK.day && TK.day!==today() ? TK.day : null });
    if(!error) TK.data = data;
    if(TK.sel && !(TK.data && (TK.data.trips||[]).some(x=>x.id===TK.sel))){ TK.sel = null; TK.route = null; }
    if(TK.sel){ const r = await sb.rpc("track_route", { p_trip:TK.sel }); if(!r.error) TK.route = r.data || []; }
  }catch(e){}
  TK.busy = false;
  if(S.view!=="track") return;
  if(quiet){ const box = document.getElementById("tkList"); if(box){ box.innerHTML = tkListHtml(); tkDraw(); return; } }
  render();
}

function tkListHtml(){
  const trips = (TK.data && TK.data.trips) || [];
  if(!TK.data) return `<div class="panel empty"><b>${t("tkLoading")}</b></div>`;
  if(!trips.length) return `<div class="panel empty">${icon("route","big")}<span>${t("tkNone")}</span></div>`;
  const ids = [...new Set(trips.map(x=>x.staff_id))];
  return `<div class="list">${trips.map(x=>{
    const c = tkColor(ids.indexOf(x.staff_id)), lastAt = x.last ? x.last.at : x.last_at;
    const stale = x.live && lastAt && Date.now() - new Date(lastAt).getTime() > 5*60000;
    const pill = x.live ? (stale ? `<span class="pill warn">${t("tkStale")}</span>` : `<span class="pill good"><i class="tk-dot"></i>${t("tkLive")}</span>`) : `<span class="pill">${t("tkEnded")}</span>`;
    const span = t("tkFrom",{a:tkHM(x.started_at)}) + (x.ended_at ? " " + t("tkTo",{b:tkHM(x.ended_at)}) : "");
    const g = x.last ? `https://www.google.com/maps?q=${x.last.lat},${x.last.lng}` : "";
    return `<div class="row static tk-row ${TK.sel===x.id?"on":""}"><span class="tk-sw" style="background:${c}"></span><div class="m"><b>${esc(tkName(x.staff_id))}</b>
      <span class="sub"><span class="num">${esc(span)}</span> · <span class="num">${t("tkKm",{x:tkKm(x.km)})}</span>${lastAt?` · ${esc(t("tkAgo",{x:tkAgo(lastAt)}))}`:""}</span></div>${pill}
      <div class="tk-acts"><button type="button" class="btn sm ${TK.sel===x.id?"primary":""}" data-act="tkRoute" data-id="${esc(x.id)}">${icon("route")}${t("tkRoute")}</button>${g?`<a class="btn sm ghost" href="${g}" target="_blank" rel="noopener">${icon("pin")}${t("tkGmaps")}</a>`:""}</div></div>`;
  }).join("")}</div>`;
}

function viewTrack(){
  const d = TK.day || today(), isToday = d===today();
  const prev = LANG==="en" ? "chevE" : "chevS", next = LANG==="en" ? "chevS" : "chevE";
  let h = pageHead(t("tkT"), t("tkSub"), `<button class="btn" data-act="tkRefresh">${icon("repeat")}${t("tkRefresh")}</button>`);
  h += `<div class="daybar"><button class="iconbtn" data-act="tkDay" data-id="-1" aria-label="${t("prevDay")}">${icon(prev)}</button>
    <div class="d"><b>${isToday?t("today")+" · ":""}${fdate(d)}</b>${isToday?"":`<button class="linkbtn" data-act="tkDay" data-id="0">${t("backToday")}</button>`}</div>
    <button class="iconbtn" data-act="tkDay" data-id="1" aria-label="${t("nextDay")}" ${isToday?"disabled":""}>${icon(next)}</button></div>`;
  h += `<div class="panel tk-mapbox"><div id="tkMap" class="tk-map" role="img" aria-label="${esc(t("tkT"))}"></div></div>`;
  h += `<div class="panel" id="tkList">${tkListHtml()}</div>`;
  // people
  const staff = (S.staff||[]).filter(s=>s.active!==false);
  h += `<div class="panel"><div class="whead"><div class="col"><b>${icon("users")}${t("tkPeople")}</b><span class="sub">${t("tkPeopleSub")}</span></div></div>`;
  h += staff.length ? `<div class="list">${staff.map(s=>`<div class="row static"><div class="m"><b>${esc(s.name)}</b>${s.role?`<span class="sub">${esc(s.role)}</span>`:""}</div>
      ${canWrite("staff") ? `<label class="switch"><input type="checkbox" data-act="tkToggle" data-id="${esc(s.id)}" ${s.track?"checked":""}><span>${t("tkOn")}</span></label>` : (s.track?`<span class="pill good">${t("tkOn")}</span>`:"")}
      ${s.track && canWrite("staff") ? `<button type="button" class="btn sm ghost" data-act="punchLink" data-id="${esc(s.id)}">${icon("link")}${t("tkLink")}</button>` : ""}</div>`).join("")}</div>`
    : `<span class="hint">${t("tkNoStaff")}</span>`;
  h += `</div>`;
  return h;
}

async function tkDraw(){
  const el = document.getElementById("tkMap"); if(!el) return;
  let Lf; try{ Lf = await tkLib(); }catch(e){ el.innerHTML = `<div class="tk-err">${t("tkMapErr")}</div>`; return; }
  if(!document.body.contains(el)) return;
  if(!TK.map || TK.map.getContainer() !== el){
    try{ if(TK.map) TK.map.remove(); }catch(e){}
    TK.map = Lf.map(el, { zoomControl:true, attributionControl:true }).setView([31.95, 35.91], 11);
    Lf.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom:19, referrerPolicy:"strict-origin-when-cross-origin",
      attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' }).addTo(TK.map);
    TK.lay = Lf.layerGroup().addTo(TK.map); TK.fitted = false;
  }
  TK.lay.clearLayers();
  const trips = (TK.data && TK.data.trips) || [], ids = [...new Set(trips.map(x=>x.staff_id))], pts = [];
  if(TK.sel && TK.route && TK.route.length){
    const tr = trips.find(x=>x.id===TK.sel), c = tkColor(ids.indexOf(tr ? tr.staff_id : ""));
    const line = TK.route.map(p=>[p[0], p[1]]);
    Lf.polyline(line, { color:c, weight:5, opacity:.85 }).addTo(TK.lay);
    Lf.circleMarker(line[0], { radius:6, color:"#fff", weight:2, fillColor:c, fillOpacity:1 }).addTo(TK.lay);
    line.forEach(p=>pts.push(p));
  }
  // one marker per person: their latest point
  const latest = {};
  trips.forEach(x=>{ if(x.last && (!latest[x.staff_id] || new Date(x.last.at) > new Date(latest[x.staff_id].last.at))) latest[x.staff_id] = x; });
  Object.values(latest).forEach(x=>{
    const c = tkColor(ids.indexOf(x.staff_id)), nm = tkName(x.staff_id);
    const icn = Lf.divIcon({ className:"tk-pin", html:`<span style="background:${c}">${esc((nm||"?").trim().charAt(0))}</span>${x.live?'<i></i>':""}`, iconSize:[34,34], iconAnchor:[17,17] });
    Lf.marker([x.last.lat, x.last.lng], { icon:icn, title:nm, keyboard:false })
      .bindTooltip(`${esc(nm)} · ${esc(tkAgo(x.last.at))}`, { direction:"top", offset:[0,-16] }).addTo(TK.lay)
      .on("click", () => A.tkRoute(x.id));
    pts.push([x.last.lat, x.last.lng]);
  });
  if(pts.length && (!TK.fitted || TK.refit)){ TK.map.fitBounds(pts, { padding:[36,36], maxZoom:15 }); TK.fitted = true; TK.refit = false; }
  setTimeout(()=>{ try{ TK.map.invalidateSize(); }catch(e){} }, 60);
}

function tkTick(){
  clearInterval(TK.timer);
  TK.timer = setInterval(() => {
    if(S.view!=="track"){ clearInterval(TK.timer); TK.timer = null; return; }
    if(document.visibilityState==="visible" && (!TK.day || TK.day===today())) tkLoad(true);
  }, 30000);
}

Object.assign(A, {
  track: () => { closeSheet(); S.v30 = "more"; S.view = "track"; TK.data = null; TK.sel = null; TK.route = null; TK.day = null; scrollTo(0,0); render(); tkLoad(); tkTick(); },
  tkRefresh: () => tkLoad(),
  tkDay: d => { const n = Number(d); if(n===0) TK.day = null; else { const base = new Date((TK.day||today()) + "T12:00:00"); base.setDate(base.getDate() + n); const iso = base.toISOString().slice(0,10); TK.day = iso >= today() ? null : iso; }
    TK.data = null; TK.sel = null; TK.route = null; TK.refit = true; render(); tkLoad(); },
  tkRoute: async id => { if(TK.sel===id){ TK.sel = null; TK.route = null; TK.refit = true; }
    else { TK.sel = id; TK.refit = true; try{ const r = await sb.rpc("track_route", { p_trip:id }); TK.route = r.error ? [] : (r.data || []); }catch(e){ TK.route = []; } }
    const box = document.getElementById("tkList"); if(box) box.innerHTML = tkListHtml(); tkDraw();
    const m = document.getElementById("tkMap"); if(m && m.getBoundingClientRect().top < 0) m.scrollIntoView({block:"start", behavior:"smooth"}); },
  tkToggle: async (id, el) => { const s = staffById(id); if(!s || !canWrite("staff")) return;
    const on = !s.track, ok = await save("staff", id, {...strip(s), track:on}, true);
    if(ok){ s.track = on; toast(t(on?"tkOnSaved":"tkOffSaved", {x:s.name}));
      if(on && !s.punch && typeof A.punchLink==="function") A.punchLink(id); else render(); }
    else setTimeout(() => { if(el) el.checked = !!s.track; }, 0); },
});

/* the More page gets a tile; the page itself plugs into home/back like «خطوط السير» */
{ const _vh = viewHome; viewHome = function(){ if(S.view==="track") return viewTrack(); return _vh.apply(this, arguments); }; }
{ const _cur = v30Cur; v30Cur = function(){ if(S.view==="track") return "more"; return _cur.apply(this, arguments); }; }
{ const _vm = viewMore; viewMore = function(){ let h = _vm.apply(this, arguments);
    try{ if(tkShow()){ const tl = `<button type="button" class="mtile" data-act="track">${icon("pin")}<span><b>${esc(t("mrTk"))}</b><small>${esc(t("mrTkS"))}</small></span></button>`;
      let i = 0; h = h.replace(/<\/div><\/section>/g, m => { i++; return i===2 ? tl + m : m; }); } }catch(e){}
    return h; }; }
{ const _r = render; render = function(){ const r = _r.apply(this, arguments);
    try{ if(S.screen==="app" && S.view==="track") tkDraw(); else if(TK.map && !document.getElementById("tkMap")){ TK.map.remove(); TK.map = null; } }catch(e){}
    return r; }; }

/* the attendance-link sheet gets the tracking switch (any sector, any person the owner picks) */
{ const _pk = pkSheet; pkSheet = function(id){ const r = _pk.apply(this, arguments);
    try{ const s = staffById(id), box = document.querySelector("#sheet .il-link");
      if(s && box && canWrite("staff") && !window.DEMO_MODE && !document.getElementById("tkSw"))
        box.insertAdjacentHTML("afterend", `<div class="tk-sw-box" id="tkSw"><label class="switch"><input type="checkbox" data-act="tkTogglePk" data-id="${esc(id)}" ${s.track?"checked":""}><span>${t("tkOn")}</span></label><p class="hint">${t("tkOnSub")}</p></div>`);
    }catch(e){}
    return r; }; }
A.tkTogglePk = async (id, el) => { const s = staffById(id); if(!s) return; const on = !s.track;
  if(await save("staff", id, {...strip(s), track:on}, true)){ s.track = on; toast(t(on?"tkOnSaved":"tkOffSaved", {x:s.name})); }
  setTimeout(() => { if(el) el.checked = !!s.track; }, 0); };

/* support chat: a background refresh keeps your place while you read older messages */
{ const _rc = renderChat; renderChat = function(){
    const m0 = document.getElementById("msgs"), keep = m0 && (m0.scrollHeight - m0.scrollTop - m0.clientHeight > 60) ? m0.scrollTop : null, tid = S.chat && S.chat.tid;
    const r = _rc.apply(this, arguments);
    try{ const m = document.getElementById("msgs"); if(m && keep !== null && S.chat && S.chat.tid===tid && !S.chat._sent) m.scrollTop = keep; if(S.chat) S.chat._sent = false; }catch(e){}
    return r; }; }
document.addEventListener("submit", e => { if(S.chat && e.target && e.target.closest && e.target.closest(".chat-panel")) S.chat._sent = true; }, true);
