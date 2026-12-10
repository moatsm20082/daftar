"use strict";
/* =====================================================================
   Daftar v3 — work ledger for any business.
   Staff, attendance, payroll, expenses, income, profit, recurring dues,
   AI support with human handoff. Arabic + English. Supabase backend.
   ===================================================================== */
const C = window.APP_CONFIG || {};

const L = {
  appName:[C.APP_NAME_AR||"دفتر", C.APP_NAME_EN||"Daftar"],
  f1:["الفريق والدوام والإضافي","Team, attendance & overtime"], f2:["رواتب يومية وأسبوعية وشهرية مع السلف","Daily, weekly & monthly payroll with advances"],
  f3:["المصاريف والدخل لكل مشروع وفرع","Expenses & income per project or branch"], f4:["الربح والخسارة بلحظتها","Live profit & loss"], tagline:["إدارة شغل شركتك، بمكان واحد","Run your business from one place"],
  loading:["جارٍ الفتح…","Loading…"], loadingBook:["جارٍ تحميل البيانات…","Loading your data…"], otherLang:["English","العربية"],
  showPw:["إظهار","Show"], hidePw:["إخفاء","Hide"], agree:["بإنشاء الحساب بتوافق على","By creating an account you agree to the"], privacy:["سياسة الخصوصية","Privacy policy"],
  haveAccountQ:["عندك حساب؟","Have an account?"], noAccountQ:["جديد على دفتر؟","New to Daftar?"], signupShort:["سجّل شركتك مجاناً","Create a free account"],
  checkMail:["تفقّد إيميلك","Check your email"], checkMailSub:["بعتنا رابط على {e}. افتحه من نفس الجهاز.","We sent a link to {e}. Open it on this device."],
  tip1:["الإيميل بيوصل عادةً خلال دقيقة أو دقيقتين.","It usually arrives within a minute or two."], tip2:["إذا ما لقيته، تفقّد مجلد الـ Spam أو Promotions.","Not there? Check Spam or Promotions."], tip3:["الرابط بيشتغل مرة وحدة، ولمدة ساعة.","The link works once, for one hour."],
  resend:["ابعته كمان مرة","Send it again"], resent:["انبعت من جديد","Sent again"],
  obTitle:["شو مجال شغلك؟","What kind of business is it?"], obSub:["بنرتّبلك الكلمات والتصنيفات حسب شغلك. بتقدر تغيّره بعدين.","We'll tailor the words and categories to your work. You can change this later."], obGo:["يلا نبلش","Let's start"],
  obStart:["٣ خطوات وبتبلش","Three steps to get going"], obStartSub:["بتاخد أقل من دقيقتين.","Takes less than two minutes."],
  ob1:["افتح أول {unit}","Create your first {unit}"], ob2:["ضيف ال{staffs}","Add your {staffs}"], ob3:["سجّل أول دوام أو مصروف","Record your first attendance or expense"], doIt:["يلا","Start"],
  tabToday:["اليوم","Today"], export:["تصدير Excel","Export to Excel"], exportAll:["تصدير كل الفلوس (Excel)","Export all money (Excel)"], exportPayroll:["تصدير الرواتب (Excel)","Export payroll (Excel)"], exported:["انحفظ الملف","File saved"],
  searchPh:["ابحث بالاسم أو النوع أو المبلغ…","Search by name, category or amount…"], waStatement:["ابعت الكشف واتساب","Send statement on WhatsApp"],
  waHead:["كشف حساب: {x}","Statement: {x}"], waDays:["داوم {n} {days} × {r}","{n} {days} × {r}"], colDesc:["الوصف","Description"], colAmount:["المبلغ","Amount"], printReport:["طباعة / PDF","Print / PDF"],
  delAcct:["حذف حساب الشركة","Delete business account"], delForever:["احذف نهائياً","Delete forever"], delWarn:["رح تنحذف كل بيانات الشركة: المجلدات والفريق والفلوس والمحادثات. ما في رجعة.","All of this business's data will be deleted: folders, team, money and conversations. This can't be undone."],
  delType:["للتأكيد اكتب اسم الشركة: {x}","To confirm, type the business name: {x}"], delMismatch:["الاسم مش مطابق.","The name doesn't match."], delDone:["انحذف الحساب.","Account deleted."],
  staffPhone:["رقم تلفونه (للواتساب)","Phone (for WhatsApp)"], colType:["النوع","Type"], colWhat:["على شو / مين","Category / person"], colDays:["أيام الدوام","Days worked"], colAbsent:["أيام الغياب","Days absent"], colBase:["الأساسي","Base"], colOt:["الإضافي","Overtime"],
  // nav
  navHome:["الرئيسية","Home"], navUnits:["ال{units}","{Units}"], navTeam:["الفريق","Team"], navMoney:["الفلوس","Money"], navSupport:["الدعم","Support"],
  // auth
  login:["تسجيل الدخول","Sign in"], loginSub:["أهلاً فيك من جديد","Welcome back"],
  email:["الإيميل","Email"], password:["كلمة السر","Password"], enter:["دخول","Sign in"],
  forgotQ:["نسيت كلمة السر؟","Forgot your password?"], noAccount:["ما عندك حساب؟ سجّل شركتك مجاناً","No account? Register your business free"],
  signup:["سجّل شركتك","Register your business"], signupSub:["مجاناً، وبياناتك ما حدا بيشوفها غيرك.","Free. Your data is visible only to you."],
  companyName:["اسم الشركة","Business name"], bizType:["شو مجال شغلك؟","What's your line of business?"], currency:["العملة","Currency"],
  phoneCo:["رقم التلفون","Phone number"], pw8:["كلمة السر (٨ أحرف أو أكثر)","Password (8+ characters)"], pwAgain:["أعد كلمة السر","Repeat password"],
  create:["إنشاء الحساب","Create account"], haveAccount:["عندك حساب؟ سجّل دخول","Have an account? Sign in"],
  forgot:["نسيت كلمة السر","Forgot password"], forgotSub:["اكتب إيميل الشركة وبنبعتلك رابط تحط فيه كلمة سر جديدة.","Enter your email and we'll send you a link to set a new password."],
  sendLink:["ابعتلي الرابط","Send me the link"], backLogin:["رجوع لتسجيل الدخول","Back to sign in"],
  newPw:["كلمة سر جديدة","New password"], newPwSub:["اختار كلمة سر جديدة لحساب شركتك.","Choose a new password for your account."], savePw:["احفظ كلمة السر","Save password"],
  lastStep:["آخر خطوة: اسم شركتك ومجال شغلها.","Last step: your business name and type."], cont:["كمّل","Continue"], logout:["تسجيل خروج","Sign out"],
  helpLogin:["محتاج مساعدة؟","Need help?"],
  eFill:["اكتب الإيميل وكلمة السر.","Enter your email and password."], eName:["اكتب اسم الشركة.","Enter your business name."], eEmail:["الإيميل مش صحيح.","That email doesn't look right."],
  ePw8:["كلمة السر لازم تكون ٨ أحرف أو أكثر.","Password must be at least 8 characters."], ePwMatch:["كلمتين السر مش متطابقات.","Passwords don't match."],
  eConfirmSent:["حسابك لسا مش مأكّد. بعتنالك رمز جديد على إيميلك، اكتبه هون.","Your account isn't confirmed yet. We sent a new code to your email, enter it here."], eBadLogin:["الإيميل أو كلمة السر غلط.","Wrong email or password."], eConfirm:["لازم تأكد إيميلك أول. تفقّد صندوق الوارد (وكمان الـ Spam).","Please confirm your email first. Check your inbox (and spam)."],
  eExists:["هالإيميل مسجّل من قبل. جرّب تسجيل الدخول أو \"نسيت كلمة السر\".","This email is already registered. Sign in or use \"Forgot password\"."],
  eRate:["محاولات كثير. استنى شوي وجرّب.","Too many attempts. Wait a bit and try again."], eMailSend:["ما قدرنا نبعت الإيميل هلأ. جرّب بعد دقيقة، وإذا ضلّت راسلنا.","We couldn't send the email right now. Try again in a minute, or contact us if it keeps happening."], eWeak:["كلمة السر ضعيفة. استعمل ٨ أحرف أو أكثر، فيها أرقام وحروف.","Weak password. Use 8+ characters with letters and numbers."],
  eGeneric:["صار خطأ. تأكد من النت وجرّب كمان مرة.","Something went wrong. Check your connection and try again."],
  signedUp:["تم إنشاء الحساب. بعتنالك إيميل تأكيد، اضغط على الرابط اللي فيه وبعدها سجّل دخول.","Account created. We sent you a confirmation email — open the link, then sign in."],
  resetSent:["إذا الإيميل مسجّل عنا، رح يوصلك رابط تغيير كلمة السر خلال دقائق. تفقّد الـ Spam كمان.","If that email is registered, a reset link will arrive in a few minutes. Check spam too."],
  pwChanged:["تغيّرت كلمة السر.","Password changed."], eCreateCo:["ما قدرنا ننشئ الشركة. جرّب كمان مرة.","Couldn't create the business. Try again."],
  configMissing:["الإعدادات ناقصة","Setup incomplete"], configMissingSub:["حط رابط Supabase والمفتاح العام بملف config.js.","Add your Supabase URL and public key in config.js."],
  eRls:["ما عندك صلاحية على هالبيانات.","You don't have access to this data."], eLimit:["وصلت للحد الأعلى من السجلات. احكي مع الدعم.","Record limit reached. Contact support."],
  eSession:["انتهت الجلسة. سجّل دخول من جديد.","Session expired. Please sign in again."], eSave:["ما انحفظ. تأكد من النت وجرّب كمان مرة.","Not saved. Check your connection and try again."],
  eLoad:["ما قدرنا نجيب البيانات. حدّث الصفحة.","Couldn't load your data. Refresh the page."], signInFirst:["سجّل دخول أول.","Please sign in first."],
  // dashboard
  hello:["أهلاً، {x}","Hello, {x}"], thisMonth:["هالشهر","This month"], income:["الدخل","Income"], expenses:["المصاريف","Expenses"], salaries:["الرواتب","Salaries"],
  profit:["الربح","Profit"], loss:["خسارة","Loss"], last6:["الربح آخر ٦ شهور","Profit, last 6 months"], attention:["بدها انتباهك","Needs your attention"], allGood:["كل شي تمام. ما في إشي متأخر.","All good. Nothing is overdue."],
  dueMonth:["{label} هالشهر","{label} this month"], paid:["مدفوع","Paid"], late_:["متأخر","Overdue"], dueOn:["مستحق يوم {d}","Due on the {d}"], partPaid:["انقبض {a} من {b}","{a} of {b} received"],
  aOver80:["{u}: صرفت {p}% من الميزانية","{u}: {p}% of budget spent"], aOwed:["عليك {x} رواتب للفريق هال{p}","{x} in pay still owed this {p}"], aUnmarked:["{u}: ما انسجّل دوام اليوم","{u}: today's attendance not marked"],
  aClient:["{u}: باقي على {c} {x}","{u}: {c} still owes {x}"],
  activeUnits:["ال{units} الشغّالة","Active {units}"], finishedUnits:["ال{units} اللي خلصت","Finished {units}"],
  openFolder:["افتح","Open"], costSoFar:["كلّفنا لهلأ","Cost so far"], cost:["الكلفة","Cost"],
  noUnits:["ما في {units} لهلأ","No {units} yet"], noUnitsSub:["ابدأ بأول {unit}: اضغط \"+ {unit} جديد\".","Start with your first {unit}: tap \"+ New {unit}\"."], newUnit:["+ {unit} جديد","+ New {unit}"],
  // unit
  back:["رجوع","Back"], edit:["تعديل","Edit"], today:["اليوم","Today"], backToday:["رجوع لليوم","Back to today"], markWho:["سجّل مين داوم","Mark who came in"],
  prevDay:["اليوم اللي قبل","Previous day"], nextDay:["اليوم اللي بعده","Next day"],
  weekendDay:["اليوم عطلة. إذا حدا اشتغل، سجّله عادي.","Today is a day off. If someone worked, record it as usual."],
  oweToday:["عليك اليوم لل{staffs}","You owe {staffs} today"], oweDay:["علينا لل{staffs} هاليوم","Owed to {staffs} this day"],
  cameOf:["داوم {a} من {b}","{a} of {b} came in"], absentDed:["غاب {n} وانخصم يومه","{n} absent, day deducted"],
  todayMoney:["فلوس اليوم","Today's money"], dayMoney:["فلوس هاليوم","This day's money"], spent:["صرفنا","Spent"], received:["قبضنا","Received"],
  noMoneyToday:["دفعت إشي أو قبضت إشي اليوم؟ سجّله من هون.","Paid or received anything today? Record it here."],
  addExp:["+ مصروف","+ Expense"], addInc:["+ دخل","+ Income"], expense:["مصروف","Expense"], incomeOne:["دخل","Income"],
  noStaff:["ما في {staffs} هون","No {staffs} here yet"], noStaffSub:["ضيف ال{staffs} اللي شغالين هون، وكل يوم بتعلّم مين داوم.","Add the {staffs} working here, then mark attendance each day."],
  addStaff:["+ ضيف {staff}","+ Add {staff}"], allCame:["الكل داوم","Everyone came in"], allMarked:["انسجّل: الكل داوم","Saved: everyone came in"],
  came:["داوم","Came in"], absent:["غاب","Absent"], notMarked:["لسا ما انسجّل","Not marked yet"],
  fromTo:["من {a} لـ {b}","{a} – {b}"], changeTimes:["الساعات","Hours"], earnsToday:["بيستحق اليوم","Earned today"],
  absentNote:["انخصم يومه ({x})","Day deducted ({x})"], late:["تأخر {x}","Late {x}"], early:["روّح بكير {x}","Left early {x}"], ot:["إضافي {x}","Overtime {x}"],
  dailyIs:["يوميته {x}","Daily {x}"], perWeek:["بالأسبوع","/week"], perMonth:["بالشهر","/month"], perDay:["باليوم","/day"],
  addAdvance:["سلفة","Advance"], tookAdv:["سلفة {x}","Advance {x}"], tookSal:["من الراتب {x}","Paid {x}"],
  tabAccount:["الرواتب","Payroll"], tabMoney:["الفلوس","Money"], tabSummary:["الخلاصة","Summary"],
  clientIs:["{label}: {x}","{label}: {x}"],
  // payroll
  week:["أسبوع","Week"], month:["شهر","Month"], periodFromTo:["{a} – {b}","{a} – {b}"],
  earnedAll:["مجموع اللي استحقوه","Total earned"], tookAll:["انصرفلهم (سلف ودفعات)","Already paid / advanced"], leftAll:["باقي علينا","Still owed"],
  workedDays:["داوم {n} {days} × {r}","{n} {days} × {r}"], dayW:["يوم","day"], daysW:["أيام","days"],
  otLine:["وقت إضافي {x}","Overtime {x}"], paidLine:["دفعة من الراتب · {d}","Salary payment · {d}"], advLine:["سلفة · {d}","Advance · {d}"],
  leftFor:["باقي له","Still owed"], overpaid:["أخد زيادة","Overpaid"], payRest:["ادفع الباقي ({x})","Pay the rest ({x})"], settled:["انحاسب","Settled"],
  absentN:["غاب {n}","Absent {n}"], noStaffShort:["ما في {staffs} لهلأ.","No {staffs} yet."],
  // money
  allExpenses:["المصاريف","Expenses"], allIncome:["الدخل","Income"], noExpenses:["ما في مصاريف بهالفترة.","No expenses in this period."], noIncome:["ما في دخل بهالفترة.","No income in this period."],
  fAll:["الكل","All"], fExp:["مصاريف","Expenses"], fInc:["دخل","Income"], fPay:["رواتب وسلف","Pay & advances"], noTx:["ما في حركات بهالشهر.","No transactions this month."],
  net:["الصافي","Net"],
  // team
  teamSub:["كل ال{staffs} بكل ال{units}","All {staffs} across {units}"], noTeam:["ما في {staffs} لهلأ. فوت على {unit} وضيفهم من هناك.","No {staffs} yet. Open a {unit} and add them there."],
  thisPeriod:["هال{p}","This {p}"], weekW:["أسبوع","week"], monthW:["شهر","month"],
  // summary
  expMat:["المصاريف","Expenses"], labor:["رواتب ال{staffs}","{staffs} pay"], totalCost:["كلّفنا","Total cost"], totalCostSoFar:["كلّفنا لهلأ","Total cost so far"],
  incomeAll:["الدخل","Income"], netSoFar:["الربح لهلأ","Profit so far"], budgetLeft:["باقي من {b}","Left of {b}"],
  budgetWarn:["انتبه: صرفت {p}% من {b}","Heads up: {p}% of {b} spent"], budgetHint:["إذا عندك {b}، حطها من \"تعديل\".","Add the {b} via \"Edit\"."],
  clientOwes:["باقي على {c}","{c} still owes"], byCat:["المصاريف حسب النوع","Expenses by category"], closeUnit:["خلص؟ سكّر المجلد","Finished? Close this folder"], reopen:["إعادة فتح","Reopen"],
  sure:["متأكد؟ اضغط كمان مرة","Sure? Tap again"], closed:["تسكّر المجلد. الحساب محفوظ.","Folder closed. Everything is saved."],
  recurStatus:["{label}","{label}"], recurDueDay:["كل شهر يوم {d}","Every month on the {d}"],
  // sheets
  save:["حفظ","Save"], cancel:["إلغاء","Cancel"], del:["حذف","Delete"], more:["تفاصيل إضافية","More details"], close:["سكّر","Close"],
  unitName:["اسم ال{unit}","{unit} name"], where:["الموقع","Location"], openFolderBtn:["إنشاء","Create"],
  delUnit:["حذف ال{unit}","Delete {unit}"], folderOpened:["انعمل. ضيف ال{staffs}.","Created. Now add your {staffs}."], eUnitName:["اكتب الاسم.","Enter a name."],
  phoneOpt:["تلفون (مش ضروري)","Phone (optional)"], recurAmount:["المبلغ الشهري","Monthly amount"], recurDay:["يوم الاستحقاق بالشهر","Due day of month"],
  staffName:["الاسم","Name"], role:["الوظيفة (مش ضروري)","Role (optional)"], payType:["راتبه","Pay"], daily:["يومية","Daily"], weekly:["أسبوعي","Weekly"], monthly:["شهري","Monthly"], howMuch:["كم؟","Amount"],
  rateHintDay:["يوميته {x}","Daily rate {x}"], rateHintWeek:["يعني يوميته {x} (÷ {d} أيام شغل)، واللي بيغيبه بينخصم","Daily rate {x} (÷ {d} work days); absent days are deducted"],
  rateHintMonth:["يعني يوميته تقريباً {x} (÷ أيام الشغل بالشهر)، واللي بيغيبه بينخصم","About {x} per day (÷ work days in the month); absent days are deducted"], typeAmount:["اكتب المبلغ","Enter the amount"],
  moveHere:["أو انقل حدا من مكان ثاني لهون","Or move someone here from elsewhere"], otRate:["أجرة ساعة الإضافي","Overtime hourly rate"], otHint:["إذا فاضية: اليومية ÷ {h} ساعات","If empty: daily ÷ {h} hours"],
  worksAt:["شغال بـ","Works at"], removeStaff:["شيل من القائمة","Remove from list"], addStaffBtn:["ضيف","Add"], eStaffName:["اكتب الاسم.","Enter a name."], ePayRate:["اكتب الراتب.","Enter the pay amount."],
  added:["انضاف {x}","{x} added"], moved:["انتقل {x} لهون","{x} moved here"],
  hoursOf:["ساعات {x} · {d}","{x}'s hours · {d}"], arrived:["إمتى وصل؟","Arrived at"], left:["إمتى روّح؟","Left at"], onTime:["عالوقت","on time"],
  exactIn:["ساعة الوصول بالضبط","Exact arrival time"], exactOut:["ساعة الروحة بالضبط","Exact leaving time"], earns:["بيستحق {x}","Earns {x}"],
  advFor:["سلفة لـ {x}","Advance for {x}"], paidTo:["دفعة من الراتب لـ {x}","Salary payment to {x}"], editPayment:["تعديل دفعة {x}","Edit payment · {x}"],
  howMuchTook:["كم أخد؟","How much?"], whatIsIt:["شو هي؟","Type"], advance:["سلفة","Advance"], fromSalary:["من الراتب","Salary"], date:["التاريخ","Date"], note:["ملاحظة","Note"],
  savedPay:["انسجّل: {x}، {k} {a}","Saved: {x} — {k} {a}"], record:["سجّل","Save"],
  newExp:["مصروف جديد","New expense"], editExp:["تعديل المصروف","Edit expense"], howMuchPaid:["كم دفعت؟","How much did you pay?"], onWhat:["على شو؟","For what?"],
  desc:["وصف (مش ضروري)","Description (optional)"], shop:["المحل / المورّد","Supplier"], savedExp:["انسجّل: {c} {a}","Saved: {c} {a}"], forUnit:["على أي {unit}؟","Which {unit}?"],
  newInc:["دخل جديد","New income"], editInc:["تعديل الدخل","Edit income"], howMuchGot:["كم قبضت؟","How much did you receive?"], fromWhat:["من شو؟","Source"], savedInc:["انسجّل دخل {a}","Income saved: {a}"],
  eAmount:["اكتب المبلغ.","Enter the amount."], eUnitPick:["اختار ال{unit}.","Choose the {unit}."], whatAdd:["شو بدك تسجّل؟","What do you want to record?"],
  // account / settings
  account:["حساب الشركة","Business account"], changePw:["تغيير كلمة السر","Change password"], settings:["إعدادات الشركة","Business settings"],
  language:["اللغة","Language"], weekend:["أيام العطلة","Days off"], shiftIn:["بداية الدوام","Shift start"], shiftOut:["نهاية الدوام","Shift end"],
  payPeriod:["الحساب عادةً","Usual pay period"], settingsSaved:["انحفظت الإعدادات","Settings saved"], onlyOwner:["بس صاحب الحساب بيقدر يغيّر الإعدادات.","Only the account owner can change settings."],
  // support
  supTitle:["دعم دفتر","Daftar support"], send:["ابعت","Send"], thinking:["عم بفكر…","Thinking…"], myTickets:["محادثاتي مع الفريق","My conversations with the team"],
  humanSent:["وصلت رسالتك ✓ الرد بيطلعلك هون.","Message sent ✓ The reply will show up here."],
  humanForm:["اترك رسالة لفريق الدعم","Leave a message for the support team"], yourName:["اسمك","Your name"], contactField:["رقم تلفونك أو إيميلك عشان نرجعلك","Your phone or email so we can reach you"],
  yourMsg:["شو المشكلة؟","What's the problem?"], sendTeam:["ابعت للفريق","Send to the team"], humanSentAnon:["وصلت رسالتك. فريق الدعم رح يتواصل معك قريب.","Message received. The support team will contact you soon."],
  eContact:["اكتب رقم تلفون أو إيميل.","Enter a phone number or email."], eTooMany:["بعتت رسائل كثير. استنى شوي.","Too many messages. Please wait a bit."],
  noTickets:["ما في محادثات مع الفريق لهلأ.","No conversations with the team yet."], tStatus_open:["مفتوحة","Open"], tStatus_answered:["انرد عليها","Answered"], tStatus_closed:["مسكّرة","Closed"],
  replyPh:["اكتب ردك…","Write a reply…"], you:["إنت","You"], team:["فريق الدعم","Support team"], assistant:["المساعد","Assistant"], newReply:["في رد جديد من الدعم","New reply from support"],
};

Object.assign(L, {
  codeTitle:["اكتب رمز التأكيد","Enter the code"], codeSub:["بعتنالك رمز على {e}. اكتبه هون، بدون ما تطلع من التطبيق.","We emailed a code to {e}. Type it here, without leaving the app."],
  codeLabel:["الرمز","Code"], codeGo:["تأكيد","Confirm"], codeBad:["الرمز غلط أو انتهى. جرّب مرة ثانية أو اطلب رمز جديد.","Wrong or expired code. Try again or ask for a new one."],
  codeShort:["الرمز لازم يكون أرقام بس (6 أو أكثر).","The code is digits only (6 or more)."], sendCode:["ابعتلي رمز","Send me a code"],
  codeTip:["الإيميل بيوصل خلال دقيقة. إذا ما لقيته، شوف مجلد الـ Spam.","It arrives within a minute. Not there? Check Spam."],
  gateTitle:["نزّل تطبيق دفتر","Get the Daftar app"], gateSub:["دفتر بيشتغل كتطبيق على جهازك بس. نزّله ببلاش وبدقيقة، وبيفتح مثل أي تطبيق.","Daftar works only as an app on your device. Install it free in a minute; it opens like any app."],
  gateInstall:["ثبّت دفتر الآن","Install Daftar now"], gateHow:["شوف طريقة التنزيل بالفيديو","Watch how to install"], gateApk:["نزّل تطبيق دفتر للأندرويد","Download the Daftar Android app"], gatePc1:["اضغط «ثبّت دفتر الآن»، أو أيقونة التثبيت بشريط العنوان فوق.","Click \"Install Daftar now\", or the install icon in the address bar."], gatePc2:["دفتر بيفتح بنافذة لحاله، وبتلاقيه بقائمة البرامج.","Daftar opens in its own window and appears in your apps."],
  gateMac1:["من قائمة File اختار «Add to Dock».","From the File menu choose \"Add to Dock\"."], gatePcBrowser:["هالمتصفح ما بيثبّت التطبيقات. افتح daftarapp.co/app بـ Chrome أو Edge وثبّته من هناك.","This browser can't install apps. Open daftarapp.co/app in Chrome or Edge and install it from there."],
  gateIos1:["اضغط زر المشاركة تحت (مربع وسهم لفوق).","Tap the Share button (square with an arrow)."], gateIos2:["اختار \"إضافة إلى الشاشة الرئيسية\".","Choose \"Add to Home Screen\"."], gateIos3:["اضغط \"إضافة\"، وافتح دفتر من الأيقونة.","Tap \"Add\", then open Daftar from the icon."],
  gateSafari:["على الآيفون لازم تفتح هالصفحة من Safari.","On iPhone, open this page in Safari."],
  gateAnd1:["اضغط \"ثبّت دفتر الآن\"، أو من القائمة ⋮ اختار \"تثبيت التطبيق\".","Tap \"Install Daftar now\", or ⋮ → \"Install app\"."], gateAnd2:["افتح دفتر من الأيقونة على شاشتك.","Open Daftar from the icon on your screen."],
  gateInApp:["إنت فاتح من داخل تطبيق ثاني. افتح الصفحة بـ Chrome أو Safari عشان تقدر تنزّله.","You're inside another app. Open this page in Chrome or Safari to install."],
  codeLink:["وصلك رابط بدل رمز؟ اضغطه من الإيميل، وبعدها ارجع هون وادخل بإيميلك وكلمة السر.","Got a link instead of a code? Tap it in the email, then come back and sign in."],
  pwDoneBrowser:["تغيّرت كلمة السر ✓ ارجع لتطبيق دفتر وادخل بكلمة السر الجديدة.","Password changed ✓ Go back to the Daftar app and sign in with it."],
  gateDone:["تمام ✓ ارجع لتطبيق دفتر على شاشتك وكمّل من هناك.","Done ✓ Go back to the Daftar app on your home screen."],
});
/* ===== v6: per-folder types, attachments, bank SMS, taxi & delivery, prices ===== */
Object.assign(L, {
  unitKind:["نوع الشغل بهالملف","Kind of work in this folder"], unitKindHint:["كل ملف إله بنود مصاريف تناسبه. مشروع ويب ما بيطلعله إسمنت وحديد.","Each folder gets categories that fit it — a web project won't show cement and steel."],
  manageCats:["بنود المصاريف والدخل","Expense & income categories"], catsOf:["بنود {x}","Categories · {x}"], addCat:["ضيف البند","Add category"], newCat:["بند جديد","New category"],
  newCatPhExp:["مثلاً: كاميرات مراقبة","e.g. CCTV cameras"], newCatPhInc:["مثلاً: دفعة صيانة","e.g. Maintenance payment"],
  catsHint:["هاي البنود بتطلع بس لهالملف. شيل اللي ما بتحتاجه وزيد اللي بتحتاجه.","These show only for this folder. Remove what you don't need, add what you do."],
  catReset:["رجّع البنود الأصلية","Restore the default categories"], eCatName:["اكتب اسم البند","Type a category name"], eCatDup:["هالبند موجود","That category already exists"],
  eCatLast:["لازم يضل بند واحد على الأقل","Keep at least one category"], catAdded:["انضاف البند: {x}","Added: {x}"], addCatHere:["بند مش موجود؟ ضيفه","Missing a category? Add it"], add:["ضيف","Add"],
  time:["الساعة","Time"], payBy:["دفعت","Paid by"], gotBy:["وصلت","Received by"], cash:["كاش","Cash"], card:["بطاقة","Card"], transfer:["تحويل / كليك","Transfer / CliQ"], cheque:["شيك","Cheque"], invNo:["رقم الفاتورة","Invoice no."],
  otMult:["أجر ساعة الإضافي","Overtime hour pay"], ot125:["125% (قانون العمل الأردني)","125% (Jordan labour law)"], otMultHint:["قانون العمل الأردني (المادة 59): الإضافي لا يقل عن 125% من أجر الساعة، و150% بأيام العطل. بيأثر على الدوام الجديد بس.","Jordan's labour law (art. 59): overtime is at least 125% of the hourly wage, 150% on rest days. Applies to new attendance only."],
  attTitle:["الفواتير والصور","Invoices & photos"], attCamera:["صوّر الفاتورة","Snap the invoice"], attFile:["أرفق ملف","Attach a file"],
  attHint:["صور، PDF، Excel أو Word. الصور بتتصغّر لحالها، والملفات ما بيشوفها غير شركتك.","Photos, PDF, Excel or Word. Photos are shrunk automatically; only your company can see the files."],
  attMax:["بتقدر ترفق {n} ملفات بالأكثر","You can attach up to {n} files"], attType:["نوع الملف مش مدعوم. صور، PDF، Excel أو Word بس.","Unsupported file. Photos, PDF, Excel or Word only."],
  attBig:["الملف كبير كتير (الحد 10 ميغا)","File too large (10 MB max)"], attImgFail:["ما قدرنا نقرأ الصورة. جرّب تصوّرها مرة ثانية.","Couldn't read that photo. Try again."],
  attUpFail:["ما انرفع الملف. تأكد من النت وجرّب مرة ثانية.","Upload failed. Check your connection and try again."], attQuota:["وصلت حد التخزين لشركتك","Your company's storage limit is reached"],
  attOpenFail:["ما قدرنا نفتح الملف","Couldn't open the file"], attOpen:["افتح بحجمه الكامل","Open full size"],
  tabShift:["الوردية","Shift"], tabStaffDay:["السائقين","Drivers"], newTrip:["طلعة جديدة","New trip"], drvTrip:["طلعة","trip"],
  drvKeepToday:["اللي ضايلك اليوم","What you keep today"], drvKeepDay:["اللي ضايلك بهاليوم","What you kept that day"], drvTripsN:["{n} طلعات","{n} trips"], km:["كم","km"],
  drvShift:["الوردية","Shift"], drvNoShift:["الوردية ما بلّشت","Shift not started"], drvStarted:["بلّشت {x}","Started {x}"], drvEnded:["خلصت {x}","ended {x}"], odo:["العداد","Odometer"],
  drvStart:["ابدأ الوردية","Start shift"], drvEnd:["سكّر الوردية","End shift"], drvDone:["الوردية خلصت","Shift done"], drvEditShift:["عدّل الوردية","Edit shift"],
  drvStartAt:["بلّشت الساعة","Started at"], drvEndAt:["خلصت الساعة","Ended at"], odoStart:["قراءة العداد بالبداية","Odometer at start"], odoEnd:["قراءة العداد بالنهاية","Odometer at end"],
  odoHint:["اختياري: بتعرف قدّيش بتربح بكل كيلو.","Optional: shows what you make per km."], odoFrom:["بلّشت على {x}","Started at {x}"], odoBad:["قراءة النهاية أقل من البداية","End reading is below the start"],
  drvAddTrip:["سجّل طلعة","Log a trip"], drvBreak:["حساب اليوم","Today's numbers"], drvFares:["الأجرة","Fares"], drvTips:["إكراميات","Tips"], drvComm:["عمولة التطبيقات","Apps' commission"],
  drvOtherInc:["دخل ثاني","Other income"], drvSpend:["مصاريف","Expenses"], drvFuel:["منها بنزين","fuel"], drvNet:["الصافي","Net"],
  drvPerTrip:["بالطلعة","Per trip"], drvPerHour:["بالساعة","Per hour"], drvPerKm:["بالكيلو","Per km"], drvHours:["ساعات الشغل","Hours"],
  drvCashApps:["الكاش والتطبيقات","Cash & apps"], drvCashIn:["كاش بإيدك","Cash in hand"], drvOwedApps:["عمولة عليك للتطبيقات (من الكاش)","You owe the apps (on cash trips)"], drvAppsOwe:["التطبيقات بتدينلك (طلعات البطاقة)","Apps owe you (card trips)"],
  drvCashHint:["بطلعات الكاش العمولة بتضل معك وبتنخصم من رصيدك بالتطبيق، وبطلعات البطاقة التطبيق بيحوّلك الصافي.","On cash trips you hold the commission and the app deducts it; on card trips the app pays you the net."],
  drvByApp:["حسب التطبيق","By app"], drvLog:["طلعات ومصاريف اليوم","Today's trips & expenses"], drvNoTrips:["لسا ما في طلعات اليوم","No trips yet today"], drvAddFuel:["بنزين","Fuel"],
  drvApp:["التطبيق","App"], drvTipX:["إكرامية {x}","tip {x}"], drvCommX:["عمولة {x}","fee {x}"], drvNoCar:["افتح ملف سيارة أول","Open a car folder first"], drvEditTrip:["عدّل الطلعة","Edit trip"],
  drvFare:["الأجرة","Fare"], drvPaidHow:["الدفع","Paid"], drvCardApp:["بطاقة / تطبيق","Card / in app"], drvTip:["إكرامية","Tip"], drvTripKm:["مسافة الطلعة (كم)","Trip distance (km)"], drvWhere:["من وين لوين","From → to"],
  drvSaved:["انسجلت الطلعة: {x}","Trip saved: {x}"], drvMonth:["حساب الشهر","This month"],
  commFor:["عمولة {x} %","{x} commission %"], commHint:["حط نسبة العمولة اللي بياخدها كل تطبيق، وبنحسبلك الصافي لحاله.","Set each app's commission %, and we work out your net."], amount:["المبلغ","Amount"],
  prEx1:["آيفون 16 برو 256 جيجا جديد","iPhone 16 Pro 256GB new"], prEx2:["سعر طن الحديد اليوم بعمّان","Steel price per ton in Amman today"], prEx3:["لابتوب للشغل تحت 500 دينار","Work laptop under 500 JOD"], prEx4:["كرتونة ورق A4","Box of A4 paper"],
});
/* ===== v6.1: human support, quick actions, team invites, sharing ===== */
Object.assign(L, {
  supSubHuman:["ناس حقيقيين بيردّوا عليك","Real people reply to you"], newMsg:["رسالة جديدة","New message"],
  supAsk:["شو بتحتاج؟","What do you need?"], supAskSub:["اختار موضوع أو اكتب سؤالك، وبنرد عليك هون.","Pick a topic or type your question; we'll reply here."],
  sq1:["كيف أبلّش؟","How do I start?"], sq1Text:["مرحبا، بدي أعرف من وين أبلّش وكيف أرتّب شركتي على دفتر.","Hi, how should I set up my business on Daftar?"],
  sq2:["مشكلة بالحساب","A calculation looks wrong"], sq2Text:["مرحبا، في رقم مش مزبوط عندي بـ: ","Hi, a number looks wrong in: "],
  sq3:["اقتراح ميزة","Suggest a feature"], sq3Text:["عندي اقتراح: ","My suggestion: "],
  sq4:["إضافة أشخاص لشركتي","Add people to my company"], sq4Text:["كيف أضيف حدا يشتغل معي على نفس الحساب؟","How do I add someone to my company account?"],
  supReplyTime:["عادةً بنرد خلال ساعات، وبيطلعلك تنبيه أول ما نرد.","We usually reply within hours; you'll see a dot when we do."],
  qTripSub:["أجرة الطلعة بكبستين","Log a fare in two taps"], qAtt:["الدوام","Attendance"], qAttSub:["مين إجا ومين غاب اليوم","Who came in today"],
  qExpSub:["فاتورة، مواد، بنزين…","Invoice, materials, fuel…"], qIncSub:["دفعة من زبون","A client payment"], qAdvSub:["لعامل أو موظف","To a worker"],
  qWhichUnit:["على أي ملف؟","Which folder?"], qWho:["لمين السلفة؟","Advance for whom?"], qSearchName:["ابحث بالاسم","Search by name"],
  joinTitle:["انضم لشركتك","Join your company"], joinSub:["رح تنضم للشركة اللي بعتتلك الكود {c}. اعمل حساب بإيميلك.","You'll join the company that sent code {c}. Create an account with your email."],
  noInviteNew:["ما عندي كود، بدي أفتح شركة جديدة","No code, I'm starting a new company"], haveCode:["عندك كود دعوة من شركتك؟","Got an invite code from your company?"],
  codeEnterSub:["اكتب الكود اللي بعتلك ياه صاحب الشركة (8 حروف).","Enter the code your company owner sent you (8 characters)."],
  inviteCode:["كود الدعوة","Invite code"], orJoin:["أو انضم لشركة موجودة","or join an existing company"], joinBtn:["انضم بالكود","Join with code"],
  eCode:["الكود 8 حروف وأرقام","The code is 8 letters and digits"], eCodeBad:["الكود غلط أو انتهى. اطلب كود جديد من صاحب الشركة.","Wrong or expired code. Ask the owner for a new one."],
  gateKeepCode:["احفظ كود الدعوة: {c} — رح تكتبه بعد ما تنزّل التطبيق.","Keep your invite code: {c} — you'll enter it after installing."],
  teamAccess:["فريق الشركة على دفتر","Team access"], shareApp:["عرّف صاحب شغل على دفتر","Tell a business owner"], shareBtn:["ابعته","Share"],
  copied:["انتسخ","Copied"], copyFail:["ما قدرنا ننسخ، انسخه يدوي","Couldn't copy; copy it by hand"],
  teamIntro:["ضيف رئيس ورشة، محاسب أو شريك يسجّل معك على نفس الحساب: الدوام والمصاريف بينزلوا عندك لحظتها.","Add a foreman, accountant or partner to the same account: their entries show up for you instantly."],
  roleOwner:["صاحب الشركة","Owner"], roleMember:["عضو بالفريق","Team member"], remove:["شيل","Remove"], memberRemoved:["انشال من الشركة","Removed from the company"],
  addPerson:["ضيف شخص","Add a person"], teamRules:["العضو بيسجّل ويعدّل الدوام والفلوس، بس ما بيقدر يغيّر إعدادات الشركة ولا يحذفها ولا يضيف ناس.","Members can log and edit attendance and money, but can't change settings, delete the company or add people."],
  inviteValid:["صالح 7 أيام ولـ 5 أشخاص","Valid 7 days, for up to 5 people"], sendWa:["ابعته واتساب","Send on WhatsApp"], copyLink:["انسخ الرابط","Copy link"],
  inviteMsg:["أهلاً 👋 ضفتك على حساب {co} على تطبيق دفتر، عشان نسجّل الدوام والمصاريف مع بعض.\n\n1) افتح الرابط ونزّل التطبيق: {link}\n2) اعمل حساب واكتب كود الدعوة: {code}","Hi 👋 I added you to {co} on Daftar so we can log attendance and expenses together.\n\n1) Open and install: {link}\n2) Sign up and enter invite code: {code}"],
  shareMsg:["لقيت تطبيق اسمه دفتر 👌 بيحسب رواتب العمال والسلف والإضافي، وبيعرّفك قدّيش كلّف كل مشروع. ببلاش وعربي.","Found an app called Daftar 👌 It handles payroll, advances and overtime, and shows what each project cost. Free, in Arabic."],
  sentWith:["أُرسلت من تطبيق دفتر · daftarapp.co","Sent with Daftar · daftarapp.co"], madeWith:["صُنع بدفتر · daftarapp.co","Made with Daftar · daftarapp.co"],
  growTeamT:["خلّي الفريق يسجّل معك","Let your team log with you"], growTeamS:["رئيس الورشة بيسجّل الدوام من موقعه، وإنت بتشوفه لحظتها.","Your foreman logs attendance on site; you see it instantly."],
  growShareT:["بتعرف حدا لسا بيحسب عالورقة؟","Know someone still doing it on paper?"], growShareS:["ابعتله دفتر برسالة، ببلاش.","Send them Daftar, it's free."],
});
Object.assign(L, {
  cstSend:["ابعت كشف الحساب لـ {x} على الواتساب","Send the statement to {x} on WhatsApp"], client:["العميل","the client"],
  cstHead:["كشف حساب: {x}","Statement: {x}"], cstTo:["إلى: {x}","To: {x}"], cstPaid:["الدفعات:","Payments:"], cstTotalPaid:["المدفوع","Paid so far"], cstLeft:["الباقي","Still due"],
  demoT:["أول مرة؟ شوفه شغّال بثانية","First time? See it working in a second"], demoS:["بنعبّيلك ملف مثال فيه عمال ودوام ومصاريف، وبتمسحه بكبسة.","We'll fill an example folder with staff, attendance and expenses — delete it in one tap."],
  demoBtn:["جرّب بمثال","Try an example"], demoOn:["هاي بيانات مثال. جرّب فيها براحتك، ولما تخلص امسحها.","This is example data. Play with it, then remove it."], demoClear:["امسح المثال","Remove example"],
  demoUnit:["مثال: {x}","Example: {x}"], demoClient:["أبو خالد","Mr. Khaled"], demoP1:["أبو أحمد","Ahmad"], demoP2:["محمد","Mohammad"], demoP3:["سامر","Samer"],
  demoDone:["هاد ملف مثال. كبّس على أي إشي وجرّب.","Here's an example folder. Tap around and try."], demoGone:["انمسح المثال","Example removed"],
});
let LANG = (()=>{ try{ const s = localStorage.getItem("lang"); if(s==="ar"||s==="en") return s; }catch(e){} return /^ar/i.test(navigator.language||"") ? "ar" : (C.DEFAULT_LANG||"ar"); })();
const t = (k, v) => { const e = L[k]; let s = e ? e[LANG==="en"?1:0] : k; if(v) for(const x in v) s = s.split("{"+x+"}").join(v[x]); return s; };
/* ===== business sectors =====
   unit/staff: [[ar singular, ar plural],[en singular, en plural]]
   client: label of the counterparty on each folder; budget: label of the folder's money target;
   contract: income on the folder counts against the budget (shows what the client still owes);
   recur: a monthly amount on each folder (rent, retainer, subscription) tracked as paid / due / overdue. */
const P = {
  contracting:{ name:["مقاولات وبناء","Construction & contracting"], icon:"crane", pay:"week",
    unit:[["مشروع","مشاريع"],["project","projects"]], staff:[["عامل","عمال"],["worker","workers"]],
    client:["صاحب المشروع","Client"], budget:["قيمة المقاولة","Contract value"], contract:true, recur:null,
    exp:[["حديد","Steel"],["إسمنت","Cement"],["باطون جاهز","Ready-mix concrete"],["بلوك وطوب","Blocks & bricks"],["رمل وحصمة","Sand & gravel"],["خشب وطوبار","Timber & formwork"],["أجار جرافة","Excavator rent"],["أجار معدات","Equipment rent"],["لحام","Welding"],["كهرباء","Electrical"],["سباكة","Plumbing"],["دهان وتشطيب","Paint & finishing"],["مقاول باطن","Subcontractor"],["ديزل وبنزين","Fuel"],["نقل","Transport"],["رخص ورسوم","Permits & fees"],["أخرى","Other"]],
    inc:[["دفعة من صاحب المشروع","Client payment"],["دفعة مقدمة","Down payment"],["أعمال إضافية","Variation works"],["أخرى","Other"]] },
  realestate:{ name:["عقارات وإدارة أملاك","Real estate & property"], icon:"building", pay:"month",
    unit:[["عقار","عقارات"],["property","properties"]], staff:[["موظف","موظفين"],["staff member","staff"]],
    client:["المستأجر","Tenant"], budget:null, contract:false, recur:{label:["الإيجار","Rent"], cat:"إيجار"},
    exp:[["صيانة","Maintenance"],["فواتير كهرباء ومي","Utilities"],["ضرائب ورسوم","Taxes & fees"],["تنظيف وحراسة","Cleaning & security"],["تأمين","Insurance"],["عمولات","Commissions"],["تجديدات","Renovation"],["تسويق","Marketing"],["أخرى","Other"]],
    inc:[["إيجار","Rent"],["تأمين مسترد","Deposit"],["عمولة بيع","Sale commission"],["بيع","Sale"],["رسوم خدمات","Service charges"],["أخرى","Other"]] },
  agency:{ name:["شركة ويب وتصميم","Web & design agency"], icon:"code", pay:"month",
    unit:[["مشروع","مشاريع"],["project","projects"]], staff:[["موظف","موظفين"],["team member","team"]],
    client:["العميل","Client"], budget:["قيمة العقد","Contract value"], contract:true, recur:{label:["الاشتراك الشهري","Monthly retainer"], cat:"اشتراك شهري"},
    exp:[["استضافة وسيرفرات","Hosting & servers"],["دومينات","Domains"],["اشتراكات وبرامج","Software & subscriptions"],["فريلانسر","Freelancers"],["صور وخطوط ورخص","Assets & licences"],["إعلانات","Ads"],["أجهزة","Hardware"],["إيجار المكتب","Office rent"],["إنترنت","Internet"],["أخرى","Other"]],
    inc:[["دفعة من العميل","Client payment"],["اشتراك شهري","Monthly retainer"],["استضافة وصيانة","Hosting & maintenance"],["أخرى","Other"]] },
  tech:{ name:["تكنولوجيا وبرمجيات","Tech & software"], icon:"chip", pay:"month",
    unit:[["منتج","منتجات"],["product","products"]], staff:[["موظف","موظفين"],["team member","team"]],
    client:null, budget:["الميزانية","Budget"], contract:false, recur:{label:["الاشتراكات الشهرية","Monthly subscriptions"], cat:"اشتراكات"},
    exp:[["سيرفرات وكلاود","Cloud & servers"],["أدوات وبرامج","Tools & software"],["APIs وخدمات","APIs & services"],["تسويق وإعلانات","Marketing & ads"],["أجهزة","Hardware"],["رخص وقانوني","Licences & legal"],["فريلانسر","Contractors"],["إيجار المكتب","Office rent"],["أخرى","Other"]],
    inc:[["اشتراكات","Subscriptions"],["مبيعات رخص","Licence sales"],["مشاريع خاصة","Custom projects"],["استثمار وتمويل","Investment & funding"],["أخرى","Other"]] },
  gamedev:{ name:["تطوير ألعاب","Game development"], icon:"gamepad", pay:"month",
    unit:[["لعبة","ألعاب"],["game","games"]], staff:[["عضو فريق","الفريق"],["team member","team"]],
    client:["الناشر","Publisher"], budget:["ميزانية التطوير","Development budget"], contract:false, recur:null,
    exp:[["أصول وجرافيك","Art & assets"],["صوت وموسيقى","Audio & music"],["رخص المحرك","Engine licences"],["أدوات وبرامج","Tools & software"],["فريلانسر","Freelancers"],["تسويق وإعلانات","Marketing & ads"],["رسوم المتاجر","Store fees"],["معارض وفعاليات","Events & expos"],["أجهزة واختبار","Devices & QA"],["أخرى","Other"]],
    inc:[["مبيعات","Sales"],["دفعة من الناشر","Publisher advance"],["مشتريات داخل اللعبة","In-game purchases"],["إعلانات","Ad revenue"],["منح ودعم","Grants"],["أخرى","Other"]] },
  marketing:{ name:["تسويق وإعلان","Marketing & advertising"], icon:"megaphone", pay:"month",
    unit:[["حملة","حملات"],["campaign","campaigns"]], staff:[["موظف","موظفين"],["team member","team"]],
    client:["العميل","Client"], budget:["قيمة العقد","Contract value"], contract:true, recur:{label:["الاشتراك الشهري","Monthly retainer"], cat:"اشتراك شهري"},
    exp:[["إعلانات ممولة","Paid ads"],["تصوير ومونتاج","Photo & video"],["مؤثرين","Influencers"],["طباعة","Printing"],["برامج وأدوات","Tools"],["فريلانسر","Freelancers"],["أخرى","Other"]],
    inc:[["دفعة من العميل","Client payment"],["اشتراك شهري","Monthly retainer"],["عمولة","Commission"],["أخرى","Other"]] },
  clinic:{ name:["عيادة وطبي","Clinic & medical"], icon:"cross", pay:"month",
    unit:[["فرع","فروع"],["branch","branches"]], staff:[["موظف","موظفين"],["staff member","staff"]],
    client:null, budget:null, contract:false, recur:null,
    exp:[["أدوية","Medicines"],["مستلزمات طبية","Medical supplies"],["أجهزة","Equipment"],["مختبر","Lab"],["إيجار","Rent"],["كهرباء ومي","Utilities"],["تعقيم وتنظيف","Sterilisation & cleaning"],["تسويق","Marketing"],["صيانة","Maintenance"],["أخرى","Other"]],
    inc:[["كشفيات","Consultations"],["إجراءات وعمليات","Procedures"],["تأمين","Insurance claims"],["فحوصات","Tests"],["أخرى","Other"]] },
  restaurant:{ name:["مطعم وكافيه","Restaurant & café"], icon:"cup", pay:"month",
    unit:[["فرع","فروع"],["branch","branches"]], staff:[["موظف","موظفين"],["staff member","staff"]],
    client:null, budget:null, contract:false, recur:null,
    exp:[["مواد غذائية","Food supplies"],["مشروبات","Beverages"],["غاز","Gas"],["تغليف","Packaging"],["إيجار","Rent"],["كهرباء ومي","Utilities"],["عمولة التوصيل","Delivery apps fees"],["صيانة","Maintenance"],["تسويق","Marketing"],["أخرى","Other"]],
    inc:[["مبيعات الصالة","Dine-in sales"],["طلبات توصيل","Delivery orders"],["حجوزات ومناسبات","Catering & events"],["أخرى","Other"]] },
  retail:{ name:["محل وتجارة","Shop & retail"], icon:"bag", pay:"month",
    unit:[["فرع","فروع"],["branch","branches"]], staff:[["موظف","موظفين"],["staff member","staff"]],
    client:null, budget:null, contract:false, recur:null,
    exp:[["بضاعة","Stock"],["إيجار","Rent"],["كهرباء ومي","Utilities"],["نقل وشحن","Shipping"],["تغليف","Packaging"],["تسويق","Marketing"],["أخرى","Other"]],
    inc:[["مبيعات","Sales"],["أونلاين","Online sales"],["جملة","Wholesale"],["أخرى","Other"]] },
  education:{ name:["تعليم وتدريب","Education & training"], icon:"book", pay:"month",
    unit:[["دورة","دورات"],["course","courses"]], staff:[["مدرّب","مدرّبين"],["instructor","instructors"]],
    client:null, budget:null, contract:false, recur:{label:["الرسوم الشهرية","Monthly fees"], cat:"رسوم"},
    exp:[["إيجار القاعة","Venue rent"],["مواد ومطبوعات","Materials"],["برامج ومنصات","Platforms"],["تسويق","Marketing"],["شهادات","Certificates"],["أخرى","Other"]],
    inc:[["رسوم","Fees"],["تسجيل","Registration"],["رعاية","Sponsorship"],["أخرى","Other"]] },
  logistics:{ name:["نقل وتوصيل","Transport & delivery"], icon:"truck", pay:"month",
    unit:[["مركبة","مركبات"],["vehicle","vehicles"]], staff:[["سائق","سائقين"],["driver","drivers"]],
    client:null, budget:null, contract:false, recur:null,
    exp:[["ديزل وبنزين","Fuel"],["صيانة","Maintenance"],["إطارات","Tyres"],["تأمين وترخيص","Insurance & licensing"],["مخالفات","Fines"],["قطع غيار","Spare parts"],["أخرى","Other"]],
    inc:[["أجور نقل","Freight"],["توصيل","Deliveries"],["أجار المركبة","Vehicle rental"],["أخرى","Other"]] },
  manufacturing:{ name:["مصنع وورشة","Factory & workshop"], icon:"gear", pay:"week",
    unit:[["طلبية","طلبيات"],["order","orders"]], staff:[["عامل","عمال"],["worker","workers"]],
    client:["الزبون","Customer"], budget:["قيمة الطلبية","Order value"], contract:true, recur:null,
    exp:[["مواد خام","Raw materials"],["كهرباء","Electricity"],["صيانة الآلات","Machine maintenance"],["قطع غيار","Spare parts"],["تغليف","Packaging"],["نقل","Transport"],["أخرى","Other"]],
    inc:[["دفعة من الزبون","Customer payment"],["دفعة مقدمة","Down payment"],["أخرى","Other"]] },
  salon:{ name:["صالون وتجميل","Salon & beauty"], icon:"sparkle", pay:"month",
    unit:[["فرع","فروع"],["branch","branches"]], staff:[["موظف","موظفين"],["staff member","staff"]],
    client:null, budget:null, contract:false, recur:null,
    exp:[["مواد ومستحضرات","Products & supplies"],["إيجار","Rent"],["كهرباء ومي","Utilities"],["أدوات","Tools"],["تسويق","Marketing"],["أخرى","Other"]],
    inc:[["خدمات","Services"],["مبيعات منتجات","Product sales"],["باقات واشتراكات","Packages"],["أخرى","Other"]] },
  events:{ name:["تنظيم فعاليات","Events"], icon:"calendar", pay:"day",
    unit:[["فعالية","فعاليات"],["event","events"]], staff:[["موظف","موظفين"],["staff member","staff"]],
    client:["العميل","Client"], budget:["قيمة العقد","Contract value"], contract:true, recur:null,
    exp:[["قاعة ومكان","Venue"],["ديكور","Decor"],["صوت وإضاءة","Sound & lighting"],["ضيافة","Catering"],["تصوير","Photography"],["طباعة","Printing"],["نقل","Transport"],["أخرى","Other"]],
    inc:[["دفعة من العميل","Client payment"],["رعاية","Sponsorship"],["تذاكر","Tickets"],["أخرى","Other"]] },
  consulting:{ name:["استشارات ومحاماة ومحاسبة","Consulting, legal & accounting"], icon:"briefcase", pay:"month",
    unit:[["ملف","ملفات"],["case","cases"]], staff:[["موظف","موظفين"],["staff member","staff"]],
    client:["العميل","Client"], budget:["الأتعاب المتفق عليها","Agreed fees"], contract:true, recur:{label:["الاشتراك الشهري","Monthly retainer"], cat:"اشتراك شهري"},
    exp:[["رسوم حكومية ومحاكم","Government & court fees"],["مواصلات","Travel"],["برامج","Software"],["إيجار المكتب","Office rent"],["طباعة وقرطاسية","Printing & stationery"],["أخرى","Other"]],
    inc:[["أتعاب","Fees"],["اشتراك شهري","Monthly retainer"],["أخرى","Other"]] },
  agriculture:{ name:["زراعة ومزارع","Agriculture & farms"], icon:"leaf", pay:"day",
    unit:[["مزرعة","مزارع"],["farm","farms"]], staff:[["عامل","عمال"],["worker","workers"]],
    client:null, budget:["ميزانية الموسم","Season budget"], contract:false, recur:null,
    exp:[["بذور وأشتال","Seeds & seedlings"],["أسمدة","Fertiliser"],["مبيدات","Pesticides"],["مي وري","Water & irrigation"],["ديزل","Fuel"],["أعلاف","Feed"],["صيانة","Maintenance"],["أخرى","Other"]],
    inc:[["بيع محصول","Crop sales"],["بيع مواشي","Livestock sales"],["أخرى","Other"]] },
  driver:{ name:["تكسي وتوصيل (سائق)","Taxi & delivery driver"], icon:"car", pay:"day", driver:true,
    unit:[["سيارة","سيارات"],["car","cars"]], staff:[["سائق","سائقين"],["driver","drivers"]],
    client:null, budget:null, contract:false, recur:null,
    exp:[["بنزين","Fuel"],["غيار زيت","Oil change"],["صيانة","Maintenance"],["إطارات","Tyres"],["غسيل","Car wash"],["عمولة التطبيق","App commission"],["رصيد وإنترنت","Phone & data"],["قسط السيارة","Car instalment"],["تأمين وترخيص","Insurance & licensing"],["مخالفات","Fines"],["أكل وشرب بالطريق","Food on shift"],["أخرى","Other"]],
    inc:[["كريم","Careem"],["أوبر","Uber"],["جيني","Jeeny"],["طلبات","Talabat"],["زبون مباشر","Direct customer"],["توصيل طلبات","Deliveries"],["إكرامية","Tip"],["أخرى","Other"]],
    platforms:[["كريم","Careem"],["أوبر","Uber"],["جيني","Jeeny"],["طلبات","Talabat"],["زبون مباشر","Direct customer"],["توصيل طلبات","Deliveries"]] },
  other:{ name:["مجال ثاني","Other business"], icon:"grid", pay:"month",
    unit:[["قسم","أقسام"],["department","departments"]], staff:[["موظف","موظفين"],["staff member","staff"]],
    client:["العميل","Client"], budget:["الميزانية","Budget"], contract:false, recur:null,
    exp:[["مواد","Materials"],["إيجار","Rent"],["كهرباء ومي","Utilities"],["نقل","Transport"],["تسويق","Marketing"],["معدات","Equipment"],["أخرى","Other"]],
    inc:[["مبيعات وخدمات","Sales & services"],["دفعة من عميل","Client payment"],["أخرى","Other"]] }
};
const TYPES = Object.keys(P);
const CUR = {JOD:["دينار","JOD"],SAR:["ريال","SAR"],AED:["درهم","AED"],KWD:["دينار كويتي","KWD"],QAR:["ريال قطري","QAR"],BHD:["دينار بحريني","BHD"],OMR:["ريال عماني","OMR"],EGP:["جنيه","EGP"],IQD:["دينار عراقي","IQD"],LBP:["ليرة","LBP"],SYP:["ليرة سورية","SYP"],ILS:["شيكل","ILS"],MAD:["درهم مغربي","MAD"],TND:["دينار تونسي","TND"],DZD:["دينار جزائري","DZD"],LYD:["دينار ليبي","LYD"],SDG:["جنيه سوداني","SDG"],YER:["ريال يمني","YER"],USD:["دولار","USD"],EUR:["يورو","EUR"],GBP:["جنيه إسترليني","GBP"],TRY:["ليرة تركية","TRY"],CAD:["دولار كندي","CAD"],AUD:["دولار أسترالي","AUD"]};
const DAYS = {ar:["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"], en:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]};
const DAYS_SHORT = {ar:["أحد","إثنين","ثلاثاء","أربعاء","خميس","جمعة","سبت"], en:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]};
const MONTHS = {ar:["كانون ٢","شباط","آذار","نيسان","أيار","حزيران","تموز","آب","أيلول","تشرين ١","تشرين ٢","كانون ١"], en:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]};
const COLS = ["units","staff","attendance","payments","expenses","income","shifts"];

/* ===== icons (inline, stroke = currentColor) ===== */
const ICON = {
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  folder:'<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/>',
  users:'<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9" r="2.4"/><path d="M15.6 14.2A4.5 4.5 0 0 1 21 18.6"/>',
  wallet:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 14.5h2"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>', check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>', x:'<path d="M6 6l12 12M18 6 6 18"/>',
  chevS:'<path d="m9 6 6 6-6 6"/>', chevE:'<path d="m15 6-6 6 6 6"/>', clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M4.2 5.2l2.1 2.1M17.7 16.7l2.1 2.1M2.5 12h3M18.5 12h3M4.2 18.8l2.1-2.1M17.7 7.3l2.1-2.1"/>',
  send:'<path d="M4 12 20 4l-6 16-3-7z"/>', bolt:'<path d="M13 3 5 13h6l-1 8 8-10h-6z"/>', alert:'<path d="M12 4 2.5 20h19z"/><path d="M12 10v4M12 17h.01"/>',
  crane:'<path d="M5 21V5h8l6 4M5 5l8 4h6M13 9v4M11 13h4v3h-4zM3 21h6"/>', building:'<path d="M4 21V4h10v17M14 9h6v12M7 8h2M7 12h2M7 16h2M17 13h1M17 17h1M2 21h20"/>',
  code:'<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>', chip:'<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3v3M14 3v3M10 18v3M14 18v3M3 10h3M3 14h3M18 10h3M18 14h3"/>',
  gamepad:'<path d="M7 9h10a4 4 0 0 1 3.9 4.8l-.7 3.2a2 2 0 0 1-3.4 1L15 16H9l-1.8 2a2 2 0 0 1-3.4-1l-.7-3.2A4 4 0 0 1 7 9z"/><path d="M8 11.5v3M6.5 13h3M15.5 12.5h.01M17.5 14h.01"/>',
  megaphone:'<path d="M3 10v4h4l7 4V6L7 10z"/><path d="M17 9.5a3.5 3.5 0 0 1 0 5"/>', cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
  cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2M12 3v2"/>', bag:'<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>', truck:'<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
  sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>', calendar:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>', leaf:'<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19c3-4 6-6 10-8"/>',
  grid:'<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
  globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5z"/>',
  car:'<path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="13.5" r=".8"/><circle cx="16.5" cy="13.5" r=".8"/>',
  clip:'<path d="M8 12.5 14.5 6a3 3 0 0 1 4.2 4.2l-7.4 7.4a5 5 0 0 1-7-7L11 3.9"/>', camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  bank:'<path d="M3 9 12 4l9 5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>', search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>', tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
  file:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>', route:'<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>', link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  logout:'<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/>', key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8M16 7l2 2"/>', shield:'<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/>',
};
const icon = (k, cls="") => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]||ICON.grid}</svg>`;
const MARK = '<svg class="mark" viewBox="270 300 540 470" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="44"><path d="M330 520 V750 H540 A210 210 0 0 0 540 330 H500"/><path d="M408 560 V672 H540 A132 132 0 0 0 540 408 H540"/></g><path d="M292 412 L362 482 L486 358" stroke="currentColor" stroke-width="44" fill="none"/></svg>';
/* ===== state ===== */
const S = {units:[],staff:[],attendance:[],payments:[],expenses:[],income:[],shifts:[],
  view:"home", uid:null, tab:"account", date:null, period:"week", pstart:null, ready:false,
  mmonth:null, mfilter:"all",
  screen:"loading", authMsg:"", authMsgType:"",
  chat:{open:false, mode:"ai", msgs:[], busy:false, tickets:null, tid:null, unread:false}};
let sb = null, CID = null, USER = null, COMPANY = null, ROLE = null;
const app = document.getElementById("app");

/* ===== helpers ===== */
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const toEn = s => String(s ?? "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٫،,]/g, ".");
const num = v => { const n = parseFloat(toEn(v)); return isFinite(n) ? n : 0; };
const fmt = n => (Math.round((n||0)*100)/100).toLocaleString("en-US",{maximumFractionDigits:2});
const sum = (a,f) => a.reduce((x,y)=>x+(f?f(y):y),0);
const iso = d => new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
const today = () => iso(new Date());
const parseD = s => { const [y,m,d] = String(s).split("-").map(Number); return new Date(y,(m||1)-1,d||1); };
const addDays = (s,n) => { const d = parseD(s); d.setDate(d.getDate()+n); return iso(d); };
const validDate = s => /^\d{4}-\d{2}-\d{2}$/.test(String(s||"")) && !isNaN(parseD(s));
const dow = s => parseD(s).getDay();
const dayName = s => DAYS[LANG][dow(s)];
const dmy = s => { const d = parseD(s); return `<span class="num">${d.getDate()}/${d.getMonth()+1}</span>`; };
const fdate = s => s ? `${dayName(s)} ${dmy(s)}` : "";
const monthName = s => { const d = parseD(s); return `${MONTHS[LANG][d.getMonth()]} <span class="num">${d.getFullYear()}</span>`; };
const mins = x => { if(!x || !/^\d{1,2}:\d{2}$/.test(x)) return null; const [h,m] = x.split(":").map(Number); return h*60+(m||0); };
const t12 = x => { if(!x) return ""; let [h,m] = x.split(":").map(Number); const ap = h>=12 ? (LANG==="en"?"PM":"م") : (LANG==="en"?"AM":"ص"); h = h%12 || 12; return `<span class="num">${h}${m?":"+String(m).padStart(2,"0"):""}</span> ${ap}`; };
const hrsTxt = h => { if(!h) return ""; const m = Math.round(h*60), H = Math.floor(m/60), M = m%60;
  if(LANG==="en") return [H?`${H}h`:"", M?`${M}m`:""].filter(Boolean).join(" ");
  return (H ? (H===1?"ساعة":H===2?"ساعتين":`<span class="num">${H}</span> ساعات`) : "") + (H&&M?" و":"") + (M?`<span class="num">${M}</span> دقيقة`:""); };
const strip = o => { const c = {...o}; delete c.id; return c; };
const byDateDesc = (a,b) => (b.date||"").localeCompare(a.date||"") || (b.createdAt||0)-(a.createdAt||0);
function lsGet(k,d){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ return d; } }
function lsSet(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
const initials = s => String(s||"?").trim().split(/\s+/).slice(0,2).map(w=>w[0]).join("");

/* ===== company settings ===== */
const ST = () => { const s = (COMPANY && COMPANY.settings) || {};
  return { type: P[s.type] ? s.type : "other", currency: CUR[s.currency] ? s.currency : (C.DEFAULT_CURRENCY||"JOD"),
    weekend: Array.isArray(s.weekend) ? s.weekend.map(Number).filter(d=>d>=0&&d<=6) : [5],
    shiftIn: s.shiftIn || "08:00", shiftOut: s.shiftOut || "17:00", payPeriod: s.payPeriod==="month"||s.payPeriod==="week" ? s.payPeriod : null,
    otMult: [1,1.25,1.5].includes(Number(s.otMult)) ? Number(s.otMult) : 1,
    taxNo: String(s.taxNo||""), address: String(s.address||""), taxRate: s.taxRate===undefined||s.taxRate===null||s.taxRate==="" ? 16 : Math.max(0,Math.min(50,Number(s.taxRate)||0)),
    incTax: !!s.incTax, invFoot: String(s.invFoot||""), paper: ["80","58"].includes(String(s.paper)) ? String(s.paper) : "a4" }; };
const PRE = () => P[ST().type];
const LI = () => LANG==="en" ? 1 : 0;
const term = (k, plural) => { const p = PRE()[k][LI()]; return plural ? p[1] : p[0]; };
const cap = s => LANG==="en" ? s.charAt(0).toUpperCase()+s.slice(1) : s;
const tv = (k, v={}) => t(k, {unit:term("unit"), units:term("unit",true), Units:cap(term("unit",true)), staff:term("staff"), staffs:term("staff",true), ...v});
const cat = pair => pair[LI()];
/* every preset category of every business type, so a folder of another type still shows translated names */
const ALLCATS = (()=>{ const m = new Map(); TYPES.forEach(k=>[...P[k].exp, ...P[k].inc].forEach(p=>{ if(!m.has(p[0])) m.set(p[0],p); if(!m.has(p[1])) m.set(p[1],p); })); return m; })();
const catLabel = v => { const f = ALLCATS.get(v); return f ? cat(f) : String(v||""); };
/* each folder can be its own kind of work (a web project inside a contracting company), with its own list of categories */
const unitKind = u => (u && P[u.kind]) ? u.kind : ST().type;
const KP = u => P[unitKind(u)];
const catKey = c => String(c||"").replace(/\s+/g," ").trim().slice(0,40);
function unitCats(u, kind){
  const base = KP(u)[kind], own = u && u[kind==="exp"?"expCats":"incCats"];
  if(!Array.isArray(own) || !own.length) return base;
  const list = own.map(catKey).filter(Boolean).map(k=>ALLCATS.get(k) || [k,k]);
  return list.length ? list : base;
}
const curName = () => CUR[ST().currency][LI()];
const money = n => `<span class="money">${fmt(n)}</span><span class="cur">${esc(curName())}</span>`;
const moneyTxt = n => `${fmt(n)} ${curName()}`;
const isOff = d => ST().weekend.includes(dow(d));
const workDaysWeek = () => Math.max(1, 7 - ST().weekend.length);
function workDaysMonth(d){ const x = parseD(d), y = x.getFullYear(), m = x.getMonth(), n = new Date(y,m+1,0).getDate(); let c = 0;
  for(let i=1;i<=n;i++) if(!ST().weekend.includes(new Date(y,m,i).getDay())) c++; return Math.max(1,c); }
function weekStartOf(d){ const w = ST().weekend; let start = 6;
  if(w.length) for(let i=0;i<7;i++){ if(!w.includes(i) && w.includes((i+6)%7)){ start = i; break; } }
  let x = d; for(let i=0;i<7 && dow(x)!==start;i++) x = addDays(x,-1); return x; }
const monthStartOf = d => String(d).slice(0,8)+"01";
const monthEnd = d => { const x = parseD(d); return iso(new Date(x.getFullYear(), x.getMonth()+1, 0)); };
const addMonths = (d,n) => { const x = parseD(d); return iso(new Date(x.getFullYear(), x.getMonth()+n, 1)); };
const periodEnd = () => S.period==="month" ? monthEnd(S.pstart) : addDays(S.pstart,6);
const periodStartFor = d => S.period==="month" ? monthStartOf(d) : weekStartOf(d);
function lastWorkDay(a,b){ let x = b; for(let i=0;i<7 && isOff(x) && x>a;i++) x = addDays(x,-1); return x; }

/* ===== money rules ===== */
const dayRate = (s, d) => { if(!s) return 0; const r = num(s.rate);
  return s.rateType==="day" ? r : s.rateType==="month" ? r/workDaysMonth(d||today()) : r/workDaysWeek(); };
const shiftHours = () => { const a = mins(ST().shiftIn), b = mins(ST().shiftOut); return Math.max(1, ((b<a?b+1440:b)-a)/60); };
const otRate = (s, d) => num(s && s.otRate) || dayRate(s,d)/shiftHours()*ST().otMult;
function timeCalc(tin, tout){
  const a = mins(tin), b0 = mins(tout); if(a==null||b0==null) return {ot:0,late:0,early:0};
  const b = b0<a ? b0+1440 : b0, s0 = mins(ST().shiftIn), e0 = mins(ST().shiftOut), h = m => Math.round(m/6)/10;
  return {ot:h(Math.max(0,b-Math.max(a,e0))), late:h(Math.max(0,a-s0)), early:h(Math.max(0,e0-b))};
}
const came = a => a && a.status==="present";
function dayPay(a){
  if(!came(a)) return {day:0, ot:0, otH:0, total:0};
  const s = staffById(a.staffId);
  const dr = a.dayRate!=null ? num(a.dayRate) : dayRate(s,a.date);
  const or = a.otRate!=null ? num(a.otRate) : otRate(s,a.date);
  const x = timeCalc(a.in||ST().shiftIn, a.out||ST().shiftOut);
  return {day:dr, ot:x.ot*or, otH:x.ot, total:dr+x.ot*or};
}
const unitById = id => S.units.find(u=>u.id===id);
const staffById = id => S.staff.find(s=>s.id===id);
const attOf = (sid,d) => S.attendance.find(a=>a.staffId===sid && a.date===d);
const activeUnits = () => S.units.filter(u=>u.status!=="closed").sort((a,b)=>(b.createdAt||0)-(a.createdAt||0));
const unitStaff = uid => S.staff.filter(s=>s.active!==false && s.unitId===uid).sort((a,b)=>(a.createdAt||0)-(b.createdAt||0));
const inRange = (d,a,b) => d>=a && d<=b;
/* a trip's app commission: % of the fare (tips are the driver's), set per platform on the car's folder */
function commOf(x){ if(!x || !x.trip) return 0; const u = unitById(x.unitId), pct = u && u.comm ? num(u.comm[x.category]) : 0;
  return pct>0 ? Math.max(0, num(x.amount)-num(x.tip))*Math.min(60,pct)/100 : 0; }
function unitTotals(uid, a, b){
  const f = x => x.unitId===uid && (!a || inRange(x.date,a,b));
  const incs = S.income.filter(f), comm = sum(incs, commOf);
  const exp = sum(S.expenses.filter(f), x=>num(x.amount)) + comm, inc = sum(incs, x=>num(x.amount));
  const lab = sum(S.attendance.filter(f), x=>dayPay(x).total), iv = invNetFor(f);
  return {exp:exp+iv.exp, inc:inc+iv.inc, lab, comm, cost:exp+iv.exp+lab, profit:inc+iv.inc-exp-iv.exp-lab};
}
function companyTotals(a,b){
  const f = x => inRange(x.date,a,b);
  const incs = S.income.filter(f), comm = sum(incs, commOf);
  const iv = invNetFor(f), exp = sum(S.expenses.filter(f), x=>num(x.amount)) + comm + iv.exp, inc = sum(incs, x=>num(x.amount)) + iv.inc, lab = sum(S.attendance.filter(f), x=>dayPay(x).total);
  return {exp, inc, lab, comm, profit:inc-exp-lab};
}
/* one driver's day (or any range) on one car */
function driverDay(uid, a, b){
  b = b || a;
  const f = x => x.unitId===uid && inRange(x.date,a,b);
  const trips = S.income.filter(x=>f(x) && x.trip), other = S.income.filter(x=>f(x) && !x.trip), ex = S.expenses.filter(f);
  const gross = sum(trips, x=>num(x.amount)-num(x.tip)), tips = sum(trips, x=>num(x.tip)), comm = sum(trips, commOf);
  const cash = sum(trips.filter(x=>x.payBy==="cash"), x=>num(x.amount)), card = sum(trips.filter(x=>x.payBy!=="cash"), x=>num(x.amount));
  const commOnCash = sum(trips.filter(x=>x.payBy==="cash"), commOf), commOnCard = sum(trips.filter(x=>x.payBy!=="cash"), commOf);
  const otherInc = sum(other, x=>num(x.amount)), spend = sum(ex, x=>num(x.amount)), fuel = sum(ex.filter(x=>x.category==="بنزين"), x=>num(x.amount));
  const sh = S.shifts.filter(f), km = sum(sh, x=>Math.max(0, num(x.endKm)-num(x.startKm))) + sum(trips, x=>num(x.km)) * (sh.some(x=>num(x.endKm)>0)?0:1);
  const hours = sum(sh, x=>{ const s0 = mins(x.startTime), e0 = mins(x.endTime); return s0!=null && e0!=null ? ((e0<s0?e0+1440:e0)-s0)/60 : 0; });
  const net = gross + tips + otherInc - comm - spend;
  const byPl = {}; trips.forEach(x=>{ const k = x.category; byPl[k] = byPl[k] || {n:0, amt:0, comm:0}; byPl[k].n++; byPl[k].amt += num(x.amount); byPl[k].comm += commOf(x); });
  return {trips, n:trips.length, gross, tips, comm, cash, card, owedToApps:commOnCash, appsOweYou:card-commOnCard, otherInc, spend, fuel, km, hours, net, byPl,
    perKm: km ? net/km : 0, perHour: hours ? net/hours : 0, perTrip: trips.length ? (gross+tips)/trips.length : 0};
}
function account(s, a, b){
  const att = S.attendance.filter(x=>x.staffId===s.id && inRange(x.date,a,b));
  const worked = att.filter(came), absentN = att.filter(x=>x.status==="absent").length;
  const pays = worked.map(dayPay);
  const days = worked.length, base = sum(pays,p=>p.day), ot = sum(pays,p=>p.ot), otH = sum(pays,p=>p.otH);
  const lateH = sum(worked,x=>timeCalc(x.in,x.out).late);
  const pp = S.payments.filter(p=>p.staffId===s.id && inRange(p.date,a,b)).sort((x,y)=>(x.date||"").localeCompare(y.date||""));
  const adv = sum(pp.filter(p=>p.kind!=="salary"),p=>num(p.amount)), paid = sum(pp.filter(p=>p.kind==="salary"),p=>num(p.amount));
  // paid leave, social security and income tax (HR module)
  const lvN = typeof leaveDays==="function" ? leaveDays(s.id,a,b) : 0, lvPay = Math.round(lvN*dayRate(s,a)*100)/100;
  const earned = base+ot+lvPay, span = Math.round((parseD(b)-parseD(a))/864e5)+1;
  let ssE = 0, ssR = 0, tax = 0;
  if(typeof ssEmpRate==="function"){ const capd = Math.min(earned, ssCap()*Math.max(1,span)/30);
    if(s.ss){ ssE = Math.round(capd*ssEmpRate()*100)/100; ssR = Math.round(capd*ssErRate()*100)/100; }
    tax = Math.round(num(s.taxMonthly)*Math.min(1, span/30)*100)/100; }
  return {days, absentN, base, ot, otH, lateH, lvN, lvPay, earned, ssE, ssR, tax, adv, paid, pp, remaining:earned-ssE-tax-adv-paid};
}
/* recurring monthly dues (rent, retainers, subscriptions) */
function recurState(u, monthDate){
  const R = KP(u).recur; if(!R || !num(u.recurAmount)) return null;
  const ms = monthStartOf(monthDate||today()), me = monthEnd(ms), amount = num(u.recurAmount), day = Math.min(28, Math.max(1, Number(u.recurDay)||1));
  const got = sum(S.income.filter(x=>x.unitId===u.id && x.category===R.cat && inRange(x.date,ms,me)), x=>num(x.amount));
  const dueDate = ms.slice(0,8)+String(day).padStart(2,"0");
  const state = got >= amount-0.005 ? "paid" : (today() > dueDate && today().slice(0,7)===ms.slice(0,7)) || today() > me ? "late" : "due";
  return {amount, got, day, state, label:R.label[LI()]};
}

/* ===== storage (Supabase) ===== */
let toastT;
function toast(m){ const el = document.getElementById("toast"); el.textContent = m; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(()=>el.hidden=true, 3200); }
function errMsg(e){ const m = String((e && (e.message || e.error_description)) || "");
  if(/row-level security|permission denied/i.test(m)) return t("eRls");
  if(/record limit/i.test(m)) return t("eLimit");
  if(/JWT|session/i.test(m)) return t("eSession");
  return t("eSave"); }
const newId = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())+Math.random().toString(36).slice(2)).replace(/[^A-Za-z0-9_-]/g,"");
function applyLocal(col, id, data){ const arr = S[col]; if(!arr) return;
  const i = arr.findIndex(x=>x.id===id);
  if(data===null){ if(i>=0) arr.splice(i,1); } else if(i>=0) arr[i] = {...data, id}; else arr.push({...data, id}); }
async function save(col,id,data,quiet){
  if(!sb || !CID){ toast(t("signInFirst")); return false; }
  id = id || newId();
  const { error } = await sb.from("records").upsert({company_id:CID, col, id, data}, {onConflict:"company_id,col,id"});
  if(error){
    // no internet: shop work (sales, receipts, customers) is kept on the device and sent later
    if(typeof outboxTake==="function" && outboxTake(col, id, data, error)){ applyLocal(col,id,data); if(!quiet) render(); return true; }
    toast(errMsg(error)); return false; }
  applyLocal(col,id,data); if(!quiet) render(); return true;
}
async function remove(col,id){
  const { error } = await sb.from("records").delete().eq("company_id",CID).eq("col",col).eq("id",id);
  if(error){ toast(errMsg(error)); return false; }
  applyLocal(col,id,null); render(); return true;
}
async function createDoc(col,data){ const id = newId(); return (await save(col,id,data)) ? id : null; }
async function loadAll(){
  const fresh = {}; COLS.forEach(c=>fresh[c]=[]);
  for(let from=0;;from+=1000){
    const { data, error } = await sb.from("records").select("col,id,data").eq("company_id",CID).range(from, from+999);
    if(error){ toast(t("eLoad")); return false; }
    data.forEach(r=>{ if(fresh[r.col]) fresh[r.col].push({...r.data, id:r.id}); });
    if(data.length<1000) break;
  }
  COLS.forEach(c=>S[c]=fresh[c]); S.ready = true; return true;
}
let channel = null, refreshT = null;
const overlaysClosed = () => document.getElementById("sheet").hidden && !S.chat.open;
function subscribe(){
  if(channel) sb.removeChannel(channel);
  const onRow = p => { const r = p.new; if(!r || r.company_id!==CID) return; applyLocal(r.col, r.id, r.data); if(overlaysClosed()) render(); };
  channel = sb.channel("rec-"+CID)
    .on("postgres_changes", {event:"INSERT", schema:"public", table:"records", filter:"company_id=eq."+CID}, onRow)
    .on("postgres_changes", {event:"UPDATE", schema:"public", table:"records", filter:"company_id=eq."+CID}, onRow)
    .subscribe();
  clearInterval(refreshT);
  refreshT = setInterval(()=>{ if(!document.hidden && CID){ if(overlaysClosed()) loadAll().then(render); checkTickets(); } }, 90000);
}
document.addEventListener("visibilitychange", ()=>{ if(!document.hidden && CID && overlaysClosed()) loadAll().then(render); });
/* ===== render ===== */
function setLang(l){ LANG = l==="en" ? "en" : "ar"; try{ localStorage.setItem("lang", LANG); }catch(e){} applyDir(); render(); if(S.chat.open) renderChat(); }
function applyDir(){ document.documentElement.lang = LANG; document.documentElement.dir = LANG==="en" ? "ltr" : "rtl"; document.title = t("appName");
  document.getElementById("sheetCancel").textContent = t("cancel"); }
function render(){
  applyDir();
  const fab = document.getElementById("fab");
  if(S.screen!=="app"){ fab.hidden = true; app.innerHTML = authView(); return; }
  const inUnit = S.view==="unit" && unitById(S.uid);
  if(S.view==="unit" && !inUnit) S.view = "units";
  fab.hidden = !S.ready || !activeUnits().length || (inUnit && unitById(S.uid).status==="closed");
  fab.setAttribute("aria-label", t("whatAdd"));
  const body = !S.ready ? `<div class="panel empty"><b>${t("loadingBook")}</b></div>` :
    S.view==="unit" ? viewUnit() : S.view==="units" ? viewUnits() : S.view==="team" ? viewTeam() : S.view==="money" ? viewBooks() : viewHome();
  app.innerHTML = shell(body);
}
function navItems(){
  return [["home","home",t("navHome")],["units","folder",tv("navUnits")],["team","users",t("navTeam")],["money","wallet",t("navMoney")]];
}
function shell(body){
  const cur = S.view==="unit" ? "units" : S.view;
  const items = navItems().map(([k,ic,l])=>`<button class="nav-i ${cur===k?"on":""}" data-act="go" data-id="${k}" ${cur===k?'aria-current="page"':""}>${icon(ic)}<span>${esc(l)}</span></button>`).join("");
  const sup = `<button class="nav-i" data-act="support">${icon("chat")}<span>${t("navSupport")}</span>${S.chat.unread?'<i class="dot"></i>':""}</button>`;
  return `<div class="shell">
    <aside class="side"><div class="side-brand">${MARK}<div><b>${esc(t("appName"))}</b><span>${esc(COMPANY&&COMPANY.name||"")}</span></div></div>
      <nav class="side-nav" aria-label="${t("navHome")}">${items}${sup}</nav>
      <div class="side-foot"><button class="btn ghost sm" data-act="lang">${icon("globe")}${t("otherLang")}</button><button class="btn ghost sm" data-act="account">${icon("gear")}${t("account")}</button></div></aside>
    <main class="main"><header class="topbar"><div class="tb-brand">${MARK}<b>${esc(COMPANY&&COMPANY.name||t("appName"))}</b></div>
      <div class="tbtns"><button class="iconbtn" data-act="lang" aria-label="${t("language")}">${icon("globe")}</button><button class="iconbtn" data-act="support" aria-label="${t("navSupport")}">${icon("chat")}${S.chat.unread?'<i class="dot"></i>':""}</button><button class="iconbtn" data-act="account" aria-label="${t("account")}">${icon("gear")}</button></div></header>
      <div class="wrap">${body}</div></main>
    <nav class="bottom-nav" aria-label="${t("navHome")}">${items}${sup}</nav></div>`;
}
const pageHead = (title, sub, actions="") => `<div class="phead"><div class="col"><h1>${title}</h1>${sub?`<span class="sub">${sub}</span>`:""}</div>${actions}</div>`;

/* ----- home / dashboard ----- */
function viewHome(){
  const ms = monthStartOf(today()), m = companyTotals(ms, monthEnd(ms));
  let h = pageHead(t("hello",{x:esc(COMPANY&&COMPANY.name||"")}), `${esc(PRE().name[LI()])} · ${monthName(ms)}`);
  const hasUnit = S.units.length>0, hasStaff = S.staff.length>0, hasAtt = S.attendance.length>0, hasMoney = S.expenses.length+S.income.length>0;
  const hasBooks = S.invoices.length>0 || S.vouchers.length>0;
  if(!hasBooks && !(hasUnit && hasStaff && (hasAtt||hasMoney))){
    const steps = [[hasUnit, tv("ob1"), "newUnit"], [hasStaff, tv("ob2"), hasUnit?"openFirst":"newUnit"], [hasAtt||hasMoney, tv("ob3"), hasUnit?"openFirst":"newUnit"]];
    return h + (typeof moveHomeCard==="function" ? moveHomeCard() : "") + (hasUnit ? "" : `<div class="panel demo-cta"><div class="col"><b>${t("demoT")}</b><span class="sub">${t("demoS")}</span></div><button class="btn primary" data-act="demoLoad">${icon("bolt")}${t("demoBtn")}</button></div>`)
      + `<div class="panel start"><b class="start-t">${t("obStart")}</b><span class="sub">${t("obStartSub")}</span>
      <ol class="steps">${steps.map(([done,txt,act],i)=>`<li class="${done?"done":""}"><span class="step-n">${done?icon("check"):`<span class="num">${i+1}</span>`}</span><span class="step-t">${txt}</span>${done?"":`<button class="btn sm ${steps.findIndex(x=>!x[0])===i?"primary":""}" data-act="${act}">${t("doIt")}</button>`}</li>`).join("")}</ol></div>`
      + (hasUnit ? `<div class="qgrid home-q">${quickTiles()}</div><div class="folders">${activeUnits().slice(0,4).map(folder).join("")}</div>` : "");
  }
  if(hasDemo()) h += `<div class="alert info demo-bar">${icon("bolt")}<span>${t("demoOn")}</span><button class="btn sm" data-act="demoClear">${t("demoClear")}</button></div>`;
  h += `<div class="qgrid home-q">${quickTiles()}</div>`;
  h += `<div class="kpis">
    <div class="kpi"><span class="label">${t("income")}</span><b class="pos">${money(m.inc)}</b></div>
    <div class="kpi"><span class="label">${t("expenses")}</span><b>${money(m.exp)}</b></div>
    <div class="kpi"><span class="label">${t("salaries")}</span><b>${money(m.lab)}</b></div>
    <div class="kpi hero ${m.profit<0?"neg":""}"><span class="label">${m.profit<0?t("loss"):t("profit")} · ${t("thisMonth")}</span><b>${money(Math.abs(m.profit))}</b></div></div>`;
  if(typeof radarHomeCard==="function") h += radarHomeCard();
  if(typeof pushHomeCard==="function") h += pushHomeCard();
  if(typeof moveHomeCard==="function") h += moveHomeCard();
  if(typeof apHomeCard==="function") h += apHomeCard();
  // trend
  const months = [...Array(6)].map((_,i)=>addMonths(ms,i-5));
  const vals = months.map(x=>companyTotals(x, monthEnd(x)).profit), mx = Math.max(1,...vals.map(Math.abs));
  h += `<div class="panel"><span class="label">${t("last6")}</span><div class="trend">${months.map((x,i)=>`<div class="tcol"><span class="num v ${vals[i]<0?"negv":""}">${fmt(vals[i])}</span><div class="tbar"><i class="${vals[i]<0?"neg":""}" style="height:${Math.max(3,Math.abs(vals[i])/mx*100)}%"></i></div><span class="m">${MONTHS[LANG][parseD(x).getMonth()]}</span></div>`).join("")}</div></div>`;
  // attention
  const items = [];
  activeUnits().forEach(u=>{
    const x = unitTotals(u.id), b = num(u.budget), r = recurState(u);
    if(b && x.cost/b>=0.8) items.push(["warn","alert",t("aOver80",{u:esc(u.name),p:`<span class="num">${Math.round(x.cost/b*100)}</span>`})]);
    if(r && r.state==="late") items.push(["bad","clock",`${esc(u.name)}: ${esc(r.label)} — ${t("late_")} (${t("partPaid",{a:fmt(r.got),b:moneyTxt(r.amount)})})`]);
    if(KP(u).contract && b && b-x.inc>0.005 && u.client) items.push(["info","wallet",t("aClient",{u:esc(u.name),c:esc(u.client),x:money(b-x.inc)})]);
    if(!isOff(today()) && unitStaff(u.id).length && !unitStaff(u.id).some(s=>attOf(s.id,today()))) items.push(["info","users",t("aUnmarked",{u:esc(u.name)})]);
  });
  const ps = periodStartFor(today()), pe = S.period==="month" ? monthEnd(ps) : addDays(ps,6);
  const owed = sum(S.staff.filter(s=>s.active!==false), s=>Math.max(0,account(s,ps,pe).remaining));
  if(owed>0.005) items.push(["info","users",t("aOwed",{x:money(owed),p:S.period==="month"?t("monthW"):t("weekW")})]);
  items.unshift(...bookAlerts());
  h += `<div class="panel"><span class="label">${t("attention")}</span>${items.length?`<div class="alerts">${items.slice(0,8).map(([k,ic,txt])=>`<div class="alert ${k}">${icon(ic)}<span>${txt}</span></div>`).join("")}</div>`:`<div class="alert good">${icon("check")}<span>${t("allGood")}</span></div>`}</div>`;
  // recurring dues
  { const rs = activeUnits().map(u=>[u,recurState(u)]).filter(x=>x[1]);
    if(rs.length) h += `<div class="panel"><span class="label">${t("dueMonth",{label:esc(rs[0][1].label)})}</span><div class="list">${rs.map(([u,r])=>`<button class="row" data-act="openUnit" data-id="${esc(u.id)}"><div class="m"><b>${esc(u.name)}</b><span class="sub">${u.client?esc(u.client)+" · ":""}${t("partPaid",{a:fmt(r.got),b:moneyTxt(r.amount)})}</span></div><span class="pill ${r.state==="paid"?"good":r.state==="late"?"bad":"warn"}">${r.state==="paid"?t("paid"):r.state==="late"?t("late_"):t("dueOn",{d:`<span class="num">${r.day}</span>`})}</span></button>`).join("")}</div></div>`; }
  h += `<div class="sec-head"><b>${esc(tv("activeUnits"))}</b><button class="btn primary sm" data-act="newUnit">${icon("plus")}${esc(tv("newUnit").replace(/^\+\s*/,""))}</button></div>`;
  const act = activeUnits();
  h += act.length ? `<div class="folders">${act.slice(0,6).map(folder).join("")}</div>` : `<div class="panel empty"><b>${tv("noUnits")}</b><span>${tv("noUnitsSub")}</span></div>`;
  if(ROLE==="owner" && S.staff.length>=2) h += `<div class="panel grow"><div class="col"><b>${t("growTeamT")}</b><span class="sub">${t("growTeamS")}</span></div><button class="btn sm" data-act="team">${icon("users")}${t("addPerson")}</button></div>`;
  h += `<div class="panel grow"><div class="col"><b>${t("growShareT")}</b><span class="sub">${t("growShareS")}</span></div><button class="btn sm" data-act="shareApp">${icon("send")}${t("shareBtn")}</button></div>`;
  return h;
}
function viewUnits(){
  const act = activeUnits(), done = S.units.filter(u=>u.status==="closed").sort((a,b)=>(b.closedAt||"").localeCompare(a.closedAt||""));
  let h = pageHead(esc(cap(term("unit",true))), "", `<button class="btn primary" data-act="newUnit">${icon("plus")}${esc(tv("newUnit").replace(/^\+\s*/,""))}</button>`);
  if(!act.length && !done.length) return h + `<div class="panel empty">${icon("folder","big")}<b>${tv("noUnits")}</b><span>${tv("noUnitsSub")}</span></div>`;
  if(act.length) h += `<div class="folders">${act.map(folder).join("")}</div>`;
  if(done.length) h += `<details class="panel"><summary>${esc(tv("finishedUnits"))} (<span class="num">${done.length}</span>)</summary><div class="folders">${done.map(folder).join("")}</div></details>`;
  return h;
}
function folder(u){
  const x = unitTotals(u.id), n = unitStaff(u.id).length, r = recurState(u), b = num(u.budget);
  const pct = b ? Math.min(100, Math.round(x.cost/b*100)) : 0;
  return `<button class="folder ${u.status==="closed"?"closed":""}" data-act="openUnit" data-id="${esc(u.id)}">
    <div class="f-top"><span class="f-ic">${icon(KP(u).icon)}</span><div class="col"><h3>${esc(u.name)}</h3><span class="sub">${[u.client,u.location].filter(Boolean).map(esc).join(" · ")||"&nbsp;"}</span></div>
    ${r?`<span class="pill ${r.state==="paid"?"good":r.state==="late"?"bad":"warn"}">${r.state==="paid"?t("paid"):r.state==="late"?t("late_"):esc(r.label)}</span>`:""}</div>
    <div class="f-stats"><div><span class="label">${u.status==="closed"?t("cost"):t("costSoFar")}</span><b>${money(x.cost)}</b></div>
      <div><span class="label">${x.profit<0?t("loss"):t("profit")}</span><b class="${x.profit<0?"negv":x.inc?"pos":""}">${money(Math.abs(x.profit))}</b></div>
      <div><span class="label">${esc(cap(term("staff",true)))}</span><b class="num">${n}</b></div></div>
    ${b?`<div class="meter"><i class="${pct>=100?"over":pct>=80?"warn":""}" style="width:${pct}%"></i></div>`:""}</button>`;
}

/* ----- one unit ----- */
function viewUnit(){
  const u = unitById(S.uid);
  const meta = [unitKind(u)!==ST().type ? esc(KP(u).name[LI()]) : "", u.client ? `${esc(KP(u).client?KP(u).client[LI()]:"")}: ${esc(u.client)}` : "", u.location ? esc(u.location) : ""].filter(Boolean).join(" · ");
  let h = `<button class="back" data-act="go" data-id="units">${icon(LANG==="en"?"chevE":"chevS")}${esc(cap(term("unit",true)))}</button>
  ${pageHead(esc(u.name), meta, `<button class="btn ghost sm" data-act="editUnit">${icon("gear")}${t("edit")}</button>`)}`;
  const drv = !!KP(u).driver, hasStaff = unitStaff(u.id).length>0;
  const tabs = drv ? [["today",t("tabShift")],["money",t("tabMoney")],["summary",t("tabSummary")],...(hasStaff?[["team",t("tabStaffDay")],["account",t("tabAccount")]]:[])]
    : [["today",t("tabToday")],["account",t("tabAccount")],["money",t("tabMoney")],["summary",t("tabSummary")]];
  if(!tabs.some(x=>x[0]===S.tab)) S.tab = "today";
  h += `<div class="tabs ${tabs.length>4?"five":""}" role="tablist">${tabs.map(([k,l])=>`<button role="tab" data-act="tab" data-id="${k}" aria-selected="${S.tab===k}">${esc(l)}</button>`).join("")}</div>`;
  return h + (S.tab==="money" ? tabMoney(u) : S.tab==="summary" ? tabSummary(u) : S.tab==="account" ? tabAccount(unitStaff(u.id)) : S.tab==="team" ? tabToday(u) : drv ? tabShift(u) : tabToday(u));
}
function tabToday(u){
  const ss = unitStaff(u.id), d = S.date, isToday = d===today();
  const recs = ss.map(s=>[s, attOf(s.id,d)]);
  const present = recs.filter(([s,a])=>came(a) && a.unitId===u.id);
  const absentN = recs.filter(([s,a])=>a && a.status==="absent").length;
  const owe = sum(present,([s,a])=>dayPay(a).total), marked = recs.filter(([s,a])=>a).length;
  const prev = LANG==="en" ? "chevE" : "chevS", next = LANG==="en" ? "chevS" : "chevE";
  let h = `<div class="daybar"><button class="iconbtn" data-act="day" data-id="-1" aria-label="${t("prevDay")}">${icon(prev)}</button>
    <div class="d"><b>${isToday?t("today")+" · ":""}${fdate(d)}</b>${isToday?"":`<button class="linkbtn" data-act="day" data-id="0">${t("backToday")}</button>`}</div>
    <button class="iconbtn" data-act="day" data-id="1" aria-label="${t("nextDay")}">${icon(next)}</button></div>`;
  if(isOff(d)) h += `<div class="alert warn">${icon("calendar")}<span>${t("weekendDay")}</span></div>`;
  h += `<div class="owe">${MARK}<span class="label">${isToday?tv("oweToday"):tv("oweDay")}</span><b>${money(owe)}</b>
    <span class="sub">${t("cameOf",{a:`<span class="num">${present.length}</span>`,b:`<span class="num">${ss.length}</span>`})}${absentN?" · "+t("absentDed",{n:`<span class="num">${absentN}</span>`}):""}</span></div>`;
  if(!ss.length){
    h += `<div class="panel empty">${icon("users","big")}<b>${tv("noStaff")}</b><span>${tv("noStaffSub")}</span><button class="btn primary" data-act="addStaff">${tv("addStaff")}</button></div>`;
  } else {
    h += `<div class="sec-head"><b>${esc(cap(term("staff",true)))} <span class="sub num">${present.length}/${ss.length}</span></b>${marked<ss.length && !isOff(d)?`<button class="btn primary sm" data-act="allCame">${icon("check")}${t("allCame")}</button>`:""}</div>`;
    h += `<div class="cards">${recs.map(([s,a])=>staffCard(s,a)).join("")}</div>`;
    h += `<button class="btn dashed" data-act="addStaff">${icon("plus")}${tv("addStaff").replace(/^\+\s*/,"")}</button>`;
  }
  const exT = S.expenses.filter(x=>x.unitId===u.id && x.date===d), inT = S.income.filter(x=>x.unitId===u.id && x.date===d);
  h += `<div class="panel"><div class="whead"><b>${isToday?t("todayMoney"):t("dayMoney")}</b>${exT.length||inT.length?`<span class="sub">${t("spent")} ${money(sum(exT,x=>num(x.amount)))}${inT.length?` · ${t("received")} <span class="pos">${money(sum(inT,x=>num(x.amount)))}</span>`:""}</span>`:""}</div>
    ${exT.length||inT.length?`<div class="list">${[...exT.map(x=>["exp",x]),...inT.map(x=>["inc",x])].map(([k,x])=>txRow(k,x,false)).join("")}</div>`:`<span class="hint">${t("noMoneyToday")}</span>`}
    ${u.status!=="closed"?`<div class="two"><button class="btn" data-act="newExp">${icon("minus")}${t("expense")}</button><button class="btn" data-act="newInc">${icon("plus")}${t("incomeOne")}</button></div>`:""}</div>`;
  return h;
}
function staffCard(s,a){
  const st = a ? (came(a) ? "present" : "absent") : "";
  const tp = S.payments.filter(x=>x.staffId===s.id && x.date===S.date);
  const dr = dayRate(s, S.date);
  let body = "";
  if(st==="present"){
    const pay = dayPay(a), x = timeCalc(a.in||ST().shiftIn, a.out||ST().shiftOut);
    body = `<div class="wline"><span class="sub">${icon("clock")}${t("fromTo",{a:t12(a.in||ST().shiftIn),b:t12(a.out||ST().shiftOut)})}</span><b class="pos">${money(pay.total)}</b></div>
      ${x.late||x.ot||x.early?`<div class="chips-row">${x.late?`<span class="pill warn">${t("late",{x:hrsTxt(x.late)})}</span>`:""}${x.early?`<span class="pill warn">${t("early",{x:hrsTxt(x.early)})}</span>`:""}${x.ot?`<span class="pill good">${t("ot",{x:hrsTxt(x.ot)})} +${fmt(pay.ot)}</span>`:""}</div>`:""}`;
  } else if(st==="absent") body = `<div class="wline"><span class="negv strong">${t("absentNote",{x:money(dr)})}</span></div>`;
  return `<div class="wcard ${st}">
    <div class="whead"><div class="who"><span class="avatar">${esc(initials(s.name))}</span><div class="col"><b>${esc(s.name)}</b><span class="sub">${s.role?esc(s.role)+" · ":""}${t("dailyIs",{x:money(dr)})}</span></div></div>
      <button class="iconbtn sm" data-act="editStaff" data-id="${esc(s.id)}" aria-label="${t("edit")}">${icon("gear")}</button></div>
    <div class="yesno"><button class="y ${st==="present"?"on":""}" data-act="mark" data-id="${esc(s.id)}" data-s="present" aria-pressed="${st==="present"}">${icon("check")}${t("came")}</button><button class="n ${st==="absent"?"on":""}" data-act="mark" data-id="${esc(s.id)}" data-s="absent" aria-pressed="${st==="absent"}">${icon("x")}${t("absent")}</button></div>
    ${body}
    <div class="wfoot"><button class="btn sm" data-act="advance" data-id="${esc(s.id)}">${icon("plus")}${t("addAdvance")}</button>${st==="present"?`<button class="btn sm ghost" data-act="times" data-id="${esc(s.id)}">${icon("clock")}${t("changeTimes")}</button>`:""}
      ${tp.map(x=>`<button class="pill ${x.kind==="salary"?"good":"warn"} btnlike" data-act="editPay" data-id="${esc(x.id)}">${x.kind==="salary"?t("tookSal",{x:money(num(x.amount))}):t("tookAdv",{x:money(num(x.amount))})}</button>`).join("")}</div>
  </div>`;
}
function periodBar(){
  const prev = LANG==="en" ? "chevE" : "chevS", next = LANG==="en" ? "chevS" : "chevE", a = S.pstart, b = periodEnd();
  return `<div class="seg two-seg" role="group"><button data-act="period" data-id="week" aria-pressed="${S.period==="week"}">${t("week")}</button><button data-act="period" data-id="month" aria-pressed="${S.period==="month"}">${t("month")}</button></div>
  <div class="daybar"><button class="iconbtn" data-act="pnav" data-id="-1">${icon(prev)}</button><div class="d"><b>${S.period==="month"?monthName(a):t("periodFromTo",{a:fdate(a),b:fdate(lastWorkDay(a,b))})}</b></div><button class="iconbtn" data-act="pnav" data-id="1">${icon(next)}</button></div>`;
}
function accountCard(s,k){
  const lines = [[t("workedDays",{n:`<span class="num">${k.days}</span>`,days:k.days===1?t("dayW"):t("daysW"),r:fmt(k.days?k.base/k.days:dayRate(s,S.pstart))}), k.base, ""]];
  if(k.ot) lines.push([t("otLine",{x:hrsTxt(k.otH)}), k.ot, "+"]);
  if(k.lvPay) lines.push([`${t("hrLeavePay")} (<span class="num">${k.lvN}</span>)`, k.lvPay, "+"]);
  if(k.ssE) lines.push([t("hrSSEmp"), k.ssE, "-"]);
  if(k.tax) lines.push([t("hrIncTax"), k.tax, "-"]);
  k.pp.forEach(x=>lines.push([x.kind==="salary"?t("paidLine",{d:fdate(x.date)}):t("advLine",{d:fdate(x.date)}), num(x.amount), "-", x.id]));
  const r = k.remaining, u = unitById(s.unitId);
  return `<div class="panel"><div class="whead"><div class="who"><span class="avatar">${esc(initials(s.name))}</span><div class="col"><b>${esc(s.name)}</b><span class="sub">${S.view==="team"&&u?esc(u.name)+" · ":""}${k.absentN?t("absentN",{n:`<span class="num">${k.absentN}</span>`})+" · ":""}${k.lateH?t("late",{x:hrsTxt(k.lateH)}):""}</span></div></div></div>
    <div class="kv">${lines.map(([l,v,sg,id])=>`<div ${id?`data-act="editPay" data-id="${esc(id)}" class="clickable"`:""}><span>${l}</span><b class="${sg==="-"?"negv":sg==="+"?"pos":""}">${sg==="-"?"− ":sg==="+"?"+ ":""}${money(v)}</b></div>`).join("")}</div>
    <div class="total"><span class="label">${r<-0.005?t("overpaid"):t("leftFor")}</span><b class="${r>0.005?"due":r<-0.005?"negv":"pos"}">${money(Math.abs(r))}</b></div>
    <div class="two">${r>0.005?`<button class="btn primary" data-act="payRest" data-id="${esc(s.id)}">${t("payRest",{x:fmt(r)})}</button>`:k.earned>0?`<span class="pill good self-start">${icon("check")}${t("settled")}</span>`:"<span></span>"}<button class="btn" data-act="shareWa" data-id="${esc(s.id)}">${icon("send")}${t("waStatement")}</button></div>
    <div class="two"><button class="btn ghost sm" data-act="payslip" data-id="${esc(s.id)}">${icon("file")}${t("hrPayslip")}</button><button class="btn ghost sm" data-act="leave" data-id="${esc(s.id)}">${icon("calendar")}${t("hrLeave")}</button></div></div>`;
}
function tabAccount(ss){
  let h = periodBar();
  if(!ss.length) return h + `<div class="panel empty"><span>${tv("noStaffShort")}</span></div>`;
  const all = ss.map(s=>[s, account(s,S.pstart,periodEnd())]);
  h += `<div class="panel"><div class="kv"><div><span>${t("earnedAll")}</span><b>${money(sum(all,x=>x[1].earned))}</b></div><div><span>${t("tookAll")}</span><b>${money(sum(all,x=>x[1].adv+x[1].paid))}</b></div></div>
    <div class="total"><span class="label">${t("leftAll")}</span><b class="due">${money(sum(all,x=>Math.max(0,x[1].remaining)))}</b></div></div>`;
  return h + all.map(([s,k])=>accountCard(s,k)).join("") + `<button class="btn ghost" data-act="exportPayroll">${icon("wallet")}${t("exportPayroll")}</button>`;
}
function txRow(k,x,showUnit,showDate=showUnit){
  if(k==="inc" && x.trip && !showUnit) return tripRow(x);
  const u = showUnit && unitById(x.unitId), act = k==="exp"?"editExp":k==="inc"?"editInc":"editPay";
  const title = k==="pay" ? `${esc((staffById(x.staffId)||{}).name||"")} · ${x.kind==="salary"?t("fromSalary"):t("advance")}` : esc(catLabel(x.category)) + (x.trip ? ` · ${t("drvTrip")}` : "");
  const sub = [k!=="pay"&&(x.item||x.note)?esc(x.item||x.note):"", x.supplier?esc(x.supplier):"", u?esc(u.name):"", showDate?fdate(x.date):"", x.time?t12(x.time):"", x.payBy&&x.payBy!=="cash"?esc(t(x.payBy)):"", Array.isArray(x.files)&&x.files.length?`${icon("clip")}<span class="num">${x.files.length}</span>`:""].filter(Boolean).join(" · ");
  return `<button class="row" data-act="${act}" data-id="${esc(x.id)}"><span class="tx-ic ${k}">${icon(k==="inc"?"plus":k==="pay"?"users":"minus")}</span><div class="m"><b>${title}</b>${sub?`<span class="sub">${sub}</span>`:""}</div><b class="${k==="inc"?"pos":""}">${k==="inc"?"+":"−"} ${money(num(x.amount))}</b></button>`;
}
function tabMoney(u){
  const ex = S.expenses.filter(x=>x.unitId===u.id).sort(byDateDesc), inc = S.income.filter(x=>x.unitId===u.id).sort(byDateDesc);
  return `<div class="two"><button class="btn" data-act="newExp">${icon("minus")}${t("expense")}</button><button class="btn" data-act="newInc">${icon("plus")}${t("incomeOne")}</button></div>
  <div class="panel"><div class="total flat"><span class="label">${t("allExpenses")}</span><b>${money(sum(ex,x=>num(x.amount)))}</b></div>
    ${ex.length?`<div class="list">${ex.map(x=>txRow("exp",x,false,true)).join("")}</div>`:`<span class="hint">${t("noExpenses")}</span>`}</div>
  <div class="panel"><div class="total flat"><span class="label">${t("allIncome")}</span><b class="pos">${money(sum(inc,x=>num(x.amount)))}</b></div>
    ${inc.length?`<div class="list">${inc.map(x=>txRow("inc",x,false,true)).join("")}</div>`:`<span class="hint">${t("noIncome")}</span>`}</div>`;
}
function tabSummary(u){
  const x = unitTotals(u.id), budget = num(u.budget), closed = u.status==="closed", B = KP(u).budget, Bl = B ? B[LI()] : t("budgetLeft");
  const cats = {}; if(x.comm) cats[t("drvComm")] = x.comm; S.expenses.filter(e=>e.unitId===u.id).forEach(e=>{ const k = catLabel(e.category); cats[k]=(cats[k]||0)+num(e.amount); });
  const ck = Object.keys(cats).sort((a,b)=>cats[b]-cats[a]), mx = Math.max(1,...Object.values(cats));
  const pct = budget ? Math.round(x.cost/budget*100) : 0, r = recurState(u);
  let h = (KP(u).driver ? driverMonth(u) : "") + `<div class="panel"><div class="kv"><div><span>${t("expMat")}</span><b>${money(x.exp-x.comm)}</b></div>${x.comm?`<div><span>${t("drvComm")}</span><b>${money(x.comm)}</b></div>`:""}<div><span>${tv("labor")}</span><b>${money(x.lab)}</b></div></div>
    <div class="total"><span class="label">${closed?t("totalCost"):t("totalCostSoFar")}</span><b>${money(x.cost)}</b></div>
    <div class="kv"><div><span>${t("incomeAll")}</span><b class="pos">${money(x.inc)}</b></div></div>
    <div class="total"><span class="label">${x.profit<0?t("loss"):(closed?t("profit"):t("netSoFar"))}</span><b class="${x.profit<0?"negv":"pos"}">${money(Math.abs(x.profit))}</b></div></div>`;
  if(B) h += `<div class="panel"><span class="label">${esc(B[LI()])}</span>${budget?`<div class="kv"><div><span>${esc(B[LI()])}</span><b>${money(budget)}</b></div>
      <div><span>${t("budgetLeft",{b:esc(Bl)})}</span><b class="${budget-x.cost<0?"negv":""}">${money(budget-x.cost)}</b></div>
      ${KP(u).contract?`<div><span>${t("clientOwes",{c:esc(u.client||(KP(u).client?KP(u).client[LI()]:""))})}</span><b class="due">${money(Math.max(0,budget-x.inc))}</b></div>`:""}</div>
      <div class="meter"><i style="width:${Math.min(100,pct)}%" class="${pct>=100?"over":pct>=80?"warn":""}"></i></div>${pct>=80?`<div class="alert warn">${icon("alert")}<span>${t("budgetWarn",{p:`<span class="num">${pct}</span>`,b:esc(Bl)})}</span></div>`:""}`
      :`<span class="hint">${t("budgetHint",{b:esc(Bl)})}</span>`}</div>`;
  if(r) h += `<div class="panel"><span class="label">${esc(r.label)} · ${monthName(today())}</span><div class="kv"><div><span>${t("recurDueDay",{d:`<span class="num">${r.day}</span>`})}</span><b>${money(r.amount)}</b></div><div><span>${t("received")}</span><b class="pos">${money(r.got)}</b></div></div>
    <span class="pill ${r.state==="paid"?"good":r.state==="late"?"bad":"warn"} self-start">${r.state==="paid"?t("paid"):r.state==="late"?t("late_"):t("dueOn",{d:`<span class="num">${r.day}</span>`})}</span></div>`;
  if(ck.length) h += `<div class="panel"><span class="label">${t("byCat")}</span>${ck.map(k=>`<div class="cat"><span>${esc(k)}</span><b>${money(cats[k])}</b><div class="bar"><span style="width:${cats[k]/mx*100}%"></span></div></div>`).join("")}</div>`;
  if(u.client || S.income.some(i=>i.unitId===u.id)) h += `<button class="btn" data-act="shareClient" data-id="${esc(u.id)}">${icon("send")}${t("cstSend",{x:esc(u.client||(KP(u).client?KP(u).client[LI()]:t("client")))})}</button>`;
  h += `<div class="two"><button class="btn" data-act="printReport">${icon("book")}${t("printReport")}</button>${closed ? `<button class="btn" data-act="reopen">${t("reopen")}</button>` : `<button class="btn danger" data-act="closeUnit">${t("closeUnit")}</button>`}</div>`;
  h += `<div class="print-only print-foot">${esc(COMPANY&&COMPANY.name||"")} · ${esc(u.name)} · ${fdate(today())} · ${t("madeWith")}</div>`;
  return h;
}

/* ----- team ----- */
function viewTeam(){
  const ss = S.staff.filter(s=>s.active!==false).sort((a,b)=>String(a.name).localeCompare(String(b.name)));
  let h = pageHead(t("navTeam"), tv("teamSub"));
  if(!ss.length) return h + `<div class="panel empty">${icon("users","big")}<span>${tv("noTeam")}</span></div>`;
  h += periodBar();
  const all = ss.map(s=>[s, account(s,S.pstart,periodEnd())]);
  h += `<div class="two"><button class="btn" data-act="leave">${icon("calendar")}${t("hrLeaveNew")}</button>${ss.some(x=>x.ss)?`<button class="btn" data-act="ssSheet">${icon("file")}${t("hrSSSheet")}</button>`:"<span></span>"}</div>`;
  h += `<div class="kpis three"><div class="kpi"><span class="label">${t("earnedAll")}</span><b>${money(sum(all,x=>x[1].earned))}</b></div><div class="kpi"><span class="label">${t("tookAll")}</span><b>${money(sum(all,x=>x[1].adv+x[1].paid))}</b></div><div class="kpi hero"><span class="label">${t("leftAll")}</span><b>${money(sum(all,x=>Math.max(0,x[1].remaining)))}</b></div></div>`;
  return h + all.map(([s,k])=>accountCard(s,k)).join("");
}

/* ----- money ----- */
function viewMoney(){
  if(!S.mmonth) S.mmonth = monthStartOf(today());
  const q = (S.mq||"").trim().toLowerCase();
  const a = S.mmonth, b = monthEnd(a), f = S.mfilter, prev = LANG==="en" ? "chevE" : "chevS", next = LANG==="en" ? "chevS" : "chevE";
  const m = companyTotals(a,b);
  const ex = S.expenses.filter(x=>inRange(x.date,a,b)).map(x=>["exp",x]), inc = S.income.filter(x=>inRange(x.date,a,b)).map(x=>["inc",x]), pay = S.payments.filter(x=>inRange(x.date,a,b)).map(x=>["pay",x]);
  const matches = ([k,x]) => !q || [catLabel(x.category||""), x.item, x.note, x.supplier, x.invNo, (staffById(x.staffId)||{}).name, (unitById(x.unitId)||{}).name, String(x.amount)].some(v=>String(v||"").toLowerCase().includes(q));
  const list = (f==="exp"?ex:f==="inc"?inc:f==="pay"?pay:[...ex,...inc,...pay]).filter(matches).sort((x,y)=>byDateDesc(x[1],y[1]));
  let h = pageHead(t("navMoney"), "", `<div class="hbtns"><button class="btn" data-act="newExp">${icon("minus")}${t("expense")}</button><button class="btn primary" data-act="newInc">${icon("plus")}${t("incomeOne")}</button></div>`);
  h += `<div class="daybar"><button class="iconbtn" data-act="mnav" data-id="-1">${icon(prev)}</button><div class="d"><b>${monthName(a)}</b></div><button class="iconbtn" data-act="mnav" data-id="1">${icon(next)}</button></div>`;
  h += `<div class="kpis"><div class="kpi"><span class="label">${t("income")}</span><b class="pos">${money(m.inc)}</b></div><div class="kpi"><span class="label">${t("expenses")}</span><b>${money(m.exp)}</b></div><div class="kpi"><span class="label">${t("salaries")}</span><b>${money(m.lab)}</b></div><div class="kpi hero ${m.profit<0?"neg":""}"><span class="label">${m.profit<0?t("loss"):t("profit")}</span><b>${money(Math.abs(m.profit))}</b></div></div>`;
  h += `<div class="seg four" role="group">${[["all",t("fAll")],["exp",t("fExp")],["inc",t("fInc")],["pay",t("fPay")]].map(([k,l])=>`<button data-act="mfilter" data-id="${k}" aria-pressed="${f===k}">${l}</button>`).join("")}</div>`;
  h += `<div class="panel"><div class="searchrow"><input id="mq" type="search" placeholder="${esc(t("searchPh"))}" value="${esc(S.mq||"")}" autocomplete="off"><button class="btn sm" data-act="exportMonth">${icon("wallet")}${t("export")}</button></div>
    ${list.length?`<div class="list">${list.map(([k,x])=>txRow(k,x,true)).join("")}</div>`:`<span class="hint">${t("noTx")}</span>`}</div>`;
  return h;
}
/* ===== taxi & delivery: a driver's shift, trip by trip =====
   A "car" folder. Each trip is an income record {trip:true, category:<platform>, payBy:cash|card, tip, km, time}.
   A shift {startTime, endTime, startKm, endKm} per car per day gives km and hours, so the driver sees
   what he really keeps: per trip, per hour, per km — after fuel and the apps' commission.
   Cash trips: the driver holds the app's commission (he owes it). Card/app trips: the app owes him. */
const shiftOf = (uid, d) => S.shifts.find(x=>x.unitId===uid && x.date===d);
const nowHM = () => { const d = new Date(); return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0"); };
function tabShift(u){
  const d = S.date, isToday = d===today(), x = driverDay(u.id, d), sh = shiftOf(u.id, d);
  const prev = LANG==="en" ? "chevE" : "chevS", next = LANG==="en" ? "chevS" : "chevE";
  let h = `<div class="daybar"><button class="iconbtn" data-act="day" data-id="-1" aria-label="${t("prevDay")}">${icon(prev)}</button>
    <div class="d"><b>${isToday?t("today")+" · ":""}${fdate(d)}</b>${isToday?"":`<button class="linkbtn" data-act="day" data-id="0">${t("backToday")}</button>`}</div>
    <button class="iconbtn" data-act="day" data-id="1" aria-label="${t("nextDay")}">${icon(next)}</button></div>`;
  // the big number: what you keep today
  h += `<div class="owe drv">${MARK}<span class="label">${isToday?t("drvKeepToday"):t("drvKeepDay")}</span><b class="${x.net<0?"negv":""}">${money(x.net)}</b>
    <span class="sub">${t("drvTripsN",{n:`<span class="num">${x.n}</span>`})}${x.hours?` · ${hrsTxt(x.hours)}`:""}${x.km?` · <span class="num">${fmt(x.km)}</span> ${t("km")}`:""}</span></div>`;
  // shift
  const kmRun = sh && num(sh.endKm) && num(sh.startKm) ? num(sh.endKm)-num(sh.startKm) : 0;
  const shiftLine = !sh || !sh.startTime ? t("drvNoShift") : [t("drvStarted",{x:t12(sh.startTime)}) + (sh.endTime ? " · "+t("drvEnded",{x:t12(sh.endTime)}) : ""),
    sh.startKm ? `${t("odo")}: <span class="num" dir="ltr">${fmt(num(sh.startKm))}${sh.endKm?" → "+fmt(num(sh.endKm)):""}</span>${kmRun?` (<span class="num">${fmt(kmRun)}</span> ${t("km")})`:""}` : ""].filter(Boolean).join("<br>");
  h += `<div class="panel"><div class="whead"><b>${icon("clock")}${t("drvShift")}</b><span class="sub">${shiftLine}</span></div>
    <div class="two">${!sh||!sh.startTime ? `<button class="btn primary" data-act="shiftStart">${icon("bolt")}${t("drvStart")}</button>` : !sh.endTime ? `<button class="btn" data-act="shiftEnd">${icon("check")}${t("drvEnd")}</button>` : `<span class="pill good self-start">${icon("check")}${t("drvDone")}</span>`}
    <button class="btn ghost" data-act="shiftEdit">${icon("gear")}${t("drvEditShift")}</button></div></div>`;
  // add a trip: one big button + platform shortcuts
  const pls = KP(u).platforms || [];
  h += `<div class="panel"><div class="whead"><b>${t("drvAddTrip")}</b></div><button class="btn primary big" data-act="newTrip">${icon("route")}${t("newTrip")}</button>
    <div class="chips-row">${pls.slice(0,6).map(p=>`<button class="chip-btn" data-act="tripOn" data-id="${esc(p[0])}">${esc(cat(p))}</button>`).join("")}</div></div>`;
  // numbers
  if(x.n || x.spend){
    h += `<div class="panel"><span class="label">${t("drvBreak")}</span><div class="kv">
      <div><span>${t("drvFares")}</span><b>${money(x.gross)}</b></div>
      ${x.tips?`<div><span>${t("drvTips")}</span><b class="pos">+ ${money(x.tips)}</b></div>`:""}
      ${x.comm?`<div><span>${t("drvComm")}</span><b class="negv">− ${money(x.comm)}</b></div>`:""}
      ${x.otherInc?`<div><span>${t("drvOtherInc")}</span><b class="pos">+ ${money(x.otherInc)}</b></div>`:""}
      <div><span>${t("drvSpend")}${x.fuel?` (${t("drvFuel")} ${fmt(x.fuel)})`:""}</span><b class="negv">− ${money(x.spend)}</b></div></div>
      <div class="total"><span class="label">${t("drvNet")}</span><b class="${x.net<0?"negv":"pos"}">${money(x.net)}</b></div>
      <div class="kpis three mini"><div class="kpi"><span class="label">${t("drvPerTrip")}</span><b>${money(x.perTrip)}</b></div><div class="kpi"><span class="label">${t("drvPerHour")}</span><b>${x.hours?money(x.perHour):"—"}</b></div><div class="kpi"><span class="label">${t("drvPerKm")}</span><b>${x.km?money(x.perKm):"—"}</b></div></div></div>`;
    if(x.comm) h += `<div class="panel"><span class="label">${t("drvCashApps")}</span><div class="kv">
      <div><span>${t("drvCashIn")}</span><b>${money(x.cash)}</b></div><div><span>${t("drvOwedApps")}</span><b class="negv">${money(x.owedToApps)}</b></div>
      <div><span>${t("drvAppsOwe")}</span><b class="pos">${money(Math.max(0,x.appsOweYou))}</b></div></div><span class="hint">${t("drvCashHint")}</span></div>`;
    const pk = Object.keys(x.byPl);
    if(pk.length>1) h += `<div class="panel"><span class="label">${t("drvByApp")}</span>${pk.sort((a,b)=>x.byPl[b].amt-x.byPl[a].amt).map(k=>`<div class="cat"><span>${esc(catLabel(k))} · <span class="num">${x.byPl[k].n}</span></span><b>${money(x.byPl[k].amt)}</b><div class="bar"><span style="width:${x.byPl[k].amt/Math.max(1,...pk.map(q=>x.byPl[q].amt))*100}%"></span></div></div>`).join("")}</div>`;
  }
  // today's list: trips + expenses
  const ex = S.expenses.filter(e=>e.unitId===u.id && e.date===d), other = S.income.filter(i=>i.unitId===u.id && i.date===d && !i.trip);
  const rows = [...x.trips.map(r=>["trip",r]), ...other.map(r=>["inc",r]), ...ex.map(r=>["exp",r])].sort((a,b)=>String(b[1].time||"").localeCompare(String(a[1].time||"")) || (b[1].createdAt||0)-(a[1].createdAt||0));
  h += `<div class="panel"><div class="whead"><b>${t("drvLog")}</b></div>${rows.length?`<div class="list">${rows.map(([k,r])=>k==="trip"?tripRow(r):txRow(k,r,false)).join("")}</div>`:`<span class="hint">${t("drvNoTrips")}</span>`}
    ${u.status!=="closed"?`<div class="two"><button class="btn" data-act="drvFuel">${icon("minus")}${t("drvAddFuel")}</button><button class="btn" data-act="newExp">${icon("minus")}${t("expense")}</button></div>`:""}</div>`;
  return h;
}
function tripRow(x){
  const c = commOf(x);
  return `<button class="row" data-act="editTrip" data-id="${esc(x.id)}"><span class="tx-ic inc">${icon("route")}</span><div class="m"><b>${esc(catLabel(x.category))}${x.time?` · ${t12(x.time)}`:""}</b>
    <span class="sub">${[x.payBy==="cash"?t("cash"):t("drvApp"), num(x.tip)?t("drvTipX",{x:fmt(num(x.tip))}):"", num(x.km)?`<span class="num">${fmt(num(x.km))}</span> ${t("km")}`:"", c?t("drvCommX",{x:fmt(c)}):"", x.note?esc(x.note):"", Array.isArray(x.files)&&x.files.length?icon("clip"):""].filter(Boolean).join(" · ")}</span></div>
    <b class="pos">+ ${money(num(x.amount))}</b></button>`;
}
function tripForm(x, preset={}){
  const u = unitById(x?.unitId || preset.unitId || (S.view==="unit"?S.uid:"")) || activeUnits().find(v=>KP(v).driver); if(!u){ toast(t("drvNoCar")); return; }
  const pls = (KP(u).platforms||[]).map(p=>[p[0], esc(cat(p))]);
  const last = lsGet("lastPlatform_"+u.id, pls[0] && pls[0][0]);
  FILES.begin(x?.files);
  openSheet({title: x ? t("drvEditTrip") : t("newTrip"), saveLabel: x ? t("save") : t("record"),
    fields:[{name:"amount",label:t("drvFare"),type:"money",big:true,value:x ? num(x.amount)-num(x.tip) : ""},
      {name:"category",label:t("drvApp"),type:"chips",options:pls,value:x?.category || preset.platform || last},
      {name:"payBy",label:t("drvPaidHow"),type:"chips",options:[["cash",t("cash")],["card",t("drvCardApp")]],value:x?.payBy || lsGet("lastPay_"+u.id,"cash")}],
    more:[{name:"tip",label:t("drvTip"),type:"money",value:x?.tip||""},{name:"km",label:t("drvTripKm"),type:"money",value:x?.km||""},
      {name:"time",label:t("time"),type:"time",value:x?.time || nowHM()},{name:"date",label:t("date"),type:"date",value:x?.date || (S.view==="unit"?S.date:today())},
      {name:"note",label:t("drvWhere"),value:x?.note,max:120}],
    html: FILES.field(),
    del: x ? {label:t("del"), run:async()=>{ const ok = await remove("income",x.id); if(ok) FILES.purge(x.files); return ok; }} : null,
    submit: async v=>{
      const fare = num(v.amount), tip = Math.max(0,num(v.tip)); if(fare<=0){ toast(t("eAmount")); return false; }
      const files = await FILES.commit(); if(files===null) return false;
      lsSet("lastPlatform_"+u.id, v.category); lsSet("lastPay_"+u.id, v.payBy);
      const ok = await save("income", x?.id, {...(x?strip(x):{createdAt:Date.now()}), trip:true, unitId:u.id, category:pls.some(p=>p[0]===v.category)?v.category:(pls[0]||["أخرى"])[0],
        amount:fare+tip, tip, km:Math.max(0,num(v.km)), payBy:v.payBy==="card"?"card":"cash", time:mins(v.time)!=null?v.time:nowHM(), date:validDate(v.date)?v.date:today(), note:(v.note||"").slice(0,120), files});
      if(ok){ FILES.done(); if(!x) toast(t("drvSaved",{x:moneyTxt(fare+tip)})); }
      return ok;
    }});
}
function shiftForm(u, mode){
  const d = S.date, sh = shiftOf(u.id, d) || {};
  const lastKm = S.shifts.filter(x=>x.unitId===u.id && num(x.endKm)>0 && x.date<=d).sort((a,b)=>b.date.localeCompare(a.date))[0];
  const fields = mode==="start" ? [{name:"startKm",label:t("odoStart"),type:"money",big:true,value:sh.startKm || (lastKm?lastKm.endKm:""),hint:t("odoHint")},{name:"startTime",label:t("drvStartAt"),type:"time",value:sh.startTime||nowHM()}]
    : mode==="end" ? [{name:"endKm",label:t("odoEnd"),type:"money",big:true,value:sh.endKm||"",hint:sh.startKm?t("odoFrom",{x:fmt(num(sh.startKm))}):""},{name:"endTime",label:t("drvEndAt"),type:"time",value:sh.endTime||nowHM()}]
    : [{name:"startTime",label:t("drvStartAt"),type:"time",value:sh.startTime||""},{name:"endTime",label:t("drvEndAt"),type:"time",value:sh.endTime||""},{name:"startKm",label:t("odoStart"),type:"money",value:sh.startKm||""},{name:"endKm",label:t("odoEnd"),type:"money",value:sh.endKm||""}];
  openSheet({title: mode==="start"?t("drvStart"):mode==="end"?t("drvEnd"):t("drvEditShift"), fields,
    del: sh.unitId && mode==="edit" ? {label:t("del"), run:()=>remove("shifts", d+"_"+u.id)} : null,
    submit: async v=>{
      const data = {...sh, unitId:u.id, date:d};
      ["startTime","endTime"].forEach(k=>{ if(k in v) data[k] = mins(v[k])!=null ? v[k] : ""; });
      ["startKm","endKm"].forEach(k=>{ if(k in v) data[k] = v[k]==="" ? "" : Math.max(0,num(v[k])); });
      if(num(data.endKm) && num(data.startKm) && num(data.endKm)<num(data.startKm)){ toast(t("odoBad")); return false; }
      delete data.id; return save("shifts", d+"_"+u.id, data);
    }});
}
/* month view for a car: per platform, per km, per hour */
function driverMonth(u){
  const a = monthStartOf(S.date||today()), b = monthEnd(a), x = driverDay(u.id, a, b);
  if(!x.n && !x.spend) return "";
  return `<div class="panel"><span class="label">${t("drvMonth")} · ${monthName(a)}</span><div class="kv">
    <div><span>${t("drvTripsN",{n:`<span class="num">${x.n}</span>`})}</span><b>${money(x.gross+x.tips)}</b></div>
    ${x.comm?`<div><span>${t("drvComm")}</span><b class="negv">− ${money(x.comm)}</b></div>`:""}
    <div><span>${t("drvSpend")}</span><b class="negv">− ${money(x.spend)}</b></div>
    ${x.km?`<div><span>${t("km")}</span><b class="num">${fmt(x.km)}</b></div>`:""}${x.hours?`<div><span>${t("drvHours")}</span><b>${hrsTxt(x.hours)}</b></div>`:""}</div>
    <div class="total"><span class="label">${t("drvNet")}</span><b class="${x.net<0?"negv":"pos"}">${money(x.net)}</b></div>
    <div class="kpis three mini"><div class="kpi"><span class="label">${t("drvPerTrip")}</span><b>${money(x.perTrip)}</b></div><div class="kpi"><span class="label">${t("drvPerHour")}</span><b>${x.hours?money(x.perHour):"—"}</b></div><div class="kpi"><span class="label">${t("drvPerKm")}</span><b>${x.km?money(x.perKm):"—"}</b></div></div></div>`;
}
/* ===== sheet ===== */
let onSubmit = null, onDelete = null;
function field(f){
  const id = "f_"+f.name, v = f.value ?? "";
  if(f.type==="chips"||f.type==="multichips"){
    const multi = f.type==="multichips", vs = multi ? (Array.isArray(v)?v.map(String):[]) : [String(v)];
    return `<div class="field" role="${multi?"group":"radiogroup"}" aria-label="${esc(f.label)}"><span class="flabel">${esc(f.label)}</span><div class="chips ${f.cls||""}">${f.options.map(([val,lab])=>`<label><input type="${multi?"checkbox":"radio"}" name="${f.name}" value="${esc(val)}" ${vs.includes(String(val))?"checked":""}><span>${lab}</span></label>`).join("")}</div>${f.hint?`<span class="hint">${f.hint}</span>`:""}</div>`;
  }
  let input;
  if(f.type==="select") input = `<select id="${id}" name="${f.name}">${f.options.map(([val,lab])=>`<option value="${esc(val)}" ${String(val)===String(v)?"selected":""}>${esc(lab)}</option>`).join("")}</select>`;
  else if(f.type==="money") input = `<input id="${id}" name="${f.name}" inputmode="decimal" autocomplete="off" value="${esc(v)}" placeholder="0">`;
  else input = `<input id="${id}" name="${f.name}" type="${f.type||"text"}" value="${esc(v)}" ${f.ph?`placeholder="${esc(f.ph)}"`:""} ${f.max?`maxlength="${f.max}"`:""} ${f.min!=null?`min="${f.min}"`:""} ${f.maxv!=null?`max="${f.maxv}"`:""}>`;
  return `<div class="field ${f.big?"bigamt":""}"><label for="${id}">${esc(f.label)}</label>${input}${f.hint!=null?`<span class="hint" id="${id}_hint">${f.hint}</span>`:""}</div>`;
}
function openSheet({title, fields=[], more=[], html="", top="", submit, del, saveLabel, noSave}){
  document.getElementById("sheetTitle").textContent = title;
  document.getElementById("sheetBody").innerHTML = top + fields.map(field).join("") + html + (more.length?`<details><summary>${t("more")}</summary><div class="morebox">${more.map(field).join("")}</div></details>`:"");
  const sv = document.getElementById("sheetSave"); sv.textContent = saveLabel || t("save"); sv.hidden = !!noSave;
  document.getElementById("sheetExtra").innerHTML = del ? `<button type="button" class="btn danger" data-act="sheetDel">${esc(del.label||t("del"))}</button>` : "";
  onSubmit = submit; onDelete = del || null;
  document.getElementById("sheet").hidden = false;
  if(document.getElementById("attList")) FILES.loadThumbs();
  setTimeout(()=>{ const b = document.querySelector("#sheetBody .bigamt input"); if(b && !b.value) b.focus(); }, 80);
}
function closeSheet(){ document.getElementById("sheet").hidden = true; onSubmit = onDelete = null; }
function vals(){ const o = {}; document.querySelectorAll("#sheetBody [name]").forEach(el=>{
  if(el.type==="checkbox"){ o[el.name] = o[el.name] || []; if(el.checked) o[el.name].push(el.value); return; }
  if(el.type==="radio" && !el.checked) return; o[el.name] = el.value.trim(); }); return o; }
document.getElementById("sheetForm").addEventListener("submit", async e=>{
  e.preventDefault(); if(!onSubmit) return;
  const b = document.getElementById("sheetSave"); b.disabled = true;
  try{ const ok = await onSubmit(vals()); if(ok!==false) closeSheet(); } finally { b.disabled = false; }
});
const unitOptions = (cur) => S.units.filter(u=>u.status!=="closed"||u.id===cur).map(u=>[u.id,u.name]);

/* ===== forms ===== */
function unitForm(u, draft){
  S.unitFormId = u ? u.id : null;
  const d = draft || {}, kind = P[d.kind] ? d.kind : unitKind(u), p = P[kind], val = k => d[k]!==undefined ? d[k] : u?.[k];
  const more = [];
  if(p.client) more.push({name:"clientPhone",label:t("phoneOpt"),type:"tel",value:val("clientPhone"),max:30});
  more.push({name:"location",label:t("where"),value:val("location"),max:80});
  const fields = [{name:"name",label:tv("unitName"),value:val("name"),max:80},
    {name:"ukind",label:t("unitKind"),type:"chips",cls:"types",options:typeOptions(),value:kind,hint:t("unitKindHint")}];
  if(p.client) fields.push({name:"client",label:p.client[LI()],value:val("client"),max:80});
  if(p.budget) fields.push({name:"budget",label:p.budget[LI()],type:"money",value:val("budget")||""});
  if(p.recur){ fields.push({name:"recurAmount",label:`${p.recur.label[LI()]} · ${t("recurAmount")}`,type:"money",value:val("recurAmount")||""});
    fields.push({name:"recurDay",label:t("recurDay"),type:"number",value:val("recurDay")||1,min:1,maxv:28}); }
  if(p.driver) (p.platforms||[]).forEach(pl=>more.push({name:"comm_"+pl[0],label:t("commFor",{x:cat(pl)}),type:"money",value:(d.comm||u?.comm||{})[pl[0]]||"",hint:pl===p.platforms[0]?t("commHint"):null}));
  const cats = u ? `<button type="button" class="btn sm" data-act="unitCats" data-id="exp">${icon("tag")}${t("manageCats")}</button>` : "";
  openSheet({title: u ? t("edit")+" · "+u.name : tv("newUnit").replace(/^\+\s*/,""), saveLabel: u?t("save"):t("openFolderBtn"), fields, more, html:cats,
    del: u ? {label:tv("delUnit"), run:async()=>{ const ok = await remove("units",u.id); if(ok){ S.view="units"; render(); } return ok; }} : null,
    submit: async v=>{
      if(!v.name){ toast(t("eUnitName")); return false; }
      const k = P[v.ukind] ? v.ukind : ST().type, comm = {};
      (P[k].platforms||[]).forEach(pl=>{ const x = num(v["comm_"+pl[0]]); if(x>0) comm[pl[0]] = Math.min(60, x); });
      const keepCats = u && unitKind(u)===k;   // a new kind of work starts from that kind's own categories
      const data = {...(u?strip(u):{status:"active",createdAt:Date.now(),startDate:today()}), name:v.name.slice(0,80), kind:k, location:(v.location||"").slice(0,80),
        client:(v.client||"").slice(0,80), clientPhone:(v.clientPhone||"").slice(0,30), budget:num(v.budget), recurAmount:num(v.recurAmount), recurDay:Math.min(28,Math.max(1,parseInt(v.recurDay)||1)), comm};
      if(!keepCats){ delete data.expCats; delete data.incCats; }
      if(u) return save("units",u.id,data);
      const id = await createDoc("units",data); if(!id) return false;
      S.uid = id; S.view = "unit"; S.tab = "today"; render(); toast(tv("folderOpened")); return true;
    }});
}
/* the folder's own list of expense / income categories: rename by removing and adding, reorder by re-adding */
function unitCatsSheet(u, kind){
  if(!u) return;
  const list = unitCats(u, kind).map(p=>p[0]);
  const rows = list.map((k,i)=>`<div class="catrow"><span>${esc(catLabel(k))}</span><button type="button" class="iconbtn sm" data-act="catDel" data-id="${i}" aria-label="${t("del")}">${icon("x")}</button></div>`).join("");
  openSheet({title:t("catsOf",{x:u.name}), saveLabel:t("addCat"),
    html:`<div class="seg two-seg" role="group"><button type="button" data-act="unitCats" data-id="exp" aria-pressed="${kind==="exp"}">${t("expenses")}</button><button type="button" data-act="unitCats" data-id="inc" aria-pressed="${kind==="inc"}">${t("income")}</button></div>
      <div class="catlist">${rows}</div><span class="hint">${t("catsHint")}</span>
      <button type="button" class="linkbtn" data-act="catReset" data-id="${kind}">${t("catReset")}</button>`,
    fields:[{name:"newcat",label:t("newCat"),value:"",max:40,ph:kind==="exp"?t("newCatPhExp"):t("newCatPhInc")}],
    submit: async v=>{
      const k = catKey(v.newcat); if(!k){ toast(t("eCatName")); return false; }
      const cur = unitCats(u, kind).map(p=>p[0]); if(cur.some(x=>catLabel(x)===k || x===k)){ toast(t("eCatDup")); return false; }
      const other = cur.filter(x=>x!=="أخرى"), next = [...other, k, ...(cur.includes("أخرى")?["أخرى"]:[])].slice(0,40);
      if(await save("units", u.id, {...strip(u), [kind==="exp"?"expCats":"incCats"]: next}, true)){ toast(t("catAdded",{x:k})); unitCatsSheet(unitById(u.id), kind); }
      return false;
    }});
  S.catKind = kind;
}
function rateHint(){
  const el = document.getElementById("f_rate_hint"); if(!el) return;
  const tp = (document.querySelector('#sheetBody [name="rateType"]:checked')||{}).value, r = num((document.getElementById("f_rate")||{}).value);
  el.innerHTML = !r ? t("typeAmount") : tp==="day" ? t("rateHintDay",{x:moneyTxt(r)}) : tp==="month" ? t("rateHintMonth",{x:moneyTxt(r/workDaysMonth(today()))}) : t("rateHintWeek",{x:moneyTxt(r/workDaysWeek()),d:workDaysWeek()});
}
function staffForm(s){
  const others = !s ? S.staff.filter(x=>x.active!==false && x.unitId!==S.uid) : [];
  const defType = ST().payPeriod || PRE().pay;
  openSheet({title: s ? t("edit")+" · "+s.name : tv("addStaff").replace(/^\+\s*/,""), saveLabel: s?t("save"):t("addStaffBtn"),
    fields:[{name:"name",label:t("staffName"),value:s?.name,max:80},
      {name:"rateType",label:t("payType"),type:"chips",options:[["day",t("daily")],["week",t("weekly")],["month",t("monthly")]],value:s?.rateType||defType},
      {name:"rate",label:t("howMuch")+" ("+curName()+")",type:"money",big:true,value:s?.rate||"",hint:""}],
    html: others.length ? `<div class="field"><span class="flabel">${t("moveHere")}</span><div class="chips">${others.map(x=>`<button type="button" class="btn sm" data-act="moveHere" data-id="${esc(x.id)}">${esc(x.name)}</button>`).join("")}</div></div>` : "",
    more:[{name:"role",label:t("role"),value:s?.role,max:60},{name:"phone",label:t("staffPhone"),type:"tel",value:s?.phone,max:30},{name:"otRate",label:t("otRate"),type:"money",value:s?.otRate||"",hint:t("otHint",{h:fmt(shiftHours())})},
      ...(s?[{name:"unitId",label:t("worksAt"),type:"select",options:unitOptions(s.unitId),value:s.unitId}]:[]),
      {name:"ss",label:t("hrSS"),type:"chips",options:[["0",t("no")],["1",t("yes")]],value:s?.ss?"1":"0"},{name:"ssNo",label:t("hrSSNo"),value:s?.ssNo||"",max:30},
      {name:"family",label:t("hrFamily"),type:"chips",options:[["0",t("no")],["1",t("yes")]],value:s?.family?"1":"0"},
      {name:"taxMonthly",label:t("hrTax"),type:"money",value:s?.taxMonthly||"",hint:`<button type="button" class="linkbtn" data-act="taxEst">${t("hrTaxEst")}</button> · ${t("hrTaxHint",{f:t("hrFam")})}`}],
    del: s ? {label:t("removeStaff"), run:()=>save("staff",s.id,{...strip(s),active:false})} : null,
    submit: async v=>{
      if(!v.name){ toast(t("eStaffName")); return false; }
      if(num(v.rate)<=0){ toast(t("ePayRate")); return false; }
      const data = {...(s?strip(s):{createdAt:Date.now(),active:true,startDate:today()}), name:v.name.slice(0,80), role:(v.role||"").slice(0,60), phone:(v.phone||"").slice(0,30), rateType:v.rateType||defType, rate:num(v.rate), otRate:num(v.otRate), unitId:v.unitId || s?.unitId || S.uid,
        ss:v.ss==="1", ssNo:(v.ssNo||"").slice(0,30), family:v.family==="1", taxMonthly:num(v.taxMonthly)};
      const ok = await save("staff", s?.id, data); if(ok && !s) toast(t("added",{x:v.name})); return ok;
    }});
  rateHint();
}
let timesStaff = null;
function timesForm(sid){
  const s = staffById(sid), a = attOf(sid,S.date); if(!s) return; timesStaff = sid;
  const si = ST().shiftIn, so = ST().shiftOut, tin = a?.in || si, tout = a?.out || so;
  const plus = (x,h) => { const m = ((mins(x)+h*60)%1440+1440)%1440; return String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0"); };
  const lab = x => t12(x).replace(/<[^>]+>/g,"");
  const ins = [[si,lab(si)+" · "+t("onTime")],[plus(si,0.5),lab(plus(si,0.5))],[plus(si,1),lab(plus(si,1))],[plus(si,2),lab(plus(si,2))],[plus(si,3),lab(plus(si,3))],[plus(si,4),lab(plus(si,4))]];
  const outs = [[so,lab(so)+" · "+t("onTime")],[plus(so,1),lab(plus(so,1))+" (+1)"],[plus(so,2),lab(plus(so,2))+" (+2)"],[plus(so,3),lab(plus(so,3))+" (+3)"],[plus(so,-2),lab(plus(so,-2))],[plus(so,-4),lab(plus(so,-4))]];
  openSheet({title:t("hoursOf",{x:s.name,d:dayName(S.date)}),
    fields:[{name:"qin",label:t("arrived"),type:"chips",options:ins,value:tin},{name:"qout",label:t("left"),type:"chips",options:outs,value:tout}],
    html:`<div class="preview" id="tprev"></div>`,
    more:[{name:"in",label:t("exactIn"),type:"time",value:tin},{name:"out",label:t("exactOut"),type:"time",value:tout}],
    submit: v=>attSave(sid,S.date,"present",v.in||si,v.out||so,S.uid)});
  tprev();
}
function tprev(){
  const fi = document.getElementById("f_in"), fo = document.getElementById("f_out"), el = document.getElementById("tprev"); if(!fi||!fo||!el) return;
  const s = staffById(timesStaff), x = timeCalc(fi.value, fo.value), dr = dayRate(s,S.date), ot = x.ot*otRate(s,S.date);
  el.innerHTML = `${t("earns",{x:money(dr+ot)})}${x.ot?` · ${t("ot",{x:hrsTxt(x.ot)})}`:""}${x.late?` · ${t("late",{x:hrsTxt(x.late)})}`:""}${x.early?` · ${t("early",{x:hrsTxt(x.early)})}`:""}`;
}
function payForm(x, preset={}){
  const sid = x?.staffId || preset.staffId, s = staffById(sid); if(!s) return;
  const kind = (x?.kind || preset.kind)==="salary" ? "salary" : "advance";
  FILES.begin(x?.files);
  openSheet({title: x ? t("editPayment",{x:s.name}) : kind==="salary" ? t("paidTo",{x:s.name}) : t("advFor",{x:s.name}), saveLabel: x?t("save"):t("record"),
    fields:[{name:"amount",label:t("howMuchTook"),type:"money",big:true,value:x?.amount ?? (preset.amount!=null?String(Math.round(preset.amount*100)/100):"")},
      {name:"kind",label:t("whatIsIt"),type:"chips",options:[["advance",t("advance")],["salary",t("fromSalary")]],value:kind}],
    html: FILES.field(),
    more:[{name:"date",label:t("date"),type:"date",value:x?.date||preset.date||S.date||today()},{name:"time",label:t("time"),type:"time",value:x?.time||""},
      {name:"payBy",label:t("payBy"),type:"chips",options:[["cash",t("cash")],["transfer",t("transfer")],["cheque",t("cheque")]],value:x?.payBy||"cash"},{name:"note",label:t("note"),value:x?.note,max:200}],
    del: x ? {label:t("del"), run:async()=>{ const ok = await remove("payments",x.id); if(ok) FILES.purge(x.files); return ok; }} : null,
    submit: async v=>{
      const amount = num(v.amount); if(amount<=0){ toast(t("eAmount")); return false; }
      const files = await FILES.commit(); if(files===null) return false;
      const ok = await save("payments", x?.id, {...(x?strip(x):{createdAt:Date.now()}), staffId:sid, unitId:x?.unitId||s.unitId||S.uid, kind:v.kind==="salary"?"salary":"advance", amount, date:validDate(v.date)?v.date:today(),
        time:mins(v.time)!=null?v.time:"", payBy:["cash","transfer","cheque"].includes(v.payBy)?v.payBy:"cash", note:(v.note||"").slice(0,200), files});
      if(ok) FILES.done();
      if(ok && !x) toast(t("savedPay",{x:s.name,k:v.kind==="salary"?t("fromSalary"):t("advance"),a:moneyTxt(amount)})); return ok;
    }});
}
function unitPickField(x, cur){
  if(S.view==="unit" && !x && cur===S.uid) return [];
  const opts = unitOptions(x?.unitId); if(!opts.length) return [];
  return [{name:"unitId",label:tv("forUnit"),type:"select",options:[["",""] ,...opts],value:cur||x?.unitId||(S.view==="unit"?S.uid:(opts.length===1?opts[0][0]:""))}];
}
function moneyForm(kind, x, preset={}){
  const isExp = kind==="exp";
  if(!x && !S.units.some(u=>u.status!=="closed")){ toast(tv("noUnitsSub")); return; }
  const uid0 = preset.unitId || x?.unitId || (S.view==="unit" ? S.uid : (activeUnits().length===1 ? activeUnits()[0].id : ""));
  const u0 = unitById(uid0), list = unitCats(u0, kind);
  const lastKey = "lastCat_"+unitKind(u0)+"_"+kind, last = lsGet(lastKey, list[0][0]);
  const curCat = preset.category || x?.category || (list.some(p=>p[0]===last) ? last : list[0][0]);
  const opts = list.map(p=>[p[0],esc(cat(p))]); if(curCat && !opts.some(o=>o[0]===curCat)) opts.unshift([curCat, esc(catLabel(curCat))]);
  FILES.begin(x?.files); S.mkind = kind;
  openSheet({title: x ? (isExp?t("editExp"):t("editInc")) : (isExp?t("newExp"):t("newInc")), saveLabel: x?t("save"):t("record"),
    fields:[{name:"amount",label:isExp?t("howMuchPaid"):t("howMuchGot"),type:"money",big:true,value:x?.amount ?? preset.amount},
      ...unitPickField(x, uid0),
      {name:"category",label:isExp?t("onWhat"):t("fromWhat"),type:"chips",options:opts,value:curCat},
      {name:isExp?"item":"note",label:isExp?t("desc"):t("note"),value:(isExp?x?.item:x?.note) ?? preset.note,max:160}],
    html: `${u0?`<button type="button" class="linkbtn addcat" data-act="quickCat" data-id="${kind}">${icon("plus")}${t("addCatHere")}</button>`:""}${FILES.field()}`,
    more:[{name:"date",label:t("date"),type:"date",value:x?.date||preset.date||(S.view==="unit"?S.date:today())}, {name:"time",label:t("time"),type:"time",value:x?.time||preset.time||""},
      ...(isExp?[{name:"supplier",label:t("shop"),value:x?.supplier ?? preset.supplier,max:80},{name:"payBy",label:t("payBy"),type:"chips",options:[["cash",t("cash")],["card",t("card")],["transfer",t("transfer")],["cheque",t("cheque")]],value:x?.payBy||preset.payBy||"cash"},{name:"invNo",label:t("invNo"),value:x?.invNo,max:40}]:[{name:"payBy",label:t("gotBy"),type:"chips",options:[["cash",t("cash")],["card",t("card")],["transfer",t("transfer")],["cheque",t("cheque")]],value:x?.payBy||preset.payBy||"cash"}])],
    del: x ? {label:t("del"), run:async()=>{ const ok = await remove(isExp?"expenses":"income",x.id); if(ok) FILES.purge(x.files); return ok; }} : null,
    submit: async v=>{
      const amount = num(v.amount); if(amount<=0){ toast(t("eAmount")); return false; }
      const unitId = v.unitId || x?.unitId || (S.view==="unit"?S.uid:""); if(!unitById(unitId)){ toast(tv("eUnitPick")); return false; }
      const u = unitById(unitId), ok_cats = unitCats(u, kind);
      const category = v.category && (ok_cats.some(p=>p[0]===v.category) || v.category===x?.category || v.category===preset.category) ? v.category : ok_cats[ok_cats.length-1][0];
      lsSet("lastCat_"+unitKind(u)+"_"+kind, category);
      const files = await FILES.commit(); if(files===null) return false;
      const base = {...(x?strip(x):{createdAt:Date.now()}), unitId, category, amount, date:validDate(v.date)?v.date:today(), time:mins(v.time)!=null?v.time:"", payBy:["cash","card","transfer","cheque"].includes(v.payBy)?v.payBy:"cash", files};
      const data = isExp ? {...base, item:(v.item||"").slice(0,160), supplier:(v.supplier||"").slice(0,80), invNo:(v.invNo||"").slice(0,40)} : {...base, note:(v.note||"").slice(0,160)};
      const id = x?.id || newId();
      const ok = await save(isExp?"expenses":"income", id, data);
      if(ok) FILES.done();
      if(ok && !x) toast(isExp ? t("savedExp",{c:catLabel(category),a:moneyTxt(amount)}) : t("savedInc",{a:moneyTxt(amount)})); return ok;
    }});
}
/* switching the folder inside the money form swaps its category chips */
function refreshCatChips(kind){
  const sel = document.querySelector('#sheetBody [name="unitId"]'), box = document.querySelector('#sheetBody [name="category"]'); if(!box) return;
  const u = unitById(sel ? sel.value : S.uid), list = unitCats(u, kind), cur = (document.querySelector('#sheetBody [name="category"]:checked')||{}).value;
  const wrap = box.closest(".chips"); if(!wrap) return;
  const pick = list.some(p=>p[0]===cur) ? cur : list[0][0];
  wrap.innerHTML = list.map(p=>`<label><input type="radio" name="category" value="${esc(p[0])}" ${p[0]===pick?"checked":""}><span>${esc(cat(p))}</span></label>`).join("");
}
async function attSave(sid, date, status, tin, tout, unitId){
  const s = staffById(sid); if(!s || !validDate(date)) return false;
  const a = attOf(sid,date);
  return save("attendance", date+"_"+sid, {staffId:sid, date, unitId:unitId||a?.unitId||s.unitId, status: status==="absent"?"absent":"present",
    in: status!=="absent" ? (tin||a?.in||ST().shiftIn) : "", out: status!=="absent" ? (tout||a?.out||ST().shiftOut) : "",
    dayRate:dayRate(s,date), otRate:otRate(s,date), updatedAt:Date.now()});
}
/* the + button: the 4-5 things people do every day, big and obvious */
const quickItems = () => { const drv = activeUnits().some(u=>KP(u).driver), staff = S.staff.some(x=>x.active!==false);
  return [...(drv?[["trip","route",t("newTrip"),t("qTripSub")]]:[]), ...(staff?[["att","users",t("qAtt"),t("qAttSub")]]:[]),
    ["exp","minus",t("expense"),t("qExpSub")], ["inc","plus",t("incomeOne"),t("qIncSub")], ...(staff?[["adv","wallet",t("addAdvance").replace(/^\+\s*/,""),t("qAdvSub")]]:[]),
    ["inv","file",t("newSale"),t("qInvSub")], ["rec","bank",t("vNewR"),t("qRecSub")], ...(S.items.some(i=>num(i.price)>0)?[["pos","bag",t("pos"),t("posSub")]]:[])].concat(v32QuickExtra()).filter(([k])=>v32QuickOk(k)); };
const quickTiles = () => quickItems().map(([k,ic,l,sub])=>`<button type="button" class="qtile q-${k}" data-act="q" data-id="${k}">${icon(ic)}<b>${esc(l)}</b><span>${esc(sub)}</span></button>`).join("");
function quickSheet(){ openSheet({title:t("whatAdd"), noSave:true, html:`<div class="qgrid">${quickTiles()}</div>`}); }
/* pick a folder / a person when the action needs one */
function pickUnit(what){
  const us = activeUnits().filter(u=>unitStaff(u.id).length); if(!us.length){ toast(tv("noStaff")); return; }
  if(us.length===1){ A.openUnit(us[0].id); return; }
  openSheet({title:t("qWhichUnit"), noSave:true, html:`<div class="list">${us.map(u=>`<button type="button" class="row" data-act="openUnitClose" data-id="${esc(u.id)}"><span class="tx-ic">${icon(KP(u).icon)}</span><div class="m"><b>${esc(u.name)}</b><span class="sub">${t("cameOf",{a:`<span class="num">${unitStaff(u.id).filter(x=>came(attOf(x.id,today()))).length}</span>`,b:`<span class="num">${unitStaff(u.id).length}</span>`})}</span></div>${icon(LANG==="en"?"chevS":"chevE")}</button>`).join("")}</div>`});
}
function pickStaff(){
  const ss = S.staff.filter(x=>x.active!==false).sort((a,b)=>String(a.name).localeCompare(String(b.name)));
  if(ss.length===1){ payForm(null,{staffId:ss[0].id, kind:"advance"}); return; }
  openSheet({title:t("qWho"), noSave:true, html:`<input type="search" id="whoq" class="whoq" placeholder="${esc(t("qSearchName"))}" autocomplete="off"><div class="list" id="wholist">${ss.map(x=>`<button type="button" class="row" data-act="advFor" data-id="${esc(x.id)}" data-n="${esc(String(x.name).toLowerCase())}"><span class="avatar">${esc(initials(x.name))}</span><div class="m"><b>${esc(x.name)}</b><span class="sub">${esc((unitById(x.unitId)||{}).name||"")}</span></div></button>`).join("")}</div>`});
}
const typeOptions = () => TYPES.map(k=>[k, `${icon(P[k].icon)}${esc(P[k].name[LI()])}`]);
const curOptions = () => Object.keys(CUR).map(k=>[k, `${k} · ${CUR[k][0]}`]);
function settingsSheet(){
  if(ROLE!=="owner"){ toast(t("onlyOwner")); return; }
  const s = ST();
  openSheet({title:t("settings"),
    fields:[{name:"name",label:t("companyName"),value:COMPANY.name,max:80},
      {name:"type",label:t("bizType"),type:"chips",cls:"types",options:typeOptions(),value:s.type},
      {name:"currency",label:t("currency"),type:"select",options:curOptions(),value:s.currency},
      {name:"lang",label:t("language"),type:"chips",options:[["ar","العربية"],["en","English"]],value:LANG},
      {name:"weekend",label:t("weekend"),type:"multichips",options:DAYS_SHORT[LANG].map((d,i)=>[String(i),d]),value:s.weekend.map(String)}],
    more:[{name:"shiftIn",label:t("shiftIn"),type:"time",value:s.shiftIn},{name:"shiftOut",label:t("shiftOut"),type:"time",value:s.shiftOut},
      {name:"payPeriod",label:t("payPeriod"),type:"chips",options:[["week",t("weekly")],["month",t("monthly")]],value:s.payPeriod||PRE().pay},
      {name:"otMult",label:t("otMult"),type:"chips",options:[["1","100%"],["1.25",t("ot125")],["1.5","150%"]],value:String(s.otMult),hint:t("otMultHint")},
      {name:"phone",label:t("phoneCo"),type:"tel",value:COMPANY.phone||"",max:30},
      {name:"taxNo",label:t("setTaxNo"),value:s.taxNo||"",max:30},{name:"address",label:t("setAddr"),value:s.address||"",max:120},
      {name:"taxRate",label:t("setTax"),type:"chips",options:[["16","16%"],["10","10%"],["8","8%"],["4","4%"],["0",t("taxExempt")]],value:String(s.taxRate===undefined||s.taxRate===null||s.taxRate===""?16:s.taxRate)},
      {name:"incTax",label:t("setIncTax"),type:"chips",options:[["0",LANG==="en"?"No":"لا"],["1",LANG==="en"?"Yes":"آه"]],value:s.incTax?"1":"0"},
      {name:"invFoot",label:t("setInvFoot"),value:s.invFoot||"",max:120,ph:t("thanksInv")},
      {name:"paper",label:t("setPaper"),type:"chips",options:[["a4",t("paperA4")],["80",t("paper80")],["58",t("paper58")]],value:s.paper,hint:t("paperHint")},
      {name:"ssEmp",label:t("setSSEmp"),type:"money",value:String((COMPANY.settings||{}).ssEmp ?? 7.5),hint:t("hrSSHint")},{name:"ssEr",label:t("setSSEr"),type:"money",value:String((COMPANY.settings||{}).ssEr ?? 14.25)},
      {name:"ssCap",label:t("setSSCap"),type:"money",value:String((COMPANY.settings||{}).ssCap ?? 3733)}],
    submit: async v=>{
      if(!v.name || v.name.length<2){ toast(t("eName")); return false; }
      const settings = {...(COMPANY.settings||{}), type:P[v.type]?v.type:"other", currency:CUR[v.currency]?v.currency:"JOD", lang:v.lang==="en"?"en":"ar",
        weekend:(v.weekend||[]).map(Number).filter(n=>n>=0&&n<=6), shiftIn:mins(v.shiftIn)!=null?v.shiftIn:"08:00", shiftOut:mins(v.shiftOut)!=null?v.shiftOut:"17:00", payPeriod:v.payPeriod==="month"?"month":"week", otMult:[1,1.25,1.5].includes(Number(v.otMult))?Number(v.otMult):1,
        taxNo:(v.taxNo||"").slice(0,30), address:(v.address||"").slice(0,120), taxRate:Math.max(0,Math.min(50,num(v.taxRate))), incTax:v.incTax==="1", invFoot:(v.invFoot||"").slice(0,120), paper:["80","58"].includes(v.paper)?v.paper:"a4",
        ssEmp:Math.max(0,Math.min(30,num(v.ssEmp))), ssEr:Math.max(0,Math.min(40,num(v.ssEr))), ssCap:num(v.ssCap)||3733};
      return applySettings({name:v.name.slice(0,80), phone:(v.phone||"").slice(0,30)||null, settings});
    }});
}
async function applySettings(patch){
  const { error } = await sb.from("companies").update(patch).eq("id",CID);
  if(error){ toast(errMsg(error)); return false; }
  COMPANY = {...COMPANY, ...patch};
  S.period = ST().payPeriod || PRE().pay; S.pstart = periodStartFor(S.date||today());
  if(patch.settings && patch.settings.lang && patch.settings.lang!==LANG) setLang(patch.settings.lang); else render();
  toast(t("settingsSaved")); return true;
}
/* ===== attachments: invoices, receipts, photos and files on any money record =====
   Files live in a PRIVATE Supabase Storage bucket ("files"), under the company's own folder:
   files/<company id>/<yyyy-mm>/<random id>.<ext>. The database only lets a company read and
   write inside its own folder (see storage policies in schema.sql), and every view uses a
   short-lived signed link — nothing is ever public. Photos are shrunk on the phone first. */
const BUCKET = "files";
const FILE_MAX = 6, IMG_MAX_IN = 25*1024*1024, IMG_MAX_OUT = 4*1024*1024, DOC_MAX = 10*1024*1024;
const DOC_TYPES = {"application/pdf":"pdf","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":"xlsx","application/vnd.ms-excel":"xls",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":"docx","application/msword":"doc","text/csv":"csv"};
const IMG_TYPES = ["image/jpeg","image/png","image/webp","image/heic","image/heif"];
const extOf = n => (String(n||"").toLowerCase().match(/\.([a-z0-9]{2,5})$/)||[])[1] || "";
const EXT_TYPE = {pdf:"application/pdf",xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",xls:"application/vnd.ms-excel",docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",doc:"application/msword",csv:"text/csv",jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png",webp:"image/webp",heic:"image/heic",heif:"image/heif"};
const cleanName = n => String(n||"file").replace(/[\u0000-\u001f<>:"/\\|?*]+/g,"").replace(/\s+/g," ").trim().slice(0,80) || "file";
const kb = n => n>=1048576 ? `${(n/1048576).toFixed(1)} MB` : `${Math.max(1,Math.round(n/1024))} KB`;

/* read the first bytes: the real type of a file, whatever its name says */
async function sniff(file){
  const b = new Uint8Array(await file.slice(0,12).arrayBuffer());
  const hex = [...b].map(x=>x.toString(16).padStart(2,"0")).join("");
  if(hex.startsWith("ffd8ff")) return "image/jpeg";
  if(hex.startsWith("89504e47")) return "image/png";
  if(hex.startsWith("52494646") && hex.slice(16,24)==="57454250") return "image/webp";
  if(hex.slice(8,16)==="66747970") return "image/heic";                       // ....ftyp (HEIC/HEIF from iPhones)
  if(hex.startsWith("25504446")) return "application/pdf";                    // %PDF
  if(hex.startsWith("504b0304")) return null;                                 // zip → trust the extension (xlsx/docx)
  if(hex.startsWith("d0cf11e0")) return null;                                 // old office → trust the extension
  return "unknown";
}
async function shrinkImage(file){
  let bmp; try{ bmp = await createImageBitmap(file); }catch(e){
    try{ bmp = await new Promise((res,rej)=>{ const i = new Image(); const u = URL.createObjectURL(file); i.onload = ()=>{ URL.revokeObjectURL(u); res(i); }; i.onerror = e=>{ URL.revokeObjectURL(u); rej(e); }; i.src = u; }); }
    catch(_){ return null; } }
  const W = bmp.width, H = bmp.height, k = Math.min(1, 1800/Math.max(W,H));
  const c = document.createElement("canvas"); c.width = Math.round(W*k); c.height = Math.round(H*k);
  const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0,0,c.width,c.height); g.drawImage(bmp, 0, 0, c.width, c.height);
  for(const q of [0.82, 0.7, 0.55]){ const blob = await new Promise(r=>c.toBlob(r, "image/jpeg", q)); if(blob && blob.size<=IMG_MAX_OUT) return blob; }
  return null;
}
async function signedUrl(path){
  if(window.DEMO_FILES) return window.DEMO_FILES.url(path);
  const { data, error } = await sb.storage.from(BUCKET).createSignedUrl(path, 600);
  return error ? null : data.signedUrl;
}

const FILES = {
  keep: [], add: [], drop: [], thumbs: {}, busy: false,
  begin(existing){ this.keep = Array.isArray(existing) ? existing.filter(f=>f && typeof f.path==="string").slice(0,FILE_MAX) : []; this.add.forEach(a=>a.url && URL.revokeObjectURL(a.url)); this.add = []; this.drop = []; },
  field(){ return `<div class="field att"><span class="flabel">${icon("clip")}${t("attTitle")}</span><div class="att-list" id="attList">${this.listHtml()}</div>
    <div class="att-btns"><label class="btn sm">${icon("camera")}${t("attCamera")}<input type="file" id="attCam" accept="image/*" capture="environment" hidden></label>
    <label class="btn sm">${icon("file")}${t("attFile")}<input type="file" id="attPick" accept="image/*,.pdf,.xlsx,.xls,.docx,.doc,.csv" multiple hidden></label></div>
    <span class="hint">${t("attHint")}</span></div>`; },
  listHtml(){
    const one = (f,i,isNew) => { const img = /^image\//.test(f.type), th = isNew ? f.url : this.thumbs[f.path];
      return `<div class="att-i">${img ? `<button type="button" class="att-th" data-act="${isNew?"attNewView":"attView"}" data-id="${i}" aria-label="${esc(f.name)}">${th?`<img src="${esc(th)}" alt="">`:icon("camera")}</button>`
        : `<button type="button" class="att-th doc" data-act="${isNew?"":"attView"}" data-id="${i}">${icon("file")}<span>${esc(extOf(f.name).toUpperCase()||"FILE")}</span></button>`}
        <span class="att-n">${esc(f.name)}</span><button type="button" class="att-x" data-act="${isNew?"attDropNew":"attDrop"}" data-id="${i}" aria-label="${t("del")}">${icon("x")}</button></div>`; };
    return [...this.keep.map((f,i)=>one(f,i,false)), ...this.add.map((f,i)=>one(f,i,true))].join("");
  },
  refresh(){ const el = document.getElementById("attList"); if(el) el.innerHTML = this.listHtml(); this.loadThumbs(); },
  async loadThumbs(){
    const need = this.keep.filter(f=>/^image\//.test(f.type) && !this.thumbs[f.path]); if(!need.length || !sb) return;
    for(const f of need){ const u = await signedUrl(f.path); if(u) this.thumbs[f.path] = u; }
    const el = document.getElementById("attList"); if(el) el.innerHTML = this.listHtml();
  },
  async pick(list){
    for(const file of [...list]){
      if(this.keep.length + this.add.length >= FILE_MAX){ toast(t("attMax",{n:FILE_MAX})); break; }
      const real = await sniff(file), ext = extOf(file.name), claimed = file.type || EXT_TYPE[ext] || "";
      let type = real && real!=="unknown" ? real : (real===null ? (EXT_TYPE[ext] && DOC_TYPES[EXT_TYPE[ext]] ? EXT_TYPE[ext] : "") : (ext==="csv" ? "text/csv" : ""));
      if(!type || (!IMG_TYPES.includes(type) && !DOC_TYPES[type])){ toast(t("attType")); continue; }
      if(IMG_TYPES.includes(type)){
        if(file.size>IMG_MAX_IN){ toast(t("attBig")); continue; }
        const blob = await shrinkImage(file); if(!blob){ toast(t("attImgFail")); continue; }
        this.add.push({blob, type:"image/jpeg", name:cleanName(file.name.replace(/\.[^.]+$/,"")+".jpg"), size:blob.size, url:URL.createObjectURL(blob)});
      } else {
        if(file.size>DOC_MAX){ toast(t("attBig")); continue; }
        this.add.push({blob:file, type, name:cleanName(file.name), size:file.size});
      }
    }
    this.refresh();
  },
  /* upload what's new; returns the final list for the record, or null if an upload failed */
  async commit(){
    if(this.busy) return null; this.busy = true;
    try{
      const out = this.keep.slice(), month = today().slice(0,7);
      for(const a of this.add){
        const id = newId(), ext = a.type==="image/jpeg" ? "jpg" : (DOC_TYPES[a.type]||"bin"), path = `${CID}/${month}/${id}.${ext}`;
        let error = null;
        if(window.DEMO_FILES) ({ error } = await window.DEMO_FILES.put(path, a.blob, a.type));
        else ({ error } = await sb.storage.from(BUCKET).upload(path, a.blob, {contentType:a.type, upsert:false, cacheControl:"3600"}));
        if(error){ toast(/exceed|size|quota|limit/i.test(error.message||"") ? t("attQuota") : t("attUpFail")); return null; }
        out.push({id, path, name:a.name, type:a.type, size:a.size, at:Date.now()});
      }
      return out;
    } finally { this.busy = false; }
  },
  /* after the record is saved: remove files the user took off it */
  done(){ if(this.drop.length) this.purge(this.drop); this.add.forEach(a=>a.url && URL.revokeObjectURL(a.url)); this.add = []; this.drop = []; },
  async purge(list){
    const paths = (list||[]).map(f=>f && f.path).filter(p=>typeof p==="string" && p.startsWith(CID+"/")); if(!paths.length) return;
    if(window.DEMO_FILES) return window.DEMO_FILES.remove(paths);
    try{ await sb.storage.from(BUCKET).remove(paths); }catch(e){}
  },
  async view(f){
    if(!f) return; const url = /^blob:/.test(f.url||"") ? f.url : await signedUrl(f.path);
    if(!url){ toast(t("attOpenFail")); return; }
    if(/^image\//.test(f.type)) return lightbox(url, f.name);
    const a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; document.body.appendChild(a); a.click(); a.remove();
  }
};
function lightbox(url, name){
  let lb = document.getElementById("lightbox");
  if(!lb){ lb = document.createElement("div"); lb.id = "lightbox"; lb.className = "lightbox"; document.body.appendChild(lb); }
  lb.innerHTML = `<button class="lb-x" data-act="lbClose" aria-label="${t("close")}">${icon("x")}</button><img alt="${esc(name||"")}"><a class="btn sm lb-open" target="_blank" rel="noopener noreferrer">${t("attOpen")}</a>`;
  lb.querySelector("img").src = url; lb.querySelector("a").href = url; lb.hidden = false;
}
document.addEventListener("change", e=>{ if(e.target.id==="attCam" || e.target.id==="attPick"){ const f = e.target.files; if(f && f.length) FILES.pick(f).then(()=>{ e.target.value = ""; }); } });
/* every file the company has, for "delete my account" */
async function purgeAllFiles(){
  const all = [...S.expenses, ...S.income, ...S.payments].flatMap(x=>Array.isArray(x.files)?x.files:[]);
  for(let i=0;i<all.length;i+=100) await FILES.purge(all.slice(i,i+100));
}
/* ===== support: write to the Daftar team, see their replies ===== */
const chatEl = document.getElementById("chat");
function openChat(mode){ S.chat.open = true; S.chat.mode = mode || (S.chat.unread ? "tickets" : "ask"); S.chat.tid = null; chatEl.hidden = false;
  if(typeof botStart==="function") botStart(); renderChat();
  if(CID) loadMyTickets(); setTimeout(()=>{ const i = document.getElementById("botInput"); if(i && window.innerWidth > 700) i.focus(); }, 80); }
function closeChat(){ S.chat.open = false; chatEl.hidden = true; if(S.screen==="app") render(); }
function md(s){ // tiny, safe formatting: escape first, then **bold** and line breaks
  return esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/^(\d+)\.\s/gm,'<span class="num">$1.</span> ').replace(/\n/g,"<br>"); }
function renderChat(){
  if(!S.chat.open) return;
  const c = S.chat, signed = !!CID;
  if(c.mode==="ai") c.mode = "ask";
  if(!signed && (c.mode==="new" || c.mode==="tickets")) c.mode = "human";
  let body;
  if(c.mode==="ask" && typeof botPane==="function") body = botPane();
  else if(!signed) body = humanPane();
  else if(c.tid || c.mode==="tickets") body = ticketsPane();
  else body = newTicketPane();
  const tabs = signed
    ? [["ask","botTab"],["new","botTeamTab"],["tickets","myTickets"]]
    : [["ask","botTab"],["human","botTeamTab"]];
  chatEl.innerHTML = `<div class="chat-back" data-act="closeChat"></div><section class="chat-panel" role="dialog" aria-label="${t("supTitle")}">
    <header class="chat-head"><span class="chat-logo">${MARK}</span><div class="col"><b>${t("supTitle")}</b><span class="sub">${t("supSubHuman")}</span></div><button class="iconbtn" data-act="closeChat" aria-label="${t("close")}">${icon("x")}</button></header>
    <div class="seg ${tabs.length===3?"three-seg":"two-seg"} chat-tabs">${tabs.map(([k,l])=>`<button data-act="chatMode" data-id="${k}" aria-pressed="${c.mode===k || (k==="tickets" && !!c.tid)}">${t(l)}${k==="tickets"&&c.unread?'<i class="dot"></i>':""}</button>`).join("")}</div>
    ${body}</section>`;
  const m = document.getElementById("msgs"); if(m) m.scrollTop = m.scrollHeight;
}
function newTicketPane(){
  if(window.DEMO_MODE) return `<div class="msgs"><div class="empty">${icon("chat","big")}<span>${t("demoNoTeam")}</span><a class="btn primary" href="${LANG==="en"?"/en/":"/"}#download">${t("demoGet")}</a></div></div>`;
  return `<form class="human" id="newTicketForm" novalidate><b>${t("supAsk")}</b><span class="sub">${t("supAskSub")}</span>
    <div class="sugg flat">${["sq1","sq2","sq3","sq4"].map(k=>`<button type="button" class="chip-btn" data-act="supTopic" data-id="${k}">${t(k)}</button>`).join("")}</div>
    <div class="field"><label for="nt_msg">${t("yourMsg")}</label><textarea id="nt_msg" name="msg" rows="5" maxlength="1500">${esc(S.chat.draft||"")}</textarea></div>
    ${S.chat.carry && (S.chat.bot||[]).length>1 ? `<span class="hint">${t("botCarry")}</span>` : ""}
    <button class="btn primary" type="submit">${icon("send")}${t("sendTeam")}</button><span class="hint">${t("supReplyTime")}</span></form>`;
}
function msgBubble(m){
  const who = m.role==="user" ? "me" : m.role==="support" ? "team" : "ai";
  return `<div class="bubble ${who}">${m.role==="support"?`<span class="who-l">${t("team")}</span>`:""}${m.text?md(m.text):""}</div>`;
}
function humanPane(){
  return `<form class="human" id="humanForm" novalidate><b>${t("humanForm")}</b>
    <div class="field"><label for="h_name">${t("yourName")}</label><input id="h_name" name="name" maxlength="80"></div>
    <div class="field"><label for="h_contact">${t("contactField")}</label><input id="h_contact" name="contact" maxlength="120" dir="ltr"></div>
    <div class="field"><label for="h_msg">${t("yourMsg")}</label><textarea id="h_msg" name="msg" rows="4" maxlength="1500">${esc(S.chat.draft||"")}</textarea></div>
    <button class="btn primary" type="submit">${t("sendTeam")}</button><span class="hint">${t("supReplyTime")}</span></form>`;
}
function ticketsPane(){
  const c = S.chat;
  if(c.tid){ const tk = (c.tickets||[]).find(x=>x.id===c.tid); if(!tk) { c.tid = null; return ticketsPane(); }
    return `<div class="msgs" id="msgs"><div class="t-head"><button class="linkbtn" data-act="ticketBack">${icon(LANG==="en"?"chevE":"chevS")}${t("back")}</button><span class="pill ${tk.status==="answered"?"good":tk.status==="closed"?"":"warn"}">${t("tStatus_"+tk.status)}</span></div>
      ${(tk.messages||[]).map(m=>msgBubble({role:m.role==="ai"?"assistant":m.role, text:m.text})).join("")}</div>
      ${tk.status==="open" && typeof pushNudge==="function" ? pushNudge() : ""}
      ${tk.status!=="closed"?`<form class="composer" id="ticketForm"><textarea id="ticketInput" rows="1" maxlength="1500" placeholder="${esc(t("replyPh"))}"></textarea><button class="send" type="submit" aria-label="${t("send")}">${icon("send")}</button></form>`:""}`; }
  if(!c.tickets) return `<div class="msgs"><div class="empty">${t("loading")}</div></div>`;
  const nudge = c.tickets.some(x=>x.status==="open") && typeof pushNudge==="function" ? pushNudge() : "";
  if(!c.tickets.length) return `<div class="msgs"><div class="empty">${icon("chat","big")}<span>${t("noTickets")}</span><button class="btn" data-act="chatMode" data-id="new">${t("newMsg")}</button></div></div>`;
  return `<div class="msgs">${nudge}<div class="list">${c.tickets.map(tk=>`<button class="row" data-act="openTicket" data-id="${esc(tk.id)}"><div class="m"><b>${esc(tk.subject||"—")}</b><span class="sub">${fdate(String(tk.updated_at).slice(0,10))}</span></div><span class="pill ${tk.status==="answered"?"good":tk.status==="closed"?"":"warn"}">${t("tStatus_"+tk.status)}</span></button>`).join("")}</div></div>`;
}
async function loadMyTickets(){
  if(!sb || !USER) return;
  const { data } = await sb.from("support_tickets").select("id,status,subject,messages,updated_at").order("updated_at",{ascending:false}).limit(30);
  S.chat.tickets = data || [];
  const seen = lsGet("ticketsSeen_"+USER.id, "");
  S.chat.unread = S.chat.tickets.some(x=>x.status==="answered" && String(x.updated_at) > seen);
  if(S.chat.open) renderChat();
}
async function checkTickets(){ const was = S.chat.unread; await loadMyTickets(); if(S.chat.unread && !was){ toast(t("newReply")); if(overlaysClosed()) render(); } }
function markTicketsSeen(){ if(USER){ lsSet("ticketsSeen_"+USER.id, new Date().toISOString()); S.chat.unread = false; } }

document.addEventListener("submit", async e=>{
  if(e.target.id==="newTicketForm"){ e.preventDefault(); const i = document.getElementById("nt_msg"), v = i.value.trim(); if(v.length<3){ toast(t("yourMsg")); return; }
    const b = e.target.querySelector('[type="submit"]'); b.disabled = true;
    const pre = S.chat.carry && typeof botTranscript==="function" ? botTranscript() : [];
    const { error } = await sb.rpc("open_ticket", {p_subject:v.slice(0,150), p_messages:[...pre.slice(-12), {role:"user", text:v.slice(0,1500)}]});
    b.disabled = false;
    if(error){ toast(/too many/i.test(error.message||"") ? t("eTooMany") : t("eGeneric")); return; }
    S.chat.draft = ""; S.chat.carry = false; if(typeof pingPush==="function") pingPush();
    toast(t("humanSent")); await loadMyTickets(); S.chat.mode = "tickets"; S.chat.tid = (S.chat.tickets&&S.chat.tickets[0]||{}).id || null; renderChat(); }
  if(e.target.id==="ticketForm"){ e.preventDefault(); const i = document.getElementById("ticketInput"), v = i.value.trim(); if(!v) return;
    const { error } = await sb.rpc("ticket_reply", {p_id:S.chat.tid, p_text:v.slice(0,1500)}); if(error){ toast(t("eGeneric")); return; } i.value = ""; if(typeof pingPush==="function") pingPush(); await loadMyTickets(); }
  if(e.target.id==="humanForm"){ e.preventDefault(); const f = new FormData(e.target), name = String(f.get("name")||"").trim(), contact = String(f.get("contact")||"").trim(), msg = String(f.get("msg")||"").trim();
    if(contact.length<5){ toast(t("eContact")); return; } if(msg.length<3){ toast(t("yourMsg")); return; }
    const { error } = await sb.rpc("open_public_ticket", {p_name:name, p_contact:contact, p_message:msg});
    if(error){ toast(/too many/i.test(error.message||"") ? t("eTooMany") : t("eGeneric")); return; }
    e.target.reset(); S.chat.draft = ""; toast(t("humanSentAnon")); if(typeof pingPush==="function") pingPush(); }
});
document.addEventListener("keydown", e=>{ if(e.target.id==="ticketInput" && e.key==="Enter" && !e.shiftKey){ e.preventDefault(); e.target.form.requestSubmit(); } });
document.addEventListener("input", e=>{ if(e.target.id==="ticketInput"){ e.target.style.height = "auto"; e.target.style.height = Math.min(140, e.target.scrollHeight)+"px"; } });
/* ===== exports, sharing ===== */
function downloadCsv(name, rows){
  const cell = v => { const s = String(v ?? ""); return /[",\n;]/.test(s) ? `"${s.replace(/"/g,'""')}"` : s; };
  const csv = "﻿" + rows.map(r=>r.map(cell).join(",")).join("\r\n");   // BOM so Excel reads Arabic correctly
  if(window.DEMO_MODE && window.claude && window.claude.use){ window.claude.use("downloads").then(d=>d ? d.save({filename:name, data:new Blob([csv],{type:"text/csv"})}).then(()=>toast(t("exported"))).catch(()=>{}) : toast(t("eGeneric"))); return; }
  const url = URL.createObjectURL(new Blob([csv], {type:"text/csv;charset=utf-8"}));
  const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 2000); toast(t("exported"));
}
const safeName = s => String(s||"").replace(/[\\/:*?"<>|]+/g,"").trim().slice(0,40) || "daftar";
function exportMoney(all){
  const a = all ? "0000-01-01" : (S.mmonth||monthStartOf(today())), b = all ? "9999-12-31" : monthEnd(a);
  const rows = [[t("date"), t("colType"), cap(term("unit")), t("colWhat"), t("colDesc"), t("colAmount"), t("currency")]];
  const cur = ST().currency, uname = id => (unitById(id)||{}).name || "";
  const items = [
    ...S.expenses.filter(x=>inRange(x.date,a,b)).map(x=>[x.date, t("expense"), uname(x.unitId), catLabel(x.category), x.item||"", -num(x.amount)]),
    ...S.income.filter(x=>inRange(x.date,a,b)).map(x=>[x.date, t("incomeOne"), uname(x.unitId), catLabel(x.category), x.note||"", num(x.amount)]),
    ...S.payments.filter(x=>inRange(x.date,a,b)).map(x=>[x.date, x.kind==="salary"?t("fromSalary"):t("advance"), uname(x.unitId), (staffById(x.staffId)||{}).name||"", x.note||"", -num(x.amount)]),
  ].sort((x,y)=>String(y[0]).localeCompare(String(x[0])));
  items.forEach(r=>rows.push([...r, cur]));
  downloadCsv(`${safeName(COMPANY&&COMPANY.name)}-${all?"all":a.slice(0,7)}.csv`, rows);
}
function exportPayroll(){
  const a = S.pstart, b = periodEnd(), list = S.view==="unit" ? unitStaff(S.uid) : S.staff.filter(s=>s.active!==false);
  const rows = [[t("staffName"), cap(term("unit")), t("colDays"), t("colAbsent"), t("colBase"), t("colOt"), t("advance"), t("fromSalary"), t("leftFor"), t("currency")]];
  list.forEach(s=>{ const k = account(s,a,b); rows.push([s.name, (unitById(s.unitId)||{}).name||"", k.days, k.absentN, fmt(k.base), fmt(k.ot), fmt(k.adv), fmt(k.paid), fmt(k.remaining), ST().currency]); });
  downloadCsv(`${safeName(COMPANY&&COMPANY.name)}-${t("tabAccount")}-${a}.csv`, rows);
}
function statementText(s){
  const a = S.pstart, b = periodEnd(), k = account(s,a,b), cur = curName();
  const L1 = [`${t("waHead",{x:s.name})}`, `${S.period==="month"?monthName(a).replace(/<[^>]+>/g,""):`${a} → ${lastWorkDay(a,b)}`}`, ""];
  L1.push(`${t("waDays",{n:k.days, days:k.days===1?t("dayW"):t("daysW"), r:fmt(k.days?k.base/k.days:dayRate(s,a))})} = ${fmt(k.base)} ${cur}`);
  if(k.ot) L1.push(`${t("otLine",{x:hrsTxt(k.otH).replace(/<[^>]+>/g,"")})}: +${fmt(k.ot)} ${cur}`);
  k.pp.forEach(x=>L1.push(`${x.kind==="salary"?t("fromSalary"):t("advance")} (${x.date}): −${fmt(num(x.amount))} ${cur}`));
  if(k.absentN) L1.push(t("absentN",{n:k.absentN}));
  L1.push("", `${k.remaining<-0.005?t("overpaid"):t("leftFor")}: ${fmt(Math.abs(k.remaining))} ${cur}`, `— ${COMPANY&&COMPANY.name||""}`, "", t("sentWith"));
  return L1.join("\n");
}
function waPhone(raw){
  const DIAL = {JOD:"962",SAR:"966",AED:"971",KWD:"965",QAR:"974",BHD:"973",OMR:"968",EGP:"20",IQD:"964",LBP:"961",SYP:"963",MAD:"212",TND:"216",DZD:"213",LYD:"218",SDG:"249",YER:"967",TRY:"90",GBP:"44"};
  let phone = String(raw||"").trim(); const plus = phone.startsWith("+"); phone = phone.replace(/[^0-9]/g,"");
  if(phone.startsWith("00")) phone = phone.slice(2); else if(!plus && phone.startsWith("0") && DIAL[ST().currency]) phone = DIAL[ST().currency] + phone.slice(1);
  return phone;
}
function openWaTo(phone, text){ const a = document.createElement("a"); a.href = `https://wa.me/${waPhone(phone)}?text=${encodeURIComponent(text)}`; a.target = "_blank"; a.rel = "noopener noreferrer"; document.body.appendChild(a); a.click(); a.remove(); }
function shareStatement(sid){ const s = staffById(sid); if(!s) return; openWaTo(s.phone, statementText(s)); }
/* the client's statement: what the job is worth, what they paid and when, what's left */
function clientStatementText(u){
  const cur = curName(), x = unitTotals(u.id), budget = num(u.budget), B = KP(u).budget;
  const pays = S.income.filter(i=>i.unitId===u.id).sort((a,b)=>(a.date||"").localeCompare(b.date||""));
  const L1 = [t("cstHead",{x:u.name}), u.client ? t("cstTo",{x:u.client}) : "", fdate(today()).replace(/<[^>]+>/g,""), ""];
  if(budget && B) L1.push(`${B[LI()]}: ${fmt(budget)} ${cur}`);
  if(pays.length){ L1.push(t("cstPaid")); pays.forEach(i=>L1.push(`• ${i.date}: ${fmt(num(i.amount))} ${cur}${i.note?" ("+i.note+")":""}`)); }
  L1.push("", `${t("cstTotalPaid")}: ${fmt(x.inc)} ${cur}`);
  if(budget) L1.push(`${t("cstLeft")}: ${fmt(Math.max(0,budget-x.inc))} ${cur}`);
  L1.push("", `— ${COMPANY&&COMPANY.name||""}`, "", t("sentWith"));
  return L1.filter((l,i,a)=>l!=="" || a[i-1]!=="").join("\n");
}
function shareClient(uid){ const u = unitById(uid); if(!u) return; openWaTo(u.clientPhone, clientStatementText(u)); }
/* ===== growth: bring your team in, tell another business owner ===== */
const SITE = "https://daftarapp.co";
async function copyText(txt, el){
  try{ await navigator.clipboard.writeText(txt); if(el){ const o = el.innerHTML; el.innerHTML = `${icon("check")}${t("copied")}`; setTimeout(()=>{ if(el.isConnected) el.innerHTML = o; }, 1800); } else toast(t("copied")); }
  catch(e){ toast(t("copyFail")); }
}
function openWa(text){ const a = document.createElement("a"); a.href = "https://wa.me/?text=" + encodeURIComponent(text); a.target = "_blank"; a.rel = "noopener noreferrer"; document.body.appendChild(a); a.click(); a.remove(); }
/* the owner's team: who's in, and a code to add someone (foreman, accountant, partner) */
async function teamSheet(){
  if(ROLE!=="owner"){ toast(t("onlyOwner")); return; }
  openSheet({title:t("teamAccess"), noSave:true, html:`<p class="sub">${t("teamIntro")}</p><div id="teamBox"><span class="hint">${t("loading")}</span></div>`});
  const { data, error } = window.DEMO_TEAM ? await window.DEMO_TEAM.list() : await sb.rpc("company_members");
  const box = document.getElementById("teamBox"); if(!box) return;
  if(error){ box.innerHTML = `<div class="alert warn">${icon("alert")}<span>${t("eGeneric")}</span></div>`; return; }
  const list = Array.isArray(data) ? data : [];
  const roles = ["manager","accountant","cashier","viewer"];
  box.innerHTML = `<div class="list">${list.map(m=>`<div class="row static memrow"><span class="avatar">${esc(initials(m.email))}</span><div class="m"><b class="ltr">${esc(m.email||"")}</b><span class="sub">${t(ROLE_L[m.role]||"roleMember")}</span>
      ${m.role==="owner"?"":`<div class="chiprow">${roles.map(r=>`<button type="button" class="chipbtn sm" data-act="setRole" data-id="${esc(m.user_id)}" data-r="${r}" aria-pressed="${m.role===r||(r==="manager"&&m.role==="member")}">${t(ROLE_L[r])}</button>`).join("")}</div>`}</div>
      ${m.role==="owner"?"":`<button type="button" class="btn sm ghost" data-act="rmMember" data-id="${esc(m.user_id)}">${t("remove")}</button>`}</div>`).join("")}</div><span class="hint">${t("roleHint")}</span>
    <div id="inviteBox">${S.lastInvite ? inviteCard(S.lastInvite) : `<button type="button" class="btn primary big" data-act="newInvite">${icon("plus")}${t("addPerson")}</button>`}</div>
    <span class="hint">${t("teamRules")}</span>`;
}
function inviteCard(code){
  const link = `${SITE}/app/?invite=${code}`;
  return `<div class="invite"><span class="label">${t("inviteCode")}</span><b class="code-big ltr">${esc(code.slice(0,4))}-${esc(code.slice(4))}</b>
    <span class="sub">${t("inviteValid")}</span>
    <div class="two"><button type="button" class="btn primary" data-act="sendInvite">${icon("send")}${t("sendWa")}</button><button type="button" class="btn" data-act="copyText" data-text="${esc(link)}">${icon("link")}${t("copyLink")}</button></div></div>`;
}
async function makeInvite(){
  const { data, error } = window.DEMO_TEAM ? await window.DEMO_TEAM.invite() : await sb.rpc("create_invite");
  if(error || !data || !data.code){ toast(/too many/i.test(String(error&&error.message)) ? t("eTooMany") : t("eGeneric")); return; }
  S.lastInvite = data.code; const box = document.getElementById("inviteBox"); if(box) box.innerHTML = inviteCard(data.code);
}
function sendInvite(){
  const c = S.lastInvite; if(!c) return;
  openWa(t("inviteMsg", {co:COMPANY&&COMPANY.name||"", code:`${c.slice(0,4)}-${c.slice(4)}`, link:`${SITE}/app/?invite=${c}`}));
}
/* word of mouth: one tap to tell another business owner */
async function shareApp(){
  const url = `${SITE}/get/?from=share`, text = t("shareMsg");
  if(navigator.share){ try{ await navigator.share({title:t("appName"), text, url}); if(window.dtrack) window.dtrack("copy_link"); return; }catch(e){ if(e && e.name==="AbortError") return; } }
  openWa(text + "\n" + url);
}

/* "try it with an example": a filled folder in one tap, so a new owner sees the point in seconds; removable in one tap */
const DEMO_COLS = ["units","staff","attendance","payments","expenses","income"];
const hasDemo = () => DEMO_COLS.some(c=>S[c].some(x=>x.demo));
async function demoLoad(el){
  if(el) el.disabled = true;
  const p = PRE(), uid = "demo-u-"+newId().slice(0,8), d0 = today();
  const days = [-2,-1,0].map(n=>addDays(d0,n)).filter(d=>!isOff(d) || d===d0);
  const ok = await save("units", uid, {demo:true, name:t("demoUnit",{x:p.unit[LI()][0]}), kind:ST().type, client:p.client?t("demoClient"):"", budget:p.budget?12000:0,
    status:"active", createdAt:Date.now(), startDate:addDays(d0,-2)}, true);
  if(!ok){ if(el) el.disabled = false; return; }
  const rt = p.pay==="day" ? "day" : p.pay==="week" ? "week" : "month", rate = rt==="day" ? 15 : rt==="week" ? 90 : 450;
  const people = [t("demoP1"), t("demoP2"), t("demoP3")];
  for(let i=0;i<people.length;i++){
    const sid = "demo-s"+i+"-"+uid.slice(7);
    await save("staff", sid, {demo:true, name:people[i], rateType:rt, rate, otRate:0, unitId:uid, active:true, createdAt:Date.now()+i, startDate:addDays(d0,-2)}, true);
    for(const d of days){ const s = staffById(sid), absent = i===2 && d===days[0];
      await save("attendance", d+"_"+sid, {demo:true, staffId:sid, date:d, unitId:uid, status:absent?"absent":"present", in:absent?"":ST().shiftIn, out:absent?"":(i===0?"19:00":ST().shiftOut), dayRate:dayRate(s,d), otRate:otRate(s,d), updatedAt:Date.now()}, true); }
  }
  await save("payments", "demo-p-"+uid.slice(7), {demo:true, staffId:"demo-s1-"+uid.slice(7), unitId:uid, kind:"advance", amount:20, date:d0, note:"", createdAt:Date.now()}, true);
  const ex = p.exp.slice(0,3), amts = [640, 120, 35];
  for(let i=0;i<ex.length;i++) await save("expenses", "demo-e"+i+"-"+uid.slice(7), {demo:true, unitId:uid, category:ex[i][0], amount:amts[i], date:days[Math.min(i,days.length-1)], item:"", supplier:"", payBy:"cash", files:[], createdAt:Date.now()+i}, true);
  await save("income", "demo-i-"+uid.slice(7), {demo:true, unitId:uid, category:p.inc[0][0], amount:2000, date:days[0], note:"", payBy:"transfer", files:[], createdAt:Date.now()}, true);
  S.uid = uid; S.view = "unit"; S.tab = "today"; S.date = d0; render(); toast(t("demoDone"));
}
async function demoClear(el){
  if(el && !armed(el, t("sure"))) return;
  for(const c of DEMO_COLS) for(const x of S[c].filter(r=>r.demo)) await remove(c, x.id);
  S.view = "home"; render(); toast(t("demoGone"));
}
/* ===== auth screens (one calm card) ===== */
function authShell(title, sub, form, foot=""){
  return `<div class="auth"><div class="auth-top"><span></span><button class="btn ghost sm" data-act="lang">${t("otherLang")}</button></div>
    <div class="auth-logo">${MARK}<b>${esc(t("appName"))}</b></div>
    <div class="auth-card"><h1 class="atitle">${title}</h1>${sub?`<p class="sub">${sub}</p>`:""}
      ${S.authMsg?`<div class="msg ${S.authMsgType||""}" role="status">${esc(S.authMsg)}</div>`:""}${form}</div>
    ${foot?`<div class="auth-foot">${foot}</div>`:""}
    <button class="help-link" data-act="support">${t("helpLogin")}</button></div>`;
}
const inp = (id,label,type,attrs="") => `<div class="field"><label for="${id}">${label}</label><input id="${id}" name="${id}" type="${type}" ${attrs}></div>`;
const pwInp = (id,label,auto) => `<div class="field"><label for="${id}">${label}</label><div class="pw"><input id="${id}" name="${id}" type="password" dir="ltr" autocomplete="${auto}" minlength="8" required><button type="button" class="pw-eye" data-act="eye" data-id="${id}" aria-label="${t("showPw")}">${t("showPw")}</button></div></div>`;
const selectF = (name,label,opts,val) => `<div class="field"><label for="${name}">${label}</label><select id="${name}" name="${name}">${opts.map(([v,l])=>`<option value="${esc(v)}" ${v===val?"selected":""}>${esc(l)}</option>`).join("")}</select></div>`;
const emailInp = () => inp("email",t("email"),"email",'autocomplete="email" inputmode="email" required dir="ltr"');
function authView(){
  const scr = S.screen;
  if(scr==="loading") return `<div class="splash">${MARK}<b>${esc(t("appName"))}</b></div>`;
  if(scr==="config") return `<div class="auth"><div class="auth-card"><b>${t("configMissing")}</b><p class="sub">${t("configMissingSub")}</p></div></div>`;
  if(scr==="signup") return authShell(S.invite ? t("joinTitle") : t("signup"), S.invite ? t("joinSub",{c:`<b class="ltr">${esc(S.invite)}</b>`}) : t("signupSub"),
    `<form data-form="signup" class="aform" novalidate>${S.invite ? `<input type="hidden" name="invite" value="${esc(S.invite)}">` : inp("company",t("companyName"),"text",'autocomplete="organization" required maxlength="80"')}
     ${emailInp()}${pwInp("password",t("pw8"),"new-password")}
     <button class="btn primary big" type="submit">${t("create")}</button>
     <p class="fine">${t("agree")} <a href="privacy.html" target="_blank" rel="noopener">${t("privacy")}</a></p></form>`,
    `${t("haveAccountQ")} <button class="linkbtn" data-act="goto" data-id="login">${t("login")}</button><br>${S.invite ? `<button class="linkbtn" data-act="dropInvite">${t("noInviteNew")}</button>` : `<button class="linkbtn" data-act="haveCode">${t("haveCode")}</button>`}`);
  if(scr==="code") return authShell(t("joinTitle"), t("codeEnterSub"),
    `<form data-form="entercode" class="aform" novalidate>${inp("code",t("inviteCode"),"text",'autocomplete="off" autocapitalize="characters" maxlength="12" dir="ltr" class="otp-in" required')}<button class="btn primary big" type="submit">${t("cont")}</button></form>`,
    `<button class="linkbtn" data-act="goto" data-id="signup">${t("backLogin")}</button>`);
  if(scr==="forgot") return authShell(t("forgot"), t("forgotSub"),
    `<form data-form="forgot" class="aform" novalidate>${emailInp()}<button class="btn primary big" type="submit">${t("sendCode")}</button></form>`,
    `<button class="linkbtn" data-act="goto" data-id="login">${t("backLogin")}</button>`);
  if(scr==="sent") return authShell(t("codeTitle"), t("codeSub",{e:`<b class="ltr">${esc(S.sentTo||"")}</b>`}),
    `<form data-form="otp" class="aform" novalidate><div class="field"><label for="otp">${t("codeLabel")}</label><input id="otp" name="otp" class="otp-in" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="one-time-code" maxlength="10" dir="ltr" required></div>
     <button class="btn primary big" type="submit">${t("codeGo")}</button></form>
     <p class="hint center">${t("codeTip")}</p>
     ${S.sentKind==="reset"?"":`<p class="hint center">${t("codeLink")}</p>`}
     <button class="btn" data-act="resend">${t("resend")}</button>`,
    `<button class="linkbtn" data-act="goto" data-id="login">${t("backLogin")}</button>`);
  if(scr==="gate") return gateView();
  if(scr==="reset") return authShell(t("newPw"), t("newPwSub"),
    `<form data-form="reset" class="aform" novalidate>${pwInp("password",t("pw8"),"new-password")}<button class="btn primary big" type="submit">${t("savePw")}</button></form>`);
  if(scr==="nocompany") return authShell(t("companyName"), t("lastStep"),
    `<form data-form="company" class="aform" novalidate>${inp("company",t("companyName"),"text",'required maxlength="80"')}<button class="btn primary big" type="submit">${t("cont")}</button></form>
     <div class="or"><span>${t("orJoin")}</span></div>
     <form data-form="joincode" class="aform" novalidate>${inp("code",t("inviteCode"),"text",'autocomplete="off" autocapitalize="characters" maxlength="12" dir="ltr" class="otp-in"')}<button class="btn big" type="submit">${t("joinBtn")}</button></form>`,
    `<button class="linkbtn" data-act="logout">${t("logout")}</button>`);
  if(scr==="onboard") return onboardView();
  return authShell(t("login"), t("loginSub"),
    `<form data-form="login" class="aform" novalidate>${emailInp()}${pwInp("password",t("password"),"current-password")}
     <button class="btn primary big" type="submit">${t("enter")}</button>
     <button type="button" class="linkbtn center" data-act="goto" data-id="forgot">${t("forgotQ")}</button></form>`,
    `${t("noAccountQ")} <button class="linkbtn" data-act="goto" data-id="signup">${t("signupShort")}</button>`);
}
/* first-run: choose your line of business */
function onboardView(){
  const sel = S.obType || "contracting";
  return `<div class="auth wide"><div class="auth-logo">${MARK}<b>${esc(t("appName"))}</b></div>
    <div class="auth-card"><h1 class="atitle">${t("obTitle")}</h1><p class="sub">${t("obSub")}</p>
    <div class="sector-grid">${TYPES.map(k=>`<button type="button" class="sector ${sel===k?"on":""}" data-act="obPick" data-id="${k}" aria-pressed="${sel===k}">${icon(P[k].icon)}<span>${esc(P[k].name[LI()])}</span></button>`).join("")}</div>
    ${selectF("obCur",t("currency"),curOptions(),S.obCur||C.DEFAULT_CURRENCY||"JOD")}
    <button class="btn primary big" data-act="obDone">${t("obGo")}</button></div></div>`;
}
function setMsg(m, type){
  S.authMsg = m; S.authMsgType = type||"err";
  const form = document.querySelector(".auth form[data-form]"); if(!form){ render(); return; }
  let el = form.parentNode.querySelector(".msg");
  if(!el){ el = document.createElement("div"); el.setAttribute("role","status"); form.parentNode.insertBefore(el, form); }
  el.className = "msg "+S.authMsgType; el.textContent = m;
}
function authError(e){ const m = String(e && e.message || "");
  if(/invalid login/i.test(m)) return t("eBadLogin");
  if(/not confirmed/i.test(m)) return t("eConfirm");
  if(/already registered|already exists/i.test(m)) return t("eExists");
  if(/rate limit|too many|security purposes/i.test(m)) return t("eRate");
  if(/error sending|smtp/i.test(m)) return t("eMailSend");
  if(/password/i.test(m) && /(weak|short|least|pwned|leaked)/i.test(m)) return t("eWeak");
  return t("eGeneric"); }
const validEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) && e.length<=254;
const baseUrl = () => C.APP_URL || (location.origin + location.pathname);
const newSettings = v => ({type:P[v.type]?v.type:"other", currency:CUR[v.currency]?v.currency:(C.DEFAULT_CURRENCY||"JOD"), lang:LANG, weekend:LANG==="en"&&!/^ar/i.test(navigator.language||"")?[6,0]:[5], shiftIn:"08:00", shiftOut:"17:00", payPeriod:(P[v.type]||P.other).pay==="week"?"week":"month"});
const normCode = c => String(c||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);
function setInvite(c){ S.invite = c || null; try{ c ? sessionStorage.setItem("invite", c) : sessionStorage.removeItem("invite"); }catch(e){} }
const FORMS = {
  async login(v){
    if(!validEmail(v.email) || !v.password) return setMsg(t("eFill"));
    const { error } = await sb.auth.signInWithPassword({email:v.email, password:v.password});
    if(error && /not confirmed/i.test(error.message||"")){
      // signed up but never typed the code: take them straight to the code screen with a fresh code
      S.sentTo = v.email; S.sentKind = "signup"; S.screen = "sent"; render();
      const r = await sb.auth.resend({type:"signup", email:v.email, options:{emailRedirectTo:baseUrl()}});
      r && r.error ? setMsg(authError(r.error)) : setMsg(t("eConfirmSent"), "info"); return;
    }
    if(error) setMsg(authError(error));
  },
  async signup(v){
    const code = normCode(v.invite);
    if(!code && (!v.company || v.company.length<2)) return setMsg(t("eName"));
    if(!validEmail(v.email)) return setMsg(t("eEmail"));
    if(v.password.length<8) return setMsg(t("ePw8"));
    const { data, error } = await sb.auth.signUp({email:v.email, password:v.password,
      options:{ data: code ? {invite_code:code} : {company_name:v.company.slice(0,80), company_settings:{lang:LANG, onboarded:false}}, emailRedirectTo: baseUrl() }});
    if(error) return setMsg(authError(error));
    if(!data.session){ S.sentTo = v.email; S.sentKind = "signup"; S.screen = "sent"; S.authMsg = ""; render(); }
  },
  async forgot(v){
    if(!validEmail(v.email)) return setMsg(t("eEmail"));
    const { error } = await sb.auth.resetPasswordForEmail(v.email, {redirectTo: baseUrl()});
    if(error) return setMsg(authError(error));
    S.sentTo = v.email; S.sentKind = "reset"; S.screen = "sent"; S.authMsg = ""; render();
  },
  async otp(v){
    const token = String(v.otp||"").replace(/\D/g,"");
    if(token.length<6) return setMsg(t("codeShort"));
    const rec = S.sentKind==="reset";
    if(rec) RECOVERING = true;
    const { error } = await sb.auth.verifyOtp({email:S.sentTo, token, type: rec ? "recovery" : "signup"});
    if(error){ if(rec) RECOVERING = false; return setMsg(t("codeBad")); }
    S.authMsg = "";
    if(rec){ S.screen = "reset"; render(); return; }
    await afterLogin();
  },
  async reset(v){
    if(v.password.length<8) return setMsg(t("ePw8"));
    const { error } = await sb.auth.updateUser({password:v.password});
    if(error) return setMsg(authError(error));
    toast(t("pwChanged")); S.authMsg = ""; RECOVERING = false; history.replaceState(null,"",location.pathname);
    if(BROWSER_RESET){ try{ await sb.auth.signOut(); }catch(e){} S.gateMsg = t("pwDoneBrowser"); S.screen = "gate"; render(); return; }
    await afterLogin();
  },
  async entercode(v){ const c = normCode(v.code); if(c.length!==8) return setMsg(t("eCode")); setInvite(c); S.screen = "signup"; S.authMsg = ""; render(); },
  async joincode(v){ const c = normCode(v.code); if(c.length!==8) return setMsg(t("eCode"));
    const { error } = await sb.rpc("join_company", {p_code:c}); if(error) return setMsg(/invalid/i.test(error.message||"") ? t("eCodeBad") : t("eGeneric"));
    setInvite(null); await afterLogin(); },
  async company(v){
    if(!v.company || v.company.length<2) return setMsg(t("eName"));
    const { error } = await sb.rpc("create_company", {p_name:v.company, p_phone:null, p_settings:{lang:LANG, onboarded:false}});
    if(error) return setMsg(t("eCreateCo"));
    await afterLogin();
  }
};
document.addEventListener("submit", async e=>{
  const f = e.target.closest("form[data-form]"); if(!f) return;
  e.preventDefault();
  const v = {}; new FormData(f).forEach((val,k)=>v[k]=String(val).trim());
  const pwEl = f.querySelector('[name="password"]'); if(pwEl) v.password = pwEl.value;
  const b = f.querySelector('[type="submit"]'); b.disabled = true; S.authMsg = "";
  try{ await FORMS[f.dataset.form](v); } finally { if(b.isConnected) b.disabled = false; }
});

/* ===== install gate: on phones Daftar only runs as the installed app ===== */
let RECOVERING = false, INSTALL_EVT = null, BROWSER_RESET = false;
const UA = navigator.userAgent || "";
const IS_IOS = /iPhone|iPad|iPod/.test(UA) || (navigator.platform==="MacIntel" && navigator.maxTouchPoints>1);
const IS_ANDROID = /Android/.test(UA);
const IN_APP_BROWSER = /Instagram|FBAN|FBAV|FB_IAB|musical_ly|BytedanceWebview|TikTok|Snapchat|WhatsApp/i.test(UA);
/* Daftar is used only as an installed app: phone home screen, the Android app, or a desktop app window.
   The Android app opens us with ?from=android_app (and an android-app:// referrer); we remember that for the session. */
const FROM_ANDROID_APP = (()=>{ try{ if(/from=android_app/.test(location.search) || /^android-app:\/\/co\.daftarapp\.app/.test(document.referrer)) sessionStorage.setItem("twa","1"); return sessionStorage.getItem("twa")==="1"; }catch(e){ return false; } })();
const IS_STANDALONE = () => ["standalone","fullscreen","minimal-ui","window-controls-overlay"].some(m=>window.matchMedia(`(display-mode: ${m})`).matches) || navigator.standalone === true || FROM_ANDROID_APP;
function needsGate(){
  if(window.Capacitor || window.DEMO_MODE || IS_STANDALONE()) return false;
  if(/type=recovery/.test(location.hash)) { BROWSER_RESET = true; return false; }
  return true;
}
window.addEventListener("beforeinstallprompt", e=>{ e.preventDefault(); INSTALL_EVT = e; const b = document.getElementById("gateInstall"); if(b) b.hidden = false; });
window.addEventListener("appinstalled", ()=>{ if(window.dtrack) window.dtrack("installed"); });
function gateView(){
  const share = `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-8"/></svg>`;
  const iosSafari = IS_IOS && /Safari/.test(UA) && !/CriOS|FxiOS|EdgiOS/.test(UA) && !IN_APP_BROWSER;
  let steps = "";
  if(IS_IOS) steps = `${!iosSafari?`<div class="msg warn">${t("gateSafari")}</div>`:""}<ol class="gate-steps"><li>${share}<span>${t("gateIos1")}</span></li><li><span>${t("gateIos2")}</span></li><li><span>${t("gateIos3")}</span></li></ol>`;
  else if(IS_ANDROID) steps = `${IN_APP_BROWSER?"":`<a class="btn primary big" href="/download/daftar.apk" id="gateApk" hidden download>${t("gateApk")}</a>`}<button class="btn primary big" id="gateInstall" data-act="gateInstall" ${INSTALL_EVT?"":"hidden"}>${t("gateInstall")}</button><ol class="gate-steps"><li><span>${t("gateAnd1")}</span></li><li><span>${t("gateAnd2")}</span></li></ol>`;
  else { const canInstall = /Chrome|Edg\//.test(UA) && !/OPR\//.test(UA), mac = /Macintosh/.test(UA), safari = /Safari/.test(UA) && !/Chrome|Edg\//.test(UA);
    steps = `<button class="btn primary big" id="gateInstall" data-act="gateInstall" ${INSTALL_EVT?"":"hidden"}>${t("gateInstall")}</button>
      ${canInstall ? `<ol class="gate-steps"><li><span>${t("gatePc1")}</span></li><li><span>${t("gatePc2")}</span></li></ol>` : mac && safari ? `<ol class="gate-steps"><li><span>${t("gateMac1")}</span></li><li><span>${t("gatePc2")}</span></li></ol>` : `<div class="msg warn">${t("gatePcBrowser")}</div>`}`; }
  return `<div class="auth"><div class="auth-top"><span></span><button class="btn ghost sm" data-act="lang">${t("otherLang")}</button></div>
    <div class="auth-logo">${MARK}<b>${esc(t("appName"))}</b></div>
    <div class="auth-card"><h1 class="atitle">${t("gateTitle")}</h1><p class="sub">${S.gateMsg || (S.gateDone?t("gateDone"):t("gateSub"))}</p>
      ${IN_APP_BROWSER?`<div class="msg warn">${t("gateInApp")}</div>`:""}${S.invite?`<div class="msg info">${t("gateKeepCode",{c:`<b class="ltr code-big">${esc(S.invite)}</b>`})}</div>`:""}${steps}
      <a class="btn big" href="../get/#how-${IS_IOS?"iphone":IS_ANDROID?"android":"pc"}">${t("gateHow")}</a></div>
    </div>`;
}
/* the gate offers the Android app file once one has been published */
function gateApkCheck(){ if(!IS_ANDROID) return; fetch("/download/android.json",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(j=>{ const a = document.getElementById("gateApk"); if(j && j.bytes && a) a.hidden = false; }).catch(()=>{}); }

/* ===== session ===== */
let loggingIn = false;
async function afterLogin(){ if(loggingIn) return; loggingIn = true; try{ await afterLoginInner(); } finally { loggingIn = false; } }
async function afterLoginInner(){
  const { data:{ user } } = await sb.auth.getUser();
  if(!user){ S.screen = "login"; render(); return; }
  USER = user;
  let { data:mem } = await sb.from("members").select("company_id,role").maybeSingle();
  if(!mem){
    const meta = user.user_metadata || {}, code = normCode(meta.invite_code || S.invite);
    if(code){
      const j = await sb.rpc("join_company", {p_code:code});
      if(!j.error){ setInvite(null); ({ data:mem } = await sb.from("members").select("company_id,role").maybeSingle()); }
      else { S.authMsg = t("eCodeBad"); S.authMsgType = "err"; }
    }
    if(!mem && meta.company_name){
      const r = await sb.rpc("create_company", {p_name:meta.company_name, p_phone:meta.company_phone||null, p_settings:meta.company_settings||{}});
      if(!r.error) ({ data:mem } = await sb.from("members").select("company_id,role").maybeSingle());
    }
  }
  if(!mem){ S.screen = "nocompany"; render(); return; }
  CID = mem.company_id; ROLE = mem.role; v32LoadPerm();
  const { data:comp } = await sb.from("companies").select("id,name,phone,settings").eq("id",CID).maybeSingle();
  COMPANY = comp || {name:"", settings:{}};
  if(COMPANY.settings && (COMPANY.settings.lang==="ar"||COMPANY.settings.lang==="en") && !lsGet("langChosen",false)) LANG = COMPANY.settings.lang;
  S.period = ST().payPeriod || PRE().pay; if(S.period!=="month") S.period = "week";
  S.date = today(); S.pstart = periodStartFor(S.date); S.view = "home";
  const st = COMPANY.settings || {};
  if(ROLE==="owner" && (st.onboarded===false || (!st.type && st.onboarded!==true))){ S.screen = "onboard"; S.obType = st.type || "contracting"; S.obCur = st.currency || C.DEFAULT_CURRENCY || "JOD"; render(); return; }
  S.screen = "app"; S.ready = false; render();
  if(await loadAll()){ subscribe(); render(); loadMyTickets(); if(typeof pushResync==="function") pushResync(); }
}
async function logout(){
  if(channel) sb.removeChannel(channel); clearInterval(refreshT);
  try{ if(typeof pushCurrent==="function"){ const ps = await pushCurrent(); if(ps) await sb.rpc("push_unsubscribe", {p_endpoint:ps.endpoint}); } }catch(e){}   // a signed-out phone gets no company news
  await sb.auth.signOut();
  CID = USER = COMPANY = ROLE = null; COLS.forEach(c=>S[c]=[]); S.ready = false; S.view = "home"; S.screen = "login"; S.authMsg = "";
  S.chat = {open:false, mode:"ai", msgs:[], busy:false, tickets:null, tid:null, unread:false}; chatEl.hidden = true;
  closeSheet(); render();
}
function accountSheet(){
  openSheet({title:t("account"), noSave:true, html:`
    <div class="acct"><span class="avatar lg">${esc(initials(COMPANY&&COMPANY.name))}</span><div class="col"><b>${esc(COMPANY&&COMPANY.name||"")}</b><span class="sub ltr">${esc(USER&&USER.email||"")}</span><span class="sub">${icon(PRE().icon)} ${esc(PRE().name[LI()])}</span></div></div>
    <div class="menu">
    ${ROLE==="owner"?`<button type="button" class="mi" data-act="settings">${icon("gear")}${t("settings")}</button><button type="button" class="mi" data-act="team">${icon("users")}${t("teamAccess")}</button>`:""}
    <button type="button" class="mi" data-act="push">${icon("bell")}${t("pushT")}</button>
    ${canWrite("items")?`<button type="button" class="mi" data-act="move">${icon("upload")}${t("mv")}</button>`:""}
    <button type="button" class="mi" data-act="recurring">${icon("repeat")}${t("recT")}</button>
    <button type="button" class="mi" data-act="shareApp">${icon("send")}${t("shareApp")}</button>
    <button type="button" class="mi" data-act="changePw">${icon("key")}${t("changePw")}</button>
    <button type="button" class="mi" data-act="support">${icon("chat")}${t("navSupport")}</button>
    <button type="button" class="mi" data-act="exportXls">${icon("wallet")}${t("exportXls")}</button>
    <button type="button" class="mi" data-act="exportAll">${icon("wallet")}${t("exportAll")}</button>
    ${ROLE==="owner"?`<button type="button" class="mi" data-act="activity">${icon("clock")}${t("activity")}</button>`:""}
    <a class="mi" href="privacy.html" target="_blank" rel="noopener">${icon("shield")}${t("privacy")}</a>
    <button type="button" class="mi" data-act="logout">${icon("logout")}${t("logout")}</button></div>
    ${ROLE==="owner"?`<button type="button" class="linkbtn danger-link" data-act="deleteAcct">${t("delAcct")}</button>`:""}`});
}
function deleteSheet(){
  openSheet({title:t("delAcct"), saveLabel:t("delForever"),
    html:`<div class="alert bad">${icon("alert")}<span>${t("delWarn")}</span></div>`,
    fields:[{name:"confirm",label:t("delType",{x:esc(COMPANY.name)}),value:"",max:80}],
    submit: async v=>{
      if(v.confirm!==COMPANY.name){ toast(t("delMismatch")); return false; }
      const { error } = await sb.rpc("delete_my_account", {p_confirm:v.confirm});
      if(error){ toast(t("eGeneric")); return false; }
      try{ await purgeAllFiles(); }catch(e){}
      try{ localStorage.removeItem("chat_"+CID); }catch(e){}
      await logout(); toast(t("delDone")); return true;
    }});
}
function changePwSheet(){
  openSheet({title:t("changePw"),
    fields:[{name:"pw1",label:t("pw8"),type:"password"},{name:"pw2",label:t("pwAgain"),type:"password"}],
    submit: async ()=>{
      const a = document.getElementById("f_pw1").value, b = document.getElementById("f_pw2").value;
      if(a.length<8){ toast(t("ePw8")); return false; } if(a!==b){ toast(t("ePwMatch")); return false; }
      const { error } = await sb.auth.updateUser({password:a}); if(error){ toast(authError(error)); return false; }
      toast(t("pwChanged")); return true;
    }});
}

document.addEventListener("input", e=>{ if(e.target.id==="f_rate") rateHint();
  if(e.target.id==="whoq"){ const q = e.target.value.trim().toLowerCase(); document.querySelectorAll("#wholist .row").forEach(r=>r.hidden = !!q && !r.dataset.n.includes(q)); }
  if(e.target.id==="mq"){ S.mq = e.target.value; const pos = e.target.selectionStart; render(); const el = document.getElementById("mq"); if(el){ el.focus(); try{ el.setSelectionRange(pos,pos); }catch(_){} } } });

/* ===== actions ===== */
function armed(el, label){ if(el.dataset.armed==="1") return true; el.dataset.orig = el.textContent; el.dataset.armed = "1"; el.classList.add("armed"); el.textContent = label;
  setTimeout(()=>{ if(el.isConnected && el.dataset.armed==="1"){ el.dataset.armed = ""; el.classList.remove("armed"); el.textContent = el.dataset.orig; } }, 4000); return false; }
const A = {
  go: id => { S.view = id; if(id==="team"||id==="units"){ S.pstart = periodStartFor(today()); } scrollTo(0,0); render(); },
  home: () => A.go("home"),
  openUnit: id => { S.uid=id; S.view="unit"; S.tab="today"; S.date = today(); S.pstart = periodStartFor(S.date); scrollTo(0,0); render(); },
  newUnit: () => unitForm(), editUnit: () => unitForm(unitById(S.uid)),
  day: id => { if(id==="0") S.date = today(); else { const n = Number(id); S.date = addDays(S.date,n); for(let i=0;i<7 && isOff(S.date) && S.date!==today();i++) S.date = addDays(S.date,n); }
    S.pstart = periodStartFor(S.date); render(); },
  period: id => { S.period = id==="month" ? "month" : "week"; S.pstart = periodStartFor(S.view==="unit"?S.date:today()); render(); },
  pnav: id => { const n = Number(id); S.pstart = S.period==="month" ? addMonths(S.pstart,n) : addDays(S.pstart,7*n); render(); },
  mnav: id => { S.mmonth = addMonths(S.mmonth||monthStartOf(today()), Number(id)); render(); },
  mfilter: id => { S.mfilter = id; render(); },
  tab: id => { S.tab=id; render(); },
  addStaff: () => staffForm(), editStaff: id => staffForm(staffById(id)),
  moveHere: async id => { const s = staffById(id); if(!s) return; if(await save("staff",s.id,{...strip(s),unitId:S.uid})){ closeSheet(); toast(t("moved",{x:s.name})); } },
  mark: (id,el) => attSave(id, S.date, el.dataset.s, null, null, S.uid),
  allCame: async (id,el) => { el.disabled = true; for(const s of unitStaff(S.uid)) if(!attOf(s.id,S.date)){ if(!await attSave(s.id,S.date,"present",null,null,S.uid)) break; } toast(t("allMarked")); },
  times: id => timesForm(id),
  advance: id => payForm(null,{staffId:id, kind:"advance"}),
  editPay: id => payForm(S.payments.find(x=>x.id===id)),
  payRest: id => { const s = staffById(id), end = periodEnd(), k = account(s,S.pstart,end);
    payForm(null,{staffId:id, kind:"salary", amount:k.remaining, date: today()>=S.pstart && today()<=end ? today() : lastWorkDay(S.pstart,end)}); },
  newExp: () => moneyForm("exp"), editExp: id => moneyForm("exp", S.expenses.find(x=>x.id===id)),
  newInc: () => moneyForm("inc"), editInc: id => { const x = S.income.find(r=>r.id===id); if(x && x.trip) tripForm(x); else moneyForm("inc", x); },
  quick: () => quickSheet(),
  q: id => { closeSheet(); if(id==="trip") tripForm(null); else if(id==="adv") pickStaff("adv"); else if(id==="att") pickUnit("att"); else moneyForm(id==="inc"?"inc":"exp"); },
  // per-folder categories
  unitCats: id => unitCatsSheet(unitById(S.uid), id==="inc"?"inc":"exp"),
  catDel: async id => { const u = unitById(S.uid), kind = S.catKind||"exp", cur = unitCats(u, kind).map(p=>p[0]); if(cur.length<=1){ toast(t("eCatLast")); return; }
    cur.splice(Number(id),1); if(await save("units", u.id, {...strip(u), [kind==="exp"?"expCats":"incCats"]:cur}, true)) unitCatsSheet(unitById(u.id), kind); },
  catReset: async id => { const u = unitById(S.uid), kind = id==="inc"?"inc":"exp", d = strip(u); delete d[kind==="exp"?"expCats":"incCats"]; if(await save("units", u.id, d, true)) unitCatsSheet(unitById(u.id), kind); },
  quickCat: (id, el) => { if(document.getElementById("qcat")) return; el.insertAdjacentHTML("afterend", `<div class="inlineadd"><input id="qcat" maxlength="40" placeholder="${esc(t("newCat"))}"><button type="button" class="btn sm primary" data-act="quickCatSave" data-id="${id}">${t("add")}</button></div>`); document.getElementById("qcat").focus(); },
  quickCatSave: async id => { const kind = id==="inc"?"inc":"exp", inp = document.getElementById("qcat"), k = catKey(inp && inp.value); if(!k){ toast(t("eCatName")); return; }
    const sel = document.querySelector('#sheetBody [name="unitId"]'), u = unitById(sel ? sel.value : S.uid); if(!u){ toast(tv("eUnitPick")); return; }
    const cur = unitCats(u, kind).map(p=>p[0]);
    if(!cur.includes(k)){ const next = [...cur.filter(x=>x!=="أخرى"), k, ...(cur.includes("أخرى")?["أخرى"]:[])].slice(0,40); if(!await save("units", u.id, {...strip(u), [kind==="exp"?"expCats":"incCats"]:next}, true)) return; }
    refreshCatChips(kind); const r = [...document.querySelectorAll('#sheetBody [name="category"]')].find(x=>x.value===k); if(r) r.checked = true; inp.closest(".inlineadd").remove(); toast(t("catAdded",{x:k})); },
  // attachments
  attView: id => FILES.view(FILES.keep[Number(id)]), attNewView: id => { const f = FILES.add[Number(id)]; if(f) lightbox(f.url, f.name); },
  attDrop: id => { const f = FILES.keep.splice(Number(id),1)[0]; if(f) FILES.drop.push(f); FILES.refresh(); },
  attDropNew: id => { const f = FILES.add.splice(Number(id),1)[0]; if(f && f.url) URL.revokeObjectURL(f.url); FILES.refresh(); },
  lbClose: () => { const lb = document.getElementById("lightbox"); if(lb){ lb.hidden = true; lb.innerHTML = ""; } },
  // taxi & delivery
  haveCode: () => { S.screen = "code"; S.authMsg = ""; render(); }, dropInvite: () => { setInvite(null); render(); },
  team: () => { closeSheet(); teamSheet(); }, newInvite: () => makeInvite(), shareApp: () => { closeSheet(); shareApp(); },
  sendInvite: () => sendInvite(), copyText: (id, el) => copyText(el.dataset.text, el),
  rmMember: async (id, el) => { if(!armed(el, t("sure"))) return; const { error } = await sb.rpc("remove_member", {p_user:id}); if(error){ toast(t("eGeneric")); return; } toast(t("memberRemoved")); teamSheet(); },
  openUnitClose: id => { closeSheet(); A.openUnit(id); }, advFor: id => { closeSheet(); payForm(null,{staffId:id, kind:"advance"}); },
  newTrip: () => tripForm(null), tripOn: id => tripForm(null, {platform:id}), editTrip: id => tripForm(S.income.find(x=>x.id===id)),
  shiftStart: () => shiftForm(unitById(S.uid), "start"), shiftEnd: () => shiftForm(unitById(S.uid), "end"), shiftEdit: () => shiftForm(unitById(S.uid), "edit"),
  drvFuel: () => moneyForm("exp", null, {category:"بنزين"}),
  closeUnit: async (id,el) => { if(!armed(el,t("sure"))) return; const u = unitById(S.uid); if(await save("units",u.id,{...strip(u),status:"closed",closedAt:today()})) toast(t("closed")); },
  reopen: async () => { const u = unitById(S.uid); await save("units",u.id,{...strip(u),status:"active",closedAt:null}); },
  closeSheet: () => closeSheet(),
  sheetDel: async (id,el) => { if(!onDelete) return; if(!armed(el,t("sure"))) return; el.disabled = true; const ok = await onDelete.run(); if(ok!==false) closeSheet(); else el.disabled = false; },
  lang: () => { lsSet("langChosen", true); setLang(LANG==="en"?"ar":"en"); },
  goto: id => { S.screen = id; S.authMsg = ""; render(); },
  logout: () => logout(), account: () => accountSheet(),
  settings: () => { closeSheet(); settingsSheet(); }, changePw: () => { closeSheet(); changePwSheet(); },

  eye: id => { const i = document.getElementById(id); if(!i) return; const show = i.type==="password"; i.type = show ? "text" : "password"; const b = document.querySelector(`[data-act="eye"][data-id="${id}"]`); if(b) b.textContent = show ? t("hidePw") : t("showPw"); },
  gateInstall: async () => { if(window.dtrack) window.dtrack("install_click"); if(!INSTALL_EVT) return; INSTALL_EVT.prompt(); try{ await INSTALL_EVT.userChoice; }catch(e){} INSTALL_EVT = null; render(); },
  resend: async (id, el) => { el.disabled = true;
    const r = S.sentKind==="signup" ? await sb.auth.resend({type:"signup", email:S.sentTo, options:{emailRedirectTo:baseUrl()}}) : await sb.auth.resetPasswordForEmail(S.sentTo, {redirectTo:baseUrl()});
    toast(r && r.error ? authError(r.error) : t("resent")); setTimeout(()=>{ if(el.isConnected) el.disabled = false; }, 30000); },
  obPick: id => { S.obType = id; const c = document.getElementById("obCur"); if(c) S.obCur = c.value; render(); },
  obDone: async (id, el) => { el.disabled = true; const c = document.getElementById("obCur"); S.obCur = c ? c.value : S.obCur;
    const settings = {...newSettings({type:S.obType, currency:S.obCur}), ...(COMPANY.settings||{}), type:S.obType, currency:S.obCur, payPeriod:(P[S.obType]||P.other).pay==="week"?"week":"month", onboarded:true};
    const { error } = await sb.from("companies").update({settings}).eq("id",CID);
    if(error){ el.disabled = false; toast(t("eGeneric")); return; }
    COMPANY.settings = settings; S.period = settings.payPeriod; S.pstart = periodStartFor(today());
    S.screen = "app"; S.ready = false; render(); if(await loadAll()){ subscribe(); render(); loadMyTickets(); } },
  deleteAcct: () => { closeSheet(); deleteSheet(); },
  openFirst: () => { const u = activeUnits()[0]; if(u) A.openUnit(u.id); },
  exportAll: () => { closeSheet(); exportMoney(true); },
  exportMonth: () => exportMoney(false), exportPayroll: () => exportPayroll(),
  shareWa: id => shareStatement(id), shareClient: id => shareClient(id), demoLoad: (id, el) => demoLoad(el), demoClear: (id, el) => demoClear(el), printReport: () => window.print(),
  // support
  support: () => { closeSheet(); openChat(); }, closeChat: () => closeChat(),
  supTopic: id => { const i = document.getElementById("nt_msg"); if(i){ i.value = t(id+"Text"); i.focus(); } },
  chatMode: id => { S.chat.mode = id; S.chat.tid = null; if(id==="tickets"){ markTicketsSeen(); loadMyTickets(); } renderChat(); },
  openTicket: id => { S.chat.mode = "tickets"; S.chat.tid = id; markTicketsSeen(); renderChat(); }, ticketBack: () => { S.chat.tid = null; renderChat(); },
};
document.addEventListener("click", e=>{ const el = e.target.closest("[data-act]"); if(!el) return; const f = A[el.dataset.act]; if(f){ e.preventDefault(); f(el.dataset.id, el); } });
document.addEventListener("change", e=>{
  const n = e.target.name;
  if(n==="qin"){ document.getElementById("f_in").value = e.target.value; tprev(); }
  else if(n==="qout"){ document.getElementById("f_out").value = e.target.value; tprev(); }
  else if(n==="in"||n==="out"){ ["qin","qout"].forEach(q=>document.querySelectorAll(`[name="${q}"]`).forEach(r=>r.checked = r.value===document.getElementById(q==="qin"?"f_in":"f_out").value)); tprev(); }
  else if(n==="rateType") rateHint();
  else if(n==="ukind"){ const v = vals(); const u = S.unitFormId ? unitById(S.unitFormId) : null;
    const comm = {}; Object.keys(v).filter(k=>k.startsWith("comm_")).forEach(k=>comm[k.slice(5)] = v[k]);
    unitForm(u, {name:v.name, kind:v.ukind, client:v.client, budget:v.budget, recurAmount:v.recurAmount, recurDay:v.recurDay, location:v.location, clientPhone:v.clientPhone, comm}); }
  else if(n==="unitId" && e.target.closest("#sheetBody") && document.querySelector('#sheetBody [name="category"]')){ refreshCatChips(S.mkind==="inc" ? "inc" : "exp"); }
});
document.addEventListener("keydown", e=>{ if(e.key==="Escape"){ const lb = document.getElementById("lightbox"); if(lb && !lb.hidden){ A.lbClose(); return; } if(!document.getElementById("sheet").hidden) closeSheet(); else if(S.chat.open) closeChat(); } });

/* ===== start ===== */
try{ const q = new URLSearchParams(location.search), c = normCode(q.get("invite")); if(c.length===8){ setInvite(c); history.replaceState(null,"",location.pathname); } else { const k = sessionStorage.getItem("invite"); if(k) S.invite = k; } }catch(e){}
// never run inside someone else's frame (clickjacking): GitHub Pages can't send X-Frame-Options, so we check here
if(window.top !== window.self && !window.DEMO_MODE){ try{ window.top.location.replace(location.href); }catch(e){ document.documentElement.innerHTML = ""; throw new Error("framed"); } }
S.date = today(); S.pstart = today();
if("serviceWorker" in navigator && location.protocol==="https:" && !window.Capacitor && !window.DEMO_MODE) navigator.serviceWorker.register("sw.js").catch(()=>{});
(async ()=>{
  applyDir();
  if(!C.SUPABASE_URL || !C.SUPABASE_ANON_KEY || /YOUR-/.test(C.SUPABASE_URL+C.SUPABASE_ANON_KEY)){ S.screen = "config"; render(); return; }
  if(needsGate()){
    // an old e-mail link opened in the browser: don't sign the browser in, send them back to the app
    if(/access_token|type=signup|type=recovery|error_description/.test(location.hash)){ S.gateDone = true; history.replaceState(null,"",location.pathname); }
    S.screen = "gate"; render(); gateApkCheck(); return;
  }
  // Inside the iPhone app the browser's shared lock can stay stuck after the sign-in sheet closes, which froze
  // sign-in until the app was sent to the background. One page = one app there, so a simple in-page queue does the job.
  const nativeIOS = !!(window.Capacitor && typeof window.Capacitor.getPlatform === "function" && window.Capacitor.getPlatform() === "ios");
  const pageLock = (() => { let tail = Promise.resolve(); return (name, timeout, fn) => { const run = tail.then(() => fn(), () => fn()); tail = run.catch(() => {}); return run; }; })();
  sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY, {auth:Object.assign({persistSession:true, autoRefreshToken:true, detectSessionInUrl:true, flowType:"implicit"}, nativeIOS ? {lock:pageLock} : {})});
  RECOVERING = /type=recovery/.test(location.hash);
  sb.auth.onAuthStateChange((event)=>{
    if(event==="PASSWORD_RECOVERY"){ RECOVERING = true; S.screen = "reset"; S.authMsg = ""; render(); return; }
    if(event==="SIGNED_IN" && !RECOVERING && S.screen!=="app") setTimeout(afterLogin, 0);
    if(event==="SIGNED_OUT"){ if(BROWSER_RESET){ S.screen = "gate"; render(); return; } S.screen = "login"; render(); }
  });
  const { data:{ session } } = await sb.auth.getSession();
  if(RECOVERING && session){ S.screen = "reset"; render(); return; }
  if(session) await afterLogin(); else if(S.screen==="loading"){ S.screen = S.invite ? "signup" : "login"; render(); }
})();
/* =====================================================================
   Sales & purchases: customers / suppliers, items, invoices with tax,
   receipts & payments, cheques, statements, VAT & receivables reports.
   Lives under the "money" tab as sub-pages, so the bottom bar stays the same.
   ===================================================================== */
Object.assign(L, {
  bkMoves:["الحركات","Moves"], bkInv:["الفواتير","Invoices"], bkParties:["العملاء","Contacts"], bkCheques:["الشيكات","Cheques"], bkReports:["التقارير","Reports"],
  bkMoneyT:["الحسابات","Accounts"],
  // invoice types
  itSale:["فاتورة بيع","Sales invoice"], itPurchase:["فاتورة شراء","Purchase bill"], itSaleRet:["مرتجع مبيعات","Sales return"], itPurRet:["مرتجع مشتريات","Purchase return"], itQuote:["عرض سعر","Quotation"],
  itSales:["المبيعات","Sales"], itPurchases:["المشتريات","Purchases"], itQuotes:["عروض وطلبات","Quotes & orders"], itPO:["طلب شراء","Purchase order"], stPO:["طلب شراء","Order"], stDone:["تحوّل لفاتورة","Converted"], newQuote:["عرض سعر جديد","New quote"], newPO:["طلب شراء جديد","New purchase order"], poToInv:["وصلت البضاعة: حوّله لفاتورة شراء","Goods arrived: make a purchase bill"], itReturns:["المرتجعات","Returns"],
  newSale:["فاتورة بيع","Sales invoice"], newPurchase:["فاتورة شراء","Purchase bill"],
  // parties
  pCustomer:["زبون","Customer"], pSupplier:["مورّد","Supplier"], pBoth:["زبون ومورّد","Both"], pCustomers:["الزباين","Customers"], pSuppliers:["الموردين","Suppliers"],
  pNew:["زبون أو مورّد جديد","New contact"], pName:["الاسم","Name"], pKind:["مين هو؟","Who is it?"], pPhone:["رقم الجوال","Mobile"], pTaxNo:["الرقم الضريبي","Tax number"],
  pAddr:["العنوان","Address"], pOpen:["رصيد افتتاحي","Opening balance"], pOpenHint:["إذا عليه مصاري قبل ما تبلش بدفتر اكتبها موجب، وإذا إلو عندك اكتبها بالسالب.","If they owed you before Daftar, enter it positive; if you owed them, negative."],
  pLimit:["سقف الدين","Credit limit"], eParty:["اختار الزبون أو المورّد","Pick a customer or supplier"], ePartyName:["اكتب الاسم","Enter a name"],
  owesUs:["عليه إلنا","Owes us"], weOwe:["إلو علينا","We owe"], settledP:["مسكّر","Settled"], noParties:["لسا ما في زباين ولا موردين.","No customers or suppliers yet."],
  noPartiesSub:["ضيفهم مرة وحدة، وبعدها كل فاتورة وكل دفعة بتنحسب على حسابهم لحالها.","Add them once and every invoice and payment lands on their account automatically."],
  statement:["كشف حساب","Statement"], stOpen:["رصيد أول المدة","Opening balance"], stBal:["الرصيد","Balance"], stDebit:["مدين","Debit"], stCredit:["دائن","Credit"],
  stShare:["ابعت الكشف واتساب","Send statement on WhatsApp"], stPrint:["اطبع الكشف","Print statement"], stAll:["كل الفترات","All time"],
  overLimit:["تعدّى سقف الدين ({x})","Over credit limit ({x})"],
  // items
  items:["الأصناف والخدمات","Items & services"], itemNew:["صنف جديد","New item"], itemName:["اسم الصنف أو الخدمة","Item or service name"], itemPrice:["سعر البيع","Sale price"], itemCost:["سعر الشراء","Cost price"],
  itemUnit:["الوحدة","Unit"], itemUnitPh:["قطعة، متر، كيلو، ساعة…","piece, metre, kg, hour…"], itemSku:["الكود (اختياري)","Code (optional)"], noItems:["ما في أصناف. بتقدر تكتب أي صنف جوّا الفاتورة وبينحفظ لحاله.","No items yet. Type any item on an invoice and it's saved for next time."],
  // invoice form
  invParty:["الزبون","Customer"], invSupplier:["المورّد","Supplier"], invDate:["تاريخ الفاتورة","Invoice date"], invDue:["الدفع","Payment"], dueCash:["نقدي","Cash"], dueDays:["بعد {n} يوم","{n} days"],
  invLines:["الأصناف","Items"], lnItem:["الصنف","Item"], lnQty:["الكمية","Qty"], lnPrice:["السعر","Price"], lnTax:["الضريبة","Tax"], lnDisc:["خصم","Disc."], addLine:["سطر جديد","Add line"],
  incTax:["الأسعار شاملة الضريبة","Prices include tax"], invDiscount:["خصم على الفاتورة","Invoice discount"], invNotes:["ملاحظات تطلع على الفاتورة","Notes printed on the invoice"],
  supInvNo:["رقم فاتورة المورّد","Supplier's bill number"], forUnitOpt:["على أي مشروع؟ (اختياري)","For which project? (optional)"],
  subTotal:["المجموع قبل الضريبة","Subtotal"], taxTotal:["الضريبة","Tax"], discountL:["الخصم","Discount"], grandTotal:["المجموع","Total"], paidNow:["انقبض هلأ","Paid now"], paidNowP:["ندفع هلأ","Paid now"],
  eLines:["ضيف صنف واحد عالأقل بسعر","Add at least one item with a price"], invSaved:["انحفظت {x} رقم {n}","{x} {n} saved"],
  taxExempt:["معفى","Exempt"],
  // invoice view
  invNoS:["رقم","No."], status:["الحالة","Status"], chWeek:["مستحق خلال أسبوع","Due within a week"], stPaid:["مدفوعة","Paid"], stPartial:["مدفوعة جزئياً","Part paid"], stUnpaid:["مش مدفوعة","Unpaid"], stOverdue:["متأخرة","Overdue"], stQuote:["عرض سعر","Quote"],
  remainingL:["الباقي","Balance due"], paidL:["المدفوع","Paid"], recordPay:["سجّل دفعة","Record payment"], printInv:["اطبع / PDF","Print / PDF"], shareInv:["ابعت واتساب","Send on WhatsApp"],
  toInvoice:["حوّله لفاتورة","Convert to invoice"], makeReturn:["اعمل مرتجع","Make a return"], dupInv:["نسخة جديدة","Duplicate"], editInv:["عدّل","Edit"],
  payments_:["الدفعات","Payments"], noInvoices:["لسا ما في فواتير.","No invoices yet."], noInvoicesSub:["اعمل أول فاتورة بدقيقة: اختار الزبون، اكتب الأصناف، والضريبة بتنحسب لحالها.","Make your first invoice in a minute: pick the customer, type the items, tax is worked out for you."],
  invSearch:["ابحث برقم الفاتورة أو الاسم…","Search by number or name…"], thanksInv:["شكراً لتعاملكم معنا","Thank you for your business"], taxNoL:["الرقم الضريبي","Tax No."], billTo:["إلى","Bill to"],
  dueOnL:["تاريخ الاستحقاق","Due date"], waInv:["{type} رقم {n}\nمن: {co}\nالتاريخ: {d}\n\n{lines}\n\nالمجموع: {t}{paid}\n\n{foot}","{type} {n}\nFrom: {co}\nDate: {d}\n\n{lines}\n\nTotal: {t}{paid}\n\n{foot}"],
  waLeft:["\nالمدفوع: {p}\nالباقي: {r}","\nPaid: {p}\nBalance due: {r}"],
  // vouchers
  vReceipt:["سند قبض","Receipt"], vPayment:["سند صرف","Payment"], vNewR:["قبضنا من زبون","Received from customer"], vNewP:["دفعنا لمورّد","Paid a supplier"],
  vAmount:["المبلغ","Amount"], vMethod:["طريقة الدفع","Method"], vForInv:["عن أي فاتورة؟","For which invoice?"], vNoInv:["على الحساب","On account"], vSaved:["انحفظ {x}: {a}","{x} saved: {a}"],
  vVoid:["ملغي (شيك راجع)","Void (bounced cheque)"],
  // cheques
  chIn:["شيكات واردة","Received cheques"], chOut:["شيكات صادرة","Issued cheques"], chNo:["رقم الشيك","Cheque no."], chBank:["البنك","Bank"], chDue:["تاريخ الاستحقاق","Due date"],
  chPending:["بالدرج","Pending"], chDeposited:["مودع بالبنك","Deposited"], chCleared:["انصرف","Cleared"], chBounced:["راجع","Bounced"], chHanded:["مسلّم للمورّد","Handed over"],
  chMarkDep:["أودعته بالبنك","Deposited"], chMarkClr:["انصرف","Cleared"], chMarkBnc:["رجع","Bounced"], noCheques:["ما في شيكات.","No cheques."],
  chBouncedToast:["انلغى القبض وارجع المبلغ على حساب {x}","Receipt voided; amount is back on {x}'s account"], chDueSoon:["شيكات مستحقة خلال أسبوع: {n} بقيمة {x}","Cheques due this week: {n} worth {x}"],
  chOverdue:["فات موعده","Past due"], chInDays:["بعد {n} يوم","in {n} days"], chToday:["اليوم","today"],
  // reports
  rSales:["المبيعات (بدون ضريبة)","Sales (excl. tax)"], rPurch:["المشتريات (بدون ضريبة)","Purchases (excl. tax)"], rGross:["مجمل الربح من الفواتير","Gross profit from invoices"],
  rTaxOut:["ضريبة على المبيعات","Output tax"], rTaxIn:["ضريبة على المشتريات","Input tax"], rTaxDue:["الضريبة المستحقة للدفع","Tax payable"], rTaxRefund:["ضريبة إلك (مسترد)","Tax refundable"],
  rRecv:["إلنا عند الناس","Receivables"], rPay:["علينا للناس","Payables"], rAging:["أعمار الديون","Receivables aging"], rTop:["أكثر الزباين شراء","Top customers"],
  rAge0:["لسا ما استحقت","Not due"], rAge30:["1-30 يوم","1-30 days"], rAge60:["31-60 يوم","31-60 days"], rAge90:["61-90 يوم","61-90 days"], rAge90p:["أكثر من 90","90+ days"],
  rTaxNote:["ضريبة المبيعات العامة بالأردن 16%. هاد الرقم للاسترشاد، راجع محاسبك قبل الإقرار.","Jordan's general sales tax is 16%. This figure is a guide; check with your accountant before filing."],
  rPeriod:["الفترة","Period"], rMonth:["الشهر","Month"], rQuarter:["شهرين (فترة الإقرار)","2 months (filing period)"], rYear:["السنة","Year"], exportInv:["صدّر الفواتير Excel","Export invoices (Excel)"],
  // settings
  setTaxNo:["الرقم الضريبي للشركة","Company tax number"], setAddr:["عنوان الشركة (يطلع على الفاتورة)","Company address (on invoices)"], setTax:["نسبة الضريبة الأساسية","Default tax rate"],
  setInvFoot:["سطر أسفل الفاتورة","Invoice footer line"], setIncTax:["أسعاري شاملة الضريبة","My prices include tax"],
  // home
  aOverdueInv:["فواتير متأخرة: {n} بقيمة {x}","Overdue invoices: {n} worth {x}"], aChequesDue:["شيكات مستحقة خلال أسبوع: {n} بقيمة {x}","Cheques due within a week: {n} worth {x}"],
  qInvSub:["فاتورة بضريبة وتنبعت واتساب","Taxed invoice, sent on WhatsApp"], qRecSub:["زبون دفعلك","A customer paid you"],
});
const BOOK_COLS = ["parties","items","invoices","vouchers","cheques"];
BOOK_COLS.forEach(c=>{ if(!COLS.includes(c)) COLS.push(c); S[c] = S[c] || []; });

/* ----- numbers & helpers ----- */
const r2 = n => Math.round((n||0)*100)/100;
const INV_PFX = {sale:"S", purchase:"P", saleReturn:"SR", purchaseReturn:"PR", quote:"Q", po:"PO"};
const INV_T = {sale:"itSale", purchase:"itPurchase", saleReturn:"itSaleRet", purchaseReturn:"itPurRet", quote:"itQuote", po:"itPO"};
/* drafts: a quote to a customer or a purchase order to a supplier. They move nothing until converted. */
const isDraft = tp => tp==="quote" || tp==="po";
const isSaleSide = tp => tp==="sale" || tp==="saleReturn" || tp==="quote";
const taxRate = () => ST().taxRate;
const partyById = id => S.parties.find(p=>p.id===id);
const invById = id => S.invoices.find(x=>x.id===id);
function nextNo(col, pfx){
  const all = (col==="invoices" ? S.invoices : S.vouchers).map(x=>String(x.no||"")).filter(n=>n.startsWith(pfx+"-")).map(n=>parseInt(n.slice(pfx.length+1))||0);
  return pfx+"-"+String((all.length?Math.max(...all):0)+1).padStart(4,"0");
}
/* one invoice's numbers: lines → net, tax; invoice discount spread over the lines before tax */
function invCalc(inv){
  const inc = !!inv.incTax, lines = (inv.lines||[]).filter(l=>num(l.qty)>0 && num(l.price)>=0 && String(l.name||"").trim());
  const rows = lines.map(l=>{ const g = num(l.qty)*num(l.price) - num(l.disc), rt = num(l.tax)/100; const net = inc ? g/(1+rt) : g; return {...l, gross:g, net, rt}; });
  const sumNet = sum(rows, x=>x.net), d = Math.min(Math.max(0, num(inv.discount)), sumNet), k = sumNet ? (sumNet-d)/sumNet : 1;
  rows.forEach(x=>{ x.netA = x.net*k; x.taxA = x.netA*x.rt; });
  const net = r2(sum(rows,x=>x.netA)), tax = r2(sum(rows,x=>x.taxA));
  return {rows, gross:r2(sumNet), discount:r2(d), net, tax, total:r2(net+tax)};
}
const invSign = tp => tp==="sale" ? 1 : tp==="saleReturn" ? -1 : tp==="purchase" ? -1 : tp==="purchaseReturn" ? 1 : 0;   // + means the party owes us more
const liveInv = () => S.invoices.filter(x=>!isDraft(x.type) && !x.void && !x.hist);   // hist: old invoices moved in for reference only
const liveVouch = () => S.vouchers.filter(v=>!v.void);
function invPaid(inv){ return r2(sum(liveVouch().filter(v=>v.invoiceId===inv.id), v=>num(v.amount))); }
function invState(inv){
  if(isDraft(inv.type)) return S.invoices.some(i=>i.srcId===inv.id && !i.void && !isDraft(i.type)) ? "done" : inv.type;
  if(inv.hist) return "arch";
  const tot = invCalc(inv).total, p = invPaid(inv);
  if(tot<=0.005 || p>=tot-0.005) return "paid";
  if(inv.dueDate && inv.dueDate<today()) return "overdue";
  return p>0.005 ? "partial" : "unpaid";
}
const stPill = st => `<span class="pill ${st==="paid"?"good":st==="overdue"?"bad":st==="quote"||st==="po"||st==="arch"?"":st==="done"?"good":"warn"}">${t({done:"stDone",paid:"stPaid",partial:"stPartial",unpaid:"stUnpaid",overdue:"stOverdue",quote:"stQuote",po:"stPO",arch:"stArch"}[st])}</span>`;
/* party balance: + they owe us, − we owe them */
function partyLedger(pid, a, b){
  const p = partyById(pid); const rows = [];
  liveInv().filter(x=>x.partyId===pid).forEach(x=>rows.push({date:x.date, kind:"inv", ref:x, amt:invSign(x.type)*invCalc(x).total, txt:`${t(INV_T[x.type])} ${x.no||""}`}));
  liveVouch().filter(v=>v.partyId===pid).forEach(v=>rows.push({date:v.date, kind:"v", ref:v, amt:(v.type==="receipt"?-1:1)*num(v.amount), txt:`${t(v.type==="receipt"?"vReceipt":"vPayment")} ${v.no||""}${v.method==="cheque"?" · "+t("cheque"):""}`}));
  rows.sort((x,y)=>(x.date||"").localeCompare(y.date||"") || (x.ref.createdAt||0)-(y.ref.createdAt||0));
  let open = num(p && p.openBal); const before = a ? rows.filter(r=>r.date<a) : [];
  open += sum(before, r=>r.amt);
  const inr = rows.filter(r=>(!a || r.date>=a) && (!b || r.date<=b));
  let bal = open; inr.forEach(r=>{ bal += r.amt; r.bal = bal; });
  return {open:r2(open), rows:inr, bal:r2(bal)};
}
const partyBal = pid => partyLedger(pid).bal;
const balTxt = b => b>0.005 ? `<span class="due">${t("owesUs")} ${money(b)}</span>` : b<-0.005 ? `<span class="negv">${t("weOwe")} ${money(-b)}</span>` : `<span class="sub">${t("settledP")}</span>`;
const partyOptions = (side, cur) => S.parties.filter(p=>!p.archived && (p.kind==="both" || p.kind===(side==="sale"?"customer":"supplier") || p.id===cur)).sort((a,b)=>String(a.name).localeCompare(String(b.name))).map(p=>[p.id,p.name]);
const daysTo = d => Math.round((parseD(d)-parseD(today()))/864e5);

/* ----- totals hooks used by home / projects (invoices count as income & cost, before tax) ----- */
function invNetFor(f){ let inc = 0, exp = 0;
  liveInv().filter(f).forEach(x=>{ const n = invCalc(x).net; if(x.type==="sale") inc += n; else if(x.type==="saleReturn") inc -= n; else if(x.type==="purchase") exp += n; else if(x.type==="purchaseReturn") exp -= n; });
  return {inc, exp}; }

/* ===================== the money hub ===================== */
function viewBooks(){
  const tab = S.btab || "moves";
  const tabs = [["moves",t("bkMoves")],["radar",t("bkRadar")],["invoices",t("bkInv")],["parties",t("bkParties")],["stock",t("bkStock")],["cheques",t("bkCheques")],["gl",t("bkGl")],["reports",t("bkReports")]];
  const seg = `<div class="chiprow tabsx" role="tablist">${tabs.map(([k,l])=>`<button class="chipbtn" role="tab" data-act="btab" data-id="${k}" aria-pressed="${tab===k}" aria-selected="${tab===k}">${esc(l)}</button>`).join("")}</div>`;
  if(tab==="moves"){ const m = viewMoney(), i = m.indexOf('<div class="daybar">'); return i>0 ? m.slice(0,i)+seg+m.slice(i) : seg+m; }   // the old money page, with the tabs under its header
  const body = tab==="radar" ? viewRadar() : tab==="invoices" ? viewInvoices() : tab==="parties" ? viewParties() : tab==="cheques" ? viewCheques() : tab==="stock" ? viewStock() : tab==="gl" ? viewLedger() : viewReports();
  return pageHead(t("navMoney"), "", tab==="invoices" ? `<div class="hbtns"><button class="btn" data-act="pos">${icon("bag")}${t("pos")}</button><button class="btn" data-act="newInv" data-id="purchase">${icon("minus")}${t("newPurchase")}</button><button class="btn primary" data-act="newInv" data-id="sale">${icon("plus")}${t("newSale")}</button></div>`
    : tab==="parties" ? `<button class="btn primary" data-act="newParty">${icon("plus")}${t("pNew")}</button>` : "") + seg + body;
}

/* ----- invoices list ----- */
function viewInvoices(){
  const f = S.ifilter || "sale", q = (S.iq||"").trim().toLowerCase();
  const fl = x => f==="sale" ? x.type==="sale" : f==="purchase" ? x.type==="purchase" : f==="quote" ? isDraft(x.type) : (x.type==="saleReturn"||x.type==="purchaseReturn");
  const list = S.invoices.filter(x=>!x.void && fl(x)).filter(x=>!q || [x.no, x.supInvNo, (partyById(x.partyId)||{}).name, String(invCalc(x).total)].some(v=>String(v||"").toLowerCase().includes(q))).sort(byDateDesc);
  let h = `<div class="seg four" role="group">${[["sale",t("itSales")],["purchase",t("itPurchases")],["quote",t("itQuotes")],["ret",t("itReturns")]].map(([k,l])=>`<button data-act="ifilter" data-id="${k}" aria-pressed="${f===k}">${l}</button>`).join("")}</div>`;
  if(f==="sale" || f==="purchase"){
    const open = S.invoices.filter(x=>!x.void && !x.hist && x.type===f), due = sum(open, x=>Math.max(0, invCalc(x).total-invPaid(x))), od = open.filter(x=>invState(x)==="overdue");
    h += `<div class="kpis three"><div class="kpi"><span class="label">${f==="sale"?t("rSales"):t("rPurch")} · ${t("thisMonth")}</span><b>${money(sum(open.filter(x=>x.date>=monthStartOf(today())),x=>invCalc(x).net))}</b></div>
      <div class="kpi"><span class="label">${f==="sale"?t("rRecv"):t("rPay")}</span><b class="due">${money(due)}</b></div>
      <div class="kpi ${od.length?"neg":""}"><span class="label">${t("stOverdue")}</span><b><span class="num">${od.length}</span></b></div></div>`;
  }
  if(f==="quote") h += `<div class="two"><button class="btn" data-act="newInv" data-id="quote">${icon("plus")}${t("newQuote")}</button><button class="btn" data-act="newInv" data-id="po">${icon("plus")}${t("newPO")}</button></div>`;
  h += `<div class="panel"><div class="searchrow"><input id="iq" type="search" placeholder="${esc(t("invSearch"))}" value="${esc(S.iq||"")}" autocomplete="off"><button class="btn sm" data-act="items">${icon("tag")}${t("items")}</button></div>`;
  if(!S.invoices.length) return h + `<div class="empty">${icon("file","big")}<b>${t("noInvoices")}</b><span>${t("noInvoicesSub")}</span><button class="btn primary" data-act="newInv" data-id="sale">${icon("plus")}${t("newSale")}</button></div></div>`;
  h += list.length ? `<div class="list">${list.map(invRow).join("")}</div>` : `<span class="hint">${t("noTx")}</span>`;
  return h + `<button class="btn ghost sm self-start" data-act="exportInv">${icon("wallet")}${t("exportInv")}</button></div>`;
}
function invRow(x){
  const c = invCalc(x), p = partyById(x.partyId), st = invState(x);
  return `<button class="row" data-act="viewInv" data-id="${esc(x.id)}"><span class="tx-ic ${isSaleSide(x.type)?"inc":"exp"}">${icon("file")}</span>
    <div class="m"><b>${esc(p?p.name:"—")}</b><span class="sub"><span class="num ltr">${esc(x.no||"")}</span> · ${fdate(x.date)}${x.type!=="sale"&&x.type!=="purchase"?" · "+esc(t(INV_T[x.type])):""}</span></div>
    <div class="col end"><b class="${x.type==="sale"?"pos":""}">${money(c.total)}</b>${stPill(st)}</div></button>`;
}

/* ----- invoice form ----- */
let INV = null;   // the invoice being edited: {id?, type, lines:[...]}
function invForm(x, preset={}){
  const type = x?.type || preset.type || "sale", side = isSaleSide(type) ? "sale" : "purchase";
  INV = {id:x?.id||null, type, lines:(x?.lines || preset.lines || [{name:"",qty:1,price:"",tax:taxRate(),disc:0}]).map(l=>({...l})), from:x||null, srcId:preset.srcId||null};
  const opts = partyOptions(side, x?.partyId||preset.partyId);
  const dueSel = x?.dueDate ? String(Math.max(0, Math.round((parseD(x.dueDate)-parseD(x.date))/864e5))) : (preset.dueDays!=null ? String(preset.dueDays) : "0");
  const dueOpts = [["0",t("dueCash")],["15",t("dueDays",{n:"15"})],["30",t("dueDays",{n:"30"})],["60",t("dueDays",{n:"60"})],["90",t("dueDays",{n:"90"})]];
  if(!dueOpts.some(o=>o[0]===dueSel)) dueOpts.push([dueSel, t("dueDays",{n:dueSel})]);
  const canInst = type==="sale" && typeof instFields==="function";
  if(canInst) dueOpts.push(["inst", t("instOpt")]);
  if(canInst && x?.inst){ const k = dueOpts.findIndex(o=>o[0]===dueSel && !["0","15","30","60","90"].includes(o[0])); if(k>=0) dueOpts.splice(k,1); }
  const dueVal = canInst && x?.inst ? "inst" : dueSel;
  openSheet({title: x ? `${t("editInv")} · ${x.no}` : t(INV_T[type]), saveLabel: x ? t("save") : t("record"),
    top:`<div class="field"><label for="f_partyId">${side==="sale"?t("invParty"):t("invSupplier")}</label><div class="inlinepick"><select id="f_partyId" name="partyId"><option value=""></option>${opts.map(([v,l])=>`<option value="${esc(v)}" ${v===(x?.partyId||preset.partyId)?"selected":""}>${esc(l)}</option>`).join("")}</select><button type="button" class="btn sm" data-act="quickParty" data-id="${side}">${icon("plus")}</button></div></div>
      <div class="field"><span class="flabel">${t("invLines")}</span><div id="invLines" class="invlines">${INV.lines.map(lineRow).join("")}</div><datalist id="itemsDl">${S.items.map(i=>`<option value="${esc(i.name)}"></option>`).join("")}</datalist>
      <button type="button" class="btn dashed sm" data-act="addLine">${icon("plus")}${t("addLine")}</button></div>
      <div class="preview invtot" id="invTot"></div>`,
    fields:[{name:"due",label:t("invDue"),type:"chips",options:dueOpts,value:dueVal}, ...(canInst ? instFields(x) : []),
      ...(x || isDraft(type) ? [] : [{name:"paidNow",label:side==="sale"?t("paidNow"):t("paidNowP"),type:"money",value:preset.paidNow||"",hint:""},
        {name:"method",label:t("vMethod"),type:"chips",options:[["cash",t("cash")],["transfer",t("transfer")],["card",t("card")],["cheque",t("cheque")]],value:"cash"},
        {name:"chNo",label:t("chNo"),value:"",max:30},{name:"chDue",label:t("chDue"),type:"date",value:today()}])],
    more:[{name:"date",label:t("invDate"),type:"date",value:x?.date||today()},
      {name:"incTax",label:t("incTax"),type:"chips",options:[["0",LANG==="en"?"No":"لا"],["1",LANG==="en"?"Yes":"آه"]],value:(x ? x.incTax : (preset.incTax!=null?preset.incTax:ST().incTax)) ? "1":"0"},
      {name:"discount",label:t("invDiscount"),type:"money",value:x?.discount||""},
      ...(side==="purchase"?[{name:"supInvNo",label:t("supInvNo"),value:x?.supInvNo||"",max:40}]:[]),
      ...(storeList().length>1?[{name:"storeId",label:t("invStore"),type:"select",options:storeList().map(x=>[x.id,x.name]),value:x?.storeId||S.sstore||MAIN_STORE}]:[]),
      ...(activeUnits().length?[{name:"unitId",label:t("forUnitOpt"),type:"select",options:[["",""],...unitOptions(x?.unitId)],value:x?.unitId||preset.unitId||(S.view==="unit"?S.uid:"")}]:[]),
      ...(x || isDraft(type) ? [] : [{name:"chBank",label:t("chBank"),value:"",max:40}]),
      {name:"notes",label:t("invNotes"),value:x?.notes||preset.notes||"",max:300}],
    del: x ? {label:t("del"), run:()=>delInvoice(x)} : null,
    submit: v=>saveInvoice(v)});
  invTotals(); chFieldsVis(); if(typeof instVis==="function") instVis();
}
const taxOpts = cur => { const base = [taxRate(), 16, 10, 8, 4, 0].filter((v,i,a)=>a.indexOf(v)===i); if(!base.includes(num(cur))) base.push(num(cur)); return base; };
function lineRow(l, i){
  return `<div class="ln" data-i="${i}">
    <input class="ln-name" list="itemsDl" data-f="name" placeholder="${esc(t("lnItem"))}" value="${esc(l.name||"")}" maxlength="120" aria-label="${esc(t("lnItem"))}">
    <div class="ln-nums"><label><span>${t("lnQty")}</span><input data-f="qty" inputmode="decimal" value="${esc(l.qty??1)}"></label>
      <label><span>${t("lnPrice")}</span><input data-f="price" inputmode="decimal" value="${esc(l.price??"")}" placeholder="0"></label>
      <label><span>${t("lnTax")}</span><select data-f="tax">${taxOpts(l.tax).map(r=>`<option value="${r}" ${num(l.tax)===r?"selected":""}>${r?r+"%":t("taxExempt")}</option>`).join("")}</select></label>
      <button type="button" class="iconbtn sm" data-act="delLine" data-id="${i}" aria-label="${t("del")}">${icon("x")}</button></div>
    ${INV && INV.type==="purchase" ? `<label class="ln-exp"><span>${t("lnExp")}</span><input type="date" data-f="exp" value="${esc(l.exp||"")}"></label>` : ""}</div>`;
}
function readLines(){
  const out = []; document.querySelectorAll("#invLines .ln").forEach(r=>{ const g = f => (r.querySelector(`[data-f="${f}"]`)||{}).value || "";
    const l = {name:g("name").trim().slice(0,120), qty:num(g("qty")), price:num(g("price")), tax:num(g("tax")), disc:0}, ex = g("exp");
    if(ex && validDate(ex)) l.exp = ex; out.push(l); });
  return out;
}
function invTotals(){
  const el = document.getElementById("invTot"); if(!el || !INV) return;
  const inc = (document.querySelector('#sheetBody [name="incTax"]:checked')||{}).value==="1", disc = num((document.getElementById("f_discount")||{}).value);
  const c = invCalc({lines:readLines(), incTax:inc, discount:disc});
  el.innerHTML = `<div class="kv"><div><span>${t("subTotal")}</span><b>${money(c.gross)}</b></div>${c.discount?`<div><span>${t("discountL")}</span><b class="negv">− ${money(c.discount)}</b></div>`:""}<div><span>${t("taxTotal")}</span><b>${money(c.tax)}</b></div></div><div class="total"><span class="label">${t("grandTotal")}</span><b>${money(c.total)}</b></div>`;
  const pn = document.getElementById("f_paidNow_hint"); if(pn) pn.innerHTML = c.total ? `<button type="button" class="linkbtn" data-act="payAll" data-id="${c.total}">${t("payRest",{x:fmt(c.total)})}</button>` : "";
}
async function saveInvoice(v){
  if(!INV) return false;
  const pid = v.partyId; if(!partyById(pid)){ toast(t("eParty")); return false; }
  const lines = readLines().filter(l=>l.name && l.qty>0);
  if(!lines.length || !lines.some(l=>l.price>0)){ toast(t("eLines")); return false; }
  const type = INV.type, x = INV.from, date = validDate(v.date)?v.date:today(), dd = Math.max(0, parseInt(v.due)||0);
  const data = {...(x?strip(x):{createdAt:Date.now(), no:nextNo("invoices", INV_PFX[type])}), type, partyId:pid, date, dueDate: dd ? addDays(date, dd) : date,
    lines, storeId: storeList().some(x=>x.id===v.storeId) ? v.storeId : (x?.storeId||MAIN_STORE), incTax: v.incTax==="1", discount:num(v.discount), notes:(v.notes||"").slice(0,300), supInvNo:(v.supInvNo||"").slice(0,40), unitId: unitById(v.unitId) ? v.unitId : "", srcId: x?.srcId || INV.srcId || ""};
  data.total = invCalc(data).total;
  if(typeof instApply==="function") instApply(data, v, x);
  const id = x?.id || newId();
  if(!await save("invoices", id, data, true)) return false;
  // remember new items for next time
  for(const l of lines) if(l.price>0 && !S.items.some(i=>i.name.toLowerCase()===l.name.toLowerCase()) && S.items.length<2000)
    await save("items", null, {name:l.name, price:isSaleSide(type)?l.price:0, cost:isSaleSide(type)?0:l.price, tax:l.tax, unit:"", createdAt:Date.now()}, true);
  // link each line to its item (by name), so stock and cost follow the invoice
  const linked = lines.map(l=>{ const it = itemByName(l.name); return it ? {...l, itemId:it.id} : l; });
  if(linked.some((l,i)=>l.itemId!==lines[i].itemId)){ data.lines = linked; await save("invoices", id, data, true); }
  stockWarn(data);
  const paid = Math.min(num(v.paidNow), data.total);
  if(!x && paid>0 && !isDraft(type)) await saveVoucher({type: isSaleSide(type) ? (type==="saleReturn"?"payment":"receipt") : (type==="purchaseReturn"?"receipt":"payment"), partyId:pid, amount:paid, date, invoiceId:id,
    method:v.method, chNo:v.chNo, chBank:v.chBank, chDue:v.chDue, note:""}, true);
  INV = null; render(); toast(t("invSaved",{x:t(INV_T[type]), n:data.no}));
  setTimeout(()=>viewInvSheet(id), 50);
  return true;
}
async function delInvoice(x){
  for(const v of S.vouchers.filter(v=>v.invoiceId===x.id)){ const ch = S.cheques.find(c=>c.voucherId===v.id); if(ch) await remove("cheques", ch.id); await remove("vouchers", v.id); }
  return remove("invoices", x.id);
}

/* ----- invoice view ----- */
function viewInvSheet(id){
  const x = invById(id); if(!x) return;
  const c = invCalc(x), p = partyById(x.partyId), paid = invPaid(x), st = invState(x), vs = liveVouch().filter(v=>v.invoiceId===x.id);
  openSheet({title:`${t(INV_T[x.type])} ${x.no||""}`, noSave:true, html:`
    <div class="inv-head"><div class="col"><b>${esc(p?p.name:"")}</b><span class="sub">${fdate(x.date)}${x.dueDate&&x.dueDate!==x.date?` · ${t("dueOnL")}: ${fdate(x.dueDate)}`:""}</span></div>${stPill(st)}</div>
    <div class="list">${c.rows.map(l=>`<div class="row static"><div class="m"><b>${esc(l.name)}</b><span class="sub"><span class="num">${fmt(num(l.qty))}</span> × ${money(num(l.price))}${l.rt?` · ${t("lnTax")} <span class="num">${Math.round(l.rt*100)}%</span>`:""}</span></div><b>${money(l.netA+l.taxA)}</b></div>`).join("")}</div>
    <div class="kv"><div><span>${t("subTotal")}</span><b>${money(c.gross)}</b></div>${c.discount?`<div><span>${t("discountL")}</span><b>− ${money(c.discount)}</b></div>`:""}<div><span>${t("taxTotal")}</span><b>${money(c.tax)}</b></div></div>
    <div class="total"><span class="label">${t("grandTotal")}</span><b>${money(c.total)}</b></div>
    ${!isDraft(x.type)?`<div class="kv"><div><span>${t("paidL")}</span><b class="pos">${money(paid)}</b></div><div><span>${t("remainingL")}</span><b class="${c.total-paid>0.005?"due":""}">${money(Math.max(0,c.total-paid))}</b></div></div>
      ${vs.length?`<div class="list">${vs.map(v=>`<button type="button" class="row" data-act="editVoucher" data-id="${esc(v.id)}"><div class="m"><b>${t(v.type==="receipt"?"vReceipt":"vPayment")} <span class="num ltr">${esc(v.no||"")}</span></b><span class="sub">${fdate(v.date)} · ${esc(t(v.method||"cash"))}</span></div><b>${money(num(v.amount))}</b></button>`).join("")}</div>`:""}`:""}
    ${x.notes?`<span class="hint">${esc(x.notes)}</span>`:""}
    ${x.inst && typeof instBlock==="function" ? instBlock(x) : ""}
    <div class="grid2">
      ${!isDraft(x.type) && !x.hist && c.total-paid>0.005 ? `<button type="button" class="btn primary" data-act="payInv" data-id="${esc(x.id)}">${icon("wallet")}${t("recordPay")}</button>`:""}
      ${x.type==="quote" ? `<button type="button" class="btn primary" data-act="quoteToInv" data-id="${esc(x.id)}">${icon("check")}${t("toInvoice")}</button>`:""}
      ${x.type==="po" ? `<button type="button" class="btn primary" data-act="poToInv" data-id="${esc(x.id)}">${icon("check")}${t("poToInv")}</button>`:""}
      <button type="button" class="btn" data-act="printInv" data-id="${esc(x.id)}">${icon("file")}${t("printInv")}</button>
      <button type="button" class="btn" data-act="shareInv" data-id="${esc(x.id)}">${icon("send")}${t("shareInv")}</button>
      <button type="button" class="btn" data-act="editInv" data-id="${esc(x.id)}">${icon("gear")}${t("editInv")}</button>
      ${x.type==="sale"||x.type==="purchase"?`<button type="button" class="btn ghost" data-act="retInv" data-id="${esc(x.id)}">${t("makeReturn")}</button>`:""}
      <button type="button" class="btn ghost" data-act="dupInv" data-id="${esc(x.id)}">${t("dupInv")}</button>
      ${(x.type==="sale"||x.type==="purchase") && typeof recurBtn==="function" ? recurBtn("inv", x.id) : ""}
    </div>`});
}
function invDocHtml(x){
  const c = invCalc(x), p = partyById(x.partyId) || {}, s = ST(), paid = invPaid(x);
  return `<div class="doc">
    <div class="doc-head"><div><h1>${esc(COMPANY.name||"")}</h1>${s.address?`<div>${esc(s.address)}</div>`:""}${COMPANY.phone?`<div class="ltr">${esc(COMPANY.phone)}</div>`:""}${s.taxNo?`<div>${t("taxNoL")}: <span class="ltr">${esc(s.taxNo)}</span></div>`:""}</div>
      <div class="doc-t"><h2>${esc(t(INV_T[x.type]))}${s.taxNo&&x.type==="sale"?(LANG==="en"?" (Tax invoice)":" ضريبية"):""}</h2><div>${t("invNoS")}: <b class="ltr">${esc(x.no||"")}</b></div><div>${t("date")}: ${esc(x.date)}</div>${x.dueDate&&x.dueDate!==x.date?`<div>${t("dueOnL")}: ${esc(x.dueDate)}</div>`:""}${x.supInvNo?`<div>${t("supInvNo")}: ${esc(x.supInvNo)}</div>`:""}</div></div>
    <div class="doc-to"><span>${t("billTo")}:</span> <b>${esc(p.name||"")}</b>${p.taxNo?` · ${t("taxNoL")}: <span class="ltr">${esc(p.taxNo)}</span>`:""}${p.phone?` · <span class="ltr">${esc(p.phone)}</span>`:""}${p.address?` · ${esc(p.address)}`:""}</div>
    <table class="doc-tb"><thead><tr><th>#</th><th>${t("lnItem")}</th><th>${t("lnQty")}</th><th>${t("lnPrice")}</th><th>${t("lnTax")}</th><th>${t("grandTotal")}</th></tr></thead>
      <tbody>${c.rows.map((l,i)=>`<tr><td>${i+1}</td><td>${esc(l.name)}</td><td>${fmt(num(l.qty))}</td><td>${fmt(num(l.price))}</td><td>${l.rt?Math.round(l.rt*100)+"%":"—"}</td><td>${fmt(l.netA+l.taxA)}</td></tr>`).join("")}</tbody></table>
    <table class="doc-sum"><tr><td>${t("subTotal")}</td><td>${moneyTxt(c.gross)}</td></tr>${c.discount?`<tr><td>${t("discountL")}</td><td>− ${moneyTxt(c.discount)}</td></tr>`:""}<tr><td>${t("taxTotal")}</td><td>${moneyTxt(c.tax)}</td></tr>
      <tr class="g"><td>${t("grandTotal")}</td><td>${moneyTxt(c.total)}</td></tr>${!isDraft(x.type)&&paid>0.005?`<tr><td>${t("paidL")}</td><td>${moneyTxt(paid)}</td></tr><tr><td>${t("remainingL")}</td><td>${moneyTxt(Math.max(0,c.total-paid))}</td></tr>`:""}</table>
    ${x.notes?`<p class="doc-note">${esc(x.notes)}</p>`:""}
    <div class="doc-foot">${esc(s.invFoot||t("thanksInv"))}<br><small>${t("madeWith")} · daftarapp.co</small></div></div>`;
}
function printDoc(html){
  let el = document.getElementById("printDoc"); if(!el){ el = document.createElement("div"); el.id = "printDoc"; document.body.appendChild(el); }
  el.innerHTML = html; document.body.classList.add("printing-doc");
  const done = () => { document.body.classList.remove("printing-doc"); window.removeEventListener("afterprint", done); };
  window.addEventListener("afterprint", done); setTimeout(()=>window.print(), 60); setTimeout(done, 60000);
}
function invWaText(x){
  const c = invCalc(x), paid = invPaid(x);
  const lines = c.rows.map(l=>`• ${l.name} × ${fmt(num(l.qty))} = ${moneyTxt(l.netA+l.taxA)}`).join("\n");
  const left = !isDraft(x.type) && paid>0.005 ? t("waLeft",{p:moneyTxt(paid), r:moneyTxt(Math.max(0,c.total-paid))}) : "";
  return t("waInv",{type:t(INV_T[x.type]), n:x.no||"", co:COMPANY.name||"", d:x.date, lines, t:moneyTxt(c.total)+(c.tax?` (${t("taxTotal")} ${moneyTxt(c.tax)})`:""), paid:left, foot:(ST().invFoot||t("thanksInv"))+"\n"+t("madeWith")+" · daftarapp.co"});
}

/* ----- parties ----- */
function viewParties(){
  const f = S.pfilter || "customer", q = (S.pq||"").trim().toLowerCase();
  const list = S.parties.filter(p=>!p.archived && (p.kind==="both" || p.kind===f)).map(p=>[p, partyBal(p.id)])
    .filter(([p])=>!q || [p.name,p.phone,p.taxNo].some(v=>String(v||"").toLowerCase().includes(q))).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]) || String(a[0].name).localeCompare(String(b[0].name)));
  const recv = sum(S.parties, p=>Math.max(0, partyBal(p.id))), pay = sum(S.parties, p=>Math.max(0, -partyBal(p.id)));
  let h = `<div class="kpis two-k"><div class="kpi"><span class="label">${t("rRecv")}</span><b class="due">${money(recv)}</b></div><div class="kpi"><span class="label">${t("rPay")}</span><b class="negv">${money(pay)}</b></div></div>`;
  h += `<div class="seg two-seg" role="group"><button data-act="pfilter" data-id="customer" aria-pressed="${f==="customer"}">${t("pCustomers")}</button><button data-act="pfilter" data-id="supplier" aria-pressed="${f==="supplier"}">${t("pSuppliers")}</button></div>`;
  if(!S.parties.length) return h + `<div class="panel empty">${icon("users","big")}<b>${t("noParties")}</b><span>${t("noPartiesSub")}</span><button class="btn primary" data-act="newParty">${icon("plus")}${t("pNew")}</button></div>`;
  return h + `<div class="panel"><div class="searchrow"><input id="pq" type="search" placeholder="${esc(t("qSearchName"))}" value="${esc(S.pq||"")}" autocomplete="off"></div>
    ${list.length?`<div class="list">${list.map(([p,b])=>`<button class="row" data-act="viewParty" data-id="${esc(p.id)}"><span class="avatar">${esc(initials(p.name))}</span><div class="m"><b>${esc(p.name)}</b><span class="sub">${[p.phone?`<span class="ltr">${esc(p.phone)}</span>`:"", num(p.limit)&&b>num(p.limit)?`<span class="negv">${t("overLimit",{x:fmt(num(p.limit))})}</span>`:""].filter(Boolean).join(" · ")||"&nbsp;"}</span></div><div class="col end">${balTxt(b)}</div></button>`).join("")}</div>`:`<span class="hint">${t("noTx")}</span>`}</div>`;
}
function partyForm(p, preset={}, after){
  openSheet({title: p ? `${t("edit")} · ${p.name}` : t("pNew"), saveLabel: p?t("save"):t("add"),
    fields:[{name:"name",label:t("pName"),value:p?.name||preset.name||"",max:100},
      {name:"kind",label:t("pKind"),type:"chips",options:[["customer",t("pCustomer")],["supplier",t("pSupplier")],["both",t("pBoth")]],value:p?.kind||preset.kind||"customer"},
      {name:"phone",label:t("pPhone"),type:"tel",value:p?.phone||"",max:30}],
    more:[{name:"taxNo",label:t("pTaxNo"),value:p?.taxNo||"",max:30},{name:"address",label:t("pAddr"),value:p?.address||"",max:120},
      {name:"openBal",label:t("pOpen"),type:"money",value:p?.openBal||"",hint:t("pOpenHint")},{name:"limit",label:t("pLimit"),type:"money",value:p?.limit||""}],
    del: p ? {label:t("del"), run:async()=>{ const used = S.invoices.some(x=>x.partyId===p.id) || S.vouchers.some(x=>x.partyId===p.id);
      if(used){ const ok = await save("parties", p.id, {...strip(p), archived:true}); if(ok){ S.btab="parties"; render(); } return ok; } return remove("parties", p.id); }} : null,
    submit: async v=>{
      if(!v.name){ toast(t("ePartyName")); return false; }
      const raw = toEn(v.openBal||"").trim(), ob = /^-/.test(raw) ? -num(raw.replace(/^-/,"")) : num(raw);
      const data = {...(p?strip(p):{createdAt:Date.now()}), name:v.name.slice(0,100), kind:["customer","supplier","both"].includes(v.kind)?v.kind:"customer", phone:(v.phone||"").slice(0,30),
        taxNo:(v.taxNo||"").slice(0,30), address:(v.address||"").slice(0,120), openBal:ob, limit:num(v.limit)};
      const id = p?.id || newId();
      const ok = await save("parties", id, data, !!after); if(ok && after) after(id); return ok;
    }});
}
function viewPartySheet(id){
  const p = partyById(id); if(!p) return;
  const a = S.stFrom || "", L0 = partyLedger(id, a || null, null);
  const cust = p.kind!=="supplier";
  openSheet({title:p.name, noSave:true, html:`
    <div class="owe">${MARK}<span class="label">${L0.bal>=0?t("owesUs"):t("weOwe")}</span><b>${money(Math.abs(L0.bal))}</b><span class="sub">${p.phone?`<span class="ltr">${esc(p.phone)}</span>`:""}${p.taxNo?` · ${t("taxNoL")} ${esc(p.taxNo)}`:""}</span></div>
    <div class="grid2">
      ${cust?`<button type="button" class="btn primary" data-act="newInv" data-id="sale" data-p="${esc(id)}">${icon("file")}${t("newSale")}</button><button type="button" class="btn" data-act="newVoucher" data-id="receipt" data-p="${esc(id)}">${icon("plus")}${t("vNewR")}</button>`:""}
      ${p.kind!=="customer"?`<button type="button" class="btn ${cust?"":"primary"}" data-act="newInv" data-id="purchase" data-p="${esc(id)}">${icon("file")}${t("newPurchase")}</button><button type="button" class="btn" data-act="newVoucher" data-id="payment" data-p="${esc(id)}">${icon("minus")}${t("vNewP")}</button>`:""}
    </div>
    <div class="seg two-seg" role="group"><button type="button" data-act="stRange" data-id="${esc(id)}" data-r="all" aria-pressed="${!a}">${t("stAll")}</button><button type="button" data-act="stRange" data-id="${esc(id)}" data-r="month" aria-pressed="${!!a}">${t("thisMonth")}</button></div>
    <span class="label">${t("statement")}</span>
    <div class="list">${a||L0.open?`<div class="row static"><div class="m"><b>${t("stOpen")}</b></div><b>${money(L0.open)}</b></div>`:""}
      ${L0.rows.slice().reverse().map(r=>`<button type="button" class="row" data-act="${r.kind==="inv"?"viewInv":"editVoucher"}" data-id="${esc(r.ref.id)}"><div class="m"><b>${esc(r.txt)}</b><span class="sub">${fdate(r.date)} · ${t("stBal")} ${money(r.bal)}</span></div><b class="${r.amt>0?"due":"pos"}">${r.amt>0?"+":"−"} ${money(Math.abs(r.amt))}</b></button>`).join("") || `<span class="hint">${t("noTx")}</span>`}</div>
    <div class="grid2"><button type="button" class="btn" data-act="shareSt" data-id="${esc(id)}">${icon("send")}${t("stShare")}</button><button type="button" class="btn" data-act="printSt" data-id="${esc(id)}">${icon("file")}${t("stPrint")}</button>
      <button type="button" class="btn ghost" data-act="editParty" data-id="${esc(id)}">${icon("gear")}${t("edit")}</button></div>`});
}
function stDocHtml(id){
  const p = partyById(id), a = S.stFrom || null, L0 = partyLedger(id, a, null);
  return `<div class="doc"><div class="doc-head"><div><h1>${esc(COMPANY.name||"")}</h1>${ST().taxNo?`<div>${t("taxNoL")}: ${esc(ST().taxNo)}</div>`:""}</div><div class="doc-t"><h2>${t("statement")}</h2><div>${esc(p.name)}</div><div>${esc(today())}</div></div></div>
    <table class="doc-tb"><thead><tr><th>${t("date")}</th><th>${t("note")}</th><th>${t("stDebit")}</th><th>${t("stCredit")}</th><th>${t("stBal")}</th></tr></thead><tbody>
    <tr><td></td><td>${t("stOpen")}</td><td></td><td></td><td>${fmt(L0.open)}</td></tr>
    ${L0.rows.map(r=>`<tr><td>${esc(r.date)}</td><td>${esc(r.txt)}</td><td>${r.amt>0?fmt(r.amt):""}</td><td>${r.amt<0?fmt(-r.amt):""}</td><td>${fmt(r.bal)}</td></tr>`).join("")}</tbody></table>
    <table class="doc-sum"><tr class="g"><td>${L0.bal>=0?t("owesUs"):t("weOwe")}</td><td>${moneyTxt(Math.abs(L0.bal))}</td></tr></table><div class="doc-foot"><small>${t("madeWith")} · daftarapp.co</small></div></div>`;
}
function stWaText(id){
  const p = partyById(id), L0 = partyLedger(id, S.stFrom||null, null);
  const last = L0.rows.slice(-12).map(r=>`${r.date}  ${r.txt}  ${r.amt>0?"+":"−"}${fmt(Math.abs(r.amt))}`).join("\n");
  return `${t("statement")} · ${p.name}\n${COMPANY.name||""}\n\n${last}\n\n${L0.bal>=0?t("owesUs"):t("weOwe")}: ${moneyTxt(Math.abs(L0.bal))}\n\n${t("madeWith")} · daftarapp.co`;
}
function openWaText(phone, text){
  const ph = typeof waPhone==="function" ? waPhone(phone||"") : "";
  const url = (ph ? `https://wa.me/${ph}?text=` : "https://wa.me/?text=") + encodeURIComponent(text);
  const a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; a.click();
}

/* ----- vouchers (receipts / payments) ----- */
async function saveVoucher(d, quiet){
  const type = d.type==="payment" ? "payment" : "receipt", id = d.id || newId(), x = d.id ? S.vouchers.find(v=>v.id===d.id) : null;
  const method = ["cash","transfer","card","cheque"].includes(d.method) ? d.method : "cash";
  const data = {...(x?strip(x):{createdAt:Date.now(), no:nextNo("vouchers", type==="receipt"?"RV":"PV")}), type, partyId:d.partyId, amount:r2(num(d.amount)), date:validDate(d.date)?d.date:today(),
    method, invoiceId: invById(d.invoiceId) ? d.invoiceId : "", note:(d.note||"").slice(0,200)};
  if(!await save("vouchers", id, data, true)) return false;
  const ch = S.cheques.find(c=>c.voucherId===id);
  if(method==="cheque"){
    const cd = {...(ch?strip(ch):{createdAt:Date.now(), status:"pending"}), dir:type==="receipt"?"in":"out", no:String(d.chNo||ch?.no||"").slice(0,30), bank:String(d.chBank||ch?.bank||"").slice(0,40),
      dueDate:validDate(d.chDue)?d.chDue:(ch?.dueDate||data.date), amount:data.amount, partyId:data.partyId, voucherId:id};
    await save("cheques", ch?.id || null, cd, true);
  } else if(ch) await remove("cheques", ch.id);
  if(!quiet){ render(); toast(t("vSaved",{x:t(type==="receipt"?"vReceipt":"vPayment"), a:moneyTxt(data.amount)})); }
  return true;
}
function voucherForm(x, preset={}){
  const type = x?.type || preset.type || "receipt", side = type==="receipt" ? "sale" : "purchase";
  const pid = x?.partyId || preset.partyId || "";
  const opts = partyOptions(side, pid), ch = x ? S.cheques.find(c=>c.voucherId===x.id) : null;
  const openInv = pid ? S.invoices.filter(i=>!i.void && i.partyId===pid && i.type===(type==="receipt"?"sale":"purchase") && (invCalc(i).total-invPaid(i)>0.005 || i.id===x?.invoiceId)) : [];
  openSheet({title: x ? `${t(type==="receipt"?"vReceipt":"vPayment")} ${x.no||""}` : t(type==="receipt"?"vNewR":"vNewP"), saveLabel: x?t("save"):t("record"),
    top:`<div class="field"><label for="f_partyId">${side==="sale"?t("invParty"):t("invSupplier")}</label><div class="inlinepick"><select id="f_partyId" name="partyId" data-vtype="${type}"><option value=""></option>${opts.map(([v,l])=>`<option value="${esc(v)}" ${v===pid?"selected":""}>${esc(l)}</option>`).join("")}</select><button type="button" class="btn sm" data-act="quickParty" data-id="${side}">${icon("plus")}</button></div>
      ${pid?`<span class="hint">${balTxt(partyBal(pid))}</span>`:""}</div>`,
    fields:[{name:"amount",label:t("vAmount"),type:"money",big:true,value:x?.amount ?? preset.amount ?? ""},
      {name:"method",label:t("vMethod"),type:"chips",options:[["cash",t("cash")],["transfer",t("transfer")],["card",t("card")],["cheque",t("cheque")]],value:x?.method||"cash"},
      ...(openInv.length?[{name:"invoiceId",label:t("vForInv"),type:"select",options:[["",t("vNoInv")],...openInv.map(i=>[i.id,`${i.no} · ${fmt(invCalc(i).total-invPaid(i)+(i.id===x?.invoiceId?num(x.amount):0))}`])],value:x?.invoiceId||preset.invoiceId||""}]:[]),
      {name:"chNo",label:t("chNo"),value:ch?.no||"",max:30},{name:"chDue",label:t("chDue"),type:"date",value:ch?.dueDate||today()}],
    more:[{name:"date",label:t("date"),type:"date",value:x?.date||today()},{name:"chBank",label:t("chBank"),value:ch?.bank||"",max:40},{name:"note",label:t("note"),value:x?.note||"",max:200}],
    del: x ? {label:t("del"), run:async()=>{ if(ch) await remove("cheques", ch.id); return remove("vouchers", x.id); }} : null,
    submit: async v=>{
      if(!partyById(v.partyId)){ toast(t("eParty")); return false; }
      if(num(v.amount)<=0){ toast(t("eAmount")); return false; }
      return saveVoucher({...v, type, id:x?.id});
    }});
  chFieldsVis();
}
function chFieldsVis(){
  const m = (document.querySelector('#sheetBody [name="method"]:checked')||{}).value, on = m==="cheque";
  ["chNo","chDue","chBank"].forEach(n=>{ const el = document.getElementById("f_"+n); if(!el) return; const f = el.closest(".field"); if(f && !f.closest(".morebox")) f.hidden = !on; });
}

/* ----- cheques ----- */
const CH_ST = {pending:"chPending", deposited:"chDeposited", cleared:"chCleared", bounced:"chBounced", handed:"chHanded"};
function viewCheques(){
  const dir = S.cdir || "in";
  const list = S.cheques.filter(c=>c.dir===dir).sort((a,b)=>{ const oa = a.status==="cleared"||a.status==="bounced", ob = b.status==="cleared"||b.status==="bounced"; return oa-ob || (a.dueDate||"").localeCompare(b.dueDate||""); });
  const open = list.filter(c=>c.status==="pending"||c.status==="deposited"||c.status==="handed");
  let h = `<div class="seg two-seg" role="group"><button data-act="cdir" data-id="in" aria-pressed="${dir==="in"}">${t("chIn")}</button><button data-act="cdir" data-id="out" aria-pressed="${dir==="out"}">${t("chOut")}</button></div>`;
  h += `<div class="kpis two-k"><div class="kpi"><span class="label">${t("chPending")}</span><b>${money(sum(open,c=>num(c.amount)))}</b></div><div class="kpi"><span class="label">${t("chWeek")}</span><b>${money(sum(open.filter(c=>daysTo(c.dueDate)<=7),c=>num(c.amount)))}</b></div></div>`;
  h += `<div class="two"><button class="btn" data-act="newVoucher" data-id="${dir==="in"?"receipt":"payment"}" data-cheque="1">${icon("plus")}${dir==="in"?t("vNewR"):t("vNewP")}</button></div>`;
  if(!list.length) return h + `<div class="panel empty">${icon("bank","big")}<span>${t("noCheques")}</span></div>`;
  return h + `<div class="panel"><div class="list">${list.map(c=>{ const p = partyById(c.partyId), dt = daysTo(c.dueDate), done = c.status==="cleared"||c.status==="bounced";
    const when = done ? "" : dt<0 ? `<span class="negv">${t("chOverdue")}</span>` : dt===0 ? `<span class="due">${t("chToday")}</span>` : dt<=7 ? `<span class="due">${t("chInDays",{n:`<span class="num">${dt}</span>`})}</span>` : "";
    return `<button class="row" data-act="viewCheque" data-id="${esc(c.id)}"><span class="tx-ic ${c.dir==="in"?"inc":"exp"}">${icon("bank")}</span><div class="m"><b>${esc(p?p.name:"")}</b><span class="sub">${c.no?`<span class="num ltr">#${esc(c.no)}</span> · `:""}${c.bank?esc(c.bank)+" · ":""}${fdate(c.dueDate)}${when?" · "+when:""}</span></div><div class="col end"><b>${money(num(c.amount))}</b><span class="pill ${c.status==="cleared"?"good":c.status==="bounced"?"bad":"warn"}">${t(CH_ST[c.status]||"chPending")}</span></div></button>`; }).join("")}</div></div>`;
}
function chequeSheet(id){
  const c = S.cheques.find(x=>x.id===id); if(!c) return; const p = partyById(c.partyId);
  const acts = c.dir==="in" ? [["deposited","chMarkDep"],["cleared","chMarkClr"],["bounced","chMarkBnc"],["pending","chPending"]] : [["handed","chHanded"],["cleared","chMarkClr"],["bounced","chMarkBnc"],["pending","chPending"]];
  openSheet({title:`${t("cheque")} ${c.no?"#"+c.no:""}`, noSave:true, html:`<div class="kv"><div><span>${c.dir==="in"?t("invParty"):t("invSupplier")}</span><b>${esc(p?p.name:"")}</b></div><div><span>${t("vAmount")}</span><b>${money(num(c.amount))}</b></div><div><span>${t("chDue")}</span><b>${fdate(c.dueDate)}</b></div>${c.bank?`<div><span>${t("chBank")}</span><b>${esc(c.bank)}</b></div>`:""}<div><span>${t("status")}</span><b>${t(CH_ST[c.status]||"chPending")}</b></div></div>
    <div class="grid2">${acts.filter(a=>a[0]!==c.status).map(([s,l])=>`<button type="button" class="btn ${s==="bounced"?"danger":s==="cleared"?"primary":""}" data-act="chSet" data-id="${esc(c.id)}" data-s="${s}">${t(l)}</button>`).join("")}
    ${c.voucherId?`<button type="button" class="btn ghost" data-act="editVoucher" data-id="${esc(c.voucherId)}">${icon("gear")}${t("edit")}</button>`:""}</div>`});
}
async function chSet(id, st){
  const c = S.cheques.find(x=>x.id===id); if(!c) return;
  if(!await save("cheques", c.id, {...strip(c), status:st, statusAt:today()}, true)) return;
  const v = S.vouchers.find(x=>x.id===c.voucherId);
  if(v){ const wantVoid = st==="bounced"; if(!!v.void!==wantVoid) await save("vouchers", v.id, {...strip(v), void:wantVoid}, true); }
  closeSheet(); render(); if(st==="bounced") toast(t("chBouncedToast",{x:(partyById(c.partyId)||{}).name||""}));
}

/* ----- items ----- */
function itemsSheet(){
  const list = S.items.slice().sort((a,b)=>String(a.name).localeCompare(String(b.name)));
  openSheet({title:t("items"), noSave:true, html:`<button type="button" class="btn primary" data-act="newItem">${icon("plus")}${t("itemNew")}</button>
    ${list.length?`<div class="list">${list.map(i=>`<button type="button" class="row" data-act="editItem" data-id="${esc(i.id)}"><div class="m"><b>${esc(i.name)}</b><span class="sub">${i.sku?esc(i.sku)+" · ":""}${i.unit?esc(i.unit)+" · ":""}${t("lnTax")} <span class="num">${num(i.tax??taxRate())}%</span></span></div><div class="col end"><b>${money(num(i.price))}</b>${num(i.cost)?`<span class="sub">${t("itemCost")} ${fmt(num(i.cost))}</span>`:""}</div></button>`).join("")}</div>`:`<span class="hint">${t("noItems")}</span>`}`});
}
function itemForm(i){
  openSheet({title: i ? i.name : t("itemNew"), saveLabel: i?t("save"):t("add"),
    fields:[{name:"name",label:t("itemName"),value:i?.name||"",max:120},{name:"price",label:t("itemPrice"),type:"money",value:i?.price||""},{name:"cost",label:t("itemCost"),type:"money",value:i?.cost||""},
      {name:"tax",label:t("lnTax"),type:"chips",options:taxOpts(i?.tax??taxRate()).map(r=>[String(r), r?r+"%":t("taxExempt")]),value:String(num(i?.tax??taxRate()))}],
    more:[{name:"service",label:t("isService"),type:"chips",options:[["0",t("kProduct")],["1",t("kService")]],value:i?.service?"1":"0"},
      {name:"openQty",label:t("openQty"),type:"money",value:i?.openQty||""},{name:"minQty",label:t("minQty"),type:"money",value:i?.minQty||""},
      {name:"unit",label:t("itemUnit"),value:i?.unit||"",max:20,ph:t("itemUnitPh")},{name:"sku",label:t("itemSku"),value:i?.sku||"",max:40},
      {name:"openExp",label:t("openExp"),type:"date",value:i?.openExp||""}],
    top: typeof barcodeField==="function" ? barcodeField(i) : "",
    del: i ? {label:t("del"), run:async()=>{ const ok = await remove("items", i.id); if(ok) setTimeout(itemsSheet, 30); return ok; }} : null,
    submit: async v=>{ if(!v.name){ toast(t("ePartyName")); return false; }
      const bc = String(v.barcode||"").replace(/\s+/g,""); if(bc && S.items.some(o=>o.id!==i?.id && o.barcode===bc)){ toast(t("bcDup")); return false; }
      const ok = await save("items", i?.id, {...(i?strip(i):{createdAt:Date.now()}), name:v.name.slice(0,120), price:num(v.price), cost:num(v.cost), tax:num(v.tax), unit:(v.unit||"").slice(0,20), sku:(v.sku||"").slice(0,40),
        service:v.service==="1", openQty:num(v.openQty), minQty:num(v.minQty), openDate:i?.openDate||today(),
        barcode:String(v.barcode||"").replace(/\s+/g,"").slice(0,48), openExp:validDate(v.openExp)?v.openExp:""}, true);
      if(ok && S.btab!=="stock") setTimeout(itemsSheet, 30); return ok; }});
}

/* ----- reports ----- */
function viewReports(){
  const per = S.rper || "month"; if(!S.rstart) S.rstart = monthStartOf(today());
  let a, b;
  if(per==="month"){ a = S.rstart; b = monthEnd(a); }
  else if(per==="bi"){ const d = parseD(S.rstart), m0 = d.getMonth() - d.getMonth()%2; a = iso(new Date(d.getFullYear(), m0, 1)); b = monthEnd(addMonths(a,1)); }
  else { const y = parseD(S.rstart).getFullYear(); a = `${y}-01-01`; b = `${y}-12-31`; }
  const inP = x => inRange(x.date,a,b), invs = liveInv().filter(inP);
  const tot = tp => invs.filter(x=>x.type===tp).reduce((o,x)=>{ const c = invCalc(x); o.net += c.net; o.tax += c.tax; return o; }, {net:0,tax:0});
  const s = tot("sale"), sr = tot("saleReturn"), pu = tot("purchase"), pr = tot("purchaseReturn");
  const sales = s.net - sr.net, purch = pu.net - pr.net, tOut = s.tax - sr.tax, tIn = pu.tax - pr.tax, tDue = tOut - tIn;
  const prev = LANG==="en" ? "chevE" : "chevS", next = LANG==="en" ? "chevS" : "chevE";
  const label = per==="year" ? `<span class="num">${parseD(a).getFullYear()}</span>` : per==="bi" ? `${MONTHS[LANG][parseD(a).getMonth()]} – ${monthName(b)}` : monthName(a);
  let h = `<div class="seg three-seg" role="group">${[["month",t("rMonth")],["bi",t("rQuarter")],["year",t("rYear")]].map(([k,l])=>`<button data-act="rper" data-id="${k}" aria-pressed="${per===k}">${l}</button>`).join("")}</div>
    <div class="daybar"><button class="iconbtn" data-act="rnav" data-id="-1">${icon(prev)}</button><div class="d"><b>${label}</b></div><button class="iconbtn" data-act="rnav" data-id="1">${icon(next)}</button></div>`;
  h += `<div class="kpis"><div class="kpi"><span class="label">${t("rSales")}</span><b class="pos">${money(sales)}</b></div><div class="kpi"><span class="label">${t("rPurch")}</span><b>${money(purch)}</b></div>
    <div class="kpi hero ${sales-purch<0?"neg":""}"><span class="label">${t("rGross")}</span><b>${money(Math.abs(sales-purch))}</b></div></div>`;
  h += `<div class="panel"><span class="label">${t("taxTotal")} · ${label}</span><div class="kv"><div><span>${t("rTaxOut")}</span><b>${money(tOut)}</b></div><div><span>${t("rTaxIn")}</span><b>− ${money(tIn)}</b></div></div>
    <div class="total"><span class="label">${tDue>=0?t("rTaxDue"):t("rTaxRefund")}</span><b class="${tDue>=0?"due":"pos"}">${money(Math.abs(tDue))}</b></div><span class="hint">${t("rTaxNote")}</span></div>`;
  // aging of what customers owe, from open sales invoices (by due date)
  const ag = [0,0,0,0,0]; S.invoices.filter(x=>!x.void && x.type==="sale").forEach(x=>{ const left = invCalc(x).total-invPaid(x); if(left<=0.005) return; const d = -daysTo(x.dueDate||x.date);
    ag[d<=0?0:d<=30?1:d<=60?2:d<=90?3:4] += left; });
  const agL = ["rAge0","rAge30","rAge60","rAge90","rAge90p"], agT = sum(ag);
  h += `<div class="panel"><span class="label">${t("rAging")}</span>${agT>0.005?agL.map((k,i)=>`<div class="cat"><span>${t(k)}</span><b class="${i>=3&&ag[i]?"negv":""}">${money(ag[i])}</b><div class="bar"><span style="width:${ag[i]/agT*100}%"></span></div></div>`).join(""):`<span class="hint">${t("allGood")}</span>`}</div>`;
  const byC = {}; invs.filter(x=>x.type==="sale").forEach(x=>{ byC[x.partyId] = (byC[x.partyId]||0) + invCalc(x).net; });
  const top = Object.entries(byC).sort((x,y)=>y[1]-x[1]).slice(0,6), mx = top.length ? top[0][1] : 1;
  if(top.length) h += `<div class="panel"><span class="label">${t("rTop")}</span>${top.map(([pid,v])=>`<div class="cat"><span>${esc((partyById(pid)||{}).name||"")}</span><b>${money(v)}</b><div class="bar"><span style="width:${v/mx*100}%"></span></div></div>`).join("")}</div>`;
  return h + `<button class="btn ghost" data-act="exportInv">${icon("wallet")}${t("exportInv")}</button>`;
}
function exportInvoices(){
  const rows = [[t("invNoS"),t("date"),LANG==="en"?"Type":"النوع",t("pName"),t("pTaxNo"),t("subTotal"),t("taxTotal"),t("grandTotal"),t("paidL"),t("remainingL"),LANG==="en"?"Status":"الحالة"]];
  S.invoices.filter(x=>!x.void).sort((a,b)=>(a.date||"").localeCompare(b.date||"")).forEach(x=>{ const c = invCalc(x), p = partyById(x.partyId)||{}, pd = invPaid(x);
    rows.push([x.no, x.date, t(INV_T[x.type]), p.name||"", p.taxNo||"", c.net, c.tax, c.total, isDraft(x.type)?"":pd, isDraft(x.type)?"":r2(c.total-pd), t({paid:"stPaid",partial:"stPartial",unpaid:"stUnpaid",overdue:"stOverdue",quote:"stQuote"}[invState(x)])]); });
  const csv = "﻿" + rows.map(r=>r.map(v=>{ const s = String(v??""); return /[",\n]/.test(s) ? `"${s.replace(/"/g,'""')}"` : s; }).join(",")).join("\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"})); a.download = `daftar-invoices-${today()}.csv`; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href), 4000);
}

/* ----- home alerts for the books ----- */
function bookAlerts(){
  const out = [];
  const od = S.invoices.filter(x=>!x.void && x.type==="sale" && invState(x)==="overdue");
  if(od.length) out.push(["bad","file", t("aOverdueInv",{n:`<span class="num">${od.length}</span>`, x:money(sum(od,x=>invCalc(x).total-invPaid(x)))})]);
  const ch = S.cheques.filter(c=>(c.status==="pending"||c.status==="deposited"||c.status==="handed") && daysTo(c.dueDate)<=7);
  if(ch.length) out.push(["warn","bank", t("aChequesDue",{n:`<span class="num">${ch.length}</span>`, x:money(sum(ch,c=>num(c.amount)))})]);
  const low = typeof lowItems==="function" ? lowItems() : []; if(low.length) out.push(["warn","tag", t("aLowStock",{n:`<span class="num">${low.length}</span>`}) + ": " + low.slice(0,3).map(i=>esc(i.name)).join("، ")]);
  const rd = typeof radarAlert==="function" ? radarAlert() : null; if(rd) out.unshift(rd);
  return out;
}

/* ----- actions ----- */
const _q0 = A.q;
Object.assign(A, {
  q: id => { if(id==="pos"){ closeSheet(); posOpen(); return; } if(id==="inv"){ closeSheet(); A.newInv("sale"); } else if(id==="rec"){ closeSheet(); voucherForm(null, {type:"receipt"}); } else _q0(id); },
  btab: id => { S.btab = id; scrollTo(0,0); render(); },
  ifilter: id => { S.ifilter = id; render(); }, pfilter: id => { S.pfilter = id; render(); }, cdir: id => { S.cdir = id; render(); },
  rper: id => { S.rper = id; render(); },
  rnav: id => { const n = Number(id), per = S.rper||"month"; S.rstart = per==="year" ? addMonths(S.rstart, 12*n) : addMonths(S.rstart, (per==="bi"?2:1)*n); render(); },
  newInv: (id, el) => { closeSheet(); const pid = el && el.dataset.p; if(!S.parties.length){ partyForm(null, {kind:id==="purchase"?"supplier":"customer"}, nid=>setTimeout(()=>invForm(null,{type:id, partyId:nid}),30)); return; } invForm(null, {type:id||"sale", partyId:pid||""}); },
  viewInv: id => { closeSheet(); viewInvSheet(id); },
  editInv: id => { closeSheet(); invForm(invById(id)); },
  dupInv: id => { const x = invById(id); if(!x) return; closeSheet(); invForm(null, {type:x.type, partyId:x.partyId, lines:x.lines, incTax:x.incTax, notes:x.notes, unitId:x.unitId}); },
  retInv: id => { const x = invById(id); if(!x) return; closeSheet(); invForm(null, {type:x.type==="sale"?"saleReturn":"purchaseReturn", partyId:x.partyId, lines:x.lines, incTax:x.incTax, srcId:x.id, unitId:x.unitId}); },
  poToInv: id => { const x = invById(id); if(!x) return; closeSheet(); invForm(null, {type:"purchase", partyId:x.partyId, lines:x.lines, incTax:x.incTax, notes:x.notes, srcId:x.id, unitId:x.unitId}); },
  quoteToInv: id => { const x = invById(id); if(!x) return; closeSheet(); invForm(null, {type:"sale", partyId:x.partyId, lines:x.lines, incTax:x.incTax, notes:x.notes, srcId:x.id, unitId:x.unitId}); },
  payInv: id => { const x = invById(id); if(!x) return; closeSheet(); voucherForm(null, {type:isSaleSide(x.type)?"receipt":"payment", partyId:x.partyId, invoiceId:x.id, amount:String(r2(invCalc(x).total-invPaid(x)))}); },
  printInv: id => { const x = invById(id); if(x){ closeSheet(); printDoc(invDocHtml(x)); } },
  shareInv: id => { const x = invById(id); if(x) openWaText((partyById(x.partyId)||{}).phone, invWaText(x)); },
  addLine: () => { const box = document.getElementById("invLines"); if(!box) return; const ls = readLines(); ls.push({name:"",qty:1,price:"",tax:taxRate()}); box.innerHTML = ls.map(lineRow).join(""); const n = box.querySelectorAll(".ln-name"); if(n.length) n[n.length-1].focus(); invTotals(); },
  delLine: id => { const box = document.getElementById("invLines"); if(!box) return; const ls = readLines(); ls.splice(Number(id),1); if(!ls.length) ls.push({name:"",qty:1,price:"",tax:taxRate()}); box.innerHTML = ls.map(lineRow).join(""); invTotals(); },
  payAll: id => { const el = document.getElementById("f_paidNow"); if(el) el.value = id; },
  quickParty: (id, el) => { if(document.getElementById("qparty")) return; el.closest(".inlinepick").insertAdjacentHTML("afterend", `<div class="inlineadd"><input id="qparty" maxlength="100" placeholder="${esc(t("pName"))}"><button type="button" class="btn sm primary" data-act="quickPartySave" data-id="${id}">${t("add")}</button></div>`); document.getElementById("qparty").focus(); },
  quickPartySave: async id => { const sel = document.getElementById("f_partyId"), inp = document.getElementById("qparty"), nm = (inp && inp.value || "").trim(); if(!sel || !nm){ toast(t("ePartyName")); return; }
    const pid = newId(); if(!await save("parties", pid, {name:nm.slice(0,100), kind:id==="purchase"?"supplier":"customer", createdAt:Date.now(), openBal:0}, true)) return;
    sel.insertAdjacentHTML("beforeend", `<option value="${esc(pid)}">${esc(nm)}</option>`); sel.value = pid; inp.closest(".inlineadd").remove(); toast(t("added",{x:nm})); },
  newParty: () => partyForm(null, {kind:S.pfilter==="supplier"?"supplier":"customer"}),
  editParty: id => { closeSheet(); partyForm(partyById(id)); },
  viewParty: id => { S.stFrom = ""; viewPartySheet(id); },
  stRange: (id, el) => { S.stFrom = el.dataset.r==="month" ? monthStartOf(today()) : ""; viewPartySheet(id); },
  shareSt: id => { const p = partyById(id); if(p) openWaText(p.phone, stWaText(id)); },
  printSt: id => { if(partyById(id)){ closeSheet(); printDoc(stDocHtml(id)); } },
  newVoucher: (id, el) => { closeSheet(); voucherForm(null, {type:id==="payment"?"payment":"receipt", partyId:(el&&el.dataset.p)||""}); if(el && el.dataset.cheque){ const r = document.querySelector('#sheetBody [name="method"][value="cheque"]'); if(r){ r.checked = true; chFieldsVis(); } } },
  editVoucher: id => { const v = S.vouchers.find(x=>x.id===id); if(v){ closeSheet(); voucherForm(v); } },
  viewCheque: id => chequeSheet(id), chSet: (id, el) => chSet(id, el.dataset.s),
  items: () => itemsSheet(), newItem: () => itemForm(null), editItem: id => itemForm(S.items.find(i=>i.id===id)),
  exportInv: () => exportInvoices(),
});
document.addEventListener("input", e=>{
  if(e.target.closest && e.target.closest("#invLines")){
    if(e.target.dataset.f==="name"){ const it = S.items.find(i=>i.name===e.target.value); if(it){ const r = e.target.closest(".ln"), pr = r.querySelector('[data-f="price"]'), tx = r.querySelector('[data-f="tax"]');
      const p = INV && !isSaleSide(INV.type) ? (num(it.cost)||num(it.price)) : num(it.price); if(pr && !num(pr.value) && p) pr.value = p; if(tx && it.tax!=null) tx.value = String(num(it.tax)); } }
    invTotals(); }
  if(e.target.id==="f_discount") invTotals();
  if(e.target.id==="iq"||e.target.id==="pq"){ S[e.target.id] = e.target.value; const id = e.target.id, pos = e.target.selectionStart; render(); const el = document.getElementById(id); if(el){ el.focus(); try{ el.setSelectionRange(pos,pos); }catch(_){} } }
});
document.addEventListener("change", e=>{
  if(e.target.closest && e.target.closest("#invLines")) invTotals();
  if(e.target.name==="incTax") invTotals();
  if(e.target.name==="method") chFieldsVis();
  if(e.target.id==="f_partyId" && e.target.dataset.vtype){ const v = vals(); voucherForm(null, {type:e.target.dataset.vtype, partyId:e.target.value, amount:v.amount}); }
});
/* =====================================================================
   Inventory: warehouses, stock from invoices, adjustments, transfers,
   stock counts, average cost, low-stock alerts.
   ===================================================================== */
Object.assign(L, {
  bkStock:["المخزون","Stock"], stores:["المستودعات","Warehouses"], storeMain:["المستودع الرئيسي","Main warehouse"], storeNew:["مستودع جديد","New warehouse"], storeName:["اسم المستودع","Warehouse name"],
  allStores:["كل المستودعات","All warehouses"], onHand:["الكمية","On hand"], stValue:["قيمة المخزون","Stock value"], avgCost:["متوسط التكلفة","Average cost"], lowStock:["قرب يخلص","Low"],
  minQty:["حد التنبيه","Alert below"], openQty:["الكمية الافتتاحية","Opening quantity"], isService:["نوعه","Type"], kProduct:["منتج بمخزون","Stocked product"], kService:["خدمة (بدون مخزون)","Service (no stock)"],
  smNew:["حركة مخزون","Stock movement"], smType:["شو صار؟","What happened?"], smIn:["زيادة","Add"], smOut:["نقص / تالف","Remove / damaged"], smMove:["نقل لمستودع ثاني","Transfer"], smCount:["جرد","Stock count"],
  smQty:["الكمية","Quantity"], smActual:["الكمية الفعلية بالمستودع","Actual quantity counted"], smTo:["لوين؟","To which warehouse?"], smFrom:["من أي مستودع؟","From which warehouse?"],
  smSaved:["انحفظت حركة المخزون","Stock movement saved"], eItem:["اختار الصنف","Pick an item"], eStores:["اختار مستودعين مختلفين","Pick two different warehouses"],
  movements:["الحركات","Movements"], noStock:["ما في أصناف بمخزون لسا. ضيف صنف، أو اعمل فاتورة شراء وبتنضاف الأصناف لحالها.","No stocked items yet. Add an item, or record a purchase bill and items are added for you."],
  aLowStock:["أصناف قربت تخلص: {n}","Items running low: {n}"], wNoStock:["انتبه: {x} ما بيكفي بالمستودع (موجود {n})","Heads up: not enough {x} in stock ({n} left)"],
  invStore:["من أي مستودع؟","Which warehouse?"], smCountDiff:["الفرق: {x}","Difference: {x}"], mvInv:["فاتورة","Invoice"], mvAdj:["تعديل","Adjustment"], mvTr:["نقل","Transfer"], mvOpen:["افتتاحي","Opening"],
});
["stores","stockmoves"].forEach(c=>{ if(!COLS.includes(c)) COLS.push(c); S[c] = S[c] || []; });

const MAIN_STORE = "main";
const storeList = () => [{id:MAIN_STORE, name:t("storeMain")}, ...S.stores.filter(s=>!s.archived && s.id!==MAIN_STORE).sort((a,b)=>(a.createdAt||0)-(b.createdAt||0))];
const storeName = id => (storeList().find(s=>s.id===id) || {name:t("storeMain")}).name;
const itemByName = n => { const k = String(n||"").trim().toLowerCase(); return k ? S.items.find(i=>String(i.name).trim().toLowerCase()===k) : null; };
const itemOf = l => l.nostock ? null : (l.itemId && S.items.find(i=>i.id===l.itemId)) || itemByName(l.name);   // nostock: moved-in history lines, already counted in opening quantities
const stocked = i => i && !i.service;
const invStockSign = tp => tp==="sale" ? -1 : tp==="saleReturn" ? 1 : tp==="purchase" ? 1 : tp==="purchaseReturn" ? -1 : 0;
/* every stock movement, from invoices, manual moves and opening quantities */
function stockMoves(itemId){
  const out = [];
  const it = S.items.find(i=>i.id===itemId);
  if(it && num(it.openQty)) out.push({date:it.openDate||"0000-00-00", store:MAIN_STORE, qty:num(it.openQty), kind:"open", cost:num(it.cost)});
  liveInv().forEach(x=>{ const sg = invStockSign(x.type); if(!sg) return; const c = invCalc(x);
    c.rows.forEach(l=>{ const i = itemOf(l); if(!i || i.id!==itemId || !stocked(i)) return;
      out.push({date:x.date, store:x.storeId||MAIN_STORE, qty:sg*num(l.qty), kind:"inv", ref:x, unit: num(l.qty) ? l.netA/num(l.qty) : 0}); }); });
  S.stockmoves.filter(m=>m.itemId===itemId).forEach(m=>{
    if(m.type==="transfer"){ out.push({date:m.date, store:m.storeId||MAIN_STORE, qty:-num(m.qty), kind:"tr", ref:m}); out.push({date:m.date, store:m.toStoreId||MAIN_STORE, qty:num(m.qty), kind:"tr", ref:m}); }
    else out.push({date:m.date, store:m.storeId||MAIN_STORE, qty:num(m.qty), kind:"adj", ref:m});
  });
  return out.sort((a,b)=>(a.date||"").localeCompare(b.date||""));
}
function qtyOf(itemId, storeId){ return r2(sum(stockMoves(itemId).filter(m=>!storeId || m.store===storeId), m=>m.qty)); }
function avgCostOf(itemId){
  const it = S.items.find(i=>i.id===itemId); if(!it) return 0;
  let q = num(it.openQty), v = num(it.openQty)*num(it.cost);
  liveInv().filter(x=>x.type==="purchase").forEach(x=>invCalc(x).rows.forEach(l=>{ const i = itemOf(l); if(i && i.id===itemId){ q += num(l.qty); v += l.netA; } }));
  return q>0 ? v/q : num(it.cost);
}
const lowItems = () => S.items.filter(i=>stocked(i) && num(i.minQty)>0 && qtyOf(i.id)<=num(i.minQty));

/* ----- stock page ----- */
function viewStock(){
  const st = S.sstore || "", q = (S.sq||"").trim().toLowerCase();
  const items = S.items.filter(stocked).filter(i=>!q || [i.name,i.sku].some(v=>String(v||"").toLowerCase().includes(q))).map(i=>{ const n = qtyOf(i.id, st||null), c = avgCostOf(i.id); return {i, n, c, v:n*c}; })
    .sort((a,b)=>String(a.i.name).localeCompare(String(b.i.name)));
  const stores = storeList();
  let h = `<div class="kpis three"><div class="kpi"><span class="label">${t("stValue")}</span><b>${money(sum(items,x=>Math.max(0,x.v)))}</b></div><div class="kpi"><span class="label">${t("items")}</span><b class="num">${items.length}</b></div><div class="kpi ${lowItems().length?"neg":""}"><span class="label">${t("lowStock")}</span><b class="num">${lowItems().length}</b></div></div>`;
  h += `<div class="chiprow">${[["",t("allStores")],...stores.map(s=>[s.id,s.name])].map(([k,l])=>`<button class="chipbtn" data-act="sstore" data-id="${esc(k)}" aria-pressed="${st===k}">${esc(l)}</button>`).join("")}<button class="chipbtn add" data-act="storesSheet">${icon("gear")}${t("stores")}</button></div>`;
  h += `<div class="two"><button class="btn" data-act="newItem">${icon("plus")}${t("itemNew")}</button><button class="btn" data-act="smNew">${icon("route")}${t("smNew")}</button></div>`;
  h += `<div class="panel"><div class="searchrow"><input id="sq" type="search" placeholder="${esc(t("qSearchName"))}" value="${esc(S.sq||"")}" autocomplete="off"></div>`;
  if(!items.length) return h + `<span class="hint">${t("noStock")}</span></div>`;
  return h + `<div class="list">${items.map(({i,n,c,v})=>{ const low = num(i.minQty)>0 && qtyOf(i.id)<=num(i.minQty);
    return `<button class="row" data-act="viewItem" data-id="${esc(i.id)}"><span class="tx-ic">${icon("tag")}</span><div class="m"><b>${esc(i.name)}</b><span class="sub">${i.sku?esc(i.sku)+" · ":""}${t("avgCost")} ${fmt(c)}${low?` · <span class="negv">${t("lowStock")}</span>`:""}</span></div>
      <div class="col end"><b class="${n<0?"negv":""}"><span class="num">${fmt(n)}</span> ${esc(i.unit||"")}</b><span class="sub">${money(Math.max(0,v))}</span></div></button>`; }).join("")}</div></div>`;
}
function itemSheet(id){
  const i = S.items.find(x=>x.id===id); if(!i) return;
  const mv = stockMoves(id), c = avgCostOf(id);
  openSheet({title:i.name, noSave:true, html:`
    <div class="kv">${storeList().map(s=>`<div><span>${esc(s.name)}</span><b class="num">${fmt(qtyOf(id,s.id))} ${esc(i.unit||"")}</b></div>`).join("")}
      <div><span>${t("avgCost")}</span><b>${money(c)}</b></div><div><span>${t("itemPrice")}</span><b>${money(num(i.price))}</b></div></div>
    <div class="total"><span class="label">${t("onHand")}</span><b>${fmt(qtyOf(id))} ${esc(i.unit||"")} · ${money(qtyOf(id)*c)}</b></div>
    <div class="grid2"><button type="button" class="btn primary" data-act="smNew" data-id="${esc(id)}">${icon("route")}${t("smNew")}</button><button type="button" class="btn" data-act="editItem" data-id="${esc(id)}">${icon("gear")}${t("edit")}</button></div>
    <span class="label">${t("movements")}</span>
    <div class="list">${mv.slice(-40).reverse().map(m=>`<div class="row static"><div class="m"><b>${m.kind==="inv"?esc(t(INV_T[m.ref.type])+" "+(m.ref.no||"")):m.kind==="tr"?t("mvTr"):m.kind==="open"?t("mvOpen"):esc(m.ref.note||t("mvAdj"))}</b><span class="sub">${m.date&&m.date!=="0000-00-00"?fdate(m.date)+" · ":""}${esc(storeName(m.store))}</span></div><b class="${m.qty<0?"negv":"pos"}">${m.qty>0?"+":""}${fmt(m.qty)}</b></div>`).join("") || `<span class="hint">${t("noTx")}</span>`}</div>`});
}
function stockMoveForm(itemId){
  const stores = storeList(), items = S.items.filter(stocked).sort((a,b)=>String(a.name).localeCompare(String(b.name)));
  if(!items.length){ toast(t("noStock")); return; }
  openSheet({title:t("smNew"), saveLabel:t("record"),
    fields:[{name:"itemId",label:t("lnItem"),type:"select",options:[["",""],...items.map(i=>[i.id,i.name])],value:itemId||""},
      {name:"type",label:t("smType"),type:"chips",options:[["in",t("smIn")],["out",t("smOut")],["count",t("smCount")],...(stores.length>1?[["transfer",t("smMove")]]:[])],value:"in"},
      {name:"qty",label:t("smQty"),type:"money",big:true,value:"",hint:""},
      ...(stores.length>1?[{name:"storeId",label:t("smFrom"),type:"select",options:stores.map(s=>[s.id,s.name]),value:S.sstore||MAIN_STORE},{name:"toStoreId",label:t("smTo"),type:"select",options:stores.map(s=>[s.id,s.name]),value:(stores[1]||{}).id||MAIN_STORE}]:[])],
    more:[{name:"date",label:t("date"),type:"date",value:today()},{name:"note",label:t("note"),value:"",max:120}],
    submit: async v=>{
      const it = S.items.find(i=>i.id===v.itemId); if(!it){ toast(t("eItem")); return false; }
      const store = v.storeId || MAIN_STORE, q = num(v.qty), date = validDate(v.date)?v.date:today();
      let data;
      if(v.type==="transfer"){ if(q<=0){ toast(t("eAmount")); return false; } if(v.toStoreId===store){ toast(t("eStores")); return false; }
        data = {type:"transfer", itemId:it.id, qty:q, storeId:store, toStoreId:v.toStoreId||MAIN_STORE}; }
      else if(v.type==="count"){ const now = qtyOf(it.id, store), d = r2(q - now); if(!d){ closeSheet(); toast(t("smSaved")); return true; } data = {type:"count", itemId:it.id, qty:d, storeId:store, counted:q}; }
      else { if(q<=0){ toast(t("eAmount")); return false; } data = {type:"adjust", itemId:it.id, qty: v.type==="out" ? -q : q, storeId:store}; }
      const ok = await save("stockmoves", null, {...data, date, note:(v.note||"").slice(0,120), createdAt:Date.now()});
      if(ok) toast(t("smSaved")); return ok;
    }});
  smHint();
}
function smHint(){
  const el = document.getElementById("f_qty_hint"); if(!el) return;
  const tp = (document.querySelector('#sheetBody [name="type"]:checked')||{}).value, it = (document.getElementById("f_itemId")||{}).value, st = (document.getElementById("f_storeId")||{}).value || MAIN_STORE;
  const lab = document.querySelector('label[for="f_qty"]'); if(lab) lab.textContent = tp==="count" ? t("smActual") : t("smQty");
  const to = document.getElementById("f_toStoreId"); if(to) to.closest(".field").hidden = tp!=="transfer";
  if(!it){ el.innerHTML = ""; return; }
  const now = qtyOf(it, st), q = num((document.getElementById("f_qty")||{}).value);
  el.innerHTML = `${t("onHand")}: <b class="num">${fmt(now)}</b>${tp==="count" && (document.getElementById("f_qty")||{}).value!=="" ? " · "+t("smCountDiff",{x:`<span class="num">${(q-now>0?"+":"")+fmt(q-now)}</span>`}) : ""}`;
}
function storesSheet(){
  openSheet({title:t("stores"), saveLabel:t("add"), html:`<div class="list">${storeList().map(s=>`<div class="row static"><span class="tx-ic">${icon("building")}</span><div class="m"><b>${esc(s.name)}</b><span class="sub">${t("stValue")} ${money(sum(S.items.filter(stocked),i=>Math.max(0,qtyOf(i.id,s.id))*avgCostOf(i.id)))}</span></div></div>`).join("")}</div>`,
    fields:[{name:"name",label:t("storeNew"),value:"",max:60,ph:t("storeName")}],
    submit: async v=>{ if(!v.name){ toast(t("ePartyName")); return false; } if(await save("stores", null, {name:v.name.slice(0,60), createdAt:Date.now()}, true)){ toast(t("added",{x:v.name})); setTimeout(storesSheet,30); return true; } return false; }});
}
function stockWarn(inv){
  if(inv.type!=="sale" && inv.type!=="purchaseReturn") return;
  for(const l of inv.lines||[]){ const i = itemOf(l); if(!stocked(i)) continue; const n = qtyOf(i.id, inv.storeId||MAIN_STORE);
    if(n < 0){ toast(t("wNoStock",{x:i.name, n:fmt(n + num(l.qty))})); return; } }
}

Object.assign(A, {
  sstore: id => { S.sstore = id; render(); },
  viewItem: id => itemSheet(id), smNew: id => { closeSheet(); stockMoveForm(id||""); }, storesSheet: () => storesSheet(),
});
document.addEventListener("input", e=>{ if(e.target.id==="f_qty" && document.querySelector('#sheetBody [name="toStoreId"], #sheetBody [name="type"][value="count"]')) smHint();
  if(e.target.id==="sq"){ S.sq = e.target.value; const pos = e.target.selectionStart; render(); const el = document.getElementById("sq"); if(el){ el.focus(); try{ el.setSelectionRange(pos,pos); }catch(_){} } } });
document.addEventListener("change", e=>{ if(["type","itemId","storeId"].includes(e.target.name) && document.querySelector('#sheetBody [name="type"][value="count"]')) smHint(); });
/* =====================================================================
   General ledger: chart of accounts, journal entries built automatically
   from everything in the app (double entry), manual journals,
   trial balance, income statement, balance sheet, account ledger.
   ===================================================================== */
Object.assign(L, {
  bkGl:["المحاسبة","Accounting"], glTree:["شجرة الحسابات","Chart of accounts"], glJournal:["القيود","Journal"], glTB:["ميزان المراجعة","Trial balance"], glIS:["قائمة الدخل","Income statement"], glBS:["الميزانية","Balance sheet"],
  glNewJ:["قيد يدوي","Manual entry"], glAcc:["الحساب","Account"], glDebit:["مدين","Debit"], glCredit:["دائن","Credit"], glTotal:["المجموع","Total"], glBal:["الرصيد","Balance"],
  glUnbal:["القيد مش موزون: المدين {d} والدائن {c}","Entry doesn't balance: debit {d}, credit {c}"], glSaved:["انحفظ القيد","Entry saved"], glLines2:["لازم سطرين عالأقل بمبالغ","At least two lines with amounts"],
  glNewAcc:["حساب جديد","New account"], glAccName:["اسم الحساب","Account name"], glParent:["تحت أي حساب؟","Under which account?"], glCode:["الرقم","Code"],
  glAssets:["الأصول","Assets"], glLiab:["الخصوم","Liabilities"], glEquity:["حقوق الملكية","Equity"], glRev:["الإيرادات","Revenue"], glExp:["المصاريف","Expenses"],
  glNetProfit:["صافي الربح","Net profit"], glNetLoss:["صافي الخسارة","Net loss"], glCurProfit:["أرباح الفترة","Profit for the period"], glLE:["الخصوم وحقوق الملكية","Liabilities & equity"],
  glBalanced:["الميزانية موزونة","Balanced"], glAuto:["تلقائي","Auto"], glManual:["يدوي","Manual"], glAsOf:["لغاية {d}","As of {d}"], glFromTo:["من {a} لـ {b}","{a} to {b}"],
  glHint:["كل حركة بتسجّلها (فاتورة، قبض، صرف، مصروف، راتب، شيك) بتعمل قيدها هون لحالها، فما بتحتاج تعرف محاسبة. القيد اليدوي للحالات الخاصة بس.","Every move you record (invoice, receipt, payment, expense, wage, cheque) posts its own entry here, so no accounting knowledge needed. Manual entries are for special cases only."],
  glExport:["صدّر الميزان Excel","Export trial balance (Excel)"], glLedgerOf:["حركة حساب: {x}","Ledger: {x}"], glOpening:["رصيد افتتاحي","Opening balance"],
  // default accounts
  a1:["الأصول","Assets"], a11:["الصندوق (كاش)","Cash"], a12:["البنك","Bank"], a13:["ذمم الزباين","Accounts receivable"], a14:["المخزون","Inventory"], a15:["شيكات برسم التحصيل","Cheques to collect"], a16:["ضريبة المشتريات (مدخلات)","Input tax"], a17:["سلف الموظفين","Staff advances"],
  a2:["الخصوم","Liabilities"], a21:["ذمم الموردين","Accounts payable"], a22:["شيكات آجلة الدفع","Post-dated cheques payable"], a23:["ضريبة المبيعات المستحقة","Sales tax payable"], a24:["رواتب مستحقة","Wages payable"], a25:["الضمان الاجتماعي المستحق","Social security payable"], a26:["ضريبة دخل مقتطعة","Income tax withheld"],
  a3:["حقوق الملكية","Equity"], a31:["رأس المال","Capital"], a32:["جاري الشركاء","Owners' drawings"], a33:["أرصدة افتتاحية","Opening balances"],
  a4:["الإيرادات","Revenue"], a41:["المبيعات","Sales"], a42:["مردودات المبيعات","Sales returns"], a43:["إيرادات المشاريع والخدمات","Project & service income"],
  a5:["المصاريف","Expenses"], a51:["تكلفة البضاعة المباعة","Cost of goods sold"], a52:["الرواتب والأجور","Wages & salaries"], a53:["مصاريف التشغيل","Operating expenses"], a54:["عمولات التطبيقات","App commissions"], a55:["فروقات جرد المخزون","Stock count differences"], a56:["حصة الشركة بالضمان","Employer social security"], a57:["مشتريات خدمات ومواد","Purchased services & supplies"],
});
["journals","accounts"].forEach(c=>{ if(!COLS.includes(c)) COLS.push(c); S[c] = S[c] || []; });

const ACC_BASE = [["1",null,"A"],["11","1"],["12","1"],["13","1"],["14","1"],["15","1"],["16","1"],["17","1"],
  ["2",null,"L"],["21","2"],["22","2"],["23","2"],["24","2"],["25","2"],["26","2"],
  ["3",null,"E"],["31","3"],["32","3"],["33","3"],
  ["4",null,"R"],["41","4"],["42","4"],["43","4"],
  ["5",null,"X"],["51","5"],["52","5"],["53","5"],["54","5"],["55","5"],["56","5"],["57","5"]];
/* the full chart: base accounts + one sub-account per expense category + the user's own accounts */
function chart(){
  const m = new Map();
  ACC_BASE.forEach(([code,parent])=>m.set(code, {code, parent, name:t("a"+code), base:true}));
  const cats = new Set(S.expenses.map(x=>x.category).filter(Boolean)); let n = 1;
  [...cats].sort().forEach(c=>{ const code = "53"+String(n++).padStart(2,"0"); m.set(code, {code, parent:"53", name:catLabel(c), cat:c}); });
  S.accounts.filter(a=>!a.archived).forEach(a=>m.set(a.code, {code:a.code, parent:a.parent, name:a.name, id:a.id, custom:true}));
  return m;
}
const accRoot = code => String(code)[0];
const accSide = code => ["1","5"].includes(accRoot(code)) ? 1 : -1;   // normal debit balance for assets & expenses
const catAcc = (C, cat) => { for(const a of C.values()) if(a.cat===cat) return a.code; return "53"; };
const payAcc = m => m==="cash" || !m ? "11" : "12";
/* every journal entry, derived from the data (never stored), plus manual ones */
function journal(){
  const C = chart(), out = [];
  const E = (date, ref, txt, lines, auto=true) => { const ls = lines.filter(l=>Math.abs(l[1])>0.004); if(ls.length) out.push({date, ref, txt, auto, lines:ls.map(([acc,amt,note])=>({acc, dr:amt>0?r2(amt):0, cr:amt<0?r2(-amt):0, note}))}); };
  // party opening balances
  S.parties.forEach(p=>{ const b = num(p.openBal); if(b) E(p.openDate||"0000-01-01", p, `${t("glOpening")} · ${p.name}`, b>0 ? [["13",b],["33",-b]] : [["33",-b],["21",b]]); });
  // stock opening
  S.items.forEach(i=>{ const v = num(i.openQty)*num(i.cost); if(v && !i.service) E(i.openDate||"0000-01-01", i, `${t("glOpening")} · ${i.name}`, [["14",v],["33",-v]]); });
  // invoices
  liveInv().forEach(x=>{ const c = invCalc(x), p = (partyById(x.partyId)||{}).name||"", txt = `${t(INV_T[x.type])} ${x.no||""} · ${p}`;
    let stockCost = 0, stockBuy = 0, other = 0;
    c.rows.forEach(l=>{ const i = itemOf(l); if(stocked(i)){ stockCost += num(l.qty)*avgCostOf(i.id); stockBuy += l.netA; } else other += l.netA; });
    if(x.type==="sale") E(x.date, x, txt, [["13",c.total],["41",-c.net],["23",-c.tax],["51",stockCost],["14",-stockCost]]);
    else if(x.type==="saleReturn") E(x.date, x, txt, [["42",c.net],["23",c.tax],["13",-c.total],["14",stockCost],["51",-stockCost]]);
    else if(x.type==="purchase") E(x.date, x, txt, [["14",stockBuy],["57",other],["16",c.tax],["21",-c.total]]);
    else if(x.type==="purchaseReturn") E(x.date, x, txt, [["21",c.total],["14",-stockBuy],["57",-other],["16",-c.tax]]);
  });
  // receipts & payments, cheques
  liveVouch().forEach(v=>{ const p = (partyById(v.partyId)||{}).name||"", a = num(v.amount), ch = S.cheques.find(c=>c.voucherId===v.id);
    const txt = `${t(v.type==="receipt"?"vReceipt":"vPayment")} ${v.no||""} · ${p}`;
    if(v.type==="receipt") E(v.date, v, txt, [[v.method==="cheque"?"15":payAcc(v.method), a],["13",-a]]);
    else E(v.date, v, txt, [["21",a],[v.method==="cheque"?"22":payAcc(v.method), -a]]);
    if(ch && ch.status==="cleared") E(ch.statusAt||ch.dueDate||v.date, ch, `${t("cheque")} ${ch.no||""} · ${t("chCleared")}`, ch.dir==="in" ? [["12",a],["15",-a]] : [["22",a],["12",-a]]);
  });
  // project expenses & income, app commissions
  S.expenses.forEach(x=>{ const a = num(x.amount); E(x.date, x, `${catLabel(x.category)}${x.item?" · "+x.item:""}`, [[catAcc(C,x.category), a],[payAcc(x.payBy), -a]]); });
  S.income.forEach(x=>{ const a = num(x.amount), cm = commOf(x); E(x.date, x, `${catLabel(x.category)}${x.note?" · "+x.note:""}`, [[payAcc(x.payBy), a-cm],["54",cm],["43",-a]]); });
  // wages earned (by attendance) and paid
  const ssOn = typeof ssEmpRate==="function";
  const wageDay = (date, ref, s, w) => { const ee = ssOn && s && s.ss ? w*ssEmpRate() : 0, er = ssOn && s && s.ss ? w*ssErRate() : 0, tx = s && num(s.taxMonthly) ? num(s.taxMonthly)/workDaysMonth(date) : 0;
    const wR = r2(w), eeR = r2(ee), txR = r2(tx), erR = r2(er);   // round each part first so the entry always balances
    E(date, ref, `${t("a52")} · ${(s||{}).name||""}`, [["52",wR],["24",-(wR-eeR-txR)],["25",-eeR],["26",-txR],["56",erR],["25",-erR]]); };
  S.attendance.filter(came).forEach(x=>wageDay(x.date, x, staffById(x.staffId), dayPay(x).total));
  S.leaves.filter(l=>l.type!=="unpaid").forEach(l=>{ const s = staffById(l.staffId); if(!s) return; for(let d=l.from; d<=l.to; d=addDays(d,1)){ if(!isOff(d) && !attOf(s.id,d)) wageDay(d, l, s, dayRate(s,d)); } });
  S.payments.forEach(x=>{ const a = num(x.amount); E(x.date, x, `${x.kind==="salary"?t("fromSalary"):t("advance")} · ${(staffById(x.staffId)||{}).name||""}`, [["24",a],[payAcc(x.payBy), -a]]); });
  // stock adjustments & counts (transfers don't change value)
  S.stockmoves.filter(m=>m.type!=="transfer").forEach(m=>{ const v = num(m.qty)*avgCostOf(m.itemId); E(m.date, m, `${m.type==="count"?t("smCount"):t("mvAdj")} · ${(S.items.find(i=>i.id===m.itemId)||{}).name||""}`, [["14",v],["55",-v]]); });
  // manual
  S.journals.forEach(j=>out.push({date:j.date, ref:j, txt:j.note||t("glManual"), auto:false, no:j.no, lines:(j.lines||[]).map(l=>({acc:l.acc, dr:r2(num(l.dr)), cr:r2(num(l.cr)), note:l.note||""}))}));
  return out.sort((a,b)=>(a.date||"").localeCompare(b.date||""));
}
/* balances by account for a date range (b = up to, a = from; balance sheet uses only b) */
function balances(a, b){
  const C = chart(), bal = {}; C.forEach((_,k)=>bal[k]={dr:0,cr:0});
  journal().filter(e=>(!a || e.date>=a) && (!b || e.date<=b)).forEach(e=>e.lines.forEach(l=>{ if(!bal[l.acc]) bal[l.acc] = {dr:0,cr:0}; bal[l.acc].dr += l.dr; bal[l.acc].cr += l.cr; }));
  // roll up into parents
  const kids = code => [...C.values()].filter(x=>x.parent===code).map(x=>x.code);
  const roll = code => { const k = kids(code); if(!k.length) return bal[code]||{dr:0,cr:0}; const s = {dr:(bal[code]||{}).dr||0, cr:(bal[code]||{}).cr||0}; k.forEach(c=>{ const x = roll(c); s.dr += x.dr; s.cr += x.cr; }); return s; };
  const out = {}; C.forEach((acc,k)=>{ const x = roll(k); out[k] = {acc, dr:r2(x.dr), cr:r2(x.cr), net:r2((x.dr-x.cr)*accSide(k))}; });
  return out;
}

/* ----- the accounting page ----- */
function viewLedger(){
  const g = S.gtab || "is";
  if(!S.gend) S.gend = today(); if(!S.gstart) S.gstart = `${today().slice(0,4)}-01-01`;
  let h = `<div class="chiprow">${[["is",t("glIS")],["bs",t("glBS")],["tb",t("glTB")],["j",t("glJournal")],["tree",t("glTree")]].map(([k,l])=>`<button class="chipbtn" data-act="gtab" data-id="${k}" aria-pressed="${g===k}">${l}</button>`).join("")}</div>`;
  h += `<div class="panel daterow"><label>${LANG==="en"?"From":"من"}<input type="date" id="gstart" value="${esc(S.gstart)}"></label><label>${LANG==="en"?"To":"لـ"}<input type="date" id="gend" value="${esc(S.gend)}"></label></div>`;
  if(g==="tree") return h + viewTree();
  if(g==="j") return h + viewJournal();
  if(g==="tb") return h + viewTB();
  if(g==="bs") return h + viewBS();
  return h + viewIS();
}
const accRow = (k, b, lvl=1, strong=false) => `<button class="row arow lvl${lvl}" data-act="accLedger" data-id="${esc(k)}"><div class="m"><b class="${strong?"":"wn"}"><span class="num code">${esc(k)}</span> ${esc(b.acc.name)}</b></div><b class="${b.net<0?"negv":""}">${money(b.net)}</b></button>`;
function viewIS(){
  const B = balances(S.gstart, S.gend), C = chart();
  const kids = p => [...C.values()].filter(a=>a.parent===p).map(a=>a.code).filter(k=>B[k] && (B[k].dr||B[k].cr));
  const rev = B["4"].net, exp = B["5"].net, np = r2(rev-exp);
  return `<div class="panel"><span class="label">${t("glIS")} · ${t("glFromTo",{a:fdate(S.gstart),b:fdate(S.gend)})}</span>
    <div class="list">${accRow("4",B["4"],0,true)}${kids("4").map(k=>accRow(k,B[k])).join("")}</div>
    <div class="list">${accRow("5",B["5"],0,true)}${kids("5").map(k=>accRow(k,B[k])+[...C.values()].filter(a=>a.parent===k && B[a.code] && (B[a.code].dr||B[a.code].cr)).map(a=>accRow(a.code,B[a.code],2)).join("")).join("")}</div>
    <div class="total"><span class="label">${np<0?t("glNetLoss"):t("glNetProfit")}</span><b class="${np<0?"negv":"pos"}">${money(Math.abs(np))}</b></div></div>`;
}
function viewBS(){
  const B = balances(null, S.gend), C = chart();
  const kids = p => [...C.values()].filter(a=>a.parent===p).map(a=>a.code).filter(k=>B[k] && (B[k].dr||B[k].cr));
  const profit = r2(B["4"].net - B["5"].net), A = B["1"].net, Lb = B["2"].net, Eq = r2(B["3"].net + profit), ok = Math.abs(A-(Lb+Eq))<0.02;
  return `<div class="panel"><span class="label">${t("glBS")} · ${t("glAsOf",{d:fdate(S.gend)})}</span>
    <div class="list">${accRow("1",B["1"],0,true)}${kids("1").map(k=>accRow(k,B[k])).join("")}</div>
    <div class="total"><span class="label">${t("glAssets")}</span><b>${money(A)}</b></div>
    <div class="list">${accRow("2",B["2"],0,true)}${kids("2").map(k=>accRow(k,B[k])).join("")}</div>
    <div class="list">${accRow("3",B["3"],0,true)}${kids("3").map(k=>accRow(k,B[k])).join("")}<div class="row static"><div class="m"><b class="wn">${t("glCurProfit")}</b></div><b class="${profit<0?"negv":""}">${money(profit)}</b></div></div>
    <div class="total"><span class="label">${t("glLE")}</span><b>${money(Lb+Eq)}</b></div>
    <span class="pill ${ok?"good":"bad"} self-start">${ok?icon("check")+t("glBalanced"):t("glUnbal",{d:fmt(A),c:fmt(Lb+Eq)})}</span></div>`;
}
function viewTB(){
  const B = balances(S.gstart, S.gend), C = chart();
  const leaf = [...C.values()].filter(a=>![...C.values()].some(x=>x.parent===a.code)).map(a=>a.code).filter(k=>B[k].dr||B[k].cr).sort();
  const td = sum(leaf,k=>B[k].dr), tc = sum(leaf,k=>B[k].cr);
  return `<div class="panel"><span class="label">${t("glTB")} · ${t("glFromTo",{a:fdate(S.gstart),b:fdate(S.gend)})}</span>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>${t("glCode")}</th><th>${t("glAcc")}</th><th>${t("glDebit")}</th><th>${t("glCredit")}</th></tr></thead><tbody>
    ${leaf.map(k=>`<tr data-act="accLedger" data-id="${esc(k)}"><td class="num">${esc(k)}</td><td>${esc(B[k].acc.name)}</td><td class="num">${B[k].dr?fmt(B[k].dr):""}</td><td class="num">${B[k].cr?fmt(B[k].cr):""}</td></tr>`).join("")}
    </tbody><tfoot><tr><td></td><td>${t("glTotal")}</td><td class="num">${fmt(td)}</td><td class="num">${fmt(tc)}</td></tr></tfoot></table></div>
    <span class="pill ${Math.abs(td-tc)<0.02?"good":"bad"} self-start">${Math.abs(td-tc)<0.02?icon("check")+t("glBalanced"):t("glUnbal",{d:fmt(td),c:fmt(tc)})}</span>
    <button class="btn ghost sm self-start" data-act="exportTB">${icon("wallet")}${t("glExport")}</button></div>`;
}
function viewJournal(){
  const J = journal().filter(e=>e.date>=S.gstart && e.date<=S.gend).reverse(), C = chart();
  return `<span class="hint">${t("glHint")}</span><button class="btn primary self-start" data-act="newJournal">${icon("plus")}${t("glNewJ")}</button>
    <div class="panel"><div class="list">${J.slice(0,150).map(e=>`<${e.auto?"div":"button type=\"button\""} class="row jrow ${e.auto?"static":""}" ${e.auto?"":`data-act="editJournal" data-id="${esc(e.ref.id)}"`}><div class="m"><b>${esc(e.txt)}</b><span class="sub">${fdate(e.date)} · ${e.auto?t("glAuto"):t("glManual")}</span>
      <div class="jl">${e.lines.map(l=>`<span>${l.dr?"":"&nbsp;&nbsp;&nbsp;"}${esc((C.get(l.acc)||{name:l.acc}).name)}</span><span class="num">${l.dr?fmt(l.dr):""}</span><span class="num">${l.cr?fmt(l.cr):""}</span>`).join("")}</div></div></${e.auto?"div":"button"}>`).join("") || `<span class="hint">${t("noTx")}</span>`}</div></div>`;
}
function viewTree(){
  const C = chart(), B = balances(null, null);
  const walk = (p, lvl) => [...C.values()].filter(a=>a.parent===p).sort((a,b)=>a.code.localeCompare(b.code)).map(a=>accRow(a.code, B[a.code], lvl, lvl===0) + walk(a.code, lvl+1)).join("");
  return `<button class="btn self-start" data-act="newAcc">${icon("plus")}${t("glNewAcc")}</button><div class="panel"><div class="list">${walk(null,0)}</div></div>`;
}
function accLedgerSheet(code){
  const C = chart(), acc = C.get(code); if(!acc) return;
  const codes = new Set([code]); let grew = true; while(grew){ grew = false; C.forEach(a=>{ if(a.parent && codes.has(a.parent) && !codes.has(a.code)){ codes.add(a.code); grew = true; } }); }
  let bal = 0; const rows = [];
  journal().filter(e=>!S.gend || e.date<=S.gend).forEach(e=>e.lines.filter(l=>codes.has(l.acc)).forEach(l=>{ bal += (l.dr-l.cr)*accSide(code); rows.push({e, l, bal}); }));
  openSheet({title:t("glLedgerOf",{x:acc.name}), noSave:true, html:`<div class="total"><span class="label">${t("glBal")}</span><b>${money(bal)}</b></div>
    <div class="list">${rows.slice(-120).reverse().map(({e,l,bal})=>`<div class="row static"><div class="m"><b>${esc(e.txt)}</b><span class="sub">${e.date>"0001"?fdate(e.date):t("glOpening")} · ${t("glBal")} ${fmt(bal)}</span></div><b class="${l.cr?"negv":""}">${l.dr?"+ "+fmt(l.dr):"− "+fmt(l.cr)}</b></div>`).join("") || `<span class="hint">${t("noTx")}</span>`}</div>`});
}
let JL = [];
function journalForm(j){
  const C = chart(), opts = [...C.values()].filter(a=>![...C.values()].some(x=>x.parent===a.code)).sort((a,b)=>a.code.localeCompare(b.code)).map(a=>[a.code, `${a.code} · ${a.name}`]);
  JL = j ? (j.lines||[]).map(l=>({...l})) : [{acc:"",dr:"",cr:""},{acc:"",dr:"",cr:""}];
  const row = (l,i) => `<div class="ln jln" data-i="${i}"><select data-f="acc">${[["",""],...opts].map(([v,lab])=>`<option value="${esc(v)}" ${v===l.acc?"selected":""}>${esc(lab)}</option>`).join("")}</select>
    <div class="ln-nums j"><label><span>${t("glDebit")}</span><input data-f="dr" inputmode="decimal" value="${esc(l.dr||"")}"></label><label><span>${t("glCredit")}</span><input data-f="cr" inputmode="decimal" value="${esc(l.cr||"")}"></label></div></div>`;
  window.__jrow = row;
  openSheet({title: j ? t("glManual") : t("glNewJ"), saveLabel: j?t("save"):t("record"),
    top:`<div id="jLines" class="invlines">${JL.map(row).join("")}</div><button type="button" class="btn dashed sm" data-act="addJLine">${icon("plus")}${t("addLine")}</button><div class="preview" id="jTot"></div>`,
    fields:[{name:"note",label:t("note"),value:j?.note||"",max:160},{name:"date",label:t("date"),type:"date",value:j?.date||today()}],
    del: j ? {label:t("del"), run:()=>remove("journals", j.id)} : null,
    submit: async v=>{
      const ls = readJ().filter(l=>l.acc && (l.dr||l.cr));
      if(ls.length<2){ toast(t("glLines2")); return false; }
      const d = r2(sum(ls,l=>l.dr)), c = r2(sum(ls,l=>l.cr)); if(Math.abs(d-c)>0.004){ toast(t("glUnbal",{d:fmt(d),c:fmt(c)})); return false; }
      const ok = await save("journals", j?.id, {...(j?strip(j):{createdAt:Date.now()}), date:validDate(v.date)?v.date:today(), note:(v.note||"").slice(0,160), lines:ls});
      if(ok) toast(t("glSaved")); return ok;
    }});
  jTot();
}
function readJ(){ const out = []; document.querySelectorAll("#jLines .jln").forEach(r=>{ const g = f => (r.querySelector(`[data-f="${f}"]`)||{}).value||""; out.push({acc:g("acc"), dr:r2(num(g("dr"))), cr:r2(num(g("cr")))}); }); return out; }
function jTot(){ const el = document.getElementById("jTot"); if(!el) return; const ls = readJ(), d = sum(ls,l=>l.dr), c = sum(ls,l=>l.cr);
  el.innerHTML = `${t("glDebit")} <b class="num">${fmt(d)}</b> · ${t("glCredit")} <b class="num">${fmt(c)}</b> ${Math.abs(d-c)<0.005 && d ? `<span class="pill good">${icon("check")}${t("glBalanced")}</span>` : ""}`; }
function accForm(){
  const C = chart(), parents = [...C.values()].filter(a=>a.code.length<=2).map(a=>[a.code, `${a.code} · ${a.name}`]);
  openSheet({title:t("glNewAcc"), saveLabel:t("add"),
    fields:[{name:"name",label:t("glAccName"),value:"",max:80},{name:"parent",label:t("glParent"),type:"select",options:parents,value:"53"}],
    submit: async v=>{ if(!v.name){ toast(t("ePartyName")); return false; }
      const sib = [...C.keys()].filter(k=>k.startsWith(v.parent) && k.length===v.parent.length+2).map(k=>parseInt(k.slice(v.parent.length))||0);
      const code = v.parent + String(Math.max(50, ...sib)+1).padStart(2,"0");
      return save("accounts", null, {code, parent:v.parent, name:v.name.slice(0,80), createdAt:Date.now()}); }});
}
function exportTB(){
  const B = balances(S.gstart, S.gend), C = chart();
  const rows = [[t("glCode"),t("glAcc"),t("glDebit"),t("glCredit"),t("glBal")]];
  [...C.keys()].sort().forEach(k=>{ if(B[k].dr||B[k].cr) rows.push([k, B[k].acc.name, B[k].dr, B[k].cr, B[k].net]); });
  downloadCsv(rows, `daftar-trial-balance-${S.gend}.csv`);
}
function downloadCsv(rows, name){
  const csv = "﻿" + rows.map(r=>r.map(v=>{ const s = String(v??""); return /[",\n]/.test(s) ? `"${s.replace(/"/g,'""')}"` : s; }).join(",")).join("\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"})); a.download = name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href), 4000);
}

Object.assign(A, {
  gtab: id => { S.gtab = id; render(); }, accLedger: id => accLedgerSheet(id),
  newJournal: () => journalForm(null), editJournal: id => journalForm(S.journals.find(j=>j.id===id)),
  addJLine: () => { const box = document.getElementById("jLines"); if(!box) return; const ls = readJ(); ls.push({acc:"",dr:"",cr:""}); box.innerHTML = ls.map(window.__jrow).join(""); jTot(); },
  newAcc: () => accForm(), exportTB: () => exportTB(),
});
document.addEventListener("input", e=>{ if(e.target.closest && e.target.closest("#jLines")) jTot(); });
document.addEventListener("change", e=>{ if(e.target.id==="gstart"||e.target.id==="gend"){ if(validDate(e.target.value)){ S[e.target.id] = e.target.value; render(); } } if(e.target.closest && e.target.closest("#jLines")) jTot(); });
/* =====================================================================
   HR & payroll (Jordan defaults): social security shares, income tax
   withholding, leaves, payslips, monthly social-security sheet.
   ===================================================================== */
Object.assign(L, {
  hrSS:["مشترك بالضمان","Social security"], hrSSNo:["رقم الضمان","SS number"], hrTax:["ضريبة دخل شهرية تنقطع","Monthly income tax withheld"], hrTaxEst:["احسبها تقريبياً","Estimate it"],
  hrTaxHint:["تقدير على أساس إعفاء 9,000 للشخص{f} وشرائح 5% لـ 25%. راجع محاسبك.","Estimate using the 9,000 personal exemption{f} and 5%–25% brackets. Check with your accountant."], hrFam:[" و9,000 للعائلة"," + 9,000 family"],
  hrFamily:["إله عائلة (معيل)","Supports a family"], yes:["آه","Yes"], no:["لا","No"],
  hrLeave:["إجازة","Leave"], hrLeaves:["الإجازات","Leaves"], hrLeaveNew:["سجّل إجازة","Record leave"], hrLeaveType:["نوع الإجازة","Leave type"], lvAnnual:["سنوية (مدفوعة)","Annual (paid)"], lvSick:["مرضية (مدفوعة)","Sick (paid)"], lvUnpaid:["بدون راتب","Unpaid"],
  hrFrom:["من","From"], hrTo:["لـ","To"], hrLeaveBal:["رصيد الإجازة السنوية {y}: باقي {n} من {t} يوم","{y} annual leave: {n} of {t} days left"], hrWho:["الموظف","Employee"], eLeaveDates:["تأكد من التواريخ","Check the dates"],
  hrPayslip:["قسيمة راتب","Payslip"], hrSSSheet:["كشف الضمان الشهري","Monthly SS sheet"], hrGross:["إجمالي المستحق","Gross earned"], hrBase:["الراتب حسب الدوام","Pay for days worked"], hrLeavePay:["إجازات مدفوعة","Paid leave"],
  hrDed:["الاقتطاعات","Deductions"], hrSSEmp:["الضمان (حصة الموظف)","Social security (employee)"], hrSSEr:["الضمان (حصة الشركة)","Social security (employer)"], hrIncTax:["ضريبة الدخل","Income tax"], hrAdv:["السلف","Advances"],
  hrNet:["الصافي","Net pay"], hrPaidAlready:["انصرف","Already paid"], hrLeft:["الباقي إله","Still owed"], hrSSTotal:["المجموع للضمان","Total to pay SS"], hrWage:["الأجر","Wage"],
  setSSEmp:["حصة الموظف بالضمان %","Employee SS %"], setSSEr:["حصة الشركة بالضمان %","Employer SS %"], setSSCap:["سقف الأجر الخاضع للضمان (شهري)","SS wage ceiling (monthly)"],
  hrSSHint:["النسب الافتراضية 7.5% للموظف و14.25% للشركة. غيّرها إذا نشاطك إله نسبة ثانية.","Defaults: 7.5% employee and 14.25% employer. Change them if your activity has a different rate."],
  ssLine:["الضمان {p}%","SS {p}%"], taxLine:["ضريبة الدخل","Income tax"],
});
["leaves"].forEach(c=>{ if(!COLS.includes(c)) COLS.push(c); S[c] = S[c] || []; });

const ssEmpRate = () => { const s = (COMPANY&&COMPANY.settings)||{}; return (s.ssEmp===undefined||s.ssEmp===""||s.ssEmp===null ? 7.5 : Math.max(0,Math.min(30,Number(s.ssEmp)||0)))/100; };
const ssErRate = () => { const s = (COMPANY&&COMPANY.settings)||{}; return (s.ssEr===undefined||s.ssEr===""||s.ssEr===null ? 14.25 : Math.max(0,Math.min(40,Number(s.ssEr)||0)))/100; };
const ssCap = () => { const s = (COMPANY&&COMPANY.settings)||{}; return num(s.ssCap) || 3733; };
/* Jordan personal income tax, yearly (5/10/15/20/25%, 30% above 1M) */
function jordanTaxYear(annual, family){
  let x = Math.max(0, annual - 9000 - (family?9000:0)), tax = 0;
  const br = [[5000,.05],[5000,.10],[5000,.15],[5000,.20],[980000,.25],[Infinity,.30]];
  for(const [w,r] of br){ const p = Math.min(x, w); tax += p*r; x -= p; if(x<=0) break; }
  return r2(tax);
}
const monthlyWage = s => s.rateType==="month" ? num(s.rate) : s.rateType==="week" ? num(s.rate)*52/12 : num(s.rate)*workDaysMonth(today());
/* paid leave days inside a range (weekends don't count) */
function leaveDays(sid, a, b, paidOnly=true){
  let n = 0;
  S.leaves.filter(l=>l.staffId===sid && (!paidOnly || l.type!=="unpaid")).forEach(l=>{ for(let d=l.from; d<=l.to; d=addDays(d,1)){ if(inRange(d,a,b) && !isOff(d) && !attOf(sid,d)) n++; if(d>="9999") break; } });
  return n;
}
function annualLeaveLeft(s){
  const y = today().slice(0,4), tot = s.startDate && (parseD(today())-parseD(s.startDate))/(365.25*864e5) >= 5 ? 21 : 14;
  let used = 0; S.leaves.filter(l=>l.staffId===s.id && l.type==="annual").forEach(l=>{ for(let d=l.from; d<=l.to; d=addDays(d,1)){ if(d.startsWith(y) && !isOff(d)) used++; } });
  return {y, tot, used, left:tot-used};
}
/* extra payroll lines on top of the existing staff account */
function payrollExtra(s, a, b, k){
  return {lv:k.lvN, lvPay:k.lvPay, gross:r2(k.earned), ssE:k.ssE, ssR:k.ssR, tax:k.tax, net:r2(k.earned-k.ssE-k.tax), left:r2(k.remaining)};
}

/* ----- forms ----- */
function leaveForm(sid){
  const ss = S.staff.filter(x=>x.active!==false).sort((a,b)=>String(a.name).localeCompare(String(b.name))); if(!ss.length){ toast(tv("noTeam")); return; }
  const s0 = staffById(sid) || ss[0], lb = annualLeaveLeft(s0);
  openSheet({title:t("hrLeaveNew"), saveLabel:t("record"),
    fields:[{name:"staffId",label:t("hrWho"),type:"select",options:ss.map(x=>[x.id,x.name]),value:s0.id},
      {name:"type",label:t("hrLeaveType"),type:"chips",options:[["annual",t("lvAnnual")],["sick",t("lvSick")],["unpaid",t("lvUnpaid")]],value:"annual",hint:t("hrLeaveBal",{y:lb.y,n:`<span class="num">${lb.left}</span>`,t:`<span class="num">${lb.tot}</span>`})},
      {name:"from",label:t("hrFrom"),type:"date",value:today()},{name:"to",label:t("hrTo"),type:"date",value:today()}],
    more:[{name:"note",label:t("note"),value:"",max:120}],
    submit: async v=>{ if(!validDate(v.from)||!validDate(v.to)||v.to<v.from || (parseD(v.to)-parseD(v.from))/864e5>120){ toast(t("eLeaveDates")); return false; }
      return save("leaves", null, {staffId:v.staffId, type:["annual","sick","unpaid"].includes(v.type)?v.type:"annual", from:v.from, to:v.to, note:(v.note||"").slice(0,120), createdAt:Date.now()}); }});
}
function payslipHtml(s, a, b){
  const k = account(s, a, b), x = payrollExtra(s, a, b, k), u = unitById(s.unitId);
  const row = (l, v, neg) => `<tr><td>${l}</td><td>${neg?"− ":""}${moneyTxt(v)}</td></tr>`;
  return `<div class="doc"><div class="doc-head"><div><h1>${esc(COMPANY.name||"")}</h1>${ST().taxNo?`<div>${t("taxNoL")}: ${esc(ST().taxNo)}</div>`:""}</div><div class="doc-t"><h2>${t("hrPayslip")}</h2><div>${esc(a)} → ${esc(b)}</div></div></div>
    <div class="doc-to"><b>${esc(s.name)}</b>${s.role?` · ${esc(s.role)}`:""}${u?` · ${esc(u.name)}`:""}${s.ssNo?` · ${t("hrSSNo")}: ${esc(s.ssNo)}`:""}</div>
    <table class="doc-sum wide">${row(`${t("hrBase")} (${k.days} ${t("daysW")})`, k.base)}${k.ot?row(t("otLine",{x:hrsTxt(k.otH)}).replace(/<[^>]+>/g,""), k.ot):""}${x.lvPay?row(`${t("hrLeavePay")} (${x.lv})`, x.lvPay):""}
      <tr class="g"><td>${t("hrGross")}</td><td>${moneyTxt(x.gross)}</td></tr>
      ${x.ssE?row(t("hrSSEmp"), x.ssE, true):""}${x.tax?row(t("hrIncTax"), x.tax, true):""}
      <tr class="g"><td>${t("hrNet")}</td><td>${moneyTxt(x.net)}</td></tr>
      ${k.adv?row(t("hrAdv"), k.adv, true):""}${k.paid?row(t("hrPaidAlready"), k.paid, true):""}
      <tr class="g"><td>${t("hrLeft")}</td><td>${moneyTxt(Math.max(0,x.left))}</td></tr>
      ${x.ssR?`<tr><td><small>${t("hrSSEr")}</small></td><td><small>${moneyTxt(x.ssR)}</small></td></tr>`:""}</table>
    <div class="doc-foot"><small>${t("madeWith")} · daftarapp.co</small></div></div>`;
}
function ssSheetHtml(a, b){
  const ss = S.staff.filter(x=>x.ss).map(s=>{ const k = account(s,a,b), x = payrollExtra(s,a,b,k); return {s, w:x.gross, e:x.ssE, r:x.ssR}; });
  return `<div class="doc"><div class="doc-head"><div><h1>${esc(COMPANY.name||"")}</h1></div><div class="doc-t"><h2>${t("hrSSSheet")}</h2><div>${esc(a)} → ${esc(b)}</div></div></div>
    <table class="doc-tb"><thead><tr><th>#</th><th>${t("hrWho")}</th><th>${t("hrSSNo")}</th><th>${t("hrWage")}</th><th>${t("hrSSEmp")}</th><th>${t("hrSSEr")}</th><th>${t("glTotal")}</th></tr></thead>
    <tbody>${ss.map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x.s.name)}</td><td>${esc(x.s.ssNo||"")}</td><td>${fmt(x.w)}</td><td>${fmt(x.e)}</td><td>${fmt(x.r)}</td><td>${fmt(x.e+x.r)}</td></tr>`).join("")}</tbody></table>
    <table class="doc-sum"><tr class="g"><td>${t("hrSSTotal")}</td><td>${moneyTxt(sum(ss,x=>x.e+x.r))}</td></tr></table><div class="doc-foot"><small>${t("madeWith")} · daftarapp.co</small></div></div>`;
}

Object.assign(A, {
  leave: id => { closeSheet(); leaveForm(id); },
  payslip: id => { const s = staffById(id); if(s) printDoc(payslipHtml(s, S.pstart, periodEnd())); },
  ssSheet: () => { const a = S.period==="month" ? S.pstart : monthStartOf(S.pstart); printDoc(ssSheetHtml(a, monthEnd(a))); },
  taxEst: () => { const r = num((document.getElementById("f_rate")||{}).value), tp = (document.querySelector('#sheetBody [name="rateType"]:checked')||{}).value||"month";
    const fam = (document.querySelector('#sheetBody [name="family"]:checked')||{}).value==="1";
    const m = tp==="month" ? r : tp==="week" ? r*52/12 : r*workDaysMonth(today()); const el = document.getElementById("f_taxMonthly"); if(el) el.value = String(r2(jordanTaxYear(m*12, fam)/12)); },
});
/* =====================================================================
   Point of sale (cashier screen), team roles & permissions,
   activity log, full Excel workbook export.
   ===================================================================== */
Object.assign(L, {
  pos:["نقطة بيع","Point of sale"], posSub:["كاشير سريع للمحل","Quick cashier for the shop"], posCart:["السلة","Cart"], posEmpty:["اضغط على صنف ليضاف","Tap an item to add it"],
  posPay:["ادفع {x}","Charge {x}"], posWalkIn:["زبون نقدي","Walk-in customer"], posDone:["تمّ البيع · {n}","Sale done · {n}"], posReceipt:["اطبع الإيصال","Print receipt"],
  posNew:["بيع جديد","New sale"], posSearch:["ابحث عن صنف…","Search items…"], posNoItems:["ضيف أصناف بأسعار من المخزون أو الفواتير أول.","Add items with prices from Stock or Invoices first."],
  posChange:["الباقي للزبون","Change"], posGiven:["المبلغ المستلم","Cash given"], posCustomer:["الزبون","Customer"],
  // roles
  roleManager:["مدير (كل شي)","Manager (everything)"], roleAccountant:["محاسب","Accountant"], roleCashier:["كاشير","Cashier"], roleViewer:["مشاهدة بس","View only"],
  roleMemberL:["عضو (كل شي)","Member (everything)"], roleHint:["المدير والمحاسب بيقدروا يعدّلوا كل الحسابات. الكاشير بيعمل فواتير بيع وقبض بس. المشاهدة بتشوف بدون ما تعدّل.","Managers and accountants can edit everything. A cashier only makes sales and receipts. View-only can look but not change."],
  pickRole:["شو صلاحيته؟","What can they do?"], roleSaved:["تغيّرت الصلاحية","Role changed"], noPerm:["صلاحيتك ما بتسمح بهاد","Your role doesn't allow this"],
  activity:["سجل النشاط","Activity log"], actIns:["أضاف","added"], actUpd:["عدّل","edited"], actDel:["حذف","deleted"], noActivity:["ما في نشاط لسا.","No activity yet."],
  exportXls:["صدّر كل شي Excel (شيت لكل قسم)","Export everything to Excel (one sheet per section)"],
  colNames:["{}",""],
});

/* ----- point of sale ----- */
let POS = null;
function walkInId(){ const p = S.parties.find(x=>x.walkIn); return p ? p.id : null; }
async function ensureWalkIn(){ let id = walkInId(); if(id) return id; id = newId(); return (await save("parties", id, {name:t("posWalkIn"), kind:"customer", walkIn:true, openBal:0, createdAt:Date.now()}, true)) ? id : null; }
function posOpen(){
  const items = S.items.filter(i=>num(i.price)>0);
  if(!items.length){ toast(t("posNoItems")); return; }
  POS = POS && POS.lines.length ? POS : {lines:[], q:"", partyId:""};
  posRender();
}
function posRender(){
  const q = (POS.q||"").toLowerCase(), items = S.items.filter(i=>num(i.price)>0 && (!q || String(i.name).toLowerCase().includes(q) || String(i.sku||"").toLowerCase()===q || String(i.barcode||"")===q)).sort((a,b)=>String(a.name).localeCompare(String(b.name))).slice(0,60);
  const c = invCalc({lines:POS.lines, incTax:ST().incTax});
  const custs = partyOptions("sale", POS.partyId).filter(([id])=>!(partyById(id)||{}).walkIn);
  openSheet({title:t("pos"), noSave:true, html:`
    <div class="inlinepick"><input type="search" id="posq" class="whoq" placeholder="${esc(t("posSearch"))}" value="${esc(POS.q||"")}" autocomplete="off"><button type="button" class="btn sm" data-act="bcCam" data-id="pos" aria-label="${esc(t("bcScan"))}">${icon("scan")}</button></div>
    <div class="posgrid">${items.map(i=>{ const n = stocked(i) ? qtyOf(i.id) : null; return `<button type="button" class="postile" data-act="posAdd" data-id="${esc(i.id)}"><b>${esc(i.name)}</b><span>${money(num(i.price))}</span>${n!==null?`<small class="${n<=0?"negv":""}">${t("onHand")}: ${fmt(n)}${i.unit?" "+esc(i.unit):""}</small>`:""}</button>`; }).join("")}</div>
    <span class="label">${t("posCart")}</span>
    <div class="list">${POS.lines.length ? POS.lines.map((l,i)=>`<div class="row static"><div class="m"><b>${esc(l.name)}</b><span class="sub">${money(num(l.price))}</span></div>
      <div class="qty"><button type="button" class="iconbtn sm" data-act="posQty" data-id="${i}" data-d="-1" aria-label="-">${icon("minus")}</button><b class="num">${fmt(l.qty)}</b><button type="button" class="iconbtn sm" data-act="posQty" data-id="${i}" data-d="1" aria-label="+">${icon("plus")}</button></div></div>`).join("") : `<span class="hint">${t("posEmpty")}</span>`}</div>
    ${custs.length?`<div class="field"><label for="posCust">${t("posCustomer")}</label><select id="posCust"><option value="">${esc(t("posWalkIn"))}</option>${custs.map(([v,l])=>`<option value="${esc(v)}" ${v===POS.partyId?"selected":""}>${esc(l)}</option>`).join("")}</select></div>`:""}
    <div class="kv"><div><span>${t("taxTotal")}</span><b>${money(c.tax)}</b></div></div><div class="total"><span class="label">${t("grandTotal")}</span><b>${money(c.total)}</b></div>
    <div class="field"><label for="posGiven">${t("posGiven")}</label><input id="posGiven" inputmode="decimal" placeholder="${fmt(c.total)}"><span class="hint" id="posChange"></span></div>
    ${POS.lines.length?`<div class="grid2"><button type="button" class="btn primary big" data-act="posPay" data-id="cash">${icon("wallet")}${t("cash")} · ${fmt(c.total)}</button><button type="button" class="btn big" data-act="posPay" data-id="card">${t("card")}</button><button type="button" class="btn" data-act="posPay" data-id="transfer">${t("transfer")}</button><button type="button" class="btn ghost" data-act="posClear">${t("posNew")}</button></div>`:""}`});
  const qi = document.getElementById("posq"); if(qi && POS.focusQ){ qi.focus(); try{ qi.setSelectionRange(qi.value.length, qi.value.length); }catch(_){} }
}
async function posPay(method, el){
  if(!POS || !POS.lines.length) return; if(el) el.disabled = true;
  const pid = POS.partyId || await ensureWalkIn(); if(!pid){ if(el) el.disabled = false; return; }
  const data = {type:"sale", no:nextNo("invoices","S"), partyId:pid, date:today(), dueDate:today(), lines:POS.lines.map(l=>({name:l.name, itemId:l.itemId, qty:l.qty, price:l.price, tax:l.tax, disc:0})), incTax:ST().incTax, ...(typeof loyRedeemFor==="function" ? loyRedeemFor(POS) : {discount:0}), notes:"", pos:true, given:num((document.getElementById("posGiven")||{}).value), createdAt:Date.now()};
  data.total = invCalc(data).total; const id = newId();
  if(!await save("invoices", id, data, true)){ if(el) el.disabled = false; return; }
  await saveVoucher({type:"receipt", partyId:pid, amount:data.total, date:data.date, invoiceId:id, method}, true);
  stockWarn(data); POS = {lines:[], q:"", partyId:""}; render();
  openSheet({title:t("posDone",{n:data.no}), noSave:true, html:`<div class="owe">${MARK}<span class="label">${t("grandTotal")}</span><b>${money(data.total)}</b></div>
    <div class="grid2"><button type="button" class="btn" data-act="posPrint" data-id="${esc(id)}">${icon("file")}${t("posReceipt")}</button><button type="button" class="btn primary" data-act="pos">${icon("plus")}${t("posNew")}</button></div>`});
}
/* ----- roles: what each person may change (the database enforces the same rules) ----- */
const CASHIER_COLS = ["invoices","vouchers","parties","items","cheques","appointments"];
const canWrite = (col, data) => v32Can(col, data, 2);   // v32: section permissions
const canDelete = (col, data) => v32Can(col, data, 3);
const ROLE_L = {owner:"roleOwner", member:"roleMemberL", manager:"roleManager", accountant:"roleAccountant", cashier:"roleCashier", viewer:"roleViewer"};
const _save0 = save, _remove0 = remove;
save = async function(col,id,data,quiet){ if(!canWrite(col, {...(data||{}), id})){ toast(t("noPerm")); return false; } return _save0(col,id,data,quiet); };
remove = async function(col,id){ const x = (S[col]||[]).find(r=>r.id===id); if(!canDelete(col, {...(x||{}), id})){ toast(t("noPerm")); return false; } return _remove0(col,id); };
async function setRole(uid, role){
  const { error } = window.DEMO_TEAM ? {error:null} : await sb.rpc("set_member_role", {p_user:uid, p_role:role});
  if(error){ toast(t("eGeneric")); return; } toast(t("roleSaved")); teamSheet();
}
async function activitySheet(){
  openSheet({title:t("activity"), noSave:true, html:`<div id="actBox"><span class="hint">${t("loading")}</span></div>`});
  const { data, error } = window.DEMO_TEAM ? {data:[], error:null} : await sb.rpc("company_activity", {p_limit:200});
  const box = document.getElementById("actBox"); if(!box) return;
  if(error){ box.innerHTML = `<span class="hint">${t("eGeneric")}</span>`; return; }
  const rows = Array.isArray(data) ? data : [];
  box.innerHTML = rows.length ? `<div class="list">${rows.map(r=>`<div class="row static"><div class="m"><b>${esc(r.email||"")}</b><span class="sub">${t(r.op==="INSERT"?"actIns":r.op==="DELETE"?"actDel":"actUpd")} · ${esc(r.col)} · <span class="ltr">${esc(String(r.at||"").slice(0,16).replace("T"," "))}</span></span></div></div>`).join("")}</div>` : `<span class="hint">${t("noActivity")}</span>`;
}

/* ----- one Excel workbook with a sheet per section (SpreadsheetML: opens in Excel, no library needed) ----- */
function exportWorkbook(){
  const x = v => String(v??"").replace(/[<>&"]/g, c=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"}[c]));
  const sheet = (name, rows) => `<Worksheet ss:Name="${x(name).slice(0,31)}"><Table>${rows.map((r,i)=>`<Row>${r.map(v=>typeof v==="number"&&isFinite(v)?`<Cell${i?"":' ss:StyleID="h"'}><Data ss:Type="Number">${r2(v)}</Data></Cell>`:`<Cell${i?"":' ss:StyleID="h"'}><Data ss:Type="String">${x(v)}</Data></Cell>`).join("")}</Row>`).join("")}</Table></Worksheet>`;
  const pn = id => (partyById(id)||{}).name||"", un = id => (unitById(id)||{}).name||"";
  const sh = [];
  sh.push(sheet(t("bkInv"), [[t("invNoS"),t("date"),"",t("pName"),t("subTotal"),t("taxTotal"),t("grandTotal"),t("paidL"),t("remainingL")], ...S.invoices.filter(i=>!i.void).map(i=>{ const c = invCalc(i), p = invPaid(i); return [i.no, i.date, t(INV_T[i.type]), pn(i.partyId), c.net, c.tax, c.total, p, r2(c.total-p)]; })]));
  sh.push(sheet(t("bkParties"), [[t("pName"),t("pKind"),t("pPhone"),t("pTaxNo"),t("stBal")], ...S.parties.filter(p=>!p.archived).map(p=>[p.name, t(p.kind==="supplier"?"pSupplier":p.kind==="both"?"pBoth":"pCustomer"), p.phone||"", p.taxNo||"", partyBal(p.id)])]));
  sh.push(sheet(t("bkStock"), [[t("itemName"),t("itemSku"),t("onHand"),t("avgCost"),t("stValue"),t("itemPrice")], ...S.items.map(i=>[i.name, i.sku||"", stocked(i)?qtyOf(i.id):"", avgCostOf(i.id), stocked(i)?r2(qtyOf(i.id)*avgCostOf(i.id)):"", num(i.price)])]));
  sh.push(sheet(t("vReceipt")+" / "+t("vPayment"), [[t("invNoS"),t("date"),"",t("pName"),t("vAmount"),t("vMethod")], ...S.vouchers.map(v=>[v.no, v.date, t(v.type==="receipt"?"vReceipt":"vPayment")+(v.void?" ("+t("chBounced")+")":""), pn(v.partyId), num(v.amount), t(v.method||"cash")])]));
  sh.push(sheet(t("bkCheques"), [[t("chNo"),t("chBank"),t("chDue"),t("pName"),t("vAmount"),t("status")], ...S.cheques.map(c=>[c.no, c.bank||"", c.dueDate, pn(c.partyId), num(c.amount), t(CH_ST[c.status]||"chPending")])]));
  sh.push(sheet(t("expenses"), [[t("date"),t("onWhat"),t("desc"),tv("forUnit"),t("vAmount")], ...S.expenses.map(e=>[e.date, catLabel(e.category), e.item||"", un(e.unitId), num(e.amount)])]));
  sh.push(sheet(t("income"), [[t("date"),t("fromWhat"),t("note"),tv("forUnit"),t("vAmount")], ...S.income.map(e=>[e.date, catLabel(e.category), e.note||"", un(e.unitId), num(e.amount)])]));
  const a = monthStartOf(today()), b = monthEnd(a);
  sh.push(sheet(t("salaries"), [[t("hrWho"),t("hrGross"),t("hrSSEmp"),t("hrIncTax"),t("hrAdv"),t("hrPaidAlready"),t("hrLeft")], ...S.staff.filter(s=>s.active!==false).map(s=>{ const k = account(s,a,b); return [s.name, k.earned, k.ssE, k.tax, k.adv, k.paid, k.remaining]; })]));
  const B = balances(null, today()), C = chart();
  sh.push(sheet(t("glTB"), [[t("glCode"),t("glAcc"),t("glDebit"),t("glCredit"),t("glBal")], ...[...C.keys()].sort().filter(k=>B[k].dr||B[k].cr).map(k=>[k, B[k].acc.name, B[k].dr, B[k].cr, B[k].net])]));
  const xml = `<?xml version="1.0" encoding="UTF-8"?><?mso-application progid="Excel.Sheet"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Styles><Style ss:ID="h"><Font ss:Bold="1"/></Style></Styles>${sh.join("")}</Workbook>`;
  const el = document.createElement("a"); el.href = URL.createObjectURL(new Blob([xml],{type:"application/vnd.ms-excel"})); el.download = `daftar-${today()}.xls`; el.click(); setTimeout(()=>URL.revokeObjectURL(el.href), 4000);
}

Object.assign(A, {
  pos: () => { closeSheet(); posOpen(); },
  posAdd: id => { const i = S.items.find(x=>x.id===id); if(!i) return; const l = POS.lines.find(x=>x.itemId===id); if(l) l.qty += 1; else POS.lines.push({itemId:i.id, name:i.name, qty:1, price:num(i.price), tax:num(i.tax ?? taxRate())}); POS.focusQ = false; posRender(); },
  posQty: (id, el) => { const l = POS.lines[Number(id)]; if(!l) return; l.qty += Number(el.dataset.d); if(l.qty<=0) POS.lines.splice(Number(id),1); posRender(); },
  posClear: () => { POS = {lines:[], q:"", partyId:""}; posRender(); },
  posPay: (id, el) => posPay(id, el),
  posPrint: id => { const x = invById(id); if(x){ closeSheet(); printDoc(receiptHtml(x)); } },
  setRole: (id, el) => setRole(id, el.dataset.r), activity: () => { closeSheet(); activitySheet(); },
  exportXls: () => { closeSheet(); exportWorkbook(); },
});
document.addEventListener("input", e=>{
  if(e.target.id==="posq" && POS){ POS.q = e.target.value; POS.focusQ = true; posRender(); }
  if(e.target.id==="posGiven" && POS){ const c = invCalc({lines:POS.lines, incTax:ST().incTax}), g = num(e.target.value), el = document.getElementById("posChange"); if(el) el.innerHTML = g>c.total ? `${t("posChange")}: <b>${money(g-c.total)}</b>` : ""; }
});
document.addEventListener("change", e=>{ if(e.target.id==="posCust" && POS){ POS.partyId = e.target.value; } });
/* =====================================================================
   Cash radar: day-by-day cash forecast from what is already in Daftar.
   Inflows: received cheques, unpaid sales invoices, usual daily income.
   Outflows: issued cheques, unpaid bills, wages (by pay period), social
   security (15th of next month), income tax withheld, sales tax (2-month
   periods, 30 days after), usual daily expenses.
   Two lines: "expected" (everything) and "safe" (only sure money).
   ===================================================================== */
Object.assign(L, {
  bkRadar:["السيولة","Cash radar"], rdTitle:["رادار السيولة","Cash radar"],
  rdSub:["هل رح يكفي معك مصاري؟ دفتر بيحسبها من الشيكات والفواتير والرواتب والضمان والضريبة.","Will your cash last? Worked out from cheques, invoices, wages, social security and tax."],
  rdNow:["معك هلأ (كاش وبنك)","Cash & bank now"], rdIn:["داخل","Coming in"], rdOut:["طالع","Going out"], rdLow:["أقل رصيد","Lowest point"],
  rdDays:["{n} يوم","{n} days"], rdFix:["صحّح","Correct"], rdFixT:["قدّيش معك فعلياً اليوم؟","How much do you actually have today?"],
  rdFixHint:["اجمع الكاش اللي معك ورصيد البنك. دفتر بيكمّل من هون وبيضيف كل حركة بعد اليوم.","Add your cash and bank balance. Daftar continues from here and adds every move after today."],
  rdMin:["أقل رصيد بدك تضل فوقه","Minimum balance to keep"], rdMinHint:["إذا الرصيد المتوقع نزل تحته بنبّهك.","You'll be warned if the forecast drops below it."],
  rdAvg:["احسب المصاريف والمداخيل المعتادة","Include usual daily income & expenses"], rdSettings:["إعدادات الرادار","Radar settings"],
  rdGood:["وضعك منيح. الرصيد ما بينزل تحت {m} خلال {n} يوم.","You're fine. Cash stays above {m} for the next {n} days."],
  rdWarn:["انتبه: إذا ما حصّلت فلوسك من الزباين، رصيدك بينزل لـ {x} بتاريخ {d}.","Careful: if customers don't pay, cash drops to {x} on {d}."],
  rdBad:["رح ينقصك {x} بتاريخ {d}.","You'll be short {x} on {d}."],
  rdExpected:["المتوقع","Expected"], rdSafe:["لو ما حصّلت من الزباين","If customers don't pay"],
  rdFix1:["كيف بتمرق؟","How to get through"], rdCollect:["حصّل من {x}","Collect from {x}"], rdCollectS:["عليه {a}","Owes {a}"],
  rdDeposit:["أودع الشيكات المستحقة ({n})","Deposit cheques already due ({n})"], rdPostpone:["اطلب تأجيل فاتورة {x}","Ask to postpone {x}'s bill"],
  rdPostS:["{a} · مستحقة {d}","{a} · due {d}"], rdCovered:["هيك بتغطي النقص.","That covers the gap."], rdNotCovered:["حتى مع هيك بيضل ناقص {x}. فكّر بتمويل أو تأجيل دفعات.","Still {x} short. Consider financing or delaying payments."],
  rdNext:["الجاي","Coming up"], rdNone:["ما في حركات مستحقة بهالفترة.","Nothing due in this period."],
  rdEmpty:["سجّل شيكاتك وفواتيرك ورواتب الشغيلة، ودفتر بيرسملك وين رايحة مصاريك بالأيام الجاية.","Record your cheques, invoices and team, and Daftar shows where your cash is heading."],
  evChIn:["شيك من {x}","Cheque from {x}"], evChOut:["شيك لـ {x}","Cheque to {x}"], evInv:["فاتورة {n} · {x}","Invoice {n} · {x}"], evInvLate:["فاتورة متأخرة {n} · {x}","Overdue invoice {n} · {x}"],
  evBill:["فاتورة مورّد {n} · {x}","Bill {n} · {x}"], evWages:["رواتب الشغيلة","Wages"], evSS:["اشتراكات الضمان عن {m}","Social security for {m}"],
  evTax:["ضريبة الدخل المقتطعة عن {m}","Income tax withheld for {m}"], evVat:["ضريبة المبيعات عن {m}","Sales tax for {m}"], evAvg:["المصاريف والمداخيل المعتادة","Usual daily income & expenses"],
  rdHome:["السيولة لـ {n} يوم","Cash for {n} days"], rdHomeLow:["أقل رصيد {x} بتاريخ {d}","Lowest {x} on {d}"], rdOpen:["افتح الرادار","Open radar"],
  aRadar:["رادار السيولة: رح ينقصك {x} بتاريخ {d}","Cash radar: {x} short on {d}"],
});
ICON.radar = '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12 18.5 5.5"/><circle cx="12" cy="12" r="1.2"/>';

const rdSet = () => { const s = (COMPANY&&COMPANY.settings)||{}; return {min:num(s.cashMin)||0, now:s.cashNow&&validDate(s.cashNow.date)?s.cashNow:null, avg:s.radarAvg!==false}; };
const isCashAcc = a => /^1[12]/.test(String(a));
const ymOf = d => d.slice(0,7);
const mName = d => `${MONTHS[LANG][parseD(d).getMonth()]} ${d.slice(0,4)}`;

/* cash + bank on a date, from the ledger, shifted by the owner's correction if there is one */
function cashOn(J, d){ let s = 0; J.forEach(e=>{ if(e.date<=d) e.lines.forEach(l=>{ if(isCashAcc(l.acc)) s += l.dr-l.cr; }); }); return s; }
function cashNow(J){
  const led = cashOn(J, today()), c = rdSet().now;
  if(c && c.date<=today()) return r2(num(c.amount) + led - (c.base!==undefined ? num(c.base) : cashOn(J, c.date)));
  return r2(led);
}

/* every expected movement in the next H days */
function radarEvents(H, J){
  const t0 = today(), end = addDays(t0, H), ev = [];
  const push = (date, amt, kind, label, sure, act, id) => { if(Math.abs(amt)<0.005) return; const d = date<t0 ? t0 : date; if(d<=end) ev.push({date:d, amt:r2(amt), kind, label, sure, act, id}); };
  const pn = id => (partyById(id)||{}).name || "";
  // cheques not yet cleared
  S.cheques.forEach(c=>{
    if(c.dir==="in" && (c.status==="pending"||c.status==="deposited")) push(c.dueDate||t0, num(c.amount), "chIn", t("evChIn",{x:pn(c.partyId)}), true, "viewCheque", c.id);
    if(c.dir==="out" && (c.status==="pending"||c.status==="handed")) push(c.dueDate||t0, -num(c.amount), "chOut", t("evChOut",{x:pn(c.partyId)}), true, "viewCheque", c.id);
  });
  // unpaid invoices (money already promised by a cheque is counted above, through its voucher)
  liveInv().forEach(x=>{
    if(x.type!=="sale" && x.type!=="purchase") return;
    const left = r2(invCalc(x).total - invPaid(x)); if(left<=0.005) return;
    const due = x.dueDate || x.date || t0;
    if(x.type==="sale" && x.inst && typeof instRows==="function"){ instRows(x).filter(r=>r.left>0.005).forEach(r=>{ const late = r.date<t0; push(late ? addDays(t0,7) : r.date, r.left, "inv", t(late?"evInstLate":"evInst",{k:r.k,n:x.no||"",x:pn(x.partyId)}), false, "viewInv", x.id); }); return; }
    if(x.type==="sale"){ const late = due<t0; push(late ? addDays(t0,7) : due, left, "inv", t(late?"evInvLate":"evInv",{n:x.no||"",x:pn(x.partyId)}), false, "viewInv", x.id); }
    else push(due, -left, "bill", t("evBill",{n:x.supNo||x.no||"",x:pn(x.partyId)}), true, "viewInv", x.id);
  });
  // wages, social security and income tax: what is owed now + what the team will earn
  const team = S.staff.filter(s=>s.active!==false && num(s.rate)>0);
  if(team.length){
    const ssOn = typeof ssEmpRate==="function", ee = ssOn?ssEmpRate():0, er = ssOn?ssErRate():0;
    const ps = periodStartFor(t0), pe0 = S.period==="month" ? monthEnd(ps) : addDays(ps,6);
    let owed = sum(team, s=>Math.max(0, account(s, ps, t0).remaining));
    const ssM = {}, taxM = {};
    // what was already earned this month and last month (for SS / tax due dates)
    const lm = addMonths(monthStartOf(t0), -1);
    J.forEach(e=>{ if(e.date>=lm && e.date<=t0) e.lines.forEach(l=>{ const m = ymOf(e.date); if(l.acc==="25") ssM[m] = (ssM[m]||0) + l.cr - l.dr; if(l.acc==="26") taxM[m] = (taxM[m]||0) + l.cr - l.dr; }); });
    // pay periods inside the horizon
    let pEnd = pe0, acc = owed, d = addDays(t0,1);
    const accrue = day => { let net = 0; team.forEach(s=>{ if(isOff(day)) return; const w = dayRate(s, day), e1 = s.ss ? w*ee : 0, tx = num(s.taxMonthly) ? num(s.taxMonthly)/workDaysMonth(day) : 0;
      net += w - e1 - tx; const m = ymOf(day); if(s.ss) ssM[m] = (ssM[m]||0) + w*(ee+er); if(tx) taxM[m] = (taxM[m]||0) + tx; }); return net; };
    while(pEnd<=end){
      for(; d<=pEnd; d=addDays(d,1)) acc += accrue(d);
      push(pEnd, -acc, "wages", t("evWages"), true, "go", "team");
      acc = 0; pEnd = S.period==="month" ? monthEnd(addMonths(pEnd,1)) : addDays(pEnd,7);
    }
    for(; d<=end; d=addDays(d,1)) accrue(d);   // keeps SS / tax months complete
    Object.keys(ssM).forEach(m=>{ const due = `${addMonths(m+"-01",1).slice(0,7)}-15`; if(due>=t0) push(due, -ssM[m], "ss", t("evSS",{m:mName(m+"-01")}), true); });
    Object.keys(taxM).forEach(m=>{ const due = monthEnd(addMonths(m+"-01",1)); if(due>=t0) push(due, -taxM[m], "tax", t("evTax",{m:mName(m+"-01")}), true); });
  }
  // sales tax: 2-month periods (Jan–Feb, Mar–Apr…), paid within 30 days after the period ends
  const taxed = liveInv();
  if(taxed.some(x=>invCalc(x).tax>0)){
    const y = Number(t0.slice(0,4)), m0 = parseD(t0).getMonth();
    const startCur = iso(new Date(y, m0 - (m0%2), 1));
    [addMonths(startCur,-2), startCur, addMonths(startCur,2)].forEach(a=>{
      const b = monthEnd(addMonths(a,1)), due = addDays(b,30); if(due<t0 || a>t0) return;
      let out = 0; taxed.filter(x=>x.date>=a && x.date<=b).forEach(x=>{ const tx = invCalc(x).tax; out += x.type==="sale" ? tx : x.type==="saleReturn" ? -tx : x.type==="purchase" ? -tx : tx; });
      if(out>0.005) push(due, -out, "vat", t("evVat",{m:`${mName(a)} – ${mName(b)}`}), true);
    });
  }
  // usual daily income & expenses (last 60 days), if there is enough history
  if(rdSet().avg){
    const a = addDays(t0,-60), exps = S.expenses.filter(x=>x.date>=a && x.date<=t0), incs = S.income.filter(x=>x.date>=a && x.date<=t0);
    const first = [...exps, ...incs].map(x=>x.date).sort()[0];
    const span = first ? Math.round((parseD(t0)-parseD(first))/864e5)+1 : 0;
    if(span>=14){
      // only steady flows count: lumpy money (a contractor's progress payment) isn't a daily habit
      const steady = arr => new Set(arr.map(x=>x.date)).size >= 8;
      const ex = steady(exps) ? sum(exps, x=>num(x.amount))/span : 0, ic = steady(incs) ? sum(incs, x=>num(x.amount)-commOf(x))/span : 0;
      for(let d=addDays(t0,1); d<=end; d=addDays(d,1)){ if(ex) push(d, -ex, "avgOut", t("evAvg"), true); if(ic) push(d, ic, "avgIn", t("evAvg"), false); }
    }
  }
  return ev.sort((x,y)=>x.date.localeCompare(y.date) || x.amt-y.amt);
}

/* the forecast: start balance, two running lines, lowest points */
function radar(H=30){
  const J = journal(), start = cashNow(J), ev = radarEvents(H, J), t0 = today();
  const days = []; let e = start, s = start, i = 0;
  for(let n=0; n<=H; n++){ const d = addDays(t0,n);
    while(i<ev.length && ev[i].date===d){ e += ev[i].amt; if(ev[i].sure) s += ev[i].amt; i++; }
    days.push({d, e:r2(e), s:r2(s)}); }
  const lowE = days.reduce((m,x)=>x.e<m.e?x:m, days[0]), lowS = days.reduce((m,x)=>x.s<m.s?x:m, days[0]);
  const inn = sum(ev.filter(x=>x.amt>0), x=>x.amt), out = -sum(ev.filter(x=>x.amt<0), x=>x.amt);
  const min = rdSet().min, firstBadE = days.find(x=>x.e<min-0.005), firstBadS = days.find(x=>x.s<min-0.005);
  const state = firstBadE ? "bad" : firstBadS ? "warn" : "good";
  return {H, start, ev, days, lowE, lowS, inn:r2(inn), out:r2(out), min, state, firstBadE, firstBadS};
}
const radarHasData = () => S.cheques.length || S.invoices.length || S.staff.some(s=>s.active!==false && num(s.rate)>0) || S.expenses.length || S.income.length;

/* ways to get through a shortfall */
function radarFixes(R){
  const low = R.state==="bad" ? R.lowE : R.lowS, gap = r2(R.min - low.s);   // plan for the safe line
  if(gap<=0.005) return null;
  const out = []; let cover = 0;
  // cheques already due but still in the drawer
  const drawer = S.cheques.filter(c=>c.dir==="in" && c.status==="pending" && (c.dueDate||"")<=today());
  if(drawer.length){ const a = sum(drawer,c=>num(c.amount)); out.push({ic:"bank", b:t("rdDeposit",{n:`<span class="num">${drawer.length}</span>`}), s:money(a), act:"btab", id:"cheques"}); }
  // biggest balances owed to us
  S.parties.filter(p=>!p.archived).map(p=>({p, b:partyBal(p.id)})).filter(x=>x.b>0.005).sort((a,b)=>b.b-a.b).slice(0,6).forEach(x=>{
    if(cover>=gap) return; cover += x.b; out.push({ic:"wallet", b:t("rdCollect",{x:esc(x.p.name)}), s:t("rdCollectS",{a:money(x.b)}), act:"viewParty", id:x.p.id}); });
  // supplier bills due before the low point
  R.ev.filter(x=>x.kind==="bill" && x.date<=low.d).sort((a,b)=>a.amt-b.amt).slice(0,3).forEach(x=>{
    const inv = invById(x.id); if(cover>=gap || !inv) return; cover += -x.amt;
    out.push({ic:"file", b:t("rdPostpone",{x:esc((partyById(inv.partyId)||{}).name||"")}), s:t("rdPostS",{a:money(-x.amt), d:fdate(x.date)}), act:"viewInv", id:x.id}); });
  return {gap, out, covered:cover>=gap, left:r2(gap-cover)};
}

/* ----- chart (inline SVG, left→right in time) ----- */
function radarChart(R){
  const W = 640, Hh = 210, P = {l:8, r:8, t:16, b:26};
  const vals = R.days.flatMap(x=>[x.e, x.s]).concat([R.min, 0]), lo = Math.min(...vals), hi = Math.max(...vals), span = (hi-lo) || 1;
  const X = i => P.l + i*(W-P.l-P.r)/Math.max(1,R.days.length-1), Y = v => P.t + (hi-v)*(Hh-P.t-P.b)/span;
  const line = k => R.days.map((x,i)=>`${X(i).toFixed(1)},${Y(x[k]).toFixed(1)}`).join(" ");
  const iE = R.days.indexOf(R.lowE), mid = Math.floor((R.days.length-1)/2);
  const area = `${X(0)},${Y(lo)} ${line("e")} ${X(R.days.length-1)},${Y(lo)}`;
  const minY = Y(R.min);
  return `<figure class="rdchart" aria-label="${esc(t("rdTitle"))}"><svg viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="none" role="img">
    <polygon class="rd-area" points="${area}"/>
    ${lo<R.min ? `<rect class="rd-danger" x="${P.l}" y="${minY}" width="${W-P.l-P.r}" height="${Math.max(0,Y(lo)-minY)}"/>` : ""}
    <line class="rd-zero" x1="${P.l}" x2="${W-P.r}" y1="${minY}" y2="${minY}"/>
    <polyline class="rd-safe" points="${line("s")}"/><polyline class="rd-exp" points="${line("e")}"/>
    <circle class="rd-dot ${R.lowE.e<R.min?"bad":""}" cx="${X(iE)}" cy="${Y(R.lowE.e)}" r="5"/>
  </svg><div class="rd-x"><span>${fdate(R.days[0].d)}</span><span>${fdate(R.days[mid].d)}</span><span>${fdate(R.days[R.days.length-1].d)}</span></div>
  <figcaption class="rd-key"><span><i class="k-exp"></i>${t("rdExpected")}</span><span><i class="k-safe"></i>${t("rdSafe")}</span></figcaption></figure>`;
}

/* ----- the page ----- */
function viewRadar(){
  const H = S.rdH || 30, R = radar(H);
  let h = `<div class="panel rd-head"><div class="col"><b>${t("rdTitle")}</b><span class="sub">${t("rdSub")}</span></div><button class="btn sm ghost" data-act="rdSettings">${icon("gear")}${t("rdSettings")}</button></div>`;
  h += `<div class="chiprow">${[14,30,60,90].map(n=>`<button class="chipbtn" data-act="rdH" data-id="${n}" aria-pressed="${H===n}">${t("rdDays",{n:`<span class="num">${n}</span>`})}</button>`).join("")}</div>`;
  if(!radarHasData()) return h + `<div class="panel empty">${icon("radar","big")}<span>${t("rdEmpty")}</span></div>`;
  const msg = R.state==="good" ? t("rdGood",{m:money(R.min), n:`<span class="num">${H}</span>`})
    : R.state==="warn" ? t("rdWarn",{x:money(R.lowS.s), d:fdate(R.firstBadS.d)}) : t("rdBad",{x:money(R.min-R.lowE.e), d:fdate(R.firstBadE.d)});
  h += `<div class="alert ${R.state}">${icon(R.state==="good"?"check":"alert")}<span>${msg}</span></div>`;
  h += `<div class="kpis"><div class="kpi"><span class="label">${t("rdNow")}</span><b>${money(R.start)}</b><button class="linkbtn" data-act="rdFix">${t("rdFix")}</button></div>
    <div class="kpi"><span class="label">${t("rdIn")}</span><b class="pos">${money(R.inn)}</b></div><div class="kpi"><span class="label">${t("rdOut")}</span><b>${money(R.out)}</b></div>
    <div class="kpi ${R.lowE.e<R.min?"neg":""}"><span class="label">${t("rdLow")}</span><b class="${R.lowE.e<0?"negv":""}">${money(R.lowE.e)}</b><span class="sub">${fdate(R.lowE.d)}</span></div></div>`;
  h += `<div class="panel">${radarChart(R)}</div>`;
  const fx = R.state!=="good" ? radarFixes(R) : null;
  if(fx && fx.out.length) h += `<div class="panel"><span class="label">${t("rdFix1")}</span><div class="list">${fx.out.map(o=>`<button class="row" data-act="${o.act}" data-id="${esc(o.id)}"><span class="tx-ic">${icon(o.ic)}</span><div class="m"><b>${o.b}</b><span class="sub">${o.s}</span></div></button>`).join("")}</div>
    <p class="sub rd-note">${fx.covered ? t("rdCovered") : t("rdNotCovered",{x:money(fx.left)})}</p></div>`;
  // timeline (daily averages folded into one line per week to keep it readable)
  const big = R.ev.filter(x=>x.kind!=="avgIn" && x.kind!=="avgOut");
  const avg = sum(R.ev.filter(x=>x.kind==="avgIn"||x.kind==="avgOut"), x=>x.amt);
  let run = R.start; const bal = {}; R.days.forEach(x=>bal[x.d]=x.e);
  h += `<div class="panel"><span class="label">${t("rdNext")}</span>${big.length?`<div class="list">${big.map(x=>{ run += x.amt; return `<button class="row" ${x.act?`data-act="${x.act}" data-id="${esc(x.id||"")}"`:""}><span class="tx-ic ${x.amt>0?"inc":"exp"}">${icon(x.kind==="chIn"||x.kind==="chOut"?"bank":x.kind==="wages"?"users":x.kind==="inv"||x.kind==="bill"?"file":"wallet")}</span><div class="m"><b>${esc(x.label)}</b><span class="sub">${fdate(x.date)}${x.sure?"":` · <span class="due">${t("rdExpected")}</span>`}</span></div><div class="col end"><b class="${x.amt<0?"negv":"pos"}">${x.amt>0?"+":"−"}${money(Math.abs(x.amt))}</b><span class="sub">${money(bal[x.date])}</span></div></button>`; }).join("")}</div>`:`<p class="sub">${t("rdNone")}</p>`}
    ${Math.abs(avg)>0.5?`<p class="sub rd-note">${t("evAvg")}: ${avg>0?"+":"−"}${money(Math.abs(avg))}</p>`:""}</div>`;
  return h;
}

/* small card on the home page */
function radarHomeCard(){
  if(!radarHasData()) return "";
  const R = radar(30);
  return `<button class="panel rd-card ${R.state}" data-act="rdOpen"><span class="tx-ic">${icon("radar")}</span><div class="m"><span class="label">${t("rdHome",{n:`<span class="num">30</span>`})}</span>
    <b>${t("rdHomeLow",{x:money(R.lowE.e), d:fdate(R.lowE.d)})}</b></div>${spark(R)}</button>`;
}
function spark(R){
  const W = 96, Hh = 32, v = R.days.map(x=>x.e), lo = Math.min(...v, R.min), hi = Math.max(...v), sp = (hi-lo)||1;
  return `<svg class="rd-spark" viewBox="0 0 ${W} ${Hh}" aria-hidden="true"><polyline points="${v.map((y,i)=>`${(i*W/Math.max(1,v.length-1)).toFixed(1)},${(2+(hi-y)*(Hh-4)/sp).toFixed(1)}`).join(" ")}"/></svg>`;
}
function radarAlert(){
  if(!radarHasData()) return null; const R = radar(30);
  return R.state==="bad" ? ["bad","radar", t("aRadar",{x:money(R.min-R.lowE.e), d:fdate(R.firstBadE.d)})] : null;
}

function radarSettingsSheet(){
  const s = rdSet();
  openSheet({title:t("rdSettings"),
    fields:[{name:"cashMin",label:t("rdMin"),type:"money",value:String(s.min||0),hint:t("rdMinHint")},
      {name:"avg",label:t("rdAvg"),type:"chips",options:[["1",LANG==="en"?"Yes":"آه"],["0",LANG==="en"?"No":"لا"]],value:s.avg?"1":"0"}],
    submit: async v=>applySettings({settings:{...(COMPANY.settings||{}), cashMin:Math.max(0,num(v.cashMin)), radarAvg:v.avg!=="0"}})});
}
function radarFixSheet(){
  const J = journal(), cur = cashNow(J);
  openSheet({title:t("rdFixT"),
    fields:[{name:"amount",label:t("rdNow"),type:"money",value:String(cur),hint:t("rdFixHint")}],
    submit: async v=>{ if(String(v.amount).trim()===""||!isFinite(num(v.amount))){ toast(t("eAmount")); return false; }
      return applySettings({settings:{...(COMPANY.settings||{}), cashNow:{amount:r2(num(v.amount)), date:today(), base:r2(cashOn(journal(), today()))}}}); }});
}

Object.assign(A, {
  rdH: id => { S.rdH = Number(id)||30; render(); },
  rdOpen: () => { S.view = "money"; S.btab = "radar"; scrollTo(0,0); render(); },
  rdSettings: () => radarSettingsSheet(),
  rdFix: () => radarFixSheet(),
});
/* =====================================================================
   Phone notifications: evening "today at a glance" (attendance, money in
   and out, bank, tomorrow's cheques), morning "due today", and news from
   the Daftar team. Sending happens on the server (Edge Function "push");
   the app only subscribes this device and keeps its choices.
   ===================================================================== */
Object.assign(L, {
  pushT:["الإشعارات","Notifications"], pushSub:["خلّي دفتر يحكيلك كل يوم شو صار وشو عليك، على تلفونك.","Let Daftar tell you every day what happened and what's due, on your phone."],
  pushOn:["شغّل الإشعارات","Turn on notifications"], pushOff:["وقّف الإشعارات على هالجهاز","Turn off on this device"], pushTest:["ابعتلي إشعار تجربة","Send me a test"],
  pushIsOn:["الإشعارات شغالة على هالجهاز","Notifications are on for this device"], pushIsOff:["الإشعارات مطفية على هالجهاز","Notifications are off on this device"],
  pushBlocked:["المتصفح مانع الإشعارات لدفتر. افتح إعدادات المتصفح ← الإشعارات، واسمح لـ daftarapp.co.","Your browser blocks Daftar's notifications. Open browser settings → Notifications and allow daftarapp.co."],
  pushNoSupport:["هالمتصفح ما بيدعم الإشعارات. جرّب Chrome على أندرويد، أو Safari على آيفون بعد ما تضيف دفتر عالشاشة الرئيسية.","This browser doesn't support notifications. Try Chrome on Android, or Safari on iPhone after adding Daftar to the home screen."],
  pushIos:["على الآيفون: افتح دفتر بـ Safari، اضغط زر المشاركة ← «إضافة إلى الشاشة الرئيسية»، وافتحه من الأيقونة، وبعدها شغّل الإشعارات من هون.","On iPhone: open Daftar in Safari, tap Share → Add to Home Screen, open it from the icon, then turn notifications on here."],
  pushEvening:["ملخص اليوم (الساعة 9 بالليل)","Today's summary (9 pm)"], pushEveningS:["مين داوم، شو دخل وطلع، شو انسحب من البنك، وشيكات بكرة","Who came, money in and out, bank, tomorrow's cheques"],
  pushMorning:["شو عليك اليوم (الساعة 8 الصبح)","Due today (8 am)"], pushMorningS:["شيكات وفواتير مستحقة، وموعد الضمان","Cheques and invoices due, social security date"],
  pushNews:["أخبار وميزات جديدة من دفتر","News and new features from Daftar"],
  pushRoleNote:["الملخصات المالية بتوصل لصاحب الشركة والمدير والمحاسب بس.","Money summaries go only to the owner, managers and accountants."],
  pushSaved:["تمام، الإشعارات شغالة","Done, notifications are on"], pushStopped:["وقفت الإشعارات على هالجهاز","Notifications stopped on this device"], pushSent:["انبعت. إذا ما وصل خلال دقيقة، تأكد إنه الإشعارات مسموحة لدفتر.","Sent. If it doesn't arrive in a minute, check that Daftar's notifications are allowed."],
  pushFail:["ما زبط، جرّب كمان مرة","That didn't work, try again"], pushAsk:["بدك يوصلك ملخص يومك على التلفون؟","Want today's summary on your phone?"], pushAskS:["مين داوم، شو دخل وطلع، وشو مستحق بكرة. كل مسا.","Who came, money in and out, and what's due tomorrow. Every evening."],
  pushLater:["مش هلأ","Not now"],
});
ICON.bell = '<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>';

const pushOk = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window && !!(window.APP_CONFIG||{}).VAPID_PUBLIC_KEY;
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform==="MacIntel" && navigator.maxTouchPoints>1);
const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone===true;
const b64u = s => { const p = "=".repeat((4 - s.length % 4) % 4), b = atob((s + p).replace(/-/g,"+").replace(/_/g,"/")); return Uint8Array.from(b, c=>c.charCodeAt(0)); };
async function pushReg(){ const r = await navigator.serviceWorker.getRegistration(); return r || navigator.serviceWorker.ready; }
async function pushCurrent(){ try{ if(!pushOk()) return null; const r = await pushReg(); return r ? await r.pushManager.getSubscription() : null; }catch(e){ return null; } }

async function pushEnable(prefs){
  if(!pushOk()) { toast(t("pushNoSupport")); return false; }
  const perm = Notification.permission==="granted" ? "granted" : await Notification.requestPermission();
  if(perm!=="granted"){ toast(t("pushBlocked")); return false; }
  try{
    const r = await pushReg();
    let sub = await r.pushManager.getSubscription();
    if(!sub) sub = await r.pushManager.subscribe({userVisibleOnly:true, applicationServerKey:b64u(APP_CONFIG.VAPID_PUBLIC_KEY)});
    const j = sub.toJSON(), p = prefs || {morning:true, evening:true, news:true};
    const { error } = await sb.rpc("push_subscribe", {p_endpoint:j.endpoint, p_p256dh:j.keys.p256dh, p_auth:j.keys.auth, p_lang:LANG, p_morning:!!p.morning, p_evening:!!p.evening, p_news:!!p.news});
    if(error) throw error;
    lsSet("pushAsked", 1); return true;
  }catch(e){ toast(t("pushFail")); return false; }
}
async function pushDisable(){
  const sub = await pushCurrent(); if(!sub) return true;
  try{ await sb.rpc("push_unsubscribe", {p_endpoint:sub.endpoint}); }catch(e){}
  try{ await sub.unsubscribe(); }catch(e){}
  return true;
}
/* keep the server copy fresh after login (new company, new language, rotated keys) */
async function pushResync(){
  try{ if(!pushOk() || Notification.permission!=="granted") return; const sub = await pushCurrent(); if(!sub) return;
    const j = sub.toJSON(), { data } = await sb.rpc("push_mine", {p_endpoint:j.endpoint}); const p = data || {morning:true, evening:true, news:true};
    await sb.rpc("push_subscribe", {p_endpoint:j.endpoint, p_p256dh:j.keys.p256dh, p_auth:j.keys.auth, p_lang:LANG, p_morning:p.morning!==false, p_evening:p.evening!==false, p_news:p.news!==false}); }catch(e){}
}

async function pushSheet(){
  const sub = await pushCurrent(), on = !!sub && pushOk() && Notification.permission==="granted";
  let prefs = {morning:true, evening:true, news:true};
  if(on){ try{ const { data } = await sb.rpc("push_mine", {p_endpoint:sub.endpoint}); if(data) prefs = data; }catch(e){} }
  const blocked = pushOk() && Notification.permission==="denied";
  const ios = isIOS() && !isStandalone();
  const money = ["owner","member","manager","accountant"].includes(ROLE);
  const state = !pushOk() ? `<div class="alert warn">${icon("alert")}<span>${ios?t("pushIos"):t("pushNoSupport")}</span></div>`
    : blocked ? `<div class="alert bad">${icon("alert")}<span>${t("pushBlocked")}</span></div>`
    : `<div class="alert ${on?"good":"info"}">${icon(on?"check":"bell")}<span>${on?t("pushIsOn"):t("pushIsOff")}</span></div>`;
  const opts = [["evening","pushEvening","pushEveningS"],["morning","pushMorning","pushMorningS"],["news","pushNews",""]].filter(o=>money || o[0]==="news");
  openSheet({title:t("pushT"), noSave:true, html:`<p class="sub">${t("pushSub")}</p>${state}
    ${pushOk() && !blocked ? `<div class="checks">${opts.map(([k,l,s])=>`<label class="check"><input type="checkbox" name="p_${k}" ${prefs[k]!==false?"checked":""}><span><b>${t(l)}</b>${s?`<small class="sub">${t(s)}</small>`:""}</span></label>`).join("")}</div>
    ${money?"":`<p class="sub">${t("pushRoleNote")}</p>`}
    <div class="grid2"><button type="button" class="btn primary" data-act="pushSave">${icon("bell")}${t("pushOn")}</button>
    ${on?`<button type="button" class="btn" data-act="pushTest">${icon("send")}${t("pushTest")}</button><button type="button" class="btn ghost" data-act="pushStop">${t("pushOff")}</button>`:""}</div>` : ""}`});
}
const pushPrefsFromSheet = () => { const g = k => { const el = document.querySelector(`#sheetBody [name="p_${k}"]`); return el ? el.checked : (k==="news"); }; return {morning:g("morning"), evening:g("evening"), news:g("news")}; };

/* gentle one-time card on home for owners & managers */
function pushHomeCard(){
  if(!pushOk() || Notification.permission!=="default" || lsGet("pushAsked",0) || !["owner","manager","accountant","member"].includes(ROLE)) return "";
  if(!(S.staff.length || S.invoices.length || S.cheques.length || S.expenses.length)) return "";
  return `<div class="panel grow push-card"><span class="tx-ic">${icon("bell")}</span><div class="col"><b>${t("pushAsk")}</b><span class="sub">${t("pushAskS")}</span></div>
    <div class="row-btns"><button class="btn sm primary" data-act="pushQuick">${t("pushOn")}</button><button class="btn sm ghost" data-act="pushLater">${t("pushLater")}</button></div></div>`;
}

Object.assign(A, {
  push: () => { closeSheet(); pushSheet(); },
  pushSave: async () => { const ok = await pushEnable(pushPrefsFromSheet()); if(ok){ toast(t("pushSaved")); closeSheet(); pushSheet(); } },
  pushQuick: async () => { const ok = await pushEnable(); lsSet("pushAsked", 1); if(ok) toast(t("pushSaved")); render(); },
  pushLater: () => { lsSet("pushAsked", 1); render(); },
  pushStop: async () => { await pushDisable(); toast(t("pushStopped")); closeSheet(); pushSheet(); },
  pushTest: async () => { try{ const { error } = await sb.functions.invoke("push", {body:{mode:"test"}}); toast(error ? t("pushFail") : t("pushSent")); }catch(e){ toast(t("pushFail")); } },
});

/* ===== v15: everyone signed in turns notifications on with one tap =====
   Shown on entering the app while the browser hasn't been asked yet. One big button opens the
   phone's own "Allow" prompt; nothing to do in phone settings. If they already allowed it on this
   device (new phone, cleared data), we subscribe silently. If they said no in the phone prompt,
   the browser won't let us ask again, so we don't block them: a short reminder every few days. */
Object.assign(L, {
  pgTitle:["شغّل إشعارات دفتر","Turn on Daftar notifications"],
  pgSub:["كبسة وحدة، وبيوصلك على تلفونك:","One tap, and you'll get on your phone:"],
  pg1:["رد فريق الدعم أول ما يردّوا عليك","The support team's reply as soon as they answer"],
  pg2:["ملخص يومك كل مسا: الدوام، شو دخل وشو طلع","Your daily summary every evening: attendance, money in and out"],
  pg3:["الشيكات والفواتير المستحقة قبل موعدها","Cheques and invoices before they're due"],
  pg4:["كل جديد بدفتر","Everything new in Daftar"],
  pgBtn:["اسمح بالإشعارات","Allow notifications"], pgHint:["بيطلعلك سؤال من التلفون، اضغط «سماح» أو «Allow».","Your phone will ask: tap “Allow”."],
  pgOk:["تمام ✓ الإشعارات شغّالة","Done ✓ Notifications are on"],
  pgDenied:["الإشعارات مسكّرة على هالتلفون. عشان تشغّلها: افتح إعدادات المتصفح أو التطبيق ← الإشعارات ← اسمح لـ daftarapp.co.","Notifications are blocked on this phone. To turn them on: browser or app settings → Notifications → allow daftarapp.co."],
  pgLater:["كمّل","Continue"],
});
const pushGateEl = (() => { const d = document.createElement("div"); d.id = "pushGate"; d.className = "push-gate"; d.hidden = true; document.body.appendChild(d); return d; })();
let pushGateBusy = false, pushGateDone = false;
function pushGateShow(denied){
  pushGateEl.innerHTML = `<div class="pg-card" role="dialog" aria-modal="true" aria-labelledby="pgT">
    <span class="pg-ic">${icon("bell","big")}</span><h2 id="pgT">${t("pgTitle")}</h2>
    ${denied ? `<p class="sub">${t("pgDenied")}</p><button type="button" class="btn big" data-act="pushGateClose">${t("pgLater")}</button>`
      : `<p class="sub">${t("pgSub")}</p><ul class="pg-list">${["pg1","pg2","pg3","pg4"].map(k=>`<li>${icon("check")}<span>${t(k)}</span></li>`).join("")}</ul>
         <button type="button" class="btn primary big" data-act="pushGateGo" id="pgGo">${icon("bell")}${t("pgBtn")}</button><span class="hint">${t("pgHint")}</span>`}</div>`;
  pushGateEl.hidden = false; document.body.classList.add("pg-open");
}
function pushGateHide(){ pushGateEl.hidden = true; document.body.classList.remove("pg-open"); pushGateDone = true; }
async function pushGateCheck(){
  // signed out (or switched company): never leave the gate covering the sign-in screen
  if(typeof S!=="undefined" && S.screen!=="app" && document.getElementById("pushGate") && !document.getElementById("pushGate").hidden){ pushGateHide(); pushGateDone = false; }
  if(pushGateDone || pushGateBusy || window.DEMO_MODE || !pushOk() || typeof S==="undefined" || S.screen!=="app" || !S.ready || !CID) return;
  pushGateBusy = true;
  try{
    const perm = Notification.permission;
    if(perm==="granted"){ // allowed before: make sure this device is subscribed, silently
      if(!(await pushCurrent())) await pushEnable({morning:true, evening:true, news:true});
      pushGateDone = true; return;
    }
    if(perm==="default"){ pushGateShow(false); return; }
    // denied: remind at most every 3 days, never block
    const last = Number(lsGet("pgDeniedAt",0)) || 0;
    if(Date.now()-last > 3*864e5){ lsSet("pgDeniedAt", Date.now()); pushGateShow(true); } else pushGateDone = true;
  } finally { pushGateBusy = false; }
}
setInterval(pushGateCheck, 1500);
// leaving the app (sign out, switching company): nothing from inside the app may stay on top of the sign-in screen
{ let wasApp = false; const _render = render; render = function(){
    const r = _render.apply(this, arguments);
    const inApp = typeof S!=="undefined" && S.screen==="app";
    if(!inApp){
      if(pushGateEl && !pushGateEl.hidden){ pushGateHide(); pushGateDone = false; }
      if(wasApp){ const sh = document.getElementById("sheet"); if(sh && !sh.hidden && typeof closeSheet==="function") closeSheet();
        if(S.chat && S.chat.open && typeof closeChat==="function") closeChat(); }
    }
    wasApp = inApp; return r; }; }
Object.assign(A, {
  pushGateGo: async () => {
    const b = document.getElementById("pgGo"); if(b) b.disabled = true;
    const ok = await pushEnable({morning:true, evening:true, news:true});
    lsSet("pushAsked", 1); lsSet("supPushAsked", 1);
    if(ok){ pushGateHide(); toast(t("pgOk")); render(); return; }
    if(Notification.permission==="denied"){ lsSet("pgDeniedAt", Date.now()); pushGateShow(true); return; }
    pushGateHide();   // the phone prompt was dismissed: ask again next time the app opens
  },
  pushGateClose: () => pushGateHide(),
});
/* =====================================================================
   Shop & growth tools:
   1. Barcodes: USB/Bluetooth scanners, phone camera, printable labels
   2. Receipts sized for 80 mm / 58 mm thermal printers
   3. Import items, customers, suppliers and staff from Excel or CSV
   4. Installments on sale invoices
   5. Expiry dates (pharmacies, food) with early warnings
   6. Monthly recurring expenses, income and invoices
   ===================================================================== */
Object.assign(L, {
  // barcode
  bcLabel:["الباركود","Barcode"], bcScan:["امسح بالكاميرا","Scan with camera"], bcHint:["امسح الباركود بالقارئ أو الكاميرا، أو اكتبه.","Scan with a reader or the camera, or type it."],
  bcDup:["هاد الباركود مستخدم لصنف ثاني","This barcode is already used by another item"], bcUnknown:["باركود مش معروف: {x}","Unknown barcode: {x}"], bcAddNew:["ضيفه صنف جديد","Add as a new item"],
  bcFound:["{x} · انضاف","{x} · added"], bcCamErr:["ما قدرنا نفتح الكاميرا. اسمح لدفتر يستخدمها من إعدادات المتصفح.","Couldn't open the camera. Allow camera access in your browser settings."],
  bcAim:["وجّه الكاميرا على الباركود","Point the camera at the barcode"], bcGen:["اعمل باركود","Generate"],
  labels:["طباعة ملصقات باركود","Print barcode labels"], labelsSub:["اختار الأصناف وعدد الملصقات لكل واحد.","Pick items and how many labels for each."], labelSize:["حجم الملصق","Label size"],
  lbl4025:["40×25 مم (طابعة ملصقات)","40×25 mm (label printer)"], lbl5030:["50×30 مم (طابعة ملصقات)","50×30 mm (label printer)"], lblA4:["ورق A4 (24 ملصق)","A4 sheet (24 labels)"],
  lblGo:["اطبع الملصقات","Print labels"], lblNone:["اختار صنف واحد على الأقل","Pick at least one item"], lblPrice:["اطبع السعر","Show price"], lblNoCode:["{n} أصناف ما إلها باركود، رح نعملها باركود داخلي.","{n} items have no barcode; we'll give them an in-store code."],
  // receipt
  setPaper:["ورق الطباعة","Printing paper"], paperA4:["A4 عادي","A4"], paper80:["وصل حراري 80 مم","Thermal 80 mm"], paper58:["وصل حراري 58 مم","Thermal 58 mm"],
  paperHint:["إذا عندك طابعة وصولات، اختار عرضها وبتطلع الفواتير والوصولات على مقاسها.","If you have a receipt printer, pick its width and invoices print to fit."],
  rcCashier:["الكاشير","Cashier"], rcGiven:["المدفوع","Paid"], rcItems:["{n} صنف","{n} items"],
  // import
  imp:["استيراد من Excel","Import from Excel"], impSub:["جاي من برنامج ثاني؟ نزّل الأصناف أو الزباين أو الموظفين من ملف Excel أو CSV بدقيقة.","Coming from another program? Bring in items, customers or staff from an Excel or CSV file in a minute."],
  impWhat:["شو بدك تستورد؟","What are you importing?"], impItems:["أصناف","Items"], impCust:["زباين","Customers"], impSupp:["موردين","Suppliers"], impStaff:["موظفين","Staff"],
  impTpl:["نزّل نموذج جاهز","Download a template"], impPick:["اختار الملف (xlsx أو csv)","Choose the file (xlsx or csv)"], impRead:["عم نقرأ الملف…","Reading the file…"],
  impBad:["ما قدرنا نقرأ هالملف. احفظه من Excel كـ xlsx أو CSV وجرّب.","We couldn't read this file. Save it from Excel as xlsx or CSV and try again."],
  impNoName:["ما لقينا عمود الاسم. خلّي أول سطر فيه عناوين، وواحد منها «الاسم».","No name column found. Put headings in the first row, one of them \"Name\"."],
  impPrev:["لقينا {n} سطر جديد · {d} مكرر رح نتجاهله","Found {n} new rows · {d} duplicates will be skipped"], impGo:["استورد {n}","Import {n}"], impDone:["تمّ استيراد {n}","Imported {n}"],
  impCols:["الأعمدة اللي فهمناها: {x}","Columns we understood: {x}"], impMax:["الحد {n} سطر بالمرة الوحدة","Up to {n} rows at a time"], impNone:["ما في أسطر جديدة","No new rows"],
  // installments
  instOpt:["أقساط","Installments"], instN:["عدد الأقساط (شهري)","Number of monthly installments"], instFirst:["أول قسط بتاريخ","First installment on"], instDown:["الدفعة الأولى","Down payment"],
  instT:["الأقساط","Installments"], instK:["القسط {k}","Installment {k}"], instNext:["القسط الجاي: {x} بتاريخ {d}","Next installment: {x} on {d}"], instAllPaid:["خلصت كل الأقساط","All installments paid"],
  instLateN:["{n} قسط متأخر","{n} late"], instRemind:["ذكّر الزبون واتساب","Remind on WhatsApp"], instPay:["سجّل دفعة قسط","Record an installment"],
  instWa:["مرحبا {p}،\nتذكير بقسط رقم {k} من فاتورة {n} بقيمة {x}، مستحق بتاريخ {d}.\nالمتبقي من الفاتورة: {r}.\nشكراً لك، {co}","Hello {p},\nA reminder that installment {k} of invoice {n}, {x}, is due on {d}.\nRemaining on the invoice: {r}.\nThank you, {co}"],
  aInstDue:["أقساط مستحقة هالأسبوع: {n} · {x}","Installments due this week: {n} · {x}"], evInst:["قسط {k} · {n} · {x}","Installment {k} · {n} · {x}"], evInstLate:["قسط متأخر {k} · {n} · {x}","Late installment {k} · {n} · {x}"],
  stLate:["متأخر","Late"], stUp:["جاي","Upcoming"],
  // expiry
  lnExp:["تاريخ الانتهاء (اختياري)","Expiry date (optional)"], openExp:["تاريخ انتهاء الكمية الافتتاحية","Expiry of the opening quantity"],
  expT:["قرب ينتهي","Expiring soon"], expGone:["منتهي","Expired"], expIn:["بعد {n} يوم","in {n} days"], aExp:["أصناف منتهية أو قربت تنتهي: {n}","Items expired or expiring soon: {n}"],
  expNone:["ما في أصناف قربت تنتهي خلال 60 يوم.","Nothing expires in the next 60 days."],
  // recurring
  recT:["المتكرر كل شهر","Monthly recurring"], recMake:["كرّرها كل شهر","Repeat every month"], recOn:["متكررة كل شهر","Repeats monthly"], recStop:["وقّف التكرار","Stop repeating"],
  recDay:["يوم الشهر","Day of the month"], recSaved:["تمام، رح تنسجل لحالها يوم {d} من كل شهر","Done, it will be recorded on day {d} of every month"], recStopped:["وقف التكرار","Stopped"],
  recNone:["ما في اشي متكرر. افتح أي مصروف (مثل الإيجار أو الإنترنت) أو فاتورة، واضغط «كرّرها كل شهر».","Nothing recurring yet. Open any expense (rent, internet…) or invoice and tap \"Repeat every month\"."],
  recRan:["انسجل لحاله: {n} من المتكرر الشهري","Recorded automatically: {n} monthly items"], recNext:["الجاي: {d}","Next: {d}"], recKExp:["مصروف","Expense"], recKInc:["دخل","Income"], recKInv:["فاتورة","Invoice"],
  recNeedDb:["ميزة التكرار بدها تحديث بسيط بقاعدة البيانات. احكي مع الدعم.","Recurring needs a small database update. Contact support."],
});
ICON.scan = '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M7 9v6M10 9v6M13 9v6M16 9v6"/>';
ICON.upload = '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 1 1 1h14a1 1 0 0 1 1-1v-3"/>';
ICON.repeat = '<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>';
if(!COLS.includes("recurring")){ COLS.push("recurring"); S.recurring = S.recurring || []; }

/* small shared helpers */
const sheetOpen = () => !document.getElementById("sheet").hidden;
const sheetTitle = () => document.getElementById("sheetTitle").textContent;
/* same day next month(s), clamped to the month's length: 31 Jan + 1 → 28/29 Feb */
function addMonthsKeep(d, n){ const x = parseD(d), y = x.getFullYear(), m = x.getMonth()+n, last = new Date(y, m+1, 0).getDate(); return iso(new Date(y, m, Math.min(x.getDate(), last))); }

/* =====================================================================
   1. BARCODES
   ===================================================================== */
const normBc = c => String(c||"").replace(/[\s‎‏]/g,"").slice(0,48);
const itemByCode = code => { const k = normBc(code); if(!k) return null; return S.items.find(i=>i.barcode===k) || S.items.find(i=>i.sku && normBc(i.sku)===k) || null; };

/* the barcode field on the item form: input + camera button */
function barcodeField(i){
  return `<div class="field"><label for="f_barcode">${t("bcLabel")}</label><div class="inlinepick"><input id="f_barcode" name="barcode" inputmode="text" autocomplete="off" maxlength="48" value="${esc(i?.barcode||"")}" placeholder="${esc(t("bcHint"))}" class="ltr">
    <button type="button" class="btn sm" data-act="bcCam" data-id="field" aria-label="${esc(t("bcScan"))}">${icon("scan")}</button>${i?.barcode?"":`<button type="button" class="btn sm" data-act="bcGen">${t("bcGen")}</button>`}</div></div>`;
}
/* an in-store code: 2 + 11 digits + EAN check digit (the "2" range is reserved for in-store use) */
function genCode(){
  for(;;){ const d = "2" + String(Math.floor(Math.random()*1e11)).padStart(11,"0");
    const sm = d.split("").reduce((a,c,i)=>a + Number(c)*(i%2?3:1), 0), code = d + ((10 - sm%10)%10);
    if(!S.items.some(i=>i.barcode===code)) return code; }
}

/* what a scanned code means depends on the screen that's open */
function bcHandle(raw){
  const code = normBc(raw); if(code.length<3) return;
  const fld = document.getElementById("f_barcode");
  if(fld && sheetOpen()){ fld.value = code; fld.dispatchEvent(new Event("input",{bubbles:true})); beep(); return; }
  const it = itemByCode(code);
  if(POS && sheetOpen() && sheetTitle()===t("pos")){
    if(it && num(it.price)>0){ A.posAdd(it.id); beep(); toast(t("bcFound",{x:it.name})); } else bcUnknown(code);
    return; }
  if(INV && sheetOpen() && document.getElementById("invLines")){
    if(!it){ bcUnknown(code); return; }
    const box = document.getElementById("invLines"), ls = readLines().filter(l=>l.name);
    const hit = ls.find(l=>l.name===it.name);
    if(hit) hit.qty = num(hit.qty)+1;
    else ls.push({name:it.name, qty:1, price: isSaleSide(INV.type) ? num(it.price) : (num(it.cost)||num(it.price)), tax:num(it.tax ?? taxRate())});
    box.innerHTML = ls.map(lineRow).join(""); invTotals(); beep(); toast(t("bcFound",{x:it.name})); return; }
  if(sheetOpen()) return;   // some other form: don't jump away from it
  if(it){ beep(); if(typeof itemSheet==="function") itemSheet(it.id); return; }
  bcUnknown(code);
}
function bcUnknown(code){
  toast(t("bcUnknown",{x:code}));
  const box = document.getElementById("toast"); if(!box || !canWrite("items")) return;
  box.innerHTML = `${esc(t("bcUnknown",{x:code}))} <button type="button" class="linkbtn" data-act="bcNew" data-id="${esc(code)}">${t("bcAddNew")}</button>`;
}
/* a short beep + buzz so the cashier knows the scan landed */
function beep(){
  try{ navigator.vibrate && navigator.vibrate(30); }catch(e){}
  try{ const C = window.AudioContext || window.webkitAudioContext; if(!C) return; const ac = beep.ac || (beep.ac = new C()), o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = 1450; g.gain.value = .06; o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + .07); }catch(e){}
}

/* keyboard-wedge scanners (USB / Bluetooth) type the code very fast and press Enter */
const WEDGE = {buf:"", last:0};
document.addEventListener("keydown", e=>{
  if(e.ctrlKey || e.metaKey || e.altKey) return;
  const el = e.target, typing = el && (el.tagName==="INPUT" || el.tagName==="TEXTAREA" || el.tagName==="SELECT" || el.isContentEditable);
  // inside the POS search box or the barcode field, Enter means "this is a code"
  if(e.key==="Enter" && el && (el.id==="posq" || el.id==="f_barcode")){
    e.preventDefault(); const v = el.value.trim(); if(!v) return;
    if(el.id==="posq"){ const it = itemByCode(v); if(it){ el.value = ""; POS.q = ""; bcHandle(v); } else if(POS){ const m = S.items.filter(i=>num(i.price)>0 && String(i.name).toLowerCase().includes(v.toLowerCase())); if(m.length===1){ el.value=""; POS.q=""; A.posAdd(m[0].id); } else bcUnknown(v); } }
    else beep();
    return; }
  if(typing) return;
  const now = performance.now();
  if(e.key==="Enter"){ const b = WEDGE.buf; WEDGE.buf = ""; if(b.length>=4 && now-WEDGE.last<120){ e.preventDefault(); bcHandle(b); } return; }
  if(e.key.length!==1){ return; }
  if(now-WEDGE.last>120) WEDGE.buf = "";
  WEDGE.buf += e.key; WEDGE.last = now;
}, true);

/* ----- camera scanning: the browser's own detector when it has one, otherwise a bundled reader ----- */
const BC_FORMATS = ["ean_13","ean_8","upc_a","upc_e","code_128","code_39","code_93","itf","codabar","qr_code","data_matrix"];
let bcLib = null;
function loadScript(src){ return new Promise((ok, no)=>{ const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
async function bcDetector(){
  if("BarcodeDetector" in window){ try{ const f = await window.BarcodeDetector.getSupportedFormats(); const use = BC_FORMATS.filter(x=>f.includes(x)); if(use.includes("ean_13") && use.includes("code_128")) return new window.BarcodeDetector({formats:use}); }catch(e){} }
  if(!bcLib){ await loadScript("vendor/barcode.js"); bcLib = window.BarcodeDetectionAPI;
    bcLib.prepareZXingModule({overrides:{locateFile:(p, pre)=> p.endsWith(".wasm") ? new URL("vendor/zxing_reader.wasm", location.href).href : pre + p}}); }
  return new bcLib.BarcodeDetector({formats:BC_FORMATS});
}
const CAM = {stream:null, timer:null, busy:false};
async function bcCamera(onCode){
  let det;
  try{ det = await bcDetector(); }catch(e){ toast(t("eGeneric")); return; }
  let stream;
  try{ stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}, width:{ideal:1280}}, audio:false}); }
  catch(e){ toast(t("bcCamErr")); return; }
  bcCamClose();
  CAM.stream = stream;
  const ov = document.createElement("div"); ov.id = "camOv"; ov.className = "cam-ov"; ov.setAttribute("role","dialog"); ov.setAttribute("aria-label", t("bcScan"));
  ov.innerHTML = `<video playsinline muted autoplay></video><div class="cam-frame"></div><p class="cam-tip">${esc(t("bcAim"))}</p><button type="button" class="btn cam-x" data-act="bcCamClose">${icon("x")}${t("cancel")}</button>`;
  document.body.appendChild(ov);
  const v = ov.querySelector("video"); v.srcObject = stream; try{ await v.play(); }catch(e){}
  CAM.timer = setInterval(async ()=>{
    if(CAM.busy || v.readyState<2) return; CAM.busy = true;
    try{ const r = await det.detect(v); const hit = r && r.find(x=>x.rawValue);
      if(hit){ bcCamClose(); onCode(hit.rawValue); } }catch(e){} finally{ CAM.busy = false; }
  }, 220);
}
function bcCamClose(){
  clearInterval(CAM.timer); CAM.timer = null;
  if(CAM.stream){ CAM.stream.getTracks().forEach(tr=>tr.stop()); CAM.stream = null; }
  const ov = document.getElementById("camOv"); if(ov) ov.remove();
}

/* ----- Code 128 (set B) as SVG: every scanner reads it, no fonts or libraries needed ----- */
const C128 = "212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112".split(" ");
function code128Svg(text, h){
  const s = String(text).replace(/[^\x20-\x7e]/g,"");
  const vals = [104, ...[...s].map(c=>c.charCodeAt(0)-32)];
  const chk = vals.reduce((a,v,i)=>a + v*(i||1), 0) % 103;
  const pat = [...vals, chk].map(v=>C128[v]).join("") + C128[106];
  let x = 10, bars = "";
  [...pat].forEach((w,i)=>{ const n = Number(w); if(i%2===0) bars += `<rect x="${x}" y="0" width="${n}" height="${h}"/>`; x += n; });
  return `<svg class="bc" viewBox="0 0 ${x+10} ${h}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(s)}"><rect width="100%" height="100%" fill="#fff"/><g fill="#000">${bars}</g></svg>`;
}

/* ----- labels ----- */
function labelsSheet(pre){
  const items = S.items.filter(i=>!i.archived).sort((a,b)=>String(a.name).localeCompare(String(b.name)));
  if(!items.length){ toast(t("noItems")); return; }
  const picked = new Set(pre ? [pre] : []);
  openSheet({title:t("labels"), saveLabel:t("lblGo"),
    html:`<p class="sub">${t("labelsSub")}</p>
      <div class="field"><span class="flabel">${t("labelSize")}</span><div class="chips">${[["4025",t("lbl4025")],["5030",t("lbl5030")],["a4",t("lblA4")]].map(([v,l],i)=>`<label><input type="radio" name="lsize" value="${v}" ${(lsGet("lblSize","4025")===v)?"checked":""}><span>${l}</span></label>`).join("")}</div></div>
      <label class="check"><input type="checkbox" name="lprice" value="1" ${lsGet("lblPrice",1)?"checked":""}><span><b>${t("lblPrice")}</b></span></label>
      <div class="list lbl-pick">${items.map(i=>`<label class="row static lbl-row"><input type="checkbox" name="lpick" value="${esc(i.id)}" ${picked.has(i.id)?"checked":""}><div class="m"><b>${esc(i.name)}</b><span class="sub ltr">${esc(i.barcode||"—")}</span></div><input class="lbl-n" data-n="${esc(i.id)}" inputmode="numeric" value="1" aria-label="#"></label>`).join("")}</div>`,
    submit: async v=>{
      const ids = v.lpick || []; if(!ids.length){ toast(t("lblNone")); return false; }
      lsSet("lblSize", v.lsize||"4025"); lsSet("lblPrice", (v.lprice||[]).length?1:0);
      const counts = {}; document.querySelectorAll("#sheetBody .lbl-n").forEach(el=>counts[el.dataset.n] = Math.max(0, Math.min(500, parseInt(toEn(el.value))||0)));
      // give items without a code an in-store one, so the label can be scanned back
      for(const id of ids){ const it = S.items.find(i=>i.id===id); if(it && !it.barcode){ const code = genCode(); await save("items", it.id, {...strip(it), barcode:code}, true); } }
      const list = []; ids.forEach(id=>{ const it = S.items.find(i=>i.id===id); for(let k=0; k<(counts[id]??1); k++) if(it) list.push(it); });
      if(!list.length){ toast(t("lblNone")); return false; }
      printLabels(list, v.lsize||"4025", (v.lprice||[]).length>0); return true;
    }});
}
function printLabels(list, size, withPrice){
  const one = it => `<div class="lbl"><b>${esc(String(it.name).slice(0,34))}</b>${code128Svg(it.barcode, 60)}<span class="ltr">${esc(it.barcode)}</span>${withPrice&&num(it.price)?`<i>${esc(moneyTxt(num(it.price)))}</i>`:""}</div>`;
  const page = size==="a4" ? "A4" : size==="5030" ? "50mm 30mm" : "40mm 25mm";
  printDoc(`<style>@page{size:${page};margin:${size==="a4"?"8mm":"0"}}</style><div class="labels sz-${size}">${list.map(one).join("")}</div>`);
}

/* =====================================================================
   2. THERMAL RECEIPTS
   ===================================================================== */
function receiptHtml(x){
  const c = invCalc(x), p = partyById(x.partyId), s = ST(), paid = invPaid(x), vs = liveVouch().filter(v=>v.invoiceId===x.id);
  return `<div class="doc rcpt w${s.paper==="58"?"58":"80"}">
    <h1>${esc(COMPANY.name||"")}</h1>${s.address?`<div>${esc(s.address)}</div>`:""}${COMPANY.phone?`<div class="ltr">${esc(COMPANY.phone)}</div>`:""}${s.taxNo?`<div>${t("taxNoL")}: <span class="ltr">${esc(s.taxNo)}</span></div>`:""}
    <hr><div class="rl"><span>${esc(t(INV_T[x.type]))}</span><span class="ltr">${esc(x.no||"")}</span></div><div class="rl"><span>${t("date")}</span><span class="ltr">${esc(x.date)}${x.createdAt?" "+new Date(x.createdAt).toTimeString().slice(0,5):""}</span></div>
    ${p && !p.walkIn ? `<div class="rl"><span>${t("posCustomer")}</span><span>${esc(p.name)}</span></div>`:""}<hr>
    ${c.rows.map(l=>`<div class="ri"><b>${esc(l.name)}</b><div class="rl"><span class="ltr">${fmt(num(l.qty))} × ${fmt(num(l.price))}</span><span>${fmt(l.netA+l.taxA)}</span></div></div>`).join("")}<hr>
    <div class="rl"><span>${t("rcItems",{n:c.rows.length})}</span><span></span></div>
    ${c.discount?`<div class="rl"><span>${t("discountL")}</span><span>− ${fmt(c.discount)}</span></div>`:""}
    <div class="rl"><span>${t("taxTotal")}</span><span>${fmt(c.tax)}</span></div><div class="rl g"><span>${t("grandTotal")}</span><span>${esc(moneyTxt(c.total))}</span></div>
    ${paid>0.005?`<div class="rl"><span>${t("rcGiven")}${vs[0]?" · "+esc(t(vs[0].method||"cash")):""}</span><span>${fmt(paid)}</span></div>`:""}
    ${x.given && num(x.given)>c.total?`<div class="rl"><span>${t("posChange")}</span><span>${fmt(num(x.given)-c.total)}</span></div>`:""}
    <hr><div>${esc(s.invFoot||t("thanksInv"))}</div><small>daftarapp.co</small></div>`;
}
/* the page size has to be set on the whole document while printing */
function printSized(html){
  const s = ST(); if(s.paper==="a4") return printDoc(html);
  printDoc(`<style>@page{size:${s.paper}mm auto;margin:2mm}</style>` + html);
}
Object.assign(A, {
  posPrint: id => { const x = invById(id); if(x){ closeSheet(); printSized(receiptHtml(x)); } },
  printInv: id => { const x = invById(id); if(!x) return; closeSheet(); if(ST().paper!=="a4" && !isDraft(x.type)) printSized(receiptHtml(x)); else printDoc(invDocHtml(x)); },
});

/* =====================================================================
   3. IMPORT FROM EXCEL / CSV
   ===================================================================== */
/* A tiny .xlsx reader: an xlsx file is a zip of XML files. We read the zip's
   directory, inflate with the browser's own DecompressionStream, and read the
   first sheet's cells. No third-party parser, so nothing to keep patched. */
async function unzipEntries(buf){
  const dv = new DataView(buf), u8 = new Uint8Array(buf);
  let e = -1; for(let i = buf.byteLength-22; i>=Math.max(0, buf.byteLength-66000); i--) if(dv.getUint32(i, true)===0x06054b50){ e = i; break; }
  if(e<0) throw new Error("zip");
  const n = dv.getUint16(e+10, true); let p = dv.getUint32(e+16, true); const out = {};
  const td = new TextDecoder();
  for(let k=0; k<n; k++){
    if(dv.getUint32(p, true)!==0x02014b50) throw new Error("zip");
    const method = dv.getUint16(p+10, true), csize = dv.getUint32(p+20, true), nl = dv.getUint16(p+28, true), xl = dv.getUint16(p+30, true), cl = dv.getUint16(p+32, true), lo = dv.getUint32(p+42, true);
    const name = td.decode(u8.subarray(p+46, p+46+nl));
    out[name] = {method, csize, lo}; p += 46+nl+xl+cl;
  }
  const read = async name => {
    const f = out[name]; if(!f) return null;
    const lnl = dv.getUint16(f.lo+26, true), lxl = dv.getUint16(f.lo+28, true), start = f.lo+30+lnl+lxl, data = u8.subarray(start, start+f.csize);
    if(f.method===0) return td.decode(data);
    if(f.method!==8 || typeof DecompressionStream==="undefined") throw new Error("zip");
    const ds = new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return await new Response(ds).text();
  };
  return {names:Object.keys(out), read};
}
async function readXlsx(buf){
  const z = await unzipEntries(buf), xml = s => new DOMParser().parseFromString(s, "application/xml");
  const wb = xml(await z.read("xl/workbook.xml") || ""), rels = xml(await z.read("xl/_rels/workbook.xml.rels") || "");
  const sh = wb.getElementsByTagName("sheet")[0]; if(!sh) throw new Error("sheet");
  const rid = sh.getAttribute("r:id") || sh.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships","id");
  let target = "worksheets/sheet1.xml";
  [...rels.getElementsByTagName("Relationship")].forEach(r=>{ if(r.getAttribute("Id")===rid) target = r.getAttribute("Target"); });
  const path = target.startsWith("/") ? target.slice(1) : "xl/" + target.replace(/^\.\//,"");
  const ssx = await z.read("xl/sharedStrings.xml"), shared = ssx ? [...xml(ssx).getElementsByTagName("si")].map(si=>[...si.getElementsByTagName("t")].map(x=>x.textContent).join("")) : [];
  const doc = xml(await z.read(path) || ""), rows = [];
  const colIx = ref => { const m = /^([A-Z]+)/.exec(ref||""); if(!m) return -1; return [...m[1]].reduce((a,c)=>a*26 + c.charCodeAt(0)-64, 0) - 1; };
  [...doc.getElementsByTagName("row")].forEach(r=>{
    const row = []; let auto = 0;
    [...r.getElementsByTagName("c")].forEach(c=>{
      const ix = c.hasAttribute("r") ? colIx(c.getAttribute("r")) : auto; auto = ix+1;
      const tp = c.getAttribute("t"), v = c.getElementsByTagName("v")[0], is = c.getElementsByTagName("is")[0];
      let val = tp==="s" ? (shared[Number(v && v.textContent)] ?? "") : tp==="inlineStr" ? (is ? [...is.getElementsByTagName("t")].map(x=>x.textContent).join("") : "") : (v ? v.textContent : "");
      if(ix>=0 && ix<200) row[ix] = String(val).trim();
    });
    if(row.some(x=>x)) rows.push([...row].map(x=>x??""));
  });
  return rows;
}
/* CSV with quotes; the separator is whichever of , ; tab appears most in the first line */
function readCsv(text){
  text = text.replace(/^﻿/,"");
  const first = text.split(/\r?\n/)[0] || "", sep = [",",";","\t"].sort((a,b)=>first.split(b).length-first.split(a).length)[0];
  const rows = []; let row = [], cell = "", q = false;
  for(let i=0;i<text.length;i++){ const ch = text[i];
    if(q){ if(ch==='"'){ if(text[i+1]==='"'){ cell += '"'; i++; } else q = false; } else cell += ch; continue; }
    if(ch==='"') q = true; else if(ch===sep){ row.push(cell.trim()); cell = ""; } else if(ch==="\n"||ch==="\r"){ if(ch==="\r"&&text[i+1]==="\n") i++; row.push(cell.trim()); cell = ""; if(row.some(x=>x)) rows.push(row); row = []; } else cell += ch; }
  row.push(cell.trim()); if(row.some(x=>x)) rows.push(row);
  return rows;
}
/* each field and the headings people write for it (Arabic, English, and what other programs export) */
const IMP = {
  items:{col:"items", f:{name:["الاسم","اسم الصنف","الصنف","المنتج","اسم المنتج","name","item","product","item name"], price:["سعر البيع","السعر","price","sale price","selling price"],
    cost:["التكلفة","سعر الشراء","الكلفة","cost","purchase price","buy price"], barcode:["الباركود","باركود","barcode","ean","upc"], sku:["الكود","رمز الصنف","sku","code","item code"],
    unit:["الوحدة","unit","uom"], openQty:["الكمية","الكمية الافتتاحية","الرصيد","qty","quantity","stock","on hand"], minQty:["حد التنبيه","حد الطلب","min","reorder"], tax:["الضريبة","نسبة الضريبة","tax","vat","tax %"]},
    tpl:[["الاسم","سعر البيع","التكلفة","الباركود","الوحدة","الكمية","الضريبة"],["سكر 1 كيلو","1.2","0.95","6251234567890","كيس","40","16"]]},
  customers:{col:"parties", f:{name:["الاسم","اسم الزبون","الزبون","العميل","اسم العميل","name","customer","client"], phone:["الهاتف","التلفون","الموبايل","رقم الهاتف","phone","mobile","tel"],
    taxNo:["الرقم الضريبي","tax no","tax number","vat no","trn"], address:["العنوان","address","city"], openBal:["الرصيد","الرصيد الافتتاحي","balance","opening balance"]},
    tpl:[["الاسم","الهاتف","الرقم الضريبي","العنوان","الرصيد"],["محل أبو سامر","0791234567","","عمّان","120"]]},
  staff:{col:"staff", f:{name:["الاسم","اسم الموظف","الموظف","العامل","name","employee"], phone:["الهاتف","التلفون","الموبايل","phone","mobile"], role:["الوظيفة","المسمى","role","job","title"],
    rate:["الراتب","الأجر","اليومية","salary","wage","rate"], rateType:["نوع الأجر","يومي/شهري","pay type","type"], ssNo:["رقم الضمان","social security","ss no"]},
    tpl:[["الاسم","الهاتف","الوظيفة","الراتب","نوع الأجر"],["أحمد علي","0791234567","فني","450","شهري"],["محمد سالم","0781234567","عامل","18","يومي"]]},
};
IMP.suppliers = {...IMP.customers, tpl:[["الاسم","الهاتف","الرقم الضريبي","العنوان","الرصيد"],["مستودعات النور","0791234567","123456789","الزرقاء","0"]]};
const normH = h => String(h||"").toLowerCase().replace(/[ً-ْـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[\s_\-:()%]+/g," ").trim();
function mapCols(head, spec){
  const m = {}; const H = head.map(normH);
  Object.entries(spec.f).forEach(([k, names])=>{ const ns = names.map(normH); let i = H.findIndex(h=>ns.includes(h)); if(i<0) i = H.findIndex(h=>h && ns.some(n=>n.length>2 && (h.includes(n) || n.includes(h)))); if(i>=0 && !Object.values(m).includes(i)) m[k] = i; });
  return m;
}
const IMP_MAX = 3000;
let IMPS = null;
function importSheet(kind){
  kind = IMP[kind] ? kind : (IMPS && IMPS.kind) || "items"; IMPS = {kind, rows:null};
  if(!canWrite(IMP[kind].col)){ toast(t("noPerm")); return; }
  openSheet({title:t("imp"), saveLabel:t("impNone"),
    html:`<p class="sub">${t("impSub")}</p>
      <div class="field"><span class="flabel">${t("impWhat")}</span><div class="chips">${[["items",t("impItems")],["customers",t("impCust")],["suppliers",t("impSupp")],["staff",t("impStaff")]].map(([v,l])=>`<label><input type="radio" name="ikind" value="${v}" ${v===kind?"checked":""}><span>${l}</span></label>`).join("")}</div></div>
      <button type="button" class="btn sm" data-act="impTpl">${icon("file")}${t("impTpl")}</button>
      <div class="field"><label for="impFile">${t("impPick")}</label><input id="impFile" type="file" accept=".xlsx,.csv,.txt,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"></div>
      <div id="impOut"></div>`,
    submit: ()=>importRun()});
  document.getElementById("sheetSave").disabled = true;
}
async function importRead(file){
  const out = document.getElementById("impOut"); if(!out) return;
  out.innerHTML = `<span class="hint">${t("impRead")}</span>`; document.getElementById("sheetSave").disabled = true;
  let rows;
  try{
    if(file.size > 8*1024*1024) throw new Error("big");
    const buf = await file.arrayBuffer(), u = new Uint8Array(buf);
    rows = (u[0]===0x50 && u[1]===0x4b) ? await readXlsx(buf) : readCsv(new TextDecoder(/�/.test(new TextDecoder().decode(u.subarray(0,4000))) ? "windows-1256" : "utf-8").decode(u));
  }catch(e){ out.innerHTML = `<div class="alert bad">${icon("alert")}<span>${t("impBad")}</span></div>`; return; }
  const spec = IMP[IMPS.kind], hi = rows.findIndex(r=>r.filter(Boolean).length>=1);
  const head = rows[hi] || [], map = mapCols(head, spec);
  if(map.name==null){ out.innerHTML = `<div class="alert bad">${icon("alert")}<span>${t("impNoName")}</span></div>`; return; }
  const body = rows.slice(hi+1).filter(r=>String(r[map.name]||"").trim()).slice(0, IMP_MAX);
  const recs = body.map(r=>importRecord(IMPS.kind, r, map)).filter(Boolean);
  // skip what's already there (same name, or same barcode for items) and duplicates inside the file
  const have = new Set((S[spec.col]||[]).filter(x=>IMPS.kind==="staff" ? x.active!==false : !x.archived).map(x=>normH(x.name)));
  const codes = new Set(S.items.map(i=>i.barcode).filter(Boolean)), fresh = [];
  recs.forEach(r=>{ const k = normH(r.name); if(have.has(k) || (r.barcode && codes.has(r.barcode))) return; have.add(k); if(r.barcode) codes.add(r.barcode); fresh.push(r); });
  IMPS.rows = fresh;
  const labels = Object.keys(map).map(k=>head[map[k]]).filter(Boolean).map(esc).join("، ");
  out.innerHTML = `<div class="alert ${fresh.length?"good":"warn"}">${icon(fresh.length?"check":"alert")}<span>${t("impPrev",{n:`<b class="num">${fresh.length}</b>`, d:`<span class="num">${recs.length-fresh.length}</span>`})}</span></div>
    <span class="hint">${t("impCols",{x:labels})}${rows.length-hi-1>IMP_MAX?" · "+t("impMax",{n:IMP_MAX}):""}</span>
    ${fresh.length?`<div class="list">${fresh.slice(0,6).map(r=>`<div class="row static"><div class="m"><b>${esc(r.name)}</b><span class="sub">${esc(impSummary(IMPS.kind, r))}</span></div></div>`).join("")}</div>`:""}`;
  const sv = document.getElementById("sheetSave"); sv.disabled = !fresh.length; sv.textContent = fresh.length ? t("impGo",{n:fresh.length}) : t("impNone");
}
function importRecord(kind, r, m){
  const g = k => m[k]!=null ? String(r[m[k]]??"").trim() : "", n = k => num(toEn(g(k)).replace(/[^\d.\-]/g,""));
  const name = g("name").slice(0, kind==="items"?120:100); if(!name) return null;
  const now = Date.now();
  if(kind==="items"){ const tx = g("tax")==="" ? taxRate() : Math.max(0, Math.min(50, n("tax") <= 1 && g("tax").includes(".") ? n("tax")*100 : n("tax")));
    return {name, price:n("price"), cost:n("cost"), barcode:normBc(toEn(g("barcode"))), sku:g("sku").slice(0,40), unit:g("unit").slice(0,20), openQty:n("openQty"), minQty:n("minQty"), tax:tx, service:false, openDate:today(), createdAt:now}; }
  if(kind==="staff"){ const rt = normH(g("rateType")), rate = n("rate");
    const rateType = /يوم|day|daily/.test(rt) ? "day" : /اسبوع|week/.test(rt) ? "week" : /شهر|month/.test(rt) ? "month" : (rate && rate<60 ? "day" : "month");
    return {name, phone:g("phone").slice(0,30), role:g("role").slice(0,60), rate, rateType, otRate:0, ssNo:g("ssNo").slice(0,30), ss:!!g("ssNo"), active:true, startDate:today(), unitId:(activeUnits()[0]||{}).id||"", createdAt:now}; }
  return {name, kind:kind==="suppliers"?"supplier":"customer", phone:g("phone").slice(0,30), taxNo:g("taxNo").slice(0,30), address:g("address").slice(0,120), openBal:n("openBal"), limit:0, createdAt:now};
}
const impSummary = (kind, r) => kind==="items" ? [r.price?t("itemPrice")+" "+fmt(r.price):"", r.barcode, r.openQty?t("onHand")+" "+fmt(r.openQty):""].filter(Boolean).join(" · ")
  : kind==="staff" ? [r.role, r.rate?fmt(r.rate)+" "+t(r.rateType==="day"?"daily":r.rateType==="week"?"weekly":"monthly"):""].filter(Boolean).join(" · ")
  : [r.phone, r.address].filter(Boolean).join(" · ");
async function importRun(){
  if(!IMPS || !IMPS.rows || !IMPS.rows.length) return false;
  const col = IMP[IMPS.kind].col, rows = IMPS.rows.map(d=>({company_id:CID, col, id:newId(), data:d}));
  if(col==="staff" && !rows[0].data.unitId){ toast(tv("noUnitsSub")); return false; }
  const sv = document.getElementById("sheetSave");
  for(let i=0; i<rows.length; i+=200){
    if(sv) sv.textContent = `${Math.min(i+200, rows.length)} / ${rows.length}`;
    const { error } = await sb.from("records").upsert(rows.slice(i, i+200), {onConflict:"company_id,col,id"});
    if(error){ toast(errMsg(error)); await loadAll(); render(); return false; }
    rows.slice(i, i+200).forEach(r=>applyLocal(col, r.id, r.data));
  }
  toast(t("impDone",{n:rows.length})); IMPS = null; render(); return true;
}
function impTemplate(){
  const spec = IMP[(IMPS&&IMPS.kind)||"items"], q = v => /[",;\n]/.test(v) ? `"${String(v).replace(/"/g,'""')}"` : v;
  const csv = "﻿" + spec.tpl.map(r=>r.map(q).join(",")).join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"})); a.download = `daftar-${(IMPS&&IMPS.kind)||"items"}.csv`; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href), 4000);
}

/* =====================================================================
   4. INSTALLMENTS
   ===================================================================== */
function instFields(x){
  const n = x?.inst?.n || 6, first = x?.inst?.first || addMonthsKeep(today(), 1);
  return [{name:"instN",label:t("instN"),type:"chips",options:[2,3,4,6,10,12,18,24,36].map(k=>[String(k),String(k)]),value:String(n)},
    {name:"instFirst",label:t("instFirst"),type:"date",value:first}];
}
function instVis(){
  const on = (document.querySelector('#sheetBody [name="due"]:checked')||{}).value==="inst";
  ["instN","instFirst"].forEach(n=>{ const el = document.querySelector(`#sheetBody [name="${n}"]`); const f = el && el.closest(".field"); if(f) f.hidden = !on; });
  const pl = document.querySelector('label[for="f_paidNow"]'); if(pl){ pl.dataset.base = pl.dataset.base || pl.textContent; pl.textContent = on ? t("instDown") : pl.dataset.base; }
}
function instApply(data, v, x){
  if(v.due!=="inst" || data.type!=="sale"){ delete data.inst; return; }
  const n = Math.max(2, Math.min(60, parseInt(v.instN)||6)), first = validDate(v.instFirst) ? v.instFirst : addMonthsKeep(data.date, 1);
  const down = x?.inst ? Math.min(num(x.inst.down), data.total) : Math.min(Math.max(0, num(v.paidNow)), data.total);
  data.inst = {n, first, down:r2(down)};
  data.dueDate = addMonthsKeep(first, n-1);
}
/* the schedule, with what's been paid spread over it oldest first */
function instRows(x){
  if(!x || !x.inst) return [];
  const total = invCalc(x).total, down = Math.min(num(x.inst.down), total), base = r2(total-down), n = Math.max(1, x.inst.n|0);
  const each = Math.floor(base/n*100)/100;
  let pool = Math.max(0, r2(invPaid(x) - down)); const t0 = today();
  return Array.from({length:n}, (_, i)=>{
    const amount = i===n-1 ? r2(base - each*(n-1)) : each, date = addMonthsKeep(x.inst.first, i);
    const paid = r2(Math.min(pool, amount)); pool = r2(pool - paid); const left = r2(amount - paid);
    return {k:i+1, date, amount, paid, left, state: left<=0.005 ? "paid" : date<t0 ? "late" : daysTo(date)<=7 ? "due" : "up"};
  });
}
const instLate = x => instRows(x).some(r=>r.state==="late");
const _invState0 = invState;
invState = function(inv){ const st = _invState0(inv); if(inv.inst && inv.type==="sale" && st!=="paid" && !isDraft(inv.type)) return instLate(inv) ? "overdue" : invPaid(inv)>0.005 ? "partial" : "unpaid"; return st; };
function instBlock(x){
  const rows = instRows(x), next = rows.find(r=>r.left>0.005), late = rows.filter(r=>r.state==="late").length;
  const pill = r => `<span class="pill ${r.state==="paid"?"good":r.state==="late"?"bad":r.state==="due"?"warn":""}">${t({paid:"stPaid",late:"stLate",due:"stUnpaid",up:"stUp"}[r.state])}</span>`;
  return `<div class="panel inst"><div class="inst-h"><b>${t("instT")} · <span class="num">${x.inst.n}</span></b>${late?`<span class="pill bad">${t("instLateN",{n:late})}</span>`:""}</div>
    ${num(x.inst.down)?`<div class="kv"><div><span>${t("instDown")}</span><b>${money(num(x.inst.down))}</b></div></div>`:""}
    <span class="sub">${next ? t("instNext",{x:money(next.left), d:fdate(next.date)}) : t("instAllPaid")}</span>
    <div class="list">${rows.map(r=>`<div class="row static"><div class="m"><b>${t("instK",{k:r.k})}</b><span class="sub">${fdate(r.date)}${r.paid>0.005&&r.left>0.005?` · ${t("paidL")} ${fmt(r.paid)}`:""}</span></div><div class="col end"><b>${money(r.amount)}</b>${pill(r)}</div></div>`).join("")}</div>
    ${next?`<div class="grid2"><button type="button" class="btn primary" data-act="instPay" data-id="${esc(x.id)}">${icon("wallet")}${t("instPay")}</button><button type="button" class="btn" data-act="instWa" data-id="${esc(x.id)}">${icon("send")}${t("instRemind")}</button></div>`:""}</div>`;
}
function instWaText(x){
  const rows = instRows(x), r = rows.find(z=>z.left>0.005); if(!r) return "";
  const p = partyById(x.partyId)||{};
  return t("instWa",{p:p.name||"", k:r.k, n:x.no||"", x:moneyTxt(r.left), d:dmy(r.date), r:moneyTxt(r2(invCalc(x).total-invPaid(x))), co:COMPANY.name||""});
}
const _bookAlerts0 = bookAlerts;
bookAlerts = function(){
  const out = _bookAlerts0();
  const due = []; S.invoices.filter(x=>!x.void && x.inst && x.type==="sale").forEach(x=>instRows(x).forEach(r=>{ if(r.left>0.005 && daysTo(r.date)>=0 && daysTo(r.date)<=7) due.push(r); }));
  if(due.length) out.push(["warn","calendar", t("aInstDue",{n:`<span class="num">${due.length}</span>`, x:money(sum(due,r=>r.left))})]);
  const ex = expiringSoon(30); if(ex.length) out.push([ex.some(b=>b.days<0)?"bad":"warn","alert", t("aExp",{n:`<span class="num">${ex.length}</span>`}) + ": " + ex.slice(0,3).map(b=>esc(b.item.name)).join("، ")]);
  return out;
};

/* =====================================================================
   5. EXPIRY DATES
   Stock comes in batches (opening quantity, purchase lines) that may carry an
   expiry date. We assume the shop sells the earliest expiry first, so what's
   left on the shelf is the latest batches.
   ===================================================================== */
function batchesOf(it){
  const b = [];
  if(num(it.openQty)>0 && it.openExp) b.push({exp:it.openExp, qty:num(it.openQty)});
  liveInv().filter(x=>x.type==="purchase").forEach(x=>(x.lines||[]).forEach(l=>{ if(l.exp && num(l.qty)>0){ const i = itemOf(l); if(i && i.id===it.id) b.push({exp:l.exp, qty:num(l.qty)}); } }));
  if(!b.length) return [];
  let left = Math.max(0, qtyOf(it.id));
  return b.sort((a,c)=>c.exp.localeCompare(a.exp)).map(x=>{ const q = Math.min(x.qty, left); left -= q; return {...x, left:r2(q)}; }).filter(x=>x.left>0);
}
function expiringSoon(days){
  const out = [];
  S.items.filter(stocked).forEach(it=>batchesOf(it).forEach(b=>{ const d = daysTo(b.exp); if(d<=days) out.push({item:it, exp:b.exp, qty:b.left, days:d}); }));
  return out.sort((a,b)=>a.exp.localeCompare(b.exp));
}
function expiryPanel(){
  const list = expiringSoon(60); if(!list.length) return "";
  return `<div class="panel exp-panel"><b>${icon("alert")} ${t("expT")}</b><div class="list">${list.slice(0,30).map(b=>`<button class="row" data-act="viewItem" data-id="${esc(b.item.id)}"><div class="m"><b>${esc(b.item.name)}</b><span class="sub">${fdate(b.exp)}</span></div>
    <div class="col end"><b class="num">${fmt(b.qty)} ${esc(b.item.unit||"")}</b><span class="pill ${b.days<0?"bad":b.days<=14?"warn":""}">${b.days<0?t("expGone"):t("expIn",{n:b.days})}</span></div></button>`).join("")}</div></div>`;
}
const _viewStock0 = viewStock;
viewStock = function(){
  const h = _viewStock0(), tools = `<div class="two"><button class="btn" data-act="labels">${icon("scan")}${t("labels")}</button><button class="btn" data-act="move">${icon("upload")}${t("mv")}</button></div>`;
  const i = h.indexOf('<div class="panel">');
  return i>=0 ? h.slice(0,i) + tools + expiryPanel() + h.slice(i) : h + tools;
};
const _itemSheet0 = itemSheet;
itemSheet = function(id){
  _itemSheet0(id); const it = S.items.find(i=>i.id===id); if(!it) return;
  const bs = batchesOf(it), body = document.getElementById("sheetBody");
  const extra = `${it.barcode?`<div class="bc-show">${code128Svg(it.barcode, 46)}<span class="ltr">${esc(it.barcode)}</span></div>`:""}
    ${bs.length?`<div class="kv">${bs.map(b=>`<div><span>${t("lnExp").replace(/\s*\(.*\)/,"")} ${esc(dmy(b.exp))}</span><b class="num ${daysTo(b.exp)<0?"negv":""}">${fmt(b.left)}</b></div>`).join("")}</div>`:""}
    <button type="button" class="btn sm" data-act="labels" data-id="${esc(id)}">${icon("scan")}${t("labels")}</button>`;
  const kv = body && body.querySelector(".total"); if(kv) kv.insertAdjacentHTML("afterend", extra);
};

/* =====================================================================
   6. RECURRING (monthly)
   A template remembers an expense, income or invoice. Every month on its day
   a copy is recorded. The copy's id is built from the template and the month,
   so two phones running this at the same time can't record it twice.
   ===================================================================== */
const recOf = srcId => S.recurring.find(r=>r.srcId===srcId && r.active!==false);
function recurBtn(kind, id){
  if(!canWrite("recurring")) return "";
  const r = recOf(id);
  return r ? `<button type="button" class="btn ghost" data-act="recStop" data-id="${esc(r.id)}">${icon("repeat")}${t("recOn")} · ${t("recStop")}</button>`
    : `<button type="button" class="btn ghost" data-act="recMake" data-id="${esc(id)}" data-k="${kind}">${icon("repeat")}${t("recMake")}</button>`;
}
function recSrc(kind, id){ return kind==="inv" ? invById(id) : kind==="exp" ? S.expenses.find(x=>x.id===id) : S.income.find(x=>x.id===id); }
function recMake(kind, id){
  const x = recSrc(kind, id); if(!x) return;
  const day = Math.min(28, Math.max(1, parseD(x.date||today()).getDate()));
  openSheet({title:t("recMake"), saveLabel:t("save"),
    fields:[{name:"day",label:t("recDay"),type:"number",value:day,min:1,maxv:28}],
    submit: async v=>{
      const d = Math.min(28, Math.max(1, parseInt(v.day)||day));
      const snap = strip(x); ["no","files","createdAt","demo","void","srcId","inst","einv","share","hist","recId"].forEach(k=>delete snap[k]);
      const ok = await save("recurring", newId(), {kind, srcId:id, day:d, start:addMonths(monthStartOf(x.date||today()),1).slice(0,7), data:snap, active:true, createdAt:Date.now()}, true);
      if(!ok){ toast(t("recNeedDb")); return false; }
      toast(t("recSaved",{d})); render(); return true; }});
}
let recBusy = false;
async function recurRun(){
  if(recBusy || !CID || !S.recurring.length || !canWrite("recurring")) return; recBusy = true;
  let made = 0;
  try{
    const t0 = today(), cur = t0.slice(0,7);
    for(const r of S.recurring.filter(r=>r.active!==false && r.data)){
      const col = r.kind==="inv" ? "invoices" : r.kind==="exp" ? "expenses" : "income";
      if(!canWrite(col)) continue;
      // catch up at most three months back
      let ym = r.start > addMonths(cur+"-01",-2).slice(0,7) ? r.start : addMonths(cur+"-01",-2).slice(0,7);
      for(; ym<=cur; ym = addMonths(ym+"-01",1).slice(0,7)){
        const date = `${ym}-${String(r.day).padStart(2,"0")}`; if(date>t0) break;
        const id = `rc-${r.id}-${ym}`; if(S[col].some(x=>x.id===id)) continue;
        let data = {...r.data, date, createdAt:Date.now(), recId:r.id}; delete data.einv; delete data.share; delete data.hist;   // each copy is a new invoice: never the old one's official status or link
        if(col==="invoices"){ const span = r.data.dueDate && r.data.date ? Math.max(0, daysTo(r.data.dueDate)-daysTo(r.data.date)) : 0;
          data = {...data, no:nextNo("invoices", INV_PFX[r.data.type]||"S"), dueDate:addDays(date, span)}; data.total = invCalc(data).total; }
        if(col!=="invoices" && !unitById(data.unitId)) continue;
        if(await save(col, id, data, true)) made++;
      }
    }
  } finally { recBusy = false; }
  if(made){ toast(t("recRan",{n:made})); render(); }
}
function recurSheet(){
  const list = S.recurring.filter(r=>r.active!==false);
  const lab = r => r.kind==="inv" ? `${t("recKInv")} · ${esc((partyById(r.data.partyId)||{}).name||"")}` : `${t(r.kind==="exp"?"recKExp":"recKInc")} · ${esc(catLabel(r.data.category||""))}${r.data.item?" · "+esc(r.data.item):""}`;
  const amt = r => r.kind==="inv" ? invCalc(r.data).total : num(r.data.amount);
  const next = r => { const t0 = today(), d = t0.slice(0,8)+String(r.day).padStart(2,"0"); return d>=t0 ? d : addMonthsKeep(d, 1); };
  openSheet({title:t("recT"), noSave:true, html: list.length ? `<div class="list">${list.map(r=>`<div class="row static"><span class="tx-ic">${icon("repeat")}</span><div class="m"><b>${lab(r)}</b><span class="sub">${t("recNext",{d:fdate(next(r))})}</span></div>
      <div class="col end"><b>${money(amt(r))}</b>${canWrite("recurring")?`<button type="button" class="linkbtn" data-act="recStop" data-id="${esc(r.id)}">${t("recStop")}</button>`:""}</div></div>`).join("")}</div>` : `<span class="hint">${t("recNone")}</span>`});
}
/* run after every full load (login, coming back to the app) */
const _loadAll0 = loadAll;
loadAll = async function(){ const ok = await _loadAll0(); if(ok) setTimeout(recurRun, 700); return ok; };
/* "repeat monthly" also on expense and income forms */
const _moneyForm0 = moneyForm;
moneyForm = function(kind, x, preset){ _moneyForm0(kind, x, preset); if(x){ const b = recurBtn(kind==="exp"?"exp":"inc", x.id); if(b) document.getElementById("sheetBody").insertAdjacentHTML("beforeend", `<div class="grid2">${b}</div>`); } };

/* ----- actions ----- */
Object.assign(A, {
  bcCam: id => bcCamera(code=>{ if(id==="pos" && POS){ const it = itemByCode(code); if(it && num(it.price)>0){ A.posAdd(it.id); beep(); toast(t("bcFound",{x:it.name})); } else bcUnknown(code); } else bcHandle(code); }),
  bcCamClose: () => bcCamClose(),
  bcGen: () => { const el = document.getElementById("f_barcode"); if(el){ el.value = genCode(); } },
  bcNew: id => { document.getElementById("toast").hidden = true; closeSheet(); itemForm(null); setTimeout(()=>{ const el = document.getElementById("f_barcode"); if(el) el.value = id; const n = document.getElementById("f_name"); if(n) n.focus(); }, 60); },
  scan: () => bcCamera(bcHandle),
  labels: id => { closeSheet(); labelsSheet(id||null); },
  imp: id => { closeSheet(); importSheet(id); },
  impKind: id => { if(IMPS){ IMPS.kind = id; IMPS.rows = null; } const o = document.getElementById("impOut"); if(o) o.innerHTML = ""; const f = document.getElementById("impFile"); if(f) f.value = ""; document.getElementById("sheetSave").disabled = true; },
  impTpl: () => impTemplate(),
  instPay: id => { const x = invById(id); if(!x) return; const r = instRows(x).find(z=>z.left>0.005); closeSheet(); voucherForm(null, {type:"receipt", partyId:x.partyId, invoiceId:x.id, amount:String(r ? r.left : r2(invCalc(x).total-invPaid(x)))}); },
  instWa: id => { const x = invById(id); if(x) openWaText((partyById(x.partyId)||{}).phone, instWaText(x)); },
  recMake: (id, el) => { closeSheet(); recMake(el.dataset.k, id); },
  recStop: async id => { const r = S.recurring.find(x=>x.id===id); if(!r) return; if(await save("recurring", id, {...strip(r), active:false}, true)){ toast(t("recStopped")); closeSheet(); render(); } },
  recurring: () => { closeSheet(); recurSheet(); },
});
document.addEventListener("change", e=>{
  if(e.target.id==="impFile" && e.target.files && e.target.files[0]) importRead(e.target.files[0]);
  if(e.target.name==="due") instVis();
  if(e.target.name==="ikind") A.impKind(e.target.value);
});
/* =====================================================================
   Moving in from another program.
   Drop every Excel/CSV file the old program exported (items, customers,
   suppliers, staff, sales, purchases, expenses). Each file's kind is guessed
   from its headings and name, shown as a plan the owner can correct, then
   everything is brought in at once.

   Two ways to bring old invoices:
   - archive (default): kept for reference and search; they don't touch
     balances, stock or the books, because the opening balances and current
     quantities from the other files already include them.
   - count: they become real invoices (unpaid part = what the customer owes).
     Their lines never move stock; the current quantities came from the items file.
   ===================================================================== */
Object.assign(L, {
  mv:["انقل من برنامج ثاني","Move from another program"], mvSub:["جيب كل بياناتك من البرنامج القديم بدقائق: الأصناف والكميات، الزباين والموردين وأرصدتهم، الموظفين، الفواتير، والمصاريف.","Bring everything from your old program in minutes: items and quantities, customers and suppliers with balances, staff, invoices and expenses."],
  mvFrom:["من وين جاي؟","Where are you coming from?"], mvOther:["برنامج ثاني","Another program"], mvDesk:["برنامج على الكمبيوتر","Desktop program"], mvXls:["Excel أو دفتر ورق","Excel or a paper book"],
  mvGuide:["صدّر من برنامجك القديم كل قائمة لحالها كـ Excel: الأصناف، العملاء، الموردين، الموظفين، فواتير المبيعات، فواتير المشتريات، والمصاريف. بمعظم البرامج بتلاقي فوق كل قائمة زر «تصدير» أو Export. بعدها اختارهم كلهم هون مرة وحدة.",
    "Export each list from your old program to Excel: items, customers, suppliers, staff, sales invoices, purchase invoices and expenses. Most programs have an \"Export\" button above each list. Then pick them all here at once."],
  mvGuideXls:["إذا حساباتك على Excel أو بدفتر ورق: نزّل النماذج الجاهزة، عبّيها، وارجع اختارها هون.","If your books are in Excel or on paper: download the ready templates, fill them in, and pick them here."],
  mvTpls:["النماذج الجاهزة","Ready templates"], mvPick:["اختار الملفات (بتقدر تختار أكثر من ملف)","Choose the files (you can pick several)"],
  mvPlan:["هيك فهمنا ملفاتك. إذا في نوع غلط غيّره:","Here's how we read your files. Fix any wrong type:"], mvRows:["{n} سطر","{n} rows"], mvNew:["{n} جديد","{n} new"],
  mvSkip:["تجاهل هالملف","Skip this file"], mvUnknown:["ما عرفنا شو هاد الملف","We couldn't tell what this file is"],
  kItems:["أصناف وكميات","Items & stock"], kCust:["زباين وأرصدتهم","Customers & balances"], kSupp:["موردين وأرصدتهم","Suppliers & balances"], kStaff:["موظفين","Staff"],
  kSales:["فواتير مبيعات","Sales invoices"], kPurch:["فواتير مشتريات","Purchase invoices"], kExp:["مصاريف","Expenses"],
  mvMode:["الفواتير القديمة","Old invoices"], mvArch:["للأرشيف بس (أنصح فيها)","For reference only (recommended)"], mvCount:["احسبها بالأرصدة","Count them in balances"],
  mvArchHint:["بتضل موجودة وبتقدر تدوّر عليها، بس ما بتغيّر الأرصدة ولا المخزون، لأنه أرصدة الزباين والكميات بملفاتهم بتشملها.","They stay searchable but don't change balances or stock, because the customers' balances and item quantities already include them."],
  mvCountHint:["الباقي من كل فاتورة بيصير على الزبون أو للمورد. استخدمها إذا ما رح تنقل أرصدة الزباين والموردين.","What's left on each invoice becomes owed. Use this only if you're not moving customer and supplier balances."],
  mvNoPaid:["ملف «{x}» ما فيه عمود للمدفوع، فرح نعتبر فواتيره مش مدفوعة.","\"{x}\" has no paid column, so its invoices will count as unpaid."],
  mvGo:["انقل كل شي","Move everything"], mvWorking:["عم ننقل… {x}","Moving… {x}"], mvDone:["خلص النقل","Move complete"],
  mvSummary:["انضاف: {x}","Added: {x}"], mvAgain:["بتقدر تعيد اختيار نفس الملفات، والمكرر بنتجاهله.","You can pick the same files again; duplicates are skipped."],
  mvVideo:["شوف كيف بالفيديو","Watch how"], stArch:["أرشيف","Archive"], movedNote:["منقول من البرنامج القديم","Moved from the old program"], mvUnitName:["الشركة","Company"],
  mvAsk:["جاي من برنامج ثاني؟","Coming from another program?"], mvAskS:["انقل أصنافك وزباينك وموظفينك وفواتيرك بدقائق، بدون ما تدخّلهم من جديد.","Bring your items, customers, staff and invoices in minutes, no retyping."], mvStart:["انقل بياناتي","Move my data"],
  mvNeedFiles:["اختار ملف واحد على الأقل","Choose at least one file"], mvSuppSign:["رصيد المورد الموجب يعني إله علينا.","A positive supplier balance means we owe them."],
});

/* the extra kinds next to items / customers / suppliers / staff */
IMP.sales = {col:"invoices", inv:"sale", f:{
  no:["رقم الفاتوره","رقم الفاتورة","رقم","الرقم","invoice no","invoice number","invoice #","number","no","#","ref","reference"],
  date:["التاريخ","تاريخ الفاتوره","تاريخ الفاتورة","تاريخ الاصدار","date","invoice date","issue date"],
  party:["العميل","الزبون","اسم العميل","اسم الزبون","customer","client","customer name","client name","contact","bill to"],
  item:["الصنف","المنتج","البند","اسم الصنف","item","product","item name","product name","line item"],
  desc:["الوصف","البيان","description","details","memo"],
  qty:["الكميه","الكمية","qty","quantity"], price:["السعر","سعر الوحده","سعر الوحدة","unit price","price","rate"],
  tax:["نسبه الضريبه","نسبة الضريبة","الضريبه %","tax rate","vat rate","tax %"],
  total:["الاجمالي","الإجمالي","المجموع","الاجمالي شامل الضريبه","الإجمالي شامل الضريبة","total","grand total","total amount","amount","invoice total"],
  paid:["المدفوع","المبلغ المدفوع","المحصل","paid","amount paid","paid amount"],
  due:["تاريخ الاستحقاق","الاستحقاق","due date","due"]},
  tpl:[["رقم الفاتورة","التاريخ","العميل","الصنف","الكمية","السعر","الإجمالي","المدفوع"],["1001","2026-09-14","محل أبو سامر","سكر 1 كيلو","10","1.2","12","12"],["1002","2026-09-20","شركة النور","أرز 5 كيلو","4","6.5","26","0"]]};
IMP.purchases = {...IMP.sales, inv:"purchase", f:{...IMP.sales.f, party:["المورد","اسم المورد","المورّد","supplier","vendor","supplier name","vendor name","contact"]},
  tpl:[["رقم الفاتورة","التاريخ","المورد","الصنف","الكمية","السعر","الإجمالي","المدفوع"],["A-55","2026-09-02","مستودعات النور","سكر 1 كيلو","100","0.95","95","95"]]};
IMP.expenses = {col:"expenses", f:{
  date:["التاريخ","date"], amount:["المبلغ","القيمه","القيمة","المصروف","amount","value","total"],
  cat:["البند","الحساب","التصنيف","النوع","نوع المصروف","category","account","type","expense type"],
  desc:["الوصف","البيان","ملاحظات","description","memo","notes","details"], supplier:["المورد","الجهه","الجهة","المحل","supplier","vendor","payee"]},
  tpl:[["التاريخ","البند","الوصف","المبلغ"],["2026-09-01","إيجار","إيجار المحل لشهر 9","350"],["2026-09-05","كهرباء","فاتورة الكهرباء","62.5"]]};
IMP.suppliers.f = {...IMP.customers.f, name:["الاسم","اسم المورد","المورد","المورّد","الشركه","الشركة","name","supplier","vendor","supplier name","vendor name","company"]};
const MV_KINDS = [["items","kItems"],["customers","kCust"],["suppliers","kSupp"],["staff","kStaff"],["sales","kSales"],["purchases","kPurch"],["expenses","kExp"]];
const MV_NAME_HINT = {items:/item|product|stock|inventor|sku|صنف|اصناف|أصناف|منتج|مخزون|بضاع|مواد/i, customers:/customer|client|عميل|عملاء|زبون|زبائن|زباين/i, suppliers:/supplier|vendor|مورد|موردين|مورّد/i,
  staff:/employee|staff|payroll|موظف|موظفين|عمال|رواتب|الموارد/i, sales:/sale|invoice|مبيع|فواتير|فاتوره|فاتورة/i, purchases:/purchase|bill|مشتري|شراء/i, expenses:/expense|مصروف|مصاريف|نفقات|المصروفات/i};
/* what makes each kind recognisable (weights for the headings we found) */
const MV_W = {items:{name:2,price:2,cost:2,barcode:3,openQty:2,unit:1,sku:1}, customers:{name:2,phone:2,taxNo:1,address:1,openBal:2}, suppliers:{name:2,phone:2,taxNo:1,address:1,openBal:2},
  staff:{name:2,rate:3,role:2,rateType:3,ssNo:3}, sales:{no:3,date:2,party:3,total:2,paid:2,item:1,qty:1,price:1}, purchases:{no:3,date:2,party:3,total:2,paid:2,item:1,qty:1,price:1}, expenses:{date:2,amount:3,cat:3,desc:1,supplier:1}};
function mvGuess(head, fname){
  const H = head.map(normH), sc = {};
  Object.keys(MV_W).forEach(k=>{ const m = mapCols(head, IMP[k]); let s = 0; Object.keys(m).forEach(f=>s += MV_W[k][f]||0);
    if(["items","customers","suppliers","staff"].includes(k) && m.name==null) s = 0;
    if((k==="sales"||k==="purchases") && (m.party==null || (m.total==null && m.price==null))) s = 0;
    if(k==="expenses" && (m.amount==null || m.date==null)) s = 0;
    if(MV_NAME_HINT[k].test(fname)) s += 4;
    sc[k] = s; });
  // the party heading tells sales from purchases
  const supH = H.some(h=>/مورد|supplier|vendor/.test(h)), cusH = H.some(h=>/عميل|زبون|customer|client/.test(h));
  if(sc.sales && supH && !cusH) sc.purchases += 3; if(sc.purchases && cusH && !supH) sc.sales += 3;
  if(sc.customers && sc.suppliers && !MV_NAME_HINT.suppliers.test(fname)) sc.suppliers -= 1;
  const best = Object.entries(sc).sort((a,b)=>b[1]-a[1])[0];
  return best && best[1]>=4 ? best[0] : "";
}
/* dates: 2026-09-14, 14/09/2026, 14-9-26, Excel serials (45730) */
function mvDate(v){
  const s = toEn(String(v||"")).trim(); if(!s) return "";
  if(/^\d{5}(\.\d+)?$/.test(s)){ const d = new Date(Date.UTC(1899,11,30) + Math.floor(Number(s))*864e5); return d.toISOString().slice(0,10); }
  let m = /^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/.exec(s); if(m) return `${m[1]}-${m[2].padStart(2,"0")}-${m[3].padStart(2,"0")}`;
  m = /^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})/.exec(s);
  if(m){ let d = +m[1], mo = +m[2], y = +m[3]; if(y<100) y += 2000; if(mo>12 && d<=12){ const x = d; d = mo; mo = x; }   // a US-style date
    if(mo>=1 && mo<=12 && d>=1 && d<=31) return `${y}-${String(mo).padStart(2,"0")}-${String(d).padStart(2,"0")}`; }
  const p = Date.parse(s); return isFinite(p) ? new Date(p).toISOString().slice(0,10) : "";
}
const mvNum = v => num(toEn(String(v??"")).replace(/[٬,\s]/g,"").replace(/٫/g,".").replace(/[^\d.\-]/g,""));

/* ---------------- reading the files into a plan ---------------- */
let MV = null;
async function mvReadFile(file){
  const buf = await file.arrayBuffer(), u = new Uint8Array(buf);
  return (u[0]===0x50 && u[1]===0x4b) ? await readXlsx(buf) : readCsv(new TextDecoder(/�/.test(new TextDecoder().decode(u.subarray(0,4000))) ? "windows-1256" : "utf-8").decode(u));
}
async function mvAddFiles(files){
  for(const f of files){
    if(f.size > 8*1024*1024){ MV.files.push({name:f.name, err:true}); continue; }
    let rows; try{ rows = await mvReadFile(f); }catch(e){ MV.files.push({name:f.name, err:true}); continue; }
    const hi = rows.findIndex(r=>r.filter(Boolean).length>=2), head = rows[hi] || [];
    MV.files.push({name:f.name, head, body:rows.slice(hi+1).slice(0, IMP_MAX), kind:mvGuess(head, f.name)});
  }
  mvRender();
}
/* what a file would add, without saving anything */
function mvPreview(fl){
  if(!fl.kind || !IMP[fl.kind]) return {n:0, recs:[]};
  const spec = IMP[fl.kind], map = mapCols(fl.head, spec);
  if(fl.kind==="sales" || fl.kind==="purchases") return mvInvoices(fl, map);
  if(fl.kind==="expenses") return mvExpenses(fl, map);
  if(map.name==null) return {n:0, recs:[]};
  const recs = fl.body.filter(r=>String(r[map.name]||"").trim()).map(r=>importRecord(fl.kind, r, map)).filter(Boolean);
  if(fl.kind==="suppliers") recs.forEach(r=>{ r.openBal = -r.openBal; });   // a supplier's balance is what we owe them
  const have = new Set((S[spec.col]||[]).filter(x=>fl.kind==="staff" ? x.active!==false : !x.archived).map(x=>normH(x.name)));
  const codes = new Set(S.items.map(i=>i.barcode).filter(Boolean)), fresh = [];
  recs.forEach(r=>{ const k = normH(r.name); if(have.has(k) || (r.barcode && codes.has(r.barcode))) return; have.add(k); if(r.barcode) codes.add(r.barcode); fresh.push(r); });
  return {n:fresh.length, recs:fresh, map};
}
function mvInvoices(fl, map){
  const groups = new Map(), g = (r,k) => map[k]!=null ? String(r[map[k]]??"").trim() : "";
  fl.body.forEach((r, i)=>{ const party = g(r,"party"); if(!party) return; const no = g(r,"no") || `#${i+1}`; if(!groups.has(no)) groups.set(no, []); groups.get(no).push(r); });
  const type = IMP[fl.kind].inv, seen = new Set(S.invoices.filter(x=>x.extNo).map(x=>x.type+"|"+x.extNo)), recs = [];
  groups.forEach((rows, no)=>{
    if(seen.has(type+"|"+no)) return;
    const first = rows[0], date = mvDate(g(first,"date")) || today();
    let lines = rows.map(r=>({name:(g(r,"item")||g(r,"desc")).slice(0,120), qty:mvNum(g(r,"qty"))||1, price:mvNum(g(r,"price")), tax:Math.min(50, mvNum(g(r,"tax"))), disc:0, nostock:true})).filter(l=>l.name && l.price>0);
    // an invoice spread over several rows either repeats its total/paid on each row, or gives one per line
    const per = k => { if(map[k]==null) return 0; const v = rows.map(r=>mvNum(g(r,k))); return v.every(x=>x===v[0]) ? v[0] : sum(v, x=>x); };
    const fileTotal = per("total"), paid = per("paid"), calc = invCalc({lines, incTax:false}).total;
    // the file's own total wins: if the lines don't add up to it, keep one line carrying the total
    if(!lines.length || (fileTotal && Math.abs(calc-fileTotal) > Math.max(0.05, fileTotal*0.002))){
      const tot = fileTotal || calc; if(!(tot>0)) return;
      lines = [{name:(lines.length ? lines.map(l=>l.name).slice(0,4).join("، ") : t("movedNote")).slice(0,120), qty:1, price:r2(tot), tax:0, disc:0, nostock:true}];
    }
    recs.push({type, no, date, due:mvDate(g(first,"due")) || date, party:g(first,"party").slice(0,100), lines, paid:r2(paid)});
  });
  return {n:recs.length, recs, map, noPaid: map.paid==null};
}
function mvExpenses(fl, map){
  const g = (r,k) => map[k]!=null ? String(r[map[k]]??"").trim() : "";
  const seen = new Set(S.expenses.filter(x=>x.extKey).map(x=>x.extKey)), recs = [];
  fl.body.forEach(r=>{ const amount = mvNum(g(r,"amount")), date = mvDate(g(r,"date")); if(!(amount>0) || !date) return;
    const key = [date, amount, g(r,"cat"), g(r,"desc")].join("|"); if(seen.has(key)) return; seen.add(key);
    recs.push({date, amount, cat:g(r,"cat").slice(0,40), desc:g(r,"desc").slice(0,160), supplier:g(r,"supplier").slice(0,80), key}); });
  return {n:recs.length, recs, map};
}

/* ---------------- the wizard ---------------- */
function moveSheet(){
  if(!canWrite("items")){ toast(t("noPerm")); return; }
  MV = {from:MV?.from||"other", files:[], mode:"hist", busy:false};
  openSheet({title:t("mv"), saveLabel:t("mvGo"), html:`<div id="mvBox"></div>`, submit: ()=>mvRun()});
  mvRender();
}
function mvRender(){
  const box = document.getElementById("mvBox"); if(!box || !MV) return;
  const plans = MV.files.map(fl=>({fl, p: fl.err ? {n:0} : mvPreview(fl)}));
  const hasInv = plans.some(x=>x.fl.kind==="sales"||x.fl.kind==="purchases"), total = sum(plans, x=>x.p.n||0);
  box.innerHTML = `<p class="sub">${t("mvSub")}</p>
    <button type="button" class="btn sm" data-act="mvVideo">${icon("camera")}${t("mvVideo")}</button>
    <div class="field"><span class="flabel">${t("mvFrom")}</span><div class="chips">${[["other",t("mvOther")],["desk",t("mvDesk")],["xls",t("mvXls")]].map(([v,l])=>`<label><input type="radio" name="mvfrom" value="${v}" ${MV.from===v?"checked":""}><span>${l}</span></label>`).join("")}</div>
      <span class="hint">${MV.from==="xls" ? t("mvGuideXls") : t("mvGuide")}</span></div>
    ${MV.from==="xls" ? `<div class="field"><span class="flabel">${t("mvTpls")}</span><div class="chips">${MV_KINDS.map(([k,l])=>`<button type="button" class="btn sm" data-act="mvTpl" data-id="${k}">${icon("file")}${t(l)}</button>`).join("")}</div></div>` : ""}
    <div class="field"><label for="mvFiles">${t("mvPick")}</label><input id="mvFiles" type="file" multiple accept=".xlsx,.csv,.txt,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"></div>
    ${plans.length ? `<span class="flabel">${t("mvPlan")}</span><div class="list mv-plan">${plans.map(({fl,p},i)=>`<div class="row static mv-row"><span class="tx-ic">${icon(fl.err?"alert":"file")}</span>
      <div class="m"><b class="ltr-auto">${esc(fl.name)}</b><span class="sub">${fl.err ? t("impBad") : !fl.kind ? t("mvUnknown") : t("mvRows",{n:fl.body.length})+" · "+t("mvNew",{n:p.n})}</span></div>
      ${fl.err?"":`<select class="mv-kind" data-i="${i}" aria-label="${esc(fl.name)}"><option value="">${t("mvSkip")}</option>${MV_KINDS.map(([k,l])=>`<option value="${k}" ${fl.kind===k?"selected":""}>${t(l)}</option>`).join("")}</select>`}</div>`).join("")}</div>
      ${plans.some(x=>x.fl.kind==="suppliers")?`<span class="hint">${t("mvSuppSign")}</span>`:""}` : ""}
    ${hasInv ? `<div class="field"><span class="flabel">${t("mvMode")}</span><div class="chips">${[["hist",t("mvArch")],["count",t("mvCount")]].map(([v,l])=>`<label><input type="radio" name="mvmode" value="${v}" ${MV.mode===v?"checked":""}><span>${l}</span></label>`).join("")}</div>
      <span class="hint">${MV.mode==="hist" ? t("mvArchHint") : t("mvCountHint")}</span>
      ${MV.mode==="count" ? plans.filter(x=>x.p.noPaid).map(x=>`<div class="alert warn">${icon("alert")}<span>${esc(t("mvNoPaid",{x:x.fl.name}))}</span></div>`).join("") : ""}</div>` : ""}
    <div id="mvOut"></div>`;
  const sv = document.getElementById("sheetSave"); if(sv && !MV.busy){ sv.disabled = !total; sv.textContent = total ? `${t("mvGo")} · ${total}` : t("mvGo"); }
}
async function bulkSave(col, list){
  const rows = list.map(d=>({company_id:CID, col, id:d.__id || newId(), data:(({__id, ...x})=>x)(d)}));
  for(let i=0; i<rows.length; i+=200){
    const { error } = await sb.from("records").upsert(rows.slice(i, i+200), {onConflict:"company_id,col,id"});
    if(error) throw error;
    rows.slice(i, i+200).forEach(r=>applyLocal(col, r.id, r.data));
  }
  return rows.map(r=>r.id);
}
async function mvRun(){
  if(!MV || MV.busy) return false;
  const plans = MV.files.filter(fl=>!fl.err && fl.kind).map(fl=>({fl, p:mvPreview(fl)})).filter(x=>x.p.n);
  if(!plans.length){ toast(t("mvNeedFiles")); return false; }
  MV.busy = true; const sv = document.getElementById("sheetSave"); sv.disabled = true;
  const say = x => { sv.textContent = t("mvWorking",{x}); }, done = {};
  const order = ["items","customers","suppliers","staff","sales","purchases","expenses"];
  plans.sort((a,b)=>order.indexOf(a.fl.kind)-order.indexOf(b.fl.kind));
  try{
    for(const {fl, p} of plans){
      const k = fl.kind, lab = t(MV_KINDS.find(x=>x[0]===k)[1]); say(lab);
      if(k==="staff" && !activeUnits().length) await mvEnsureUnit();
      if(["items","customers","suppliers","staff"].includes(k)){
        const recs = k==="staff" ? p.recs.map(r=>({...r, unitId:r.unitId || (activeUnits()[0]||{}).id || ""})) : p.recs;
        await bulkSave(IMP[k].col, recs); done[lab] = (done[lab]||0) + recs.length; continue; }
      if(k==="expenses"){ const uid = (activeUnits()[0] || await mvEnsureUnit() || {}).id, u = unitById(uid), cats = unitCats(u, "exp").map(c=>c[0]);
        const pick = c => { const n = normH(c); return cats.find(x=>normH(catLabel(x))===n) || cats.find(x=>n && (normH(catLabel(x)).includes(n) || n.includes(normH(catLabel(x))))) || cats[cats.length-1]; };
        await bulkSave("expenses", p.recs.map(r=>({unitId:uid, category:pick(r.cat), amount:r.amount, date:r.date, item:(r.desc || r.cat).slice(0,160), supplier:r.supplier, payBy:"cash", files:[], extKey:r.key, moved:true, createdAt:Date.now()})));
        done[lab] = (done[lab]||0) + p.recs.length; continue; }
      // invoices: make sure every customer / supplier exists first
      const side = k==="sales" ? "customer" : "supplier", newParties = [];
      const byName = new Map(S.parties.filter(x=>!x.archived).map(x=>[normH(x.name), x.id]));
      p.recs.forEach(r=>{ const n = normH(r.party); if(!byName.has(n)){ const id = newId(); byName.set(n, id); newParties.push({__id:id, name:r.party, kind:side, phone:"", openBal:0, limit:0, createdAt:Date.now()}); } });
      if(newParties.length) await bulkSave("parties", newParties);
      const invs = [], vouchers = [], hist = MV.mode!=="count";
      p.recs.forEach(r=>{ const id = newId(), data = {__id:id, type:r.type, no:String(r.no).slice(0,40), extNo:r.no, partyId:byName.get(normH(r.party)), date:r.date, dueDate:r.due<r.date?r.date:r.due, lines:r.lines, storeId:MAIN_STORE, incTax:false, discount:0, notes:t("movedNote"), moved:true, hist, createdAt:Date.now()};
        data.total = invCalc(data).total; invs.push(data);
        const paid = Math.min(r.paid, data.total);
        if(!hist && paid>0.005) vouchers.push({type:r.type==="sale"?"receipt":"payment", partyId:data.partyId, amount:r2(paid), date:r.date, method:"cash", invoiceId:id, note:t("movedNote"), moved:true}); });
      await bulkSave("invoices", invs);
      if(vouchers.length){ const pre = {receipt:"RV", payment:"PV"}, base = {};
        ["receipt","payment"].forEach(tp=>{ const all = S.vouchers.map(v=>String(v.no||"")).filter(n=>n.startsWith(pre[tp]+"-")).map(n=>parseInt(n.slice(3))||0); base[tp] = all.length ? Math.max(...all) : 0; });
        await bulkSave("vouchers", vouchers.map(v=>({...v, no:`${pre[v.type]}-${String(++base[v.type]).padStart(4,"0")}`, createdAt:Date.now()}))); }
      done[lab] = (done[lab]||0) + invs.length;
    }
  }catch(e){ MV.busy = false; toast(errMsg(e)); await loadAll(); render(); mvRender(); return false; }
  MV.busy = false; render();
  const txt = Object.entries(done).map(([k,v])=>`${k} ${v}`).join("، ");
  openSheet({title:t("mvDone"), noSave:true, html:`<div class="alert good">${icon("check")}<span>${esc(t("mvSummary",{x:txt}))}</span></div><span class="hint">${t("mvAgain")}</span>
    <div class="grid2"><button type="button" class="btn primary" data-act="mvGoto" data-id="stock">${t("bkStock")}</button><button type="button" class="btn" data-act="mvGoto" data-id="parties">${t("bkParties")}</button></div>`});
  return false;
}
async function mvEnsureUnit(){
  if(activeUnits().length) return activeUnits()[0];
  const id = newId(); await save("units", id, {name:COMPANY.name || t("mvUnitName"), kind:ST().type, status:"active", startDate:today(), createdAt:Date.now()}, true);
  return unitById(id);
}

/* a one-time card for a fresh company: "coming from another program?" */
function moveHomeCard(){
  if(lsGet("mvHide_"+CID, 0) || !canWrite("items") || S.items.length || S.parties.filter(p=>!p.walkIn).length || S.invoices.length) return "";
  return `<div class="panel grow push-card"><span class="tx-ic">${icon("upload")}</span><div class="col"><b>${t("mvAsk")}</b><span class="sub">${t("mvAskS")}</span></div>
    <div class="row-btns"><button class="btn sm primary" data-act="move">${t("mvStart")}</button><button class="btn sm ghost" data-act="mvHide">${t("pushLater")}</button></div></div>`;
}
Object.assign(A, {
  mvHide: () => { lsSet("mvHide_"+CID, 1); render(); },
  move: () => { closeSheet(); moveSheet(); },
  mvGoto: id => { closeSheet(); S.view = "money"; S.btab = id; scrollTo(0,0); render(); },
  mvTpl: id => { IMPS = {kind:id}; impTemplate(); },
  mvVideo: () => { const a = document.createElement("a"); a.href = "/#move"; a.target = "_blank"; a.rel = "noopener"; a.click(); },
});
document.addEventListener("change", async e=>{
  if(!MV) return;
  if(e.target.id==="mvFiles" && e.target.files && e.target.files.length){ const fs = [...e.target.files]; e.target.value = ""; await mvAddFiles(fs); }
  else if(e.target.classList && e.target.classList.contains("mv-kind")){ const fl = MV.files[+e.target.dataset.i]; if(fl){ fl.kind = e.target.value; mvRender(); } }
  else if(e.target.name==="mvmode"){ MV.mode = e.target.value; mvRender(); }
  else if(e.target.name==="mvfrom"){ MV.from = e.target.value; mvRender(); }
});
/* =====================================================================
   1. Loyalty points: customers earn points on what they buy and spend
      them as a discount at the cashier.
   2. Appointments: clinics, salons, workshops, trainers. A day view,
      clash warnings, WhatsApp reminders, and "done" turns into an invoice.
   3. Selling without internet: if the connection drops, sales, receipts
      and new customers are kept on the device and sent when it's back.
   ===================================================================== */
Object.assign(L, {
  // loyalty
  loy:["نقاط الولاء","Loyalty points"], loySub:["الزبون بيجمع نقاط على مشترياته، وبيستخدمها خصم عند الكاشير.","Customers earn points on purchases and spend them as a discount at the till."],
  loyOn:["شغّل نقاط الولاء","Turn on loyalty points"], loyPer:["نقاط لكل 1 {c}","Points per 1 {c}"], loyVal:["قيمة النقطة ({c})","Value of one point ({c})"], loyMin:["أقل عدد نقاط للاستخدام","Minimum points to redeem"],
  loyEx:["مثال: زبون اشترى بـ 50 بياخد {p} نقطة = خصم {v} على مشترياته الجاية.","Example: a 50 purchase earns {p} points = {v} off next time."],
  loyBal:["نقاطه: {n} (= {v})","Points: {n} (= {v})"], loyUse:["استخدم {n} نقطة · خصم {v}","Use {n} points · {v} off"], loyUsed:["خصم نقاط: {v}","Points discount: {v}"], loyCancel:["بلاش خصم النقاط","Don't use points"],
  loyEarned:["كسب {n} نقطة على هالفاتورة","Earned {n} points on this invoice"], loySaved:["تمام، نقاط الولاء شغّالة","Loyalty points are on"], loyOff:["وقّف نقاط الولاء","Turn off loyalty points"],
  // appointments
  ap:["المواعيد","Appointments"], apNew:["موعد جديد","New appointment"], apWho:["الزبون","Customer"], apWhoName:["اسم الزبون","Customer name"], apPhone:["رقم الزبون","Customer phone"],
  apSvc:["الخدمة","Service"], apSvcPh:["كشفية، قص شعر، صيانة…","Check-up, haircut, service…"], apTime:["الساعة","Time"], apDur:["المدة (دقيقة)","Length (minutes)"], apWith:["مع مين؟","With whom?"], apAny:["أي حدا","Anyone"],
  apPrice:["السعر","Price"], apNote:["ملاحظة","Note"], apSaved:["انحجز الموعد","Appointment booked"], apNone:["ما في مواعيد بهاليوم.","No appointments this day."],
  apDone:["خلص · اعمل فاتورة","Done · make invoice"], apNoShow:["ما إجا","No-show"], apCancel:["إلغاء الموعد","Cancel"], apRemind:["ذكّره واتساب","Remind on WhatsApp"],
  apSt_booked:["محجوز","Booked"], apSt_done:["خلص","Done"], apSt_noshow:["ما إجا","No-show"], apSt_cancel:["ملغي","Cancelled"],
  apClash:["انتبه: في موعد ثاني بنفس الوقت ({x})","Heads up: clashes with another appointment ({x})"], apToday:["مواعيد اليوم: {n}","Today's appointments: {n}"], apNext:["الجاي: {x} الساعة {t}","Next: {x} at {t}"],
  apWa:["مرحبا {p}،\nتذكير بموعدك عند {co} يوم {d} الساعة {t}{s}.\nإذا بدك تغيّر الموعد احكيلنا. شكراً","Hello {p},\nA reminder of your appointment at {co} on {d} at {t}{s}.\nLet us know if you need to change it. Thank you"],
  apNeedName:["اكتب اسم الزبون","Enter the customer's name"], apNeedDb:["المواعيد بدها تحديث بسيط بقاعدة البيانات. احكي مع الدعم.","Appointments need a small database update. Contact support."],
  // offline
  obSaved:["ما في إنترنت. انحفظت على الجهاز، وبتنرفع لحالها لما يرجع النت.","No internet. Saved on this device; it will upload when you're back online."],
  obPending:["{n} بانتظار النت","{n} waiting for internet"], obSent:["رجع النت، وانرفع كل اللي كان محفوظ ({n})","Back online, uploaded {n} saved items"],
});
ICON.star = '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>';
if(!COLS.includes("appointments")){ COLS.push("appointments"); S.appointments = S.appointments || []; }

/* ===================== 1. loyalty ===================== */
const LOY = () => { const l = (COMPANY && COMPANY.settings && COMPANY.settings.loyalty) || {}; return {on:!!l.on, per:num(l.per)||1, value:num(l.value)||0.01, min:Math.max(0, num(l.min))}; };
/* points: earned on every live sale (on the amount before tax), returned on sale returns, spent when redeemed */
function loyPoints(pid){
  const p = partyById(pid); if(!p || p.walkIn || !LOY().on) return 0;
  const per = LOY().per; let pts = 0;
  liveInv().filter(x=>x.partyId===pid).forEach(x=>{ const net = invCalc(x).net;
    if(x.type==="sale") pts += Math.floor(net*per) - num(x.redeem); else if(x.type==="saleReturn") pts -= Math.floor(net*per); });
  return Math.max(0, pts);
}
const loyEarnedOn = x => x.type==="sale" && LOY().on && !(partyById(x.partyId)||{}).walkIn ? Math.floor(invCalc(x).net*LOY().per) : 0;
/* what the cashier's "use points" button is worth on this sale (checked again at payment time) */
function loyRedeemFor(pos){
  if(!pos || !pos.redeem || !LOY().on || !pos.partyId) return {discount:0, redeem:0};
  const l = LOY(), net = invCalc({lines:pos.lines, incTax:ST().incTax}).net, pts = Math.min(pos.redeem, loyPoints(pos.partyId), Math.floor(net/l.value));
  return pts>0 ? {discount:r2(pts*l.value), redeem:pts} : {discount:0, redeem:0};
}
function loySheet(){
  if(ROLE!=="owner"){ toast(t("onlyOwner")); return; }
  const l = LOY(), c = curName();
  openSheet({title:t("loy"), saveLabel:t("save"), html:`<p class="sub">${t("loySub")}</p>`,
    fields:[{name:"on",label:t("loyOn"),type:"chips",options:[["1",t("yes")],["0",t("no")]],value:l.on?"1":"0"},
      {name:"per",label:t("loyPer",{c}),type:"money",value:String(l.per)},{name:"value",label:t("loyVal",{c}),type:"money",value:String(l.value),hint:t("loyEx",{p:Math.floor(50*l.per), v:moneyTxt(Math.floor(50*l.per)*l.value)})},
      {name:"min",label:t("loyMin"),type:"money",value:String(l.min||0)}],
    submit: async v=>{ const loyalty = {on:v.on==="1", per:Math.max(0.01, Math.min(100, num(v.per)||1)), value:Math.max(0.0001, Math.min(100, num(v.value)||0.01)), min:Math.max(0, num(v.min))};
      const ok = await applySettings({settings:{...(COMPANY.settings||{}), loyalty}}); if(ok) toast(t("loySaved")); return ok; }});
}
/* POS: offer the customer's points as a discount */
const _posRender0 = posRender;
posRender = function(){
  _posRender0();
  if(!POS || !LOY().on || !POS.partyId) return;
  const pts = loyPoints(POS.partyId), l = LOY(), box = document.querySelector("#sheetBody .kv"); if(!box) return;
  const total = invCalc({lines:POS.lines, incTax:ST().incTax}).net, maxPts = Math.min(pts, Math.floor(total/l.value)), val = r2(maxPts*l.value);
  let h = `<div class="loy-line">${icon("star")}<span>${t("loyBal",{n:`<b class="num">${fmt(pts)}</b>`, v:money(pts*l.value)})}</span></div>`;
  if(POS.redeem) h += `<div class="loy-line"><span class="pos">${t("loyUsed",{v:money(r2(POS.redeem*l.value))})}</span><button type="button" class="linkbtn" data-act="loyRedeem" data-id="0">${t("loyCancel")}</button></div>`;
  else if(maxPts>0 && pts>=l.min && POS.lines.length) h += `<button type="button" class="btn sm" data-act="loyRedeem" data-id="${maxPts}">${icon("star")}${t("loyUse",{n:fmt(maxPts), v:moneyTxt(val)})}</button>`;
  box.insertAdjacentHTML("beforebegin", h);
  if(POS.redeem){ const c = invCalc({lines:POS.lines, incTax:ST().incTax, discount:r2(POS.redeem*l.value)}), tot = document.querySelector("#sheetBody .total b"); if(tot) tot.innerHTML = money(c.total);
    document.querySelectorAll('#sheetBody [data-act="posPay"][data-id="cash"]').forEach(b=>b.innerHTML = `${icon("wallet")}${t("cash")} · ${fmt(c.total)}`); }
};
/* ===================== 2. appointments ===================== */
const AP_ST = ["booked","done","noshow","cancel"];
const apOn = d => S.appointments.filter(a=>a.date===d && a.status!=="cancel").sort((a,b)=>String(a.time).localeCompare(String(b.time)));
const apName = a => (a.partyId && partyById(a.partyId) ? partyById(a.partyId).name : a.name) || "";
const apPhone = a => (a.partyId && partyById(a.partyId) ? partyById(a.partyId).phone : a.phone) || "";
const apEnd = a => (mins(a.time)||0) + Math.max(5, num(a.dur)||30);
function apClash(a, ignoreId){
  return S.appointments.find(b=>b.id!==ignoreId && b.date===a.date && b.status!=="cancel" && b.status!=="noshow" && (!a.staffId || !b.staffId || a.staffId===b.staffId)
    && (mins(a.time)||0) < apEnd(b) && (mins(b.time)||0) < apEnd(a));
}
function apSheet(date){
  S.apDate = date || S.apDate || today();
  const d = S.apDate, list = S.appointments.filter(a=>a.date===d).sort((a,b)=>String(a.time).localeCompare(String(b.time)));
  const row = a => `<div class="row static ap-row ${a.status!=="booked"?"ap-"+a.status:""}"><span class="ap-t num ltr">${esc(a.time||"")}</span>
    <div class="m"><b>${esc(apName(a))}</b><span class="sub">${esc(a.svc||"")}${a.staffId&&staffById(a.staffId)?" · "+esc(staffById(a.staffId).name):""}${num(a.price)?" · "+money(num(a.price)):""}</span></div>
    <div class="col end"><span class="pill ${a.status==="done"?"good":a.status==="booked"?"":"bad"}">${t("apSt_"+a.status)}</span>
    ${a.status==="booked"?`<div class="ap-acts"><button type="button" class="linkbtn" data-act="apDone" data-id="${esc(a.id)}">${t("apDone")}</button><button type="button" class="linkbtn" data-act="apWa" data-id="${esc(a.id)}">${t("apRemind")}</button><button type="button" class="linkbtn" data-act="apEdit" data-id="${esc(a.id)}">${t("edit")}</button></div>`:""}</div></div>`;
  openSheet({title:t("ap"), noSave:true, html:`<div class="daybar"><button type="button" class="iconbtn" data-act="apDay" data-id="1" aria-label="+1">${icon("chevE")}</button><b>${fdate(d)}</b><button type="button" class="iconbtn" data-act="apDay" data-id="-1" aria-label="-1">${icon("chevS")}</button></div>
    <button type="button" class="btn primary" data-act="apNew">${icon("plus")}${t("apNew")}</button>
    ${list.length ? `<div class="list">${list.map(row).join("")}</div>` : `<span class="hint">${t("apNone")}</span>`}`});
}
function apForm(a){
  const custs = S.parties.filter(p=>!p.archived && !p.walkIn && p.kind!=="supplier").sort((x,y)=>String(x.name).localeCompare(String(y.name)));
  const staff = S.staff.filter(s=>s.active!==false);
  openSheet({title: a ? t("edit") : t("apNew"), saveLabel: a ? t("save") : t("apNew"),
    fields:[...(custs.length?[{name:"partyId",label:t("apWho"),type:"select",options:[["",t("apWhoName")+" ↓"],...custs.map(p=>[p.id,p.name])],value:a?.partyId||""}]:[]),
      {name:"name",label:t("apWhoName"),value:a?.name||"",max:80},{name:"phone",label:t("apPhone"),type:"tel",value:a?.phone||"",max:30},
      {name:"svc",label:t("apSvc"),value:a?.svc||"",max:80,ph:t("apSvcPh")},
      {name:"date",label:t("date"),type:"date",value:a?.date||S.apDate||today()},{name:"time",label:t("apTime"),type:"time",value:a?.time||"10:00"},
      {name:"price",label:t("apPrice"),type:"money",value:a?.price||""}],
    more:[{name:"dur",label:t("apDur"),type:"chips",options:[["15","15"],["30","30"],["45","45"],["60","60"],["90","90"],["120","120"]],value:String(a?.dur||30)},
      ...(staff.length?[{name:"staffId",label:t("apWith"),type:"select",options:[["",t("apAny")],...staff.map(s=>[s.id,s.name])],value:a?.staffId||""}]:[]),
      {name:"note",label:t("apNote"),value:a?.note||"",max:160}],
    del: a ? {label:t("apCancel"), run:()=>save("appointments", a.id, {...strip(a), status:"cancel"})} : null,
    submit: async v=>{
      const pid = partyById(v.partyId) ? v.partyId : "";
      if(!pid && !v.name){ toast(t("apNeedName")); return false; }
      const data = {...(a?strip(a):{createdAt:Date.now(), status:"booked"}), partyId:pid, name:(v.name||"").slice(0,80), phone:(v.phone||"").slice(0,30), svc:(v.svc||"").slice(0,80),
        date:validDate(v.date)?v.date:today(), time:mins(v.time)!=null?v.time:"10:00", dur:Math.max(5, Math.min(600, parseInt(v.dur)||30)), staffId:staffById(v.staffId)?v.staffId:"", price:num(v.price), note:(v.note||"").slice(0,160)};
      const c = apClash(data, a?.id); if(c) toast(t("apClash",{x:`${apName(c)} ${c.time}`}));
      const ok = await save("appointments", a?.id || null, data, true);
      if(!ok){ toast(t("apNeedDb")); return false; }
      if(!c) toast(t("apSaved")); setTimeout(()=>apSheet(data.date), 30); return true; }});
}
function apHomeCard(){
  const list = apOn(today()).filter(a=>a.status==="booked"); if(!list.length) return "";
  const now = new Date().toTimeString().slice(0,5), next = list.find(a=>a.time>=now) || list[0];
  return `<button class="panel grow push-card ap-card" data-act="appts"><span class="tx-ic">${icon("calendar")}</span><div class="col"><b>${t("apToday",{n:list.length})}</b><span class="sub">${esc(t("apNext",{x:apName(next), t:next.time}))}</span></div></button>`;
}

/* ===================== 3. offline outbox ===================== */
const OUTBOX_COLS = ["invoices","vouchers","parties","appointments","expenses","income","attendance","payments"];
const obKey = () => "outbox_"+CID;
const obList = () => lsGet(obKey(), []);
const netDown = e => !navigator.onLine || /fetch|network|load failed|timeout|offline/i.test(String((e && (e.message||e.details)) || e || ""));
function outboxTake(col, id, data, err){
  if(!CID || !OUTBOX_COLS.includes(col) || !netDown(err)) return false;
  const q = obList().filter(x=>!(x.col===col && x.id===id)); q.push({col, id, data}); lsSet(obKey(), q.slice(-500));
  toast(t("obSaved")); obBadge(); return true;
}
let obBusy = false;
async function outboxFlush(){
  if(obBusy || !CID || !navigator.onLine) return; const q = obList(); if(!q.length){ obBadge(); return; }
  obBusy = true; let sent = 0;
  try{
    const { error } = await sb.from("records").upsert(q.map(x=>({company_id:CID, col:x.col, id:x.id, data:x.data})), {onConflict:"company_id,col,id"});
    if(!error){ sent = q.length; const rest = obList().filter(x=>!q.some(y=>y.col===x.col && y.id===x.id && JSON.stringify(y.data)===JSON.stringify(x.data))); lsSet(obKey(), rest); }
  }catch(e){} finally{ obBusy = false; }
  obBadge(); if(sent) toast(t("obSent",{n:sent}));
}
function obBadge(){
  const n = CID ? obList().length : 0; let el = document.getElementById("obBadge");
  if(!n){ if(el) el.remove(); return; }
  if(!el){ el = document.createElement("button"); el.id = "obBadge"; el.type = "button"; el.className = "ob-badge"; el.addEventListener("click", outboxFlush); document.body.appendChild(el); }
  el.textContent = t("obPending",{n});
}
/* a full reload must not hide what is still waiting on this device */
const _loadAllOb = loadAll;
loadAll = async function(){
  if(!navigator.onLine && S.ready) return false;   // keep working with what's on screen
  const ok = await _loadAllOb(); if(ok && CID) obList().forEach(x=>applyLocal(x.col, x.id, x.data)); obBadge(); return ok;
};
window.addEventListener("online", ()=>{ outboxFlush().then(()=>{ if(CID) loadAll().then(render); }); });
setInterval(()=>{ if(CID && navigator.onLine && obList().length) outboxFlush(); }, 30000);

/* ---------- entry points ---------- */
const _accountSheetM = accountSheet;
accountSheet = function(){
  _accountSheetM();
  const menu = document.querySelector("#sheetBody .menu"); if(!menu) return;
  const push = menu.querySelector('[data-act="push"]');
  const extra = `<button type="button" class="mi" data-act="appts">${icon("calendar")}${t("ap")}</button>${ROLE==="owner"?`<button type="button" class="mi" data-act="loySet">${icon("star")}${t("loy")}</button>`:""}`;
  if(push) push.insertAdjacentHTML("afterend", extra); else menu.insertAdjacentHTML("afterbegin", extra);
};
const _viewPartySheetM = viewPartySheet;
viewPartySheet = function(id){
  _viewPartySheetM(id); const p = partyById(id); if(!p || !LOY().on || p.kind==="supplier") return;
  const pts = loyPoints(id), owe = document.querySelector("#sheetBody .owe");
  if(owe) owe.insertAdjacentHTML("afterend", `<div class="loy-line">${icon("star")}<span>${t("loyBal",{n:`<b class="num">${fmt(pts)}</b>`, v:money(pts*LOY().value)})}</span></div>`);
};
const _viewInvSheetM = viewInvSheet;
viewInvSheet = function(id){
  _viewInvSheetM(id); const x = invById(id); if(!x) return; const n = loyEarnedOn(x);
  if(n>0){ const tot = document.querySelector("#sheetBody .total"); if(tot) tot.insertAdjacentHTML("afterend", `<div class="loy-line">${icon("star")}<span>${t("loyEarned",{n:fmt(n)})}${x.redeem?" · "+t("loyUsed",{v:money(num(x.discount))}):""}</span></div>`); }
};
Object.assign(A, {
  loySet: () => { closeSheet(); loySheet(); },
  loyRedeem: id => { if(!POS) return; POS.redeem = Number(id)||0; posRender(); },
  appts: () => { closeSheet(); apSheet(today()); },
  apDay: id => apSheet(addDays(S.apDate||today(), Number(id))),
  apNew: () => { closeSheet(); apForm(null); },
  apEdit: id => { const a = S.appointments.find(x=>x.id===id); if(a){ closeSheet(); apForm(a); } },
  apWa: id => { const a = S.appointments.find(x=>x.id===id); if(!a) return;
    openWaText(apPhone(a), t("apWa",{p:apName(a), co:COMPANY.name||"", d:fdate(a.date), t:a.time, s:a.svc?` (${a.svc})`:""})); },
  apDone: async id => { const a = S.appointments.find(x=>x.id===id); if(!a) return;
    if(!await save("appointments", id, {...strip(a), status:"done"}, true)) return;
    let pid = a.partyId; if(!pid){ pid = newId(); await save("parties", pid, {name:a.name, phone:a.phone||"", kind:"customer", openBal:0, createdAt:Date.now()}, true); await save("appointments", id, {...strip(S.appointments.find(x=>x.id===id)), partyId:pid}, true); }
    closeSheet(); invForm(null, {type:"sale", partyId:pid, lines:[{name:a.svc||t("ap"), qty:1, price:num(a.price)||"", tax:taxRate()}], notes:a.note||""}); },
  apNoShow: async id => { const a = S.appointments.find(x=>x.id===id); if(a && await save("appointments", id, {...strip(a), status:"noshow"}, true)) apSheet(a.date); },
});
document.addEventListener("change", e=>{
  // picking a customer fills the name and phone, so the reminder knows where to go
  if(e.target.id==="f_partyId" && document.getElementById("f_svc")){ const p = partyById(e.target.value); if(p){ const n = document.getElementById("f_name"), ph = document.getElementById("f_phone"); if(n) n.value = p.name; if(ph && p.phone) ph.value = p.phone; } }
  if(e.target.id==="posCust" && POS){ POS.redeem = 0; posRender(); }
});
/* =====================================================================
   Daftar help assistant (inside the app, on the user's own device).
   Answers "how do I…" questions from a written guide of the app, in
   Jordanian/Gulf/Egyptian Arabic, standard Arabic and English, tolerating
   typos. No AI and no server: nothing the user types leaves the phone
   unless they choose to send it to the support team. When it can't help,
   it hands the question (and the chat so far) to the team in one tap.
   ===================================================================== */
const HELP = (() => {
  // [text](#go:money/invoices) opens a page · [text](#do:act:id) runs an app action · {units} = this business's word for projects/branches
  const KB = [
    { id:"invoice", q:["كيف اعمل فاتورة","بدي اطلع فاتورة لزبون","فاتورة بيع جديدة","كيف بصدر فاتورة ضريبية","اعمل فاتوره","طلع فاتورة","فاتورة مبيعات","create invoice","new sales invoice","how do i make an invoice","issue an invoice"],
      a:"من الرئيسية اضغط «فاتورة بيع»، أو من الفلوس ← الفواتير ← «فاتورة بيع». اختار الزبون، وضيف السطور (الصنف، الكمية، السعر، الضريبة)، واختار طريقة الدفع: نقدي، بعد 30 يوم، أو أقساط. احفظ، وبعدها بتقدر تبعتها واتساب أو تطبعها PDF.\n[اعمل فاتورة بيع هلأ](#do:newInv:sale)",
      e:"From Home tap “Sales invoice”, or Money → Invoices → “Sales invoice”. Pick the customer, add lines (item, qty, price, tax) and choose how they pay: cash, after 30 days, or installments. Save, then send it on WhatsApp or print a PDF.\n[New sales invoice](#do:newInv:sale)", f:["share_invoice","edit","customers"] },
    { id:"share_invoice", q:["كيف ابعت الفاتورة واتساب","اطبع الفاتورة","فاتورة pdf","ابعث الفاتورة للزبون","طباعة فاتورة","وين زر الطباعة","send invoice on whatsapp","print invoice","invoice pdf"],
      a:"افتح الفاتورة من الفلوس ← الفواتير، وبتلاقي فيها «ابعت واتساب» و«اطبع / PDF». ومن نفس المكان: «سجّل دفعة»، «اعمل مرتجع»، «نسخة جديدة»، و«كرّرها كل شهر».\n[افتح الفواتير](#go:money/invoices)",
      e:"Open the invoice from Money → Invoices. You'll find “Send on WhatsApp” and “Print / PDF” there, plus “Record a payment”, “Make a return”, “Duplicate” and “Repeat monthly”.\n[Open invoices](#go:money/invoices)", f:["invoice","receipt","print"] },
    { id:"edit", q:["كيف اعدل حركة","بدي احذف مصروف","كيف امسح فاتورة","غلطت بمبلغ بدي اعدله","حذف حركة","تعديل فاتورة","شطب قيد غلط","سجلت اشي غلط","edit an expense","delete an invoice","fix a wrong entry","undo"],
      a:"اضغط على أي حركة أو فاتورة بتفتحلك. للحركات (مصروف، دخل، سلفة): عدّل واحفظ، أو «حذف» تحت. للفاتورة: افتحها ← «عدّل»، وتحت في «حذف».\nوإذا حذفت إشي بالغلط، ولا يهمك: بنقدر نرجّعه خلال 30 يوم، احكي مع الفريق.",
      e:"Tap any entry or invoice to open it. For entries (expense, income, advance): edit and save, or tap “Delete” at the bottom. For an invoice: open it → “Edit”, and “Delete” is at the bottom.\nDeleted something by mistake? We can bring it back within 30 days, just message the team.", f:["deleted","activity"] },
    { id:"deleted", esc:1, q:["حذفت اشي بالغلط","انحذفت البيانات","ضاعت الفواتير","راحت كل الحركات","اختفت البيانات","البيانات طارت","مسحت فاتورة بالغلط بدي ارجعها","ضاعت حساباتي","راحت حساباتي","كيف ارجع اشي محذوف","استرجاع المحذوف","deleted by mistake","my data is gone","restore deleted","lost my data"],
      a:"ولا تقلق، أي إشي بينحذف بنحتفظ بنسخته 30 يوم وبنقدر نرجّعه. ابعتلنا شو اللي انحذف وتقريباً إمتى، وبنرجّعه لشركتك.\nوإذا البيانات مش ظاهرة بس (مش محذوفة): تأكد إنك على نفس الحساب، وإنه الشهر أو الفلتر فوق صح.",
      e:"Don't worry: anything deleted is kept for 30 days and we can bring it back. Tell us what was deleted and roughly when, and we'll restore it.\nIf it's just not showing (not deleted): check you're on the same account and that the month or filter at the top is right.", f:["sync","human"] },
    { id:"purchase", q:["فاتورة شراء","سجل مشتريات","اشتريت بضاعة من مورد","فاتورة مورد","بضاعة وصلت","purchase bill","supplier invoice","record a purchase","goods arrived"],
      a:"الفلوس ← الفواتير ← «فاتورة شراء». اختار المورّد والأصناف والكميات، والمخزون بيزيد لحاله. وإذا دفعتله، سجّلها من «دفعنا لمورّد».\n[فاتورة شراء جديدة](#do:newInv:purchase)",
      e:"Money → Invoices → “Purchase bill”. Pick the supplier, items and quantities; stock goes up by itself. When you pay them, use “Paid a supplier”.\n[New purchase bill](#do:newInv:purchase)", f:["supplier_pay","stock"] },
    { id:"quote", q:["عرض سعر","بدي ابعت عرض سعر لزبون","طلب شراء","حول عرض السعر لفاتورة","quotation","make a quote","purchase order"],
      a:"الفلوس ← الفواتير ← «عروض وطلبات» ← «عرض سعر جديد» (أو «طلب شراء جديد» للمورّد). وبس يوافق الزبون، بتحوّله لفاتورة بضغطة.\n[افتح الفواتير](#go:money/invoices)",
      e:"Money → Invoices → “Quotes & orders” → “New quote” (or “New purchase order” for a supplier). Once the customer agrees, turn it into an invoice in one tap.\n[Open invoices](#go:money/invoices)", f:["invoice","share_invoice"] },
    { id:"returns", q:["مرتجع","زبون رجع بضاعة","ارجاع فاتورة","رجعت بضاعة للمورد","return","refund","credit note"],
      a:"افتح الفاتورة الأصلية ← «اعمل مرتجع»، واختار شو رجع. المخزون والحساب بيتعدّلوا لحالهم.\n[افتح الفواتير](#go:money/invoices)",
      e:"Open the original invoice → “Make a return” and pick what came back. Stock and balances adjust by themselves.\n[Open invoices](#go:money/invoices)", f:["invoice","stock"] },
    { id:"expense", q:["كيف اسجل مصروف","دفعت بنزين","سجل فاتورة كهربا","مصاريف","اشتريت مواد","صورة الفاتورة","ارفق فاتورة","record an expense","add expense","attach a receipt photo"],
      a:"من الرئيسية «مصروف»: اكتب المبلغ، واختار البند والملف (من ال{units})، وبتقدر «صوّر الفاتورة» أو «أرفق ملف». وإذا البند مش موجود، «بند مش موجود؟ ضيفه».\n[سجّل مصروف](#do:q:exp)",
      e:"From Home tap “Expense”: type the amount, pick the category and project, and you can snap the receipt or attach a file. Missing category? Add it right there.\n[Record an expense](#do:q:exp)", f:["recurring","edit","reports"] },
    { id:"income", q:["سجل دخل","وصلتني دفعة","قبضت مصاري","دخل من زبون","record income","got paid"],
      a:"من الرئيسية «دخل» لأي دفعة دخلت. وإذا الدفعة من زبون عليه فاتورة، الأحسن «قبضنا من زبون» عشان تنقص من رصيده.\n[سجّل دخل](#do:q:inc)",
      e:"From Home tap “Income” for any money in. If it's a customer paying an invoice, use “Received from customer” so their balance goes down.\n[Record income](#do:q:inc)", f:["receipt","customers"] },
    { id:"receipt", q:["سند قبض","زبون دفعلي","قبضنا من زبون","سجل دفعة على فاتورة","الزبون سدد","receipt voucher","customer paid me","record a payment"],
      a:"من الرئيسية «قبضنا من زبون»: اختار الزبون والمبلغ وطريقة الدفع (كاش، تحويل / كليك، بطاقة، شيك). أو افتح الفاتورة ← «سجّل دفعة».\n[قبضنا من زبون](#do:q:rec)",
      e:"From Home tap “Received from customer”: pick the customer, amount and method (cash, transfer, card, cheque). Or open the invoice → “Record a payment”.\n[Received from customer](#do:q:rec)", f:["cheques","customers"] },
    { id:"supplier_pay", q:["سند صرف","دفعت لمورد","سددت للمورد","دفعنا لمورد","paid a supplier","payment voucher"],
      a:"الفلوس ← العملاء ← افتح المورّد ← «دفعنا لمورّد». اختار المبلغ والطريقة، وإذا شيك بيدخل على قائمة الشيكات.\n[افتح العملاء](#go:money/parties)",
      e:"Money → Contacts → open the supplier → “Paid a supplier”. Pick the amount and method; a cheque goes on your cheque list.\n[Open contacts](#go:money/parties)", f:["cheques","purchase"] },
    { id:"customers", q:["زبون جديد","ضيف زبون","كشف حساب زبون","مين عليه الي","ديون الزباين","ابعت كشف للزبون","مورد جديد","كم عليه","new customer","customer statement","who owes me","add supplier"],
      a:"الفلوس ← العملاء: بتشوف كل زبون وكم عليه. «زبون أو مورّد جديد» لإضافة واحد. افتح الزبون بتلاقي كشفه كامل، و«ابعت الكشف واتساب» و«اطبع الكشف».\n[افتح العملاء](#go:money/parties)",
      e:"Money → Contacts shows every customer and what they owe. “New contact” adds one. Open a customer to see the full statement, with “Send statement on WhatsApp” and “Print statement”.\n[Open contacts](#go:money/parties)", f:["receipt","invoice"] },
    { id:"cheques", q:["شيك","سجل شيك","شيكات مؤجلة","شيك رجع","الشيك انصرف","اودعت الشيك","شيكات صادرة","cheque","post dated cheque","bounced cheque"],
      a:"الشيك بيتسجّل وقت القبض أو الدفع: اختار «شيك» كطريقة دفع. بعدها الفلوس ← الشيكات: «شيكات واردة» و«صادرة»، وافتح الشيك وغيّر حالته: «أودعته بالبنك»، «انصرف»، أو «رجع».\n[افتح الشيكات](#go:money/cheques)",
      e:"A cheque is recorded when you receive or pay: choose “Cheque” as the method. Then Money → Cheques (received / issued): open one and set it to deposited, cleared, or bounced.\n[Open cheques](#go:money/cheques)", f:["radar","receipt"] },
    { id:"stock", q:["مخزون","صنف جديد","ضيف منتج","كم ضايل بالمخزن","جرد","حركة مخزون","قديش باقي من البضاعة","مستودع","الاصناف","inventory","add item","stock count","warehouse"],
      a:"الفلوس ← المخزون: «صنف جديد» لإضافة منتج (السعر، التكلفة، الكمية، وحد التنبيه)، و«حركة مخزون» للإدخال والإخراج والجرد، و«المستودعات» إذا عندك أكثر من مخزن. البيع والشراء بيعدّلوا الكميات لحالهم.\n[افتح المخزون](#go:money/stock)",
      e:"Money → Stock: “New item” adds a product (price, cost, quantity, low-stock alert); “Stock movement” for in, out and counts; “Warehouses” if you have more than one. Sales and purchases update quantities by themselves.\n[Open stock](#go:money/stock)", f:["barcode","move","pos"] },
    { id:"barcode", q:["باركود","امسح الباركود بالكاميرا","جهاز باركود","طباعة ملصقات","ستيكر سعر","قارئ باركود","barcode","scan barcode","print labels"],
      a:"بنقطة البيع اضغط زر الكاميرا وامسح الباركود، أو وصّل قارئ باركود وبيشتغل لحاله. ولطباعة ملصقات: المخزون ← «طباعة ملصقات باركود».\n[افتح نقطة البيع](#do:pos)",
      e:"In Point of sale tap the camera button and scan, or plug in a barcode scanner and it just works. For labels: Stock → “Print barcode labels”.\n[Open point of sale](#do:pos)", f:["pos","stock","print"] },
    { id:"pos", q:["نقطة البيع","كاشير","بيع سريع بالمحل","pos","cashier","quick sale"],
      a:"من الرئيسية «نقطة بيع»: اضغط على الأصناف أو امسح الباركود، واختار طريقة الدفع، وخلص. كل بيعة بتنزل من المخزون وبتنحسب لحالها.\n[افتح نقطة البيع](#do:pos)",
      e:"From Home tap “Point of sale”: tap items or scan, choose payment, done. Each sale comes off stock and is booked automatically.\n[Open point of sale](#do:pos)", f:["barcode","print","team"] },
    { id:"print", q:["طابعة حرارية","طابعة وصولات","اطبع ايصال","طباعة","printer","thermal printer","receipt printer"],
      a:"أي فاتورة أو كشف فيه «اطبع / PDF». بيطبع على أي طابعة موصولة بالجهاز، ومنها طابعات الإيصالات الحرارية (58 أو 80 ملم) من شاشة الطباعة بالمتصفح.",
      e:"Every invoice or statement has “Print / PDF”. It prints to any printer connected to the device, including 58 or 80 mm thermal receipt printers, from the browser's print screen.", f:["share_invoice","pos"] },
    { id:"attendance", q:["كيف اسجل الدوام","مين داوم اليوم","غياب عامل","حضور وغياب","تسجيل حضور","الدوام","attendance","mark absent","who came today"],
      a:"من الرئيسية «الدوام» ← اختار الملف (من ال{units}) ← جنب كل واحد «داوم» أو «غاب». و«الساعات» إذا بدك وقت دخول وطلوع أو إضافي.\n[سجّل الدوام](#do:q:att)",
      e:"From Home tap “Attendance” → pick the project → “Present” or “Absent” next to each person. Use “Hours” for in/out times or overtime.\n[Record attendance](#do:q:att)", f:["add_staff","payroll","overtime"] },
    { id:"add_staff", q:["ضيف عامل","موظف جديد","كيف اضيف عامل","سجل موظف","شغيل جديد","add employee","add worker","new staff"],
      a:"افتح الملف (من ال{units}) اللي بيشتغل فيه، وتحت اضغط «ضيف عامل»: الاسم، المهنة، اليومية أو الراتب الشهري، والضمان إذا مشترك.\n[افتح ال{units}](#go:units)",
      e:"Open the project they work on and tap “Add worker” at the bottom: name, job, daily rate or monthly salary, and social security if they're enrolled.\n[Open projects](#go:units)", f:["attendance","payroll","team"] },
    { id:"advance", q:["سلفة","عامل بده سلفة","سجل سلفة","advance","loan to worker"],
      a:"من الرئيسية «سلفة» ← اختار الشخص والمبلغ. بتنخصم لحالها من حسابه وبتبين بالكشف وقسيمة الراتب.\n[سجّل سلفة](#do:q:adv)",
      e:"From Home tap “Advance” → pick the person and amount. It's taken off their pay automatically and shows on their statement and payslip.\n[Record an advance](#do:q:adv)", f:["payroll"] },
    { id:"payroll", q:["الرواتب","كيف ادفع الراتب","قسيمة راتب","حساب الراتب","كم الو","كشف العامل","salary","payroll","payslip","pay workers"],
      a:"الفريق: بتشوف كل واحد كم إله بعد السلف والغياب. «ادفع الباقي» لما تدفعله، «قسيمة راتب»، و«ابعت الكشف واتساب». وبتقدر تبدّل بين «أسبوع» و«شهر» فوق.\n[افتح الفريق](#go:team)",
      e:"Team shows what each person is owed after advances and absences. “Pay the rest” when you pay, “Payslip”, and “Send statement on WhatsApp”. Switch Week / Month at the top.\n[Open team](#go:team)", f:["ss","advance","leave"] },
    { id:"ss", q:["الضمان","اشتراكات الضمان","كشف الضمان","الضمان الاجتماعي","social security","ss contributions"],
      a:"عند الموظف شغّل «الضمان» واكتب رقمه، ودفتر بيحسب الاقتطاع وحصة الشركة. من الفريق ← «كشف الضمان الشهري» بيطلعلك الكشف الجاهز، وبيذكّرك قبل يوم 15.\n[كشف الضمان](#do:ssSheet)",
      e:"Turn on social security for the employee and add their number; Daftar works out both shares. Team → “Monthly SS sheet” gives the ready sheet, with a reminder before the 15th.\n[SS sheet](#do:ssSheet)", f:["payroll","incometax"] },
    { id:"leave", q:["اجازة","سجل اجازة","رصيد اجازات","اجازة مرضية","leave","vacation","sick leave"],
      a:"الفريق ← «سجّل إجازة»، أو «إجازة» جنب الشخص. اختار النوع والأيام، والرصيد بينحسب لحاله.\n[سجّل إجازة](#do:leave)",
      e:"Team → “Record leave”, or “Leave” next to the person. Pick the type and days; the balance is tracked for you.\n[Record leave](#do:leave)", f:["payroll","attendance"] },
    { id:"overtime", q:["اضافي","ساعات اضافية","تاخير","ساعة دخول وطلوع","overtime","late","working hours"],
      a:"داخل الملف (من ال{units}) جنب العامل «الساعات»: سجّل الدخول والطلوع، والإضافي بينحسب 125% أو 150% حسب قانون العمل.",
      e:"Inside the project, tap “Hours” next to the worker: record in and out times; overtime is paid at 125% or 150% per labour law.", f:["attendance","payroll"] },
    { id:"units", q:["مشروع جديد","فرع جديد","ضيف فرع","افتح ملف جديد","سكر مشروع","ملفات","new project","new branch","close a project"],
      a:"من الرئيسية «مشروع جديد» (أو حسب نوع شغلك: فرع، قسم…). كل ملف إله مصاريفه ودخله وعماله وربحه لحاله. ولما يخلص، افتحه ← «تعديل» وسكّره.\n[افتح ال{units}](#go:units)",
      e:"From Home tap “New project” (or branch, depending on your business). Each one has its own expenses, income, workers and profit. When it's done, open it → “Edit” and close it.\n[Open projects](#go:units)", f:["add_staff","expense","reports"] },
    { id:"team", q:["ضيف محاسب","بدي شريكي يدخل","كيف اضيف مستخدم","كود الدعوة","الفريق على دفتر","اكثر من مستخدم","صلاحيات","كاشير بس","add a user","invite accountant","team access","permissions"],
      a:"⚙ (فوق) ← «فريق الشركة على دفتر» ← «ضيف شخص». اختار شو بيشتغل: محاسب عام، محاسب مشتريات، محاسب مبيعات، كاشير، أمين مستودع، مسؤول موظفين، مدير مشروع، مندوب، أو مشاهد. أو حدد بإيدك كل قسم: يشوف، يضيف، أو كامل، وممكن تحصره بمشاريع معيّنة. بيطلعلك رابط تبعته إله، وهو بيدخل بإيميله.\n[فريق الشركة](#do:team)",
      e:"⚙ (top) → “Team access” → “Add a person”. Pick what they do: accountant, purchasing, sales, cashier, storekeeper, HR, project manager, sales rep or viewer, or set each section yourself (view, add, full) and limit them to certain projects. You get a link to send; they sign in with their own email.\n[Team access](#do:team)", f:["activity","multico"] },
    { id:"join", q:["عندي كود دعوة","كيف ادخل على شركة صاحبي","انضم لشركة","وين احط الكود","invite code","join my company"],
      a:"وقت التسجيل اضغط «عندك كود دعوة من شركتك؟» واكتب الكود. لازم يكون حسابك جديد ومش فاتح شركة لحاله.",
      e:"When signing up, tap “Got an invite code from your company?” and enter it. Your account must be new, without its own business.", f:["team","login"] },
    { id:"activity", q:["مين حذف","مين عدل","سجل النشاط","بدي اعرف مين غير","activity log","who deleted","who changed"],
      a:"⚙ ← «سجل النشاط» (لصاحب الشركة): مين أضاف أو عدّل أو حذف شو، ومتى.\n[سجل النشاط](#do:activity)",
      e:"⚙ → “Activity log” (owner only): who added, changed or deleted what, and when.\n[Activity log](#do:activity)", f:["team","deleted"] },
    { id:"reports", q:["تقارير","الارباح","كم ربحت","قائمة الدخل","الميزانية","ميزان المراجعة","القيود","شجرة الحسابات","reports","profit","income statement","balance sheet","trial balance"],
      a:"الفلوس ← التقارير: الشهر، الشهرين، أو السنة. وبالفلوس ← المحاسبة: «قائمة الدخل»، «الميزانية»، «ميزان المراجعة»، «القيود» و«شجرة الحسابات». وكل مشروع إله ربحه بصفحته.\n[افتح التقارير](#go:money/reports)",
      e:"Money → Reports by month, two months or year. Money → Accounting has the income statement, balance sheet, trial balance, journal and chart of accounts. Each project shows its own profit.\n[Open reports](#go:money/reports)", f:["vat","export","radar"] },
    { id:"vat", q:["ضريبة المبيعات","الاقرار الضريبي","اقرار الضريبة","كم علي ضريبة","فترة الاقرار","الرقم الضريبي","vat","sales tax return","tax return"],
      a:"الفلوس ← التقارير ← «شهرين (فترة الإقرار)»: بيطلعلك ضريبة المبيعات والمشتريات والصافي. والرقم الضريبي بتحطه من ⚙ ← «إعدادات الشركة» عشان يطلع على الفواتير.\n[افتح التقارير](#go:money/reports)",
      e:"Money → Reports → “2 months (filing period)” shows output tax, input tax and the net. Add your tax number in ⚙ → “Business settings” so it prints on invoices.\n[Open reports](#go:money/reports)", f:["settings","reports"] },
    { id:"incometax", q:["ضريبة الدخل","ضريبة دخل الموظف","income tax"],
      a:"عند الموظف بتقدر تحسب ضريبة الدخل الشهرية وتبين بقسيمة الراتب. افتح الموظف من الفريق وشوف خيارات الراتب.",
      e:"For an employee you can work out monthly income tax and show it on the payslip. Open them from Team and check their pay options.", f:["payroll","ss"] },
    { id:"radar", q:["رادار السيولة","السيولة","رح تنقص المصاري","توقع الرصيد","الكاش الجاي","cash flow","cash radar","forecast"],
      a:"الفلوس ← السيولة: بيحسب رصيدك يوم بيوم للأسابيع الجاية من الشيكات والفواتير المستحقة والرواتب، وبيحكيلك إمتى أقل رصيد. «صحّح» إذا الرصيد الحالي مش مزبوط.\n[افتح السيولة](#go:money/radar)",
      e:"Money → Cash: your balance day by day for the coming weeks from cheques, invoices due and payroll, with your lowest point. Tap “Fix” if today's balance is off.\n[Open cash radar](#go:money/radar)", f:["cheques","notify"] },
    { id:"export", q:["تصدير اكسل","نسخة احتياطية","بدي انزل بياناتي","اطلع كل اشي اكسل","backup","export excel","download my data"],
      a:"⚙ ← «صدّر كل شي Excel (شيت لكل قسم)». وكمان بالحركات «تصدير Excel» للشهر، وبالفواتير «صدّر الفواتير Excel». بياناتك كمان محفوظة عنا ومحمية.\n[صدّر كل شي](#do:exportXls)",
      e:"⚙ → “Export everything to Excel (one sheet per section)”. Also “Export to Excel” in Moves, and “Export invoices (Excel)” in Invoices. Your data is also kept safe on our side.\n[Export everything](#do:exportXls)", f:["security","move"] },
    { id:"move", q:["انقل من برنامج ثاني","استيراد من اكسل","عندي بيانات قديمة","نقل البيانات","ارصدة افتتاحية","import from excel","migrate","opening balances"],
      a:"⚙ ← «انقل من برنامج ثاني»: بيقرأ ملفات Excel وCSV (زباين، موردين، أصناف، أرصدة). وفيه «شوف كيف بالفيديو».\n[انقل بياناتك](#do:move)",
      e:"⚙ → “Move from another program”: it reads Excel and CSV files (customers, suppliers, items, balances), with a how-to video.\n[Move your data](#do:move)", f:["export","stock"] },
    { id:"settings", q:["اغير اسم الشركة","الشعار","لوجو","عنوان الشركة","ايام العطلة","نوع الشغل","اعدادات الشركة","company name","logo","business settings","days off"],
      a:"⚙ ← «إعدادات الشركة»: الاسم، نوع الشغل، العملة، اللغة، أيام العطلة، الرقم الضريبي والعنوان.\n[إعدادات الشركة](#do:settings)",
      e:"⚙ → “Business settings”: name, type of business, currency, language, days off, tax number and address.\n[Business settings](#do:settings)", f:["currency","language"] },
    { id:"currency", q:["اغير العملة","العملة غلط","بدي ريال بدل دينار","عملة","currency","change currency"],
      a:"⚙ ← «إعدادات الشركة» ← العملة. التغيير بيغيّر طريقة العرض بس، الأرقام نفسها ما بتتحول.\n[إعدادات الشركة](#do:settings)",
      e:"⚙ → “Business settings” → Currency. It changes how amounts are shown; it doesn't convert them.\n[Business settings](#do:settings)", f:["settings"] },
    { id:"language", q:["اغير اللغة","انجليزي","بدي عربي","اللغة","change language","english","arabic"],
      a:"اضغط زر الكرة 🌐 فوق بيتبدّل بين العربي والإنجليزي.",
      e:"Tap the globe 🌐 button at the top to switch between Arabic and English.", f:["settings"] },
    { id:"password", q:["اغير كلمة السر","تغيير الباسورد","نسيت كلمة السر","ما بقدر ادخل","كلمة السر غلط","change password","forgot password","can't log in"],
      a:"لتغييرها: ⚙ ← «تغيير كلمة السر». وإذا نسيتها: من شاشة الدخول «نسيت كلمة السر؟» وبيوصلك رابط على الإيميل (شوف الـ Spam كمان).\n[تغيير كلمة السر](#do:changePw)",
      e:"To change it: ⚙ → “Change password”. Forgot it? On the sign-in screen tap “Forgot your password?” and we'll email a link (check Spam too).\n[Change password](#do:changePw)", f:["login","human"] },
    { id:"login", q:["ما بقدر افوت","مش زابط الدخول","الحساب مش راضي يفتح","ما وصلني ايميل التفعيل","تفعيل الحساب","login problem","didn't get the email","verify email"],
      a:"تأكد من الإيميل وكلمة السر، وإذا ما وصلك إيميل التفعيل أو الرابط شوف مجلد الـ Spam أو الـ Promotions. إذا لسا مش زابط، احكي مع الفريق وبنساعدك.",
      e:"Check the email and password. If the activation or reset email didn't arrive, look in Spam or Promotions. Still stuck? Message the team and we'll help.", f:["password","human"] },
    { id:"notify", q:["الاشعارات","بدي يوصلني تنبيه","ملخص يومي","ما بيوصلني اشعار","تنبيهات الجوال","notifications","daily summary","not getting notifications"],
      a:"⚙ ← «الإشعارات» ← «شغّل الإشعارات»: ملخص اليوم الساعة 9 بالليل، وشو عليك الساعة 8 الصبح، ورد الفريق على رسائلك. وجرّب «ابعتلي إشعار تجربة». على الآيفون لازم تفتح دفتر من الأيقونة على الشاشة الرئيسية.\n[الإشعارات](#do:push)",
      e:"⚙ → “Notifications” → turn them on: today's summary at 9 pm, what's due at 8 am, and the team's replies to you. Try “Send me a test”. On iPhone, open Daftar from its home-screen icon first.\n[Notifications](#do:push)", f:["radar","install"] },
    { id:"recurring", q:["مصروف ثابت كل شهر","اجار شهري","اشتراك شهري","فاتورة متكررة","كرر كل شهر","recurring","monthly rent","repeat every month"],
      a:"افتح المصروف أو الفاتورة ← «كرّرها كل شهر». وبتشوف كل المتكرر من ⚙ ← «المتكرر كل شهر».\n[المتكرر](#do:recurring)",
      e:"Open the expense or invoice → “Repeat monthly”. See them all in ⚙ → “Monthly recurring”.\n[Recurring](#do:recurring)", f:["expense","invoice"] },
    { id:"appointments", q:["مواعيد","حجز موعد","جدول المرضى","حجوزات الصالون","appointments","bookings"],
      a:"⚙ ← «المواعيد»: سجّل مواعيد الزباين أو المرضى وشوفها باليوم.\n[المواعيد](#do:appts)",
      e:"⚙ → “Appointments”: book customers or patients and see the day's list.\n[Appointments](#do:appts)", f:["customers"] },
    { id:"loyalty", q:["نقاط ولاء","نقاط للزباين","مكافآت","loyalty points","rewards"],
      a:"⚙ ← «نقاط الولاء»: حدد كم نقطة لكل دينار وقيمة النقطة، والنقاط بتنجمع للزبون مع كل فاتورة.\n[نقاط الولاء](#do:loySet)",
      e:"⚙ → “Loyalty points”: set points per unit spent and what a point is worth; customers collect them on every invoice.\n[Loyalty points](#do:loySet)", f:["customers","pos"] },
    { id:"installments", q:["اقساط","تقسيط","دفعات شهرية","بيع بالتقسيط","installments","payment plan"],
      a:"بالفاتورة اختار طريقة الدفع «أقساط»، وحدد الدفعة الأولى وعدد الأقساط. الرادار بيذكّرك بكل قسط، والكشف بيبين شو ضايل.",
      e:"In the invoice choose “Installments” as the payment method and set the down payment and number of installments. The radar reminds you of each one and the statement shows what's left.", f:["invoice","radar"] },
    { id:"jofotara", q:["جوفوتارا","الفوترة الوطنية","ربط مع الضريبة","فاتورة الكترونية معتمدة","jofotara","e-invoicing"],
      a:"فواتير دفتر ضريبية وفيها الرقم الضريبي والضريبة مفصّلة. الربط المباشر مع JoFotara لسا مش موجود، فاكتب للفريق إذا شغلك بحتاجه عشان نعطيه أولوية.",
      e:"Daftar's invoices are tax invoices with your tax number and the tax broken down. A direct JoFotara link isn't there yet; tell the team if you need it so we prioritise it.", f:["vat","human"] },
    { id:"driver", q:["طلعة","تكسي","كريم","اوبر","توصيل سواق","وردية","taxi","ride","driver shift"],
      a:"إذا نوع شغلك «تكسي وتوصيل (سائق)»: سجّل الوردية والطلعات حسب التطبيق، ودفتر بيحسب عمولة كل تطبيق وصافيك بالطلعة وبالساعة وبالكيلو.",
      e:"If your business type is “Taxi & delivery (driver)”: log your shift and trips per app; Daftar works out each app's commission and your net per trip, hour and km.", f:["settings","expense"] },
    { id:"sync", esc:1, q:["البيانات مش ظاهرة","ما بيحفظ","الجهاز الثاني مش شايف","مش متزامن","سجلت وما طلع","ما بتطلع الحركات","data not showing","not saving","not syncing","other phone doesn't show"],
      a:"جرّب هيك: تأكد إنه النت شغّال، وإنك داخل بنفس الحساب على الجهازين، وإنه الشهر أو الفلتر فوق صح. اسحب الصفحة لتحت أو سكّر التطبيق وافتحه. إذا لسا، احكي مع الفريق وابعت صورة.",
      e:"Try this: check the internet, that both devices use the same account, and that the month or filter at the top is right. Pull to refresh or close and reopen the app. Still off? Message the team with a screenshot.", f:["human","offline"] },
    { id:"wrong", esc:1, q:["في رقم مش مزبوط","الحساب غلط","المجموع غلط","الرصيد مش صح","الارقام مش مزبوطة","الربح غلط","الكشف مش مزبوط","حسبة غلط","wrong number","total is wrong","balance is wrong"],
      a:"خلينا نشوفها سوا. أول إشي تأكد من: الفترة فوق (أي شهر)، الملف (من ال{units}) المختار، وإذا الأسعار شاملة الضريبة أو لا. إذا لسا مش مزبوط، احكي مع الفريق: اكتب وين الرقم، وشو طالع، وشو المفروض يكون. وصورة بتسرّع الحل.",
      e:"Let's check it together. First look at: the period at the top, which project is selected, and whether prices include tax. Still wrong? Message the team: where the number is, what it shows and what it should be. A screenshot speeds things up.", f:["human","reports"] },
    { id:"bug", esc:1, q:["في مشكلة","التطبيق علق","طلعلي خطأ","مش زابط","ما بيفتح","الزر مش شغال","صفحة بيضا","error","app crashed","not working","bug"],
      a:"آسفين على هالشي. جرّب تسكّر التطبيق وتفتحه، أو حدّث الصفحة. إذا رجعت المشكلة، احكي مع الفريق: شو كنت عم تعمل، وشو طلعلك، وصورة إذا بتقدر.",
      e:"Sorry about that. Close and reopen the app, or refresh the page. If it happens again, message the team: what you were doing, what you saw, and a screenshot if you can.", f:["human"] },
    { id:"offline", q:["بدون نت","النت قطع","اوفلاين","بيشتغل بلا انترنت","offline","no internet"],
      a:"دفتر بيفتح وبيعرض آخر شي محمّل بدون نت، بس الحفظ بحتاج نت. لما يرجع النت، الصفحة بتتحدّث لحالها.",
      e:"Daftar opens and shows what was last loaded without internet, but saving needs a connection. When you're back online the page refreshes by itself.", f:["sync"] },
    { id:"security", q:["بياناتي محمية","مين بيشوف حساباتي","خصوصية","الامان","ممكن حدا يشوف ارقامي","بياناتي امنه","هل بياناتي بامان","security","privacy","is my data safe"],
      a:"بيانات كل شركة مقفولة عليها على مستوى قاعدة البيانات، وما حدا بيشوفها غيرك وغير اللي إنت ضفتهم. وفريق دفتر نفسه ما بيشوف أرقامك. وأي إشي بينحذف بنقدر نرجّعه خلال 30 يوم.",
      e:"Each business's data is locked to it at the database level; only you and the people you add can see it, not even the Daftar team. Anything deleted can be restored within 30 days.", f:["export","team"] },
    { id:"price", q:["قديش سعره","مجاني","في اشتراك","لازم ادفع","price","is it free","subscription"],
      a:"دفتر مجاني، بدون اشتراك ولا بطاقة، وبدون حد للفواتير.",
      e:"Daftar is free: no subscription, no card, no invoice limit.", f:["security","team"] },
    { id:"multico", q:["شركتين","اكثر من شركة","شركة ثانية","two businesses","another company"],
      a:"كل حساب إله شركة وحدة. للشركة الثانية سجّل بإيميل ثاني، وبتقدر تفتح كل وحدة على متصفح أو جهاز.",
      e:"Each account has one business. For a second one, sign up with another email; you can keep each open in its own browser or device.", f:["team","logout"] },
    { id:"logout", q:["تسجيل خروج","اطلع من الحساب","ادخل بحساب ثاني","sign out","log out","switch account"],
      a:"⚙ ← «تسجيل خروج»، وبعدها ادخل بالحساب اللي بدك إياه.\n[⚙ الحساب](#do:account)",
      e:"⚙ → “Sign out”, then sign in with the other account.\n[⚙ Account](#do:account)", f:["multico"] },
    { id:"delete_account", q:["احذف حسابي","الغي الحساب","بدي اسكر الشركة","delete my account","close account"],
      a:"⚙ ← «حذف حساب الشركة» (لصاحب الشركة). الحذف نهائي وبيمسح كل البيانات، فصدّر نسخة Excel قبلها.",
      e:"⚙ → “Delete business account” (owner only). It's permanent and erases everything, so export to Excel first.", f:["export"] },
    { id:"site", q:["رابط الموقع","رابط موقع دفتر","وين الموقع","اريد رابط","ابعتلي الرابط","وين بنزل التطبيق","رابط التحميل","جوجل بلاي","اب ستور","ابل ستور","مايكروسوفت ستور","daftar website","download link","google play","app store","website link"],
      a:"موقع دفتر: daftarapp.co\nالتنزيل: daftarapp.co/get\nتجربة بدون حساب: daftarapp.co/demo\nدفتر نازل قريباً على Google Play و Microsoft Store، وبعدها App Store. لهلأ بتنزّله من الرابط مباشرة، وبيشتغل زي أي تطبيق.",
      e:"Website: daftarapp.co\nDownload: daftarapp.co/get\nTry without an account: daftarapp.co/demo\nDaftar is coming soon to Google Play and the Microsoft Store, then the App Store. Until then install it from the link; it works like any app.", f:["install","invoice","team"] },
    { id:"currency", q:["دولار","بالدولار","عملة ثانية","عملات","سعر الصرف","ليرة","يورو","فاتورة بالدولار","مصروف بالدولار","تحويل عملة","dollar","currency","exchange rate","invoice in dollars"],
      a:"عند مبلغ المصروف أو الدخل أو السند اضغط «بعملة ثانية»، اختار العملة واكتب المبلغ، والسعر بيتعبّى لحاله. وبالفاتورة اختار «عملة الفاتورة» فوق الأصناف واكتب الأسعار بالعملة الثانية. الدفاتر والضريبة بيضلوا بعملة شركتك.\nالأسعار بتتحدّث لحالها كل يوم، وإذا بدك سعر غير لليوم: المزيد ← «أسعار الصرف».\n[أسعار الصرف](#do:rateSheet)",
      e:"Under the amount of an expense, income or voucher tap “In another currency”, pick it and type the amount; the rate fills in. On invoices pick the “Invoice currency” above the items and type prices in it. Books and tax stay in your company currency.\nRates update daily; for a different rate today: More → “Exchange rates”.\n[Exchange rates](#do:rateSheet)", f:["invoice","expense"] },
    { id:"routes", q:["خط سير","خطوط السير","مندوب","موزع","توزيع","زيارة المحلات","تحميل السيارة","جرد السيارة","تقرير المندوب","route","sales rep","distributor","van stock"],
      a:"المزيد ← «خطوط السير» ← «خط جديد»: سمّيه، اختار أيامه والمحلات بالترتيب اللي بتزورها. كل يوم افتح الخط، وعند كل محل: بيع، تحصيل، مرتجع، أو «ما في طلب». فوق في «تحميل الصبح» و«جرد آخر اليوم» للسيارة، وتحت «ابعت التقرير».\n[خطوط السير](#do:routes)",
      e:"More → “Routes” → “New route”: name it, pick its days and the shops in visiting order. Each day open it and at each shop: sell, collect, return or “no order”. At the top: “Morning load” and “End-of-day count” for the van, and “Send report” at the bottom.\n[Routes](#do:routes)", f:["team","invoice"] },
    { id:"install", q:["نزل التطبيق على الشاشة","ايقونة على الشاشة","تثبيت","ايفون","اندرويد","install app","add to home screen"],
      a:"على أندرويد: Chrome ← القائمة ⋮ ← «تثبيت التطبيق». على الآيفون: Safari ← زر المشاركة ← «إضافة إلى الشاشة الرئيسية». وعلى الكمبيوتر: زر التثبيت بشريط العنوان.",
      e:"Android: Chrome → menu ⋮ → “Install app”. iPhone: Safari → Share → “Add to Home Screen”. Computer: the install button in the address bar.", f:["notify"] },
    { id:"human", esc:1, q:["بدي احكي مع حدا","موظف دعم","بدي انسان","تواصل مع الدعم","رقم الدعم","كلموني","talk to a person","contact support","human"],
      a:"أكيد. اضغط تحت «احكي مع الفريق» واكتب شو بدك، وبيوصلك الرد هون وكإشعار على تلفونك.",
      e:"Sure. Tap “Talk to the team” below and write what you need; the reply shows up here and as a notification.", f:[] },
    { id:"hi", q:["مرحبا","السلام عليكم","هلا","اهلين","hi","hello"],
      a:"أهلاً فيك! اسألني أي إشي عن دفتر: كيف تعمل فاتورة، تسجّل دوام، تضيف محاسب، أو أي إشي ثاني.",
      e:"Hi! Ask me anything about Daftar: making an invoice, recording attendance, adding your accountant, or anything else.", f:["invoice","attendance","team"] },
    { id:"thanks", q:["شكرا","يسلمو","مشكور","يعطيك العافية","تسلم","thanks","thank you"],
      a:"العفو، بخدمتك دايماً 🌷", e:"You're welcome, anytime 🌷", f:[] },
  ];
  const KW = {
    invoice:"فاتوره بيع مبيعات اصدار ضريبي", share_invoice:"واتساب طباعه pdf ابعث ارسل", edit:"تعديل حذف غلط مسح عدل شطب", deleted:"حذف ضياع اختفاء طارت راحت رجع استرجاع محذوف",
    purchase:"شراء مشتريات مورد بضاعه", quote:"عرض طلب", returns:"مرتجع رجع ارجاع", expense:"مصروف بنزين كهربا مواد ايصال صوره", income:"دخل دفعه قبض",
    receipt:"سند قبض سدد دفع زبون", supplier_pay:"صرف مورد سدد", customers:"عميل دين كشف عليه", cheques:"شيك بنك مرتجع مؤجل", stock:"مخزون صنف كميه جرد مستودع",
    barcode:"باركود كاميرا ملصق قارئ", pos:"كاشير نقطه بيع", print:"طابعه طباعه ايصال", attendance:"دوام حضور غياب", add_staff:"موظف عامل جديد", advance:"سلفه",
    payroll:"راتب قسيمه كشف يوميه", ss:"ضمان", leave:"اجازه", overtime:"اضافي ساعات تاخير", units:"مشروع فرع ملف قسم", team:"فريق محاسب شريك مستخدم صلاحيه دعوه مشاهد",
    join:"كود دعوه انضم", activity:"نشاط مين", reports:"تقارير ربح ميزانيه قائمه", vat:"ضريبه مبيعات اقرار", incometax:"ضريبه دخل", radar:"سيوله رصيد توقع",
    export:"تصدير اكسل نسخه", move:"نقل استيراد قديم", settings:"اعدادات اسم شعار عنوان", currency:"عمله", language:"لغه", password:"كلمهسر", login:"دخول تفعيل",
    notify:"اشعار تنبيه ملخص", recurring:"متكرر شهري ثابت اجار", appointments:"موعد حجز", loyalty:"نقاط ولاء", installments:"قسط", jofotara:"جوفوتارا الكتروني",
    driver:"تكسي سواق طلعه وردي", sync:"ظاهر يحفظ متزامن جهاز", wrong:"مزبوط غلط خطا رقم مجموع رصيد حسبه", bug:"مشكله خطا علق يفتح", offline:"انترنت",
    security:"امان خصوصيه محمي", price:"سعر مجان", multico:"شركتين", logout:"خروج", delete_account:"حذف حساب", install:"تثبيت شاشه ايقونه", human:"تواصل دعم انسان موظف",
  };
  const SYN = {
    شو:"ماذا", ايش:"ماذا", اش:"ماذا", وش:"ماذا", ايه:"ماذا", شنو:"ماذا", what:"ماذا", كيف:"كيف", كيفاش:"كيف", شلون:"كيف", ازاي:"كيف", how:"كيف", طريقه:"كيف", وين:"اين", فين:"اين", where:"اين",
    قديش:"كم", اديش:"كم", كام:"كم", ليش:"لماذا", ليه:"لماذا", why:"لماذا",
    بدي:"اريد", بدنا:"اريد", بدك:"اريد", ابغى:"اريد", ابغي:"اريد", ابي:"اريد", عايز:"اريد", عاوز:"اريد", حابب:"اريد", want:"اريد", need:"اريد",
    بقدر:"يمكن", اقدر:"يمكن", نقدر:"يمكن", ينفع:"يمكن", يصير:"يمكن", ممكن:"يمكن", can:"يمكن",
    زبون:"عميل", زباين:"عميل", زبائن:"عميل", عملاء:"عميل", customer:"عميل", customers:"عميل", client:"عميل",
    موظف:"موظف", موظفين:"موظف", عمال:"موظف", عامل:"موظف", شغيل:"موظف", شغيله:"موظف", employee:"موظف", worker:"موظف", workers:"موظف", staff:"موظف",
    مورد:"مورد", موردين:"مورد", supplier:"مورد", vendor:"مورد",
    راتب:"راتب", رواتب:"راتب", معاش:"راتب", يوميه:"راتب", salary:"راتب", payroll:"راتب", wages:"راتب",
    فاتوره:"فاتوره", فواتير:"فاتوره", فوتره:"فاتوره", invoice:"فاتوره", invoices:"فاتوره", bill:"فاتوره",
    شيك:"شيك", شيكات:"شيك", cheque:"شيك", check:"شيك", cheques:"شيك",
    مخزون:"مخزون", مخزن:"مخزون", مستودع:"مخزون", بضاعه:"مخزون", stock:"مخزون", inventory:"مخزون", جرد:"مخزون",
    صنف:"صنف", اصناف:"صنف", منتج:"صنف", منتجات:"صنف", item:"صنف", items:"صنف", product:"صنف",
    مصروف:"مصروف", مصاريف:"مصروف", expense:"مصروف", expenses:"مصروف", spent:"مصروف",
    باركود:"باركود", barcode:"باركود", سكانر:"باركود", scanner:"باركود",
    اكسل:"اكسل", excel:"اكسل", csv:"اكسل", شيت:"اكسل",
    سلفه:"سلفه", سلف:"سلفه", advance:"سلفه", loan:"سلفه",
    دوام:"دوام", حضور:"دوام", غياب:"دوام", غاب:"دوام", داوم:"دوام", attendance:"دوام", absent:"دوام",
    حذف:"حذف", احذف:"حذف", حذفت:"حذف", امسح:"حذف", مسحت:"حذف", شطب:"حذف", delete:"حذف", deleted:"حذف", remove:"حذف",
    عدل:"تعديل", اعدل:"تعديل", تعديل:"تعديل", غير:"تعديل", اغير:"تعديل", edit:"تعديل", change:"تعديل", fix:"تعديل",
    ضاعت:"ضياع", ضاع:"ضياع", راحت:"ضياع", طارت:"ضياع", اختفت:"ضياع", اختفى:"ضياع", gone:"ضياع", lost:"ضياع", missing:"ضياع",
    مزبوط:"مزبوط", صح:"مزبوط", غلط:"غلط", خطا:"غلط", wrong:"غلط", incorrect:"غلط",
    اشعار:"اشعار", اشعارات:"اشعار", تنبيه:"اشعار", تنبيهات:"اشعار", notification:"اشعار", notifications:"اشعار",
    باسورد:"كلمهسر", password:"كلمهسر", الباسورد:"كلمهسر", مرور:"كلمهسر", سر:"كلمهسر",
    ضريبه:"ضريبه", tax:"ضريبه", vat:"ضريبه",
    طابعه:"طابعه", طباعه:"طابعه", اطبع:"طابعه", print:"طابعه", printer:"طابعه",
    واتساب:"واتساب", whatsapp:"واتساب", واتس:"واتساب",
    تقرير:"تقارير", تقارير:"تقارير", report:"تقارير", reports:"تقارير",
    ربح:"ربح", ارباح:"ربح", ربحت:"ربح", profit:"ربح",
    مشروع:"مشروع", مشاريع:"مشروع", فرع:"مشروع", فروع:"مشروع", project:"مشروع", branch:"مشروع",
    تواصل:"تواصل", اتواصل:"تواصل", احكي:"تواصل", كلموني:"تواصل", contact:"تواصل", support:"تواصل", دعم:"تواصل",
    مشكله:"مشكله", مشاكل:"مشكله", problem:"مشكله", issue:"مشكله", error:"مشكله",
    اعمل:"يعمل", اسوي:"يعمل", سوي:"يعمل", نعمل:"يعمل", make:"يعمل", create:"يعمل",
    سجل:"تسجيل", اسجل:"تسجيل", سجلت:"تسجيل", record:"تسجيل", add:"اضافه", ضيف:"اضافه", اضيف:"اضافه", اضافه:"اضافه",
    امنه:"امان", امان:"امان", امن:"امان", خصوصيه:"امان", privacy:"امان", safe:"امان",
    اجازه:"اجازه", اجازات:"اجازه", leave:"اجازه", vacation:"اجازه",
    الغي:"حذف", الغاء:"حذف", الغيت:"حذف", cancel:"حذف", انمسح:"حذف", انمسحت:"حذف", انحذف:"حذف", انحذفت:"حذف",
    تاجر:"مورد", التاجر:"مورد", موزع:"مورد", الموزع:"مورد", تجار:"مورد",
    مشاهد:"مشاهد", يشوف:"مشاهد", يتفرج:"مشاهد", view:"مشاهد", viewer:"مشاهد",
    تنزيل:"تصدير", نزل:"تصدير", تصدير:"تصدير", صدر:"تصدير", export:"تصدير", download:"تصدير",
    تكرر:"متكرر", بتكرر:"متكرر", يتكرر:"متكرر", متكرر:"متكرر", مكرر:"متكرر", repeat:"متكرر", recurring:"متكرر",
    حفظ:"يحفظ", يحفظ:"يحفظ", بيحفظ:"يحفظ", بتنحفظ:"يحفظ", ينحفظ:"يحفظ", انحفظ:"يحفظ", بينحفظ:"يحفظ", save:"يحفظ", saving:"يحفظ",
    مرحبا:"مرحبا", اهلا:"مرحبا", هلا:"مرحبا", سلام:"مرحبا", hi:"مرحبا", hello:"مرحبا",
    نت:"انترنت", انترنت:"انترنت", internet:"انترنت", offline:"انترنت",
    فلوس:"مال", مصاري:"مال", money:"مال", كاش:"مال",
    جوال:"جوال", تلفون:"جوال", موبايل:"جوال", phone:"جوال",
  };
  const PRE = ["وبال","فبال","وال","بال","كال","فال","عال","لل","ال","و","ب","ل","ف","ك"];
  const SUF = ["تهم","اتهم","كم","هم","ها","نا","ات","ين","ون","يه","ته","ه","ي","ك"];
  const STOP = new Set(["بده","بدها","بدهم","عنا","عندنا","الي","لي","the","a","an","is","are","do","does","i","my","me","you","your","it","to","of","in","on","for","with","and","or","this","that","be","at","from","please","im","we","our","there","have","has","will",
    "في","من","على","عن","الى","الي","انا","انت","هو","هي","هل","اذا","لو","يا","مع","هاد","هذا","هذه","هاي","هيك","عشان","او","ولا","بس","كل","اشي","شي","عندي","عندك","فيه","الو","مش","ما","لا","اللي","يلي","دفتر","التطبيق","البرنامج","app","daftar"]);
  const QW = new Set(["ماذا","كيف","كم","لماذا","اين","اريد","يمكن"]);
  const norm = s => String(s||"").toLowerCase().replace(/[ً-ٰـ]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي")
    .replace(/[٠-٩]/g, d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/كلمه\s+(ال)?سر/g,"كلمهسر").replace(/[^\p{L}\p{N}\s]/gu," ").replace(/\s+/g," ").trim();
  function near(a,b){
    if(a===b) return 1; if(a.length<4 || b.length<4 || a[0]!==b[0] || Math.abs(a.length-b.length)>1) return 0;
    let d = 0; const n = Math.max(a.length,b.length);
    for(let i=0,j=0; i<a.length || j<b.length;){ if(a[i]===b[j]){ i++; j++; continue; } d++; if(d>1) return 0; if(a.length>b.length) i++; else if(b.length>a.length) j++; else { i++; j++; } }
    return d<=1 && n>=5 ? 0.8 : 0;
  }
  // bare words the guide knows: never cut a letter off these (كاشير is not ك + اشير)
  const VOC = new Set(Object.values(KW).join(" ").split(" ").map(w=>norm(w)).filter(w=>w.length>=4));
  const SYNK = Object.keys(SYN).filter(k=>k.length>=5);
  const AR = /[\u0600-\u06FF]/;
  function stem(w){
    if(SYN[w]) return SYN[w]; if(VOC.has(w)) return w; let x = w;
    if(AR.test(x)){
      for(const p of PRE) if(x.startsWith(p) && x.length-p.length>=3){ const y = x.slice(p.length); if(SYN[y]) return SYN[y]; if(VOC.has(y)) return y; x = y; break; }
      for(const s of SUF) if(x.endsWith(s) && x.length-s.length>=3){ const y = x.slice(0,-s.length); if(SYN[y]) return SYN[y]; if(VOC.has(y)) return y; x = y; break; }
    } else if(/^[a-z]+$/.test(x) && x.length>4) x = x.replace(/(ing|es|s)$/,"");
    if(SYN[x]) return SYN[x];
    if(x.length>=5){ const k = SYNK.find(k=>near(x,k)); if(k) return SYN[k]; }   // one-letter typos of known words
    return x;
  }
  const toks = s => norm(s).split(" ").filter(w=>w && !STOP.has(w)).map(stem).filter(w=>(w.length>1 || /\d/.test(w)) && !QW.has(w));
  const grams = s => { const t = " "+norm(s)+" ", g = new Set(); for(let i=0;i<t.length-2;i++) g.add(t.slice(i,i+3)); return g; };
  const DOCS = [], DF = new Map();
  KB.forEach((it,ix)=>it.q.forEach(q=>{ const w = new Set(toks(q)); DOCS.push({ix,w,g:grams(q)}); w.forEach(x=>DF.set(x,(DF.get(x)||0)+1)); }));
  const N = DOCS.length, idf = w => Math.log(1 + N/(DF.get(w)||0.5));
  const BAG = KB.map(it=>{ const m = new Map(), add = (s,wt)=>toks(s).forEach(w=>m.set(w, Math.max(m.get(w)||0, wt)));
    add(it.a.replace(/\[([^\]]+)\]\([^)]*\)/g,"$1"),0.4); add(KW[it.id]||"",1); it.q.forEach(q=>add(q,1)); return m; });
  const BDF = new Map(); BAG.forEach(m=>m.forEach((_,w)=>BDF.set(w,(BDF.get(w)||0)+1)));
  const bidf = w => Math.log(1 + KB.length/(BDF.get(w)||0.5));
  function match(text){
    const qw = [...new Set(toks(text))], qg = grams(text);
    if(!qw.length) return {best:null, top:[], score:0};
    const score = new Array(KB.length).fill(0);
    DOCS.forEach(d=>{
      let s = 0, tot = 0; d.w.forEach(w=>tot+=idf(w));
      qw.forEach(q=>{ let m = 0, bw = q; d.w.forEach(w=>{ const v = near(q,w); if(v>m){ m = v; bw = w; } }); if(m) s += m*idf(bw); });
      const cover = tot ? s/tot : 0, qcover = s/qw.reduce((a,q)=>a+idf(q),0);
      let inter = 0; qg.forEach(g=>{ if(d.g.has(g)) inter++; });
      const tri = inter/(qg.size + d.g.size - inter || 1), v = 0.3*cover + 0.55*qcover + 0.5*tri;
      if(v>score[d.ix]) score[d.ix] = v;
    });
    const qsum = qw.reduce((a,q)=>a+bidf(q),0) || 1;
    BAG.forEach((m,i)=>{ let s = 0; qw.forEach(q=>{ let best = m.get(q)||0; if(!best) m.forEach((wt,w)=>{ const v = near(q,w); if(v*wt>best) best = v*wt; }); s += best*bidf(q); });
      score[i] = 0.55*score[i] + 0.6*(s/qsum); });
    const ranked = score.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]);
    return { best: ranked[0][0]>=0.32 ? KB[ranked[0][1]] : null, score: ranked[0][0], top: ranked.slice(0,3).filter(r=>r[0]>0.14).map(r=>KB[r[1]]) };
  }
  const OFF = /(^|\s)(ال)?(طقس|مباراه|كوره|اغنيه|نكته|طبخه|طبخ|وصفه|سياسه|ذهب|بورصه|انتخابات|فيلم|مسلسل|weather|football|recipe|joke|movie|gold|bitcoin)(\s|$)/;
  function answer(text){
    const n = norm(text); if(!n) return null;
    if(OFF.test(n)) return {id:"off", miss:true, f:["invoice","attendance","team"]};
    const m = match(text);
    if(m.best) return {id:m.best.id, item:m.best, score:m.score, esc:!!m.best.esc, f:m.best.f||[]};
    return {id:null, miss:true, score:m.score, f:(m.top.length ? m.top.map(x=>x.id) : ["invoice","attendance","team"]).slice(0,3)};
  }
  const byId = id => KB.find(x=>x.id===id);
  return { KB, answer, byId, norm, toks };
})();

/* ---------- the "Ask" pane inside the support panel ---------- */
Object.assign(L, {
  botTab:["اسأل","Ask"], botTeamTab:["رسالة للفريق","Message the team"],
  botHello:["أهلاً! أنا مساعد دفتر 👋 اسألني بأي طريقة بتحكيها: كيف أعمل فاتورة؟ كيف أضيف محاسب؟ وين الضمان؟\nوإذا ما قدرت أساعدك، بوصّلك بفريق الدعم بضغطة.","Hi! I'm Daftar's assistant 👋 Ask me anything the way you'd say it: how do I make an invoice? add my accountant? social security?\nIf I can't help, I'll pass you to the support team in one tap."],
  botPh:["اكتب سؤالك…","Type your question…"], botAsk:["اسأل","Ask"],
  botMiss:["ما لقيت جواب أكيد لهالسؤال 🤔 جرّب تكتبه بطريقة ثانية، أو ابعته لفريق الدعم وبيردّوا عليك هون وبإشعار على تلفونك.","I couldn't find a sure answer to that 🤔 Try asking another way, or send it to the support team; they'll reply here and on your phone."],
  botOff:["أنا بجاوب عن دفتر بس 🙂 اسألني عن الفواتير، الدوام، الرواتب، أو أي إشي بالتطبيق.","I only answer about Daftar 🙂 Ask me about invoices, attendance, payroll, or anything in the app."],
  botMaybe:["يمكن قصدك:","Maybe you mean:"], botHelped:["انحلّت ✓","That helped ✓"], botToTeam:["احكي مع الفريق","Talk to the team"],
  botThanks:["تمام، بخدمتك 🌷","Great, glad to help 🌷"], botSendQ:["ابعت سؤالي للفريق","Send my question to the team"],
  botCarry:["رح نبعت محادثتك مع المساعد كمان، عشان الفريق يفهم بسرعة.","We'll include your chat with the assistant so the team gets it quickly."],
  demoNoTeam:["هاي نسخة تجريبية، فالرسائل ما بتوصل للفريق من هون. نزّل دفتر وسجّل، وبتقدر تحكي مع فريق الدعم مباشرة.","This is a demo, so messages don't reach the team from here. Get Daftar and sign up to talk to support directly."], demoGet:["نزّل دفتر","Get Daftar"],
  supPushAsk:["بدك يوصلك إشعار على تلفونك أول ما نرد؟","Want a notification on your phone when we reply?"], supPushOn:["شغّل الإشعارات","Turn on notifications"],
});
function botLink(href, label){ // only known pages and actions become buttons
  let m = /^#go:([a-z]+)(?:\/([a-z]+))?$/.exec(href);
  if(m && ["home","units","team","money"].includes(m[1])) return `<button type="button" class="chip-btn bot-go" data-act="botGo" data-id="${esc(m[1]+(m[2]?"/"+m[2]:""))}">${esc(label)}</button>`;
  m = /^#do:([A-Za-z]+)(?::([A-Za-z]+))?$/.exec(href);
  const ok = ["q","newInv","newExp","newInc","newVoucher","newParty","newItem","newUnit","smNew","labels","pos","items","settings","team","push","move","recurring","changePw","exportXls","exportAll","activity","appts","loySet","account","ssSheet","leave"];
  if(m && ok.includes(m[1]) && typeof A[m[1]]==="function" && CID) return `<button type="button" class="chip-btn bot-go" data-act="botDo" data-id="${esc(m[1]+(m[2]?":"+m[2]:""))}">${esc(label)}</button>`;
  return "";
}
function botText(s){ // escape, then **bold**, line breaks, and safe in-app buttons
  const units = (typeof tv==="function" ? tv("navUnits") : t("navUnits")).replace(/^ال/,"");
  s = String(s||"").replace(/\{units\}/g, units);
  const links = []; s = s.replace(/\[([^\]]+)\]\((#[^)\s]+)\)/g, (_,l,h)=>{ links.push(botLink(h,l)); return "\u0000"+(links.length-1)+"\u0000"; });
  let h = esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\n/g,"<br>");
  h = h.replace(/\u0000(\d+)\u0000/g, (_,i)=>links[+i]).replace(/(<br>)+$/,"");
  return h;
}
function botItemText(it){ return LANG==="en" ? it.e : it.a; }
function botLabel(id){ const it = HELP.byId(id); if(!it) return ""; return (LANG==="en" ? it.q.find(x=>/^[a-z]/i.test(x)) : it.q[0]) || it.q[0]; }
function botChips(ids){ return (ids||[]).filter(id=>HELP.byId(id)).slice(0,3).map(id=>`<button type="button" class="chip-btn" data-act="botAskId" data-id="${esc(id)}">${esc(botLabel(id))}</button>`).join(""); }
function botPane(){
  const c = S.chat; if(!c.bot) c.bot = [];
  const msgs = c.bot.map((m,i)=>{
    if(m.who==="me") return `<div class="bubble me">${esc(m.text)}</div>`;
    const last = i===c.bot.length-1;
    let h = `<div class="bubble ai">${botText(m.text)}</div>`;
    if(last && m.chips && m.chips.length) h += `<div class="sugg">${m.maybe?`<span class="sub">${t("botMaybe")}</span>`:""}${botChips(m.chips)}</div>`;
    if(last && m.ask) h += `<div class="bot-acts">${m.miss||m.esc?`<button type="button" class="btn sm primary" data-act="botEscalate">${icon("send")}${t(m.miss?"botSendQ":"botToTeam")}</button>`:`<button type="button" class="btn sm ghost" data-act="botHelped">${t("botHelped")}</button><button type="button" class="btn sm ghost" data-act="botEscalate">${t("botToTeam")}</button>`}</div>`;
    return h;
  }).join("");
  return `<div class="msgs" id="msgs">${msgs}</div>
    <form class="composer" id="botForm" autocomplete="off"><textarea id="botInput" rows="1" maxlength="300" placeholder="${esc(t("botPh"))}" aria-label="${esc(t("botPh"))}"></textarea><button class="send" type="submit" aria-label="${t("botAsk")}">${icon("send")}</button></form>`;
}
function botStart(){ const c = S.chat; if(!c.bot || !c.bot.length) c.bot = [{who:"bot", text:t("botHello"), chips:["invoice","attendance","team"]}]; }
function botAsk(text, id){
  text = String(text||"").trim().slice(0,300); if(!text) return;
  const c = S.chat; botStart(); c.bot.push({who:"me", text}); c.lastQ = text;
  const r = id ? {id, item:HELP.byId(id), esc:!!(HELP.byId(id)||{}).esc, f:(HELP.byId(id)||{}).f||[]} : HELP.answer(text);
  if(r && r.item) c.bot.push({who:"bot", text:botItemText(r.item), chips:r.f, ask:r.item.id!=="hi" && r.item.id!=="thanks", esc:r.esc, id:r.item.id});
  else c.bot.push({who:"bot", text:t(r && r.id==="off" ? "botOff" : "botMiss"), chips:r ? r.f : [], maybe:!!(r && r.f && r.f.length && r.id!=="off"), ask:true, miss:true});
  if(c.bot.length > 40) c.bot = c.bot.slice(-40);
  try{ (window.dtrack||function(){})(r && r.item ? "bot_hit" : "bot_miss"); }catch(e){}
  renderChat();
}
// what the team sees: the last few turns with the assistant, then the user's message
function botTranscript(){
  return (S.chat.bot||[]).slice(1).slice(-10).map(m=>({role:m.who==="me"?"user":"ai", text:String(m.text||"").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").slice(0,1500)}));
}
const pingPush = () => { try{ if(sb && sb.functions) sb.functions.invoke("push", {body:{mode:"ping"}}).catch(()=>{}); }catch(e){} };
function pushNudge(){ // after writing to the team: offer reply notifications once
  if(typeof pushOk!=="function" || !CID) return "";
  const ios = typeof isIOS==="function" && isIOS() && typeof isStandalone==="function" && !isStandalone();
  if(!ios && (!pushOk() || Notification.permission!=="default")) return "";
  if(lsGet("supPushAsked",0)) return "";
  return `<div class="alert info sup-push">${icon("bell")}<span>${ios ? t("pushIos") : t("supPushAsk")}</span>${ios?"":`<button type="button" class="btn sm primary" data-act="supPushOn">${t("supPushOn")}</button>`}</div>`;
}
Object.assign(A, {
  botAskId: id => botAsk(botLabel(id), id),
  botHelped: () => { const c = S.chat, m = c.bot && c.bot[c.bot.length-1]; if(m) m.ask = false; c.bot.push({who:"bot", text:t("botThanks")}); renderChat(); },
  botEscalate: () => { const c = S.chat; c.draft = c.lastQ || ""; c.carry = true; c.mode = CID ? "new" : "human"; c.tid = null; renderChat();
    setTimeout(()=>{ const i = document.getElementById(CID ? "nt_msg" : "h_msg"); if(i){ i.focus(); try{ i.setSelectionRange(i.value.length, i.value.length); }catch(e){} } }, 60); },
  botGo: id => { const [v, tab] = String(id).split("/"); closeChat(); closeSheet && closeSheet(); S.view = v; if(tab) S.btab = tab; render(); window.scrollTo(0,0); },
  botDo: id => { const [a, x] = String(id).split(":"); closeChat(); if(typeof A[a]==="function") A[a](x); },
  supPushOn: async () => { lsSet("supPushAsked",1); const ok = await pushEnable(); if(ok) toast(t("pushSaved")); renderChat(); },
});
document.addEventListener("submit", e=>{ if(e.target.id==="botForm"){ e.preventDefault(); const i = document.getElementById("botInput"), v = i.value; i.value = ""; botAsk(v); setTimeout(()=>{ const j = document.getElementById("botInput"); if(j) j.focus(); }, 30); } });
document.addEventListener("keydown", e=>{ if(e.target.id==="botInput" && e.key==="Enter" && !e.shiftKey){ e.preventDefault(); e.target.form.requestSubmit(); } });
// opened from a "the team replied" notification
(function(){ if(!/[?&]support=1/.test(location.search)) return; let n = 0;
  const tick = setInterval(()=>{ if(++n>120) return clearInterval(tick);
    if(typeof S!=="undefined" && S.screen==="app" && S.ready){ clearInterval(tick); try{ history.replaceState(null,"",location.pathname); }catch(e){} openChat("tickets"); markTicketsSeen(); } }, 250); })();
/* =====================================================================
   v16 growth: sign in with Google in one tap, and a first win in the first minute.
   - Google: works in the installed app too. On iPhone the Google page opens in its
     own window, so it hands the sign-in back through a one-time code (oauth_handoff)
     while the app waits; in a normal browser it simply comes back to the app.
   - First win: right after setup (and for any business that has nothing yet), one
     screen with the 3 things that make Daftar useful on day one.
   ===================================================================== */
Object.assign(L, {
  gGoogle:["المتابعة مع Google","Continue with Google"], gApple:["المتابعة مع Apple","Continue with Apple"], gOr:["أو بالإيميل","or with email"],
  gWait:["كمّل الدخول بالنافذة اللي فتحت، وبعدها ارجع لهون. رح ندخلك لحالنا.","Finish signing in on the page that opened, then come back here. We'll sign you in."],
  gCancel:["إلغاء","Cancel"], gFail:["ما زبط الدخول. جرّب مرة ثانية أو ادخل بالإيميل.","Sign-in didn't work. Try again or use email."],
  fwTitle:["خلّينا نسجّل أول إشي سوا","Let's record your first thing"],
  fwSub:["دقيقة وحدة، وبتشوف دفتر كيف بيحسبلك كل إشي لحاله.","One minute, and you'll see Daftar do the math for you."],
  fwExp:["سجّل مصروف","Record an expense"], fwExpS:["بنزين، مواد، أجار… أي إشي دفعته اليوم","Fuel, materials, rent… anything you paid today"],
  fwInv:["اعمل فاتورة بيع","Make a sales invoice"], fwInvS:["وابعتها للزبون واتساب","and send it on WhatsApp"],
  fwPos:["بيع من نقطة البيع","Sell from the point of sale"], fwPosS:["أسرع طريقة للمحل والمطعم","The fastest way for shops and restaurants"],
  fwUnit:["ضيف أول مشروع","Add your first project"], fwUnitS:["وكل مصاريفه ودخله وعماله بمكان واحد","with its costs, income and workers in one place"],
  fwStaff:["ضيف موظف","Add an employee"], fwStaffS:["وسجّل دوامه وراتبه","and track attendance and pay"],
  fwLater:["بعدين","Later"], defUnitProj:["عام","General"], defUnitBranch:["الفرع الرئيسي","Main branch"], fwHelp:["عندك سؤال؟ اسأل المساعد","Got a question? Ask the assistant"],
});

if(!ICON.check) ICON.check = '<path d="M5 12.5l4.5 4.5L19 7.5"/>';

/* ---------- Google ---------- */
let GOOGLE_ON = false, APPLE_ON = false, gPoll = null;
const gNonce = () => { const a = new Uint8Array(36); crypto.getRandomValues(a); return btoa(String.fromCharCode(...a)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""); };
(async function googleCheck(){   // show the button only once Google is switched on in Supabase
  try{
    if(window.DEMO_MODE || !C.SUPABASE_URL || !C.SUPABASE_ANON_KEY) return;
    const r = await fetch(C.SUPABASE_URL + "/auth/v1/settings", {headers:{apikey:C.SUPABASE_ANON_KEY}});
    const j = await r.json(); GOOGLE_ON = !!(j && j.external && j.external.google); APPLE_ON = !!(j && j.external && j.external.apple);
    if((GOOGLE_ON || APPLE_ON) && typeof S!=="undefined" && ["login","signup"].includes(S.screen)) render();
  }catch(e){}
})();
// each button shows only once its provider is switched on in Supabase, so nobody taps a button that can't work
function googleBlock(){
  if(!(GOOGLE_ON || APPLE_ON) || S.invite) return "";
  if(S.gWaiting) return `<div class="g-wait"><span class="spin" aria-hidden="true"></span><p>${t("gWait")}</p><button type="button" class="linkbtn" data-act="googleCancel">${t("gCancel")}</button></div>`;
  const apple = APPLE_ON ? `<button type="button" class="btn big sso-btn a-btn" data-act="oauth" data-id="apple"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.2.8c1.3 0 2.1-1.2 2.9-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.4-.9-2.4-3.9zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z"/></svg>${t("gApple")}</button>` : "";
  const google = GOOGLE_ON ? `<button type="button" class="btn big sso-btn g-btn" data-act="google"><svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>${t("gGoogle")}</button>` : "";
  return `<div class="sso">${apple}${google}</div><div class="or-line"><span>${t("gOr")}</span></div>`;
}
const _authView = authView;
authView = function(){   // add the Google button on top of the sign-in and sign-up cards
  let h = _authView();
  if(S.screen==="login" || S.screen==="signup"){
    const g = googleBlock();
    if(g) h = h.replace(/<form data-form="(login|signup)" class="aform" novalidate>/, m => g + m);
  }
  return h;
};
let gTaking = false;
async function googleTake(){
  const n = lsGet("oauthNonce",""), at = Number(lsGet("oauthAt",0)) || 0;
  if(!n || Date.now()-at > 5*60e3){ googleStop(); return; }
  if(gTaking) return; gTaking = true;   // one check at a time: the timer, coming back to the app and the closed sign-in sheet can all ask together
  try{
    const { data } = await sb.rpc("oauth_handoff_take", {p_nonce:n});
    if(data){
      googleStop(true);
      // never leave people on a spinner: if signing in hangs, say so and let them try again
      const res = await Promise.race([ sb.auth.refreshSession({refresh_token:data}), new Promise(ok => setTimeout(() => ok({error:new Error("timeout")}), 20000)) ]);
      if(res && res.error){ if(!(S.screen && !["login","signup"].includes(S.screen))){ S.authMsg = t("gFail"); S.authMsgType = "err"; render(); } }
      // signed in. Supabase reports this as a token refresh, not a sign-in, so nothing else would open the app: open it here
      else if(S.screen !== "app" && !RECOVERING) setTimeout(afterLogin, 0);
    }
  }catch(e){}
  finally{ gTaking = false; }
}
function googleStop(){ if(gPoll){ clearInterval(gPoll); gPoll = null; } S.gWaiting = false; lsSet("oauthNonce",""); if(["login","signup"].includes(S.screen)) render(); }
function googleWatch(){ if(gPoll) return; S.gWaiting = true; gPoll = setInterval(googleTake, 1500); googleTake(); }
document.addEventListener("visibilitychange", ()=>{ if(document.visibilityState==="visible" && lsGet("oauthNonce","")) googleTake(); });
// back from Google in the same window (normal browser, Android): pick the sign-in up right away
(function resume(n){ if(!lsGet("oauthNonce","") || Date.now()-(Number(lsGet("oauthAt",0))||0) > 5*60e3) return;
  if(typeof sb!=="undefined" && sb) googleWatch(); else if(n < 40) setTimeout(()=>resume(n+1), 250); })(0);
Object.assign(A, {
  google: (_, el) => A.oauth("google", el),
  oauth: async (prov, el) => {
    prov = prov === "apple" ? "apple" : "google";
    if(el) el.disabled = true;
    const n = gNonce(); lsSet("oauthNonce", n); lsSet("oauthAt", Date.now());
    try{
      const { data, error } = await sb.auth.signInWithOAuth({provider:prov, options:{
        redirectTo: location.origin + "/app/auth.html?n=" + n, skipBrowserRedirect:true, queryParams: prov==="google" ? {prompt:"select_account"} : {}}});
      if(error || !data || !data.url) throw error || new Error("no url");
      try{ (window.dtrack||function(){})(prov + "_start"); }catch(e){}
      // Only the installed app on iPhone needs a separate window (Google won't load inside it).
      // Android (Google Play app = Chrome), Windows and normal browsers go to Google in the same window and
      // come straight back signed in: one tap, pick the account, done. A separate window there signed in the
      // other window and left the app waiting, so people had to try twice.
      const iosApp = isStandalone() && (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform==="MacIntel" && navigator.maxTouchPoints>1));
      if(iosApp){ googleWatch(); render(); const w = window.open(data.url, "_blank"); if(!w) location.href = data.url; }
      else location.href = data.url;
    }catch(e){ googleStop(); S.authMsg = t("gFail"); S.authMsgType = "err"; render(); }
  },
  googleCancel: () => googleStop(),
});

/* ---------- first win ---------- */
function fwHasData(){ return ["expenses","income","invoices","staff","items","vouchers"].some(c => (S[c]||[]).length) || (S.units||[]).some(u => !u.auto && !u.demo); }
function fwOptions(){
  const ty = (COMPANY && COMPANY.settings && COMPANY.settings.type) || "other";
  const shopLike = /shop|retail|restaurant|cafe|market|pharm|bakery|salon/.test(ty), projLike = /contract|real|agency|tech|gamedev|marketing|events|consulting/.test(ty);
  const o = [["exp","q","exp","fwExp","fwExpS","wallet"], ["inv","newInv","sale","fwInv","fwInvS","file"]];
  if(shopLike) o.unshift(["pos","pos","","fwPos","fwPosS","pos"]);
  else if(projLike) o.push(["unit","newUnit","","fwUnit","fwUnitS","folder"]);
  else o.push(["staff","addStaff","","fwStaff","fwStaffS","users"]);
  return o.filter(x => typeof A[x[1]]==="function").slice(0,3);
}
function firstWinOpen(){
  const opts = fwOptions(); if(!opts.length) return;
  openSheet({title:t("fwTitle"), noSave:true, html:`<p class="sub">${t("fwSub")}</p><div class="fw-list">${opts.map(([k,act,id,l,s,ic])=>
    `<button type="button" class="fw-opt" data-act="fwGo" data-id="${esc(act+":"+id)}">${icon(ic)}<span><b>${t(l)}</b><small>${t(s)}</small></span></button>`).join("")}</div>
    <div class="fw-foot"><button type="button" class="linkbtn" data-act="fwHelp">${t("fwHelp")}</button><button type="button" class="linkbtn" data-act="fwLater">${t("fwLater")}</button></div>`});
  try{ (window.dtrack||function(){})("firstwin_open"); }catch(e){}
}
/* a business with no project/branch can't record an expense ("add a branch first") — a wall on day one.
   Give every new business one ready to use; they can rename it or add more later. */
let unitEnsured = false;
async function ensureFirstUnit(){
  if(unitEnsured || ROLE!=="owner" || window.DEMO_MODE) return; unitEnsured = true;
  if((S.units||[]).length) return;
  const ty = ST().type || "other", proj = /contract|real|agency|tech|gamedev|marketing|events|consulting/.test(ty);
  await createDoc("units", {name:t(proj ? "defUnitProj" : "defUnitBranch"), kind:ty, client:"", budget:0, location:"", status:"active", createdAt:Date.now(), startDate:today(), auto:true});
  render();
}
// once they make their own first project/branch, the ready-made one goes away if it was never used
let autoTidy = 0;
setInterval(async ()=>{
  if(typeof S==="undefined" || S.screen!=="app" || !S.ready || ROLE!=="owner" || Date.now()-autoTidy < 4000) return;
  const auto = (S.units||[]).find(u=>u.auto), mine = (S.units||[]).some(u=>!u.auto && !u.demo);
  if(!auto || !mine) return;
  const used = ["expenses","income","staff","attendance","payments","invoices","vouchers","trips"].some(c => (S[c]||[]).some(x => x.unitId===auto.id));
  autoTidy = Date.now();
  if(used){ await save("units", auto.id, {...strip(auto), auto:false}, true); return; }   // they use it: keep it for good
  await remove("units", auto.id); if(S.uid===auto.id) S.uid = null; render();
}, 2000);
let fwChecked = false;
setInterval(()=>{   // once per day, for a business that has nothing yet (new or came back empty)
  if(fwChecked || typeof S==="undefined" || S.screen!=="app" || !S.ready || !CID || window.DEMO_MODE) return;
  if(!["owner","member","manager","accountant"].includes(String(ROLE))) { fwChecked = true; return; }
  if(!unitEnsured && ROLE==="owner"){ ensureFirstUnit(); return; }
  if(document.getElementById("pushGate") && !document.getElementById("pushGate").hidden) return;   // after the notifications screen
  if(!document.getElementById("sheet").hidden || (S.chat && S.chat.open)) return;
  fwChecked = true;
  if(fwHasData()) return;
  const k = "fwShown_" + CID, d = today(); if(lsGet(k,"")===d) return; lsSet(k, d);
  firstWinOpen();
}, 1200);
Object.assign(A, {
  fwGo: id => { const [act, x] = String(id).split(":"); closeSheet(); try{ (window.dtrack||function(){})("firstwin_"+act); }catch(e){} setTimeout(()=>{ if(typeof A[act]==="function") A[act](x||undefined); }, 60); },
  fwLater: () => closeSheet(),
  fwHelp: () => { closeSheet(); openChat("ask"); },
});

/* =====================================================================
   v19 invite contest: "invite a friend and win".
   - Every business has a 6-letter invite code. Sharing opens WhatsApp with a ready
     message (link + code).
   - A new business is credited to whoever invited it: automatically from the link
     (?ref=CODE, same device), or by typing the code in its first 14 days.
   - A referral only counts once the new business confirmed its email and recorded
     3 things (server decides, see v19-invite.sql), so fake sign-ups don't count.
   ===================================================================== */
Object.assign(L, {
  ivTitle:["تحدّي دفتر 🏆","The Daftar challenge 🏆"],
  ivSub:["ادعِ أصحاب المحلات والمشاريع يسجّلوا بدفتر. اللي بيجيب أكثر شركات بيربح {p1}، والثاني بيربح {p2}.","Invite business owners to Daftar. Whoever brings the most businesses wins {p1}; second place wins {p2}."],
  ivEnds:["التحدي بيخلص {d}","The challenge ends {d}"],
  ivCount:["دعواتك المحسوبة: {v}","Your counted invites: {v}"], ivRank:["ترتيبك: {r} من {n}","Your rank: {r} of {n}"],
  ivPending:["{x} سجّلوا من دعوتك وبيستنّوا يكمّلوا","{x} signed up from your invite and still need to finish"],
  ivNone:["لسا ما حدا سجّل من دعوتك. ابعتها لأول واحد هلأ!","Nobody has joined from your invite yet. Send it to someone now!"],
  ivSend:["ادعِ على واتساب","Invite on WhatsApp"], ivMore:["التفاصيل","Details"],
  ivYourCode:["كود دعوتك","Your invite code"], ivCopy:["انسخ الكود","Copy code"], ivCopyLink:["انسخ الرابط","Copy link"],
  ivHow:["كيف بتنحسب الدعوة؟","How does an invite count?"],
  ivRule1:["صاحبك بيسجّل من رابطك، أو بيكتب كودك بعد ما يسجّل.","Your friend signs up from your link, or types your code after signing up."],
  ivRule2:["بتنحسب لما يأكّد إيميله ويسجّل 3 حركات (مصروف، دخل، فاتورة…).","It counts once they confirm their email and record 3 things (expense, income, invoice…)."],
  ivRule3:["الحسابات الوهمية ما بتنحسب. اللي بيجيب أكثر شركات حقيقية بيربح.","Fake accounts don't count. The most real businesses wins."],
  ivPrizes:["الجوائز","Prizes"], ivFirst:["الأول","1st"], ivSecond:["الثاني","2nd"],
  ivReferrer:["دلّك على دفتر: {x}","Invited you to Daftar: {x}"],
  ivClaimQ:["حدا دلّك على دفتر؟","Did someone invite you to Daftar?"], ivClaimBtn:["اكتب كوده","Enter their code"],
  ivClaimT:["كود الدعوة","Invite code"], ivClaimL:["اكتب كود صاحبك (6 حروف وأرقام)","Type your friend's code (6 letters and numbers)"],
  ivClaimSave:["أكّد","Confirm"], ivClaimed:["تمام! انحسبت دعوة لـ {x} 🎉","Done! Counted as {x}'s invite 🎉"],
  ivErrNotFound:["الكود مش صحيح. تأكّد منه وجرّب مرة ثانية.","That code isn't right. Check it and try again."],
  ivErrAlready:["إنت مسجّل أصلاً من دعوة.","You're already linked to an invite."], ivErrLate:["الكود بينكتب بأول 14 يوم بس.","Codes can only be entered in your first 14 days."],
  ivErrSelf:["ما بتقدر تكتب كودك إنت.","You can't use your own code."],
  ivMsg:["جرّبت تطبيق دفتر لحسابات الشغل، مجاني وعربي 👌 بيحسبلك المصاريف والربح والديون والرواتب من التلفون.\n\nنزّله من هون: {link}\n\nولما تسجّل، اكتب كود الدعوة: {code}",
         "I've been using Daftar for my business accounts. It's free and simple 👌 expenses, profit, debts and payroll from your phone.\n\nGet it here: {link}\n\nWhen you sign up, enter invite code: {code}"],
  madeWith:["اتعمل بدفتر، تطبيق حسابات مجاني","Made with Daftar, the free accounting app"],
  sentWith:["أُرسلت من دفتر، تطبيق حسابات مجاني · daftarapp.co","Sent with Daftar, the free accounting app · daftarapp.co"],
});
if(!ICON.copy) ICON.copy = '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>';
if(!ICON.trophy) ICON.trophy = '<path d="M8 4h8v5a4 4 0 0 1-8 0V4z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4"/>';

/* the code from an invite link is remembered on this device until it's used */
(function(){
  try{
    const u = new URL(location.href), r = (u.searchParams.get("ref")||"").replace(/[^A-Za-z0-9]/g,"").toUpperCase();
    if(r.length===6){ localStorage.setItem("dref", r); u.searchParams.delete("ref"); history.replaceState(null, "", u.pathname + (u.search||"") + u.hash); }
  }catch(e){}
})();

let IVS = null, invBusy = false, invFor = null;
async function invLoad(force){
  if(window.DEMO_MODE || !sb || !CID || invBusy) return;
  if(!force && IVS && invFor===CID) return;
  invBusy = true;
  try{
    const { data, error } = await sb.rpc("my_invite");
    if(!error && data){ IVS = data; invFor = CID; await invAutoClaim(); if(S.screen==="app" && S.view==="home" && overlaysClosed()) render(); }
  }catch(e){} finally { invBusy = false; }
}
async function invAutoClaim(){
  let r = null; try{ r = localStorage.getItem("dref"); }catch(e){}
  if(!r || !IVS) return;
  if(!IVS.can_claim || r===IVS.code){ try{ localStorage.removeItem("dref"); }catch(e){} return; }
  const { data } = await sb.rpc("claim_referrer", {p_code:r});
  try{ localStorage.removeItem("dref"); }catch(e){}
  if(data && data.ok){ IVS.referrer = data.name; IVS.can_claim = false; toast(t("ivClaimed",{x:data.name})); }
}
setInterval(()=>{ if(S.screen==="app" && S.ready && CID && (!IVS || invFor!==CID)) invLoad(); if(!CID){ IVS = null; invFor = null; } }, 2000);

const invLink = () => `${SITE}/app/?ref=${IVS.code}`;
const ivDate = d => { try{ return new Date(d).toLocaleDateString(LANG==="en"?"en-GB":"ar-JO-u-nu-latn", {day:"numeric", month:"long"}); }catch(e){ return ""; } };

function inviteHomeCard(){
  if(!IVS || !IVS.active) return "";
  const v = IVS.valid||0, pend = Math.max(0,(IVS.invited||0)-v);
  const stat = v ? `<b>${t("ivCount",{v})}</b>${IVS.rank?` · <span>${t("ivRank",{r:IVS.rank, n:IVS.participants})}</span>`:""}`
                 : `<span class="sub">${t("ivNone")}</span>`;
  const claim = IVS.can_claim && !IVS.referrer ? `<button type="button" class="linkbtn iv-claim" data-act="invClaim">${t("ivClaimQ")} <u>${t("ivClaimBtn")}</u></button>` : "";
  return `<div class="panel iv-card">
    <div class="iv-head"><span class="iv-ic">${icon("trophy")}</span><div class="col"><b class="iv-t">${t("ivTitle")}</b><span class="sub">${t("ivSub",{p1:esc(IVS.prize1||""), p2:esc(IVS.prize2||"")})}</span></div></div>
    <div class="iv-stat"><div>${stat}</div>${pend?`<span class="sub">${t("ivPending",{x:pend})}</span>`:""}</div>
    <div class="two"><button type="button" class="btn primary" data-act="invSend">${icon("send")}${t("ivSend")}</button><button type="button" class="btn" data-act="invInfo">${t("ivMore")}</button></div>
    ${claim}<span class="sub iv-ends">${t("ivEnds",{d:ivDate(IVS.ends)})}</span></div>`;
}

/* the home page shows the card right under the greeting */
{ const _viewHome = viewHome; viewHome = function(){
    const h = _viewHome.apply(this, arguments), card = inviteHomeCard();
    if(!card) return h;
    const i = h.indexOf('<div class="phead">'); if(i<0) return card + h;
    const j = h.indexOf("</div></div>", i); return j<0 ? card + h : h.slice(0, j+12) + card + h.slice(j+12);
  }; }

Object.assign(A, {
  invSend: () => { if(!IVS) return; try{ (window.dtrack||function(){})("invite_send"); }catch(e){} openWa(t("ivMsg",{link:invLink(), code:IVS.code})); },
  invCopyCode: (_, el) => IVS && copyText(IVS.code, el),
  invCopyLink: (_, el) => IVS && copyText(invLink(), el),
  invInfo: () => {
    if(!IVS) return;
    const pend = Math.max(0,(IVS.invited||0)-(IVS.valid||0));
    openSheet({ title:t("ivTitle"), noSave:true, html:`<div class="iv-sheet">
      <div class="iv-code"><span class="sub">${t("ivYourCode")}</span><b dir="ltr">${esc(IVS.code)}</b>
        <div class="two"><button type="button" class="btn" data-act="invCopyCode">${icon("copy")}${t("ivCopy")}</button><button type="button" class="btn" data-act="invCopyLink">${icon("copy")}${t("ivCopyLink")}</button></div></div>
      <button type="button" class="btn primary big" data-act="invSend">${icon("send")}${t("ivSend")}</button>
      <div class="iv-stat"><div>${IVS.valid?`<b>${t("ivCount",{v:IVS.valid})}</b>${IVS.rank?` · ${t("ivRank",{r:IVS.rank, n:IVS.participants})}`:""}`:`<span class="sub">${t("ivNone")}</span>`}</div>${pend?`<span class="sub">${t("ivPending",{x:pend})}</span>`:""}</div>
      <div><b>${t("ivPrizes")}</b><ul class="iv-list"><li>${t("ivFirst")}: ${esc(IVS.prize1||"")}</li><li>${t("ivSecond")}: ${esc(IVS.prize2||"")}</li></ul></div>
      <div><b>${t("ivHow")}</b><ul class="iv-list"><li>${t("ivRule1")}</li><li>${t("ivRule2")}</li><li>${t("ivRule3")}</li></ul></div>
      <span class="sub">${t("ivEnds",{d:ivDate(IVS.ends)})}</span>
      ${IVS.referrer?`<span class="sub">${t("ivReferrer",{x:esc(IVS.referrer)})}</span>`:""}
      ${IVS.can_claim && !IVS.referrer?`<button type="button" class="linkbtn iv-claim" data-act="invClaim">${t("ivClaimQ")} <u>${t("ivClaimBtn")}</u></button>`:""}</div>` });
  },
  invClaim: () => {
    openSheet({ title:t("ivClaimT"), saveLabel:t("ivClaimSave"),
      fields:[{name:"code", label:t("ivClaimL"), type:"text", required:true}],
      submit: async v => {
        const c = String(v.code||"").replace(/[^A-Za-z0-9]/g,"").toUpperCase();
        if(c.length!==6){ toast(t("ivErrNotFound")); return false; }
        const { data, error } = await sb.rpc("claim_referrer", {p_code:c});
        if(error || !data){ toast(t("eGeneric")); return false; }
        if(!data.ok){ toast(t({already:"ivErrAlready", too_late:"ivErrLate", self:"ivErrSelf"}[data.err]||"ivErrNotFound")); return data.err==="already"; }
        toast(t("ivClaimed",{x:data.name})); IVS.referrer = data.name; IVS.can_claim = false; invLoad(true); render(); return true;
      } });
    setTimeout(()=>{ const i = document.querySelector('#sheetBody [name="code"]'); if(i){ i.setAttribute("autocapitalize","characters"); i.setAttribute("dir","ltr"); i.setAttribute("maxlength","8"); i.focus(); } }, 90);
  },
});

/* =====================================================================
   v20 "Talk to Daftar": the owner says what happened ("اشتريت باطون بمية، وضل
   عندي ستين بلاطة"), Daftar understands it, answers out loud, shows exactly what
   it will record, and saves only after the owner confirms.
   - Hearing: the phone's own speech recognition; typing (or the keyboard's mic)
     when the phone doesn't offer it.
   - Understanding: the "voice" edge function (Claude). Speaking: the same function
     with a human voice (ElevenLabs); the phone's voice if that isn't available.
   ===================================================================== */
Object.assign(L, {
  vxTitle:["احكي مع دفتر","Talk to Daftar"], vxHint:["اكبس واحكي عادي، متل ما بتحكي مع محاسبك","Tap and talk, like you'd talk to your accountant"],
  vxEx:["مثلاً: «اشتريت باطون بمية دينار، وضل عندي ستين بلاطة»","e.g. “I bought concrete for 100, and I have 60 tiles left”"],
  vxListening:["عم بسمعك…","Listening…"], vxThinking:["لحظة، عم بفهم…","One moment…"], vxTapStop:["اكبس لما تخلص","Tap when you're done"],
  vxType:["أو اكتب هون","Or type here"], vxTypePh:["اكتب اللي صار… (أو اكبس مايك الكيبورد واحكي)","Type what happened… (or use your keyboard's mic)"],
  vxSend:["ابعت","Send"], vxConfirm:["أكّد وسجّل","Confirm and save"], vxCancel:["إلغاء","Cancel"], vxAgain:["احكي كمان","Talk again"],
  vxSaved:["تمام، سجّلتهم ✓ في إشي ثاني؟","Done, saved ✓ Anything else?"], vxCancelled:["تمام، لغيتها. شو بدك نسجّل؟","OK, cancelled. What should I record?"],
  vxBye:["تمام، أنا هون إذا احتجتني 👋","OK, I'm here if you need me 👋"], vxYou:["إنت","You"], vxSavedN:["انحفظ {n}","Saved {n}"], vxNothing:["ما فهمت شو أسجّل. جرّب تحكيها بطريقة ثانية.","I didn't catch anything to record. Try saying it another way."],
  vxLimit:["خلصت أوامرك الصوتية لليوم. بترجع بكرا 🙏","You've used today's voice requests. More tomorrow 🙏"],
  vxNotReady:["الميزة بتشتغل قريباً.","This is coming very soon."], vxNet:["ما زبط الاتصال. جرّب كمان مرة.","Couldn't connect. Try again."],
  vxNoMic:["المايك مش مسموح. اكتب بدلها، أو اكبس مايك الكيبورد.","The mic isn't allowed. Type instead, or use your keyboard's mic."],
  vxDemo:["بعد ما تسجّل حسابك، بتقدر تحكي مع دفتر وهو بيسجّل عنك.","Once you sign up, you can talk to Daftar and it records for you."],
  vxMute:["كتم الصوت","Mute"], vxUnmute:["شغّل الصوت","Unmute"],
  vxExp:["مصروف","Expense"], vxInc:["دخل","Income"], vxStockIn:["دخل للمخزون","Stock in"], vxStockOut:["طلع من المخزون","Stock out"], vxStockCount:["الموجود هلأ","On hand now"],
  vxAdv:["سلفة","Advance"], vxAtt:["دوام","Attendance"], vxPresent:["حاضرين","present"], vxAbsent:["غايبين","absent"], vxAll:["كل الموظفين","Everyone"],
  vxNewItem:["صنف جديد","new item"], vxNoStaff:["ما لقيت الموظف","Couldn't find that staff member"], vxNoAmount:["المبلغ ناقص","Amount missing"],
  vxProfit:["ربحك","Your profit"], vxSpent:["صرفت","You spent"], vxEarned:["دخلك","Your income"], vxWages:["الرواتب والدوام","Wages"],
  vxToday:["اليوم","today"], vxWeek:["آخر 7 أيام","the last 7 days"], vxMonth:["هالشهر","this month"], vxLastMonth:["الشهر الماضي","last month"],
});
if(!ICON.mic) ICON.mic = '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8.5 21h7"/>';
if(!ICON.vol) ICON.vol = '<path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>';
if(!ICON.volx) ICON.volx = '<path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="m16 9 6 6M22 9l-6 6"/>';

const VX = { open:false, state:"idle", rec:null, heard:"", rows:[], reply:"", audio:null, busy:false, turns:[], hist:[], hands:true, misses:0 };
const VX_YES = /^(آه|اه|أه|ايوا|ايوه|أيوا|أيوه|اكيد|أكيد|أكد|أكّد|اكد|تمام|ماشي|سجل|سجّل|سجلهم|سجّلهم|صح|مزبوط|yes|yeah|yep|ok|okay|sure|confirm)(?:\s|$)/i;
const VX_NO = /^(لا|لأ|لاء|الغي|ألغي|إلغاء|الغيها|ألغيها|بلاش|غلط|no|nope|cancel)(?:\s|$)/i;
const VX_BYE = /^(خلص|خلاص|يعطيك العافيه|يعطيك العافية|شكرا|شكراً|مع السلامه|مع السلامة|باي|bye|thanks|thank you|that's all)(?:\s|$)/i;
const vxMuted = () => { try{ return localStorage.getItem("vxMute")==="1"; }catch(e){ return false; } };
const vxSR = () => window.SpeechRecognition || window.webkitSpeechRecognition || null;
const vxNorm = s => String(s||"").toLowerCase().replace(/[ً-ْـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/(^|\s)ال/g,"$1").replace(/\s+/g," ").trim();

/* ---------- the floating mic button sits above the + button */
(function(){
  const b = document.createElement("button");
  b.id = "vxFab"; b.className = "vx-fab"; b.type = "button"; b.hidden = true;
  b.setAttribute("aria-label", t("vxTitle")); b.innerHTML = icon("mic");
  b.addEventListener("click", () => vxOpen());
  document.body.appendChild(b);
  const w = document.createElement("div");
  w.id = "vx"; w.className = "vx"; w.hidden = true; w.setAttribute("role","dialog"); w.setAttribute("aria-modal","true");
  document.body.appendChild(w);
  w.addEventListener("click", e => { const a = e.target.closest("[data-vx]"); if(a) vxAct(a.dataset.vx, a); });
  w.addEventListener("submit", e => { e.preventDefault(); const i = w.querySelector("#vxText"); const v = (i && i.value || "").trim(); if(v){ i.value = ""; vxSend(v); } });
  setInterval(()=>{ const fab = document.getElementById("fab"); b.hidden = !(fab && !fab.hidden && S.screen==="app") || VX.open; b.setAttribute("aria-label", t("vxTitle")); }, 600);
})();

function vxRender(){
  const w = document.getElementById("vx"); if(!w) return;
  const st = VX.state, listening = st==="listening", thinking = st==="thinking";
  const saveRows = VX.rows.filter(r=>r.kind!=="ask");
  const rows = VX.rows.length ? `<div class="vx-rows">${VX.rows.map((r,i)=>`
      <label class="vx-row ${r.ok?"":"bad"}"><input type="checkbox" data-vx="tog" data-i="${i}" ${r.on?"checked":""} ${r.ok&&r.kind!=="ask"?"":"disabled hidden"}>
        <span class="vx-k">${esc(r.tag)}</span><span class="vx-l">${r.label}</span>${r.note?`<span class="sub">${esc(r.note)}</span>`:""}</label>`).join("")}</div>` : "";
  const sub = listening ? t("vxListening") : thinking ? t("vxThinking") : (!VX.reply && !VX.heard) ? t("vxHint") : "";
  w.innerHTML = `<div class="vx-card">
    <div class="vx-top"><button type="button" class="iconbtn" data-vx="mute" aria-label="${vxMuted()?t("vxUnmute"):t("vxMute")}">${icon(vxMuted()?"volx":"vol")}</button>
      <b>${t("vxTitle")}</b><button type="button" class="iconbtn" data-vx="close" aria-label="${t("close")}">${icon("x")}</button></div>
    <button type="button" class="vx-orb ${listening?"on":""} ${thinking?"busy":""}" data-vx="mic" aria-label="${listening?t("vxTapStop"):t("vxTitle")}">${thinking?'<span class="spin"></span>':icon("mic")}</button>
    <p class="vx-sub" aria-live="polite">${sub}${listening?` · <span class="sub">${t("vxTapStop")}</span>`:""}</p>
    ${VX.turns.length ? `<div class="vx-chat" id="vxChat">${VX.turns.slice(-8).map(x=>`<p class="vx-b ${x.me?"me":"dx"}">${esc(x.text)}</p>`).join("")}${listening && VX.heard ? `<p class="vx-b me live">${esc(VX.heard)}</p>` : ""}</div>`
      : (listening && VX.heard ? `<p class="vx-heard">«${esc(VX.heard)}»</p>` : `<p class="vx-ex sub">${t("vxEx")}</p>`)}
    ${rows}
    ${saveRows.some(r=>r.ok) && (st==="review" || (st==="listening" && VX.prev==="review")) ? `<div class="two"><button type="button" class="btn primary" data-vx="confirm">${icon("check")}${t("vxConfirm")}</button><button type="button" class="btn" data-vx="reset">${t("vxCancel")}</button></div>` : ""}
    ${st==="done" || (st==="review" && !saveRows.some(r=>r.ok)) ? `<button type="button" class="btn" data-vx="mic">${icon("mic")}${t("vxAgain")}</button>` : ""}
    <form class="vx-type" autocomplete="off"><label class="sub" for="vxText">${t("vxType")}</label>
      <div class="vx-tr"><input id="vxText" type="text" maxlength="400" placeholder="${t("vxTypePh")}" ${thinking?"disabled":""}><button type="submit" class="btn" ${thinking?"disabled":""}>${icon("send")}<span class="sr">${t("vxSend")}</span></button></div></form>
  </div>`;
  const ch = document.getElementById("vxChat"); if(ch) ch.scrollTop = ch.scrollHeight;
}
function vxTurn(me, text){ if(!text) return; VX.turns.push({me, text}); VX.hist.push({role: me ? "user" : "assistant", text}); if(VX.hist.length>12) VX.hist = VX.hist.slice(-12); }

function vxOpen(){
  VX.open = true; VX.state = "idle"; VX.rows = []; VX.reply = ""; VX.heard = ""; VX.turns = []; VX.hist = []; VX.misses = 0;
  try{ (window.dtrack||function(){})("voice_open"); }catch(e){}
  vxUnlockAudio();
  document.getElementById("vx").hidden = false; document.body.classList.add("vx-open");
  vxRender();
  if(window.DEMO_MODE){ VX.reply = t("vxDemo"); vxTurn(false, VX.reply); VX.state = "done"; vxRender(); return; }
  if(vxSR()) vxListen();
}
function vxClose(){
  vxStopListening(); try{ speechSynthesis.cancel(); }catch(e){} if(VX.audio){ try{ VX.audio.pause(); }catch(e){} }
  VX.open = false; document.getElementById("vx").hidden = true; document.body.classList.remove("vx-open");
}
/* iOS only lets a page play sound it started from a tap: start a silent sound on the tap, reuse the player later */
function vxUnlockAudio(){
  try{ if(!VX.audio){ VX.audio = new Audio(); VX.audio.preload = "auto"; }
    VX.audio.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA="; const p = VX.audio.play(); if(p && p.catch) p.catch(()=>{}); }catch(e){}
}

function vxListen(){
  const SR = vxSR(); if(!SR){ const i = document.getElementById("vxText"); if(i) i.focus(); return; }
  vxStopListening();
  const r = new SR(); VX.rec = r;
  r.lang = LANG==="en" ? "en-US" : "ar-JO"; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
  let finalText = "";
  r.onresult = e => { let s = ""; finalText = ""; for(let k=0;k<e.results.length;k++){ s += e.results[k][0].transcript; if(e.results[k].isFinal) finalText += e.results[k][0].transcript; } VX.heard = s.trim(); vxRender(); };
  const back = VX.state==="review" ? "review" : "idle";
  r.onerror = e => { VX.rec = null; if(e && (e.error==="not-allowed" || e.error==="service-not-allowed")){ VX.hands = false; VX.reply = t("vxNoMic"); vxTurn(false, VX.reply); VX.state = "done"; vxRender(); } };
  r.onend = () => { if(VX.rec!==r) return; VX.rec = null; const txt = (finalText || VX.heard || "").trim();
    if(txt && VX.state==="listening"){ VX.misses = 0; vxSend(txt); }
    else if(VX.state==="listening"){ VX.misses++; VX.state = back; vxRender(); } };
  VX.prev = back; VX.state = "listening"; VX.heard = ""; vxRender();
  try{ r.start(); }catch(e){ VX.state = "idle"; vxRender(); }
}
function vxStopListening(){ if(VX.rec){ const r = VX.rec; try{ r.stop(); }catch(e){} } }

async function vxCall(body){
  const { data } = await sb.auth.getSession(); const tok = data && data.session && data.session.access_token;
  if(!tok) throw new Error("auth");
  return fetch(`${C.SUPABASE_URL}/functions/v1/voice`, { method:"POST", headers:{ apikey:C.SUPABASE_ANON_KEY, Authorization:"Bearer "+tok, "Content-Type":"application/json" }, body:JSON.stringify(body) });
}
function vxContext(){
  const u = vxDefaultUnit(), un = u && unitById(u);
  return { today:today(), lang:LANG, currency:curName(),
    units: activeUnits().slice(0,40).map(x=>({id:x.id, name:x.name})),
    staff: S.staff.filter(s=>s.active!==false).slice(0,80).map(s=>({id:s.id, name:s.name})),
    items: (S.items||[]).filter(i=>!i.service && !i.archived).slice(0,150).map(i=>({id:i.id, name:i.name})),
    cats: { exp: unitCats(un,"exp").map(p=>({id:p[0], label:cat(p)})), inc: unitCats(un,"inc").map(p=>({id:p[0], label:cat(p)})) } };
}
async function vxSend(text){
  if(VX.busy) return; vxStopListening();
  const pending = (VX.prev==="review" || VX.state==="review") && VX.rows.some(r=>r.kind!=="ask" && r.ok && r.on);
  const clean = String(text).trim().replace(/[.!؟?،,]+$/,"");
  vxTurn(true, clean); VX.heard = "";
  if(pending && VX_YES.test(clean) && clean.split(/\s+/).length<=4) return vxConfirm();
  if(pending && VX_NO.test(clean) && clean.split(/\s+/).length<=4){ VX.rows = []; VX.reply = t("vxCancelled"); vxTurn(false, VX.reply); VX.state = "done"; vxRender(); vxSay(VX.reply); return; }
  if(VX_BYE.test(clean) && clean.split(/\s+/).length<=4){ VX.rows = []; VX.reply = t("vxBye"); vxTurn(false, VX.reply); VX.state = "done"; VX.hands = false; vxRender(); await vxSay(VX.reply); return; }
  VX.busy = true; VX.state = "thinking"; VX.reply = ""; VX.rows = []; vxRender();
  try{
    (window.dtrack||function(){})("voice_ask");
    const r = await vxCall({ mode:"ask", text:clean, ctx:vxContext(), history:VX.hist.slice(0,-1).slice(-6) });
    const j = await r.json().catch(()=>({}));
    if(!r.ok){ VX.reply = j.err==="limit" ? t("vxLimit") : j.err==="not_ready" ? t("vxNotReady") : t("vxNet"); vxTurn(false, VX.reply); VX.hands = VX.hands && j.err!=="limit" && j.err!=="not_ready"; VX.state = "done"; vxRender(); return; }
    VX.rows = (j.actions||[]).map(vxRow).filter(Boolean);
    const asks = VX.rows.filter(x=>x.kind==="ask"), saves = VX.rows.filter(x=>x.kind!=="ask" && x.ok);
    VX.reply = asks.length && !saves.length ? asks.map(a=>a.answer).join(" ") : (j.reply || (VX.rows.length ? "" : t("vxNothing")));
    if(!VX.rows.length && !j.reply) VX.reply = t("vxNothing");
    vxTurn(false, VX.reply);
    VX.state = saves.length ? "review" : "done"; vxRender(); VX.busy = false; vxSay(VX.reply);
  }catch(e){ VX.reply = t("vxNet"); vxTurn(false, VX.reply); VX.state = "done"; vxRender(); }
  finally{ VX.busy = false; }
}

/* ---------- turning one understood action into a row the owner can check */
function vxDefaultUnit(){
  if(S.view==="unit" && unitById(S.uid) && unitById(S.uid).status!=="closed") return S.uid;
  const a = activeUnits(); return a.length ? a[0].id : "";
}
const vxDate = d => validDate(d) ? d : today();
const vxDateTxt = d => d===today() ? "" : ` · ${d}`;
function vxRow(a){
  if(!a || typeof a!=="object") return null;
  const amt = Math.round(num(a.amount)*1000)/1000, date = vxDate(a.date);
  const multi = activeUnits().length > 1;
  const unitId = (a.unit && unitById(a.unit) && unitById(a.unit).status!=="closed") ? a.unit : vxDefaultUnit();
  const uname = multi && unitById(unitId) ? ` · ${esc(unitById(unitId).name)}` : "";
  if(a.type==="expense" || a.type==="income"){
    const kind = a.type==="expense" ? "exp" : "inc", u = unitById(unitId), list = unitCats(u, kind);
    const category = list.some(p=>p[0]===a.category) ? a.category : (list[list.length-1]||[""])[0];
    const desc = String(a.desc||"").slice(0,160);
    return { kind:a.type, on:amt>0, ok:amt>0, tag:t(kind==="exp"?"vxExp":"vxInc"),
      label:`${esc(desc || catLabel(category))} · <b class="num">${esc(moneyTxt(amt))}</b>${uname}${vxDateTxt(date)}`, note: amt>0 ? "" : t("vxNoAmount"),
      run: async () => { let uid = unitId; if(!unitById(uid) && typeof ensureFirstUnit==="function"){ await ensureFirstUnit(); uid = vxDefaultUnit(); } if(!unitById(uid)) return false;
        const base = {createdAt:Date.now(), unitId:uid, category, amount:amt, date, time:"", payBy:"cash", files:[], voice:true};
        return save(kind==="exp"?"expenses":"income", null, kind==="exp" ? {...base, item:desc, supplier:"", invNo:""} : {...base, note:desc}, true); } };
  }
  if(a.type==="stock"){
    const q = Math.round(num(a.qty)*1000)/1000, mode = ["in","out","count"].includes(a.mode) ? a.mode : "in";
    const items = (S.items||[]).filter(i=>!i.service);
    const it = items.find(i=>i.id===a.item_id) || items.find(i=>vxNorm(i.name)===vxNorm(a.item)) || items.find(i=>vxNorm(a.item) && (vxNorm(i.name).includes(vxNorm(a.item)) || vxNorm(a.item).includes(vxNorm(i.name))));
    const name = it ? it.name : String(a.item||"").slice(0,120);
    const ok = !!name && (mode==="count" ? q>=0 : q>0);
    const tag = mode==="count" ? t("vxStockCount") : mode==="out" ? t("vxStockOut") : t("vxStockIn");
    return { kind:"stock", on:ok, ok, tag, label:`${esc(name)} · <b class="num">${fmt(q)}</b>${it?"":` <span class="sub">(${t("vxNewItem")})</span>`}`,
      run: async () => {
        let item = it;
        if(!item){ const id = newId(); const d = {name, price:0, cost:0, tax:0, unit:"", openQty: mode==="out" ? 0 : q, openDate:date, createdAt:Date.now()};
          if(!await save("items", id, d, true)) return false; if(mode!=="out") return true; item = {...d, id}; }
        const now = qtyOf(item.id, MAIN_STORE);
        const data = mode==="count" ? {type:"count", itemId:item.id, qty:Math.round((q-now)*1000)/1000, storeId:MAIN_STORE, counted:q} : {type:"adjust", itemId:item.id, qty: mode==="out" ? -q : q, storeId:MAIN_STORE};
        if(mode==="count" && !data.qty) return true;
        return save("stockmoves", null, {...data, date, note:"", createdAt:Date.now(), voice:true}, true); } };
  }
  if(a.type==="advance"){
    const s = staffById((a.staff_ids||[])[0]);
    const ok = !!s && amt>0;
    return { kind:"advance", on:ok, ok, tag:t("vxAdv"), label:`${esc(s ? s.name : "؟")} · <b class="num">${esc(moneyTxt(amt))}</b>${vxDateTxt(date)}`, note: !s ? t("vxNoStaff") : amt>0 ? "" : t("vxNoAmount"),
      run: () => save("payments", null, {createdAt:Date.now(), staffId:s.id, unitId:s.unitId||unitId, kind:"advance", amount:amt, date, note:String(a.desc||"").slice(0,160), voice:true}, true) };
  }
  if(a.type==="attendance"){
    const act = S.staff.filter(s=>s.active!==false);
    const list = a.all_staff ? act : (a.staff_ids||[]).map(staffById).filter(s=>s && s.active!==false);
    const st = a.status==="absent" ? "absent" : "present";
    return { kind:"attendance", on:list.length>0, ok:list.length>0, tag:t("vxAtt"),
      label:`${a.all_staff ? t("vxAll") : esc(list.map(s=>s.name).join("، ") || "؟")} · ${t(st==="absent"?"vxAbsent":"vxPresent")}${vxDateTxt(date)}`, note: list.length ? "" : t("vxNoStaff"),
      run: async () => { let ok = true; for(const s of list){ ok = (await attSave(s.id, date, st)) && ok; } return ok; } };
  }
  if(a.type==="ask"){
    const td = today(); const per = a.period || "month";
    const [x, y] = per==="today" ? [td, td] : per==="week" ? [iso(new Date(parseD(td).getTime()-6*864e5)), td] : per==="last_month" ? [addMonths(monthStartOf(td),-1), monthEnd(addMonths(monthStartOf(td),-1))] : [monthStartOf(td), td];
    const T = companyTotals(x, y), pl = t({today:"vxToday", week:"vxWeek", month:"vxMonth", last_month:"vxLastMonth"}[per]||"vxMonth");
    const m = a.metric || "profit";
    const val = m==="expenses" ? T.exp+T.lab : m==="income" ? T.inc : m==="salaries" ? T.lab : T.profit;
    const head = t({profit:"vxProfit", expenses:"vxSpent", income:"vxEarned", salaries:"vxWages"}[m]||"vxProfit");
    const answer = m==="profit" ? `${head} ${pl}: ${moneyTxt(Math.round(val))}. ${t("vxEarned")} ${moneyTxt(Math.round(T.inc))}، ${t("vxSpent")} ${moneyTxt(Math.round(T.exp+T.lab))}.` : `${head} ${pl}: ${moneyTxt(Math.round(val))}.`;
    return { kind:"ask", on:false, ok:true, tag:head, label:`<b class="num">${esc(moneyTxt(Math.round(val)))}</b> · ${esc(pl)}`, answer };
  }
  return null;
}

async function vxConfirm(){
  if(VX.busy) return; VX.busy = true;
  const todo = VX.rows.filter(r=>r.kind!=="ask" && r.ok && r.on);
  let n = 0;
  for(const r of todo){ try{ if(await r.run()) n++; }catch(e){} }
  VX.busy = false;
  try{ (window.dtrack||function(){})("voice_saved"); }catch(e){}
  render();
  VX.rows = []; VX.reply = n ? t("vxSaved") : t("eSave"); vxTurn(false, VX.reply); VX.state = "done"; vxRender();
  if(n){ toast(t("vxSavedN",{n})); try{ navigator.vibrate && navigator.vibrate(12); }catch(e){} } vxSay(VX.reply);
}

function vxAct(a, el){
  if(a==="close") return vxClose();
  if(a==="mic"){ vxUnlockAudio(); VX.hands = true; VX.misses = 0; if(VX.state==="listening"){ VX.hands = false; return vxStopListening(); } if(window.DEMO_MODE) return; if(vxSR()) return vxListen(); const i = document.getElementById("vxText"); if(i) i.focus(); return; }
  if(a==="tog"){ const r = VX.rows[Number(el.dataset.i)]; if(r) r.on = el.checked; return; }
  if(a==="confirm") return vxConfirm();
  if(a==="reset"){ VX.rows = []; VX.reply = t("vxCancelled"); vxTurn(false, VX.reply); VX.heard = ""; VX.state = "done"; vxRender(); vxSay(VX.reply); return; }
  if(a==="mute"){ try{ localStorage.setItem("vxMute", vxMuted() ? "0" : "1"); }catch(e){} if(vxMuted()){ try{ speechSynthesis.cancel(); }catch(e){} if(VX.audio) try{ VX.audio.pause(); }catch(e){} } vxRender(); }
}

/* ---------- speaking: the human voice from the server, the phone's own voice if that fails */
async function vxSay(text){
  await vxSpeak(text);
  if(VX.open && VX.hands && vxSR() && !VX.busy && VX.misses < 2 && (VX.state==="review" || VX.state==="done") && !window.DEMO_MODE) vxListen();
}
async function vxSpeak(text){
  if(!text || vxMuted() || !VX.open) return;
  try{
    if(window.DEMO_MODE) throw 0;
    const r = await vxCall({ mode:"tts", text });
    if(!r.ok) throw 0;
    const blob = await r.blob(); if(!blob.size) throw 0;
    if(!VX.open || vxMuted()) return;
    const url = URL.createObjectURL(blob); const au = VX.audio || (VX.audio = new Audio());
    au.src = url;
    await new Promise(res => { const done = () => { au.onended = au.onerror = null; URL.revokeObjectURL(url); res(); };
      au.onended = done; au.onerror = done; const p = au.play(); if(p && p.catch) p.catch(done); setTimeout(done, 20000); });
  }catch(e){ await vxSpeakLocal(text); }
}
function vxSpeakLocal(text){
  return new Promise(res => { try{
    if(!("speechSynthesis" in window)) return res();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text), lang = LANG==="en" ? "en" : "ar";
    const v = speechSynthesis.getVoices().find(x=>x.lang && x.lang.toLowerCase().startsWith(lang));
    if(v) u.voice = v; u.lang = v ? v.lang : (lang==="ar" ? "ar-SA" : "en-US"); u.rate = 1;
    u.onend = u.onerror = () => res(); setTimeout(res, 15000);
    speechSynthesis.speak(u);
  }catch(e){ res(); } });
}
document.addEventListener("keydown", e => { if(e.key==="Escape" && VX.open) vxClose(); });

/* =====================================================================
   v21 feels like an app, every page has its own buttons.
   - The team page leads with "add a worker" (and an advance), never hidden behind +.
   - The + button does what makes sense on each page (team: add a worker; projects:
     new project), and its label says so.
   - Native touches: pages slide in, taps press in, sheets have a grab handle and
     close with a swipe down, light haptics on Android.
   ===================================================================== */
Object.assign(L, {
  nvAddWorker:["ضيف موظف","Add worker"], nvNoTeam:["ما في {staffs} لهلأ","No {staffs} yet"], nvAdvance:["سلفة","Advance"], nvPickUnit:["على أي {unit}؟","Which {unit}?"],
  nvTeamEmpty:["ضيف أول موظف، وبعدها بتسجّل دوامه وسلفه وراتبه من هون.","Add your first worker, then record their days, advances and pay from here."],
  nvNoUnitFirst:["أول إشي اعمل {unit}، وبعدها ضيف الموظفين.","Create a {unit} first, then add workers."],
});

/* put buttons in a page's header without touching how the page is built */
function nvHeadActions(h, html){
  const i = h.indexOf('<div class="phead">'); if(i<0) return h;
  const c = h.indexOf('<div class="col">', i); const e = c<0 ? -1 : h.indexOf("</div>", c);
  if(e<0) return h;
  return h.slice(0, e+6) + html + h.slice(e+6);
}
function nvTeamAdd(){
  const us = activeUnits();
  if(!us.length){ toast(tv("nvNoUnitFirst")); A.newUnit && A.newUnit(); return; }
  if(us.length===1){ S.uid = us[0].id; staffForm(); return; }
  openSheet({ title:tv("nvPickUnit"), noSave:true, html:`<div class="list">${us.map(u=>`<button type="button" class="row" data-act="nvTeamAddIn" data-id="${esc(u.id)}"><span class="tx-ic">${icon(KP(u).icon)}</span><div class="m"><b>${esc(u.name)}</b><span class="sub">${unitStaff(u.id).length} · ${esc(term("staff",true))}</span></div>${icon(LANG==="en"?"chevE":"chevS")}</button>`).join("")}</div>` });
}
Object.assign(A, {
  nvTeamAdd: () => nvTeamAdd(),
  nvTeamAddIn: id => { closeSheet(); S.uid = id; setTimeout(()=>staffForm(), 60); },
});

{ const _viewTeam = viewTeam; viewTeam = function(){
    let h = _viewTeam.apply(this, arguments);
    const has = S.staff.some(s=>s.active!==false);
    h = nvHeadActions(h, `<div class="hbtns">${has?`<button class="btn" data-act="q" data-id="adv">${icon("wallet")}${t("nvAdvance")}</button>`:""}<button class="btn primary" data-act="nvTeamAdd">${icon("plus")}${t("nvAddWorker")}</button></div>`);
    if(!has) h = h.replace(/<div class="panel empty">([\s\S]*?)<\/div>$/, `<div class="panel empty">${icon("users","big")}<b>${tv("nvNoTeam")}</b><span>${t("nvTeamEmpty")}</span><button class="btn primary" data-act="nvTeamAdd">${icon("plus")}${t("nvAddWorker")}</button></div>`);
    return h;
  }; }

/* the + button follows the page */
function nvFab(){
  const fab = document.getElementById("fab"); if(!fab) return;
  const v = S.view, map = { team:["nvTeamAdd", t("nvAddWorker"), "users"], units:["newUnit", tv("newUnit").replace(/^\+\s*/,""), "plus"] };
  const m = map[v];
  fab.dataset.act = m ? m[0] : "quick";
  fab.setAttribute("aria-label", m ? m[1] : t("whatAdd"));
  fab.classList.toggle("ctx", !!m);
  if(!activeUnits().length && S.screen==="app" && S.ready && (v==="units" || v==="home")){ fab.hidden = false; fab.dataset.act = "newUnit"; fab.setAttribute("aria-label", tv("newUnit").replace(/^\+\s*/,"")); }
}

/* pages slide in when you move between them */
let nvLastView = null;
{ const _render = render; render = function(){
    const r = _render.apply(this, arguments);
    try{
      nvFab();
      const key = S.screen + ":" + S.view + ":" + (S.view==="unit" ? S.uid : "");
      if(key!==nvLastView){ const w = document.querySelector("#app .wrap"); if(w && nvLastView!==null){ w.classList.remove("vin"); void w.offsetWidth; w.classList.add("vin"); } nvLastView = key; }
    }catch(e){}
    return r;
  }; }

/* sheets: grab handle + swipe down to close */
(function(){
  const panel = document.getElementById("sheetForm"); if(!panel) return;
  let y0 = null, dy = 0, drag = false;
  panel.addEventListener("touchstart", e => { if(panel.scrollTop>0 || e.touches.length!==1) { y0 = null; return; } const r = panel.getBoundingClientRect(); y0 = e.touches[0].clientY; drag = (y0 - r.top) < 90; dy = 0; }, {passive:true});
  panel.addEventListener("touchmove", e => { if(y0===null || !drag) return; dy = Math.max(0, e.touches[0].clientY - y0); panel.style.transform = dy ? `translateY(${dy}px)` : ""; panel.style.transition = "none"; }, {passive:true});
  panel.addEventListener("touchend", () => { if(y0===null) return; panel.style.transition = ""; if(drag && dy>110){ panel.style.transform = ""; closeSheet(); } else panel.style.transform = ""; y0 = null; drag = false; dy = 0; });
})();

/* a light tap feel on Android when a main button is pressed */
document.addEventListener("click", e => { const b = e.target.closest(".btn.primary, .nav-i, .fab, .vx-fab, .qtile"); if(b) try{ navigator.vibrate && navigator.vibrate(6); }catch(x){} }, true);

/* =====================================================================
   v22 Talking with Daftar feels like a phone call.
   - Hearing: the phone records while you talk and stops by itself when you go quiet
     (no tap needed). The words are written out on the server (Groq Whisper), which
     hears Jordanian Arabic much better than the phone. Phones without recording fall
     back to the phone's own speech recognition.
   - One trip: the recording goes up, and the written words, the understood records
     and Daftar's spoken answer come back together.
   - Speaking: a real voice from the server; the phone's voice if that isn't available.
   - Tap the circle any time: while Daftar talks it stops and listens; while you talk it
     sends now. It never gets stuck: every step has a time limit and a way back.
   ===================================================================== */
Object.assign(L, {
  vxNotHeard:["ما سمعتك منيح، احكيها كمان مرة.","I didn't catch that, say it again."],
  vxHear:["اسمع الرد","Play the reply"], vxReplay:["عيدها","Say it again"], vxSpeakNow:["عم بسمعك…","Listening…"], vxAuto:["لما تسكت بفهم لحالي","I'll take it when you pause"], vxTapSpeak:["اكبس عشان تقاطعه","Tap to interrupt"], vxSpeaking:["دفتر بيحكي…","Daftar is talking…"],
});

const vxListenSR = vxListen;            // the phone's own recognition, kept as the fallback
const VR = { stream:null, ctx:null, mr:null, chunks:[], iv:null, t0:0, spoke:false, sent:false, cache:new Map() };
const vrCan = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder && (window.AudioContext||window.webkitAudioContext));
const vrMime = () => { for(const m of ["audio/webm;codecs=opus","audio/mp4","audio/webm","audio/ogg;codecs=opus"]) try{ if(MediaRecorder.isTypeSupported(m)) return m; }catch(e){} return ""; };
const vxShort = s => String(s).trim().split(/\s+/).length <= 4;

function vrCtx(){ try{ if(!VR.ctx) VR.ctx = new (window.AudioContext||window.webkitAudioContext)(); if(VR.ctx.state==="suspended") VR.ctx.resume(); }catch(e){} return VR.ctx; }
function vrRelease(){ try{ if(VR.stream) VR.stream.getTracks().forEach(t=>t.stop()); }catch(e){} VR.stream = null; }
function vrStopLoop(){ if(VR.iv){ clearInterval(VR.iv); VR.iv = null; } const o = document.querySelector(".vx-orb"); if(o) o.style.removeProperty("--lv"); }

/* taps unlock sound on iPhone: the player, the audio engine and the phone's voice */
{ const _u = vxUnlockAudio; vxUnlockAudio = function(){ _u(); vrCtx(); try{ if("speechSynthesis" in window && !VR.ttsUnlocked){ const u = new SpeechSynthesisUtterance(" "); u.volume = 0; speechSynthesis.speak(u); VR.ttsUnlocked = true; } }catch(e){} }; }

vxStopListening = function(send){
  if(VX.rec){ try{ VX.rec.stop(); }catch(e){} }
  if(VR.mr && VR.mr.state!=="inactive"){ VR.sent = !!send; try{ VR.mr.stop(); }catch(e){ vrRelease(); } }
  vrStopLoop();
};
function vxStopAll(){
  VX.sayN = (VX.sayN||0) + 1;   // any answer still on its way stays quiet
  try{ speechSynthesis.cancel(); }catch(e){}
  if(VX.audio){ try{ VX.audio.pause(); if(VX.audioDone) VX.audioDone(); }catch(e){} }
  VX.speaking = false;
}

vxListen = async function(){
  if(VX.noRec || !vrCan() || window.DEMO_MODE) return vxListenSR();
  if(VX.state==="thinking") return;
  vxStopListening(false); vxStopAll(); VX.needTap = false; VX.tapUrl = "";
  const back = VX.state==="review" ? "review" : VX.state==="listening" ? (VX.prev||"idle") : "idle";
  VX.prev = back; VX.state = "listening"; VX.heard = ""; vxRender();
  let stream;
  try{ stream = await navigator.mediaDevices.getUserMedia({ audio:{ echoCancellation:true, noiseSuppression:true, autoGainControl:true } }); }
  catch(e){
    if(e && (e.name==="NotAllowedError" || e.name==="SecurityError")){ VX.hands = false; VX.reply = t("vxNoMic"); vxTurn(false, VX.reply); VX.state = "done"; vxRender(); return; }
    VX.noRec = true; return vxListenSR();
  }
  if(!VX.open || VX.state!=="listening"){ stream.getTracks().forEach(t=>t.stop()); return; }
  VR.stream = stream; VR.chunks = []; VR.spoke = false; VR.sent = true; VR.t0 = Date.now();
  let mr; const mime = vrMime();
  try{ mr = mime ? new MediaRecorder(stream, { mimeType:mime, audioBitsPerSecond:32000 }) : new MediaRecorder(stream); }
  catch(e){ vrRelease(); VX.noRec = true; return vxListenSR(); }
  VR.mr = mr;
  mr.ondataavailable = e => { if(e.data && e.data.size) VR.chunks.push(e.data); };
  mr.onstop = () => {
    vrStopLoop(); vrRelease(); if(VR.mr!==mr) return; VR.mr = null;
    const blob = new Blob(VR.chunks, { type:(mr.mimeType||mime||"audio/webm") });
    if(!VX.open) return;
    if(VR.sent && VR.spoke && blob.size > 1200){ VX.misses = 0; vxSendAudio(blob); }
    else if(VX.state==="listening"){ VX.misses++; VX.state = back; vxRender(); }
  };
  try{ mr.start(250); }catch(e){ vrRelease(); VX.noRec = true; return vxListenSR(); }
  vxRender();

  /* stop by itself: after you talk and then go quiet for a moment */
  try{
    /* listen to the voice band only (≈ 250–3800 Hz), so a fan, a generator or traffic doesn't count as talking */
    const ctx = vrCtx(), src = ctx.createMediaStreamSource(stream), an = ctx.createAnalyser();
    const hp = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter();
    hp.type = "highpass"; hp.frequency.value = 250; lp.type = "lowpass"; lp.frequency.value = 3800;
    src.connect(hp); hp.connect(lp); lp.connect(an);
    an.fftSize = 1024; const buf = new Float32Array(an.fftSize);
    let floor = 0, n = 0, loud = 0, lastLoud = 0;
    VR.iv = setInterval(() => {
      if(!VR.mr){ vrStopLoop(); return; }
      an.getFloatTimeDomainData(buf); let s = 0; for(let i=0;i<buf.length;i++) s += buf[i]*buf[i];
      const rms = Math.sqrt(s/buf.length), now = Date.now(), el = now - VR.t0;
      if(el < 300){ floor = (floor*n + rms)/(++n); return; }
      const thr = Math.max(0.01, floor*3);
      if(rms > thr){ if(++loud >= 4){ VR.spoke = true; lastLoud = now; } }
      else { loud = 0; if(!VR.spoke) floor = floor*0.96 + rms*0.04; }   // the room's own noise, kept up to date until you talk
      const o = document.querySelector(".vx-orb"); if(o) o.style.setProperty("--lv", Math.min(1, rms/(thr*4)).toFixed(2));
      if(VR.spoke && now - lastLoud > 1150) return vxStopListening(true);   // done talking
      if(!VR.spoke && el > 8000) return vxStopListening(false);            // nobody spoke
      if(el > 25000) return vxStopListening(true);                         // long enough
    }, 50);
  }catch(e){ /* no level meter: the owner taps when done, and 25s is the cap */ VR.spoke = true; setTimeout(()=>{ if(VR.mr===mr) vxStopListening(true); }, 25000); }
};

function vxB64(blob){ return new Promise((res, rej) => { const f = new FileReader(); f.onload = () => res(String(f.result).split(",")[1]||""); f.onerror = rej; f.readAsDataURL(blob); }); }
async function vxSendAudio(blob){
  if(VX.busy) return;
  VX.busy = true; VX.state = "thinking"; VX.reply = ""; VX.rows = []; vxRender();
  const pending = VX.prev==="review" && VX.lastRows && VX.lastRows.some(r=>r.kind!=="ask" && r.ok && r.on);
  try{
    (window.dtrack||function(){})("voice_talk");
    const audio = await vxB64(blob);
    const ctl = new AbortController(); const to = setTimeout(()=>ctl.abort(), 30000);
    const r = await vxCall({ mode:"talk", audio, mime:blob.type, ctx:vxContext(), history:VX.hist.slice(-6), speak:!vxMuted(), pending, last:vxLastSaid() }, ctl.signal);
    clearTimeout(to);
    const j = await r.json().catch(()=>({}));
    if(!r.ok){
      VX.busy = false;
      if(j.err==="not_ready"){ VX.noRec = true; VX.state = VX.prev||"idle"; if(VX.prev==="review") VX.rows = VX.lastRows||[]; vxRender(); return vxListenSR(); }
      VX.reply = j.err==="limit" ? t("vxLimit") : t("vxNet"); vxTurn(false, VX.reply); VX.hands = VX.hands && j.err!=="limit"; VX.state = "done"; vxRender(); return;
    }
    const heard = String(j.heard||"").trim().replace(/[.!؟?،,]+$/,"");
    if(!heard){ VX.busy = false; VX.misses++; if(VX.prev==="review"){ VX.rows = VX.lastRows||[]; VX.state = "review"; } else VX.state = "done"; VX.reply = t("vxNotHeard"); vxRender(); return vxSay(VX.reply); }
    VX.misses = 0;
    if(j.skip || (vxShort(heard) && (VX_YES.test(heard) || VX_NO.test(heard) || VX_BYE.test(heard)))){
      VX.busy = false; if(VX.prev==="review"){ VX.rows = VX.lastRows||[]; VX.state = "review"; } return vxSend(heard);   // yes / no / bye: handled here, no thinking needed
    }
    vxTurn(true, heard);
    vxApply(j);
  }catch(e){ VX.busy = false; VX.reply = t("vxNet"); vxTurn(false, VX.reply); VX.state = "done"; vxRender(); }
  finally{ VX.busy = false; }
}

/* the answer: rows to check, what Daftar says, and its voice when it came along */
function vxApply(j){
  VX.rows = (j.actions||[]).map(vxRow).filter(Boolean);
  const asks = VX.rows.filter(x=>x.kind==="ask"), saves = VX.rows.filter(x=>x.kind!=="ask" && x.ok);
  let audio = j.audio || "";
  if(asks.length && !saves.length){ VX.reply = asks.map(a=>a.answer).join(" "); audio = ""; }
  else VX.reply = j.reply || (VX.rows.length ? "" : t("vxNothing"));
  if(!VX.rows.length && !j.reply){ VX.reply = t("vxNothing"); audio = ""; }
  vxTurn(false, VX.reply);
  VX.lastRows = VX.rows;
  VX.state = saves.length ? "review" : "done"; VX.busy = false; vxRender(); vxSay(VX.reply, audio ? { b64:audio, type:j.audio_type||"audio/wav" } : "");
}

/* typed messages take the same road back */
vxSend = async function(text){
  if(VX.busy) return; vxStopListening(false);
  const pending = (VX.prev==="review" || VX.state==="review") && VX.rows.some(r=>r.kind!=="ask" && r.ok && r.on);
  const clean = String(text).trim().replace(/[.!؟?،,]+$/,"");
  if(!clean) return;
  vxTurn(true, clean); VX.heard = "";
  if(pending && VX_YES.test(clean) && vxShort(clean)) return vxConfirm();
  if(pending && VX_NO.test(clean) && vxShort(clean)){ VX.rows = []; VX.lastRows = []; VX.reply = t("vxCancelled"); vxTurn(false, VX.reply); VX.state = "done"; vxRender(); vxSay(VX.reply); return; }
  if(VX_BYE.test(clean) && vxShort(clean)){ VX.rows = []; VX.reply = t("vxBye"); vxTurn(false, VX.reply); VX.state = "done"; VX.hands = false; vxRender(); await vxSay(VX.reply); return; }
  VX.busy = true; VX.state = "thinking"; VX.reply = ""; VX.rows = []; vxRender();
  try{
    (window.dtrack||function(){})("voice_ask");
    const ctl = new AbortController(); const to = setTimeout(()=>ctl.abort(), 30000);
    const r = await vxCall({ mode:"ask", text:clean, ctx:vxContext(), history:VX.hist.slice(0,-1).slice(-6), speak:!vxMuted() }, ctl.signal);
    clearTimeout(to);
    const j = await r.json().catch(()=>({}));
    if(!r.ok){ VX.busy = false; VX.reply = j.err==="limit" ? t("vxLimit") : j.err==="not_ready" ? t("vxNotReady") : t("vxNet"); vxTurn(false, VX.reply); VX.hands = VX.hands && j.err!=="limit" && j.err!=="not_ready"; VX.state = "done"; vxRender(); return; }
    vxApply(j);
  }catch(e){ VX.busy = false; VX.reply = t("vxNet"); vxTurn(false, VX.reply); VX.state = "done"; vxRender(); }
  finally{ VX.busy = false; }
};

vxCall = async function(body, signal){
  const { data } = await sb.auth.getSession(); const tok = data && data.session && data.session.access_token;
  if(!tok) throw new Error("auth");
  return fetch(`${C.SUPABASE_URL}/functions/v1/voice`, { method:"POST", signal, headers:{ apikey:C.SUPABASE_ANON_KEY, Authorization:"Bearer "+tok, "Content-Type":"application/json" }, body:JSON.stringify(body) });
};

/* speaking, then listening again by itself (like a call) */
vxSay = async function(text, audio){
  const id = VX.sayN = (VX.sayN||0) + 1;
  VX.needTap = false; VX.tapUrl = "";
  if(VX.audioDone) VX.audioDone();
  VX.speaking = true; vxRender();
  await vxSpeak(text, audio, id);
  if(id!==VX.sayN) return;          // something newer took over (a tap, a new answer)
  VX.speaking = false;
  if(!VX.open) return;
  vxRender();
  if(VX.needTap) return;            // waiting for «اسمع الرد»
  if(VX.hands && !VX.busy && VX.misses < 2 && (VX.state==="review" || VX.state==="done") && !window.DEMO_MODE && (vrCan() || vxSR())) vxListen();
};
function vxLastSaid(){ for(let i=VX.hist.length-1;i>=0;i--) if(VX.hist[i].role==="assistant") return String(VX.hist[i].text||"").slice(0,200); return ""; }
/* the voice comes back as text (base64); a blob URL plays everywhere, a long data: URL doesn't */
function vxAudioUrl(b64, type){
  try{ const bin = atob(b64), u = new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i] = bin.charCodeAt(i);
    return URL.createObjectURL(new Blob([u], { type:type||"audio/wav" })); }catch(e){ return ""; }
}
/* resolves "ok", "fail" (can't play this) or "blocked" (the phone wants a tap first) */
function vxPlay(src){
  return new Promise(res => {
    const au = VX.audio || (VX.audio = new Audio());
    let fin = false; const done = r => { if(fin) return; fin = true; au.onended = au.onerror = null; VX.audioDone = null; res(r); };
    VX.audioDone = () => done("ok");
    au.onended = () => done("ok"); au.onerror = () => done("fail"); au.src = src; au.volume = 1;
    const p = au.play(); if(p && p.catch) p.catch(e => done(e && e.name==="NotAllowedError" ? "blocked" : "fail"));
    setTimeout(() => done("ok"), 25000);
  });
}
vxSpeak = async function(text, audio, id){
  if(!text || vxMuted() || !VX.open) return;
  try{
    if(window.DEMO_MODE) throw 0;
    let url = "";
    if(audio && typeof audio==="object"){ url = vxAudioUrl(audio.b64, audio.type); }
    else if(audio){ url = audio; }
    else if(VR.cache.has(text)){ url = VR.cache.get(text); }
    else if(!VX.noTts){
      const ctl = new AbortController(); const to = setTimeout(()=>ctl.abort(), 12000);
      const r = await vxCall({ mode:"tts", text }, ctl.signal); clearTimeout(to);
      if(r.status===503){ VX.noTts = true; throw 0; }
      if(!r.ok) throw 0;
      const blob = await r.blob(); if(!blob.size) throw 0;
      url = URL.createObjectURL(blob);
      if(text.length < 80 && VR.cache.size < 20) VR.cache.set(text, url);
    } else throw 0;
    if(!VX.open || vxMuted() || (id && id!==VX.sayN)) return;
    if(!url) throw 0;
    VX.lastUrl = url;
    const how = await vxPlay(url);
    if(how==="blocked"){ VX.tapUrl = url; VX.needTap = true; return; }           // shows «اسمع الرد»: one tap and it plays
    if(how==="fail" && VX.open && !vxMuted() && !(id && id!==VX.sayN)) await vxSpeakLocal(text);   // the phone couldn't play it: use its own voice
  }catch(e){ if(VX.open && !vxMuted() && !(id && id!==VX.sayN)) await vxSpeakLocal(text); }
};
vxSpeakLocal = function(text){
  return new Promise(res => { try{
    if(!("speechSynthesis" in window)) return res();
    speechSynthesis.cancel();
    const go = () => {
      const u = new SpeechSynthesisUtterance(String(text).replace(/[✓👋🙏🎉]/g,"")), lang = LANG==="en" ? "en" : "ar";
      const vs = speechSynthesis.getVoices().filter(x=>x.lang && x.lang.toLowerCase().replace("_","-").startsWith(lang));
      const pref = lang==="ar" ? ["ar-jo","ar-sa","ar-ae","ar-eg","ar"] : ["en-us","en-gb","en"];
      const score = x => { const l = x.lang.toLowerCase().replace("_","-"); let sc = 10 - Math.max(0, pref.findIndex(p=>l.startsWith(p))); if(/natural|neural|premium|enhanced|google/i.test(x.name)) sc += 5; if(x.localService) sc += 1; return sc; };
      const v = vs.sort((a,b)=>score(b)-score(a))[0];
      if(v) u.voice = v; u.lang = v ? v.lang : (lang==="ar" ? "ar-SA" : "en-US"); u.rate = 1.02;
      let fin = false; const done = () => { if(fin) return; fin = true; VX.audioDone = null; res(); };
      VX.audioDone = done; u.onend = u.onerror = done; setTimeout(done, Math.min(20000, 2500 + String(text).length*90));
      speechSynthesis.speak(u);
    };
    if(speechSynthesis.getVoices().length) go(); else { let ran = false; const once = () => { if(!ran){ ran = true; go(); } }; speechSynthesis.onvoiceschanged = once; setTimeout(once, 600); }
  }catch(e){ res(); } });
};

/* the circle: while Daftar talks, tap to cut in; while you talk, tap to send now */
{ const _act = vxAct; vxAct = function(a, el){
    if(a==="mic"){
      vxUnlockAudio(); VX.hands = true; VX.misses = 0;
      if(window.DEMO_MODE) return;
      if(VX.state==="thinking") return;
      if(VX.state==="listening"){ if(VR.mr){ if(VR.spoke) return vxStopListening(true); VX.hands = false; return vxStopListening(false); } VX.hands = false; return vxStopListening(); }
      if(VX.speaking) vxStopAll();
      if(vrCan() || vxSR()) return vxListen();
      const i = document.getElementById("vxText"); if(i) i.focus(); return;
    }
    if(a==="hear" || a==="replay"){
      const url = a==="hear" ? VX.tapUrl : VX.lastUrl; VX.needTap = false; VX.tapUrl = "";
      if(!url) return vxRender();
      vxStopListening(false);
      const id = VX.sayN = (VX.sayN||0) + 1; VX.speaking = true; vxRender();
      vxPlay(url).then(() => { if(id!==VX.sayN || !VX.open) return; VX.speaking = false; vxRender();
        if(a==="hear" && VX.hands && !VX.busy && (VX.state==="review" || VX.state==="done")) vxListen(); });
      return;
    }
    if(a==="confirm" || a==="reset"){ vxStopListening(false); vxStopAll(); }
    return _act(a, el);
  }; }

vxOpen = function(){
  VX.open = true; VX.state = "idle"; VX.rows = []; VX.lastRows = []; VX.reply = ""; VX.heard = ""; VX.turns = []; VX.hist = []; VX.misses = 0; VX.hands = true; VX.busy = false; VX.lastUrl = ""; VX.needTap = false;
  try{ (window.dtrack||function(){})("voice_open"); }catch(e){}
  vxUnlockAudio();
  document.getElementById("vx").hidden = false; document.body.classList.add("vx-open");
  vxRender();
  if(window.DEMO_MODE){ VX.reply = t("vxDemo"); vxTurn(false, VX.reply); VX.state = "done"; vxRender(); return; }
  if(vrCan() || vxSR()) vxListen();
};
vxClose = function(){
  vxStopListening(false); vxStopAll(); vrRelease();
  VX.open = false; VX.busy = false; VX.state = "idle"; document.getElementById("vx").hidden = true; document.body.classList.remove("vx-open");
};

/* show "Daftar is talking" and the hint to cut in */
{ const _r = vxRender; vxRender = function(){
    _r();
    const w = document.getElementById("vx"); if(!w || !VX.open) return;
    const sub = w.querySelector(".vx-sub"), orb = w.querySelector(".vx-orb");
    if(VX.speaking && VX.state!=="listening" && VX.state!=="thinking"){
      if(sub) sub.innerHTML = `${t("vxSpeaking")} · <span class="sub">${t("vxTapSpeak")}</span>`;
      if(orb){ orb.classList.add("talk"); orb.innerHTML = icon("vol"); }
    }
    if(VX.state==="listening" && VR.mr && sub) sub.innerHTML = `${t("vxSpeakNow")} · <span class="sub">${t("vxAuto")}</span>`;
    /* the phone blocked the sound: one tap plays it. Otherwise a small «say it again» */
    if(sub && (VX.state==="review" || VX.state==="done") && !VX.speaking){
      if(VX.needTap && VX.tapUrl) sub.insertAdjacentHTML("afterend", `<button type="button" class="btn primary vx-hear" data-vx="hear">${icon("vol")}${t("vxHear")}</button>`);
      else if(VX.lastUrl && !vxMuted()) sub.insertAdjacentHTML("afterend", `<button type="button" class="vx-again" data-vx="replay">${icon("vol")}${t("vxReplay")}</button>`);
    }
  }; }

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

/* =====================================================================
   v24 notifications open the right place.
   A notification carries a link: /app/?voice=1 opens «احكي مع دفتر», /app/?support=1
   opens the support messages. Works when the app was closed (the link opens it) and
   when it was already open (the service worker tells the open window).
   ===================================================================== */
let NQ_GO = null;
(function(){
  try{ const q = new URLSearchParams(location.search);
    if(q.has("voice")) NQ_GO = "voice"; else if(q.has("support")) NQ_GO = "support"; else if(q.has("snap")) NQ_GO = "snap";
    if(NQ_GO){ q.delete("voice"); q.delete("support"); q.delete("snap"); const s = q.toString(); history.replaceState(null, "", location.pathname + (s ? "?"+s : "") + location.hash); }
  }catch(e){}
})();
function nqRun(){
  if(!NQ_GO || typeof S==="undefined" || S.screen!=="app" || !S.ready) return;
  const go = NQ_GO; NQ_GO = null;
  setTimeout(()=>{
    if(go==="voice" && typeof vxOpen==="function") vxOpen();
    else if(go==="support" && typeof openChat==="function") openChat("tickets");
    else if(go==="snap" && A.snap) A.snap();
  }, 400);
}
{ const _render = render; render = function(){ const r = _render.apply(this, arguments); try{ nqRun(); }catch(e){} return r; }; }
try{ navigator.serviceWorker && navigator.serviceWorker.addEventListener("message", e => {
  const d = e.data || {}; if(d.type!=="daftar-open" || typeof d.url!=="string") return;
  try{ const q = new URL(d.url, location.origin).searchParams; NQ_GO = q.has("voice") ? "voice" : q.has("support") ? "support" : q.has("snap") ? "snap" : null;
    if(NQ_GO==="support" && typeof checkTickets==="function") checkTickets(); nqRun(); }catch(x){}
}); }catch(e){}

/* =====================================================================
   v24 Daftar sees and does more.
   - «صوّر»: a photo of a receipt, a supplier bill, a sales invoice or a cheque → Daftar
     reads it and opens the right form already filled in, with the photo attached.
     Nothing is saved until the owner taps save.
   - The voice understands customers and suppliers: «قبضت من أبو أحمد مية»,
     «دفعت لأبو خالد ميتين»، «بعت لأبو أحمد بمية على الحساب», a cheque by voice,
     and questions like «شو صار اليوم؟» and «مين إلي عنده مصاري؟».
   ===================================================================== */
Object.assign(L, {
  phT:["صوّر ودفتر بيقرأ","Snap it, Daftar reads it"], phSub:["فاتورة، وصل، فاتورة مورّد أو شيك. دفتر بيقرأها وبيعبّيلك كل إشي، وإنت بتأكد.","A receipt, a supplier bill or a cheque. Daftar reads it and fills everything in; you confirm."],
  phCam:["صوّر هلأ","Take a photo"], phGal:["اختار من الصور","Choose a photo"], phReading:["عم بقرأ الصورة…","Reading the photo…"],
  phOther:["ما عرفت شو هاي الصورة. صوّر فاتورة أو وصل أو شيك، وخلي الكتابة واضحة.","I couldn't tell what this is. Snap a receipt, bill or cheque with the text clear."],
  phFail:["ما زبطت قراءة الصورة. جرّب صورة أوضح، أو عبّي الفورم بإيدك.","Couldn't read the photo. Try a clearer one, or fill the form yourself."],
  phDemo:["بالنسخة التجريبية الصور ما بتنقرأ. اعمل حساب ببلاش وجرّبها.","Photos aren't read in the demo. Create a free account to try it."],
  phNoUnit:["أول إشي اعمل {unit}، وبعدها صوّر.","Create a {unit} first, then snap."],
  phOnCheque:["على الشيك: {x}","On the cheque: {x}"], phCheck:["تأكد من الأرقام قبل ما تحفظ.","Check the numbers before saving."],
  phFl_amount_mismatch:["الرقم والكتابة على الشيك مش متطابقين، فحطّيت المبلغ المكتوب بالحروف. تأكد منه.","The figures and the words on the cheque don't match, so I used the amount in words. Check it."],
  phFl_amount_words_unread:["ما قدرت أقرأ المبلغ بالحروف، تأكد من الرقم.","Couldn't read the amount in words; check the figure."],
  phFl_amount_missing:["ما قدرت أقرأ المبلغ، اكتبه بإيدك.","Couldn't read the amount; type it in."],
  phFl_date_missing:["ما قدرت أقرأ تاريخ الاستحقاق، تأكد منه.","Couldn't read the due date; check it."],
  phFl_number_missing:["ما قدرت أقرأ رقم الشيك.","Couldn't read the cheque number."],
  phFl_other_currency:["العملة {c} وعملة شركتك {m}. المبلغ انحط متل ما هو مكتوب، حوّله إذا لازم.","This is in {c} and your company uses {m}. The amount is as written; convert it if needed."],
  phBank:["البنك","Bank"], phCur:["العملة","Currency"], phWords:["بالحروف","In words"],
  phTile:["صوّر","Snap"], phTileSub:["فاتورة أو شيك","Bill or cheque"],
  vxRec:["قبض","Received"], vxPayP:["دفع","Paid"], vxSale:["فاتورة بيع","Sale"], vxNewParty:["جديد","new"], vxNoParty:["مين؟","Who?"],
  vxChq:["شيك","cheque"], vxSummary:["ملخص","Summary"], vxOwedMe:["إلك عند الناس","Owed to you"], vxIOwe:["عليك للموردين","You owe"],
  vxSumTxt:["{p}: دخلك {i}، مصاريفك {e}، {r} {x}.","{p}: in {i}, out {e}, {r} {x}."],
  vxOwedTxt:["إلك عند الناس {x}{w}.","People owe you {x}{w}."], vxIOweTxt:["عليك للموردين {x}{w}.","You owe suppliers {x}{w}."], vxTop:[" — أكثرهم {n}"," — most: {n}"],
});

/* ---------- the voice knows your customers and suppliers ---------- */
{ const _ctx = vxContext; vxContext = function(){ const c = _ctx.apply(this, arguments);
    c.parties = (S.parties||[]).filter(p=>!p.archived && !p.walkIn).slice(0,150).map(p=>({id:p.id, name:p.name}));
    c.company = (COMPANY && COMPANY.name) || "";
    try{ c.cur_code = ST().currency || ""; }catch(e){}
    return c; }; }
function vxParty(a, side){
  const ps = (S.parties||[]).filter(p=>!p.archived && !p.walkIn), want = vxNorm(a.party);
  return ps.find(p=>p.id===a.party_id) || (want ? ps.find(p=>vxNorm(p.name)===want) || ps.find(p=>{ const n = vxNorm(p.name); return n && (n.includes(want) || want.includes(n)); }) : null);
}
async function vxEnsureParty(p, name, side){
  if(p) return p.id; if(!name) return null;
  const id = newId(); const ok = await save("parties", id, {name:String(name).slice(0,100), kind:side==="sale"?"customer":"supplier", openBal:0, createdAt:Date.now(), voice:true}, true);
  return ok ? id : null;
}
function vxMonthEnd(){ return monthEnd(monthStartOf(today())); }
{ const _row = vxRow; vxRow = function(a){
    if(!a || typeof a!=="object") return null;
    const amt = Math.round(num(a.amount)*1000)/1000, date = vxDate(a.date);
    if(a.type==="receipt" || a.type==="payment"){
      const side = a.type==="receipt" ? "sale" : "purchase", p = vxParty(a, side), name = p ? p.name : String(a.party||"").trim().slice(0,100);
      const method = ["cash","cheque","transfer","card"].includes(a.method) ? a.method : "cash";
      const due = /^\d{4}-\d{2}-\d{2}$/.test(a.due_date||"") ? a.due_date : (method==="cheque" ? date : "");
      const ok = !!name && amt>0;
      return { kind:a.type, on:ok, ok, tag:t(a.type==="receipt"?"vxRec":"vxPayP"),
        label:`${esc(name||t("vxNoParty"))}${p||!name?"":` <span class="sub">(${t("vxNewParty")})</span>`} · <b class="num">${esc(moneyTxt(amt))}</b>${method==="cheque"?` · ${t("vxChq")}${a.cheque_no?` <span class="num">${esc(String(a.cheque_no).slice(0,30))}</span>`:""}`:""}${vxDateTxt(date)}`,
        note: !name ? t("vxNoParty") : amt>0 ? "" : t("vxNoAmount"),
        run: async () => { const pid = await vxEnsureParty(p, name, side); if(!pid) return false;
          return saveVoucher({type:a.type==="receipt"?"receipt":"payment", partyId:pid, amount:amt, date, method, chNo:String(a.cheque_no||"").slice(0,30), chBank:"", chDue:due, note:t("vxVoiceNote")}, true); } };
    }
    if(a.type==="sale"){
      const p = vxParty(a, "sale"), name = p ? p.name : String(a.party||"").trim().slice(0,100);
      const qty = num(a.qty)>0 ? Math.round(num(a.qty)*1000)/1000 : 1, price = num(a.price)>0 ? num(a.price) : (qty>0 ? amt/qty : amt);
      const total = Math.round(qty*price*1000)/1000, desc = String(a.desc||a.item||"").trim().slice(0,120) || t("vxSale");
      const ok = !!name && total>0;
      return { kind:"sale", on:ok, ok, tag:t("vxSale"),
        label:`${esc(name||t("vxNoParty"))}${p||!name?"":` <span class="sub">(${t("vxNewParty")})</span>`} · ${esc(desc)} · <b class="num">${esc(moneyTxt(total))}</b>${vxDateTxt(date)}`,
        note: !name ? t("vxNoParty") : total>0 ? "" : t("vxNoAmount"),
        run: async () => { const pid = await vxEnsureParty(p, name, "sale"); if(!pid) return false;
          const it = typeof itemByName==="function" ? itemByName(desc) : null;
          const data = {createdAt:Date.now(), no:nextNo("invoices", INV_PFX.sale), type:"sale", partyId:pid, date, dueDate:date,
            lines:[{...(it?{itemId:it.id}:{}), name:desc, qty, price:Math.round(price*1000)/1000, tax:0, disc:0}], storeId:MAIN_STORE, incTax:false, discount:0, notes:"", supInvNo:"", unitId:"", srcId:"", voice:true};
          data.total = invCalc(data).total;
          return save("invoices", null, data, true); } };
    }
    if(a.type==="ask" && ["summary","owed_to_me","i_owe"].includes(a.metric)){
      const m = a.metric;
      if(m==="summary"){
        const td = today(), per = a.period || "today";
        const [x, y] = per==="today" ? [td, td] : per==="week" ? [iso(new Date(parseD(td).getTime()-6*864e5)), td] : per==="last_month" ? [addMonths(monthStartOf(td),-1), monthEnd(addMonths(monthStartOf(td),-1))] : [monthStartOf(td), td];
        const T = companyTotals(x, y), pl = t({today:"vxToday", week:"vxWeek", month:"vxMonth", last_month:"vxLastMonth"}[per]||"vxToday");
        const answer = t("vxSumTxt",{p:pl, i:moneyTxt(Math.round(T.inc)), e:moneyTxt(Math.round(T.exp+T.lab)), r:T.profit<0?t("loss"):t("profit"), x:moneyTxt(Math.round(Math.abs(T.profit)))});
        return { kind:"ask", on:false, ok:true, tag:t("vxSummary"), label:`<b class="num">${esc(moneyTxt(Math.round(T.profit)))}</b> · ${esc(pl)}`, answer };
      }
      const want = m==="owed_to_me" ? ["customer","both"] : ["supplier","both"];
      const list = (S.parties||[]).filter(p=>!p.archived && want.includes(p.kind||"customer")).map(p=>[p, partyBal(p.id)]).filter(([,b])=> m==="owed_to_me" ? b>0.005 : b<-0.005);
      const tot = list.reduce((s,[,b])=>s+Math.abs(b), 0), top = list.sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]))[0];
      const w = top ? t("vxTop",{n:`${top[0].name} ${moneyTxt(Math.round(Math.abs(top[1])))}`}) : "";
      const answer = t(m==="owed_to_me"?"vxOwedTxt":"vxIOweTxt",{x:moneyTxt(Math.round(tot)), w});
      return { kind:"ask", on:false, ok:true, tag:t(m==="owed_to_me"?"vxOwedMe":"vxIOwe"), label:`<b class="num">${esc(moneyTxt(Math.round(tot)))}</b>`, answer };
    }
    return _row.apply(this, arguments);
  }; }
Object.assign(L, { vxVoiceNote:["بالصوت","by voice"] });

/* ---------- «صوّر» ---------- */
function phPickSheet(){
  openSheet({ title:t("phT"), noSave:true, html:`<div class="ph-pick"><p class="sub">${t("phSub")}</p>
    <label class="btn primary big">${icon("camera")}${t("phCam")}<input type="file" id="phCam" accept="image/*" capture="environment" hidden></label>
    <label class="btn big">${icon("file")}${t("phGal")}<input type="file" id="phGal" accept="image/*" hidden></label></div>` });
}
document.addEventListener("change", e => { const el = e.target; if(el && (el.id==="phCam" || el.id==="phGal") && el.files && el.files[0]) phGo(el.files[0]); });
async function phGo(file){
  if(window.DEMO_MODE){ closeSheet(); toast(t("phDemo")); return; }
  const blob = await shrinkImage(file);
  if(!blob){ toast(t("attImgFail")); return; }
  const url = URL.createObjectURL(blob);
  openSheet({ title:t("phReading"), noSave:true, html:`<div class="ph-read"><img src="${url}" alt=""><span class="ph-scan"></span></div>` });
  let j = null;
  try{
    (window.dtrack||function(){})("photo_read");
    const b64 = await new Promise((res, rej) => { const f = new FileReader(); f.onload = () => res(String(f.result).split(",")[1]||""); f.onerror = rej; f.readAsDataURL(blob); });
    const ctl = new AbortController(); const to = setTimeout(()=>ctl.abort(), 45000);
    const r = await vxCall({ mode:"photo", image:b64, ctx:vxContext() }, ctl.signal); clearTimeout(to);
    j = await r.json().catch(()=>null);
    if(!r.ok){ closeSheet(); toast(j && j.err==="limit" ? t("vxLimit") : t("phFail")); return; }
  }catch(e){ closeSheet(); toast(t("phFail")); return; }
  closeSheet();
  await phOpen(j || {}, blob);
}
function phNote(j, extra){
  const fl = (j.flags||[]).map(f=>t("phFl_"+f,{c:esc(j.currency||""), m:esc((typeof ST==="function" && ST().currency)||"")})).filter(x=>x && !/^phFl_/.test(x));
  const c = j.cheque, meta = c ? [c.bank?`${t("phBank")}: ${esc(c.bank)}`:"", j.currency?`${t("phCur")}: ${esc(j.currency)}`:"", c.amount_words?`${t("phWords")}: «${esc(c.amount_words)}»`:""].filter(Boolean).join(" · ")
    : (j.currency ? `${t("phCur")}: ${esc(j.currency)}` : "");
  const warn = fl.length ? `<span class="ph-warn">${fl.map(esc).join("<br>")}</span>` : `<span class="sub">${t("phCheck")}</span>`;
  return `<div class="alert ${fl.length?"warn":"info"} ph-note">${icon(fl.length?"alert":"camera")}<span><b>${esc(j.reply||"")}</b>${extra||""}${meta?`<br><span class="sub">${meta}</span>`:""}<br>${warn}</span></div>`;
}
function phAttach(blob){
  try{ FILES.add.push({blob, type:"image/jpeg", name:"photo-"+today()+".jpg", size:blob.size, url:URL.createObjectURL(blob)}); FILES.refresh(); }catch(e){}
}
async function phOpen(j, blob){
  const k = j.kind;
  if(k==="cheque" && j.cheque){
    const c = j.cheque, type = c.dir==="out" ? "payment" : "receipt", who = c.dir==="out" ? c.payee : (c.drawer || c.payee);
    const p = vxParty({party:who||j.merchant}, type==="receipt"?"sale":"purchase");
    voucherForm(null, {type, amount:c.amount ?? j.total, partyId:p ? p.id : ""});
    setTimeout(()=>{
      const m = document.querySelector('#sheetBody [name="method"][value="cheque"]'); if(m){ m.checked = true; }
      if(typeof chFieldsVis==="function") chFieldsVis();
      const set = (n, v) => { const el = document.getElementById("f_"+n); if(el && v) el.value = v; };
      set("chNo", c.number); set("chDue", c.due_date); set("chBank", c.bank);
      const top = document.getElementById("sheetBody");
      if(top) top.insertAdjacentHTML("afterbegin", phNote(j, who && !p ? " · "+esc(t("phOnCheque",{x:who})) : ""));
    }, 60);
    return;
  }
  if(k==="receipt" || k==="supplier_invoice" || k==="sales_invoice"){
    if(!activeUnits().length){ if(typeof ensureFirstUnit==="function") await ensureFirstUnit(); }
    if(!activeUnits().length){ toast(tv("phNoUnit")); return; }
    const inc = k==="sales_invoice";
    const items = (j.items||[]).slice(0,4).map(x=>x.name).join("، ");
    const note = [j.merchant, items].filter(Boolean).join(" · ").slice(0,160);
    moneyForm(inc?"inc":"exp", null, {amount:j.total, note, supplier:inc?"":j.merchant, date:j.date && j.date<=today() ? j.date : today(), category:inc?undefined:j.category});
    setTimeout(()=>{
      phAttach(blob);
      const inv = document.getElementById("f_invNo"); if(inv && j.invoice_no) inv.value = j.invoice_no;
      const top = document.getElementById("sheetBody");
      if(top) top.insertAdjacentHTML("afterbegin", phNote(j));
    }, 60);
    return;
  }
  toast(t("phOther"));
}
Object.assign(A, {
  snap: () => { closeSheet(); phPickSheet(); },
});
/* the quick menu and the voice screen get «صوّر» */
const phTile = () => `<button type="button" class="qtile q-snap" data-act="snap">${icon("camera")}<b>${esc(t("phTile"))}</b><span>${esc(t("phTileSub"))}</span></button>`;
quickSheet = function(){ openSheet({title:t("whatAdd"), noSave:true, html:`<div class="qgrid">${phTile()}${quickTiles()}</div>`}); };
{ const _q = A.q; A.q = function(id){ if(id==="snap"){ closeSheet(); phPickSheet(); return; } return _q.apply(this, arguments); }; }
{ const _r = vxRender; vxRender = function(){ _r.apply(this, arguments);
    const w = document.getElementById("vx"); if(!w || !VX.open || window.DEMO_MODE) return;
    const box = w.querySelector(".vx-tr"); if(!box || box.querySelector('[data-vx="snap"]')) return;
    box.insertAdjacentHTML("afterbegin", `<button type="button" class="iconbtn vx-snap" data-vx="snap" aria-label="${t("phTile")}">${icon("camera")}</button>`);
  }; }
{ const _a = vxAct; vxAct = function(a, el){ if(a==="snap"){ vxClose(); setTimeout(phPickSheet, 80); return; } return _a.apply(this, arguments); }; }

/* =====================================================================
   v24 new look, same Daftar.
   - The bottom bar: home, projects, a big + in the middle, money, team.
   - Home starts with this month's profit, four big buttons (expense, income, snap,
     talk), today at a glance, and the latest movements.
   - Everything else keeps working exactly as before; only the look changes (style.css).
   ===================================================================== */
Object.assign(L, {
  dsProfitM:["ربح هالشهر","Profit this month"], dsLossM:["خسارة هالشهر","Loss this month"],
  dsIn:["دخل","In"], dsOut:["طلع","Out"], dsWages:["رواتب","Wages"],
  dsExp:["مصروف","Expense"], dsInc:["دخل","Income"], dsSnap:["صوّر","Snap"], dsTalk:["احكي","Talk"],
  dsToday:["اليوم","Today"], dsTodayIn:["دخل اليوم","In today"], dsTodayOut:["طلع اليوم","Out today"], dsCame:["داوم","Came"],
  dsRecent:["آخر الحركات","Latest"], dsAll:["الكل","All"], dsNoRecent:["لسا ما سجّلت إشي. ابلش بمصروف أو احكي لدفتر.","Nothing yet. Start with an expense, or just talk to Daftar."],
  dsAdd:["ضيف","Add"], dsAdv:["سلفة","Advance"], dsVch:["سند","Voucher"], dsInv:["فاتورة","Invoice"],
});

/* ---------- shell: bottom bar with a big + in the middle ---------- */
shell = function(body){
  const cur = S.view==="unit" ? "units" : S.view;
  const it = (k, ic, l) => `<button class="nav-i ${cur===k?"on":""}" data-act="go" data-id="${k}" ${cur===k?'aria-current="page"':""}>${icon(ic)}<span>${esc(l)}</span></button>`;
  const [h, u, tm, m] = [["home","home",t("navHome")],["units","folder",tv("navUnits")],["team","users",t("navTeam")],["money","wallet",t("navMoney")]];
  const center = activeUnits().length ? "quick" : "newUnit";
  const side = [h,u,tm,m].map(x=>it(...x)).join("");
  const sup = `<button class="nav-i" data-act="support">${icon("chat")}<span>${t("navSupport")}</span>${S.chat.unread?'<i class="dot"></i>':""}</button>`;
  return `<div class="shell ds">
    <aside class="side"><div class="side-brand">${MARK}<div><b>${esc(t("appName"))}</b><span>${esc(COMPANY&&COMPANY.name||"")}</span></div></div>
      <button class="btn primary side-add" data-act="${center}">${icon("plus")}${t("dsAdd")}</button>
      <nav class="side-nav" aria-label="${t("navHome")}">${side}${sup}</nav>
      <div class="side-foot"><button class="btn ghost sm" data-act="lang">${icon("globe")}${t("otherLang")}</button><button class="btn ghost sm" data-act="account">${icon("gear")}${t("account")}</button></div></aside>
    <main class="main"><header class="topbar"><div class="tb-brand">${MARK}<b>${esc(COMPANY&&COMPANY.name||t("appName"))}</b></div>
      <div class="tbtns"><button class="iconbtn" data-act="support" aria-label="${t("navSupport")}">${icon("chat")}${S.chat.unread?'<i class="dot"></i>':""}</button><button class="iconbtn" data-act="lang" aria-label="${t("language")}">${icon("globe")}</button><button class="iconbtn" data-act="account" aria-label="${t("account")}">${icon("gear")}</button></div></header>
      <div class="wrap">${body}</div></main>
    <nav class="bottom-nav ds-nav" aria-label="${t("navHome")}">${it(...h)}${it(...u)}<button class="nav-c" data-act="${center}" aria-label="${t("whatAdd")}"><span>${icon("plus")}</span></button>${it(...m)}${it(...tm)}</nav></div>`;
};

/* ---------- home ---------- */
function dsRecent(){
  const rows = [];
  const unitN = id => { const u = unitById(id); return u && activeUnits().length>1 ? " · "+esc(u.name) : ""; };
  (S.expenses||[]).forEach(x=>rows.push({at:x.createdAt||0, date:x.date, ic:"minus", cls:"out", t:x.item || catLabel(x.category), s:fdate(x.date)+unitN(x.unitId), a:-num(x.amount)}));
  (S.income||[]).forEach(x=>rows.push({at:x.createdAt||0, date:x.date, ic:"plus", cls:"in", t:x.note || catLabel(x.category), s:fdate(x.date)+unitN(x.unitId), a:num(x.amount)}));
  (S.payments||[]).forEach(x=>{ const s = staffById(x.staffId); rows.push({at:x.createdAt||0, date:x.date, ic:"wallet", cls:"out", t:`${t(x.kind==="salary"?"fromSalary":"dsAdv")} · ${s?s.name:""}`, s:fdate(x.date), a:-num(x.amount)}); });
  (S.vouchers||[]).filter(v=>!v.void).forEach(v=>{ const p = partyById(v.partyId); rows.push({at:v.createdAt||0, date:v.date, ic:v.type==="receipt"?"plus":"minus", cls:v.type==="receipt"?"in":"out", t:`${t(v.type==="receipt"?"vReceipt":"vPayment")} · ${p?p.name:""}`, s:fdate(v.date)+(v.method==="cheque"?" · "+esc(t("cheque")):""), a:(v.type==="receipt"?1:-1)*num(v.amount)}); });
  rows.sort((a,b)=> (b.date||"").localeCompare(a.date||"") || b.at-a.at);
  return rows.slice(0,6);
}
function dsHomeTop(){
  const ms = monthStartOf(today()), m = companyTotals(ms, monthEnd(ms)), td = today(), d = companyTotals(td, td);
  const st = S.staff.filter(s=>s.active!==false), came = st.filter(s=>{ const a = attOf(s.id, td); return a && a.status==="present"; }).length;
  const neg = m.profit < 0;
  const act = (k, ic, l, a, id) => `<button type="button" class="ds-act ds-${k}" data-act="${a}" ${id?`data-id="${id}"`:""}><span class="ds-ai">${icon(ic)}</span><b>${esc(l)}</b></button>`;
  const recent = dsRecent();
  return `<button type="button" class="ds-hero ${neg?"neg":""}" data-act="go" data-id="money">
      <span class="ds-hl">${neg?t("dsLossM"):t("dsProfitM")} · ${monthName(ms)}</span>
      <b class="ds-hv">${money(Math.abs(m.profit))}</b>
      <span class="ds-hs"><span><i class="ds-dot in"></i>${t("dsIn")} ${money(m.inc)}</span><span><i class="ds-dot out"></i>${t("dsOut")} ${money(m.exp+m.lab)}</span></span>
    </button>
    <div class="ds-acts">${act("exp","minus",t("dsExp"),"q","exp")}${act("inc","plus",t("dsInc"),"q","inc")}${act("snap","camera",t("dsSnap"),"snap")}${act("talk","mic",t("dsTalk"),"vxOpen")}</div>
    <div class="ds-today">
      <div><span class="label">${t("dsTodayIn")}</span><b class="pos">${money(d.inc)}</b></div>
      <div><span class="label">${t("dsTodayOut")}</span><b>${money(d.exp+d.lab)}</b></div>
      ${st.length?`<button type="button" data-act="q" data-id="att"><span class="label">${t("dsCame")}</span><b><span class="num">${came}</span><span class="sub"> / <span class="num">${st.length}</span></span></b></button>`:""}
    </div>
    <div class="panel ds-recent"><div class="ds-rh"><b>${t("dsRecent")}</b><button type="button" class="linkbtn" data-act="go" data-id="money">${t("dsAll")}</button></div>
      ${recent.length ? `<div class="list">${recent.map(r=>`<div class="row ds-r"><span class="ds-ri ${r.cls}">${icon(r.ic)}</span><div class="m"><b>${esc(r.t||"")}</b><span class="sub">${r.s||""}</span></div><b class="ds-ra ${r.cls}">${r.a<0?"−":"+"}${money(Math.abs(r.a))}</b></div>`).join("")}</div>` : `<span class="sub">${t("dsNoRecent")}</span>`}
    </div>`;
}
Object.assign(A, { vxOpen: () => { closeSheet(); if(typeof vxOpen==="function") vxOpen(); } });
{ const _home = viewHome; viewHome = function(){
    let h = _home.apply(this, arguments);
    if(!S.ready || !activeUnits().length) return h;                 // first steps keep their own guided layout
    h = h.replace(/<div class="qgrid home-q">[\s\S]*?<\/div>/, "");
    h = h.replace(/<div class="kpis">(?:\s*<div class="kpi[^"]*">[\s\S]*?<\/div>)+\s*<\/div>/, "");
    const i = h.indexOf('<div class="phead">'), e = i<0 ? -1 : h.indexOf("</div>", h.indexOf("</div>", i)+6);
    const top = dsHomeTop();
    return e<0 ? top + h : h.slice(0, e+6) + top + h.slice(e+6);
  }; }
window.addEventListener("scroll", () => { const tb = document.querySelector(".topbar"); if(tb) tb.classList.toggle("scrolled", scrollY > 4); }, {passive:true});

/* =====================================================================
   v26
   - «صوّر» asks one quick question before the form: is it an invoice/receipt or a
     cheque, and did you pay or receive? Daftar's guess is already selected (from the
     names on the paper); one tap on «كمّل» when it's right.
   - The + menu has «ضيف عامل». Every worker card on the team page has edit and remove.
   - Daftar talks even when the iPhone is on silent (iOS 17+ audio session).
   ===================================================================== */
Object.assign(L, {
  pcTitle:["قريت الورقة","I read it"], pcWhat:["شو هاي؟","What is it?"], pcBill:["فاتورة أو وصل","Invoice or receipt"], pcCheque:["شيك","Cheque"],
  pcDir:["شو صار؟","Which way?"], pcPaid:["دفعت أنا","I paid"], pcGot:["قبضت أنا","I received"],
  pcChqIn:["وصلني (قبض)","I received it"], pcChqOut:["كتبته أنا (دفع)","I wrote it"],
  pcGo:["كمّل","Continue"], pcPick:["اختار شو صار عشان أكمّل.","Pick which way to continue."],
  pcGuess:["هيك فهمت من الورقة، غيّر إذا غلط.","That's my reading of the paper; change it if wrong."],
  qStaff:["ضيف عامل","Add worker"], qStaffSub:["موظف جديد","New team member"],
  stEdit:["تعديل","Edit"], stRemove:["شطب","Remove"], stRemoveQ:["تشطب {x}؟","Remove {x}?"],
  stRemoveTxt:["بيختفي من الفريق والدوام. حساباته وسلفه القديمة بتضل محفوظة بالتقارير.","They leave the team and attendance. Their past pay and advances stay in your reports."],
  stRemoved:["انشطب {x}","{x} removed"], stKeep:["لا، خلّيه","No, keep"],
});

ICON.edit = ICON.edit || '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M14 6l4 4"/>';
ICON.trash = ICON.trash || '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>';

/* ---------- «صوّر»: one question before the form ---------- */
const _phOpenReal = phOpen;
phOpen = async function(j, blob){
  if(!j || !["receipt","supplier_invoice","sales_invoice","cheque"].includes(j.kind)){ return _phOpenReal(j||{}, blob); }
  PC.j = j; PC.blob = blob; PC.kind = j.kind==="cheque" ? "cheque" : "bill"; PC.dir = j.dir || (j.kind==="sales_invoice" ? "in" : j.kind==="cheque" ? ((j.cheque||{}).dir||"in") : "out");
  PC.sure = !!j.dir_sure;
  pcSheet();
};
const PC = { j:null, blob:null, kind:"bill", dir:"out", sure:false, url:"" };
function pcSheet(){
  const j = PC.j, amt = PC.kind==="cheque" ? (j.cheque && j.cheque.amount) ?? j.total : j.total;
  try{ if(PC.url) URL.revokeObjectURL(PC.url); }catch(e){} PC.url = URL.createObjectURL(PC.blob);
  const chip = (grp, val, on, label, ic) => `<button type="button" class="pc-c ${on?"on":""}" data-act="pcSet" data-id="${grp}:${val}" aria-pressed="${on}">${icon(ic)}<b>${esc(label)}</b></button>`;
  const dirs = PC.kind==="cheque" ? [["in",t("pcChqIn"),"plus"],["out",t("pcChqOut"),"minus"]] : [["out",t("pcPaid"),"minus"],["in",t("pcGot"),"plus"]];
  openSheet({ title:t("pcTitle"), noSave:true, html:`<div class="pc">
    <div class="pc-top"><img src="${PC.url}" alt=""><div><b>${esc(j.reply||"")}</b>${amt!==undefined&&amt!==null?`<span class="pc-amt num">${esc(fmt(amt))} <span class="sub">${esc(j.currency||curName())}</span></span>`:""}<span class="sub">${t("pcGuess")}</span></div></div>
    <div class="pc-g"><span class="flabel">${t("pcWhat")}</span><div class="pc-row">${chip("kind","bill",PC.kind==="bill",t("pcBill"),"file")}${chip("kind","cheque",PC.kind==="cheque",t("pcCheque"),"bank")}</div></div>
    <div class="pc-g"><span class="flabel">${t("pcDir")}</span><div class="pc-row">${dirs.map(([v,l,ic])=>chip("dir",v,PC.dir===v,l,ic)).join("")}</div></div>
    <button type="button" class="btn primary big" data-act="pcGo">${t("pcGo")}</button></div>` });
}
Object.assign(A, {
  pcSet: id => { const [g, v] = String(id).split(":"); if(g==="kind") PC.kind = v==="cheque" ? "cheque" : "bill"; if(g==="dir") PC.dir = v==="in" ? "in" : "out"; pcSheet(); },
  pcGo: async () => {
    const j = { ...PC.j };
    if(PC.kind==="cheque"){
      const c = { ...(j.cheque||{}) }; if(c.amount===undefined || c.amount===null) c.amount = j.total;
      c.dir = PC.dir; j.cheque = c; j.kind = "cheque";
    } else {
      j.kind = PC.dir==="in" ? "sales_invoice" : (j.kind==="receipt" ? "receipt" : "supplier_invoice");
      if((j.total===undefined || j.total===null) && j.cheque) j.total = j.cheque.amount;
    }
    closeSheet();
    setTimeout(()=>_phOpenReal(j, PC.blob), 80);
  },
});

/* ---------- + menu: add a worker ---------- */
{ const _qs = quickSheet; quickSheet = function(){ _qs.apply(this, arguments);
    const g = document.querySelector("#sheetBody .qgrid"); if(!g || g.querySelector(".q-staff")) return;
    const snap = g.querySelector(".q-snap");
    const b = `<button type="button" class="qtile q-staff" data-act="qStaff">${icon("users")}<b>${esc(t("qStaff"))}</b><span>${esc(t("qStaffSub"))}</span></button>`;
    if(snap) snap.insertAdjacentHTML("afterend", b); else g.insertAdjacentHTML("afterbegin", b);
  }; }
Object.assign(A, { qStaff: () => { closeSheet(); setTimeout(()=>nvTeamAdd(), 80); } });

/* ---------- team: edit and remove on every card ---------- */
{ const _card = accountCard; accountCard = function(s, k){
    let h = _card.apply(this, arguments);
    if(S.view!=="team" || !s) return h;
    const btns = `<div class="st-acts"><button type="button" class="iconbtn sm" data-act="editStaff" data-id="${esc(s.id)}" aria-label="${t("stEdit")} ${esc(s.name)}">${icon("edit")}</button><button type="button" class="iconbtn sm st-del" data-act="stRemove" data-id="${esc(s.id)}" aria-label="${t("stRemove")} ${esc(s.name)}">${icon("trash")}</button></div>`;
    return h.replace('</div></div></div>\n    <div class="kv">', `</div></div>${btns}</div>\n    <div class="kv">`);
  }; }
Object.assign(A, {
  stRemove: id => { const s = staffById(id); if(!s) return;
    openSheet({ title:t("stRemoveQ",{x:s.name}), noSave:true, html:`<p class="sub">${t("stRemoveTxt")}</p><div class="two"><button type="button" class="btn danger big" data-act="stRemoveYes" data-id="${esc(s.id)}">${icon("trash")}${t("stRemove")}</button><button type="button" class="btn big" data-act="closeSheet">${t("stKeep")}</button></div>` }); },
  stRemoveYes: async id => { const s = staffById(id); if(!s) return; const ok = await save("staff", s.id, {...strip(s), active:false}); if(ok){ closeSheet(); toast(t("stRemoved",{x:s.name})); render(); } },
});

/* ---------- sound on silent (iPhone, iOS 17+) ----------
   «playback» plays through the speaker even with the silent switch on; while the mic
   is listening we need «play-and-record», then back to «playback» to answer. */
function vxSession(type){ try{ if(navigator.audioSession && navigator.audioSession.type !== type) navigator.audioSession.type = type; }catch(e){} }
{ const _l = vxListen; vxListen = function(){ vxSession("play-and-record"); return _l.apply(this, arguments); }; }
{ const _r = vrRelease; vrRelease = function(){ const x = _r.apply(this, arguments); vxSession("playback"); return x; }; }
{ const _o = vxOpen; vxOpen = function(){ vxSession("playback"); return _o.apply(this, arguments); }; }
{ const _c = vxClose; vxClose = function(){ const x = _c.apply(this, arguments); vxSession("auto"); return x; }; }
{ const _s = vxSpeak; vxSpeak = function(){ if(!VR.stream) vxSession("playback"); return _s.apply(this, arguments); }; }

/* =====================================================================
   v27
   - «ذكّره بلطف»: a polite WhatsApp reminder to a customer who owes, from their page,
     from the home card «إلك عند الناس», and right after a cheque bounces.
   - «صوّر» takes up to 10 papers at once and lists them to save together.
   - Bank statement or a screenshot of the bank app → every transaction, with the ones
     already in Daftar left unticked.
   - «سكّر الصندوق»: count the cash, Daftar says what should be there and the difference.
   - Thursday's notification opens «أسبوعك» and Daftar reads it out.
   - Home warns when a kind of spending runs well above its usual level this month.
   - Voice questions: «كم دفعت لأبو خالد من أول السنة؟», «قديش صرفت على البنزين؟».
   ===================================================================== */
Object.assign(L, {
  rmBtn:["ذكّره بلطف على الواتساب","Polite WhatsApp reminder"],
  rmTxt:["مرحبا {p}،\nتحية طيبة من {co}.\nحابين نذكّرك بلطف إنو الرصيد المستحق عندنا {x}.\nإذا بتحب نبعتلك كشف الحساب، احكيلنا.\nشكراً إلك.","Hello {p},\nKind regards from {co}.\nA gentle reminder that the balance due with us is {x}.\nTell us if you'd like a statement.\nThank you."],
  rmBounce:["مرحبا {p}،\nتحية من {co}.\nالشيك رقم {n} بقيمة {x} رجع من البنك.\nبنتمنى نرتب طريقة الدفع بأقرب وقت. شكراً إلك.","Hello {p},\nFrom {co}.\nCheque no. {n} for {x} was returned by the bank.\nWe'd like to arrange payment soon. Thank you."],
  rmBounceT:["الشيك رجع","The cheque bounced"], rmBounceQ:["بدك تبعت لـ {p} رسالة على الواتساب؟","Send {p} a WhatsApp message?"], rmLater:["بعدين","Later"],
  owT:["إلك عند الناس","Owed to you"], owAll:["كل الزباين","All customers"], owRemind:["ذكّره","Remind"],
  spT:["انتبه للمصاريف","Spending alert"], spTxt:["صرفك على {c} هالشهر أعلى من العادي بـ {p}%","{c} is {p}% above your usual this month"], spSub:["لهلأ {x} · العادي لهاي الفترة تقريباً {u}","So far {x} · usual for this point about {u}"],
  bsBtn:["صوّر كذا ورقة مرة وحدة","Snap several at once"], bsBtnSub:["لحد 10 وصولات أو فواتير أو شيكات","Up to 10 receipts, bills or cheques"],
  bkBtn:["كشف البنك أو صورة من تطبيق البنك","Bank statement or bank app screenshot"],
  bsT:["الأوراق اللي صوّرتها","Your papers"], bsMore:["صوّر كمان","Snap another"], bsGal:["زيد من الصور","Add from photos"],
  bsWait:["بالدور…","Waiting…"], bsRead:["عم بقرأ…","Reading…"], bsFail:["ما انقرأت","Couldn't read"], bsNoAmt:["ما في مبلغ","No amount"],
  bsExp:["مصروف","Expense"], bsInc:["دخل","Income"], bsChIn:["شيك وصلني","Cheque in"], bsChOut:["شيك كتبته","Cheque out"],
  bsFlip:["اعكس","Flip"], bsSave:["سجّل {n}","Save {n}"], bsSaved:["انسجّل {n}","{n} saved"], bsNone:["ما في إشي جاهز للتسجيل.","Nothing ready to save."],
  bsMax:["10 أوراق بالمرة كحد أقصى.","10 papers at a time at most."], bsUnit:["على أي {unit}؟","Which {unit}?"], bsBusy:["استنى لحتى أخلص قراءة.","Wait until reading is done."],
  bkT:["كشف البنك","Bank statement"], bkSub:["صوّر صفحات الكشف، أو خذ لقطة شاشة من تطبيق البنك (لحد 5 صور). دفتر بيطلّع كل حركة، واللي مسجّلها قبل ما بيعلّم عليها.","Snap the statement pages or screenshot your bank app (up to 5). Daftar lists every transaction and leaves the ones you already have unticked."],
  bkPick:["اختار الصور","Choose images"], bkReading:["عم بقرأ الصفحة {i} من {n}…","Reading page {i} of {n}…"],
  bkFound:["{n} حركة · طلع {o} · دخل {i}","{n} transactions · out {o} · in {i}"], bkDup:["مسجّلة قبل؟","Already in?"],
  bkNone:["ما لقيت حركات بهاي الصور. صوّر الكشف نفسه أو قائمة الحركات بالتطبيق.","No transactions found. Snap the statement itself or the app's transactions list."],
  bkNote:["من كشف البنك","From bank statement"], bkMax:["5 صور كحد أقصى.","5 images at most."],
  ccTile:["سكّر الصندوق","Close the till"], ccTileSub:["عدّ الكاش","Count the cash"], ccT:["سكّر الصندوق","Close the till"],
  ccExp:["المفروض يكون معك كاش","Cash you should have"], ccExpSub:["من كل الكاش اللي دخل وطلع مسجّل بدفتر","From all cash in and out recorded in Daftar"],
  ccCount:["كم عدّيت؟","How much did you count?"], ccOk:["مزبوط، الصندوق مطابق","Spot on, the till matches"], ccShort:["في نقص {x}","Short by {x}"], ccOver:["في زيادة {x}","Over by {x}"],
  ccDone:["تمام، سكّرت","Done, closed"], ccFix:["سجّل الفرق","Record the difference"], ccFirst:["أول مرة بتعدّ الصندوق بدفتر؟ إذا الفرق هو الكاش اللي كان معك من قبل، سجّله رصيد بداية.","First count in Daftar? If the difference is cash you had before, record it as the opening balance."],
  ccOpen:["سجّله رصيد بداية","Record as opening balance"], ccOpenNote:["رصيد الصندوق الافتتاحي","Opening cash balance"],
  ccNeg:["بالسالب لأنو المصاريف الكاش المسجّلة أكثر من الكاش اللي دخل. غالباً الكاش اللي كان معك أول ما بلشت مش مسجّل.","Negative because recorded cash spending is more than cash in. Usually the cash you started with isn't recorded."],
  ccShortCat:["عجز صندوق","Cash shortage"], ccOverCat:["زيادة صندوق","Cash surplus"], ccClosed:["سكّرت الصندوق: {x}","Till closed: {x}"], ccLast:["آخر مرة: {d} · {x}","Last: {d} · {x}"],
  wkT:["أسبوعك","Your week"], wkTop:["أكثر إشي صرفت عليه {c} بـ {x}.","Most spent on {c}: {x}."], wkOwe:["أكثر حدا عليه إلك {p} بـ {x}.","{p} owes you the most: {x}."],
  wkChq:["وعندك {n} شيك بيستحق هالأسبوع الجاي بـ {x}.","{n} cheques due next week: {x}."],
  vxTot:["المجموع","Total"], vxTotPaid:["{per} دفعت لـ {p} {x}{c}.","{per} you paid {p} {x}{c}."], vxTotGot:["{per} قبضت من {p} {x}{c}.","{per} {p} paid you {x}{c}."],
  vxTotSold:["{per} بعت لـ {p} بـ {x}{c}.","{per} you sold {p} {x}{c}."], vxTotBought:["{per} اشتريت من {p} بـ {x}{c}.","{per} you bought {x} from {p}{c}."],
  vxTotSpent:["{per} صرفت على {k} {x}{c}.","{per} you spent {x} on {k}{c}."], vxTotEarned:["{per} دخلك من {k} {x}{c}.","{per} {k} brought in {x}{c}."],
  vxTotCnt:[" ({n} مرات)"," ({n} times)"], vxTotNoP:["مش لاقي هالاسم بالزباين والموردين.","I can't find that name among your customers and suppliers."],
  vxPYear:["من أول السنة","Since January"], vxPAll:["من الأول","Overall"], vxPYest:["مبارح","Yesterday"],
});

/* ---------- small helpers ---------- */
const v27Co = () => (COMPANY && COMPANY.name) || "";
function v27Range(per){
  const td = today();
  if(per==="today") return [td, td];
  if(per==="yesterday"){ const y = addDays(td,-1); return [y, y]; }
  if(per==="week") return [addDays(td,-6), td];
  if(per==="last_month"){ const m = addMonths(monthStartOf(td),-1); return [m, monthEnd(m)]; }
  if(per==="year") return [td.slice(0,4)+"-01-01", td];
  if(per==="all") return ["0000-01-01", "9999-12-31"];
  return [monthStartOf(td), td];
}
const v27PerTxt = per => t({today:"vxToday", yesterday:"vxPYest", week:"vxWeek", month:"vxMonth", last_month:"vxLastMonth", year:"vxPYear", all:"vxPAll"}[per]||"vxMonth");
const v27Unit = () => { const u = S.view==="unit" && S.uid ? unitById(S.uid) : null; return (u && u.status!=="closed") ? u : (activeUnits()[0] || null); };
function v27Cat(u, kind, want){
  const list = unitCats(u, kind) || []; if(!list.length) return want || "أخرى";
  if(want && list.some(p=>p[0]===want)) return want;
  const o = list.find(p=>p[0]==="أخرى" || p[1]==="Other"); return (o || list[list.length-1])[0];
}

/* ---------- 1. a polite reminder to a customer who owes ---------- */
function rmText(p, bal){ return t("rmTxt",{p:p.name, co:v27Co(), x:moneyTxt(Math.round(Math.abs(bal)*1000)/1000)}); }
Object.assign(A, {
  pRemind: id => { const p = partyById(id); if(!p) return; (window.dtrack||function(){})("remind_wa"); openWaText(p.phone, rmText(p, partyBal(id))); },
  owAll: () => { closeSheet(); S.view = "money"; S.btab = "parties"; S.pfilter = "customer"; scrollTo(0,0); render(); },
});
{ const _vps = viewPartySheet; viewPartySheet = function(id){
    const r = _vps.apply(this, arguments);
    try{ const p = partyById(id), b = partyBal(id), owe = document.querySelector("#sheetBody .owe");
      if(p && owe && p.kind!=="supplier" && b>0.005 && !document.querySelector("#sheetBody .rm-btn"))
        owe.insertAdjacentHTML("afterend", `<button type="button" class="btn rm-btn" data-act="pRemind" data-id="${esc(id)}">${icon("send")}${t("rmBtn")}</button>`);
    }catch(e){}
    return r; }; }
// a cheque from a customer bounced → offer the message right away
{ const _cs = chSet; chSet = async function(id, st){
    const r = await _cs.apply(this, arguments);
    try{ const c = S.cheques.find(x=>x.id===id), p = c && partyById(c.partyId);
      if(st==="bounced" && c && c.dir==="in" && p){
        const txt = t("rmBounce",{p:p.name, co:v27Co(), n:c.no||"", x:moneyTxt(num(c.amount))});
        window.__rmBounce = {phone:p.phone, txt};
        setTimeout(()=>openSheet({ title:t("rmBounceT"), noSave:true, html:`<p class="sub">${t("rmBounceQ",{p:esc(p.name)})}</p><div class="rm-prev">${esc(txt).replace(/\n/g,"<br>")}</div>
          <div class="two"><button type="button" class="btn primary big" data-act="rmBounceGo">${icon("send")}${t("rmBtn")}</button><button type="button" class="btn big" data-act="closeSheet">${t("rmLater")}</button></div>` }), 350);
      }
    }catch(e){}
    return r; }; }
Object.assign(A, { rmBounceGo: () => { const x = window.__rmBounce; if(x) openWaText(x.phone, x.txt); closeSheet(); } });

/* ---------- 2. spending alert (same rule as Thursday's notification) ---------- */
function spikeNow(){
  const td = today(), ym = td.slice(0,7), day = Number(td.slice(8,10)); if(day < 7) return null;
  const prev = [1,2,3].map(k=>addMonths(monthStartOf(td),-k).slice(0,7));
  const now = {}, base = {}, cnt = {}; let all = 0;
  (S.expenses||[]).forEach(x=>{ const d = String(x.date||""), c = x.category, a = num(x.amount); if(!c) return;
    if(d.slice(0,7)===ym && d<=td){ now[c] = (now[c]||0)+a; cnt[c] = (cnt[c]||0)+1; }
    else if(prev.includes(d.slice(0,7))){ base[c] = (base[c]||0)+a/3; all += a/3; } });
  const dim = Number(monthEnd(monthStartOf(td)).slice(8,10)), part = day/dim;
  let best = null;
  Object.keys(now).forEach(c=>{ const usual = (base[c]||0)*part; if(usual<=0 || (cnt[c]||0)<2) return;
    const pct = Math.round((now[c]/usual-1)*100);
    if(pct>=40 && now[c]-usual >= all*part*0.05 && (!best || pct>best.pct)) best = {cat:c, pct:Math.min(pct,500), now:now[c], usual}; });
  return best;
}
function owedTop(){
  return (S.parties||[]).filter(p=>!p.archived && !p.walkIn && p.kind!=="supplier").map(p=>[p, partyBal(p.id)]).filter(([,b])=>b>0.005).sort((a,b)=>b[1]-a[1]);
}
{ const _top = dsHomeTop; dsHomeTop = function(){
    let h = _top.apply(this, arguments);
    let add = "";
    try{
      const sp = spikeNow();
      if(sp) add += `<button type="button" class="panel ds-spike" data-act="go" data-id="money"><span class="ds-si">${icon("alert")}</span><span class="m"><b>${esc(t("spTxt",{c:catLabel(sp.cat), p:sp.pct}))}</b><span class="sub">${esc(t("spSub",{x:moneyTxt(Math.round(sp.now)), u:moneyTxt(Math.round(sp.usual))}))}</span></span></button>`;
      const ow = owedTop();
      if(ow.length){ const tot = ow.reduce((s,[,b])=>s+b,0);
        add += `<div class="panel ds-owed"><div class="ds-rh"><b>${t("owT")} · <span class="num">${money(tot)}</span></b><button type="button" class="linkbtn" data-act="owAll">${t("owAll")}</button></div>
          <div class="list">${ow.slice(0,3).map(([p,b])=>`<div class="row ds-ow"><button type="button" class="m" data-act="viewParty" data-id="${esc(p.id)}"><b>${esc(p.name)}</b><span class="sub due">${money(b)}</span></button><button type="button" class="btn sm" data-act="pRemind" data-id="${esc(p.id)}">${icon("send")}${t("owRemind")}</button></div>`).join("")}</div></div>`; }
    }catch(e){}
    if(!add) return h;
    const k = h.indexOf('<div class="panel ds-recent">');
    return k<0 ? h + add : h.slice(0,k) + add + h.slice(k);
  }; }

/* ---------- 3. voice questions: totals for a person or a kind of spending ---------- */
function v27Total(a){
  const per = a.period || (a.party ? "all" : "month"), [x, y] = v27Range(per), inR = d => d>=x && d<=y;
  const pre = v27PerTxt(per);
  const cntTxt = n => n>1 ? t("vxTotCnt",{n}) : "";
  if(a.party || ["paid_to","received_from","sold_to","bought_from"].includes(a.flow)){
    const p = vxParty(a);
    if(!p) return { kind:"ask", on:false, ok:true, tag:t("vxTot"), label:esc(String(a.party||"")), answer:t("vxTotNoP") };
    let flow = a.flow; if(!["paid_to","received_from","sold_to","bought_from"].includes(flow)) flow = p.kind==="supplier" ? "paid_to" : "received_from";
    let list;
    if(flow==="paid_to" || flow==="received_from"){ const ty = flow==="paid_to" ? "payment" : "receipt"; list = (S.vouchers||[]).filter(v=>!v.void && v.partyId===p.id && v.type===ty && inR(v.date||"")).map(v=>num(v.amount)); }
    else { const ty = flow==="sold_to" ? "sale" : "purchase"; list = (S.invoices||[]).filter(v=>!v.void && v.partyId===p.id && v.type===ty && inR(v.date||"")).map(v=>invCalc(v).total); }
    const tot = list.reduce((s,v)=>s+v,0), key = {paid_to:"vxTotPaid", received_from:"vxTotGot", sold_to:"vxTotSold", bought_from:"vxTotBought"}[flow];
    const answer = t(key,{per:pre, p:p.name, x:moneyTxt(Math.round(tot*1000)/1000), c:cntTxt(list.length)});
    return { kind:"ask", on:false, ok:true, tag:t("vxTot"), label:`${esc(p.name)} · <b class="num">${esc(moneyTxt(Math.round(tot)))}</b> · ${esc(pre)}`, answer };
  }
  const earned = a.flow==="earned", src = earned ? (S.income||[]) : (S.expenses||[]);
  const want = vxNorm(a.category||""), wd = vxNorm(a.desc||a.item||"");
  const hit = r => { const c = vxNorm(r.category||""), cl = vxNorm(catLabel(r.category||"")), it = vxNorm([r.item, r.note, r.supplier].filter(Boolean).join(" "));
    return (want && (c===want || cl===want || cl.includes(want) || (c && want.includes(c)))) || (wd && (it.includes(wd) || cl.includes(wd) || c===wd)); };
  const rows = src.filter(r=>inR(r.date||"") && (!want && !wd ? true : hit(r)));
  const tot = rows.reduce((s,r)=>s+num(r.amount),0), k = a.category ? catLabel(a.category) : (a.desc || a.item || (earned ? t("income") : t("expenses")));
  const answer = t(earned?"vxTotEarned":"vxTotSpent",{per:pre, k, x:moneyTxt(Math.round(tot*1000)/1000), c:cntTxt(rows.length)});
  return { kind:"ask", on:false, ok:true, tag:t("vxTot"), label:`${esc(k)} · <b class="num">${esc(moneyTxt(Math.round(tot)))}</b> · ${esc(pre)}`, answer };
}
function v27Week(r){
  try{
    const td = today(), x = addDays(td,-6), byCat = {};
    (S.expenses||[]).filter(e=>e.date>=x && e.date<=td).forEach(e=>{ byCat[e.category] = (byCat[e.category]||0)+num(e.amount); });
    const top = Object.entries(byCat).sort((a,b)=>b[1]-a[1])[0], ow = owedTop()[0], sp = spikeNow();
    const nx = addDays(td,7), ch = (S.cheques||[]).filter(c=>c.dir==="in" && ["pending","deposited"].includes(c.status||"pending") && c.dueDate>td && c.dueDate<=nx);
    const more = [top && top[1]>0 ? t("wkTop",{c:catLabel(top[0]), x:moneyTxt(Math.round(top[1]))}) : "", ow ? t("wkOwe",{p:ow[0].name, x:moneyTxt(Math.round(ow[1]))}) : "",
      ch.length ? t("wkChq",{n:ch.length, x:moneyTxt(Math.round(ch.reduce((s,c)=>s+num(c.amount),0)))}) : "", sp ? t("spTxt",{c:catLabel(sp.cat), p:sp.pct})+"." : ""].filter(Boolean);
    if(more.length) r.answer = r.answer + " " + more.join(" ");
  }catch(e){}
  return r;
}
{ const _row = vxRow; vxRow = function(a){
    if(a && a.type==="ask" && a.metric==="total") return v27Total(a);
    const r = _row.apply(this, arguments);
    if(r && a && a.type==="ask" && a.metric==="summary" && a.period==="week") return v27Week(r);
    return r; }; }

/* ---------- 4. Thursday's notification → «أسبوعك», read out ---------- */
let WK_GO = false;
(function(){ try{ const q = new URLSearchParams(location.search); if(q.has("week")){ WK_GO = true; q.delete("week"); const s = q.toString(); history.replaceState(null, "", location.pathname + (s ? "?"+s : "") + location.hash); } }catch(e){} })();
function wkRun(){
  if(!WK_GO || typeof S==="undefined" || S.screen!=="app" || !S.ready) return;
  WK_GO = false;
  setTimeout(()=>{ try{ vxOpen(); vxStopListening(false); vxTurn(true, t("wkT")); vxApply({ actions:[{type:"ask", metric:"summary", period:"week"}], reply:"" }); }catch(e){} }, 450);
}
{ const _render = render; render = function(){ const r = _render.apply(this, arguments); try{ wkRun(); }catch(e){} return r; }; }
try{ navigator.serviceWorker && navigator.serviceWorker.addEventListener("message", e => { const d = e.data || {};
  if(d.type==="daftar-open" && typeof d.url==="string"){ try{ if(new URL(d.url, location.origin).searchParams.has("week")){ WK_GO = true; wkRun(); } }catch(x){} } }); }catch(e){}

/* ---------- 5. «صوّر» several papers, and bank statements ---------- */
{ const _pick = phPickSheet; phPickSheet = function(){
    _pick.apply(this, arguments);
    const box = document.querySelector("#sheetBody .ph-pick"); if(!box) return;
    box.insertAdjacentHTML("beforeend", `<div class="ph-more">
      <label class="btn big ph-multi">${icon("grid")}<span><b>${t("bsBtn")}</b><small>${t("bsBtnSub")}</small></span><input type="file" id="bsPick" accept="image/*" multiple hidden></label>
      <button type="button" class="btn big ph-bank" data-act="bkOpen">${icon("bank")}<span><b>${t("bkBtn")}</b></span></button></div>`);
  }; }
const BS = { items:[], uid:"", busy:0 };
const b64of = blob => new Promise((res, rej) => { const f = new FileReader(); f.onload = () => res(String(f.result).split(",")[1]||""); f.onerror = rej; f.readAsDataURL(blob); });
function bsRec(j){
  const k = j.kind;
  if(k==="cheque" && j.cheque){ const c = j.cheque, out = c.dir==="out";
    return { type: out?"chOut":"chIn", amount:num(c.amount ?? j.total), date:j.date||today(), due:c.due_date||"", who:(out ? c.payee : (c.drawer||c.payee)) || j.merchant || "", no:c.number||"", bank:c.bank||"" }; }
  if(k==="sales_invoice") return { type:"inc", amount:num(j.total), date:j.date||today(), who:j.buyer||j.merchant||"" };
  if(k==="receipt" || k==="supplier_invoice") return { type:"exp", amount:num(j.total), date:j.date||today(), who:j.seller||j.merchant||"", category:j.category||"" };
  return null;
}
async function bsAdd(files){
  const list = [...files].filter(f=>/^image\//.test(f.type||"image/"));
  for(const f of list){
    if(BS.items.length >= 10){ toast(t("bsMax")); break; }
    const blob = await shrinkImage(f); if(!blob) continue;
    BS.items.push({ id:newId(), blob, url:URL.createObjectURL(blob), st:"wait", on:false, rec:null, j:null });
  }
  bsSheet(); bsPump();
}
function bsPump(){
  while(BS.busy < 2){
    const it = BS.items.find(x=>x.st==="wait"); if(!it) break;
    it.st = "read"; BS.busy++; bsDraw();
    (async()=>{
      try{
        const ctl = new AbortController(); const to = setTimeout(()=>ctl.abort(), 45000);
        const r = await vxCall({ mode:"photo", image:await b64of(it.blob), ctx:vxContext() }, ctl.signal); clearTimeout(to);
        const j = await r.json().catch(()=>null);
        if(!r.ok || !j){ it.st = "fail"; if(j && j.err==="limit") toast(t("vxLimit")); }
        else { it.j = j; it.rec = bsRec(j); it.st = it.rec && it.rec.amount>0 ? "ok" : "fail"; it.on = it.st==="ok"; }
      }catch(e){ it.st = "fail"; }
      BS.busy--; bsDraw(); bsPump();
    })();
  }
}
const BS_T = {exp:"bsExp", inc:"bsInc", chIn:"bsChIn", chOut:"bsChOut"};
function bsUnitPick(needUnit){
  const us = activeUnits(); if(!needUnit || us.length<2) return "";
  return `<div class="field"><span class="flabel">${tv("bsUnit")}</span><div class="pc-row">${us.map(u=>`<button type="button" class="pc-c ${BS.uid===u.id?"on":""}" data-act="bsUnit" data-id="${esc(u.id)}" aria-pressed="${BS.uid===u.id}"><b>${esc(u.name)}</b></button>`).join("")}</div></div>`;
}
function bsDraw(){
  const el = document.getElementById("bs"); if(!el) return;
  const ready = BS.items.filter(x=>x.st==="ok" && x.on), reading = BS.items.some(x=>x.st==="wait"||x.st==="read");
  const needUnit = BS.items.some(x=>x.rec && (x.rec.type==="exp"||x.rec.type==="inc"));
  el.innerHTML = `${bsUnitPick(needUnit)}<div class="bs-list">${BS.items.map(x=>{ const r = x.rec;
      const st = x.st==="wait" ? t("bsWait") : x.st==="read" ? t("bsRead") : x.st==="fail" ? (x.j ? t("bsNoAmt") : t("bsFail")) : "";
      return `<div class="bs-i ${x.st} ${x.on?"on":""}"><img src="${x.url}" alt="">
        <div class="m">${r && x.st==="ok" ? `<b>${esc(t(BS_T[r.type]))}${r.who?` · ${esc(r.who)}`:""}</b><span class="num">${esc(moneyTxt(r.amount))}</span><span class="sub">${fdate(r.date)}${r.no?` · ${t("cheque")} <span class="num">${esc(r.no)}</span>`:""}</span>` : `<b>${esc(st)}</b>${x.st==="read"?'<span class="bs-spin"></span>':""}`}</div>
        ${x.st==="ok" ? `<div class="bs-c"><button type="button" class="linkbtn bs-flip" data-act="bsFlip" data-id="${x.id}">${t("bsFlip")}</button><button type="button" class="bs-tick ${x.on?"on":""}" data-act="bsTog" data-id="${x.id}" aria-pressed="${x.on}" aria-label="${esc(t("bsSave",{n:1}))}">${icon("check")}</button></div>` : ""}</div>`; }).join("")}</div>
    <div class="two"><label class="btn">${icon("camera")}${t("bsMore")}<input type="file" id="bsCam" accept="image/*" capture="environment" hidden></label><label class="btn">${icon("file")}${t("bsGal")}<input type="file" id="bsPick2" accept="image/*" multiple hidden></label></div>
    <button type="button" class="btn primary big" data-act="bsSave" ${ready.length && !reading ? "" : "disabled"}>${icon("check")}${t("bsSave",{n:ready.length})}</button>`;
}
function bsSheet(){
  if(document.getElementById("bs")) return bsDraw();
  if(!BS.uid || !unitById(BS.uid)) BS.uid = (v27Unit()||{}).id || "";
  openSheet({ title:t("bsT"), noSave:true, html:`<div id="bs" class="bs"></div>` }); bsDraw();
}
document.addEventListener("change", e => { const el = e.target; if(!el || !el.files || !el.files.length) return;
  if(el.id==="bsPick"){ if(window.DEMO_MODE){ closeSheet(); toast(t("phDemo")); return; } BS.items.forEach(x=>URL.revokeObjectURL(x.url)); BS.items = []; closeSheet(); setTimeout(()=>bsAdd(el.files), 60); }
  else if(el.id==="bsCam" || el.id==="bsPick2") bsAdd(el.files);
  else if(el.id==="bkPick" || el.id==="bkCam") bkGo(el.files);
});
async function bsSaveOne(x, u){
  const r = x.rec, note = "";
  if(r.type==="exp" || r.type==="inc"){
    if(!u) return false;
    let files = [];
    try{ FILES.begin([]); FILES.add.push({blob:x.blob, type:"image/jpeg", name:"photo-"+r.date+".jpg", size:x.blob.size, url:""}); files = (await FILES.commit()) || []; FILES.add = []; }catch(e){ files = []; }
    const base = {unitId:u.id, amount:Math.round(r.amount*1000)/1000, date:r.date, payBy:"cash", files, createdAt:Date.now(), snap:true};
    return r.type==="exp" ? save("expenses", null, {...base, category:v27Cat(u,"exp",r.category), item:String(r.who||"").slice(0,80), supplier:String(r.who||"").slice(0,80)}, true)
      : save("income", null, {...base, category:v27Cat(u,"inc",""), note:String(r.who||"").slice(0,80)}, true);
  }
  const type = r.type==="chOut" ? "payment" : "receipt", side = type==="receipt" ? "sale" : "purchase";
  const p = vxParty({party:r.who}, side), pid = await vxEnsureParty(p, r.who, side); if(!pid) return false;
  return saveVoucher({type, partyId:pid, amount:Math.round(r.amount*1000)/1000, date:r.date, method:"cheque", chNo:String(r.no||"").slice(0,30), chBank:String(r.bank||"").slice(0,40), chDue:/^\d{4}-\d{2}-\d{2}$/.test(r.due)?r.due:r.date, note}, true);
}
Object.assign(A, {
  bsTog: id => { const x = BS.items.find(i=>i.id===id); if(x){ x.on = !x.on; bsDraw(); } },
  bsFlip: id => { const x = BS.items.find(i=>i.id===id); if(x && x.rec){ x.rec.type = {exp:"inc", inc:"exp", chIn:"chOut", chOut:"chIn"}[x.rec.type]; bsDraw(); } },
  bsUnit: id => { BS.uid = id; bsDraw(); },
  bsSave: async () => {
    if(BS.items.some(x=>x.st==="wait"||x.st==="read")){ toast(t("bsBusy")); return; }
    const go = BS.items.filter(x=>x.st==="ok" && x.on); if(!go.length){ toast(t("bsNone")); return; }
    const u = unitById(BS.uid) || v27Unit();
    if(go.some(x=>x.rec.type==="exp"||x.rec.type==="inc") && !u){ toast(tv("phNoUnit")); return; }
    const btn = document.querySelector('#bs [data-act="bsSave"]'); if(btn) btn.disabled = true;
    let n = 0; for(const x of go){ if(await bsSaveOne(x, u)){ n++; x.on = false; x.st = "saved"; } }
    (window.dtrack||function(){})("snap_batch");
    closeSheet(); toast(t("bsSaved",{n})); BS.items.forEach(x=>URL.revokeObjectURL(x.url)); BS.items = []; render();
  },
});

/* bank statement */
const BK = { rows:[], uid:"", info:"" };
Object.assign(A, {
  bkOpen: () => { if(window.DEMO_MODE){ closeSheet(); toast(t("phDemo")); return; }
    closeSheet(); setTimeout(()=>openSheet({ title:t("bkT"), noSave:true, html:`<div class="ph-pick"><p class="sub">${t("bkSub")}</p>
      <label class="btn primary big">${icon("file")}${t("bkPick")}<input type="file" id="bkPick" accept="image/*" multiple hidden></label>
      <label class="btn big">${icon("camera")}${t("phCam")}<input type="file" id="bkCam" accept="image/*" capture="environment" hidden></label></div>` }), 80); },
});
function bkDup(r){
  const near = d => d && r.date && Math.abs(parseD(d) - parseD(r.date)) <= 3*864e5;
  const same = a => Math.abs(num(a) - r.amount) < 0.001;
  if(r.dir==="out") return (S.expenses||[]).some(x=>same(x.amount)&&near(x.date)) || (S.vouchers||[]).some(v=>!v.void&&v.type==="payment"&&same(v.amount)&&near(v.date)) || (S.payments||[]).some(p=>same(p.amount)&&near(p.date));
  return (S.income||[]).some(x=>same(x.amount)&&near(x.date)) || (S.vouchers||[]).some(v=>!v.void&&v.type==="receipt"&&same(v.amount)&&near(v.date));
}
async function bkGo(files){
  const list = [...files].filter(f=>/^image\//.test(f.type||"image/")).slice(0,5); if(files.length>5) toast(t("bkMax"));
  if(!list.length) return;
  BK.rows = []; BK.uid = (v27Unit()||{}).id || ""; BK.info = "";
  const seen = new Set();
  for(let i=0;i<list.length;i++){
    openSheet({ title:t("bkT"), noSave:true, html:`<div class="ph-read"><span class="ph-scan"></span><p class="sub">${t("bkReading",{i:i+1, n:list.length})}</p></div>` });
    try{
      const blob = await shrinkImage(list[i]); if(!blob) continue;
      const ctl = new AbortController(); const to = setTimeout(()=>ctl.abort(), 60000);
      const r = await vxCall({ mode:"statement", image:await b64of(blob), ctx:vxContext() }, ctl.signal); clearTimeout(to);
      const j = await r.json().catch(()=>null);
      if(!r.ok || !j){ if(j && j.err==="limit"){ toast(t("vxLimit")); break; } continue; }
      if(j.flags && j.flags.includes("other_currency")) BK.info = t("phFl_other_currency",{c:j.currency, m:ST().currency});
      (j.rows||[]).forEach(x=>{ const k = [x.date, x.dir, x.amount, x.desc].join("|"); if(seen.has(k)) return; seen.add(k);
        const row = { id:newId(), date:/^\d{4}-\d{2}-\d{2}$/.test(x.date)?x.date:today(), desc:String(x.desc||"").slice(0,80), dir:x.dir==="in"?"in":"out", amount:num(x.amount), category:x.category||"" };
        if(row.amount<=0) return; row.dup = bkDup(row); row.on = !row.dup; BK.rows.push(row); });
    }catch(e){}
  }
  (window.dtrack||function(){})("bank_statement");
  if(!BK.rows.length){ closeSheet(); toast(t("bkNone")); return; }
  BK.rows.sort((a,b)=>a.date.localeCompare(b.date));
  openSheet({ title:t("bkT"), noSave:true, html:`<div id="bk" class="bs"></div>` }); bkDraw();
}
function bkDraw(){
  const el = document.getElementById("bk"); if(!el) return;
  const on = BK.rows.filter(r=>r.on), o = on.filter(r=>r.dir==="out").reduce((s,r)=>s+r.amount,0), i = on.filter(r=>r.dir==="in").reduce((s,r)=>s+r.amount,0);
  const us = activeUnits();
  el.innerHTML = `<p class="sub">${t("bkFound",{n:BK.rows.length, o:esc(moneyTxt(o)), i:esc(moneyTxt(i))})}</p>${BK.info?`<div class="alert warn">${icon("alert")}<span>${esc(BK.info)}</span></div>`:""}
    ${us.length>1?`<div class="field"><span class="flabel">${tv("bsUnit")}</span><div class="pc-row">${us.map(u=>`<button type="button" class="pc-c ${BK.uid===u.id?"on":""}" data-act="bkUnit" data-id="${esc(u.id)}" aria-pressed="${BK.uid===u.id}"><b>${esc(u.name)}</b></button>`).join("")}</div></div>`:""}
    <div class="bk-list">${BK.rows.map(r=>`<button type="button" class="bk-r ${r.on?"on":""}" data-act="bkTog" data-id="${r.id}" aria-pressed="${r.on}">
      <span class="bs-tick ${r.on?"on":""}">${icon("check")}</span>
      <span class="m"><b>${esc(r.desc||t(r.dir==="out"?"bsExp":"bsInc"))}</b><span class="sub">${fdate(r.date)}${r.dir==="out"&&r.category?` · ${esc(catLabel(r.category))}`:""}${r.dup?` · <span class="warnv">${t("bkDup")}</span>`:""}</span></span>
      <b class="num ${r.dir==="in"?"pos":""}">${r.dir==="in"?"+":"−"}${esc(fmt(r.amount))}</b></button>`).join("")}</div>
    <button type="button" class="btn primary big" data-act="bkSave" ${on.length?"":"disabled"}>${icon("check")}${t("bsSave",{n:on.length})}</button>`;
}
Object.assign(A, {
  bkTog: id => { const r = BK.rows.find(x=>x.id===id); if(r){ r.on = !r.on; bkDraw(); } },
  bkUnit: id => { BK.uid = id; bkDraw(); },
  bkSave: async () => {
    const go = BK.rows.filter(r=>r.on); if(!go.length) return;
    const u = unitById(BK.uid) || v27Unit(); if(!u){ toast(tv("phNoUnit")); return; }
    const btn = document.querySelector('#bk [data-act="bkSave"]'); if(btn) btn.disabled = true;
    let n = 0;
    for(const r of go){
      const base = {unitId:u.id, amount:Math.round(r.amount*1000)/1000, date:r.date, payBy:"transfer", files:[], createdAt:Date.now()+n, bank:true};
      const ok = r.dir==="out" ? await save("expenses", null, {...base, category:v27Cat(u,"exp",r.category), item:r.desc || t("bkNote"), supplier:""}, true)
        : await save("income", null, {...base, category:v27Cat(u,"inc",""), note:r.desc || t("bkNote")}, true);
      if(ok){ n++; r.on = false; }
    }
    closeSheet(); toast(t("bsSaved",{n})); BK.rows = []; render();
  },
});

/* ---------- 6. «سكّر الصندوق» ---------- */
const ccKey = () => "cashClose_" + (typeof CID!=="undefined" ? CID : "");
function cashExpected(){ try{ const b = balances(null, today())["11"] || {dr:0, cr:0}; return Math.round((num(b.dr) - num(b.cr))*1000)/1000; }catch(e){ return 0; } }
const CC = { exp:0, got:null };
function ccSheet(){
  CC.exp = cashExpected(); CC.got = null;
  const last = lsGet(ccKey(), null);
  openSheet({ title:t("ccT"), noSave:true, html:`<div class="cc">
    <div class="owe"><span class="label">${t("ccExp")}</span><b>${money(CC.exp)}</b><span class="sub">${CC.exp<-0.001?t("ccNeg"):t("ccExpSub")}</span></div>
    ${last && last.date ? `<span class="sub">${esc(t("ccLast",{d:fdate(last.date).replace(/<[^>]+>/g,""), x:moneyTxt(num(last.counted))}))}</span>` : ""}
    <label class="field"><span class="flabel">${t("ccCount")}</span><input id="ccAmt" class="input big num" inputmode="decimal" autocomplete="off" placeholder="0"></label>
    <div id="ccRes" class="cc-res" aria-live="polite"></div></div>` });
  setTimeout(()=>{ const i = document.getElementById("ccAmt"); if(i) i.focus(); }, 250);
}
function ccDraw(){
  const el = document.getElementById("ccRes"); if(!el) return;
  if(CC.got===null){ el.innerHTML = ""; return; }
  const d = Math.round((CC.got - CC.exp)*1000)/1000, first = !lsGet(ccKey(), null) && !(S.journals||[]).some(j=>j.cashOpen);
  const msg = Math.abs(d)<0.001 ? `<div class="alert info cc-ok">${icon("check")}<span><b>${t("ccOk")}</b></span></div>`
    : `<div class="alert warn">${icon("alert")}<span><b>${esc(t(d<0?"ccShort":"ccOver",{x:moneyTxt(Math.abs(d))}))}</b>${first?`<br><span class="sub">${t("ccFirst")}</span>`:""}</span></div>`;
  el.innerHTML = msg + `<div class="${Math.abs(d)<0.001?"":"two"}">${Math.abs(d)<0.001?"":(first?`<button type="button" class="btn" data-act="ccOpenBal">${t("ccOpen")}</button>`:`<button type="button" class="btn" data-act="ccFix">${t("ccFix")}</button>`)}
    <button type="button" class="btn primary big" data-act="ccDone">${icon("check")}${t("ccDone")}</button></div>`;
}
document.addEventListener("input", e => { if(e.target && e.target.id==="ccAmt"){ const v = String(toEn(e.target.value||"")).replace(/[^\d.]/g,""); CC.got = v==="" ? null : num(v); ccDraw(); } });
Object.assign(A, {
  qCash: () => { closeSheet(); setTimeout(ccSheet, 80); },
  ccDone: () => { if(CC.got===null) return; lsSet(ccKey(), {date:today(), counted:CC.got, expected:CC.exp}); (window.dtrack||function(){})("cash_close"); closeSheet(); toast(t("ccClosed",{x:moneyTxt(CC.got)})); },
  ccFix: async () => {
    const d = Math.round((CC.got - CC.exp)*1000)/1000; if(Math.abs(d)<0.001) return;
    const u = v27Unit(); if(!u){ toast(tv("phNoUnit")); return; }
    const base = {unitId:u.id, amount:Math.abs(d), date:today(), payBy:"cash", files:[], createdAt:Date.now(), cashClose:true};
    const ok = d<0 ? await save("expenses", null, {...base, category:v27Cat(u,"exp",""), item:t("ccShortCat"), supplier:""}, true)
      : await save("income", null, {...base, category:v27Cat(u,"inc",""), note:t("ccOverCat")}, true);
    if(ok){ CC.exp = cashExpected(); A.ccDone(); render(); }
  },
  ccOpenBal: async () => {
    const d = Math.round((CC.got - CC.exp)*1000)/1000; if(Math.abs(d)<0.001) return;
    const lines = d>0 ? [{acc:"11", dr:d, cr:0, note:""},{acc:"33", dr:0, cr:d, note:""}] : [{acc:"33", dr:-d, cr:0, note:""},{acc:"11", dr:0, cr:-d, note:""}];
    const ok = await save("journals", null, {createdAt:Date.now(), date:today(), note:t("ccOpenNote"), lines, cashOpen:true}, true);
    if(ok){ CC.exp = cashExpected(); A.ccDone(); render(); }
  },
});
{ const _qs = quickSheet; quickSheet = function(){ _qs.apply(this, arguments);
    const g = document.querySelector("#sheetBody .qgrid"); if(!g || g.querySelector(".q-cash")) return;
    const after = g.querySelector(".q-staff") || g.querySelector(".q-snap");
    const b = `<button type="button" class="qtile q-cash" data-act="qCash">${icon("wallet")}<b>${esc(t("ccTile"))}</b><span>${esc(t("ccTileSub"))}</span></button>`;
    if(after) after.insertAdjacentHTML("afterend", b); else g.insertAdjacentHTML("afterbegin", b);
  }; }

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
/* =====================================================================
   v33 iPhone app
   The same Daftar, running inside the App Store app (Capacitor). Only what an
   iPhone app does differently lives here; the website and the Android app
   never run any of it.
   - Google / Apple sign-in opens Apple's own in-app browser, then closes itself
     once you're in (Google refuses to sign in inside an app's web view).
   - Print / PDF opens the iPhone's print sheet (print, or "Save to Files").
   - Excel / CSV files open the iPhone's share sheet instead of a download.
   - Light taps on the main buttons.
   ===================================================================== */
const IOS_APP = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform() && window.Capacitor.getPlatform && window.Capacitor.getPlatform() === "ios");
const NP = name => (IOS_APP && window.Capacitor.Plugins && window.Capacitor.Plugins[name]) || null;

if(IOS_APP){
  document.documentElement.classList.add("ios-app");

  /* sign-in: the page Google/Apple send people back to lives on the website, not inside the app */
  A.oauth = async (prov, el) => {
    prov = prov === "apple" ? "apple" : "google";
    if(el) el.disabled = true;
    const n = gNonce(); lsSet("oauthNonce", n); lsSet("oauthAt", Date.now());
    try{
      const site = (SITE || "https://daftarapp.co").replace(/\/+$/, "");
      const { data, error } = await sb.auth.signInWithOAuth({provider:prov, options:{
        redirectTo: site + "/app/auth.html?n=" + n, skipBrowserRedirect:true, queryParams: prov==="google" ? {prompt:"select_account"} : {}}});
      if(error || !data || !data.url) throw error || new Error("no url");
      try{ (window.dtrack||function(){})(prov + "_start_ios"); }catch(e){}
      googleWatch(); render();
      const B = NP("Browser");
      if(B) await B.open({ url:data.url, presentationStyle:"popover" });
      else location.href = data.url;
    }catch(e){ googleStop(); S.authMsg = t("gFail"); S.authMsgType = "err"; render(); }
  };
  /* once the sign-in arrives (or is cancelled), close the in-app browser */
  { const _stop = googleStop; googleStop = function(){
      try{ const B = NP("Browser"); if(B) B.close().catch(()=>{}); }catch(e){}
      return _stop.apply(this, arguments);
    }; }
  /* the sign-in sheet just closed (by itself after "تمام، دخلت", or by the person): look for the sign-in
     right away, a few times over the next seconds, instead of waiting for the app to be reopened */
  const oauthBurst = () => { if(!lsGet("oauthNonce","")) return;
    [0, 400, 1200, 2500, 5000, 8000].forEach(ms => setTimeout(() => { if(lsGet("oauthNonce","")) googleTake(); }, ms)); };
  try{ const B = NP("Browser");
    if(B && B.addListener){ B.addListener("browserFinished", oauthBurst); B.addListener("browserPageLoaded", oauthBurst); } }catch(e){}
  window.addEventListener("focus", oauthBurst);
  window.addEventListener("pageshow", oauthBurst);

  /* Print / PDF → the iPhone print sheet */
  window.print = function(){
    const P = NP("Printer");
    if(P) P.print({ name: document.title || "Daftar" }).catch(()=>{});
  };

  /* files Daftar makes (Excel, CSV) → write them, then the share sheet: Save to Files, WhatsApp, Mail… */
  /* remember the files Daftar makes, so they can be read back without fetch (the page's rules block fetching blob: links) */
  const iosBlobs = new Map();
  { const _make = URL.createObjectURL.bind(URL), _drop = URL.revokeObjectURL.bind(URL);
    URL.createObjectURL = o => { const u = _make(o); if(o instanceof Blob){ iosBlobs.set(u, o); if(iosBlobs.size > 20) iosBlobs.delete(iosBlobs.keys().next().value); } return u; };
    URL.revokeObjectURL = u => { setTimeout(() => iosBlobs.delete(u), 60e3); return _drop(u); }; }
  const iosSave = async (href, name) => {
    const FS = NP("Filesystem"), SH = NP("Share");
    if(!FS || !SH){ toast(t("eGeneric")); return; }
    try{
      let b64 = "";
      if(href.startsWith("data:")){
        const [head, body = ""] = href.split(",");
        b64 = /;base64/i.test(head) ? body : btoa(unescape(encodeURIComponent(decodeURIComponent(body))));
      } else {
        const blob = iosBlobs.get(href); if(!blob) throw new Error("file gone");
        b64 = await new Promise((ok, bad) => { const fr = new FileReader(); fr.onload = () => ok(String(fr.result).split(",")[1] || ""); fr.onerror = bad; fr.readAsDataURL(blob); });
      }
      const safe = String(name || "daftar").replace(/[\/\\:*?"<>|]+/g, "_").slice(0, 80) || "daftar";
      const w = await FS.writeFile({ path: safe, data: b64, directory: "CACHE" });
      await SH.share({ title: safe, files: [w.uri] });
    }catch(e){ if(!/cancel/i.test(String(e && (e.message || e)))) toast(t("eGeneric")); }
  };
  { const _click = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function(){
      if(this.hasAttribute("download") && /^(blob:|data:)/.test(this.href)){ iosSave(this.href, this.getAttribute("download") || this.download); return; }
      return _click.apply(this, arguments);
    }; }

  /* text sharing goes through the native share sheet too */
  { const _share = navigator.share ? navigator.share.bind(navigator) : null;
    try{
      navigator.share = async (d = {}) => {
        const SH = NP("Share");
        if(SH && !(d.files && d.files.length)){
          try{ await SH.share({ title: d.title, text: d.text, url: d.url }); return; }
          catch(e){ const err = new Error("cancelled"); err.name = "AbortError"; throw err; }
        }
        if(_share) return _share(d);
        throw new Error("share unavailable");
      };
    }catch(e){}
  }

  /* a light tap on the main buttons */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest(".btn.primary, .nav-i, .fab, .vx-fab, .qtile");
    if(!b) return;
    const H = NP("Haptics"); if(H) H.impact({ style: "LIGHT" }).catch(()=>{});
  }, true);
}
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
