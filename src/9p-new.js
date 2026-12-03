
/* =====================================================================
   v23 «شو الجديد بدفتر»: once after an update, people who already use
   Daftar see what changed, with a button to try the voice right away.
   New sign-ups don't see it (everything is new to them).
   ===================================================================== */
Object.assign(L, {
  nwTitle:["شو الجديد بدفتر","What's new in Daftar"],
  nwVoiceT:["احكي مع دفتر","Talk to Daftar"], nwVoice:["احكيله شو صرفت أو قبضت أو شو ضل عندك، بيرد عليك بصوت وبيسجّل بعد ما تأكد.","Say what you spent, received or have left. It answers out loud and saves after you confirm."],
  nwTeamT:["الموظفين أسهل","Easier team page"], nwTeam:["ضيف موظف أو سلفة من نفس الصفحة بكبسة.","Add a worker or an advance right from the page."],
  nwInvT:["تحدّي الدعوات","Invite challenge"], nwInv:["ادعِ أصحاب الشغل، واللي بيدعي أكثر بيربح.","Invite other business owners; whoever invites the most wins."],
  nwSafeT:["بياناتك محمية","Your data is safe"], nwSafe:["نسخة احتياطية مشفّرة من كل البيانات كل ليلة.","An encrypted backup of all data every night."],
  nwGoogleT:["دخول بجوجل","Sign in with Google"], nwGoogle:["سجّل دخولك بحساب جوجل بدون كلمة سر.","Sign in with your Google account, no password."],
  nwSnapT:["صوّر ودفتر بيقرأ","Snap it, Daftar reads it"], nwSnap:["صوّر فاتورة أو وصل أو شيك، ودفتر بيعبّيلك كل إشي.","Snap a receipt, bill or cheque and Daftar fills it in."],
  nwLookT:["شكل جديد","A new look"], nwLook:["رئيسية جديدة، وزر + بالنص لكل إشي.","A new home and a + in the middle for everything."],
  nwVoice2T:["الصوت بيفهم زباينك","Voice knows your customers"], nwVoice2:["«قبضت من أبو أحمد مية»، «شو صار اليوم؟» وأكثر.","\"Got 100 from Abu Ahmad\", \"How was today?\" and more."],
  nwBellT:["إشعارات بوقتها","Timely notifications"], nwBell:["ملخص كل يوم، وتنبيه لما الدعم يرد عليك.","A daily summary, and a heads-up when support replies."],
  nwTry:["جرّب «صوّر» هلأ","Try «Snap» now"], nwOk:["تمام","Got it"],
  nwBatchT:["صوّر كذا ورقة، وكشف البنك","Many papers, and bank statements"], nwBatch:["صوّر لحد 10 وصولات مرة وحدة، أو صورة كشف البنك، وبتسجّلهم كلهم بكبسة.","Snap up to 10 receipts at once, or your bank statement, and save them all in one tap."],
  nwRemindT:["ذكّر الزبون بلطف","Polite reminders"], nwRemind:["زبون عليه مصاري؟ رسالة واتساب مهذبة جاهزة بكبسة، وكمان لما يرجع شيك.","A customer owes you? A polite WhatsApp message in one tap, also when a cheque bounces."],
  nwCashT:["سكّر الصندوق","Close the till"], nwCash:["عدّ الكاش آخر اليوم، ودفتر بيقلك إذا في نقص أو زيادة.","Count the cash at the end of the day; Daftar tells you if it's short or over."],
  nwWeekT:["أسبوعك بالصوت","Your week, read out"], nwWeek:["كل خميس دفتر بيحكيلك أسبوعك، وبينبهك إذا صرفت أكثر من العادي. واسأله: «كم دفعت لأبو خالد؟»","Every Thursday Daftar reads you your week and flags unusual spending. Ask it: \"How much did I pay Abu Khaled?\""],
});
Object.assign(L,{ nwTrashT:["سلة المحذوفات","Recently deleted"], nwTrash:["حذفت إشي بالغلط؟ بترجّعه بكبسة من الإعدادات، لحد 30 يوم.","Deleted something by mistake? Restore it from Settings, up to 30 days."],
  nwLinesT:["صوّر الفاتورة بكل أصنافها","Snap a full invoice"], nwLines:["دفتر بيقرأ كل سطر بالفاتورة (الصنف والكمية والسعر) وبيعبّيها لحاله.","Daftar reads every line (item, quantity, price) and fills the invoice for you."] });
Object.assign(L,{ nwEinvT:["فواتير رسمية للضريبة","Official e-invoices"], nwEinv:["اربط دفتر مع جو فوترة، وكل فاتورة بيع بتنبعت للضريبة بكبسة وبترجع مع QR رسمي.","Link Daftar with JoFotara: each sale invoice goes to the tax department in one tap and comes back with an official QR."],
  nwNavT:["أسهل وصول لكل إشي","Everything easier to reach"], nwNav:["تحت صار في «الناس» و«الفواتير» و«المزيد». وبالرئيسية: إلك، عليك، ومعك بالصندوق.","The bottom bar now has People, Invoices and More. Home shows owed to you, you owe, and cash on hand."] });
Object.assign(L,{ nwLinkT:["الزبون بيفتح فاتورته برابط","Invoices by link"], nwLink:["ابعت للزبون رابط الفاتورة على الواتساب، بيفتحها وبيطبعها بدون حساب.","Send the customer a WhatsApp link; they open and print the invoice without an account."],
  nwPunchT:["الدوام من تلفون العامل","Check-in from the worker's phone"], nwPunch:["كل عامل إله رابط، بيكبس «وصلت» و«روّحت» والوقت والموقع بينسجّلوا.","Each worker gets a link to tap arrived and left; time and location are recorded."],
  nwTaxT:["تقرير الضريبة والأصول","Tax report and assets"], nwTax:["ضريبة المبيعات لكل فترة جاهزة للإقرار، وأرباح كل مشروع، والأصول الثابتة واستهلاكها. من «المزيد».","Sales tax for any period, profit by project, and fixed assets with depreciation. In More."],
  nwAccT:["ادعُ محاسبك","Invite your accountant"], nwAcc:["كود دعوة لمحاسبك: يشوف بس، أو يشتغل معك بالحسابات.","An invite code for your accountant: view-only or full books."] });
Object.assign(L,{ nwPermT:["كل موظف على قسمه","Each person on their section"], nwPerm:["محاسب مشتريات، كاشير، أمين مستودع، مدير مشروع… كل واحد بيشوف وبيشتغل بس على قسمه. من «فريق الشركة».","Purchasing, cashier, storekeeper, project manager… each person only sees and works on their section. In Team."],
  nwFxT:["بالدولار أو بأي عملة","Dollars or any currency"], nwFx:["فاتورة أو مصروف بعملة ثانية، والأسعار بتتحدّث لحالها كل يوم.","Invoices and expenses in another currency; rates update by themselves every day."],
  nwRtT:["خطوط السير للموزعين","Routes for distributors"], nwRt:["زيارة المحلات بالترتيب: بيع، تحصيل، مرتجع، وتحميل السيارة وجردها. من «المزيد».","Visit shops in order: sell, collect, return, plus van load and count. In More."],
  nwFaqT:["جواب فوري بالدعم","Instant answers in support"], nwFaq:["اكتب سؤالك وبيطلعلك الجواب لحاله، وإذا ما لقيته بيوصل للفريق.","Type your question and the answer appears; if not, it goes to the team."] });
const NW_VER = "32";
function nwSeen(){ try{ return localStorage.getItem("dnew")===NW_VER; }catch(e){ return true; } }
function nwMark(){ try{ localStorage.setItem("dnew", NW_VER); }catch(e){} }
function nwShow(){
  const live = Date.now() < Date.parse("2026-12-01T00:00:00+03:00");
  const it = (ic, k) => `<div class="nw-i"><span class="nw-ic">${icon(ic)}</span><div><b>${t(k+"T")}</b><span>${t(k)}</span></div></div>`;
  openSheet({ title:t("nwTitle"), noSave:true, html:`<div class="nw">
    ${it("users","nwPerm")}${it("repeat","nwFx")}${it("route","nwRt")}${it("chat","nwFaq")}
    <div class="nw-act"><button type="button" class="btn primary" data-act="nwTry">${icon("camera")}${t("nwTry")}</button><button type="button" class="btn" data-act="nwOk">${t("nwOk")}</button></div></div>` });
  nwMark();
}
Object.assign(A, {
  nwOk: () => closeSheet(),
  nwTry: () => { closeSheet(); setTimeout(()=>{ if(A.snap) A.snap(); else if(typeof vxOpen==="function") vxOpen(); }, 120); },
});
/* who sees it: an owner with real data from before, in the app, with nothing else open */
(function(){
  let tries = 0;
  const iv = setInterval(() => {
    if(++tries > 240 || nwSeen()){ clearInterval(iv); return; }
    if(typeof S==="undefined" || S.screen!=="app" || !S.ready || window.DEMO_MODE) return;
    const sh = document.getElementById("sheet"), vx = document.getElementById("vx");
    if((sh && !sh.hidden) || (vx && !vx.hidden) || (typeof pushGateEl!=="undefined" && pushGateEl && !pushGateEl.hidden)) return;
    const used = activeUnits().length + (S.staff||[]).length + (S.expenses||[]).length + (S.income||[]).length;
    clearInterval(iv);
    if(used >= 3) setTimeout(nwShow, 900); else nwMark();   // brand-new accounts: nothing to announce
  }, 1000);
})();
