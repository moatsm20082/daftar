
/* =====================================================================
   v30 — simpler sections
   - Bottom bar: الرئيسية · الناس · + · الفواتير (المشاريع for project businesses) · المزيد
   - «الناس»: customers and suppliers in one list, each with what they owe or are owed.
   - «المزيد»: every other section as big tiles, grouped (money, work, tools).
   - Home opens with three numbers: owed to you, you owe, cash on hand.
   Nothing moves or disappears; it's all where it was, just easier to reach.
   ===================================================================== */
Object.assign(L, {
  nvPeople:["الناس","People"], nvInv:["الفواتير","Invoices"], nvMore:["المزيد","More"],
  nvPeopleSub:["الزباين والموردين وأرصدتهم","Customers, suppliers and balances"],
  mrMoney:["الفلوس","Money"], mrWork:["الشغل","Work"], mrTools:["أدوات","Tools"],
  mrMoves:["الحركات","Movements"], mrMovesS:["كل الدخل والمصاريف","All income and spending"],
  mrCheques:["الشيكات","Cheques"], mrChequesS:["اللي إلك واللي عليك","In and out"],
  mrRadar:["السيولة","Cash flow"], mrRadarS:["شو جاي الأسابيع الجاية","What's coming"],
  mrReports:["التقارير","Reports"], mrReportsS:["الأرباح والمبيعات والمصاريف","Profit, sales, spending"],
  mrStock:["المخزون","Stock"], mrStockS:["الأصناف والكميات","Items and quantities"],
  mrGl:["المحاسبة","Accounting"], mrGlS:["القيود والحسابات (للمحاسب)","Journals and accounts (for your accountant)"],
  mrUnitsS:["كل شغلة أو فرع لحاله","Each job or branch on its own"], mrTeam:["الفريق","Team"], mrTeamS:["العمال والدوام والرواتب","Staff, attendance, pay"],
  mrPos:["نقطة بيع","Point of sale"], mrPosS:["كاشير سريع للمحل","Quick checkout"],
  mrCash:["سكّر الصندوق","Close the till"], mrCashS:["عدّ الكاش","Count the cash"],
  mrBank:["كشف البنك","Bank statement"], mrBankS:["صوّره وبينسجّل","Snap it to record"],
  mrSnap:["صوّر","Snap"], mrSnapS:["وصل أو فاتورة أو شيك","Receipt, invoice or cheque"],
  mrTrash:["سلة المحذوفات","Recently deleted"], mrTrashS:["رجّع اللي انحذف","Bring back deleted items"],
  mrEinv:["الربط مع الضريبة","E-invoicing"], mrEinvS:["جو فوترة","JoFotara"],
  mrAcct:["حساب الشركة","Business account"], mrAcctS:["الإعدادات والفريق والخصوصية","Settings, team, privacy"],
  mrHelp:["الدعم","Support"], mrHelpS:["احكي معنا","Talk to us"],
  trOwed:["إلك عند الناس","Owed to you"], trOwe:["عليك للناس","You owe"], trCash:["معك بالصندوق","Cash on hand"],
});

const V30_PROJ = ["contracting","realestate","events","manufacturing","agriculture"];
const v30Proj = () => { try{ return V30_PROJ.includes(ST().type); }catch(e){ return false; } };
S.v30 = S.v30 || null;

/* where the bottom bar's highlight goes */
function v30Cur(){
  if(S.v30==="people" && S.view==="money" && S.btab==="parties") return "people";
  if(S.v30==="invoices" && S.view==="money" && S.btab==="invoices") return "invoices";
  if(S.view==="more") return "more";
  if(S.view==="unit" || S.view==="units") return v30Proj() ? "units" : "more";
  if(S.view==="money" || S.view==="team") return "more";
  return "home";
}
{ const _shell = shell; shell = function(body){
    let h = _shell.apply(this, arguments);
    try{
      const cur = v30Cur();
      const it = (k, ic, l) => `<button class="nav-i ${cur===k?"on":""}" data-act="go" data-id="${k}" ${cur===k?'aria-current="page"':""}>${icon(ic)}<span>${esc(l)}</span></button>`;
      const center = activeUnits().length ? "quick" : "newUnit";
      const fourth = v30Proj() ? it("units","folder",tv("navUnits")) : it("invoices","file",t("nvInv"));
      const nav = `<nav class="bottom-nav ds-nav" aria-label="${t("navHome")}">${it("home","home",t("navHome"))}${it("people","users",t("nvPeople"))}<button class="nav-c" data-act="${center}" aria-label="${t("whatAdd")}"><span>${icon("plus")}</span></button>${fourth}${it("more","grid",t("nvMore"))}</nav>`;
      h = h.replace(/<nav class="bottom-nav ds-nav"[\s\S]*?<\/nav>/, nav);
      const side = `${it("home","home",t("navHome"))}${it("people","users",t("nvPeople"))}${it("invoices","file",t("nvInv"))}${v30Proj()?it("units","folder",tv("navUnits")):""}${it("more","grid",t("nvMore"))}`;
      h = h.replace(/(<nav class="side-nav"[^>]*>)[\s\S]*?(<button class="nav-i" data-act="support")/, `$1${side}$2`);
    }catch(e){}
    return h;
  }; }

{ const _go = A.go; A.go = function(id){
    if(id==="people"){ S.v30 = "people"; S.view = "money"; S.btab = "parties"; scrollTo(0,0); render(); return; }
    if(id==="invoices"){ S.v30 = "invoices"; S.view = "money"; S.btab = "invoices"; scrollTo(0,0); render(); return; }
    if(id==="more"){ S.v30 = "more"; S.view = "more"; scrollTo(0,0); render(); return; }
    S.v30 = null; return _go.apply(this, arguments);
  }; }
{ const _bt = A.btab; A.btab = function(id){ S.v30 = null; return _bt.apply(this, arguments); }; }
A.owAll = () => { closeSheet(); S.pfilter = "customer"; A.go("people"); };

/* «الناس» and «الفواتير»: one clear page each, without the row of money tabs */
{ const _vb = viewBooks; viewBooks = function(){
    if(S.v30==="people" && S.btab==="parties")
      return pageHead(t("nvPeople"), t("nvPeopleSub"), `<button class="btn primary" data-act="newParty">${icon("plus")}${t("pNew")}</button>`) + viewParties();
    if(S.v30==="invoices" && S.btab==="invoices")
      return pageHead(t("nvInv"), "", `<div class="hbtns"><button class="btn" data-act="pos">${icon("bag")}${t("pos")}</button><button class="btn" data-act="newInv" data-id="purchase">${icon("minus")}${t("newPurchase")}</button><button class="btn primary" data-act="newInv" data-id="sale">${icon("plus")}${t("newSale")}</button></div>`) + viewInvoices();
    return _vb.apply(this, arguments);
  }; }

/* «المزيد» */
function viewMore(){
  const tile = (act, id, ic, k) => `<button type="button" class="mtile" data-act="${act}" ${id!=null?`data-id="${esc(id)}"`:""}>${icon(ic)}<span><b>${esc(t(k))}</b><small>${esc(t(k+"S"))}</small></span></button>`;
  const owner = ROLE==="owner" || !ROLE;
  const money = [tile("mrTab","moves","wallet","mrMoves"), tile("mrTab","cheques","bank","mrCheques"), tile("mrTab","radar","radar","mrRadar"), tile("mrTab","reports","book","mrReports"), tile("mrTab","stock","grid","mrStock"), tile("mrTab","gl","file","mrGl")];
  const work = [`<button type="button" class="mtile" data-act="go" data-id="units">${icon("folder")}<span><b>${esc(tv("navUnits"))}</b><small>${esc(t("mrUnitsS"))}</small></span></button>`, tile("go","team","users","mrTeam"), tile("pos",null,"bag","mrPos")];
  const tools = [tile("qCash",null,"wallet","mrCash"), tile("bkOpen",null,"bank","mrBank"), tile("snap",null,"camera","mrSnap")];
  if(typeof canDelete==="function" && canDelete("records") && !window.DEMO_MODE) tools.push(tile("trash",null,"repeat","mrTrash"));
  if(owner && !window.DEMO_MODE) tools.push(tile("einvLink",null,"shield","mrEinv"));
  tools.push(tile("account",null,"gear","mrAcct"), tile("support",null,"chat","mrHelp"));
  const grp = (k, list) => `<section class="mgrp"><h2>${esc(t(k))}</h2><div class="mgrid">${list.join("")}</div></section>`;
  return pageHead(t("nvMore"), "", "") + grp("mrMoney", money) + grp("mrWork", work) + grp("mrTools", tools);
}
Object.assign(A, { mrTab: id => { S.v30 = null; S.view = "money"; S.btab = id; scrollTo(0,0); render(); } });
{ const _vh = viewHome; viewHome = function(){ if(S.view==="more") return viewMore(); return _vh.apply(this, arguments); }; }

/* home: three numbers first */
{ const _top = dsHomeTop; dsHomeTop = function(){
    let h = _top.apply(this, arguments);
    try{
      let owed = 0, owe = 0;
      (S.parties||[]).filter(p=>!p.archived && !p.walkIn).forEach(p=>{ const b = partyBal(p.id); if(b>0.005) owed += b; else if(b<-0.005) owe += -b; });
      const cash = typeof cashExpected==="function" ? cashExpected() : 0;
      const trio = `<div class="ds-trio">
        <button type="button" class="tri" data-act="trGo" data-id="customer"><span class="label">${t("trOwed")}</span><b class="num pos">${money(Math.round(owed*1000)/1000)}</b></button>
        <button type="button" class="tri" data-act="trGo" data-id="supplier"><span class="label">${t("trOwe")}</span><b class="num ${owe>0.005?"due":""}">${money(Math.round(owe*1000)/1000)}</b></button>
        <button type="button" class="tri" data-act="qCash"><span class="label">${t("trCash")}</span><b class="num">${money(cash)}</b></button></div>`;
      const k = h.indexOf('<div class="ds-acts');
      h = k>=0 ? h.slice(0,k) + trio + h.slice(k) : trio + h;
    }catch(e){}
    return h;
  }; }
Object.assign(A, { trGo: id => { S.pfilter = id==="supplier" ? "supplier" : "customer"; A.go("people"); } });
