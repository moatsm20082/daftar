
/* =====================================================================
   v32
   - الأقسام والصلاحيات: كل شخص بالشركة إله مستوى لكل قسم (ما بيشوف · بيشوف · بيضيف ويعدّل · كامل مع الحذف)،
     وممكن نحصره بمشاريع أو فروع معيّنة. قوالب جاهزة: محاسب عام، محاسب مشتريات، محاسب مبيعات، كاشير،
     أمين مستودع، مسؤول موظفين، مدير مشروع، مشاهد. قاعدة البيانات بتطبّق نفس القواعد (v32-perms.sql).
   ===================================================================== */
Object.assign(L, {
  pmSec_sales:["المبيعات والفواتير","Sales & invoices"], pmSec_purchases:["المشتريات والموردين","Purchases & suppliers"],
  pmSec_money:["المصاريف والدخل","Expenses & income"], pmSec_cash:["الصندوق والبنوك والشيكات","Cash, banks & cheques"],
  pmSec_stock:["المخزون والمستودعات","Stock & warehouses"], pmSec_pos:["نقطة البيع","Point of sale"],
  pmSec_hr:["الموظفين والرواتب","Staff & payroll"], pmSec_attend:["الدوام","Attendance"],
  pmSec_units:["المشاريع والفروع","Projects & branches"], pmSec_reports:["التقارير والأرباح","Reports & profit"],
  pmSec_tax:["الضريبة وجو فوترة","Tax & JoFotara"], pmSec_assets:["الأصول الثابتة","Fixed assets"],
  pmL0:["—","—"], pmL1:["يشوف","View"], pmL2:["يضيف","Add"], pmL3:["كامل","Full"],
  pmLvHint:["«يشوف»: بيشوف بس · «يضيف»: بيضيف وبيعدّل · «كامل»: كمان بيحذف","View: read only · Add: add and edit · Full: also delete"],
  pmTpl:["القالب","Template"], pmTitle:["المسمّى (اختياري)","Job title (optional)"], pmTitlePh:["مثلاً: محاسب مشتريات","e.g. Purchasing accountant"],
  pmUnits:["حصره بمشاريع أو فروع معيّنة","Limit to certain projects/branches"], pmUnitsAll:["كل المشاريع والفروع","All projects & branches"],
  pmUnitsHint:["إذا اخترت، بيشوف ويسجّل على هدول بس.","If you pick any, they only see and record on these."],
  pmSecs:["الأقسام","Sections"], pmEdit:["الصلاحيات","Permissions"], pmSaved:["انحفظت الصلاحيات ✓","Permissions saved ✓"],
  pmNewT:["ضيف شخص للفريق","Add a team member"], pmNewSub:["اختار شو بيشتغل، وبنعطيك رابط تبعتله ياه. بس هو بيدخل بإيميله.","Choose what they work on and we'll give you a link to send them. They sign in with their own email."],
  pmMake:["اعمل رابط الدعوة","Create invite link"], pmFull:["كل الأقسام","All sections"], pmNone:["ولا قسم","No sections"],
  pmOwner:["صاحب الحساب","Account owner"], pmOwnerS:["كل إشي، ومعه الإعدادات والفريق.","Everything, including settings and team."],
  pmSum:["{n} أقسام","{n} sections"], pmLimited:["مشاريع محددة: {x}","Limited to: {x}"], pmLast:["آخر دخول {d}","Last sign-in {d}"], pmNever:["لسا ما دخل","Hasn't signed in yet"],
  pmTeamIntro:["كل شخص بيدخل بإيميله، وبيشوف وبيشتغل بس على الأقسام اللي بتعطيه ياها. الحماية بالسيرفر نفسه.","Everyone signs in with their own email and only sees and works on the sections you give them. Enforced on the server."],
  pmSetNote:["«الإعدادات والفريق» بتضل إلك إنت بس.","Settings and team stay with you only."],
  pmNoPerm:["هاد القسم مش ضمن صلاحياتك. احكي مع صاحب الحساب.","This section isn't in your permissions. Ask the account owner."],
  pmNeedSql:["لازم تحديث السيرفر (v32) قبل ما تحفظ صلاحيات مخصّصة.","The server update (v32) is needed before saving custom permissions."],
  pmT_acc:["محاسب عام","General accountant"], pmT_accS:["كل الحسابات، بدون الإعدادات","All books, no settings"],
  pmT_pur:["محاسب مشتريات","Purchasing accountant"], pmT_purS:["المشتريات والموردين","Purchases & suppliers"],
  pmT_sal:["محاسب مبيعات","Sales accountant"], pmT_salS:["المبيعات والزباين والقبض","Sales, customers & receipts"],
  pmT_cas:["كاشير","Cashier"], pmT_casS:["نقطة البيع والمبيعات","Point of sale & sales"],
  pmT_sto:["أمين مستودع","Storekeeper"], pmT_stoS:["المخزون والمستودعات","Stock & warehouses"],
  pmT_hr:["مسؤول موظفين","HR officer"], pmT_hrS:["الموظفين والدوام والرواتب","Staff, attendance & payroll"],
  pmT_pm:["مدير مشروع أو فرع","Project / branch manager"], pmT_pmS:["مصاريف ودخل ودوام مشروعه","Expenses, income & attendance of their project"],
  pmT_rep:["مندوب مبيعات","Sales rep"], pmT_repS:["البيع والتحصيل وخط السير","Selling, collecting & routes"],
  pmT_view:["مشاهد","Viewer"], pmT_viewS:["يشوف بس، بدون الرواتب","View only, no payroll"],
  pmT_custom:["مخصّص","Custom"], pmT_customS:["إنت بتختار","You choose"],
  roleCustom:["صلاحيات مخصّصة","Custom permissions"], pmQPurS:["بضاعة وصلت من مورد","Goods from a supplier"],
});

const PM_SECS = ["sales","purchases","money","cash","stock","pos","hr","attend","units","reports","tax","assets"];
const PM_TPL = {
  acc:  {sales:3,purchases:3,money:3,cash:3,stock:3,pos:3,hr:3,attend:3,units:3,reports:3,tax:3,assets:3},
  pur:  {purchases:3,stock:1,reports:1},
  sal:  {sales:3,cash:2,stock:1,reports:1,tax:2},
  cas:  {pos:2,sales:2,stock:1},
  sto:  {stock:3,purchases:1,sales:1},
  hr:   {hr:3,attend:3},
  pm:   {money:3,attend:3,units:1,reports:1},
  rep:  {sales:2,stock:1},
  view: {sales:1,purchases:1,money:1,cash:1,stock:1,pos:1,units:1,reports:1,tax:1,assets:1},
};
const PM_TPL_ORDER = ["acc","pur","sal","cas","sto","hr","pm","rep","view","custom"];

/* what I may do — mirrors public._sec_ok in the database */
let PERM = null;
function pmDefault(role){
  if(["member","manager","accountant"].includes(role)) return Object.fromEntries(PM_SECS.map(s=>[s,3]));
  if(role==="cashier") return {pos:2,sales:2,stock:1};
  if(role==="viewer") return Object.fromEntries(PM_SECS.map(s=>[s, ["hr","attend"].includes(s)?0:1]));
  return {};
}
function pmCtx(){
  if(PERM) return PERM;
  if(!ROLE || ROLE==="owner") return {o:true, p:{}, u:null};
  return {o:false, p:pmDefault(ROLE), u:null};
}
function pmLv(s){ const c = pmCtx(); return c.o ? 3 : (Number(c.p && c.p[s]) || 0); }
function pmAny(list, need){ return list.some(s=>pmLv(s)>=(need||1)); }
function v32SecOk(col, id, data, need){
  const c = pmCtx(); data = data || {};
  if(c.u && Array.isArray(c.u) && !c.o){
    if(col==="units"){ if(id && !c.u.includes(id)) return false; }
    else if(["parties","items","stores","rates","stockmoves"].includes(col)){ if(data.unitId && !c.u.includes(data.unitId)) return false; }
    else if(col!=="records" && !c.u.includes(data.unitId || "")) return false;
  }
  if(c.o) return true;
  if(col==="records") return PM_SECS.some(s=>pmLv(s)>=3);   // the recycle bin
  const t = data.type || "";
  let w, r;
  switch(col){
    case "invoices":
      if(["purchase","purchaseReturn","po"].includes(t)){ w=["purchases"]; r=["reports","cash"]; }
      else if(["sale","saleReturn"].includes(t) || !t){ w=["sales","pos"]; r=["reports","tax","cash"]; }
      else { w=["sales"]; r=["reports","pos"]; } break;
    case "vouchers": w=["sales","purchases","cash","pos"]; r=["reports"]; break;
    case "cheques": w=["cash","sales","purchases"]; r=["reports"]; break;
    case "parties": w=["sales","purchases","pos"]; r=["cash","reports","tax"]; break;
    case "items": w = need>=3 ? ["stock","purchases"] : ["stock","purchases","sales","pos"]; r=["reports"]; break;
    case "stores": w=["stock"]; r=["sales","purchases","pos","reports"]; break;
    case "stockmoves": w=["stock","sales","purchases","pos"]; r=["reports"]; break;
    case "expenses": case "income": w=["money"]; r=["reports","cash"]; break;
    case "recurring": case "shifts": w=["money"]; r=["reports"]; break;
    case "journals": case "accounts": w=["cash"]; r=["reports"]; break;
    case "staff": w=["hr"]; r=["attend"]; break;
    case "payments": w=["hr"]; r=[]; break;
    case "leaves": w=["hr","attend"]; r=[]; break;
    case "attendance": w=["attend","hr"]; r=[]; break;
    case "appointments": w=["sales","pos"]; r=["reports"]; break;
    case "assets": w=["assets"]; r=["reports","cash"]; break;
    case "routes": w=["sales"]; r=["reports","stock"]; break;
    case "visits": w=["sales"]; r=["reports"]; break;
    case "vanloads": w=["stock","sales"]; r=["reports"]; break;
    case "rates": w=["money","sales","purchases","cash"]; r=["reports","pos","stock"]; break;
    case "units": if(need===1) return PM_SECS.some(s=>pmLv(s)>=1); w = need>=3 ? ["units"] : ["units","money"]; r=[]; break;
    default: return false;
  }
  for(const s of w){ if(pmLv(s)>=need){ if(s==="pos" && col==="invoices" && !["sale","saleReturn",""].includes(t)) continue; return true; } }
  if(need===1) for(const s of r) if(pmLv(s)>=1) return true;
  return false;
}
function v32Can(col, data, need){ return v32SecOk(col, data && data.id, data, need); }
async function v32LoadPerm(){
  PERM = null;
  if(!sb || window.DEMO_MODE || !ROLE || ROLE==="owner") return;
  try{ const { data, error } = await sb.rpc("my_perm_ctx"); if(!error && data && typeof data==="object" && data.p) PERM = data; }catch(e){}
  if(S.screen==="app" && S.ready) render();
}
/* quick «+» tiles: only what I may record */
function v32QuickOk(k){
  const m = {trip:["money"], att:["attend","hr"], exp:["money"], inc:["money"], adv:["hr"], inv:["sales","pos"], rec:["sales","cash"], pos:["pos"], snap:["money","purchases","sales"]};
  return !m[k] || pmAny(m[k], 2);
}

function v32QuickExtra(){
  // whoever only does purchases still gets something on «+»
  return (!pmCtx().o && pmLv("purchases")>=2 && pmLv("sales")<2) ? [["pur","file",t("newPurchase"),t("pmQPurS")]] : [];
}
{ const _q2 = A.q; A.q = function(id){ if(id==="pur"){ closeSheet(); invForm(null, {type:"purchase"}); return; } return _q2.apply(this, arguments); }; }

/* nav and «المزيد»: hide what I can't open */
{ const _sh = shell; shell = function(body){
    let h = _sh.apply(this, arguments);
    try{
      if(!pmCtx().o){
        const drop = (id) => { h = h.replace(new RegExp(`<button class="nav-i[^"]*" data-act="go" data-id="${id}"[^>]*>[\\s\\S]*?<\\/button>`, "g"), ""); };
        if(!pmAny(["sales","purchases","pos","cash","reports","tax"])) drop("people");
        if(!pmAny(["sales","purchases","pos","reports","tax","cash"])) drop("invoices");
        if(!pmAny(["hr","attend"])) drop("team");
        if(!PM_SECS.some(s=>pmLv(s)>=2)) h = h.replace(/<button class="nav-c"[\s\S]*?<\/button>/, "");
      }
    }catch(e){}
    return h; }; }
{ const _vm2 = viewMore; viewMore = function(){
    let h = _vm2.apply(this, arguments);
    try{
      if(!pmCtx().o){
        const need = {
          "mrTab|moves":["money","sales","purchases","cash","reports"], "mrTab|cheques":["cash","sales","purchases"], "mrTab|radar":["reports"],
          "mrTab|reports":["reports"], "mrTab|stock":["stock"], "mrTab|gl":["cash","reports"], "go|team":["hr","attend"], "pos|":["pos"],
          "qCash|":["cash","money"], "bkOpen|":["cash"], "snap|":["money","purchases","sales"], "taxRep|":["tax","reports"],
          "costCentres|":["reports"], "assets|":["assets"], "routes|":["sales"], "rateSheet|":["money","sales","purchases","cash"],
        };
        h = h.replace(/<button type="button" class="mtile" data-act="([a-zA-Z]+)"(?: data-id="([^"]*)")? ?>[\s\S]*?<\/button>/g, (m, act, id) => {
          const n = need[act+"|"+(id||"")]; return n && !pmAny(n) ? "" : m; });
        h = h.replace(/<section class="mgrp"><h2>[^<]*<\/h2><div class="mgrid"><\/div><\/section>/g, "");
      }
    }catch(e){}
    return h; }; }

/* ---------- the owner's team screen ---------- */
const pmTplName = k => t("pmT_"+k);
function pmCount(p){ return PM_SECS.filter(s=>Number(p && p[s])>0).length; }
function pmMatch(p){ for(const k of PM_TPL_ORDER){ if(k==="custom") continue; const tp = PM_TPL[k]; if(PM_SECS.every(s=>(Number(tp[s])||0)===(Number(p && p[s])||0))) return k; } return "custom"; }
function pmUnitNames(ids){ return (ids||[]).map(id=>{ const u = S.units.find(x=>x.id===id); return u ? u.name : null; }).filter(Boolean).join("، "); }
async function pmMembers(){
  if(window.DEMO_MODE){ S.pmDemo = S.pmDemo || [{user_id:"me", role:"owner", email:(USER&&USER.email)||"you@daftarapp.co"}]; return {data:S.pmDemo, error:null}; }
  return await sb.rpc("company_members");
}
teamSheet = async function(){
  if(ROLE!=="owner" && ROLE){ toast(t("onlyOwner")); return; }
  openSheet({title:t("teamAccess"), noSave:true, html:`<p class="sub">${t("pmTeamIntro")}</p><div id="teamBox"><span class="hint">${t("loading")}</span></div>`});
  const { data, error } = await pmMembers();
  const box = document.getElementById("teamBox"); if(!box) return;
  if(error){ box.innerHTML = `<div class="alert warn">${icon("alert")}<span>${t("eGeneric")}</span></div>`; return; }
  const list = Array.isArray(data) ? data : [];
  S.pmList = list;
  const row = m => {
    const owner = m.role==="owner", p = m.perms || pmDefault(m.role);
    const name = owner ? t("pmOwner") : (m.title || (m.role==="custom" ? pmTplName(pmMatch(p)) : t(ROLE_L[m.role]||"roleMember")));
    const sub = owner ? t("pmOwnerS") : [t("pmSum",{n:pmCount(p)}), m.units && m.units.length ? t("pmLimited",{x:pmUnitNames(m.units)}) : "", m.last_sign_in_at ? t("pmLast",{d:String(m.last_sign_in_at).slice(0,10)}) : t("pmNever")].filter(Boolean).join(" · ");
    return `<div class="row static memrow pm-row"><span class="avatar">${esc(initials(m.email))}</span><div class="m"><b>${esc(name)}</b><span class="sub ltr">${esc(m.email||"")}</span><span class="sub">${esc(sub)}</span></div>
      ${owner ? "" : `<div class="pm-acts"><button type="button" class="btn sm" data-act="pmEdit" data-id="${esc(m.user_id)}">${icon("shield")}${t("pmEdit")}</button><button type="button" class="btn sm ghost" data-act="rmMember" data-id="${esc(m.user_id)}">${t("remove")}</button></div>`}</div>`;
  };
  box.innerHTML = `<div class="list">${list.map(row).join("")}</div>
    <div id="inviteBox">${S.lastInvite ? inviteCard(S.lastInvite) : `<button type="button" class="btn primary big" data-act="pmNew">${icon("plus")}${t("addPerson")}</button>`}</div>
    <span class="hint">${t("pmSetNote")}</span>`;
};
function pmForm(m){
  const p = m ? (m.perms || pmDefault(m.role)) : PM_TPL.acc, tpl = m ? pmMatch(p) : "acc";
  const units = S.units.filter(u=>u.status!=="closed" || (m && (m.units||[]).includes(u.id)));
  const fields = [
    {name:"tpl", type:"chips", cls:"pm-tpls", label:t("pmTpl"), value:tpl, options:PM_TPL_ORDER.map(k=>[k, `${esc(pmTplName(k))}<small>${esc(t("pmT_"+k+"S"))}</small>`])},
    {name:"title", label:t("pmTitle"), value:(m && m.title) || "", ph:t("pmTitlePh"), max:40},
  ];
  const secs = PM_SECS.map(s=>field({name:"p_"+s, type:"chips", cls:"pm-lv", label:t("pmSec_"+s), value:String(Number(p[s])||0), options:[[0,t("pmL0")],[1,t("pmL1")],[2,t("pmL2")],[3,t("pmL3")]]})).join("");
  const uSel = units.length ? field({name:"units", type:"multichips", label:t("pmUnits"), value:(m && m.units) || [], options:units.map(u=>[u.id, esc(u.name)]), hint:t("pmUnitsHint")}) : "";
  return { fields, html:`<details class="pm-secs" ${tpl==="custom"?"open":""}><summary>${t("pmSecs")}</summary><span class="hint">${t("pmLvHint")}</span><div class="pm-grid">${secs}</div></details>${uSel}` };
}
function pmRead(v){
  const p = {}; PM_SECS.forEach(s=>{ const n = Number(v["p_"+s]); if(n>0) p[s] = Math.min(3, n); });
  return { p, units: Array.isArray(v.units) ? v.units : [], title: (v.title||"").slice(0,40) };
}
async function pmEdit(uid){
  const m = (S.pmList||[]).find(x=>x.user_id===uid); if(!m) return;
  const f = pmForm(m);
  openSheet({title:`${t("pmEdit")} · ${m.email||""}`, fields:f.fields, html:f.html, submit: async v => {
    const r = pmRead(v);
    if(window.DEMO_MODE){ Object.assign(m, {role:"custom", perms:r.p, units:r.units.length?r.units:null, title:r.title}); toast(t("pmSaved")); setTimeout(teamSheet, 50); return; }
    const { error } = await sb.rpc("set_member_perms", {p_user:uid, p_perms:r.p, p_units:r.units.length?r.units:null, p_title:r.title||null});
    if(error){ toast(/function|does not exist|schema cache/i.test(String(error.message)) ? t("pmNeedSql") : t("eGeneric")); return false; }
    toast(t("pmSaved")); setTimeout(teamSheet, 50);
  }});
}
function pmNew(){
  const f = pmForm(null);
  openSheet({title:t("pmNewT"), top:`<p class="sub">${t("pmNewSub")}</p>`, fields:f.fields, html:f.html, saveLabel:t("pmMake"), submit: async v => {
    const r = pmRead(v);
    if(window.DEMO_MODE){ S.lastInvite = "DEMO2345"; setTimeout(teamSheet, 50); return; }
    const res = await sb.rpc("create_invite_perms", {p_perms:r.p, p_units:r.units.length?r.units:null, p_title:r.title||null});
    if(res.error && /function|does not exist|schema cache/i.test(String(res.error.message))){ toast(t("pmNeedSql")); return false; }   // never fall back to a full-access invite
    if(res.error || !res.data || !res.data.code){ toast(/too many/i.test(String(res.error&&res.error.message)) ? t("eTooMany") : t("eGeneric")); return false; }
    S.lastInvite = res.data.code; setTimeout(teamSheet, 50);
  }});
}
/* picking a template fills the sections */
document.addEventListener("change", e => {
  const el = e.target;
  if(el && el.name==="tpl" && el.closest("#sheetBody")){
    const tp = PM_TPL[el.value]; const det = document.querySelector("#sheetBody .pm-secs");
    if(el.value==="custom"){ if(det) det.open = true; return; }
    if(!tp) return;
    PM_SECS.forEach(s=>{ const r = document.querySelector(`#sheetBody input[name="p_${s}"][value="${Number(tp[s])||0}"]`); if(r) r.checked = true; });
    const ti = document.querySelector('#sheetBody input[name="title"]'); if(ti && (!ti.value || ti.dataset.auto)){ ti.value = pmTplName(el.value); ti.dataset.auto = "1"; }
  } else if(el && /^p_/.test(el.name || "") && el.closest("#sheetBody")){
    const c = document.querySelector('#sheetBody input[name="tpl"][value="custom"]'); if(c) c.checked = true;
  }
});
Object.assign(A, { pmEdit: id => pmEdit(id), pmNew: () => pmNew(), newInvite: () => pmNew() });
ROLE_L.custom = "roleCustom";

/* =====================================================================
   v32 · العملات: مصروف، دخل، قبض/صرف أو فاتورة بعملة ثانية بسعر اليوم.
   الدفاتر بتضل بعملة الشركة (والضريبة بالدينار)، وبنحفظ الأصل: {cur, amt, rate}.
   السعر بيتحدّث لحاله كل يوم (open.er-api.com). إذا حدا كتب سعر بإيده بيضل لهداك اليوم بس، وتاني يوم بيرجع التحديث التلقائي.
   ===================================================================== */
Object.assign(L, {
  fxBtn:["بعملة ثانية","In another currency"], fxCur:["العملة","Currency"], fxAmt:["المبلغ بالعملة","Amount in that currency"],
  fxRate:["سعر الصرف","Exchange rate"], fxRateHint:["1 {c} = كم {b}","1 {c} = how many {b}"], fxEq:["يعادل {x}","Equals {x}"],
  fxOff:["رجّع لـ {b}","Back to {b}"], fxOfficial:["الرسمي اليوم: {r}","Official today: {r}"], fxUseOff:["استعمل الرسمي","Use official"],
  fxMine:["سعرك لليوم","Your rate for today"], fxNoRate:["اكتب سعر الصرف.","Enter the exchange rate."],
  fxInvT:["عملة الفاتورة","Invoice currency"], fxInvHint:["اكتب الأسعار بالـ {c}. الدفاتر والضريبة بتنحسب بالـ {b} بهالسعر.","Type prices in {c}. Books and tax are kept in {b} at this rate."],
  fxDiscOff:["الخصم على كامل الفاتورة بيكون بعملة الشركة. خلّيه على كل سطر.","Whole-invoice discount stays in the company currency; use line discounts."],
  fxShown:["بالـ {c}: {x} (السعر {r})","In {c}: {x} (rate {r})"],
  mrFx:["أسعار الصرف","Exchange rates"], mrFxS:["الدولار والعملات الثانية","Dollar and other currencies"],
  fxT:["أسعار الصرف","Exchange rates"], fxSub:["الأسعار بتتحدّث لحالها كل يوم الصبح، وبتتعبّى بالفواتير والمصاريف بعملة ثانية. إذا بدك سعر مختلف لليوم، اكتبه هون، وبكرا بيرجع يتحدّث لحاله.","Rates update by themselves every morning and fill in for anything in another currency. To use a different rate today, type it here; tomorrow it updates automatically again."],
  fxSaved:["انحفظت الأسعار ✓","Rates saved ✓"], fxNoNet:["ما قدرنا نحدّث الأسعار هلّق (النت؟). بنستعمل آخر سعر وصلنا.","Couldn't update rates right now; using the last ones we got."],
});
const FX_COMMON = ["USD","EUR","SAR","AED","KWD","QAR","GBP","TRY","EGP","IQD","SYP","LBP","ILS"];
const fxBase = () => (ST().currency || C.DEFAULT_CURRENCY || "JOD");
const fxName = c => (CUR[c] ? CUR[c][LANG==="en"?1:0] : c);
const fxR = n => Math.round(n*1e6)/1e6;
let FXP = null, FXI = null, FXAUTO = null;
if(!COLS.includes("rates")) COLS.push("rates"); S.rates = S.rates || [];
function fxAutoLoad(){
  if(FXAUTO) return Promise.resolve(FXAUTO);
  try{ const c = JSON.parse(localStorage.getItem("fxAuto")||"null"); if(c && c.date===today() && c.rates){ FXAUTO = c.rates; return Promise.resolve(FXAUTO); } }catch(e){}
  if(window.DEMO_MODE){ FXAUTO = {USD:1, JOD:0.709, EUR:0.92, SAR:3.75, AED:3.6725, KWD:0.307, QAR:3.64, GBP:0.79, TRY:34, EGP:49, IQD:1310, SYP:13000, LBP:89500, ILS:3.7}; return Promise.resolve(FXAUTO); }
  return fetch("https://open.er-api.com/v6/latest/USD").then(r=>r.ok?r.json():null).then(j=>{
    if(j && j.rates){ FXAUTO = j.rates; try{ localStorage.setItem("fxAuto", JSON.stringify({date:today(), rates:j.rates})); }catch(e){} }
    return FXAUTO; }).catch(()=>null).then(r => { if(r) return r;
      try{ const c = JSON.parse(localStorage.getItem("fxAuto")||"null"); if(c && c.rates){ FXAUTO = c.rates; S.fxStale = true; } }catch(e){} return FXAUTO; });
}
function fxOfficial(cur){ const b = fxBase(); if(!FXAUTO || !FXAUTO[cur] || !FXAUTO[b]) return 0; return fxR(FXAUTO[b]/FXAUTO[cur]); }
function fxMine(cur){ return S.rates.find(r=>r.id===cur) || null; }
function fxToday(cur){ const m = fxMine(cur); return m && m.date===today() ? m : null; }
function fxRate(cur){ const m = fxMine(cur); return m && num(m.rate)>0 && m.date===today() ? num(m.rate) : (fxOfficial(cur) || (m ? num(m.rate) : 0)); }
function fxOptions(){ const b = fxBase(); const used = S.rates.map(r=>r.id); return [...new Set([...used, ...FX_COMMON])].filter(c=>c!==b && CUR[c]); }
async function fxRemember(cur, rate){
  const m = fxMine(cur); if(!(rate>0) || (m && Math.abs(num(m.rate)-rate)<1e-9)) return;
  if(Math.abs(rate - fxOfficial(cur)) < 1e-9 && !m) return;           // the official one needs no saving
  if(!canWrite("rates", {id:cur})) return;
  await save("rates", cur, {cur, rate, date:today()}, true);
}

/* amount forms: expenses, income, receipts and payments */
function fxRowHtml(fx){
  const b = fxBase(), c = (fx && fx.cur) || "USD";
  return `<div class="fx-row" id="fxRow"><div class="fx-grid">
    <div class="field"><label for="fx_cur">${t("fxCur")}</label><select id="fx_cur">${fxOptions().map(k=>`<option value="${k}" ${k===c?"selected":""}>${esc(fxName(k))} · ${k}</option>`).join("")}</select></div>
    <div class="field"><label for="fx_amt">${t("fxAmt")}</label><input id="fx_amt" inputmode="decimal" autocomplete="off" value="${fx?esc(String(fx.amt)):""}" placeholder="0"></div>
    <div class="field"><label for="fx_rate" id="fx_rl">${t("fxRateHint",{c, b:fxName(b)})}</label><input id="fx_rate" inputmode="decimal" autocomplete="off" value="${fx?esc(String(fx.rate)):""}"></div></div>
    <div class="fx-meta"><span class="hint" id="fx_info"></span><button type="button" class="linkbtn" data-act="fxOff">${t("fxOff",{b:fxName(b)})}</button></div></div>`;
}
function fxSync(fromRate){
  const row = document.getElementById("fxRow"); if(!row) return;
  const cur = document.getElementById("fx_cur").value, rEl = document.getElementById("fx_rate"), aEl = document.getElementById("fx_amt");
  if(!fromRate && !num(toEn(rEl.value||""))) rEl.value = fxRate(cur) || "";
  const rate = num(toEn(rEl.value||"")), amt = num(toEn(aEl.value||""));
  document.getElementById("fx_rl").textContent = t("fxRateHint",{c:cur, b:fxName(fxBase())});
  const off = fxOfficial(cur), mine = fxToday(cur);
  document.getElementById("fx_info").innerHTML = [mine ? esc(t("fxMine")) : "", off ? `${esc(t("fxOfficial",{r:off}))} <button type="button" class="linkbtn" data-act="fxUseOff">${t("fxUseOff")}</button>` : ""].filter(Boolean).join(" · ");
  const amtEl = document.querySelector('#sheetBody [name="amount"]');
  if(amtEl && amt>0 && rate>0){ amtEl.value = String(Math.round(amt*rate*1000)/1000); amtEl.dispatchEvent(new Event("input", {bubbles:true})); }
  FXP = amt>0 && rate>0 ? {cur, amt, rate} : null;
}
function fxInject(rec){
  const amt = document.querySelector('#sheetBody .bigamt [name="amount"]'); if(!amt || document.getElementById("fxRow") || document.getElementById("fxOpen")) return;
  const host = amt.closest(".field");
  if(rec && rec.fx && rec.fx.cur){ host.insertAdjacentHTML("afterend", fxRowHtml(rec.fx)); FXP = {...rec.fx}; fxAutoLoad().then(()=>fxSync(true)); return; }
  host.insertAdjacentHTML("afterend", `<button type="button" class="linkbtn fx-open" id="fxOpen" data-act="fxOpen">${icon("repeat")}${t("fxBtn")}</button>`);
}
{ const _os = openSheet; openSheet = function(){ FXP = null; FXI = null; return _os.apply(this, arguments); }; }
{ const _cs = closeSheet; closeSheet = function(){ FXP = null; FXI = null; return _cs.apply(this, arguments); }; }
{ const _mf = moneyForm; moneyForm = function(kind, x){ const r = _mf.apply(this, arguments); try{ fxInject(x); }catch(e){} return r; }; }
{ const _vf = voucherForm; voucherForm = function(x){ const r = _vf.apply(this, arguments); try{ fxInject(x); }catch(e){} return r; }; }
document.addEventListener("input", e => {
  const id = e.target && e.target.id;
  if(id==="fx_amt" || id==="fx_rate") fxSync(id==="fx_rate");
  else if(id==="fxi_rate") fxInvSync();
});
document.addEventListener("change", e => {
  const id = e.target && e.target.id;
  if(id==="fx_cur"){ const r = document.getElementById("fx_rate"); if(r) r.value = fxRate(e.target.value) || ""; fxSync(true); }
  else if(id==="fxi_cur"){ const r = document.getElementById("fxi_rate"); if(r) r.value = e.target.value===fxBase() ? "" : (fxRate(e.target.value) || ""); fxInvSync(); }
});

/* invoices: prices typed in the other currency, books in the company's */
function fxInvSync(){
  const sel = document.getElementById("fxi_cur"); if(!sel) return;
  const cur = sel.value, rEl = document.getElementById("fxi_rate"), base = fxBase(), on = cur && cur!==base;
  const rate = num(toEn((rEl && rEl.value) || ""));
  document.getElementById("fxi_rw").hidden = !on;
  document.getElementById("fxi_hint").textContent = on ? t("fxInvHint",{c:cur, b:fxName(base)}) : "";
  const d = document.getElementById("f_discount");
  if(d){ d.disabled = on; if(on && num(d.value)){ d.value = ""; } const h = d.closest(".field"); if(h){ let n = h.querySelector(".fx-dnote"); if(on && !n){ h.insertAdjacentHTML("beforeend", `<span class="hint fx-dnote">${t("fxDiscOff")}</span>`); } else if(!on && n) n.remove(); } }
  FXI = on && rate>0 ? {cur, rate} : null;
  try{ invTotals(); }catch(e){}
}
{ const _if = invForm; invForm = function(x, preset){
    let xx = x;
    if(x && x.fx && x.fx.cur && num(x.fx.rate)>0){ const r = num(x.fx.rate); xx = {...x, lines:(x.lines||[]).map(l=>({...l, price:fxR(num(l.price)/r), disc:fxR(num(l.disc)/r), ...(l.stax?{stax:fxR(num(l.stax)/r)}:{})}))}; }
    const out = _if.call(this, xx, preset);
    try{
      const box = document.getElementById("invLines"); if(!box || document.getElementById("fxi_cur")) return out;
      const base = fxBase(), cur = (x && x.fx && x.fx.cur) || base, rate = x && x.fx ? x.fx.rate : "";
      const html = `<div class="fx-inv"><div class="fx-grid two"><div class="field"><label for="fxi_cur">${t("fxInvT")}</label><select id="fxi_cur">${[base, ...fxOptions()].map(k=>`<option value="${k}" ${k===cur?"selected":""}>${esc(fxName(k))} · ${k}</option>`).join("")}</select></div>
        <div class="field" id="fxi_rw" hidden><label for="fxi_rate">${t("fxRate")}</label><input id="fxi_rate" inputmode="decimal" autocomplete="off" value="${esc(String(rate||""))}"></div></div><span class="hint" id="fxi_hint"></span></div>`;
      const anchor = box.closest(".field") || box;
      anchor.insertAdjacentHTML("beforebegin", html);
      fxAutoLoad().then(()=>{ const r = document.getElementById("fxi_rate"); if(r && !r.value && cur!==base) r.value = fxRate(cur) || ""; fxInvSync(); });
      fxInvSync();
    }catch(e){}
    return out; }; }
{ const _rl2 = readLines; readLines = function(){ const out = _rl2.apply(this, arguments);
    if(FXI && FXI.rate>0) out.forEach(l=>{ l.price = fxR(num(l.price)*FXI.rate); if(l.disc) l.disc = fxR(num(l.disc)*FXI.rate); if(l.stax) l.stax = Math.round(num(l.stax)*FXI.rate*1000)/1000; });
    return out; }; }

/* attach {cur, amt, rate} when saving */
{ const _sv = save; save = async function(col, id, data, quiet){
    try{
      if(data && typeof data==="object" && document.getElementById("sheet") && !document.getElementById("sheet").hidden){
        if(["expenses","income","vouchers"].includes(col) && document.getElementById("fxRow")){
          if(FXP && Math.abs(num(data.amount) - FXP.amt*FXP.rate) < 0.01){ data = {...data, fx:{cur:FXP.cur, amt:FXP.amt, rate:FXP.rate}}; }
          else if(data.fx){ data = {...data}; delete data.fx; }
        } else if(col==="invoices" && document.getElementById("fxi_cur")){
          if(FXI){ const tot = invCalc(data).total; data = {...data, fx:{cur:FXI.cur, rate:FXI.rate, amt:fxR(tot/FXI.rate)}}; }
          else if(data.fx){ data = {...data}; delete data.fx; }
        }
      }
    }catch(e){}
    return _sv.call(this, col, id, data, quiet); }; }
/* the invoice sheet shows the other currency too */
{ const _vis2 = viewInvSheet; viewInvSheet = function(id){ const r = _vis2.apply(this, arguments);
    try{ const x = S.invoices.find(i=>i.id===id); const g = document.querySelector("#sheetBody .grid2");
      if(x && x.fx && x.fx.cur && g && !document.querySelector("#sheetBody .fx-shown")){
        const tot = invCalc(x).total, r2 = num(x.fx.rate)||1;
        g.insertAdjacentHTML("beforebegin", `<div class="alert info fx-shown">${icon("repeat")}<span>${esc(t("fxShown",{c:x.fx.cur, x:fmt(tot/r2), r:x.fx.rate}))}</span></div>`); }
    }catch(e){}
    return r; }; }

/* «أسعار الصرف» */
function fxSheet(){
  fxAutoLoad().then(()=>{
    const list = fxOptions(); const fxMine0 = fxMine; const fxMineT = c => fxToday(c);
    openSheet({title:t("fxT"), top:`<p class="sub">${t("fxSub")}</p>${FXAUTO && !S.fxStale?"":`<div class="alert warn">${icon("alert")}<span>${t("fxNoNet")}</span></div>`}`,
      html:`<div class="list fx-list">${list.map(c=>{ const m = fxMineT(c), off = fxOfficial(c);
        return `<div class="row static fx-li"><div class="m"><b>${esc(fxName(c))} · ${c}</b><span class="sub">${off?esc(t("fxOfficial",{r:off})):""}${m?` · ${esc(t("fxMine"))}`:""}</span></div>
          <input class="fx-in" name="r_${c}" inputmode="decimal" autocomplete="off" value="${m?esc(String(m.rate)):""}" placeholder="${off||""}" aria-label="${esc(t("fxRateHint",{c, b:fxName(fxBase())}))}"></div>`; }).join("")}</div>
        <span class="hint">${esc(t("fxRateHint",{c:"USD", b:fxName(fxBase())}))}</span>`,
      submit: async v => {
        for(const c of list){ const raw = (v["r_"+c]||"").trim(), m = fxMine(c), mt = fxToday(c);
          if(raw===""){ if(m) await remove("rates", c); continue; }
          const n = num(toEn(raw)); if(n>0 && (!mt || Math.abs(num(mt.rate)-n)>1e-9)) await save("rates", c, {cur:c, rate:n, date:today()}, true); }
        toast(t("fxSaved")); render();
      }});
  });
}
Object.assign(A, {
  fxOpen: () => { const b = document.getElementById("fxOpen"); if(!b) return; b.insertAdjacentHTML("afterend", fxRowHtml(null)); b.remove(); fxAutoLoad().then(()=>fxSync(false)); fxSync(false); const a = document.getElementById("fx_amt"); if(a) a.focus(); },
  fxOff: () => { const row = document.getElementById("fxRow"); if(!row) return; FXP = null; row.insertAdjacentHTML("afterend", `<button type="button" class="linkbtn fx-open" id="fxOpen" data-act="fxOpen">${icon("repeat")}${t("fxBtn")}</button>`); row.remove(); },
  fxUseOff: () => { const c = document.getElementById("fx_cur"), r = document.getElementById("fx_rate"); if(c && r){ r.value = fxOfficial(c.value) || ""; fxSync(true); } },
  rateSheet: () => fxSheet(),
});
{ const _vm3 = viewMore; viewMore = function(){ let h = _vm3.apply(this, arguments);
    try{ if(pmAny(["money","sales","purchases","cash"], 1)){ const tl = `<button type="button" class="mtile" data-act="rateSheet">${icon("repeat")}<span><b>${esc(t("mrFx"))}</b><small>${esc(t("mrFxS"))}</small></span></button>`;
      let i = 0; h = h.replace(/<\/div><\/section>/g, m => { i++; return i===3 ? tl + m : m; }); } }catch(e){}
    return h; }; }

/* =====================================================================
   v32 · الموزعين: خطوط السير، زيارة المحلات بالترتيب، تحميل السيارة وجردها آخر اليوم، وتقرير المندوب.
   خط السير: {name, days:[0..6], shops:[partyId…], rep}   الزيارة: {routeId, partyId, date, result:"none", note}
   تحميل السيارة: {routeId, date, load:{itemId:qty}, count:{itemId:qty}}
   ===================================================================== */
Object.assign(L, {
  rtT:["خطوط السير","Routes"], rtSub:["رتّب محلاتك على خطوط لكل يوم، وزورها بالترتيب: بيع، تحصيل، مرتجع، أو «ما في طلب».","Put your shops on a route for each day and visit them in order: sell, collect, return or “no order”."],
  mrRt:["خطوط السير","Routes"], mrRtS:["زيارات المحلات والسيارة","Shop visits and the van"],
  rtNew:["خط جديد","New route"], rtEdit:["عدّل الخط","Edit route"], rtName:["اسم الخط","Route name"], rtNamePh:["مثلاً: خط الزرقاء","e.g. Zarqa route"],
  rtDays:["أيامه","Days"], rtShops:["المحلات (بالترتيب اللي بتزورها فيه)","Shops (in visiting order)"], rtRep:["المندوب","Rep"], rtRepPh:["اسم المندوب (اختياري)","Rep name (optional)"],
  rtNoShops:["ضيف زباين أول، وبعدين حطهم على الخط.","Add customers first, then put them on the route."],
  rtNone:["لسا ما في خطوط سير.","No routes yet."], rtToday:["خطوط اليوم","Today's routes"], rtOther:["باقي الخطوط","Other routes"],
  rtShopsN:["{n} محل","{n} shops"], rtDoneN:["زرت {a} من {b}","Visited {a} of {b}"],
  rtSell:["بيع","Sell"], rtCollect:["تحصيل","Collect"], rtReturn:["مرتجع","Return"], rtNoOrder:["ما في طلب","No order"],
  rtVisited:["تمّت الزيارة","Visited"], rtOwes:["عليه {x}","Owes {x}"], rtNoOrderSaved:["انسجّل: ما في طلب عند {x}","Saved: no order at {x}"],
  rtVan:["السيارة","The van"], rtLoad:["تحميل الصبح","Morning load"], rtCount:["جرد آخر اليوم","End-of-day count"],
  rtLoadSub:["كم حمّلت من كل صنف بالسيارة اليوم؟","How much of each item did you load today?"],
  rtCountSub:["كم ضايل بالسيارة فعلياً؟ بنقارنه مع المحمّل ناقص المبيع.","How much is actually left? We compare it with loaded minus sold."],
  rtItem:["الصنف","Item"], rtLoaded:["محمّل","Loaded"], rtSold:["انباع","Sold"], rtBack:["مرتجع","Returned"], rtLeft:["المفروض يضل","Should be left"], rtActual:["فعلياً","Actual"], rtDiff:["الفرق","Difference"],
  rtNoItems:["ضيف أصناف بالمخزون أول.","Add stock items first."],
  rtReport:["تقرير اليوم","Today's report"], rtVisits:["زيارات","Visits"], rtSales:["مبيعات","Sales"], rtCollected:["تحصيل","Collected"], rtReturns:["مرتجعات","Returns"], rtNoOrders:["ما في طلب","No order"],
  rtShare:["ابعت التقرير","Send report"], rtRepTxt:["تقرير {r} · {d}\nزيارات: {v} من {n}\nمبيعات: {s}\nتحصيل: {c}\nمرتجعات: {b}\nما في طلب: {o}","{r} report · {d}\nVisits: {v} of {n}\nSales: {s}\nCollected: {c}\nReturns: {b}\nNo order: {o}"],
  rtDel:["احذف الخط","Delete route"], rtOpen:["افتح الخط","Open route"], rtSaved:["انحفظ الخط ✓","Route saved ✓"],
  rtDay0:["أحد","Sun"], rtDay1:["اثنين","Mon"], rtDay2:["ثلاثاء","Tue"], rtDay3:["أربعاء","Wed"], rtDay4:["خميس","Thu"], rtDay5:["جمعة","Fri"], rtDay6:["سبت","Sat"],
});
["routes","visits","vanloads"].forEach(c=>{ if(!COLS.includes(c)) COLS.push(c); S[c] = S[c] || []; });
const rtDow = d => new Date(d+"T12:00:00").getDay();
const rtById = id => S.routes.find(r=>r.id===id);
const rtParty = id => S.parties.find(p=>p.id===id);
function rtDayActs(rid, pid, d){
  const inv = S.invoices.filter(i=>!i.void && i.partyId===pid && i.date===d);
  return {
    sales: inv.filter(i=>i.type==="sale"), returns: inv.filter(i=>i.type==="saleReturn"),
    got: S.vouchers.filter(v=>v.type==="receipt" && v.partyId===pid && v.date===d),
    none: S.visits.filter(v=>v.partyId===pid && v.date===d && v.result==="none" && (!rid || v.routeId===rid)),
  };
}
function rtVisited(rid, pid, d){ const a = rtDayActs(rid, pid, d); return a.sales.length || a.returns.length || a.got.length || a.none.length; }
function rtStats(r, d){
  const shops = (r.shops||[]).filter(rtParty); let v=0, s=0, c=0, b=0, o=0;
  shops.forEach(pid=>{ const a = rtDayActs(r.id, pid, d); if(a.sales.length||a.returns.length||a.got.length||a.none.length) v++;
    s += a.sales.reduce((x,i)=>x+invCalc(i).total,0); b += a.returns.reduce((x,i)=>x+invCalc(i).total,0); c += a.got.reduce((x,g)=>x+num(g.amount),0); if(a.none.length) o++; });
  return {n:shops.length, v, s, c, b, o};
}
function viewRoutes(){
  if(S.rtOpen && rtById(S.rtOpen)) return viewRoute(rtById(S.rtOpen));
  const d = today(), dow = rtDow(d), all = [...S.routes].sort((a,b)=>String(a.name).localeCompare(String(b.name)));
  const td = all.filter(r=>(r.days||[]).map(Number).includes(dow)), other = all.filter(r=>!td.includes(r));
  const card = r => { const st = rtStats(r, d);
    return `<button type="button" class="row rt-card" data-act="rtOpen" data-id="${esc(r.id)}"><span class="avatar">${icon("route")}</span><div class="m"><b>${esc(r.name)}</b>
      <span class="sub">${esc([(r.days||[]).map(x=>t("rtDay"+Number(x))).join("، "), t("rtShopsN",{n:st.n}), r.rep||""].filter(Boolean).join(" · "))}</span></div>
      ${td.includes(r) ? `<span class="pill ${st.v>=st.n&&st.n?"good":""}">${esc(t("rtDoneN",{a:st.v,b:st.n}))}</span>` : ""}</button>`; };
  const add = canWrite("routes") ? `<button class="btn primary" data-act="rtNew">${icon("plus")}${t("rtNew")}</button>` : "";
  return v31Back() + pageHead(t("rtT"), t("rtSub"), add)
    + (all.length ? "" : `<div class="panel empty"><b>${t("rtNone")}</b></div>`)
    + (td.length ? `<h2 class="sec-h">${t("rtToday")}</h2><div class="list">${td.map(card).join("")}</div>` : "")
    + (other.length ? `<h2 class="sec-h">${t("rtOther")}</h2><div class="list">${other.map(card).join("")}</div>` : "");
}
function viewRoute(r){
  const d = today(), st = rtStats(r, d), w = canWrite("invoices",{type:"sale"});
  const shops = (r.shops||[]).map(rtParty).filter(Boolean);
  const shop = (p, i) => { const done = rtVisited(r.id, p.id, d), bal = partyBal(p.id);
    return `<div class="panel rt-shop ${done?"done":""}"><div class="rt-top"><span class="rt-n">${i+1}</span><div class="m"><b>${esc(p.name)}</b>
      <span class="sub">${done?`${icon("check")} ${esc(t("rtVisited"))}`:""}${bal>0.005?` ${esc(t("rtOwes",{x:moneyTxt(bal)}))}`:""}${p.phone?` · <span class="ltr">${esc(p.phone)}</span>`:""}</span></div></div>
      ${w ? `<div class="rt-acts"><button type="button" class="btn sm primary" data-act="rtSell" data-id="${esc(p.id)}">${icon("file")}${t("rtSell")}</button><button type="button" class="btn sm" data-act="rtCollect" data-id="${esc(p.id)}">${icon("bank")}${t("rtCollect")}</button><button type="button" class="btn sm" data-act="rtReturn" data-id="${esc(p.id)}">${icon("repeat")}${t("rtReturn")}</button><button type="button" class="btn sm ghost" data-act="rtNone" data-id="${esc(p.id)}">${t("rtNoOrder")}</button></div>` : ""}</div>`; };
  const k = (l, v) => `<div class="kpi"><span class="label">${esc(l)}</span><b>${v}</b></div>`;
  return `<button type="button" class="linkbtn v31-back" data-act="rtBack">${t("rtT")}</button>`
    + pageHead(esc(r.name), esc([(r.days||[]).map(x=>t("rtDay"+Number(x))).join("، "), r.rep||""].filter(Boolean).join(" · ")), canWrite("routes") ? `<button class="btn" data-act="rtEdit" data-id="${esc(r.id)}">${icon("gear")}${t("rtEdit")}</button>` : "")
    + `<div class="kpis rt-k">${k(t("rtVisits"), `${st.v}/${st.n}`)}${k(t("rtSales"), money(st.s))}${k(t("rtCollected"), money(st.c))}${k(t("rtReturns"), money(st.b))}</div>
      <div class="grid2 rt-van"><button type="button" class="btn" data-act="rtLoad" data-id="${esc(r.id)}">${icon("upload")}${t("rtLoad")}</button><button type="button" class="btn" data-act="rtCount" data-id="${esc(r.id)}">${icon("grid")}${t("rtCount")}</button></div>
      <div class="rt-shops">${shops.map(shop).join("") || `<div class="panel empty"><b>${t("rtNoShops")}</b></div>`}</div>
      <button type="button" class="btn primary big" data-act="rtShare" data-id="${esc(r.id)}">${icon("send")}${t("rtShare")}</button>`;
}
function rtForm(r){
  const opts = partyOptions("sale");
  if(!opts.length && !r){ toast(t("rtNoShops")); }
  openSheet({title: r ? t("rtEdit") : t("rtNew"),
    fields:[{name:"name", label:t("rtName"), value:r?r.name:"", ph:t("rtNamePh"), max:60},
      {name:"days", type:"multichips", label:t("rtDays"), value:(r?r.days:[rtDow(today())]).map(String), options:[0,1,2,3,4,5,6].map(i=>[String(i), t("rtDay"+i)])},
      {name:"rep", label:t("rtRep"), value:r?r.rep||"":"", ph:t("rtRepPh"), max:60}],
    html: opts.length ? `<div class="field"><span class="flabel">${t("rtShops")}</span><div class="rt-pick" id="rtPick">${opts.map(([id,n])=>{ const i = r ? (r.shops||[]).indexOf(id) : -1;
        return `<label class="rt-pi"><input type="checkbox" name="shops" value="${esc(id)}" ${i>=0?"checked":""} data-o="${i>=0?i:""}"><span><i class="rt-ord">${i>=0?i+1:""}</i>${esc(n)}</span></label>`; }).join("")}</div></div>` : `<div class="alert warn">${icon("alert")}<span>${t("rtNoShops")}</span></div>`,
    del: r ? {label:t("rtDel"), run: async()=>{ const ok = await remove("routes", r.id); if(ok){ S.rtOpen = null; render(); } return ok; }} : null,
    submit: async v => {
      const name = (v.name||"").trim(); if(name.length<2){ toast(t("rtName")); return false; }
      const order = [...document.querySelectorAll('#rtPick input[name="shops"]:checked')].sort((a,b)=>num(a.dataset.o||999)-num(b.dataset.o||999)).map(i=>i.value);
      const id = r ? r.id : newId();
      const ok = await save("routes", id, {...(r?strip(r):{}), name, days:(v.days||[]).map(Number).filter(x=>x>=0&&x<=6), rep:(v.rep||"").slice(0,60), shops:order});
      if(ok){ toast(t("rtSaved")); S.rtOpen = id; render(); } return ok;
    }});
}
/* tapping shops numbers them in visiting order */
document.addEventListener("change", e => {
  const el = e.target; if(!el || el.name!=="shops" || !el.closest("#rtPick")) return;
  const boxes = [...document.querySelectorAll('#rtPick input[name="shops"]')];
  if(el.checked){ el.dataset.o = String(Math.max(-1, ...boxes.filter(b=>b.checked && b!==el && b.dataset.o!=="").map(b=>num(b.dataset.o))) + 1); } else el.dataset.o = "";
  boxes.filter(b=>b.checked).sort((a,b)=>num(a.dataset.o)-num(b.dataset.o)).forEach((b,i)=>{ b.dataset.o = String(i); });
  boxes.forEach(b=>{ const o = b.parentElement.querySelector(".rt-ord"); if(o) o.textContent = b.checked ? String(num(b.dataset.o)+1) : ""; });
});
function rtVan(rid){ const d = today(); return S.vanloads.find(v=>v.routeId===rid && v.date===d) || null; }
function rtSoldToday(r){
  const d = today(), sold = {}, back = {};
  (r.shops||[]).forEach(pid=>{ S.invoices.filter(i=>!i.void && i.partyId===pid && i.date===d && ["sale","saleReturn"].includes(i.type)).forEach(i=>{
    (i.lines||[]).forEach(l=>{ if(!l.itemId) return; const m = i.type==="sale" ? sold : back; m[l.itemId] = (m[l.itemId]||0) + num(l.qty); }); }); });
  return {sold, back};
}
function rtVanSheet(rid, mode){
  const r = rtById(rid); if(!r) return;
  const items = S.items.filter(i=>!i.archived && !i.service);
  if(!items.length){ toast(t("rtNoItems")); return; }
  const v = rtVan(rid) || {}, load = v.load || {}, cnt = v.count || {}, sb2 = rtSoldToday(r);
  const rows = items.map(it=>{ const L0 = num(load[it.id]), sold = num(sb2.sold[it.id]), back = num(sb2.back[it.id]), left = L0 - sold + back;
    if(mode==="count" && !L0 && !sold) return "";
    return `<div class="row static rt-vr"><div class="m"><b>${esc(it.name)}</b>${mode==="count"?`<span class="sub">${esc(t("rtLoaded"))} ${fmt(L0)} · ${esc(t("rtSold"))} ${fmt(sold)}${back?` · ${esc(t("rtBack"))} ${fmt(back)}`:""} · ${esc(t("rtLeft"))} <b>${fmt(left)}</b></span>`:""}</div>
      <input class="fx-in" name="q_${esc(it.id)}" inputmode="decimal" autocomplete="off" value="${mode==="load"?(load[it.id]!=null?esc(String(load[it.id])):""):(cnt[it.id]!=null?esc(String(cnt[it.id])):"")}" placeholder="${mode==="count"?fmt(left):"0"}" aria-label="${esc(it.name)}"></div>`; }).join("");
  openSheet({title:`${t(mode==="load"?"rtLoad":"rtCount")} · ${r.name}`, top:`<p class="sub">${t(mode==="load"?"rtLoadSub":"rtCountSub")}</p>`, html:`<div class="list">${rows || `<div class="panel empty"><b>${t("rtLoadSub")}</b></div>`}</div><div id="rtDiff"></div>`,
    submit: async vv => {
      const out = {}; items.forEach(it=>{ const raw = (vv["q_"+it.id]||"").trim(); if(raw!=="") out[it.id] = num(toEn(raw)); });
      const id = (v.id) || (today()+"_"+rid);
      const data = {...(v.id?strip(v):{routeId:rid, date:today()}), [mode==="load"?"load":"count"]:out};
      const ok = await save("vanloads", id, data); if(!ok) return false;
      if(mode==="count"){
        const diffs = items.map(it=>{ if(out[it.id]==null) return null; const left = num(load[it.id]) - num(sb2.sold[it.id]) + num(sb2.back[it.id]); const dlt = Math.round((out[it.id]-left)*1000)/1000; return dlt ? `${it.name}: ${dlt>0?"+":""}${fmt(dlt)}` : null; }).filter(Boolean);
        toast(diffs.length ? `${t("rtDiff")}: ${diffs.slice(0,3).join(" · ")}` : t("rtSaved"));
      } else toast(t("rtSaved"));
      render();
    }});
}
function rtShare(rid){
  const r = rtById(rid); if(!r) return; const d = today(), st = rtStats(r, d);
  openWa(t("rtRepTxt", {r:r.name + (r.rep?` (${r.rep})`:""), d, v:st.v, n:st.n, s:moneyTxt(st.s), c:moneyTxt(st.c), b:moneyTxt(st.b), o:st.o}));
}
Object.assign(A, {
  routes: () => { closeSheet(); S.v30 = "more"; S.view = "routes"; S.rtOpen = null; scrollTo(0,0); render(); },
  rtOpen: id => { S.rtOpen = id; scrollTo(0,0); render(); }, rtBack: () => { S.rtOpen = null; scrollTo(0,0); render(); },
  rtNew: () => rtForm(null), rtEdit: id => rtForm(rtById(id)),
  rtSell: pid => invForm(null, {type:"sale", partyId:pid}), rtReturn: pid => invForm(null, {type:"saleReturn", partyId:pid}),
  rtCollect: pid => voucherForm(null, {type:"receipt", partyId:pid}),
  rtNone: async pid => { const r = rtById(S.rtOpen), p = rtParty(pid); if(!r || !p) return;
    if(await save("visits", newId(), {routeId:r.id, partyId:pid, date:today(), result:"none"})) toast(t("rtNoOrderSaved",{x:p.name})); },
  rtLoad: id => rtVanSheet(id, "load"), rtCount: id => rtVanSheet(id, "count"), rtShare: id => rtShare(id),
});
{ const _vh2 = viewHome; viewHome = function(){ if(S.view==="routes") return viewRoutes(); return _vh2.apply(this, arguments); }; }
{ const _cur2 = v30Cur; v30Cur = function(){ if(S.view==="routes") return "more"; return _cur2.apply(this, arguments); }; }
{ const _vm4 = viewMore; viewMore = function(){ let h = _vm4.apply(this, arguments);
    try{ if(pmAny(["sales"], 1)){ const tl = `<button type="button" class="mtile" data-act="routes">${icon("route")}<span><b>${esc(t("mrRt"))}</b><small>${esc(t("mrRtS"))}</small></span></button>`;
      let i = 0; h = h.replace(/<\/div><\/section>/g, m => { i++; return i===2 ? tl + m : m; }); } }catch(e){}
    return h; }; }

/* =====================================================================
   v32 · الدعم بيجاوب لحاله على الأسئلة المتكررة (قبل ما توصل الرسالة للفريق)، وصفحة «ادعُ صاحب شغل» دايمة.
   ===================================================================== */
if(typeof OUTBOX_COLS!=="undefined") ["visits","vanloads"].forEach(c=>{ if(!OUTBOX_COLS.includes(c)) OUTBOX_COLS.push(c); });
const FAQ = [
  {k:["احذف","حذف","امسح","شيل","delete","remove"], q:["كيف بحذف فاتورة أو مصروف؟","How do I delete an invoice or expense?"],
   a:["افتح الفاتورة أو المصروف واضغط **حذف** تحت. اللي بينحذف بيروح على **المزيد ← سلة المحذوفات** 30 يوم، ومنها بترجّعه.\nالفاتورة اللي انبعتت للضريبة (جو فوترة) ما بتنحذف، بتعملها **مرتجع**.","Open it and tap **Delete** at the bottom. Deleted items stay in **More → Recently deleted** for 30 days so you can restore them.\nAn invoice already sent to JoFotara can't be deleted; make a **return** instead."]},
  {k:["رجع","ارجع","استرجع","سلة","restore","trash"], q:["حذفت إشي بالغلط، كيف برجّعه؟","I deleted something by mistake"],
   a:["روح على **المزيد ← سلة المحذوفات** واضغط **رجّع** جنبه. بيضل هناك 30 يوم.","Go to **More → Recently deleted** and tap **Restore**. Items stay there for 30 days."]},
  {k:["اطبع","طباعة","pdf","print","ايصال","إيصال"], q:["كيف بطبع الفاتورة؟","How do I print an invoice?"],
   a:["افتح الفاتورة واضغط **PDF / طباعة**. من نقطة البيع: بعد البيع اضغط **اطبع الإيصال**.","Open the invoice and tap **PDF / Print**. In the point of sale, tap **Print receipt** after the sale."]},
  {k:["مستودع","مستودعات","مخزن","مخازن","warehouse","store"], q:["كيف بضيف مستودع ثاني؟","How do I add another warehouse?"],
   a:["روح على **المزيد ← المخزون**. فوق في أزرار المستودعات، اضغط **+** وضيف مستودع جديد. وعشان تنقل بضاعة بينهم: افتح الصنف واضغط **نقل لمستودع ثاني**.","Go to **More → Stock**. In the warehouse buttons at the top tap **+** to add one. To move goods, open the item and tap **Move to another warehouse**."]},
  {k:["اصل","أصل","أصول","اصول","رفوف","مكنة","مكينة","سيارة","asset"], q:["كيف بسجّل الأصول (رفوف، مكنة، سيارة)؟","How do I record fixed assets?"],
   a:["روح على **المزيد ← الأصول الثابتة ← أصل جديد**. اكتب السعر وتاريخ الشراء والعمر، ودفتر بيحسب الاستهلاك كل شهر لحاله.","Go to **More → Fixed assets → New asset**. Enter the price, purchase date and useful life; Daftar books the monthly depreciation."]},
  {k:["صلاحي","موظف يدخل","محاسب","حساب ثاني","فريق","ادعو","دعوة","permission","team","invite"], q:["كيف بخلّي موظف أو محاسب يدخل معي؟","How do I add a staff member or accountant?"],
   a:["من صفحة **حساب الشركة** اضغط **فريق الشركة على دفتر ← ضيف شخص**. اختار شو بيشتغل (محاسب مشتريات، كاشير، مدير مشروع…) أو حدد الأقسام بإيدك، وابعتله الرابط.","Open **Company account → Team on Daftar → Add a person**. Pick what they do (purchasing, cashier, project manager…) or choose sections yourself, then send the link."]},
  {k:["دولار","عملة","عملات","صرف","يورو","ليرة","dollar","currency","exchange"], q:["كيف بسجّل بالدولار أو بعملة ثانية؟","How do I record in dollars or another currency?"],
   a:["عند المبلغ اضغط **بعملة ثانية**، اختار العملة واكتب المبلغ، والسعر بيتعبّى لحاله. بالفاتورة اختار **عملة الفاتورة** فوق الأصناف.\nالأسعار بتتحدّث لحالها كل يوم، وإذا بدك سعر غير لليوم بتغيّره من **المزيد ← أسعار الصرف**.","Under the amount tap **In another currency**; the rate fills in. On invoices pick the **Invoice currency** above the items.\nRates update daily; to use a different rate today, change it in **More → Exchange rates**."]},
  {k:["ضريبة","جو فوترة","فوترة","jofotara","einvoice","qr"], q:["كيف بربط دفتر مع جو فوترة؟","How do I link with JoFotara?"],
   a:["روح على **المزيد ← الربط مع الضريبة** وحط الرقم الضريبي ومفاتيح جو فوترة (من بوابة الضريبة). بعدها بكل فاتورة بيع بيطلع زر **ابعت للضريبة** وبيرجع رمز QR.","Go to **More → Link with tax**, enter your tax number and JoFotara keys. Each sale invoice then gets **Send to JoFotara** and the official QR."]},
  {k:["اقرار","إقرار","تقرير الضريبة","tax report","vat return"], q:["وين تقرير ضريبة المبيعات؟","Where is the sales-tax report?"],
   a:["**المزيد ← تقرير الضريبة**. اختار الفترة (هالشهرين مثلاً)، وبيطلعلك ضريبة المبيعات والمشتريات والصافي، وبتصدره Excel.","**More → Tax report**. Pick the period and you get output, input and net tax, with Excel export."]},
  {k:["رابط للزبون","ابعت الفاتورة","واتس","واتساب","whatsapp","link"], q:["كيف بعث الفاتورة للزبون؟","How do I send an invoice to a customer?"],
   a:["افتح الفاتورة واضغط **رابط للزبون ← ابعته على الواتساب**. الزبون بيفتحها بدون حساب.","Open the invoice and tap **Link for the customer → Send on WhatsApp**. They open it without an account."]},
  {k:["دوام","بصمة","حضور","attendance","check in"], q:["كيف العامل بيسجّل دوامه من تلفونه؟","How do workers check in from their phone?"],
   a:["افتح العامل من **الموظفين** واضغط **رابط الدوام** وابعتله ياه. بيكبس «وصلت» و«روّحت» والوقت بينسجّل من السيرفر.","Open the worker under **Staff**, tap **Attendance link** and send it. They tap “Arrived” and “Left”; the time comes from the server."]},
  {k:["خط سير","خطوط","مندوب","موزع","زيارة","route","rep","van"], q:["كيف بستعمل خطوط السير للمندوبين؟","How do routes work for reps?"],
   a:["**المزيد ← خطوط السير ← خط جديد**: اختار الأيام والمحلات بالترتيب. كل يوم بتفتح الخط وبتزور المحلات: بيع، تحصيل، مرتجع، أو «ما في طلب»، وبآخر اليوم بتبعث التقرير.","**More → Routes → New route**: pick days and shops in order. Each day open it and visit: sell, collect, return or “no order”, then send the day's report."]},
  {k:["excel","اكسل","إكسل","تصدير","صدر","export","نسخة"], q:["كيف بطلّع كل بياناتي Excel؟","How do I export everything to Excel?"],
   a:["من **حساب الشركة ← إعدادات الشركة** اضغط **صدّر كل شي Excel**. بيطلعلك ملف فيه شيت لكل قسم.","Open **Company account → Company settings** and tap **Export everything to Excel**."]},
  {k:["كلمة السر","باسورد","نسيت","password","forgot"], q:["نسيت كلمة السر","I forgot my password"],
   a:["بصفحة الدخول اضغط **نسيت كلمة السر**، بيوصلك رمز على إيميلك، اكتبه وحط كلمة سر جديدة.","On the sign-in page tap **Forgot password**; type the code from your email and set a new one."]},
  {k:["ايفون","آيفون","iphone","ios","تثبيت","نزل","install"], q:["كيف بنزّل دفتر على الآيفون؟","How do I install on iPhone?"],
   a:["افتح daftarapp.co/get من **Safari**، اضغط زر المشاركة ⬆️ وبعدين **إضافة إلى الشاشة الرئيسية**.","Open daftarapp.co/get in **Safari**, tap Share ⬆️ then **Add to Home Screen**."]},
];
const faqNorm = s => String(s||"").toLowerCase().replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[^\p{L}\p{N}\s]/gu," ");
function faqMatch(text){
  const q = faqNorm(text); if(q.trim().length < 3) return [];
  return FAQ.map(f=>({f, s:f.k.reduce((n,k)=>n + (q.includes(faqNorm(k).trim()) ? 2 + k.length/10 : 0), 0)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,2).map(x=>x.f);
}
const faqCard = f => `<details class="faq-a" open><summary>${icon("check")}${esc(LANG==="en"?f.q[1]:f.q[0])}</summary><div>${md(LANG==="en"?f.a[1]:f.a[0])}</div></details>`;
{ const _ntp = newTicketPane; newTicketPane = function(){
    let h = _ntp.apply(this, arguments);
    const list = `<details class="faq-all"><summary>${t("faqAll")}</summary><div class="faq-list">${FAQ.map(f=>`<details class="faq-a"><summary>${esc(LANG==="en"?f.q[1]:f.q[0])}</summary><div>${md(LANG==="en"?f.a[1]:f.a[0])}</div></details>`).join("")}</div></details>`;
    return h.replace('<div class="field"><label for="nt_msg">', `${list}<div id="faqLive" aria-live="polite"></div><div class="field"><label for="nt_msg">`); }; }
document.addEventListener("input", e => {
  if(!e.target || e.target.id!=="nt_msg") return;
  const box = document.getElementById("faqLive"); if(!box) return;
  const m = faqMatch(e.target.value);
  box.innerHTML = m.length ? `<span class="hint">${t("faqMaybe")}</span>${m.map(faqCard).join("")}` : "";
});
Object.assign(L, {
  faqAll:["أسئلة متكررة","Common questions"], faqMaybe:["يمكن هاد اللي بتدوّر عليه:","Maybe this is what you need:"],
  rfT:["ادعُ صاحب شغل","Invite a business owner"], rfSub:["ابعت رابطك لأي صاحب محل أو شركة. لما يسجّل منه، بينحسب إلك.","Send your link to any business owner. When they sign up with it, it counts for you."],
  rfCode:["كودك","Your code"], rfInvited:["سجّلوا من رابطك","Signed up with your link"], rfValid:["بلّشوا يشتغلوا فعلاً","Actually using it"],
  rfMsg:["أنا بستعمل دفتر لحسابات شغلي: فواتير ومصاريف وشيكات وموظفين، ومربوط مع جو فوترة. جرّبه من هون:\n{link}","I use Daftar for my business accounts: invoices, expenses, cheques, staff, linked with JoFotara. Try it here:\n{link}"],
  rfLoading:["لحظة…","One moment…"], mrRf:["ادعُ صاحب شغل","Invite a business"], mrRfS:["رابطك الخاص","Your personal link"],
});
function rfSheet(){
  if(!IVS){ invLoad(true); }
  const draw = () => {
    if(!IVS){ return `<p class="hint">${t("rfLoading")}</p>`; }
    const link = invLink();
    return `<p class="sub">${t("rfSub")}</p><div class="invite"><span class="label">${t("rfCode")}</span><b class="code-big ltr">${esc(IVS.code||"")}</b>
      <div class="two"><button type="button" class="btn primary" data-act="rfSend">${icon("send")}${t("sendWa")}</button><button type="button" class="btn" data-act="copyText" data-text="${esc(link)}">${icon("link")}${t("copyLink")}</button></div></div>
      <div class="kpis"><div class="kpi"><span class="label">${t("rfInvited")}</span><b>${num(IVS.invited)}</b></div><div class="kpi"><span class="label">${t("rfValid")}</span><b>${num(IVS.valid)}</b></div></div>
      ${IVS.active ? inviteHomeCard() : ""}`;
  };
  openSheet({title:t("rfT"), noSave:true, html:`<div id="rfBox">${draw()}</div>`});
  if(!IVS){ let n = 0; const tm = setInterval(()=>{ n++; const b = document.getElementById("rfBox"); if(!b){ clearInterval(tm); return; } if(IVS || n>20){ b.innerHTML = draw(); clearInterval(tm); } }, 300); }
}
Object.assign(A, { rfOpen: () => rfSheet(), rfSend: () => { if(IVS) openWa(t("rfMsg",{link:invLink()})); } });
{ const _vm5 = viewMore; viewMore = function(){ let h = _vm5.apply(this, arguments);
    try{ if(!window.DEMO_MODE){ const tl = `<button type="button" class="mtile" data-act="rfOpen">${icon("trophy")}<span><b>${esc(t("mrRf"))}</b><small>${esc(t("mrRfS"))}</small></span></button>`;
      let i = 0; h = h.replace(/<\/div><\/section>/g, m => { i++; return i===3 ? tl + m : m; }); } }catch(e){}
    return h; }; }

/* =====================================================================
   v32 · زر الرجوع (أندرويد وتطبيق جوجل بلاي): بيسكّر اللي مفتوح أو بيرجع خطوة، زي أي تطبيق،
   بدل ما يطلع من دفتر كله. وعلى الرئيسية: كبسة رجوع ثانية خلال ثانيتين بتطلع.
   ===================================================================== */
Object.assign(L, { bkExit:["اكبس رجوع مرة ثانية عشان تطلع","Press back again to exit"] });
const BKN = { armed:false, exitAt:0 };
function bkArm(){ if(BKN.armed) return; try{ history.pushState({dft:1}, "", location.href); BKN.armed = true; }catch(e){} }
window.addEventListener("popstate", () => {
  if(!BKN.armed) return;
  BKN.armed = false;
  if(typeof S==="undefined" || S.screen!=="app"){ history.back(); return; }
  const sheet = document.getElementById("sheet");
  try{
    if(typeof VX!=="undefined" && VX.open) vxClose();
    else if(S.chat && S.chat.open) closeChat();
    else if(sheet && !sheet.hidden) closeSheet();
    else if(S.view==="routes" && S.rtOpen){ S.rtOpen = null; render(); }
    else if(S.view==="unit") A.go("units");
    else if(["taxrep","ccrep","assets","routes"].includes(S.view)) A.go("more");
    else if(S.view!=="home" || S.v30) A.go("home");
    else if(Date.now() - BKN.exitAt < 2000){ history.back(); return; }   // second press on the home page: leave the app
    else { BKN.exitAt = Date.now(); toast(t("bkExit")); }
  }catch(e){}
  bkArm();
});
setInterval(() => { if(typeof S!=="undefined" && S.screen==="app" && !BKN.armed) bkArm(); }, 800);
