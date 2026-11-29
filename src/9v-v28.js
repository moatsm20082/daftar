
/* =====================================================================
   v28
   - «سلة المحذوفات»: anything deleted in the last 30 days comes back with one tap
     (the database keeps the old copy of every change and deletion for 90 days).
   - Mass deletion is stopped by the database (more than 150 in 10 minutes).
   - A photographed invoice can become a full invoice with every line, not just a total.
   ===================================================================== */
Object.assign(L, {
  trT:["سلة المحذوفات","Recently deleted"], trSub:["أي إشي انحذف آخر 30 يوم، بترجّعه بكبسة.","Anything deleted in the last 30 days comes back with one tap."],
  trNone:["السلة فاضية. ما انحذف إشي آخر 30 يوم.","Nothing was deleted in the last 30 days."], trBack:["رجّعه","Restore"], trDone:["رجع ✅","Restored ✅"],
  trBy:["حذفه {u}","Deleted by {u}"], trFail:["ما قدرت أرجّعه، جرّب كمان مرة.","Couldn't restore it, try again."],
  eMassDel:["وقّفنا الحذف: انحذف كثير إشي بوقت قصير. إذا إنت اللي عم تحذف، استنى 10 دقائق. وأي إشي انحذف بترجّعه من «سلة المحذوفات».","Deleting paused: a lot was deleted in a short time. If it's you, wait 10 minutes. Anything deleted can be restored from «Recently deleted»."],
  phOnPaper:["الاسم على الورقة: {x} (مش موجود عندك، اختاره أو ضيفه)","Name on the paper: {x} (not in your list, pick or add it)"],
  pcHow:["كيف أسجّلها؟","Save it as"], pcQuick:["مبلغ واحد","One amount"], pcLines:["فاتورة بالأصناف ({n})","Invoice with items ({n})"],
  trC_expenses:["مصروف","Expense"], trC_income:["دخل","Income"], trC_invoices:["فاتورة","Invoice"], trC_vouchers:["سند قبض أو دفع","Receipt or payment"],
  trC_parties:["زبون أو مورد","Customer or supplier"], trC_staff:["موظف","Staff"], trC_items:["صنف","Item"], trC_cheques:["شيك","Cheque"],
  trC_attendance:["دوام","Attendance"], trC_payments:["دفعة راتب","Pay"], trC_journals:["قيد","Journal entry"], trC_units:["مشروع أو فرع","Project or branch"],
  trC_leaves:["إجازة","Leave"], trC_appointments:["موعد","Appointment"], trC_stockmoves:["حركة مخزون","Stock move"], trC_shifts:["وردية","Shift"],
});

/* ---------- the database stops a mass deletion: say so clearly ---------- */
{ const _em = errMsg; errMsg = function(e){ const m = String((e && (e.message || e.error_description)) || ""); if(/too_many_deletes/.test(m)) return t("eMassDel"); return _em.apply(this, arguments); }; }

/* ---------- «سلة المحذوفات» ---------- */
const TR = { rows:[] };
function trLabel(r){
  const d = r.data || {}, what = L["trC_"+r.col] ? t("trC_"+r.col) : r.col;
  const name = d.name || d.item || d.no || d.note || d.supplier || "";
  const amt = d.amount!=null && d.amount!=="" ? num(d.amount) : (r.col==="invoices" && Array.isArray(d.lines) ? invCalc(d).total : null);
  return { what, name:String(name).slice(0,60), amt, date:d.date||"" };
}
async function trashSheet(){
  openSheet({ title:t("trT"), noSave:true, html:`<p class="sub">${t("trSub")}</p><div id="trBox"><span class="hint">${t("loading")}</span></div>` });
  const { data, error } = window.DEMO_TEAM || window.DEMO_MODE ? {data:[], error:null} : await sb.rpc("trash_list", {p_limit:200});
  TR.rows = !error && Array.isArray(data) ? data : [];
  if(error){ const b = document.getElementById("trBox"); if(b) b.innerHTML = `<span class="hint">${t("eGeneric")}</span>`; return; }
  trDraw();
}
function trDraw(){
  const box = document.getElementById("trBox"); if(!box) return;
  if(!TR.rows.length){ box.innerHTML = `<div class="empty-mini">${icon("check")}<span>${t("trNone")}</span></div>`; return; }
  box.innerHTML = `<div class="list tr-list">${TR.rows.map(r=>{ const x = trLabel(r);
    return `<div class="row static tr-r"><div class="m"><b>${esc(x.what)}${x.name?` · ${esc(x.name)}`:""}</b>
      <span class="sub">${x.amt!=null?`<span class="num">${esc(moneyTxt(x.amt))}</span> · `:""}${x.date?fdate(x.date)+" · ":""}${esc(t("trBy",{u:r.email||"—"}))} · <span class="ltr num">${esc(String(r.at||"").slice(0,16).replace("T"," "))}</span></span></div>
      <button type="button" class="btn sm primary" data-act="trBack" data-id="${esc(String(r.hid))}">${icon("repeat")}${t("trBack")}</button></div>`; }).join("")}</div>`;
}
Object.assign(A, {
  trash: () => { closeSheet(); setTimeout(trashSheet, 80); },
  trBack: async id => {
    const btn = document.querySelector(`[data-act="trBack"][data-id="${CSS.escape(String(id))}"]`); if(btn) btn.disabled = true;
    const { data, error } = await sb.rpc("trash_restore", {p_hid:Number(id)});
    if(error || !data){ toast(t("trFail")); if(btn) btn.disabled = false; return; }
    try{ applyLocal(data.col, data.id, data.data); }catch(e){}
    TR.rows = TR.rows.filter(r=>String(r.hid)!==String(id)); trDraw(); toast(t("trDone")); render();
  },
});
// the settings menu gets the entry, next to «سجل النشاط»
{ const _ss = accountSheet; accountSheet = function(){ const r = _ss.apply(this, arguments);
    try{ if(canDelete("records") && !window.DEMO_MODE){ const box = document.querySelector('#sheetBody [data-act="exportAll"]');
      if(box && !document.querySelector('#sheetBody [data-act="trash"]')) box.insertAdjacentHTML("afterend", `<button type="button" class="mi" data-act="trash">${icon("repeat")}${t("trT")}</button>`); } }catch(e){}
    return r; }; }

/* ---------- a photographed invoice → a full invoice with every line ---------- */
function phLines(j){
  const items = (j.items||[]).filter(x=>x && x.name && (num(x.price)>0 || num(x.qty)>0)).slice(0,30);
  if(items.length < 2) return null;
  const r = Number(taxRate()) || 0, inc = !!ST().incTax, total = num(j.total);
  const sum = items.reduce((s,x)=>s + (num(x.qty)||1)*num(x.price), 0);
  const near = (a,b) => b>0 && Math.abs(a-b) <= Math.max(0.02, b*0.01);
  let tax = 0, k = 1;
  if(total && r && !near(sum, total) && near(sum*(1+r/100), total)){ tax = r; if(inc) k = 1 + r/100; }   // tax added on top of the line prices
  else if(inc) tax = r;                                                                                // prices already include tax
  return items.map(x=>({ name:String(x.name).slice(0,80), qty:num(x.qty)||1, price:Math.round(num(x.price)*k*1000)/1000, tax, disc:0 }));
}
{ const _pcs = pcSheet; pcSheet = function(){ const r = _pcs.apply(this, arguments);
    try{
      const lines = PC.kind==="bill" ? phLines(PC.j) : null; PC.lines = lines;
      if(!lines){ PC.asInv = false; return r; }
      const go = document.querySelector('#sheetBody .pc [data-act="pcGo"]'); if(!go) return r;
      const chip = (val, on, label, ic) => `<button type="button" class="pc-c ${on?"on":""}" data-act="pcHow" data-id="${val}" aria-pressed="${on}">${icon(ic)}<b>${esc(label)}</b></button>`;
      go.insertAdjacentHTML("beforebegin", `<div class="pc-g"><span class="flabel">${t("pcHow")}</span><div class="pc-row">${chip("quick", !PC.asInv, t("pcQuick"), "wallet")}${chip("lines", !!PC.asInv, t("pcLines",{n:lines.length}), "file")}</div></div>`);
    }catch(e){}
    return r; }; }
{ const _go = A.pcGo; Object.assign(A, {
  pcHow: id => { PC.asInv = id==="lines"; pcSheet(); },
  pcGo: async () => {
    if(!(PC.asInv && PC.kind==="bill" && PC.lines)) return _go();
    const j = PC.j, sale = PC.dir==="in", type = sale ? "sale" : "purchase";
    const who = sale ? (j.buyer || "") : (j.seller || j.merchant || "");
    const p = who ? vxParty({party:who}, sale ? "sale" : "purchase") : null;
    closeSheet();
    setTimeout(()=>{
      invForm(null, { type, lines:PC.lines, partyId:p ? p.id : "" });
      setTimeout(()=>{
        const d = document.getElementById("f_date"); if(d && j.date && j.date<=today()) d.value = j.date;
        if(typeof invTotals==="function") try{ invTotals(); }catch(e){}
        const top = document.getElementById("sheetBody");
        if(top) top.insertAdjacentHTML("afterbegin", phNote(j, who && !p ? " · "+esc(t("phOnPaper",{x:who})) : ""));
      }, 60);
    }, 80);
  },
}); }
