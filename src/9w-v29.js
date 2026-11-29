
/* =====================================================================
   v29 — official invoices: the link with JoFotara (Jordan's national e-invoicing system)
   - «الربط مع الضريبة» (owner): TIN, registered name, type, income-source sequence and the two keys from JoFotara.
     The keys go straight to the server (function «einvoice»), encrypted there; the app never sees them again.
   - Every sale invoice and return gets «ابعت للضريبة». Once accepted it carries JoFotara's QR, prints with it,
     and can't be edited or deleted (the database refuses); corrections go through a return (credit note).
   ===================================================================== */
Object.assign(L, {
  evT:["الربط مع الضريبة (جو فوترة)","E-invoicing (JoFotara)"], evMenu:["الربط مع الضريبة","E-invoicing (JoFotara)"],
  evIntro:["اربط دفتر مع نظام الفوترة الوطني (جو فوترة)، وكل فاتورة بيع بتنبعت للضريبة بكبسة، وبترجع موقّعة ومعها QR رسمي.","Link Daftar with JoFotara: every sale invoice goes to the tax department in one tap and comes back signed with an official QR."],
  evHow:["من وين بجيب هالمعلومات؟","Where do I get these?"],
  evSteps:["1. ادخل على حساب شركتك بنظام جو فوترة (الفوترة الوطني).\n2. من صفحة ربط الأنظمة، اختار تسلسل مصدر الدخل تبعك، وأنشئ «رمز التعريف» (Client ID) و«المفتاح السري» (Secret Key).\n3. انسخهم هون زي ما هم. الرقم الضريبي والاسم لازم يكونوا بالحرف زي ما هم مسجّلين بالضريبة.","1. Sign in to your business account on JoFotara.\n2. On the system-linking page, pick your income-source sequence and create the Client ID and Secret Key.\n3. Paste them here as they are. The TIN and name must match your tax registration exactly."],
  evTin:["الرقم الضريبي","Tax number (TIN)"], evName:["اسم الشركة زي ما هو بالضريبة","Name as registered with the tax department"],
  evReg:["نوع التسجيل","Registration"], evRegSales:["مسجّل بضريبة المبيعات العامة","Registered for general sales tax"], evRegIncome:["مش مسجّل بالمبيعات (فاتورة دخل)","Not registered for sales tax (income invoice)"],
  evSeq:["تسلسل مصدر الدخل","Income-source sequence"], evClient:["رمز التعريف (Client ID)","Client ID"], evSecret:["المفتاح السري (Secret Key)","Secret Key"],
  evKeepKeys:["اتركهم فاضيين إذا ما بدك تغيّر المفاتيح","Leave empty to keep the current keys"],
  evSave:["اربط","Link"], evSaved:["انربط دفتر مع جو فوترة ✅","Linked with JoFotara ✅"], evOn:["مربوط ✅","Linked ✅"], evOff:["مش مربوط","Not linked"],
  evSent:["{n} فاتورة انبعتت","{n} invoices sent"], evUnlink:["افصل الربط","Unlink"], evUnlinkQ:["تفصل الربط مع جو فوترة؟","Unlink JoFotara?"],
  evUnlinkTxt:["الفواتير اللي انبعتت بتضل زي ما هي. الفواتير الجديدة ما بتنبعت لحد ما ترجع تربط.","Sent invoices stay as they are. New ones won't be sent until you link again."], evUnlinked:["انفصل الربط","Unlinked"],
  evSafe:["المفاتيح بتنحفظ مشفّرة بالسيرفر، وما حدا بيشوفها، ولا حتى إحنا.","The keys are stored encrypted on the server. Nobody can read them, not even us."],
  evSend:["ابعت للضريبة","Send to JoFotara"], evSendQ:["تبعت الفاتورة {n} للضريبة؟","Send invoice {n} to JoFotara?"],
  evSendTxt:["بعد ما تنبعت بتصير رسمية: ما بتقدر تعدّلها ولا تحذفها. إذا في غلط، بتعمل «مرتجع» (إشعار دائن) وبتبعته.","Once sent it is official: it can't be edited or deleted. To fix a mistake, make a return (credit note) and send it."],
  evSending:["عم ببعتها…","Sending…"], evOk:["انبعتت للضريبة ✅","Sent to JoFotara ✅"], evOkSub:["فاتورة رسمية · رقم التسلسل {icv}","Official invoice · counter {icv}"],
  evRej:["رفضتها الضريبة","Rejected by JoFotara"], evRejFix:["صلّح الفاتورة وابعتها مرة ثانية.","Fix the invoice and send it again."],
  evLocked:["هاي الفاتورة انبعتت للضريبة: ما بتتعدّل ولا بتنحذف. للتصليح اعمل «مرتجع» وابعته.","This invoice was sent to JoFotara: it can't be edited or deleted. Make a return and send it to correct it."],
  evQrNote:["فاتورة إلكترونية · نظام الفوترة الوطني","E-invoice · JoFotara"],
  evE_not_linked:["اربط دفتر مع جو فوترة أول، من «حساب الشركة».","Link JoFotara first, from Business account."],
  evE_income_has_tax:["شركتك مسجّلة «فاتورة دخل»، فما بصير يكون على السطر «{line}» ضريبة. خلّي الضريبة 0%.","Your company issues income invoices, so «{line}» can't carry tax. Set it to 0%."],
  evE_bad_rate:["نسبة الضريبة {rate}% على «{line}» مش مقبولة عند الضريبة. المقبول: 1، 2، 3، 4، 5، 7، 8، 10، 16، أو 0.","Tax rate {rate}% on «{line}» isn't accepted. Allowed: 1, 2, 3, 4, 5, 7, 8, 10, 16 or 0."],
  evE_buyer_required:["لازم تختار الزبون: الفاتورة الآجلة أو اللي فوق 10,000 دينار لازم عليها اسم المشتري.","Pick the customer: credit invoices and those over 10,000 JOD need the buyer's name."],
  evE_future_date:["تاريخ الفاتورة بالمستقبل. الضريبة ما بتقبله.","The invoice date is in the future; JoFotara won't accept it."],
  evE_credit_needs_sent_original:["ابعت الفاتورة الأصلية للضريبة أول، وبعدها المرتجع.","Send the original invoice first, then the return."],
  evE_no_lines:["الفاتورة فاضية.","The invoice has no lines."], evE_zero_total:["مجموع الفاتورة صفر.","The invoice total is zero."],
  evE_not_sale:["بس فواتير البيع والمرتجع بتنبعت للضريبة.","Only sale invoices and returns are sent."], evE_void:["الفاتورة ملغية.","The invoice is void."],
  evE_jofotara_down:["نظام الضريبة مش راد هلأ. جرّب بعد شوي، ونفس الفاتورة ما بتنبعت مرتين.","JoFotara isn't answering. Try again shortly; it won't be sent twice."],
  evE_keys_wrong:["المفاتيح غلط أو انتهت. طلّع مفاتيح جديدة من جو فوترة وحطها بـ «الربط مع الضريبة».","The keys are wrong or expired. Create new ones on JoFotara and update them."],
  evE_owner_only:["بس صاحب الشركة.","Owner only."], evE_no_permission:["ما عندك صلاحية.","No permission."], evE_missing:["عبّي كل الخانات.","Fill in every field."], evE_missing_keys:["حط رمز التعريف والمفتاح السري.","Enter the Client ID and Secret Key."],
  evE_server:["صار خطأ، جرّب كمان مرة.","Something went wrong, try again."],
  evE_return_too_big:["المرتجع أكبر من الفاتورة الأصلية.","The return is bigger than the original invoice."],
  evE_keys_unreadable:["المفاتيح المحفوظة ما عادت تنقرأ. حطها مرة ثانية بـ «الربط مع الضريبة».","The saved keys can't be read anymore. Enter them again in E-invoicing."],
  evPend:["انبعتت وما وصل رد الضريبة لسا","Sent, no answer yet"], evPendSub:["الفاتورة مقفلة لحد ما يوصل الرد. ابعتها مرة ثانية، وما رح تنحسب مرتين.","The invoice is locked until the answer comes. Send again; it won't count twice."],
  evRetry:["ابعتها مرة ثانية","Send again"],
  evE_too_big:["الفاتورة كبيرة كثير. قسّمها على فاتورتين.","The invoice is too large. Split it in two."],
  evE_pending_exists:["في فاتورة لسا مستنية رد الضريبة. ابعتها مرة ثانية لحد ما تنقبل، وبعدها بتقدر تفصل الربط.","An invoice is still waiting for JoFotara. Send it again until it's accepted, then you can unlink."],
});

const EV = { info:null, busy:false, qrLoading:null };
async function evCall(body){
  const { data } = await sb.auth.getSession(); const tok = data && data.session && data.session.access_token;
  if(!tok) throw new Error("auth");
  const r = await fetch(`${C.SUPABASE_URL}/functions/v1/einvoice`, { method:"POST", headers:{ apikey:C.SUPABASE_ANON_KEY, Authorization:"Bearer "+tok, "Content-Type":"application/json" }, body:JSON.stringify(body) });
  let j = null; try{ j = await r.json(); }catch(e){}
  return { status:r.status, j:j||{} };
}
function evErr(j){
  if(!j) return t("evE_server");
  if(j.err==="rejected") return /keys_wrong/.test(j.msg||"") ? t("evE_keys_wrong") : `${t("evRej")}: ${j.msg||""}`;
  const k = "evE_"+(j.err||"server");
  return L[k] ? t(k, {line:j.line||"", rate:j.rate!=null?j.rate:""}) : t("evE_server");
}
async function evLoad(){
  if(window.DEMO_MODE || !sb || !CID) return;
  try{ const { data, error } = await sb.rpc("einv_info"); if(!error && data) EV.info = data; }catch(e){}
  if(EV.info && EV.info.on) evQrLib();
}
function evQrLib(){
  if(window.qrcode) return Promise.resolve();
  if(!EV.qrLoading) EV.qrLoading = new Promise(res=>{ const s = document.createElement("script"); s.src = "vendor/qrcode.js"; s.onload = res; s.onerror = res; document.head.appendChild(s); });
  return EV.qrLoading;
}
function evQrSvg(text, px){
  try{ if(!window.qrcode || !text) return ""; const q = window.qrcode(0, "M"); q.addData(String(text), "Byte"); q.make();
    const n = q.getModuleCount(), m = 2, size = n + m*2; let d = "";
    for(let r=0;r<n;r++) for(let c=0;c<n;c++) if(q.isDark(r,c)) d += `M${c+m} ${r+m}h1v1h-1z`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${px}" height="${px}" shape-rendering="crispEdges" role="img" aria-label="QR"><rect width="${size}" height="${size}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
  }catch(e){ return ""; }
}
const evSent = x => !!(x && x.einv && x.einv.status==="ok");
const evPending = x => !!(x && x.einv && x.einv.status==="pending");
const evLockedInv = x => evSent(x) || evPending(x);
async function evQrFor(x){ if(x.einv && x.einv.qr) return x.einv.qr; try{ const { data } = await sb.rpc("einv_qr", {p_invoice:x.id}); if(data){ x.einv.qr = data; return data; } }catch(e){} return ""; }
const evCan = x => !!(EV.info && EV.info.on && x && ["sale","saleReturn"].includes(x.type) && !x.void && !x.hist);

/* load the link status once the company is open */
{ const _r = render; let done = false; render = function(){ const r = _r.apply(this, arguments);
    if(!done && typeof S!=="undefined" && S.ready && S.screen==="app"){ done = true; evLoad(); }
    return r; }; }

/* database refusals, said plainly */
{ const _em = errMsg; errMsg = function(e){ const m = String((e && (e.message || e.error_description)) || ""); if(/einv_locked|einv_server_only/.test(m)) return t("evLocked"); return _em.apply(this, arguments); }; }

/* ---------- the link sheet (owner) ---------- */
function evSheet(){
  const i = EV.info || {on:false};
  openSheet({ title:t("evT"), saveLabel:t("evSave"),
    top:`<p class="sub">${t("evIntro")}</p>
      <div class="ev-state ${i.on?"on":""}">${icon(i.on?"check":"alert")}<span><b>${t(i.on?"evOn":"evOff")}</b>${i.on?`<span class="sub">${esc(i.name||"")} · <span class="num ltr">${esc(i.tin||"")}</span> · ${t("evSent",{n:Number(i.count)||0})}</span>`:""}</span></div>
      <details class="ev-how"><summary>${t("evHow")}</summary><p style="white-space:pre-line">${t("evSteps")}</p></details>`,
    fields:[
      {name:"tin", label:t("evTin"), value:i.tin||String(ST().taxNo||"").replace(/\D/g,""), max:20},
      {name:"name", label:t("evName"), value:i.name||COMPANY.name||"", max:200},
      {name:"reg", label:t("evReg"), type:"chips", options:[["sales",t("evRegSales")],["special",t("evRegSpecial")],["income",t("evRegIncome")]], value:i.reg||"sales"},
      {name:"auto", label:t("evAuto"), type:"chips", options:[["1",t("evAutoOn")],["0",t("evAutoOff")]], value:(COMPANY.settings||{}).einvAuto?"1":"0"},
      {name:"seq", label:t("evSeq"), value:i.seq||"", max:20},
      {name:"client_id", label:t("evClient"), value:"", max:200, hint:i.on?`${t("evKeepKeys")} (${esc(i.hint||"")})`:""},
      {name:"secret", label:t("evSecret"), value:"", max:400, type:"password", hint:i.on?t("evKeepKeys"):""},
    ],
    html:`<p class="hint">${icon("shield")} ${t("evSafe")}</p>${i.on?`<button type="button" class="linkbtn danger-link" data-act="evUnlink">${t("evUnlink")}</button>`:""}`,
    submit: async f => {
      const body = { mode:"save", tin:String(toEn(f.tin||"")).replace(/\D/g,""), name:String(f.name||"").trim(), reg:f.reg, seq:String(toEn(f.seq||"")).replace(/\D/g,""), client_id:String(f.client_id||"").trim(), secret:String(f.secret||"").trim() };
      if(!body.tin || !body.name || !body.seq){ toast(t("evE_missing")); return false; }
      const { status, j } = await evCall(body);
      if(status!==200 || !j.ok){ toast(evErr(j)); return false; }
      const auto = f.auto==="1"; if(!!(COMPANY.settings||{}).einvAuto !== auto) await applySettings({settings:{...(COMPANY.settings||{}), einvAuto:auto}});
      await evLoad(); toast(t("evSaved")); return true;
    } });
  setTimeout(()=>{ const s = document.querySelector('#sheetBody [name="secret"]'); if(s){ s.type = "password"; s.autocomplete = "off"; } const c = document.querySelector('#sheetBody [name="client_id"]'); if(c) c.autocomplete = "off"; }, 30);
}
Object.assign(A, {
  einvLink: () => { closeSheet(); setTimeout(evSheet, 80); },
  evUnlink: () => { openSheet({ title:t("evUnlinkQ"), noSave:true, html:`<p class="sub">${t("evUnlinkTxt")}</p><div class="two"><button type="button" class="btn danger big" data-act="evUnlinkYes">${t("evUnlink")}</button><button type="button" class="btn big" data-act="closeSheet">${t("stKeep")}</button></div>` }); },
  evUnlinkYes: async () => { const { status, j } = await evCall({mode:"remove"}); if(status!==200){ toast(evErr(j)); return; } EV.info = {on:false}; closeSheet(); toast(t("evUnlinked")); },
});
{ const _acc = accountSheet; accountSheet = function(){ const r = _acc.apply(this, arguments);
    try{ if(ROLE==="owner" && !window.DEMO_MODE && LANG!=="__"){ const a = document.querySelector('#sheetBody [data-act="exportXls"]');
      if(a && !document.querySelector('#sheetBody [data-act="einvLink"]')) a.insertAdjacentHTML("beforebegin", `<button type="button" class="mi" data-act="einvLink">${icon("shield")}${t("evMenu")}${EV.info&&EV.info.on?` <span class="pill ok sm">${t("evOn")}</span>`:""}</button>`); } }catch(e){}
    return r; }; }

/* ---------- on every sale invoice ---------- */
{ const _vis = viewInvSheet; viewInvSheet = function(id){ const r = _vis.apply(this, arguments);
    try{
      const x = invById(id); if(!x) return r;
      const grid = document.querySelector("#sheetBody .grid2"); if(!grid) return r;
      if(evSent(x)){
        grid.querySelectorAll('[data-act="editInv"]').forEach(b=>b.remove());
        grid.insertAdjacentHTML("beforebegin", `<div class="ev-ok">${icon("check")}<span class="m"><b>${t("evOk")}</b><span class="sub">${t("evOkSub",{icv:esc(String(x.einv.icv||""))})}</span></span><span class="ev-qr" id="evQr"></span></div>`);
        Promise.all([evQrLib(), evQrFor(x)]).then(([,qr])=>{ const q = document.getElementById("evQr"); if(q) q.innerHTML = evQrSvg(qr, 84); });
      } else if(evPending(x)){
        grid.querySelectorAll('[data-act="editInv"]').forEach(b=>b.remove());
        grid.insertAdjacentHTML("beforebegin", `<div class="alert warn">${icon("clock")}<span><b>${t("evPend")}</b><br><span class="sub">${t("evPendSub")}</span></span></div>
          <button type="button" class="btn primary big ev-send" data-act="einvGo" data-id="${esc(x.id)}">${icon("repeat")}${t("evRetry")}</button>`);
      } else if(evCan(x)){
        const rej = x.einv && x.einv.status==="rejected";
        grid.insertAdjacentHTML("beforebegin", `${rej?`<div class="alert warn ev-rej">${icon("alert")}<span><b>${t("evRej")}</b><br>${esc(x.einv.msg||"")}<br><span class="sub">${t("evRejFix")}</span></span></div>`:""}
          <button type="button" class="btn primary big ev-send" data-act="einvSend" data-id="${esc(x.id)}">${icon("shield")}${t("evSend")}</button>`);
      }
    }catch(e){}
    return r; }; }
{ const _ed = A.editInv; A.editInv = function(id){ const x = invById(id); if(evLockedInv(x)){ toast(t("evLocked")); return; } return _ed.apply(this, arguments); }; }
Object.assign(A, {
  einvSend: id => { const x = invById(id); if(!x) return;
    openSheet({ title:t("evSendQ",{n:x.no||""}), noSave:true, html:`<p class="sub">${t("evSendTxt")}</p>
      <div class="two"><button type="button" class="btn primary big" data-act="einvGo" data-id="${esc(id)}">${icon("shield")}${t("evSend")}</button><button type="button" class="btn big" data-act="viewInv" data-id="${esc(id)}">${t("cancel")}</button></div>` }); },
  einvGo: async id => {
    if(EV.busy) return; EV.busy = true;
    const btn = document.querySelector('[data-act="einvGo"]'); if(btn){ btn.disabled = true; btn.textContent = t("evSending"); }
    let res; try{ res = await evCall({mode:"send", invoice_id:id}); }catch(e){ res = {status:0, j:{err:"jofotara_down"}}; }
    EV.busy = false;
    const { status, j } = res, x = invById(id);
    if(j && j.einv && x){ x.einv = j.einv; applyLocal("invoices", id, {...x}); }
    if(status===200 && j.ok){ (window.dtrack||function(){})("einv_sent"); if(EV.info) EV.info.count = (Number(EV.info.count)||0) + (j.already?0:1); toast(t("evOk")); closeSheet(); setTimeout(()=>viewInvSheet(id), 80); render(); return; }
    toast(evErr(j)); closeSheet(); setTimeout(()=>viewInvSheet(id), 80);
  },
});

/* ---------- printed invoice: the official QR ---------- */
{ const _doc = invDocHtml; invDocHtml = function(x){ let h = _doc.apply(this, arguments);
    try{ if(evSent(x)){ const svg = evQrSvg(x.einv.qr, 120);
      const blk = `<div style="display:flex;align-items:center;gap:12px;margin-top:14px;padding-top:10px;border-top:1px solid #ddd;page-break-inside:avoid">${svg}<div style="font-size:12px;line-height:1.6"><b>${esc(t("evQrNote"))}</b><br>UUID: <span style="direction:ltr;unicode-bidi:isolate">${esc(x.einv.uuid||"")}</span><br>ICV: ${esc(String(x.einv.icv||""))}</div></div>`;
      const k = h.lastIndexOf("</body>"); h = k>=0 ? h.slice(0,k) + blk + h.slice(k) : h + blk; } }catch(e){}
    return h; }; }
{ const _pr = A.printInv; A.printInv = async function(id){ const x = invById(id); if(evSent(x)){ await evQrLib(); await evQrFor(x); } return _pr.apply(this, arguments); }; }
