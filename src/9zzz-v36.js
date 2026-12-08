/* =====================================================================
   v36 support chat: photos, videos and voice notes
   - In a conversation with the Daftar team, three buttons above the message box: photo, video, voice.
   - Photos are shrunk on the phone first; videos up to 1 minute / 25 MB; voice notes up to 2 minutes.
   - Files go to a PRIVATE bucket ("support"), in the ticket's own folder. Only the person who opened the
     ticket and the Daftar team can open them, always through a short-lived link (see v36-support-media.sql).
   - A new message to the team can carry a photo or a video too.
   ===================================================================== */
Object.assign(L, {
  smPhoto:["صورة","Photo"], smVideo:["فيديو","Video"], smVoice:["فويس","Voice"],
  smRec:["عم يسجّل…","Recording…"], smSend:["ابعت","Send"], smCancel:["إلغاء","Cancel"],
  smUp:["عم يرفع الملف…","Uploading…"], smSent:["انبعت ✓","Sent ✓"],
  smBig:["الفيديو لازم يكون أقل من 25 ميجا","The video must be under 25 MB"], smLong:["الفيديو لازم يكون دقيقة أو أقل","The video must be 1 minute or less"],
  smBadImg:["ما قدرنا نقرأ الصورة، جرّب صورة ثانية","Couldn't read that photo, try another one"], smBadType:["هالملف مش صورة ولا فيديو","That file isn't a photo or a video"],
  smMic:["اسمح للمايك من الإعدادات عشان تبعت فويس","Allow the microphone in settings to send a voice note"], smNoRec:["جهازك ما بيدعم تسجيل الصوت هون","This device can't record audio here"],
  smFail:["ما انبعت الملف، جرّب مرة ثانية","The file didn't send, try again"], smTooMany:["وصلت حد الملفات لليوم (20)","Daily file limit reached (20)"],
  smGone:["الملف مش متوفر","File no longer available"], smAttach:["ضيف صورة أو فيديو (اختياري)","Add a photo or video (optional)"],
  smPicked:["مرفق: {x}","Attached: {x}"],
});
if(!ICON.video) ICON.video = '<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="M16 10.5l5-3v9l-5-3z"/>';
if(!ICON.image) ICON.image = '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>';
if(!ICON.mic) ICON.mic = '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>';

const SM_BUCKET = "support", SM_VIDEO_MAX = 25*1024*1024, SM_VIDEO_SEC = 60, SM_VOICE_SEC = 120;
const SM_LABEL = { image:["📷 صورة"], video:["🎥 فيديو"], audio:["🎤 رسالة صوتية"] };
const smUrls = {};   // path → {url, until}
const smName = ext => (crypto.randomUUID ? crypto.randomUUID().replace(/-/g,"") : String(Date.now())+Math.random().toString(36).slice(2,12)) + "." + ext;
const smVideoExt = t => /quicktime/.test(t) ? "mov" : /webm/.test(t) ? "webm" : "mp4";
const smAudioExt = t => /mp4|m4a|aac/.test(t) ? "m4a" : /ogg/.test(t) ? "ogg" : /mpeg|mp3/.test(t) ? "mp3" : "webm";
const smClock = s => `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;

async function smSigned(path){
  const c = smUrls[path]; if(c && c.until > Date.now()) return c.url;
  const { data, error } = await sb.storage.from(SM_BUCKET).createSignedUrl(path, 3600);
  if(error || !data) return null;
  smUrls[path] = { url:data.signedUrl, until:Date.now() + 50*60e3 }; return data.signedUrl;
}
function smMedia(att){
  if(!att || typeof att.path!=="string") return "";
  const k = ["image","video","audio"].includes(att.kind) ? att.kind : "image";
  return `<div class="sm-media sm-${k}" data-sm-path="${esc(att.path)}" data-sm-kind="${k}">${k==="audio" ? `${icon("mic")}<span class="sub">${att.dur?smClock(att.dur):""}</span>` : `<span class="spin" aria-hidden="true"></span>`}</div>`;
}
// fill in the photos / players once the chat is on screen
async function smHydrate(root){
  const els = (root || document).querySelectorAll("[data-sm-path]:not([data-sm-done])");
  for(const el of els){
    el.dataset.smDone = "1";
    const url = await smSigned(el.dataset.smPath);
    if(!url){ el.innerHTML = `<span class="sub">${t("smGone")}</span>`; continue; }
    const k = el.dataset.smKind;
    if(k==="image"){ el.innerHTML = `<button type="button" class="sm-img" data-act="smView"><img alt="" loading="lazy"></button>`; const im = el.querySelector("img"); im.src = url; el.querySelector("button").dataset.url = url; }
    else if(k==="video"){ el.innerHTML = `<video controls playsinline preload="metadata"></video>`; el.querySelector("video").src = url; }
    else { el.innerHTML = `<audio controls preload="metadata"></audio>`; el.querySelector("audio").src = url; }
  }
}
A.smView = (_, el) => { if(el && el.dataset.url) lightbox(el.dataset.url, ""); };

/* the bubbles: text (unless it's just the automatic label) + the file */
msgBubble = function(m){
  const who = m.role==="user" ? "me" : m.role==="support" ? "team" : "ai";
  const att = m.att && typeof m.att==="object" ? m.att : null;
  const auto = att && SM_LABEL[att.kind] && String(m.text||"").trim()===SM_LABEL[att.kind][0];
  return `<div class="bubble ${who}${att?" has-att":""}">${m.role==="support"?`<span class="who-l">${t("team")}</span>`:""}${att?smMedia(att):""}${m.text && !auto ? md(m.text) : ""}</div>`;
};
function smBar(){
  if(window.DEMO_MODE) return "";
  const r = SM.rec;
  if(r) return `<div class="sm-bar rec"><span class="sm-dot" aria-hidden="true"></span><b class="num" id="smClock">${smClock(r.sec||0)}</b><span class="sub">${t("smRec")}</span>
    <button type="button" class="btn sm" data-act="smRecCancel">${t("smCancel")}</button><button type="button" class="btn sm primary" data-act="smRecSend">${icon("send")}${t("smSend")}</button></div>`;
  if(SM.busy) return `<div class="sm-bar"><span class="spin" aria-hidden="true"></span><span class="sub">${t("smUp")}</span></div>`;
  return `<div class="sm-bar"><label class="btn sm ghost">${icon("image")}${t("smPhoto")}<input type="file" id="smImg" accept="image/*" hidden></label>
    <label class="btn sm ghost">${icon("video")}${t("smVideo")}<input type="file" id="smVid" accept="video/*" hidden></label>
    <button type="button" class="btn sm ghost" data-act="smRec">${icon("mic")}${t("smVoice")}</button></div>`;
}
const SM = { rec:null, busy:false, pending:null };

/* one conversation: same as before, plus files */
const _ticketsPane = ticketsPane;
ticketsPane = function(){
  const c = S.chat;
  if(!c.tid) return _ticketsPane();
  const tk = (c.tickets||[]).find(x=>x.id===c.tid); if(!tk){ c.tid = null; return _ticketsPane(); }
  return `<div class="msgs" id="msgs"><div class="t-head"><button class="linkbtn" data-act="ticketBack">${icon(LANG==="en"?"chevE":"chevS")}${t("back")}</button><span class="pill ${tk.status==="answered"?"good":tk.status==="closed"?"":"warn"}">${t("tStatus_"+tk.status)}</span></div>
    ${(tk.messages||[]).map(m=>msgBubble({role:m.role==="ai"?"assistant":m.role, text:m.text, att:m.att})).join("")}</div>
    ${tk.status==="open" && typeof pushNudge==="function" ? pushNudge() : ""}
    ${tk.status!=="closed"?`${smBar()}<form class="composer" id="ticketForm"><textarea id="ticketInput" rows="1" maxlength="1500" placeholder="${esc(t("replyPh"))}"></textarea><button class="send" type="submit" aria-label="${t("send")}">${icon("send")}</button></form>`:""}`;
};
/* a new message to the team can carry one photo or video */
const _newTicketPane = newTicketPane;
newTicketPane = function(){
  let h = _newTicketPane();
  if(window.DEMO_MODE) return h;
  const p = SM.pending;
  const pick = `<div class="field sm-new"><span class="flabel">${t("smAttach")}</span><div class="sm-bar">
    <label class="btn sm ghost">${icon("image")}${t("smPhoto")}<input type="file" id="smNewImg" accept="image/*" hidden></label>
    <label class="btn sm ghost">${icon("video")}${t("smVideo")}<input type="file" id="smNewVid" accept="video/*" hidden></label>
    ${p?`<span class="sm-picked">${t("smPicked",{x:esc(p.label)})}<button type="button" class="att-x" data-act="smDropPending" aria-label="${t("del")}">${icon("x")}</button></span>`:""}</div></div>`;
  return h.replace(/(<button class="btn primary" type="submit">)/, pick + "$1");
};
A.smDropPending = () => { SM.pending = null; renderChat(); };

// a background check for new replies doesn't cut off a voice note or video that's playing
let smQuiet = false;
const smPlaying = () => [...document.querySelectorAll(".chat-panel audio, .chat-panel video")].some(m => !m.paused && !m.ended);
{ const _load = loadMyTickets; loadMyTickets = async function(){ smQuiet = true; try{ return await _load.apply(this, arguments); } finally{ smQuiet = false; } }; }
const _renderChat = renderChat;
renderChat = function(){ if(smQuiet && smPlaying()) return; _renderChat(); if(S.chat && S.chat.open){ const p = document.querySelector(".chat-panel"); if(p) smHydrate(p); } };

/* ---------- getting a file ready ---------- */
async function smPrepImage(file){
  const blob = await shrinkImage(file);
  if(!blob){ toast(t("smBadImg")); return null; }
  return { blob, type:"image/jpeg", ext:"jpg", kind:"image", label:t("smPhoto") };
}
function smDuration(file){
  return new Promise(res=>{ const v = document.createElement("video"); const u = URL.createObjectURL(file); let done = false;
    const end = d => { if(done) return; done = true; URL.revokeObjectURL(u); res(d); };
    v.preload = "metadata"; v.muted = true; v.onloadedmetadata = ()=>end(isFinite(v.duration) ? v.duration : null); v.onerror = ()=>end(null); setTimeout(()=>end(null), 6000); v.src = u; });
}
async function smPrepVideo(file){
  const type = String(file.type||"");
  if(!/^video\/(mp4|quicktime|webm)$/.test(type)){ toast(t("smBadType")); return null; }
  if(file.size > SM_VIDEO_MAX){ toast(t("smBig")); return null; }
  const d = await smDuration(file);
  if(d && d > SM_VIDEO_SEC + 1){ toast(t("smLong")); return null; }
  return { blob:file, type, ext:smVideoExt(type), kind:"video", dur:d?Math.round(d):null, label:t("smVideo") };
}
/* upload into the ticket's folder, then add the message */
async function smSend(tid, f){
  if(!f || !tid || !sb) return false;
  SM.busy = true; renderChat();
  try{
    const path = `${tid}/${smName(f.ext)}`;
    const up = await sb.storage.from(SM_BUCKET).upload(path, f.blob, { contentType:f.type, upsert:false, cacheControl:"3600" });
    if(up.error) throw up.error;
    const { data, error } = await sb.rpc("ticket_attach", { p_id:tid, p_path:path, p_kind:f.kind, p_text:null, p_dur:f.dur||null });
    if(error) throw error; if(data===false) throw new Error("not sent");
    if(typeof pingPush==="function") pingPush();
    return true;
  }catch(e){ toast(/too many/i.test(String(e && e.message)) ? t("smTooMany") : t("smFail")); return false; }
  finally{ SM.busy = false; await loadMyTickets(); renderChat(); }
}
document.addEventListener("change", async e=>{
  const id = e.target && e.target.id; if(!["smImg","smVid","smNewImg","smNewVid"].includes(id)) return;
  const file = e.target.files && e.target.files[0]; e.target.value = ""; if(!file) return;
  const f = /Img$/.test(id) ? await smPrepImage(file) : await smPrepVideo(file); if(!f) return;
  if(id==="smImg" || id==="smVid"){ if(await smSend(S.chat.tid, f)) toast(t("smSent")); return; }
  // new message: keep it until they press send (keep what they typed too)
  const ta = document.getElementById("nt_msg"); if(ta) S.chat.draft = ta.value;
  SM.pending = f; renderChat();
});
/* a new message with a file: open the ticket, then send the file into it */
document.addEventListener("submit", async e=>{
  if(e.target.id!=="newTicketForm" || !SM.pending) return;
  e.preventDefault(); e.stopImmediatePropagation();
  const i = document.getElementById("nt_msg"), v = i.value.trim(); if(v.length<3){ toast(t("yourMsg")); return; }
  const b = e.target.querySelector('[type="submit"]'); b.disabled = true;
  const pre = S.chat.carry && typeof botTranscript==="function" ? botTranscript() : [];
  const { data:tid, error } = await sb.rpc("open_ticket", {p_subject:v.slice(0,150), p_messages:[...pre.slice(-12), {role:"user", text:v.slice(0,1500)}]});
  b.disabled = false;
  if(error || !tid){ toast(error && /too many/i.test(error.message||"") ? t("eTooMany") : t("eGeneric")); return; }
  const f = SM.pending; SM.pending = null; S.chat.draft = ""; S.chat.carry = false;
  toast(t("humanSent")); await loadMyTickets(); S.chat.mode = "tickets"; S.chat.tid = tid;
  await smSend(tid, f);
}, true);

/* ---------- voice notes ---------- */
A.smRec = async () => {
  if(SM.rec || SM.busy) return;
  if(!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder)){ toast(t("smNoRec")); return; }
  let stream; try{ stream = await navigator.mediaDevices.getUserMedia({ audio:{ echoCancellation:true, noiseSuppression:true } }); }catch(e){ toast(t("smMic")); return; }
  let mime = ""; for(const m of ["audio/mp4","audio/webm;codecs=opus","audio/webm","audio/ogg;codecs=opus"]) try{ if(MediaRecorder.isTypeSupported(m)){ mime = m; break; } }catch(_){}
  let mr; try{ mr = mime ? new MediaRecorder(stream, { mimeType:mime, audioBitsPerSecond:32000 }) : new MediaRecorder(stream); }catch(e){ stream.getTracks().forEach(x=>x.stop()); toast(t("smNoRec")); return; }
  const r = SM.rec = { mr, stream, chunks:[], sec:0, start:Date.now(), send:false };
  mr.ondataavailable = ev => { if(ev.data && ev.data.size) r.chunks.push(ev.data); };
  mr.onstop = async () => {
    clearInterval(r.iv); r.stream.getTracks().forEach(x=>x.stop());
    const go = r.send; SM.rec = null; renderChat();
    if(!go || !r.chunks.length) return;
    const type = String(mr.mimeType || mime || "audio/webm").split(";")[0];
    const blob = new Blob(r.chunks, { type });
    const dur = Math.max(1, Math.round((Date.now()-r.start)/1000));
    if(await smSend(S.chat.tid, { blob, type, ext:smAudioExt(type), kind:"audio", dur, label:t("smVoice") })) toast(t("smSent"));
  };
  r.iv = setInterval(()=>{ r.sec = Math.round((Date.now()-r.start)/1000); const c = document.getElementById("smClock"); if(c) c.textContent = smClock(r.sec);
    if(r.sec >= SM_VOICE_SEC){ r.send = true; try{ mr.stop(); }catch(_){} } }, 250);
  mr.start(1000); renderChat();
};
A.smRecSend = () => { const r = SM.rec; if(!r) return; r.send = true; try{ r.mr.stop(); }catch(_){} };
A.smRecCancel = () => { const r = SM.rec; if(!r) return; r.send = false; try{ r.mr.stop(); }catch(_){} };
// leaving the conversation stops a recording without sending it
{ const _close = closeChat; closeChat = function(){ if(SM.rec) A.smRecCancel(); return _close.apply(this, arguments); }; }
