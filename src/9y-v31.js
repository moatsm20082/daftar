
/* =====================================================================
   v31
   - «رابط للزبون»: the customer opens the invoice from WhatsApp, no account (daftarapp.co/i/#…).
   - «رابط الدوام»: each worker records arrival and leaving from their own phone (daftarapp.co/w/#…).
   - Recurring sale invoices can go to JoFotara by themselves.
   - «تقرير الضريبة»: sales and purchases tax for any period, ready for the sales-tax return.
   - «أرباح المشاريع والفروع»: profit of each project or branch side by side (cost centres).
   - «الأصول الثابتة»: cars, equipment… with monthly straight-line depreciation in the books.
   - «ادعُ محاسبك»: an invite code that joins as accountant or view-only.
   - Special sales tax (an amount per line) for companies registered for it on JoFotara.
   ===================================================================== */
Object.assign(L, {
  ilBtn:["رابط للزبون","Link for the customer"], ilT:["رابط الفاتورة","Invoice link"],
  ilSub:["الزبون بيفتح الفاتورة من الرابط بدون حساب، وبيقدر يطبعها. ما بيشوف ولا إشي غيرها.","The customer opens the invoice from the link, no account needed, and can print it. They see nothing else."],
  ilTxt:["مرحبا {p}،\nهاي فاتورتك رقم {n} من {co} بقيمة {x}:\n{link}\nشكراً إلك.","Hello {p},\nHere is invoice {n} from {co} for {x}:\n{link}\nThank you."],
  ilSend:["ابعته على الواتساب","Send on WhatsApp"], ilCopy:["انسخ الرابط","Copy link"], ilCopied:["انسخ ✓","Copied ✓"], ilStop:["وقّف الرابط","Turn the link off"], ilStopped:["الرابط وقف","Link turned off"],
  pkBtn:["رابط الدوام","Attendance link"], pkT:["رابط الدوام لـ {x}","Attendance link for {x}"],
  pkSub:["{x} بيفتح الرابط من تلفونه وبيكبس «وصلت» و«روّحت». الوقت بينسجّل من السيرفر، والموقع إذا سمح.","{x} opens the link on their phone and taps «arrived» and «left». The time comes from the server; the location if they allow it."],
  pkTxt:["مرحبا {x}،\nهاد رابط الدوام تبعك من {co}. افتحه كل يوم واكبس «وصلت» لما توصل و«روّحت» لما تروّح:\n{link}\nالرابط إلك لحالك، لا تبعته لحدا.","Hello {x},\nThis is your attendance link from {co}. Open it every day and tap «arrived» and «left»:\n{link}\nThe link is only for you; don't share it."],
  pkNew:["رابط جديد","New link"], pkNewQ:["الرابط القديم بيوقف، وبتبعتله الجديد.","The old link stops working; send the new one."], pkLast:["آخر تسجيلات من تلفونه","Recent self check-ins"],
  pkNone:["لسا ما سجّل من تلفونه.","No self check-ins yet."], pkMap:["الموقع","Location"], pkNoLoc:["بدون موقع","No location"], pkSelf:["من تلفونه","From their phone"],
  evAuto:["الفواتير المتكررة","Recurring invoices"], evAutoOn:["بتنبعت للضريبة لحالها","Sent automatically"], evAutoOff:["أنا ببعتها بإيدي","I send them myself"],
  evAutoSent:["انبعتت {n} فاتورة متكررة للضريبة","{n} recurring invoices sent to JoFotara"],
  txT:["تقرير الضريبة","Tax report"], txSub:["ضريبة المبيعات اللي عليك، وضريبة المشتريات اللي إلك، لأي فترة.","Sales tax you owe and purchase tax you can claim, for any period."],
  txP2:["هالشهرين","These two months"], txPp2:["الشهرين اللي قبل","Previous two months"], txPm:["هالشهر","This month"], txPlm:["الشهر الماضي","Last month"], txPy:["هالسنة","This year"],
  txOut:["ضريبة المبيعات (عليك)","Output tax (you owe)"], txIn:["ضريبة المشتريات (إلك)","Input tax (you claim)"], txNet:["الصافي المستحق للضريبة","Net payable"], txOutS:["عليك","You owe"], txInS:["إلك","You claim"], txNetS:["الصافي للدفع","Net to pay"], txCreditS:["رصيد إلك","Credit"], txCredit:["إلك رصيد عند الضريبة","Tax credit"],
  txRate:["النسبة","Rate"], txBase:["المبلغ قبل الضريبة","Taxable amount"], txTax:["الضريبة","Tax"], txSales:["المبيعات","Sales"], txRet:["المرتجعات","Returns"], txPurch:["المشتريات","Purchases"],
  txSpecial:["الضريبة الخاصة","Special tax"], txEinv:["فواتير البيع للضريبة: انبعتت {a} من {b}","Sale invoices sent to JoFotara: {a} of {b}"], txXls:["صدّر Excel","Export Excel"], txPrint:["اطبع / PDF","Print / PDF"],
  txNote:["الأرقام من فواتير البيع والشراء والمرتجعات بدفتر. راجعها مع محاسبك قبل الإقرار.","Figures come from your sale and purchase invoices and returns in Daftar. Review them with your accountant before filing."],
  ccT:["أرباح المشاريع والفروع","Profit by project or branch"], ccSub:["كل مشروع أو فرع: دخله ومصاريفه وأجوره وربحه.","Each project or branch: income, costs, wages and profit."],
  ccInc:["الدخل","Income"], ccExp:["المصاريف","Costs"], ccLab:["الأجور","Wages"], ccProfit:["الربح","Profit"], ccMargin:["الهامش","Margin"], ccAll:["الكل","All"], ccTotal:["المجموع","Total"], ccNone:["ما في مشاريع أو فروع.","No projects or branches yet."],
  asT:["الأصول الثابتة","Fixed assets"], asSub:["السيارات والمعدات والأثاث… وقيمتها بتنزل كل شهر لحالها بالحسابات.","Cars, equipment, furniture… their value goes down every month in your books automatically."],
  asNew:["أصل جديد","New asset"], asEdit:["عدّل الأصل","Edit asset"], asName:["اسم الأصل","Asset name"], asKind:["نوعه","Type"],
  asK_car:["سيارة","Vehicle"], asK_equip:["معدات","Equipment"], asK_furn:["أثاث","Furniture"], asK_pc:["كمبيوتر وأجهزة","Computers"], asK_build:["مبنى","Building"], asK_other:["غيره","Other"],
  asCost:["سعر الشراء","Cost"], asDate:["تاريخ الشراء","Purchase date"], asLife:["عمره (سنين)","Useful life (years)"], asSalv:["قيمته بالآخر (خردة)","Salvage value"],
  asPay:["كيف دفعته؟","Paid by"], asPayCash:["كاش","Cash"], asPayBank:["بنك","Bank"], asPayOpen:["كان عندي من قبل","Already owned"],
  asBook:["قيمته هلأ","Book value"], asDep:["استهلك لهلأ","Depreciated so far"], asMonthly:["كل شهر {x}","{x} a month"], asNone:["ما في أصول لسا.","No assets yet."],
  asTotal:["قيمة كل الأصول هلأ","Total book value"], asSaved:["انحفظ الأصل","Asset saved"], asDel:["احذف","Delete"], asBuy:["شراء أصل · {x}","Asset bought · {x}"], asDepTxt:["استهلاك · {x}","Depreciation · {x}"],
  a18:["الأصول الثابتة","Fixed assets"], a19:["مجمع الاستهلاك","Accumulated depreciation"], a58:["مصروف الاستهلاك","Depreciation expense"],
  aiT:["ادعُ محاسبك","Invite your accountant"], aiSub:["محاسبك بيدخل على دفتر شركتك من حسابه، وبيشوف التقارير ويطلّع Excel.","Your accountant joins your company from their own account to see reports and export to Excel."],
  aiRole:["شو بيقدر يعمل؟","What can they do?"], aiViewer:["يشوف ويطلّع تقارير بس","View and export only"], aiAcc:["يشتغل معك بالحسابات","Work on the books"],
  aiMake:["اعمل كود دعوة","Create invite code"], aiCode:["كود الدعوة","Invite code"], aiValid:["صالح 7 أيام","Valid for 7 days"], aiCopyL:["انسخ الرسالة","Copy message"],
  aiTxt:["مرحبا،\nضفتك على دفتر شركة {co}. نزّل دفتر من daftarapp.co/get وافتح حساب جديد، وبعدها اكتب كود الدعوة:\n{code}\nالكود صالح 7 أيام.","Hello,\nI've added you to {co} on Daftar. Get Daftar from daftarapp.co/get, create an account, then enter this invite code:\n{code}\nThe code is valid for 7 days."],
  lnStax:["ضريبة خاصة","Special tax"], evRegSpecial:["مسجّل بضريبة المبيعات الخاصة","Registered for special sales tax"],
  evE_special_not_registered:["على السطر «{line}» ضريبة خاصة، بس شركتك مش مسجّلة بالضريبة الخاصة بإعدادات الربط.","«{line}» has special tax, but your company isn't set as special-tax registered."],
  evE_special_with_inc_tax:["مع الضريبة الخاصة لازم الأسعار تكون قبل الضريبة. طفّي «الأسعار شاملة الضريبة».","With special tax, prices must be before tax. Turn off «prices include tax»."],
});

const v31Tok = () => { const b = crypto.getRandomValues(new Uint8Array(18)); return btoa(String.fromCharCode(...b)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""); };
const v31Copy = async (txt, btn) => { try{ await navigator.clipboard.writeText(txt); if(btn) btn.textContent = t("ilCopied"); }catch(e){ prompt("", txt); } };
const v31Base = "https://daftarapp.co";
const v31Back = () => `<button type="button" class="linkbtn v31-back" data-act="go" data-id="more">${t("nvMore")}</button>`;

/* ---------- 1. invoice link for the customer ---------- */
function ilLink(x){ return `${v31Base}/i/#${x.share}`; }
function ilSheet(id){
  const x = invById(id); if(!x || !x.share) return;
  const link = ilLink(x);
  openSheet({ title:t("ilT"), noSave:true, html:`<p class="sub">${t("ilSub")}</p>
    <div class="il-link ltr">${esc(link)}</div>
    <div class="two"><button type="button" class="btn primary big" data-act="ilSend" data-id="${esc(id)}">${icon("send")}${t("ilSend")}</button><button type="button" class="btn big" data-act="ilCopy" data-id="${esc(id)}">${icon("file")}${t("ilCopy")}</button></div>
    <button type="button" class="linkbtn danger-link" data-act="ilStop" data-id="${esc(id)}">${t("ilStop")}</button>` });
}
Object.assign(A, {
  invLink: async id => { const x = invById(id); if(!x) return;
    if(!x.share){ const share = v31Tok(); if(!(await save("invoices", id, {...strip(x), share}, true))) return; x.share = share; }
    (window.dtrack||function(){})("inv_link"); ilSheet(id); },
  ilSend: id => { const x = invById(id); if(!x) return; const p = partyById(x.partyId) || {};
    openWaText(p.phone, t("ilTxt",{p:p.name||"", n:x.no||"", co:(COMPANY&&COMPANY.name)||"", x:moneyTxt(invCalc(x).total), link:ilLink(x)})); },
  ilCopy: id => { const x = invById(id); if(x) v31Copy(ilLink(x), document.querySelector('[data-act="ilCopy"]')); },
  ilStop: async id => { const x = invById(id); if(!x) return; const d = strip(x); delete d.share; if(await save("invoices", id, d, true)){ delete x.share; closeSheet(); toast(t("ilStopped")); } },
});
{ const _vis = viewInvSheet; viewInvSheet = function(id){ const r = _vis.apply(this, arguments);
    try{ const x = invById(id), grid = document.querySelector("#sheetBody .grid2");
      if(x && grid && !x.void && ["sale","saleReturn","quote","saleOrder"].includes(x.type) && !window.DEMO_MODE && canWrite("invoices") && !grid.querySelector('[data-act="invLink"]'))
        grid.insertAdjacentHTML("beforeend", `<button type="button" class="btn" data-act="invLink" data-id="${esc(id)}">${icon("link")}${t("ilBtn")}</button>`);
    }catch(e){}
    return r; }; }

/* ---------- 2. worker's own attendance link ---------- */
function pkLink(s){ return `${v31Base}/w/#${s.punch}`; }
function pkSheet(id){
  const s = staffById(id); if(!s || !s.punch) return;
  const recent = (S.attendance||[]).filter(a=>a.staffId===id && a.self).sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,7);
  const mapA = l => l && l.lat!=null ? `<a href="https://maps.google.com/?q=${encodeURIComponent(l.lat+","+l.lng)}" target="_blank" rel="noopener">${t("pkMap")}</a>` : `<span class="sub">${t("pkNoLoc")}</span>`;
  openSheet({ title:t("pkT",{x:s.name}), noSave:true, html:`<p class="sub">${t("pkSub",{x:esc(s.name)})}</p>
    <div class="il-link ltr">${esc(pkLink(s))}</div>
    <div class="two"><button type="button" class="btn primary big" data-act="pkSend" data-id="${esc(id)}">${icon("send")}${t("ilSend")}</button><button type="button" class="btn big" data-act="pkCopy" data-id="${esc(id)}">${icon("file")}${t("ilCopy")}</button></div>
    <h3 class="sec-h">${t("pkLast")}</h3>
    ${recent.length ? `<div class="list">${recent.map(a=>`<div class="row static"><div class="m"><b>${fdate(a.date)}</b><span class="sub"><span class="num">${esc(a.in||"—")}</span> ${mapA(a.locIn)} · <span class="num">${esc(a.out||"—")}</span> ${a.out?mapA(a.locOut):""}</span></div></div>`).join("")}</div>` : `<p class="hint">${t("pkNone")}</p>`}
    <button type="button" class="linkbtn" data-act="pkReset" data-id="${esc(id)}">${t("pkNew")}</button><p class="hint">${t("pkNewQ")}</p>` });
}
Object.assign(A, {
  punchLink: async id => { const s = staffById(id); if(!s) return;
    if(!s.punch){ const punch = v31Tok(); if(!(await save("staff", id, {...strip(s), punch}, true))) return; s.punch = punch; }
    (window.dtrack||function(){})("punch_link"); pkSheet(id); },
  pkSend: id => { const s = staffById(id); if(s) openWaText(s.phone, t("pkTxt",{x:s.name, co:(COMPANY&&COMPANY.name)||"", link:pkLink(s)})); },
  pkCopy: id => { const s = staffById(id); if(s) v31Copy(pkLink(s), document.querySelector('[data-act="pkCopy"]')); },
  pkReset: async id => { const s = staffById(id); if(!s) return; const punch = v31Tok(); if(await save("staff", id, {...strip(s), punch}, true)){ s.punch = punch; pkSheet(id); } },
});
{ const _card = accountCard; accountCard = function(s, k){ let h = _card.apply(this, arguments);
    try{ if(S.view==="team" && s && canWrite("staff") && !window.DEMO_MODE)
      h = h.replace('<div class="st-acts">', `<div class="st-acts"><button type="button" class="iconbtn sm" data-act="punchLink" data-id="${esc(s.id)}" aria-label="${t("pkBtn")} ${esc(s.name)}" title="${t("pkBtn")}">${icon("clock")}</button>`); }catch(e){}
    return h; }; }

/* ---------- 3. recurring sale invoices → JoFotara by themselves ---------- */
{ const _rr = recurRun; recurRun = async function(){
    const before = new Set((S.invoices||[]).map(x=>x.id));
    const r = await _rr.apply(this, arguments);
    try{
      if(!((COMPANY&&COMPANY.settings||{}).einvAuto && EV.info && EV.info.on)) return r;
      const fresh = (S.invoices||[]).filter(x=>!before.has(x.id) && x.recId && x.type==="sale" && !x.void && !(x.einv && x.einv.status));
      let n = 0;
      for(const x of fresh){ const { status, j } = await evCall({mode:"send", invoice_id:x.id}); if(j && j.einv){ x.einv = j.einv; applyLocal("invoices", x.id, {...x}); } if(status===200 && j.ok) n++; }
      if(n){ toast(t("evAutoSent",{n})); render(); }
    }catch(e){}
    return r; }; }

/* ---------- 4. tax report ---------- */
const TX = { per:"p2" };
function txRange(p){
  const td = today(), m = Number(td.slice(5,7)), y = td.slice(0,4);
  const start2 = mm => `${y}-${String(mm).padStart(2,"0")}-01`;
  if(p==="p2"){ const s = start2(m%2 ? m : m-1); return [s, monthEnd(addMonths(s,1))]; }
  if(p==="pp2"){ const s = addMonths(start2(m%2 ? m : m-1), -2); return [s, monthEnd(addMonths(s,1))]; }
  if(p==="pm"){ const s = monthStartOf(td); return [s, monthEnd(s)]; }
  if(p==="plm"){ const s = addMonths(monthStartOf(td),-1); return [s, monthEnd(s)]; }
  return [`${y}-01-01`, `${y}-12-31`];
}
function txData(a, b){
  const inR = d => d>=a && d<=b, by = {}, add = (side, rate, base, tax) => { const k = side+"|"+rate; by[k] = by[k] || {side, rate, base:0, tax:0}; by[k].base += base; by[k].tax += tax; };
  let stax = 0, sales = 0, sent = 0;
  liveInv().filter(x=>inR(x.date||"")).forEach(x=>{
    const s = {sale:["out",1], saleReturn:["out",-1], purchase:["in",1], purchaseReturn:["in",-1]}[x.type]; if(!s) return;
    const c = invCalc(x);
    (c.rows||[]).forEach(r=>{ add(s[0], Math.round(r.rt*10000)/100, s[1]*num(r.netA), s[1]*num(r.taxA)); });
    if(s[0]==="out"){ stax += s[1]*num(c.stax||0); if(x.type==="sale"){ sales++; if(x.einv && x.einv.status==="ok") sent++; } }
  });
  const rows = Object.values(by).sort((p,q)=>p.side.localeCompare(q.side) || q.rate-p.rate);
  const out = rows.filter(r=>r.side==="out").reduce((s,r)=>s+r.tax,0), inn = rows.filter(r=>r.side==="in").reduce((s,r)=>s+r.tax,0);
  return { rows, out, inn, stax, net:out+stax-inn, sales, sent };
}
function viewTaxRep(){
  const [a, b] = txRange(TX.per), d = txData(a, b);
  const chip = (k, l) => `<button type="button" class="chip ${TX.per===k?"on":""}" data-act="txPer" data-id="${k}" aria-pressed="${TX.per===k}">${t(l)}</button>`;
  const tbl = side => { const rs = d.rows.filter(r=>r.side===side); if(!rs.length) return `<p class="hint">—</p>`;
    return `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>${t("txRate")}</th><th class="n">${t("txBase")}</th><th class="n">${t("txTax")}</th></tr></thead><tbody>${rs.map(r=>`<tr><td class="num">${r.rate}%</td><td class="n">${money(Math.round(r.base*1000)/1000)}</td><td class="n">${money(Math.round(r.tax*1000)/1000)}</td></tr>`).join("")}</tbody></table></div>`; };
  return v31Back() + pageHead(t("txT"), t("txSub"), `<div class="hbtns"><button class="btn" data-act="txXls">${icon("file")}${t("txXls")}</button><button class="btn" data-act="txPrint">${icon("file")}${t("txPrint")}</button></div>`)
    + `<div class="chips tx-chips">${chip("p2","txP2")}${chip("pp2","txPp2")}${chip("pm","txPm")}${chip("plm","txPlm")}${chip("py","txPy")}</div>
    <p class="sub">${esc(t("glFromTo",{a:a, b:b}))}</p>
    <div class="ds-trio"><div class="tri"><span class="label">${t("txOutS")}</span><b class="num">${money(Math.round((d.out+d.stax)*1000)/1000)}</b></div><div class="tri"><span class="label">${t("txInS")}</span><b class="num">${money(Math.round(d.inn*1000)/1000)}</b></div><div class="tri"><span class="label">${t(d.net>=0?"txNetS":"txCreditS")}</span><b class="num ${d.net>0?"due":"pos"}">${money(Math.round(Math.abs(d.net)*1000)/1000)}</b></div></div>
    <section class="panel"><h3 class="sec-h">${t("txOut")}</h3>${tbl("out")}${d.stax?`<p class="sub">${t("txSpecial")}: ${money(Math.round(d.stax*1000)/1000)}</p>`:""}</section>
    <section class="panel"><h3 class="sec-h">${t("txIn")}</h3>${tbl("in")}</section>
    ${EV.info && EV.info.on ? `<p class="sub">${esc(t("txEinv",{a:d.sent, b:d.sales}))}</p>` : ""}
    <p class="hint">${t("txNote")}</p>`;
}
function v31Xls(name, sheets){
  const x = v => String(v??"").replace(/[<>&"]/g, c=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"}[c]));
  const sh = (n, rows) => `<Worksheet ss:Name="${x(n).slice(0,31)}"><Table>${rows.map((r,i)=>`<Row>${r.map(v=>typeof v==="number"&&isFinite(v)?`<Cell${i?"":' ss:StyleID="h"'}><Data ss:Type="Number">${Math.round(v*1000)/1000}</Data></Cell>`:`<Cell${i?"":' ss:StyleID="h"'}><Data ss:Type="String">${x(v)}</Data></Cell>`).join("")}</Row>`).join("")}</Table></Worksheet>`;
  const xml = `<?xml version="1.0" encoding="UTF-8"?><?mso-application progid="Excel.Sheet"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Styles><Style ss:ID="h"><Font ss:Bold="1"/></Style></Styles>${sheets.map(([n,r])=>sh(n,r)).join("")}</Workbook>`;
  const el = document.createElement("a"); el.href = URL.createObjectURL(new Blob([xml],{type:"application/vnd.ms-excel"})); el.download = name; el.click(); setTimeout(()=>URL.revokeObjectURL(el.href), 4000);
}
Object.assign(A, {
  taxRep: () => { closeSheet(); S.v30 = "more"; S.view = "taxrep"; scrollTo(0,0); render(); },
  txPer: id => { TX.per = id; render(); },
  txXls: () => { const [a,b] = txRange(TX.per), d = txData(a,b);
    v31Xls(`daftar-tax-${a}-${b}.xls`, [[t("txT"), [[t("txRate"), t("txOut")+" · "+t("txBase"), t("txTax")], ...d.rows.filter(r=>r.side==="out").map(r=>[r.rate+"%", r.base, r.tax]), [], [t("txRate"), t("txIn")+" · "+t("txBase"), t("txTax")], ...d.rows.filter(r=>r.side==="in").map(r=>[r.rate+"%", r.base, r.tax]), [], [t("txSpecial"), "", d.stax], [t("txNet"), "", d.net]]]]); },
  txPrint: () => { const [a,b] = txRange(TX.per), d = txData(a,b), f = v => (Math.round(v*1000)/1000).toFixed(3);
    const tb = side => `<table style="width:100%;border-collapse:collapse;margin:8px 0 16px">${["<tr><th style='text-align:start'>"+esc(t("txRate"))+"</th><th style='text-align:end'>"+esc(t("txBase"))+"</th><th style='text-align:end'>"+esc(t("txTax"))+"</th></tr>"].concat(d.rows.filter(r=>r.side===side).map(r=>`<tr><td>${r.rate}%</td><td style="text-align:end">${f(r.base)}</td><td style="text-align:end">${f(r.tax)}</td></tr>`)).join("")}</table>`;
    printDoc(`<h2>${esc(t("txT"))} · ${esc((COMPANY&&COMPANY.name)||"")}</h2><p>${esc(t("glFromTo",{a,b}))}</p><h3>${esc(t("txOut"))}</h3>${tb("out")}${d.stax?`<p>${esc(t("txSpecial"))}: ${f(d.stax)}</p>`:""}<h3>${esc(t("txIn"))}</h3>${tb("in")}<h3>${esc(t(d.net>=0?"txNet":"txCredit"))}: ${f(Math.abs(d.net))}</h3><p style="color:#666">${esc(t("txNote"))}</p>`); },
});

/* ---------- 5. profit by project or branch (cost centres) ---------- */
const CC5 = { per:"pm" };
function ccRange(p){ const td = today(); if(p==="pm") return [monthStartOf(td), monthEnd(monthStartOf(td))]; if(p==="plm"){ const s = addMonths(monthStartOf(td),-1); return [s, monthEnd(s)]; } if(p==="py") return [td.slice(0,4)+"-01-01", td.slice(0,4)+"-12-31"]; return [null, null]; }
function viewCostCentres(){
  const [a, b] = ccRange(CC5.per), us = (S.units||[]).filter(u=>u.status!=="deleted");
  const chip = (k, l) => `<button type="button" class="chip ${CC5.per===k?"on":""}" data-act="ccPer" data-id="${k}" aria-pressed="${CC5.per===k}">${t(l)}</button>`;
  const rows = us.map(u=>({u, ...unitTotals(u.id, a, b)})).filter(r=>r.inc||r.cost||CC5.per==="all");
  const T0 = rows.reduce((s,r)=>({inc:s.inc+r.inc, exp:s.exp+r.exp, lab:s.lab+r.lab, profit:s.profit+r.profit}), {inc:0,exp:0,lab:0,profit:0});
  const pct = r => r.inc>0 ? Math.round(r.profit/r.inc*100)+"%" : "—";
  const head = v31Back() + pageHead(t("ccT"), t("ccSub"), `<button class="btn" data-act="ccXls">${icon("file")}${t("txXls")}</button>`) + `<div class="chips tx-chips">${chip("pm","txPm")}${chip("plm","txPlm")}${chip("py","txPy")}${chip("all","ccAll")}</div>`;
  if(!rows.length) return head + `<p class="hint">${t("ccNone")}</p>`;
  return head + `<div class="tbl-wrap panel"><table class="tbl"><thead><tr><th>${esc(tv("unit"))}</th><th class="n">${t("ccInc")}</th><th class="n">${t("ccExp")}</th><th class="n">${t("ccLab")}</th><th class="n">${t("ccProfit")}</th><th class="n">${t("ccMargin")}</th></tr></thead>
    <tbody>${rows.sort((p,q)=>q.profit-p.profit).map(r=>`<tr><td><button type="button" class="linkbtn" data-act="openUnit" data-id="${esc(r.u.id)}">${esc(r.u.name)}</button></td><td class="n">${money(Math.round(r.inc))}</td><td class="n">${money(Math.round(r.exp))}</td><td class="n">${money(Math.round(r.lab))}</td><td class="n ${r.profit<0?"due":"pos"}">${money(Math.round(r.profit))}</td><td class="n num">${pct(r)}</td></tr>`).join("")}</tbody>
    <tfoot><tr><th>${t("ccTotal")}</th><th class="n">${money(Math.round(T0.inc))}</th><th class="n">${money(Math.round(T0.exp))}</th><th class="n">${money(Math.round(T0.lab))}</th><th class="n">${money(Math.round(T0.profit))}</th><th class="n num">${pct(T0)}</th></tr></tfoot></table></div>`;
}
Object.assign(A, {
  costCentres: () => { closeSheet(); S.v30 = "more"; S.view = "ccrep"; scrollTo(0,0); render(); },
  ccPer: id => { CC5.per = id; render(); },
  ccXls: () => { const [a,b] = ccRange(CC5.per); v31Xls(`daftar-units-${today()}.xls`, [[t("ccT"), [[tv("unit"), t("ccInc"), t("ccExp"), t("ccLab"), t("ccProfit")], ...(S.units||[]).map(u=>{ const r = unitTotals(u.id,a,b); return [u.name, r.inc, r.exp, r.lab, r.profit]; })]]]); },
});
if(!A.openUnit) A.openUnit = id => { S.v30 = null; S.view = "unit"; S.uid = id; scrollTo(0,0); render(); };

/* ---------- 6. fixed assets ---------- */
if(!COLS.includes("assets")) COLS.push("assets"); S.assets = S.assets || [];
[["18","1"],["19","1"],["58","5"]].forEach(a=>{ if(!ACC_BASE.some(x=>x[0]===a[0])) ACC_BASE.push(a); });
const AS_K = ["car","equip","furn","pc","build","other"];
function asCalc(x, upto){
  const cost = num(x.cost), salv = Math.min(Math.max(0, num(x.salvage)), cost), months = Math.max(1, Math.round(num(x.life||5)*12));
  const base = r2(cost - salv), per = r2(base/months), last = r2(base - per*(months-1)), start = addMonths(monthStartOf(x.date||today()), 1);
  const lim = upto || today(); let n = 0; for(let m = start; n < months && monthEnd(m) <= lim; m = addMonths(m,1)) n++;
  const amt = i => i === months-1 ? last : per;   // the last month takes the rounding remainder
  const dep = n >= months ? base : r2(per*n);
  return { cost, salv, months, per, last, amt, start, n, dep, book:r2(cost-dep) };
}
{ const _j = journal; journal = function(){ const out = _j.apply(this, arguments);
    try{
      const push = (date, ref, txt, lines) => { const ls = lines.filter(l=>Math.abs(l[1])>0.004).map(([acc,amt])=>({acc, dr:amt>0?r2(amt):0, cr:amt<0?r2(-amt):0, note:""})); if(ls.length) out.push({date, ref, txt, auto:true, lines:ls}); };
      (S.assets||[]).filter(x=>!x.archived && num(x.cost)>0 && x.date).forEach(x=>{
        const c = asCalc(x), credit = x.payBy==="open" ? "33" : x.payBy==="bank" ? "12" : "11";
        push(x.date, x, t("asBuy",{x:x.name}), [["18", c.cost], [credit, -c.cost]]);
        for(let i=0, m=c.start; i<c.n; i++, m=addMonths(m,1)) push(monthEnd(m), x, t("asDepTxt",{x:x.name}), [["58", c.amt(i)], ["19", -c.amt(i)]]);
      });
      out.sort((a,b)=>(a.date||"").localeCompare(b.date||""));
    }catch(e){}
    return out; }; }
function viewAssets(){
  const list = (S.assets||[]).filter(x=>!x.archived), tot = list.reduce((s,x)=>s+asCalc(x).book, 0);
  return v31Back() + pageHead(t("asT"), t("asSub"), canWrite("assets") ? `<button class="btn primary" data-act="asNew">${icon("plus")}${t("asNew")}</button>` : "")
    + (list.length ? `<div class="as-tot panel"><span class="label">${t("asTotal")}</span><b class="num">${money(Math.round(tot))}</b></div>
      <div class="list panel">${list.map(x=>{ const c = asCalc(x); return `<button type="button" class="row" data-act="asEdit" data-id="${esc(x.id)}"><div class="m"><b>${esc(x.name)}</b><span class="sub">${esc(t("asK_"+(AS_K.includes(x.kind)?x.kind:"other")))} · ${fdate(x.date)}</span><span class="sub">${esc(t("asMonthly",{x:moneyTxt(c.per)}))} · ${t("asDep")} ${esc(moneyTxt(c.dep))}</span></div><div class="r"><b class="num">${money(Math.round(c.book))}</b></div></button>`; }).join("")}</div>`
      : `<p class="hint">${t("asNone")}</p>`);
}
function asForm(id){
  const x = id ? (S.assets||[]).find(a=>a.id===id) : null;
  openSheet({ title:t(x?"asEdit":"asNew"), saveLabel:t("save"),
    fields:[
      {name:"name", label:t("asName"), value:x?x.name:"", max:80},
      {name:"kind", label:t("asKind"), type:"chips", options:AS_K.map(k=>[k, t("asK_"+k)]), value:x?x.kind:"car"},
      {name:"cost", label:t("asCost"), value:x?x.cost:""},
      {name:"date", label:t("asDate"), type:"date", value:x?x.date:today()},
      {name:"life", label:t("asLife"), value:x?x.life:5},
      {name:"salvage", label:t("asSalv"), value:x?x.salvage:0},
      {name:"payBy", label:t("asPay"), type:"chips", options:[["cash",t("asPayCash")],["bank",t("asPayBank")],["open",t("asPayOpen")]], value:x?x.payBy:"cash"},
    ],
    html: x && canDelete("assets") ? `<button type="button" class="linkbtn danger-link" data-act="asDel" data-id="${esc(x.id)}">${t("asDel")}</button>` : "",
    submit: async f => {
      const cost = num(toEn(f.cost)), life = num(toEn(f.life)), salvage = num(toEn(f.salvage));
      if(!String(f.name||"").trim() || cost<=0 || life<=0 || !validDate(f.date)){ toast(t("evE_missing")); return false; }
      const d = { name:String(f.name).trim().slice(0,80), kind:AS_K.includes(f.kind)?f.kind:"other", cost:Math.round(cost*1000)/1000, date:f.date, life:Math.min(100, life), salvage:Math.min(cost, Math.max(0, salvage)), payBy:["cash","bank","open"].includes(f.payBy)?f.payBy:"cash", updatedAt:Date.now(), createdAt:x?x.createdAt:Date.now() };
      const ok = await save("assets", x ? x.id : null, d); if(ok){ toast(t("asSaved")); render(); } return ok;
    } });
}
Object.assign(A, {
  assets: () => { closeSheet(); S.v30 = "more"; S.view = "assets"; scrollTo(0,0); render(); },
  asNew: () => asForm(null), asEdit: id => { if(canWrite("assets")) asForm(id); },
  asDel: async id => { if(await remove("assets", id)){ closeSheet(); render(); } },
});
{ const _vh = viewHome; viewHome = function(){
    if(S.view==="taxrep") return viewTaxRep();
    if(S.view==="ccrep") return viewCostCentres();
    if(S.view==="assets") return viewAssets();
    return _vh.apply(this, arguments); }; }

/* ---------- 7. invite your accountant ---------- */
const AI = { role:"viewer", code:"" };
function aiSheet(){
  const chip = (k, l) => `<button type="button" class="pc-c ${AI.role===k?"on":""}" data-act="aiRole" data-id="${k}" aria-pressed="${AI.role===k}"><b>${esc(t(l))}</b></button>`;
  openSheet({ title:t("aiT"), noSave:true, html:`<p class="sub">${t("aiSub")}</p>
    <div class="pc-g"><span class="flabel">${t("aiRole")}</span><div class="pc-row">${chip("viewer","aiViewer")}${chip("accountant","aiAcc")}</div></div>
    ${AI.code ? `<div class="ai-code"><span class="sub">${t("aiCode")} · ${t("aiValid")}</span><b class="num ltr">${esc(AI.code)}</b></div>
      <div class="two"><button type="button" class="btn primary big" data-act="aiSend">${icon("send")}${t("ilSend")}</button><button type="button" class="btn big" data-act="aiCopy">${icon("file")}${t("aiCopyL")}</button></div>`
      : `<button type="button" class="btn primary big" data-act="aiMake">${icon("users")}${t("aiMake")}</button>`}` });
}
const aiText = () => t("aiTxt",{co:(COMPANY&&COMPANY.name)||"", code:AI.code});
Object.assign(A, {
  inviteAcc: () => { AI.code = ""; closeSheet(); setTimeout(aiSheet, 80); },
  aiRole: id => { AI.role = id==="accountant" ? "accountant" : "viewer"; AI.code = ""; aiSheet(); },
  aiMake: async () => { const { data, error } = await sb.rpc("create_invite_role", {p_role:AI.role}); if(error || !data){ toast(errMsg(error)); return; } AI.code = data.code; aiSheet(); },
  aiSend: () => openWaText("", aiText()),
  aiCopy: () => v31Copy(aiText(), document.querySelector('[data-act="aiCopy"]')),
});

/* ---------- 8. special sales tax on invoice lines ---------- */
const v31Special = () => !!(EV.info && EV.info.reg==="special");
{ const _lr = lineRow; lineRow = function(l, i){ let h = _lr.apply(this, arguments);
    if(v31Special() && INV && ["sale","saleReturn","quote","saleOrder"].includes(INV.type))
      h = h.replace(/<\/div>\s*$/, `<label class="ln-exp"><span>${t("lnStax")}</span><input data-f="stax" inputmode="decimal" value="${esc(l.stax||"")}" placeholder="0"></label></div>`);
    return h; }; }
{ const _si = saveInvoice; saveInvoice = async function(v){
    try{ const inc = (document.querySelector('#sheetBody [name="incTax"]:checked')||{}).value==="1";
      if(inc && readLines().some(l=>num(l.stax)>0)){ toast(t("evE_special_with_inc_tax")); return false; } }catch(e){}
    return _si.apply(this, arguments); }; }
{ const _rl = readLines; readLines = function(){ const out = _rl.apply(this, arguments);
    try{ const rows = document.querySelectorAll("#invLines .ln"); rows.forEach((r, i)=>{ const v = r.querySelector('[data-f="stax"]'); if(v && out[i]){ const n = num(toEn(v.value||"")); if(n>0) out[i].stax = Math.round(n*1000)/1000; } }); }catch(e){}
    return out; }; }
{ const _ic = invCalc; invCalc = function(inv){ const c = _ic.apply(this, arguments);
    try{ if(!(inv && Array.isArray(inv.lines) && inv.lines.some(l=>num(l.stax)>0))) return c;
      let st = 0, tax = 0; (c.rows||[]).forEach(r=>{ const s = Math.max(0, num(r.stax)); st += s; r.taxA = (num(r.netA) + s)*num(r.rt); tax += r.taxA; });
      const total = r2(c.net + st + tax);
      return {...c, stax:r2(st), tax:r2(tax + st), gtax:r2(tax), total};
    }catch(e){ return c; } }; }

/* ---------- «المزيد»: tiles for the new pages, and the bar highlight ---------- */
Object.assign(L, {
  mrTax:["تقرير الضريبة","Tax report"], mrTaxS:["للإقرار كل شهرين","For your sales-tax return"],
  mrCc:["أرباح المشاريع","Profit by project"], mrCcS:["كل مشروع أو فرع لحاله","Each project or branch"],
  mrAssets:["الأصول الثابتة","Fixed assets"], mrAssetsS:["سيارات ومعدات واستهلاكها","Vehicles, equipment, depreciation"],
  mrInvAcc:["ادعُ محاسبك","Invite your accountant"], mrInvAccS:["يشوف أو يشتغل معك","View-only or full books"],
});
{ const _cur = v30Cur; v30Cur = function(){ if(["taxrep","ccrep","assets"].includes(S.view)) return "more"; return _cur.apply(this, arguments); }; }
{ const _vm = viewMore; viewMore = function(){ let h = _vm.apply(this, arguments);
    try{
      const tile = (act, ic, k) => `<button type="button" class="mtile" data-act="${act}">${icon(ic)}<span><b>${esc(t(k))}</b><small>${esc(t(k+"S"))}</small></span></button>`;
      const owner = ROLE==="owner" || !ROLE;
      const add = [tile("taxRep","file","mrTax"), tile("costCentres","book","mrCc"), tile("assets","car","mrAssets")].join("");
      let i = 0; h = h.replace(/<\/div><\/section>/g, m => { i++; if(i===1) return add + m; if(i===3 && owner && !window.DEMO_MODE) return tile("inviteAcc","users","mrInvAcc") + m; return m; });
    }catch(e){}
    return h; }; }
