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
  f3:["المصاريف والدخل لكل مشروع وفرع","Expenses & income per project or branch"], f4:["الربح والخسارة بلحظتها","Live profit & loss"], f5:["مساعد ذكي بيحل مشاكلك فوراً","An AI assistant that fixes things for you"], tagline:["إدارة شغل شركتك، بمكان واحد","Run your business from one place"],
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
  eBadLogin:["الإيميل أو كلمة السر غلط.","Wrong email or password."], eConfirm:["لازم تأكد إيميلك أول. تفقّد صندوق الوارد (وكمان الـ Spam).","Please confirm your email first. Check your inbox (and spam)."],
  eExists:["هالإيميل مسجّل من قبل. جرّب تسجيل الدخول أو \"نسيت كلمة السر\".","This email is already registered. Sign in or use \"Forgot password\"."],
  eRate:["محاولات كثير. استنى شوي وجرّب.","Too many attempts. Wait a bit and try again."], eWeak:["كلمة السر ضعيفة. استعمل ٨ أحرف أو أكثر، فيها أرقام وحروف.","Weak password. Use 8+ characters with letters and numbers."],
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
  worksAt:["شغال بـ","Works at"], removeStaff:["شيل من القائمة","Remove from list"], addStaffBtn:["ضيف","Add"], eStaffName:["اكتب الاسم.","Enter a name."], eRate:["اكتب الراتب.","Enter the pay amount."],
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
  supTitle:["مساعد دفتر","Daftar Assistant"], supSub:["بيجاوبك وبيحل المشكلة فوراً","Answers and fixes things instantly"],
  supHello:["أهلاً! أنا مساعد دفتر. احكيلي شو المشكلة أو شو بدك تعمل، وأنا بساعدك أو بعمله عنك.","Hi! I'm the Daftar assistant. Tell me what's wrong or what you need, and I'll help or do it for you."],
  supHelloAnon:["أهلاً! إذا عندك مشكلة بالتسجيل أو الدخول أو نسيت كلمة السر، احكيلي.","Hi! If you have trouble signing up, signing in, or forgot your password, tell me."],
  supPh:["اكتب سؤالك أو مشكلتك…","Type your question or problem…"], send:["ابعت","Send"], thinking:["عم بفكر…","Thinking…"],
  sugg1:["كيف بسجّل سلفة؟","How do I record an advance?"], sugg2:["كم باقي علينا رواتب هالأسبوع؟","How much pay do we still owe this week?"], sugg3:["في مصروف مكرر؟","Is there a duplicate expense?"],
  sugg1a:["نسيت كلمة السر","I forgot my password"], sugg2a:["ما وصلني إيميل التأكيد","I didn't get the confirmation email"],
  apply:["نفّذ","Apply"], applied:["تم ✓","Done ✓"], applyFail:["ما زبط التنفيذ","Couldn't apply this"],
  human:["كلّم فريق الدعم","Talk to the support team"], myTickets:["محادثاتي مع الفريق","My conversations with the team"], aiChat:["المساعد","Assistant"],
  humanSent:["وصلت رسالتك لفريق الدعم. الرد رح يطلعلك هون بقسم \"محادثاتي مع الفريق\".","Your message reached the support team. Their reply will appear here under \"My conversations\"."],
  humanForm:["اترك رسالة لفريق الدعم","Leave a message for the support team"], yourName:["اسمك","Your name"], contactField:["رقم تلفونك أو إيميلك عشان نرجعلك","Your phone or email so we can reach you"],
  yourMsg:["شو المشكلة؟","What's the problem?"], sendTeam:["ابعت للفريق","Send to the team"], humanSentAnon:["وصلت رسالتك. فريق الدعم رح يتواصل معك قريب.","Message received. The support team will contact you soon."],
  eContact:["اكتب رقم تلفون أو إيميل.","Enter a phone number or email."], eTooMany:["بعتت رسائل كثير. استنى شوي.","Too many messages. Please wait a bit."],
  aiLimit:["وصلت للحد اليومي للمساعد. اضغط \"كلّم فريق الدعم\".","Daily assistant limit reached. Tap \"Talk to the support team\"."],
  aiOff:["المساعد مش مفعّل لهلأ. اضغط \"كلّم فريق الدعم\".","The assistant isn't enabled yet. Tap \"Talk to the support team\"."],
  aiErr:["ما قدرت أجاوب هلأ. جرّب كمان مرة أو كلّم فريق الدعم.","I couldn't answer right now. Try again or talk to the support team."],
  noTickets:["ما في محادثات مع الفريق لهلأ.","No conversations with the team yet."], tStatus_open:["مفتوحة","Open"], tStatus_answered:["انرد عليها","Answered"], tStatus_closed:["مسكّرة","Closed"],
  replyPh:["اكتب ردك…","Write a reply…"], you:["إنت","You"], team:["فريق الدعم","Support team"], assistant:["المساعد","Assistant"], newReply:["في رد جديد من الدعم","New reply from support"],
  clearChat:["محادثة جديدة","New chat"],
};
let LANG = (()=>{ try{ const s = localStorage.getItem("lang"); if(s==="ar"||s==="en") return s; }catch(e){} return /^ar/i.test(navigator.language||"") ? "ar" : (C.DEFAULT_LANG||"ar"); })();
const t = (k, v) => { const e = L[k]; let s = e ? e[LANG==="en"?1:0] : k; if(v) for(const x in v) s = s.split("{"+x+"}").join(v[x]); return s; };

Object.assign(L, {
  // admin
  adminTitle:["لوحة الإدارة","Admin dashboard"], backBook:["رجوع","Back"], aStats:["إحصائيات","Statistics"], aTickets:["تذاكر الدعم","Support tickets"],
  aCompanies:["الشركات المسجلة","Registered businesses"], aNew7:["سجّلوا آخر ٧ أيام","Joined last 7 days"],
  aNew30:["سجّلوا آخر ٣٠ يوم","Joined last 30 days"], aActive7:["شغّالين آخر ٧ أيام","Active last 7 days"], aUnits:["كل المجلدات","All folders"], aStaff:["كل الموظفين","All staff"],
  aByType:["الشركات حسب المجال","Businesses by sector"], aByMonth:["التسجيلات بالشهر","Sign-ups per month"], aSearch:["ابحث عن شركة (اسم، إيميل، تلفون)","Search businesses (name, email, phone)"],
  aPrivacy:["بتشوف معلومات التواصل والإحصائيات بس. أرقام الشركات وموظفيها ومصاريفها وكلمات السر ما بتوصلك.","You see contact info and statistics only. Businesses' figures, staff, expenses and passwords are never visible to you."],
  aJoined:["سجّل {d}","Joined {d}"], aLast:["آخر نشاط {x}","Last active {x}"], aCounts:["{u} مجلدات · {s} موظفين","{u} folders · {s} staff"], aSendReset:["ابعتله رابط تغيير كلمة السر","Send password reset link"],
  aSent:["انبعت رابط تغيير كلمة السر لـ {x}","Reset link sent to {x}"], aSentBtn:["انبعت ✓","Sent ✓"], aFail:["ما انبعت. جرّب بعد شوي.","Not sent. Try again shortly."], aNone:["ما في نتائج.","No results."],
  aNoAccess:["ما عندك صلاحية لوحة الإدارة.","You don't have admin access."], never:["ولا مرة","never"], todayW:["اليوم","today"], yesterday:["مبارح","yesterday"], daysAgo:["قبل {n} يوم","{n} days ago"],
  aReply:["رد","Reply"], aReplyClose:["رد وسكّر","Reply & close"], aCloseOnly:["سكّر التذكرة","Close ticket"], aNoTickets:["ما في تذاكر.","No tickets."], aPublic:["زائر (مش مسجّل)","Visitor (not signed in)"],
  aReplied:["انبعت الرد","Reply sent"],
});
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
const COLS = ["units","staff","attendance","payments","expenses","income"];

/* ===== icons (inline, stroke = currentColor) ===== */
const ICON = {
  bell:'<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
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
  logout:'<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/>', key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8M16 7l2 2"/>', shield:'<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/>',
};
const icon = (k, cls="") => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]||ICON.grid}</svg>`;
const MARK = '<svg class="mark" viewBox="270 300 540 470" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="44"><path d="M330 520 V750 H540 A210 210 0 0 0 540 330 H500"/><path d="M408 560 V672 H540 A132 132 0 0 0 540 408 H540"/></g><path d="M292 412 L362 482 L486 358" stroke="currentColor" stroke-width="44" fill="none"/></svg>';

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt = n => (Math.round((n||0)*100)/100).toLocaleString("en-US",{maximumFractionDigits:2});

Object.assign(L, {
  aSite:["الموقع والتنزيل","Site & installs"], sVisitors:["زوّار","Visitors"], sToday:["زوّار اليوم","Visitors today"], sInstallClicks:["ضغطوا تنزيل","Tapped install"],
  sInstalls:["نزّلوا التطبيق","Installed the app"], sSignups:["سجّلوا شركة","Signed up"], sVideo:["شغّلوا الفيديو","Video plays"], sOpenApp:["فتحوا التطبيق من الموقع","Opened the app"],
  sFunnel:["من الزيارة للتسجيل","From visit to sign-up"], sByDay:["كل يوم","Per day"], sByOs:["حسب الجهاز","By device"], sByRef:["من وين إجو","Where they came from"],
  sByBrowser:["المتصفح","Browser"], sAllTime:["من البداية: {v} زائر · {i} تثبيت · {s} شركة","All time: {v} visitors · {i} installs · {s} sign-ups"],
  sDays:["آخر {d} يوم","Last {d} days"], sNote:["الأرقام مجهولة: رقم عشوائي لكل جهاز، بدون IP أو أسماء. التثبيت على الآيفون بينحسب أول ما يفتحوا التطبيق من الأيقونة.","Anonymous: a random id per device, no IPs or names. iPhone installs count when the app is first opened from the home-screen icon."],
  sNoData:["لسا ما في زيارات. انشر رابط الموقع وارجع.","No visits yet. Share the site link and check back."], sVis:["زوّار","visitors"], sInst:["تثبيت","installs"]
});
/* =====================================================================
   Daftar — admin console (separate from the public app).
   Access needs ALL of: an account listed in platform_admins, not linked to
   any company, signed in with a second factor (TOTP). The database enforces
   this on every admin call; this page only guides the sign-in.
   ===================================================================== */
if(window.top !== window.self){ document.documentElement.innerHTML = ""; throw new Error("framed"); }
Object.assign(L, {
  cTitle:["لوحة الإدارة","Admin console"], cSub:["دخول خاص بالإدارة","Restricted access"],
  cLogin:["دخول الإدارة","Admin sign-in"], cWrong:["البيانات غلط أو الحساب ما إله صلاحية.","Wrong details, or this account has no access."],
  cMfaTitle:["التحقق بخطوتين","Two-step verification"], cMfaSub:["افتح تطبيق المصادقة (Google Authenticator أو Authy) واكتب الرمز المكوّن من ٦ أرقام.","Open your authenticator app (Google Authenticator or Authy) and enter the 6-digit code."],
  cEnrollTitle:["فعّل التحقق بخطوتين","Turn on two-step verification"], cEnrollSub:["هاد إلزامي لحساب الإدارة. امسح الرمز بتطبيق المصادقة، وبعدها اكتب الرمز اللي بيطلعلك.","Required for admin accounts. Scan this with your authenticator app, then enter the code it shows."],
  cSecret:["أو اكتب هالمفتاح يدوياً:","Or enter this key manually:"], cCode:["الرمز (٦ أرقام)","Code (6 digits)"], cVerify:["تحقق","Verify"],
  cBadCode:["الرمز غلط. جرّب الرمز الجديد.","Wrong code. Try the current one."], cLocked:["محاولات كثير. استنى دقيقة.","Too many attempts. Wait a minute."],
  cIdle:["انتهت الجلسة لأنك ما استعملت اللوحة ١٥ دقيقة.","Signed out after 15 minutes of inactivity."], cMax:["انتهت مدة الجلسة. سجّل دخول من جديد.","Session expired. Please sign in again."],
  cAudit:["سجل الأمان","Security log"], cAuditSub:["كل دخول وكل عملية بلوحة الإدارة، آخر ٢٠٠","Every admin sign-in and action, latest 200"],
  act_session:["فتح جلسة","Session opened"], act_login:["تسجيل دخول","Signed in"], act_logout:["تسجيل خروج","Signed out"], act_idle_logout:["خروج تلقائي","Auto sign-out"],
  act_view_stats:["فتح الإحصائيات","Viewed statistics"], act_view_tickets:["فتح التذاكر","Viewed tickets"], act_reply:["رد على تذكرة","Replied to ticket"], act_reply_close:["رد وسكّر تذكرة","Replied & closed ticket"], act_send_reset:["بعت رابط تغيير كلمة سر","Sent password reset"],
  cRefresh:["تحديث","Refresh"],
});

const CS = { screen:"loading", msg:"", msgType:"err", tab:"stats", stats:null, tickets:null, ticketId:null, ticketFilter:"open", q:"", audit:null, factorId:null, qr:null, secret:null, fails:0, lockUntil:0 };
let sb = null;
const app = document.getElementById("app");
const IDLE_MS = 15*60*1000, MAX_MS = 8*60*60*1000;
const esc2 = esc;
const ago = x => { if(!x) return t("never"); const d = Math.floor((Date.now()-new Date(x).getTime())/86400000); return d<=0?t("todayW"):d===1?t("yesterday"):t("daysAgo",{n:`<span class="num">${d}</span>`}); };
const when = x => { const d = new Date(x); return `<span class="num">${d.toLocaleDateString("en-GB")} ${d.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})}</span>`; };
function toast(m){ const el = document.getElementById("toast"); el.textContent = m; el.hidden = false; clearTimeout(toast._t); toast._t = setTimeout(()=>el.hidden=true, 3200); }
function armed(el, label){ if(el.dataset.armed==="1") return true; el.dataset.orig = el.textContent; el.dataset.armed = "1"; el.classList.add("armed"); el.textContent = label;
  setTimeout(()=>{ if(el.isConnected && el.dataset.armed==="1"){ el.dataset.armed = ""; el.classList.remove("armed"); el.textContent = el.dataset.orig; } }, 4000); return false; }
function applyDir(){ document.documentElement.lang = LANG; document.documentElement.dir = LANG==="en" ? "ltr" : "rtl"; document.title = t("cTitle"); }

/* ---------- screens ---------- */
function shellAuth(title, sub, inner){
  return `<div class="auth" style="min-height:100vh;justify-content:center"><div class="auth-top"><div class="tb-brand">${MARK}<b>${t("cTitle")}</b></div><button class="btn ghost sm" data-act="lang">${icon("globe")}${t("otherLang")}</button></div>
    <div class="panel auth-card"><div class="who">${icon("shield","big")}<div class="col"><h1 class="atitle">${title}</h1><span class="sub">${sub}</span></div></div>
    ${CS.msg?`<div class="msg ${CS.msgType}" role="status">${esc(CS.msg)}</div>`:""}${inner}</div></div>`;
}
function render(){
  applyDir();
  if(CS.screen==="loading"){ app.innerHTML = `<div class="splash">${MARK}<b>${t("cTitle")}</b></div>`; return; }
  if(CS.screen==="config"){ app.innerHTML = `<div class="auth"><div class="panel empty"><b>${t("configMissing")}</b><span>${t("configMissingSub")}</span></div></div>`; return; }
  if(CS.screen==="login"){ app.innerHTML = shellAuth(t("cLogin"), t("cSub"), `<form id="loginForm" class="aform" novalidate autocomplete="off">
      <div class="field"><label for="email">${t("email")}</label><input id="email" name="email" type="email" dir="ltr" autocomplete="username" required></div>
      <div class="field"><label for="password">${t("password")}</label><input id="password" name="password" type="password" dir="ltr" autocomplete="current-password" required></div>
      <button class="btn primary big" type="submit">${t("enter")}</button></form>`); return; }
  if(CS.screen==="enroll"){ app.innerHTML = shellAuth(t("cEnrollTitle"), t("cEnrollSub"), `<div style="display:flex;justify-content:center;background:#fff;border-radius:12px;padding:12px"><img src="${esc(CS.qr)}" alt="QR" width="200" height="200"></div>
      <span class="hint">${t("cSecret")} <b class="ltr sel">${esc(CS.secret)}</b></span>${codeForm()}`); return; }
  if(CS.screen==="mfa"){ app.innerHTML = shellAuth(t("cMfaTitle"), t("cMfaSub"), codeForm()); setTimeout(()=>{ const i = document.getElementById("code"); if(i) i.focus(); }, 50); return; }
  app.innerHTML = dashboard();
}
const codeForm = () => `<form id="codeForm" class="aform" novalidate autocomplete="off"><div class="field bigamt"><label for="code">${t("cCode")}</label><input id="code" name="code" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="one-time-code" dir="ltr" required></div>
  <button class="btn primary big" type="submit">${t("cVerify")}</button><button class="linkbtn" type="button" data-act="logout">${t("logout")}</button></form>`;

function dashboard(){
  let h = `<div class="admin"><div class="topbar static"><div class="tb-brand">${MARK}<b>${t("cTitle")}</b></div><div class="tbtns"><button class="iconbtn" data-act="refresh" aria-label="${t("cRefresh")}">${icon("bolt")}</button><button class="btn ghost sm" data-act="lang">${icon("globe")}${t("otherLang")}</button><button class="btn sm" data-act="logout">${icon("logout")}${t("logout")}</button></div></div><div class="wrap">`;
  h += `<div class="seg" role="group"><button data-act="tab" data-id="stats" aria-pressed="${CS.tab==="stats"}">${t("aStats")}</button><button data-act="tab" data-id="tickets" aria-pressed="${CS.tab==="tickets"}">${t("aTickets")}${(CS.tickets||[]).some(x=>x.status==="open")?'<i class="dot"></i>':""}</button><button data-act="tab" data-id="site" aria-pressed="${CS.tab==="site"}">${t("aSite")}</button><button data-act="tab" data-id="push" aria-pressed="${CS.tab==="push"}">${LANG==="en"?"Notify":"إشعارات"}</button><button data-act="tab" data-id="audit" aria-pressed="${CS.tab==="audit"}">${t("cAudit")}</button></div>`;
  h += CS.tab==="tickets" ? ticketsView() : CS.tab==="push" ? pushView() : CS.tab==="audit" ? auditView() : CS.tab==="site" ? siteView() : statsView();
  return h + `</div></div>`;
}
function statsView(){
  const a = CS.stats; if(!a) return `<div class="panel empty"><b>${t("loading")}</b></div>`;
  let h = "";
  const tiles = [["aCompanies",a.companies],["aNew7",a.new_7d],["aNew30",a.new_30d],["aActive7",a.active_7d],["aUnits",a.units],["aStaff",a.staff]];
  h += `<div class="kpis">${tiles.map(([l,v],i)=>`<div class="kpi ${i===0?"hero":""}"><span class="label">${t(l)}</span><b class="num">${fmt(v||0)}</b></div>`).join("")}</div>`;
  { // do people come back? (counts only, from sign-in and last-change dates)
    const L0 = a.list||[], en = LANG==="en", D = 864e5, now = Date.now(), ts = x => x ? new Date(x).getTime() : 0;
    const back = L0.filter(c => ts(c.last_sign_in_at) - ts(c.created_at) > D).length;
    const act7 = L0.filter(c => now - ts(c.last_activity) < 7*D).length;
    const fresh = L0.filter(c => now - ts(c.created_at) < D).length;
    const rows = [[en?"Signed up":"سجّلوا", L0.length], [en?"Came back another day":"رجعوا بيوم ثاني", back], [en?"Used it in the last 7 days":"استعملوه آخر 7 أيام", act7]];
    const mx = Math.max(1, L0.length);
    if(L0.length) h += `<div class="panel"><span class="label">${en?"Do they come back?":"هل الناس بترجع؟"}</span>${rows.map(([l,v])=>`<div class="cat"><span>${esc(l)}</span><b class="num">${fmt(v)} <span class="sub">· ${Math.round(v/mx*100)}%</span></b><div class="bar"><span style="width:${v/mx*100}%"></span></div></div>`).join("")}
      ${fresh?`<span class="sub">${en?`${fresh} signed up in the last 24h (too early to tell).`:`${fresh} سجّلوا آخر 24 ساعة (بكير نحكم عليهم).`}</span>`:""}</div>`;
  }
  { // invite contest leaderboard
    const iv = CS.inv, en = LANG==="en";
    if(iv){ const B = iv.board||[], d = x => { try{ return new Date(x).toLocaleDateString(en?"en-GB":"ar-JO-u-nu-latn",{day:"numeric",month:"short"}); }catch(e){ return ""; } };
      h += `<div class="panel"><span class="label">${en?"Invite challenge":"تحدّي الدعوات"} · ${d(iv.starts)} → ${d(iv.ends)}</span>
        ${B.length ? B.slice(0,15).map((x,i)=>`<details class="cat"><summary><span>${i+1}. ${esc(x.name)} <span class="sub">${esc(x.email||"")} · ${esc(x.ref_code||"")}</span></span><b class="num">${fmt(x.valid)} <span class="sub">/ ${fmt(x.invited)}</span></b></summary>
          <div class="sub">${(x.invitees||[]).map(y=>`${y.valid?"✓":"…"} ${esc(y.name)} · ${d(y.at)}`).join("<br>")}</div></details>`).join("")
          : `<span class="sub">${en?"No invites yet.":"لسا ما في دعوات."}</span>`}
        <span class="sub">${en?"Counted / signed up. Counted = confirmed email + 3 records.":"محسوبة / سجّلوا. المحسوبة = إيميل مأكّد + 3 حركات."}</span></div>`; }
  }
  const bt = a.by_type||[], bmx = Math.max(1,...bt.map(x=>x.count));
  if(bt.length) h += `<div class="panel"><span class="label">${t("aByType")}</span>${bt.map(x=>`<div class="cat"><span>${icon((P[x.type]||P.other).icon)} ${esc((P[x.type]||P.other).name[LANG==="en"?1:0])}</span><b class="num">${x.count}</b><div class="bar"><span style="width:${x.count/bmx*100}%"></span></div></div>`).join("")}</div>`;
  const bm = (a.by_month||[]).slice(-12), mx = Math.max(1,...bm.map(x=>x.count));
  if(bm.length) h += `<div class="panel"><span class="label">${t("aByMonth")}</span><div class="trend">${bm.map(x=>`<div class="tcol"><span class="num v">${x.count}</span><div class="tbar"><i style="height:${Math.max(4,x.count/mx*100)}%"></i></div><span class="m num">${esc(String(x.month).slice(5))}/${esc(String(x.month).slice(2,4))}</span></div>`).join("")}</div></div>`;
  const q = CS.q.toLowerCase();
  const list = (a.list||[]).filter(c=>!q || String(c.name||"").toLowerCase().includes(q) || String(c.email||"").toLowerCase().includes(q) || String(c.phone||"").includes(q));
  h += `<div class="panel"><div class="field"><label for="adminQ">${t("aSearch")}</label><input id="adminQ" value="${esc(CS.q)}" autocomplete="off"></div>
    <div class="alert info">${icon("shield")}<span>${t("aPrivacy")}</span></div>
    <div class="list">${list.map(c=>`<div class="crow"><div class="who"><span class="avatar">${esc(String(c.name||"?").trim().slice(0,2))}</span><div class="m"><b>${esc(c.name)}</b><span class="sub ltr">${esc(c.email||"")}</span>
      <span class="sub">${esc((P[c.type]||P.other).name[LANG==="en"?1:0])} · ${c.phone?`<span class="num">${esc(c.phone)}</span> · `:""}${t("aJoined",{d:esc(String(c.created_at).slice(0,10))})} · ${t("aLast",{x:ago(c.last_activity)})} · ${t("aCounts",{u:`<span class="num">${Number(c.units)||0}</span>`,s:`<span class="num">${Number(c.staff)||0}</span>`})}</span></div></div>
      <div class="two">${c.email?`<button class="btn sm" data-act="reset" data-id="${esc(c.email)}">${icon("key")}${t("aSendReset")}</button>`:""}<button class="btn sm ghost" data-act="trash" data-id="${esc(c.id)}">${LANG==="en"?"Deleted items":"المحذوفات"}</button></div></div>
      ${CS.trashFor===c.id ? trashPanel(c) : ""}`).join("") || `<span class="hint">${t("aNone")}</span>`}</div></div>`;
  return h;
}
const COLN = {units:["ملفات/مشاريع","projects"],staff:["موظفين","staff"],attendance:["دوام","attendance"],payments:["رواتب وسلف","pay & advances"],expenses:["مصاريف","expenses"],income:["دخل","income"],invoices:["فواتير","invoices"],vouchers:["سندات","vouchers"],parties:["زباين وموردين","contacts"],items:["أصناف","items"],cheques:["شيكات","cheques"],journals:["قيود","journal"]};
function trashPanel(c){
  const T = CS.trash, en = LANG==="en";
  if(!T) return `<div class="panel"><span class="sub">${t("loading")}</span></div>`;
  return `<div class="panel trash"><span class="label">${en?"Deleted in the last 30 days (counts only)":"اللي انحذف آخر 30 يوم (أعداد بس، بدون أرقامهم)"}</span>
    ${T.length ? `<div class="kv">${T.map(x=>`<div><span>${esc((COLN[x.col]||[x.col,x.col])[en?1:0])}</span><b class="num">${fmt(x.n)}</b></div>`).join("")}</div>
      <p class="sub">${en?"Restoring brings back each deleted record as it last was. Nothing existing is overwritten.":"الاسترجاع بيرجّع كل سجل محذوف بآخر نسخة إله، وما بيكتب فوق أي إشي موجود."}</p>
      <div class="two"><button class="btn primary" data-act="trashRestore" data-id="${esc(c.id)}">${en?"Restore all":"رجّع الكل"}</button><button class="btn ghost" data-act="trashClose">${t("back")}</button></div>`
    : `<span class="sub">${en?"Nothing deleted in the last 30 days.":"ما انحذف إشي آخر 30 يوم."}</span><button class="btn ghost sm" data-act="trashClose">${t("back")}</button>`}</div>`;
}
function siteView(){
  const a = CS.site; const days = CS.siteDays || 30;
  let h = `<div class="seg" role="group">${[7,30,90].map(d=>`<button data-act="sdays" data-id="${d}" aria-pressed="${days===d}">${t("sDays",{d})}</button>`).join("")}</div>`;
  if(!a) return h + `<div class="panel empty"><b>${t("loading")}</b></div>`;
  const tiles = [["sVisitors",a.visitors],["sToday",a.today],["sInstalls",a.installs],["sSignups",a.signups],["sInstallClicks",a.install_clicks],["sVideo",a.video_plays],["sOpenApp",a.open_app]];
  h += `<div class="kpis">${tiles.map(([l,v],i)=>`<div class="kpi ${i===0?"hero":""}"><span class="label">${t(l)}</span><b class="num">${fmt(v||0)}</b></div>`).join("")}</div>`;
  const at = a.all_time||{};
  h += `<div class="alert info">${icon("shield")}<span>${t("sAllTime",{v:fmt(at.visitors||0),i:fmt(at.installs||0),s:fmt(at.signups||0)})}<br>${t("sNote")}</span></div>`;
  if(!a.visitors && !a.installs) return h + `<div class="panel empty">${icon("globe","big")}<span>${t("sNoData")}</span></div>`;
  const steps = [["sVisitors",a.visitors],["sInstallClicks",a.install_clicks],["sInstalls",a.installs],["sSignups",a.signups]], top = Math.max(1,a.visitors||0);
  h += `<div class="panel"><span class="label">${t("sFunnel")}</span>${steps.map(([l,v])=>`<div class="cat"><span>${t(l)}</span><b class="num">${fmt(v||0)} <span class="sub">· ${Math.round((v||0)/top*100)}%</span></b><div class="bar"><span style="width:${Math.min(100,(v||0)/top*100)}%"></span></div></div>`).join("")}</div>`;
  const bd = a.by_day||[], mx = Math.max(1,...bd.map(x=>x.visitors));
  const step = bd.length>45 ? 14 : bd.length>14 ? 7 : 1, dense = bd.length>14;
  h += `<div class="panel"><span class="label">${t("sByDay")} <span class="sub">— <span style="color:var(--brand)">■</span> ${t("sVis")} · <span style="color:var(--good)">■</span> ${t("sInst")}</span></span><div class="trend site">${bd.map((x,i)=>`<div class="tcol" title="${esc(x.day)} · ${x.visitors} / ${x.installs}"><span class="num v">${dense?"":(x.visitors||"")}</span><div class="tbar"><i style="height:${Math.max(2,x.visitors/mx*100)}%"></i><i class="g" style="height:${x.installs?Math.max(3,x.installs/mx*100):0}%"></i></div><span class="m num">${(bd.length-1-i)%step===0?esc(String(x.day).slice(8))+"/"+esc(String(x.day).slice(5,7)):""}</span></div>`).join("")}</div></div>`;
  const osN = {android:"Android",ios:"iPhone",windows:"Windows",mac:"Mac",linux:"Linux",other:"—"};
  const list = (arr,key,lab,extra) => { const m = Math.max(1,...arr.map(x=>x.visitors)); return arr.map(x=>`<div class="cat"><span class="ltr">${esc(lab(x[key]))}</span><b class="num">${fmt(x.visitors)}${extra?extra(x):""}</b><div class="bar"><span style="width:${x.visitors/m*100}%"></span></div></div>`).join("") || `<span class="hint">—</span>`; };
  h += `<div class="panel"><span class="label">${t("sByOs")}</span>${list(a.by_os||[],"os",k=>osN[k]||k,x=>` <span class="sub">· ${fmt(x.installs)} ${t("sInst")}</span>`)}</div>`;
  h += `<div class="panel"><span class="label">${t("sByRef")}</span>${list(a.by_ref||[],"ref",k=>k==="direct"?(LANG==="en"?"Direct / link":"مباشر / رابط"):k)}</div>`;
  h += `<div class="panel"><span class="label">${t("sByBrowser")}</span>${list(a.by_browser||[],"browser",k=>k)}</div>`;
  const F = CS.features;
  if(F) h += `<div class="panel"><span class="label">${LANG==="en"?"New features in use":"استعمال الميزات الجديدة"}</span><div class="kv">${[
    [LANG==="en"?"Team members (invited)":"أعضاء فرق (بالدعوة)", F.team_members], [LANG==="en"?"Invites used":"دعوات انستعملت", F.invites_used],
    [LANG==="en"?"Taxi / delivery accounts":"حسابات تكسي وتوصيل", F.driver_companies], [LANG==="en"?"Trips logged":"طلعات مسجّلة", F.trips],
    [LANG==="en"?"Attached files":"ملفات مرفقة", F.files], [LANG==="en"?"Storage (MB)":"التخزين (ميغا)", F.files_mb]
  ].map(([l,v])=>`<div><span>${l}</span><b class="num">${fmt(v||0)}</b></div>`).join("")}</div></div>`;
  return h;
}
function ticketsView(){
  const list = CS.tickets;
  let h = `<div class="seg four" role="group">${[["open","tStatus_open"],["answered","tStatus_answered"],["closed","tStatus_closed"],["all","fAll"]].map(([k,l])=>`<button data-act="tfilter" data-id="${k}" aria-pressed="${CS.ticketFilter===k}">${t(l)}</button>`).join("")}</div>`;
  if(!list) return h + `<div class="panel empty">${t("loading")}</div>`;
  const tk = CS.ticketId && list.find(x=>x.id===CS.ticketId);
  if(tk) return h + `<div class="panel"><button class="linkbtn self-start" data-act="tback">${icon(LANG==="en"?"chevE":"chevS")}${t("back")}</button>
    <div class="whead"><div class="col"><b>${esc(tk.company||t("aPublic"))}</b><span class="sub">${esc(tk.name||"")} ${tk.contact?`· <span class="ltr sel">${esc(tk.contact)}</span>`:""}</span></div><span class="pill ${tk.status==="answered"?"good":tk.status==="closed"?"":"warn"}">${t("tStatus_"+tk.status)}</span></div>
    <div class="msgs flat">${(tk.messages||[]).map(m=>`<div class="bubble ${m.role==="support"?"me":m.role==="ai"?"ai":"team"}"><span class="who-l">${m.role==="support"?t("team"):m.role==="ai"?t("assistant"):esc(tk.name||tk.company||t("you"))}</span>${esc(m.text||"").replace(/\n/g,"<br>")}</div>`).join("")}</div>
    <form id="replyForm" class="aform"><textarea id="replyText" rows="3" maxlength="4000" placeholder="${esc(t("replyPh"))}"></textarea>
    <div class="two"><button class="btn primary" type="submit" data-close="0">${t("aReply")}</button><button class="btn" type="submit" data-close="1">${t("aReplyClose")}</button></div></form></div>`;
  if(!list.length) return h + `<div class="panel empty">${icon("chat","big")}<span>${t("aNoTickets")}</span></div>`;
  return h + `<div class="panel"><div class="list">${list.map(x=>`<button class="row" data-act="topen" data-id="${esc(x.id)}"><div class="m"><b>${esc(x.subject||"—")}</b><span class="sub">${esc(x.company||t("aPublic"))} · ${ago(x.updated_at)}</span></div><span class="pill ${x.status==="answered"?"good":x.status==="closed"?"":"warn"}">${t("tStatus_"+x.status)}</span></button>`).join("")}</div></div>`;
}
function pushView(){
  const P = CS.push, en = LANG==="en", H = CS.health, me = CS.myDevice;
  const tx = (a,b) => en ? b : a;
  // 1) this phone: support alerts
  let h = `<div class="panel"><span class="label">${icon("bell")} ${tx("تنبيهات الدعم على هالجهاز","Support alerts on this device")}</span>
    <p class="sub">${tx("أول ما حدا يبعت رسالة للدعم أو يرد على تذكرة، بيوصلك إشعار على هالتلفون فيه اسم الشركة والرسالة.","When someone writes to support or replies to a ticket, this phone gets a notification with the business name and message.")}</p>
    ${!admPushOk() ? `<div class="alert warn">${icon("alert")}<span>${admIos() ? tx("على الآيفون: افتح هالصفحة بـ Safari ← زر المشاركة ← «إضافة إلى الشاشة الرئيسية»، وافتحها من الأيقونة، وبعدها ارجع لهون.","On iPhone: open this page in Safari → Share → “Add to Home Screen”, open it from the icon, then come back here.") : tx("هالمتصفح ما بيدعم الإشعارات. جرّب Chrome أو Safari.","This browser can't do notifications. Try Chrome or Safari.")}</span></div>`
      : typeof Notification!=="undefined" && Notification.permission==="denied" ? `<div class="alert bad">${icon("alert")}<span>${tx("المتصفح مانع الإشعارات لهالموقع. اسمح فيها من إعدادات المتصفح.","Notifications are blocked for this site. Allow them in browser settings.")}</span></div>`
      : `<div class="alert ${me?"good":"info"}">${icon(me?"check":"bell")}<span>${me ? tx("شغّالة على هالجهاز ✓","On for this device ✓") : tx("مطفية على هالجهاز","Off on this device")}</span></div>
        <div class="two">${me ? `<button class="btn" data-act="admPushTest">${icon("send")}${tx("جرّب","Test")}</button><button class="btn ghost" data-act="admPushOff">${tx("وقّفها","Turn off")}</button>` : `<button class="btn primary" data-act="admPushOn">${icon("bell")}${tx("شغّل التنبيهات على هالجهاز","Turn on for this device")}</button>`}</div>`}
    ${P ? `<span class="sub">${tx("أجهزة الإدارة المشتركة:","Admin devices:")} <b class="num">${fmt(P.admin_devices||0)}</b></span>` : ""}</div>`;
  // 2) is sending set up?
  if(CS.pushErr) h += `<div class="alert bad">${icon("alert")}<span>${tx("سبب آخر فشل:","Last failure:")} <span class="ltr sel">${esc(CS.pushErr)}</span></span></div>`;
  h += `<div class="panel"><span class="label">${tx("حالة الإشعارات","Notification status")}</span>
    ${H ? (H.vapid ? `<div class="alert good">${icon("check")}<span>${tx("السيرفر جاهز ويبعت إشعارات ✓","Server is set up and sending ✓")}</span></div>`
                   : `<div class="alert bad">${icon("alert")}<span>${tx("مفاتيح الإشعارات (VAPID) ناقصة بإعدادات الـ Edge Function. بدون هيك ما في إشي بينبعت.","The VAPID keys are missing in the Edge Function settings. Nothing can be sent until they're added.")}</span></div>`)
        : CS.healthErr ? `<div class="alert bad">${icon("alert")}<span>${tx("ما قدرت أوصل لسيرفر الإشعارات (Edge Function push). لازم ينرفع آخر إصدار.","Couldn't reach the push server (Edge Function). Deploy the latest version.")}</span></div>` : `<span class="sub">${t("loading")}</span>`}
    ${P?`<div class="kv"><div><span>${tx("أجهزة مستخدمين","User devices")}</span><b class="num">${fmt(P.subs||0)}</b></div><div><span>${tx("أشخاص","People")}</span><b class="num">${fmt(P.users||0)}</b></div>
      <div><span>${tx("شركات مفعّلة","Businesses with alerts")}</span><b class="num">${fmt(P.companies||0)} / ${fmt(P.all_companies||0)}</b></div><div><span>${tx("بيقبلوا الأخبار","Accept news")}</span><b class="num">${fmt(P.news||0)}</b></div>
      <div><span>${tx("آخر إشعار وصل","Last delivered")}</span><b>${P.last_ok?when(P.last_ok):"—"}</b></div></div>
      <p class="sub">${tx("الإشعار بيوصل بس للي شغّل الإشعارات من التطبيق (⚙ ← الإشعارات). التطبيق بيعرضها عليهم بعد أول استعمال وبعد ما يبعتوا للدعم.","Only people who turned notifications on in the app get them (⚙ → Notifications). The app offers it after first use and after writing to support.")}</p>`:""}</div>`;
  // 3) send now
  h += `<div class="panel"><span class="label">${tx("ابعت إشعار هلأ","Send now")}</span>
    <form id="pushForm" class="aform">
      <label class="lbl">${tx("العنوان","Title")}<input name="title" maxlength="80" required placeholder="${tx("جديد بدفتر","New in Daftar")}"></label>
      <label class="lbl">${tx("الرسالة","Message")}<textarea name="body" rows="3" maxlength="400" required placeholder="${tx("صار عندك مساعد بيجاوبك عن أي سؤال…","There's now an assistant that answers any question…")}"></textarea></label>
      <label class="lbl">${tx("بيفتح (مسار على daftarapp.co)","Opens (path on daftarapp.co)")}<input name="url" maxlength="120" value="/app/" class="ltr"></label>
      <div class="seg" role="group"><label><input type="radio" name="target" value="all" checked> ${tx("الكل","Everyone")}</label><label><input type="radio" name="target" value="owners"> ${tx("أصحاب الشركات بس","Business owners")}</label></div>
      <p class="sub">${tx("بيوصل بس للي سامح بالأخبار. الحد 5 باليوم.","Only people who allowed news get it. Max 5 a day.")}</p>
      <button class="btn primary" type="submit">${tx("ابعت","Send")}</button></form></div>`;
  // 4) scheduled
  const SC = CS.sched || [], rep = {none:tx("مرة وحدة","Once"), daily:tx("كل يوم","Daily"), weekly:tx("كل أسبوع","Weekly")};
  const dflt = new Date(Date.now()+3600e3); dflt.setMinutes(0,0,0); const pad = n => String(n).padStart(2,"0");
  const local = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  h += `<div class="panel"><span class="label">${icon("clock")} ${tx("إشعارات مجدولة","Scheduled notifications")}</span>
    <p class="sub">${tx("بتنبعت لحالها بالوقت اللي بتحدده (بتوقيت جهازك)، مرة وحدة أو كل يوم أو كل أسبوع.","Sent automatically at the time you set (your device time), once, daily or weekly.")}</p>
    <form id="schedForm" class="aform">
      <label class="lbl">${tx("العنوان","Title")}<input name="title" maxlength="80" required placeholder="${tx("صباح الخير من دفتر","Good morning from Daftar")}"></label>
      <label class="lbl">${tx("الرسالة","Message")}<textarea name="body" rows="2" maxlength="400" required placeholder="${tx("لا تنسى تسجّل دوام ومصاريف اليوم","Don't forget today's attendance and expenses")}"></textarea></label>
      <label class="lbl">${tx("الوقت","When")}<input name="when" type="datetime-local" required value="${local(dflt)}" class="ltr"></label>
        <label class="lbl">${tx("التكرار","Repeat")}<select name="repeat"><option value="none">${rep.none}</option><option value="daily">${rep.daily}</option><option value="weekly" selected>${rep.weekly}</option></select></label>
      <label class="lbl">${tx("بيفتح","Opens")}<input name="url" maxlength="120" value="/app/" class="ltr"></label>
      <div class="seg" role="group"><label><input type="radio" name="target" value="all" checked> ${tx("الكل","Everyone")}</label><label><input type="radio" name="target" value="owners"> ${tx("أصحاب الشركات بس","Business owners")}</label></div>
      <button class="btn primary" type="submit">${icon("clock")}${tx("جدول","Schedule")}</button></form>
    ${SC.length ? `<div class="list">${SC.map(x=>`<div class="row"><div class="m"><b>${esc(x.title)}</b><span class="sub">${esc(x.body)}</span>
      <span class="sub">${x.active ? `${rep[x.repeat]||""} · ${tx("الجاي:","next:")} ${when(x.send_at)}` : tx("خلص / موقوف","Done / paused")} · ${x.target==="owners"?tx("أصحاب الشركات","owners"):tx("الكل","everyone")} · ${tx("انبعت","sent")} <span class="num">${x.sent_count||0}</span></span></div>
      <div class="two"><button class="btn sm" data-act="schedToggle" data-id="${x.id}">${x.active?tx("وقّف","Pause"):tx("شغّل","Resume")}</button><button class="btn sm ghost" data-act="schedDel" data-id="${x.id}">${tx("احذف","Delete")}</button></div></div>`).join("")}</div>` : ""}</div>`;
  const log = (P && P.log) || [];
  if(log.length) h += `<div class="panel"><span class="label">${tx("اللي انبعت","Sent")}</span><div class="list">${log.map(x=>`<div class="row"><div class="m"><b>${esc(x.title)}</b><span class="sub">${esc(x.body)}</span><span class="sub">${ago(x.at)} · ${esc(String(x.target).replace(/^owners/, tx("أصحاب الشركات","owners")).replace(/^all/, tx("الكل","everyone")))}</span></div><b class="num">${fmt(x.sent)}${x.failed?` <span class="sub">/ ${fmt(x.failed)} ✕</span>`:""}</b></div>`).join("")}</div></div>`;
  return h;
}
function auditView(){
  const a = CS.audit; if(!a) return `<div class="panel empty">${t("loading")}</div>`;
  return `<div class="panel"><span class="label">${t("cAuditSub")}</span><div class="list">${a.map(x=>`<div class="row"><span class="tx-ic pay">${icon(x.action.includes("login")||x.action==="session"?"key":x.action.includes("reply")?"chat":"shield")}</span><div class="m"><b>${esc(t("act_"+x.action)||x.action)}${x.detail?` · <span class="ltr">${esc(x.detail)}</span>`:""}</b><span class="sub">${when(x.created_at)} · <span class="ltr">${esc(x.ip||"?")}</span> · ${esc(String(x.ua||"").slice(0,60))}</span></div></div>`).join("") || `<span class="hint">—</span>`}</div></div>`;
}

/* ---------- data ---------- */
async function loadStats(){ const { data, error } = await sb.rpc("admin_stats"); if(error) return guardFail(); CS.stats = data; render();
  try{ const iv = await sb.rpc("admin_invite_board"); CS.inv = iv.error ? null : iv.data; render(); }catch(e){} }
async function loadSite(){ const { data, error } = await sb.rpc("admin_site_stats", {p_days: CS.siteDays || 30}); if(error) return guardFail(); CS.site = data;
  const f = await sb.rpc("admin_feature_stats"); CS.features = f.error ? null : f.data; render(); }
async function loadTickets(){ const { data, error } = await sb.rpc("admin_tickets", {p_status: CS.ticketFilter==="all" ? null : CS.ticketFilter}); if(error) return guardFail(); CS.tickets = data || []; render(); }
async function loadPush(){ const { data, error } = await sb.rpc("admin_push_info"); if(error) return guardFail(); CS.push = data;
  const sc = await sb.rpc("admin_push_schedules"); CS.sched = sc.error ? [] : (sc.data || []);
  CS.myDevice = !!(await admSub()); render();
  try{ const r = await sb.functions.invoke("push", {body:{mode:"health"}}); CS.health = r.error ? null : r.data; CS.healthErr = !!r.error; }catch(e){ CS.health = null; CS.healthErr = true; }
  if(CS.tab==="push") render(); }
/* ---------- this phone gets support alerts ---------- */
const admPushOk = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window && !!C.VAPID_PUBLIC_KEY;
const admIos = () => /iPhone|iPad|iPod/.test(navigator.userAgent) && !(window.matchMedia("(display-mode: standalone)").matches || navigator.standalone===true);
const admB64 = s => { const p = "=".repeat((4 - s.length % 4) % 4), b = atob((s + p).replace(/-/g,"+").replace(/_/g,"/")); return Uint8Array.from(b, c=>c.charCodeAt(0)); };
async function admReg(){ if(!admPushOk()) return null; return (await navigator.serviceWorker.getRegistration("./")) || await navigator.serviceWorker.register("sw.js", {scope:"./"}); }
async function admSub(){ try{ const r = await admReg(); return r ? await r.pushManager.getSubscription() : null; }catch(e){ return null; } }
async function loadAudit(){ const { data, error } = await sb.rpc("admin_audit_list"); if(error) return guardFail(); CS.audit = data || []; render(); }
async function guardFail(){ await hardLogout(); CS.msg = t("cWrong"); render(); }

/* ---------- sign-in ---------- */
async function afterPassword(){
  const { data:who, error } = await sb.rpc("admin_whoami");
  if(error || !who || !who.listed){ await hardLogout(); CS.msg = t("cWrong"); CS.msgType = "err"; render(); return; }
  if(who.mfa) return enterDashboard();
  const { data:f } = await sb.auth.mfa.listFactors();
  const verified = (f && f.totp || []).filter(x=>x.status==="verified");
  if(verified.length){ CS.factorId = verified[0].id; CS.screen = "mfa"; CS.msg = ""; render(); return; }
  // stale unverified factors block a new enrollment
  for(const x of (f && f.all || []).filter(x=>x.status!=="verified")) await sb.auth.mfa.unenroll({factorId:x.id});
  const { data:en, error:e2 } = await sb.auth.mfa.enroll({factorType:"totp", friendlyName:"Daftar admin "+new Date().toISOString().slice(0,10)});
  if(e2){ CS.msg = t("eGeneric"); render(); return; }
  CS.factorId = en.id; CS.qr = en.totp.qr_code; CS.secret = en.totp.secret; CS.screen = "enroll"; CS.msg = ""; render();
}
async function enterDashboard(){
  const { data:who } = await sb.rpc("admin_whoami");
  if(!who || !who.mfa){ await hardLogout(); CS.msg = t("cWrong"); render(); return; }
  try{ if(!sessionStorage.getItem("adminStart")) sessionStorage.setItem("adminStart", String(Date.now())); }catch(e){}
  sb.rpc("admin_note", {p_action:"login", p_detail:null});
  CS.screen = "app"; CS.qr = CS.secret = null; CS.msg = ""; render(); loadStats(); touch();
  if(!(await openFromHash())) loadTickets();
}
// a support alert opens /hq…/#t=<ticket id>: jump straight to that conversation
async function openFromHash(){
  const m = /^#t=([0-9a-f-]{36})$/.exec(location.hash); if(!m || CS.screen!=="app") return false;
  try{ history.replaceState(null,"",location.pathname); }catch(e){}
  CS.tab = "tickets"; CS.ticketFilter = "all"; CS.ticketId = null; await loadTickets();
  CS.ticketId = (CS.tickets||[]).some(x=>x.id===m[1]) ? m[1] : null; render(); return true;
}
window.addEventListener("hashchange", ()=>{ openFromHash(); });
async function hardLogout(note){
  if(note && sb){ try{ await sb.rpc("admin_note", {p_action:note, p_detail:null}); }catch(e){} }
  try{ await sb.auth.signOut(); }catch(e){}
  try{ sessionStorage.clear(); }catch(e){}
  Object.assign(CS, {screen:"login", stats:null, tickets:null, audit:null, ticketId:null, factorId:null, qr:null, secret:null});
}
let idleT = null;
function touch(){ if(CS.screen!=="app") return; clearTimeout(idleT); idleT = setTimeout(async()=>{ await hardLogout("idle_logout"); CS.msg = t("cIdle"); CS.msgType = "ok"; render(); }, IDLE_MS);
  let st = 0; try{ st = Number(sessionStorage.getItem("adminStart"))||0; }catch(e){}
  if(st && Date.now()-st > MAX_MS){ hardLogout("logout").then(()=>{ CS.msg = t("cMax"); render(); }); } }
["click","keydown","pointermove","touchstart"].forEach(ev=>document.addEventListener(ev, ()=>{ if(CS.screen==="app") touch(); }, {passive:true}));

document.addEventListener("submit", async e=>{
  const f = e.target; e.preventDefault();
  const btn = f.querySelector('[type="submit"]'); if(btn) btn.disabled = true;
  try{
    if(f.id==="loginForm"){
      const email = f.email.value.trim(), password = f.password.value;
      const { error } = await sb.auth.signInWithPassword({email, password});
      f.password.value = "";
      if(error){ CS.msg = /too many|rate/i.test(error.message||"") ? t("eRate") : t("cWrong"); CS.msgType = "err"; render(); return; }
      await afterPassword();
    }
    if(f.id==="codeForm"){
      if(Date.now() < CS.lockUntil){ CS.msg = t("cLocked"); render(); return; }
      const code = String(f.code.value||"").replace(/\D/g,"");
      if(code.length!==6){ CS.msg = t("cBadCode"); render(); return; }
      const { error } = await sb.auth.mfa.challengeAndVerify({factorId:CS.factorId, code});
      if(error){ CS.fails++; if(CS.fails>=5){ CS.lockUntil = Date.now()+60000; CS.fails = 0; } CS.msg = CS.lockUntil>Date.now() ? t("cLocked") : t("cBadCode"); CS.msgType = "err"; render(); return; }
      CS.fails = 0; await enterDashboard();
    }
    if(f.id==="pushForm"){
      const E = f.elements, title = E.title.value.trim(), body = E.body.value.trim(), url = E.url.value.trim() || "/app/", target = (f.querySelector('[name="target"]:checked')||{}).value || "all";
      if(title.length<2 || body.length<2) return;
      if(!confirm(LANG==="en" ? `Send "${title}" to ${target==="owners"?"business owners":"everyone"}?` : `أكيد بدك تبعت «${title}» لـ${target==="owners"?"أصحاب الشركات":"الكل"}؟`)) return;
      const { data, error } = await sb.functions.invoke("push", {body:{mode:"broadcast", title, body, url, target}});
      if(error){ let m = ""; try{ m = (await error.context.json()).error; }catch(_){} toast(m==="limit" ? (LANG==="en"?"Daily limit reached (5)":"وصلت الحد اليومي (5)") : t("aFail")); return; }
      CS.pushErr = data && data.failed && data.errors && data.errors.length ? data.errors.join(" · ") : null;
      toast(LANG==="en" ? `Sent to ${data.sent} devices${data.failed?` · ${data.failed} failed`:""}` : `انبعت لـ ${data.sent} جهاز${data.failed?` · فشل ${data.failed}`:""}`); if(data.sent) f.reset(); await loadPush();
    }
    if(f.id==="schedForm"){
      const E = f.elements, title = E.title.value.trim(), body = E.body.value.trim(), url = E.url.value.trim() || "/app/", target = (f.querySelector('[name="target"]:checked')||{}).value || "all";
      const at = new Date(E.when.value); if(title.length<2 || body.length<2 || isNaN(at)) return;
      const { error } = await sb.rpc("admin_push_schedule_save", {p_id:null, p_title:title, p_body:body, p_url:url, p_target:target, p_send_at:at.toISOString(), p_repeat:E.repeat.value, p_active:true});
      if(error){ toast(/too many/.test(error.message||"") ? (LANG==="en"?"Max 20 active schedules":"الحد 20 إشعار مجدول") : t("aFail")); return; }
      toast(LANG==="en" ? "Scheduled ✓" : "انجدول ✓"); f.reset(); await loadPush();
    }
    if(f.id==="replyForm"){
      const close = e.submitter && e.submitter.dataset.close==="1", txt = document.getElementById("replyText").value.trim();
      if(!txt && !close) return;
      const { error } = await sb.rpc("admin_reply", {p_id:CS.ticketId, p_text:txt, p_close:close});
      if(error) return guardFail(); toast(t("aReplied")); try{ sb.functions.invoke("push", {body:{mode:"ping"}}).catch(()=>{}); }catch(_){} await loadTickets();
    }
  } finally { if(btn && btn.isConnected) btn.disabled = false; }
});
document.addEventListener("input", e=>{ if(e.target.id==="adminQ"){ CS.q = e.target.value; const pos = e.target.selectionStart; render(); const el = document.getElementById("adminQ"); if(el){ el.focus(); try{ el.setSelectionRange(pos,pos); }catch(_){} } } });
const ACT = {
  lang: () => { LANG = LANG==="en" ? "ar" : "en"; try{ localStorage.setItem("lang", LANG); }catch(e){} render(); },
  logout: async () => { await hardLogout(CS.screen==="app" ? "logout" : null); CS.msg = ""; render(); },
  tab: id => { CS.tab = id; CS.ticketId = null; render(); if(id==="audit") loadAudit(); if(id==="tickets") loadTickets(); if(id==="site") loadSite(); if(id==="push") loadPush(); },
  sdays: d => { CS.siteDays = +d; CS.site = null; render(); loadSite(); },
  refresh: () => { if(CS.tab==="push") loadPush(); else if(CS.tab==="audit") loadAudit(); else if(CS.tab==="tickets") loadTickets(); else if(CS.tab==="site") loadSite(); else loadStats(); },
  tfilter: id => { CS.ticketFilter = id; CS.ticketId = null; CS.tickets = null; render(); loadTickets(); },
  topen: id => { CS.ticketId = id; render(); }, tback: () => { CS.ticketId = null; render(); },
  admPushOn: async (_, el) => {
    if(!admPushOk()) return; el.disabled = true;
    try{
      const perm = Notification.permission==="granted" ? "granted" : await Notification.requestPermission();
      if(perm!=="granted"){ toast(LANG==="en"?"Notifications not allowed":"ما سمحت بالإشعارات"); render(); return; }
      const r = await admReg(); await navigator.serviceWorker.ready;
      let sub = await r.pushManager.getSubscription();
      if(!sub) sub = await r.pushManager.subscribe({userVisibleOnly:true, applicationServerKey:admB64(C.VAPID_PUBLIC_KEY)});
      const j = sub.toJSON(); const { error } = await sb.rpc("admin_push_subscribe", {p_endpoint:j.endpoint, p_p256dh:j.keys.p256dh, p_auth:j.keys.auth});
      if(error) throw error; toast(LANG==="en"?"Support alerts on ✓":"تنبيهات الدعم شغّالة ✓");
    }catch(e){ toast(t("aFail")); }
    await loadPush();
  },
  admPushOff: async () => { const sub = await admSub(); if(sub){ try{ await sb.rpc("admin_push_unsubscribe", {p_endpoint:sub.endpoint}); }catch(e){} try{ await sub.unsubscribe(); }catch(e){} } await loadPush(); },
  admPushTest: async (_, el) => {   // a real push through Apple/Google, the same way a support alert travels
    el.disabled = true; const en = LANG==="en";
    try{
      const { data, error } = await sb.functions.invoke("push", {body:{mode:"admin_test"}});
      let d = data; if(error){ try{ d = await error.context.json(); }catch(_){ d = null; } }
      if(d && d.sent > 0) toast(en ? `Sent to ${d.sent} device(s). It should arrive within seconds.` : `انبعت لـ ${d.sent} جهاز. لازم يوصلك خلال ثواني.`);
      else if(d && d.error==="no device") toast(en ? "No admin device registered yet." : "ما في جهاز إدارة مسجّل لسا.");
      else CS.pushErr = (d && d.errors && d.errors.length) ? d.errors.join(" · ") : (d && d.error) || (error && error.message) || "?";
      if(d && d.failed && d.errors && d.errors.length) CS.pushErr = d.errors.join(" · ");
    }catch(e){ CS.pushErr = String(e && e.message || e); }
    el.disabled = false; render();
  },
  schedToggle: async id => { const x = (CS.sched||[]).find(s=>String(s.id)===String(id)); if(!x) return;
    let at = x.send_at; if(!x.active && new Date(at) < new Date()){ const d = new Date(at), step = x.repeat==="weekly" ? 7*864e5 : 864e5; while(d < new Date()) d.setTime(d.getTime()+step); at = d.toISOString(); }
    const { error } = await sb.rpc("admin_push_schedule_save", {p_id:x.id, p_title:x.title, p_body:x.body, p_url:x.url, p_target:x.target, p_send_at:at, p_repeat:x.repeat, p_active:!x.active});
    if(error) toast(t("aFail")); await loadPush(); },
  schedDel: async (id, el) => { if(!armed(el, t("sure"))) return; const { error } = await sb.rpc("admin_push_schedule_delete", {p_id:Number(id)}); if(error) toast(t("aFail")); await loadPush(); },
  trash: async (id, el) => { CS.trashFor = id; CS.trash = null; render(); const { data, error } = await sb.rpc("admin_trash_info", {p_company:id}); CS.trash = error ? [] : (data||[]); render(); },
  trashClose: () => { CS.trashFor = null; CS.trash = null; render(); },
  trashRestore: async (id, el) => { if(!armed(el, t("sure"))) return; el.disabled = true;
    const { data, error } = await sb.rpc("admin_restore_deleted", {p_company:id, p_since:new Date(Date.now()-30*864e5).toISOString(), p_col:null});
    toast(error ? t("aFail") : (LANG==="en" ? `Restored ${data} records` : `رجع ${data} سجل`)); CS.trash = null; ACT.trash(id); },
  reset: async (email, el) => {
    if(!armed(el, t("sure"))) return; el.disabled = true;
    const { error } = await sb.auth.resetPasswordForEmail(email, {redirectTo: C.APP_URL || undefined});
    if(!error) sb.rpc("admin_note", {p_action:"send_reset", p_detail:email});
    toast(error ? t("aFail") : t("aSent",{x:email})); el.textContent = error ? el.dataset.orig : t("aSentBtn"); if(error) el.disabled = false;
  }
};
document.addEventListener("click", e=>{ const el = e.target.closest("[data-act]"); if(!el) return; const f = ACT[el.dataset.act]; if(f){ e.preventDefault(); f(el.dataset.id, el); } });

/* ---------- start ---------- */
(async ()=>{
  applyDir();
  if(!C.SUPABASE_URL || !C.SUPABASE_ANON_KEY || /YOUR-/.test(C.SUPABASE_URL+C.SUPABASE_ANON_KEY)){ CS.screen = "config"; render(); return; }
  // separate, tab-only session: closing the tab signs the admin out
  sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY, {auth:{storageKey:"daftar-admin", storage:window.sessionStorage, persistSession:true, autoRefreshToken:true, detectSessionInUrl:false}});
  const { data:{ session } } = await sb.auth.getSession();
  if(session) await afterPassword(); else { CS.screen = "login"; render(); }
})();
Object.assign(L, {
  act_push_device_on:["شغّل تنبيهات الدعم على جهاز","Support alerts on (device)"], act_push_device_off:["وقّف تنبيهات الدعم على جهاز","Support alerts off (device)"],
  act_push_schedule:["جدول إشعار","Scheduled a notification"], act_push_schedule_del:["حذف إشعار مجدول","Deleted a schedule"],
  act_trash_view:["فتح محذوفات شركة","Viewed a company's deleted items"], act_trash_restore:["استرجع محذوفات","Restored deleted items"],
});

/* =====================================================================
   v36: photos, videos and voice notes in support replies + open the console with Face ID
   ===================================================================== */
Object.assign(L, {
  smPhoto:["صورة","Photo"], smVideo:["فيديو","Video"], smVoice:["فويس","Voice"], smRec:["عم يسجّل…","Recording…"], smSend:["ابعت","Send"], smCancel:["إلغاء","Cancel"],
  smUp:["عم يرفع الملف…","Uploading…"], smSent:["انبعت ✓","Sent ✓"], smGone:["الملف انحذف أو مش متوفر","File removed or unavailable"],
  smBig:["الفيديو لازم يكون أقل من 25 ميجا","The video must be under 25 MB"], smLong:["الفيديو لازم يكون دقيقة أو أقل","The video must be 1 minute or less"],
  smBadImg:["ما قدرنا نقرأ الصورة","Couldn't read that photo"], smBadType:["هالملف مش صورة ولا فيديو","That file isn't a photo or a video"],
  smMic:["اسمح للمايك عشان تبعت فويس","Allow the microphone to send a voice note"], smNoRec:["هالجهاز ما بيدعم تسجيل الصوت هون","This device can't record audio here"], smFail:["ما انبعت الملف","The file didn't send"],
  pkLogin:["ادخل بـ Face ID","Sign in with Face ID"], pkOr:["أو بالإيميل وكلمة السر","or with email and password"], pkFail:["ما زبط Face ID. ادخل بالإيميل والكود.","Face ID didn't work. Use email and the code."],
  pkTitle:["افتح بـ Face ID","Open with Face ID"], pkSub:["أكّد إنه إنت بـ Face ID أو البصمة.","Confirm it's you with Face ID or fingerprint."], pkUseCode:["استعمل الكود بدلها","Use the code instead"],
  pkAddT:["افتح اللوحة بـ Face ID","Open the console with Face ID"], pkAddS:["بدل الإيميل وكلمة السر والكود كل مرة: Face ID أو البصمة على هالجهاز. الكود بيضل شغّال كبديل.","Instead of email, password and code every time: Face ID or fingerprint on this device. The code keeps working as a backup."],
  pkAdd:["فعّل Face ID على هالجهاز","Turn on Face ID on this device"], pkAdded:["تفعّل Face ID ✓","Face ID is on ✓"], pkAddFail:["ما تفعّل Face ID","Face ID wasn't turned on"],
  pkDevices:["أجهزة Face ID","Face ID devices"], pkNone:["ولا جهاز","No devices"], pkRemove:["شيل","Remove"], pkRemoveQ:["متأكد؟ اكبس كمان مرة","Sure? Tap again"], pkLater:["بعدين","Later"],
  act_passkey_login:["دخل بـ Face ID","Signed in with Face ID"], act_passkey_add:["فعّل Face ID","Added Face ID"], act_passkey_remove:["شال جهاز Face ID","Removed a Face ID device"], act_passkey_fail:["محاولة Face ID فاشلة","Failed Face ID attempt"], act_reply_file:["رد بملف","Replied with a file"],
});
if(!ICON.image) ICON.image = '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>';
if(!ICON.video) ICON.video = '<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="M16 10.5l5-3v9l-5-3z"/>';
if(!ICON.mic) ICON.mic = '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>';
if(!ICON.face) ICON.face = '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M9 9.5v1M15 9.5v1M12 10v3.5h-1M9.5 16a4 4 0 0 0 5 0"/>';

/* ---------- files in replies ---------- */
const SM_BUCKET = "support", SM_VIDEO_MAX = 25*1024*1024, SM_VIDEO_SEC = 60, SM_VOICE_SEC = 120;
const SM_AUTO = ["📷 صورة","🎥 فيديو","🎤 رسالة صوتية"];
const SM = { rec:null, busy:false, urls:{} };
const smClock = s => `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;
const smName = ext => (crypto.randomUUID ? crypto.randomUUID().replace(/-/g,"") : String(Date.now())+Math.random().toString(36).slice(2,12)) + "." + ext;
async function smSigned(path){
  const c = SM.urls[path]; if(c && c.until > Date.now()) return c.url;
  const { data, error } = await sb.storage.from(SM_BUCKET).createSignedUrl(path, 3600);
  if(error || !data) return null; SM.urls[path] = { url:data.signedUrl, until:Date.now()+50*60e3 }; return data.signedUrl;
}
function smMedia(att){
  if(!att || typeof att.path!=="string") return "";
  const k = ["image","video","audio"].includes(att.kind) ? att.kind : "image";
  return `<div class="sm-media sm-${k}" data-sm-path="${esc(att.path)}" data-sm-kind="${k}">${k==="audio"?`${icon("mic")}<span class="sub num">${att.dur?smClock(att.dur):""}</span>`:`<span class="sub">${t("loading")}</span>`}</div>`;
}
async function smHydrate(){
  for(const el of document.querySelectorAll("[data-sm-path]:not([data-sm-done])")){
    el.dataset.smDone = "1"; const url = await smSigned(el.dataset.smPath);
    if(!url){ el.innerHTML = `<span class="sub">${t("smGone")}</span>`; continue; }
    const k = el.dataset.smKind;
    if(k==="image"){ el.innerHTML = `<a href="#" class="sm-img" target="_blank" rel="noopener noreferrer"><img alt=""></a>`; el.querySelector("img").src = url; el.querySelector("a").href = url; }
    else if(k==="video"){ el.innerHTML = `<video controls playsinline preload="metadata"></video>`; el.querySelector("video").src = url; }
    else { el.innerHTML = `<audio controls preload="metadata"></audio>`; el.querySelector("audio").src = url; }
  }
}
function smBar(){
  if(SM.rec) return `<div class="sm-bar rec"><span class="sm-dot"></span><b class="num" id="smClock">${smClock(SM.rec.sec||0)}</b><span class="sub">${t("smRec")}</span>
    <button type="button" class="btn sm" data-act="smRecCancel">${t("smCancel")}</button><button type="button" class="btn sm primary" data-act="smRecSend">${icon("send")}${t("smSend")}</button></div>`;
  if(SM.busy) return `<div class="sm-bar"><span class="sub">${t("smUp")}</span></div>`;
  return `<div class="sm-bar"><label class="btn sm ghost">${icon("image")}${t("smPhoto")}<input type="file" id="smImg" accept="image/*" hidden></label>
    <label class="btn sm ghost">${icon("video")}${t("smVideo")}<input type="file" id="smVid" accept="video/*" hidden></label>
    <button type="button" class="btn sm ghost" data-act="smRec">${icon("mic")}${t("smVoice")}</button></div>`;
}
const _ticketsView = ticketsView;
ticketsView = function(){
  const list = CS.tickets, tk = list && CS.ticketId && list.find(x=>x.id===CS.ticketId);
  if(!tk) return _ticketsView();
  const head = _ticketsView().split('<div class="panel">')[0];   // the filter row
  const who = m => m.role==="support"?t("team"):m.role==="ai"?t("assistant"):esc(tk.name||tk.company||t("you"));
  return head + `<div class="panel"><button class="linkbtn self-start" data-act="tback">${icon(LANG==="en"?"chevE":"chevS")}${t("back")}</button>
    <div class="whead"><div class="col"><b>${esc(tk.company||t("aPublic"))}</b><span class="sub">${esc(tk.name||"")} ${tk.contact?`· <span class="ltr sel">${esc(tk.contact)}</span>`:""}</span></div><span class="pill ${tk.status==="answered"?"good":tk.status==="closed"?"":"warn"}">${t("tStatus_"+tk.status)}</span></div>
    <div class="msgs flat">${(tk.messages||[]).map(m=>{ const att = m.att && typeof m.att==="object" ? m.att : null, auto = att && SM_AUTO.includes(String(m.text||"").trim());
      return `<div class="bubble ${m.role==="support"?"me":m.role==="ai"?"ai":"team"}${att?" has-att":""}"><span class="who-l">${who(m)}</span>${att?smMedia(att):""}${auto?"":esc(m.text||"").replace(/\n/g,"<br>")}</div>`; }).join("")}</div>
    ${smBar()}
    <form id="replyForm" class="aform"><textarea id="replyText" rows="3" maxlength="4000" placeholder="${esc(t("replyPh"))}"></textarea>
    <div class="two"><button class="btn primary" type="submit" data-close="0">${t("aReply")}</button><button class="btn" type="submit" data-close="1">${t("aReplyClose")}</button></div></form></div>`;
};
const _render = render;
render = function(){
  if(CS.screen==="pk"){ app.innerHTML = shellAuth(t("pkTitle"), t("pkSub"), `<div class="aform"><button class="btn primary big" data-act="pkGo">${icon("face")}${t("pkLogin")}</button>
      <button class="linkbtn" data-act="pkUseCode">${t("pkUseCode")}</button></div>`); return; }
  // keep a playing voice note / video going when the list refreshes in the background
  if(CS.screen==="app" && CS.tab==="tickets" && SM.quiet && [...document.querySelectorAll(".msgs audio, .msgs video")].some(m=>!m.paused && !m.ended)) return;
  _render();
  if(CS.screen==="login" && pkCan()){
    const f = document.getElementById("loginForm");
    if(f && !document.getElementById("pkBtn")) f.insertAdjacentHTML("beforebegin", `<div class="aform"><button class="btn primary big" id="pkBtn" data-act="pkGo">${icon("face")}${t("pkLogin")}</button><span class="hint pk-or">${t("pkOr")}</span></div>`);
  }
  if(CS.screen==="app"){
    if(CS.tab==="tickets") smHydrate();
    if(CS.pkOffer && pkCan() && !document.getElementById("pkOffer")){
      const a = document.querySelector(".admin .seg"); if(a) a.insertAdjacentHTML("beforebegin", `<div class="panel" id="pkOffer"><div class="who">${icon("face","big")}<div class="col"><b>${t("pkAddT")}</b><span class="sub">${t("pkAddS")}</span></div></div>
        <div class="two"><button class="btn primary" data-act="pkAdd">${icon("face")}${t("pkAdd")}</button><button class="btn ghost" data-act="pkLater">${t("pkLater")}</button></div></div>`);
    }
  }
};
{ const _load = loadTickets; loadTickets = async function(){ SM.quiet = true; try{ await _load.apply(this, arguments); } finally{ SM.quiet = false; } smCleanup(); }; }

async function smSend(f){
  const tid = CS.ticketId; if(!f || !tid) return;
  SM.busy = true; render();
  try{
    const path = `${tid}/${smName(f.ext)}`;
    const up = await sb.storage.from(SM_BUCKET).upload(path, f.blob, { contentType:f.type, upsert:false, cacheControl:"3600" });
    if(up.error) throw up.error;
    const { data, error } = await sb.rpc("admin_attach", { p_id:tid, p_path:path, p_kind:f.kind, p_text:null, p_dur:f.dur||null });
    if(error) throw error; if(data===false) throw new Error("not sent");
    toast(t("smSent")); try{ sb.functions.invoke("push", {body:{mode:"ping"}}).catch(()=>{}); }catch(_){}
  }catch(e){ toast(t("smFail")); }
  finally{ SM.busy = false; await loadTickets(); }
}
async function smShrink(file){
  let bmp; try{ bmp = await createImageBitmap(file); }catch(e){ try{ bmp = await new Promise((res,rej)=>{ const i = new Image(), u = URL.createObjectURL(file); i.onload = ()=>{ URL.revokeObjectURL(u); res(i); }; i.onerror = ()=>{ URL.revokeObjectURL(u); rej(); }; i.src = u; }); }catch(_){ return null; } }
  const k = Math.min(1, 1800/Math.max(bmp.width, bmp.height)), c = document.createElement("canvas"); c.width = Math.round(bmp.width*k); c.height = Math.round(bmp.height*k);
  const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0,0,c.width,c.height); g.drawImage(bmp, 0, 0, c.width, c.height);
  for(const q of [0.82, 0.7, 0.55]){ const b = await new Promise(r=>c.toBlob(r, "image/jpeg", q)); if(b && b.size <= 4*1024*1024) return b; } return null;
}
const smDuration = file => new Promise(res=>{ const v = document.createElement("video"), u = URL.createObjectURL(file); let done = false;
  const end = d => { if(done) return; done = true; URL.revokeObjectURL(u); res(d); }; v.preload = "metadata"; v.muted = true;
  v.onloadedmetadata = ()=>end(isFinite(v.duration)?v.duration:null); v.onerror = ()=>end(null); setTimeout(()=>end(null), 6000); v.src = u; });
document.addEventListener("change", async e=>{
  const id = e.target && e.target.id; if(id!=="smImg" && id!=="smVid") return;
  const file = e.target.files && e.target.files[0]; e.target.value = ""; if(!file) return;
  if(id==="smImg"){ const blob = await smShrink(file); if(!blob){ toast(t("smBadImg")); return; } return smSend({ blob, type:"image/jpeg", ext:"jpg", kind:"image" }); }
  const type = String(file.type||""); if(!/^video\/(mp4|quicktime|webm)$/.test(type)){ toast(t("smBadType")); return; }
  if(file.size > SM_VIDEO_MAX){ toast(t("smBig")); return; }
  const d = await smDuration(file); if(d && d > SM_VIDEO_SEC + 1){ toast(t("smLong")); return; }
  smSend({ blob:file, type, ext:/quicktime/.test(type)?"mov":/webm/.test(type)?"webm":"mp4", kind:"video", dur:d?Math.round(d):null });
});
Object.assign(ACT, {
  smRec: async () => {
    if(SM.rec || SM.busy) return;
    if(!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder)){ toast(t("smNoRec")); return; }
    let stream; try{ stream = await navigator.mediaDevices.getUserMedia({ audio:{ echoCancellation:true, noiseSuppression:true } }); }catch(e){ toast(t("smMic")); return; }
    let mime = ""; for(const m of ["audio/mp4","audio/webm;codecs=opus","audio/webm","audio/ogg;codecs=opus"]) try{ if(MediaRecorder.isTypeSupported(m)){ mime = m; break; } }catch(_){}
    let mr; try{ mr = mime ? new MediaRecorder(stream, { mimeType:mime, audioBitsPerSecond:32000 }) : new MediaRecorder(stream); }catch(e){ stream.getTracks().forEach(x=>x.stop()); toast(t("smNoRec")); return; }
    const r = SM.rec = { mr, stream, chunks:[], sec:0, start:Date.now(), send:false };
    mr.ondataavailable = ev => { if(ev.data && ev.data.size) r.chunks.push(ev.data); };
    mr.onstop = () => { clearInterval(r.iv); r.stream.getTracks().forEach(x=>x.stop()); SM.rec = null; render();
      if(!r.send || !r.chunks.length) return;
      const type = String(mr.mimeType || mime || "audio/webm").split(";")[0];
      smSend({ blob:new Blob(r.chunks, {type}), type, ext:/mp4|m4a|aac/.test(type)?"m4a":/ogg/.test(type)?"ogg":"webm", kind:"audio", dur:Math.max(1, Math.round((Date.now()-r.start)/1000)) }); };
    r.iv = setInterval(()=>{ r.sec = Math.round((Date.now()-r.start)/1000); const c = document.getElementById("smClock"); if(c) c.textContent = smClock(r.sec); if(r.sec >= SM_VOICE_SEC){ r.send = true; try{ mr.stop(); }catch(_){} } }, 250);
    mr.start(1000); render();
  },
  smRecSend: () => { if(SM.rec){ SM.rec.send = true; try{ SM.rec.mr.stop(); }catch(_){} } },
  smRecCancel: () => { if(SM.rec){ SM.rec.send = false; try{ SM.rec.mr.stop(); }catch(_){} } },
});
// once a day: delete files from conversations closed more than 90 days ago (and uploads that were never sent)
async function smCleanup(){
  try{ const d = new Date().toISOString().slice(0,10); if(localStorage.getItem("smClean")===d) return; localStorage.setItem("smClean", d); }catch(e){ return; }
  try{ const { data } = await sb.rpc("admin_support_cleanup_list"); const all = Array.isArray(data) ? data : [];
    for(let i=0;i<all.length;i+=100) await sb.storage.from(SM_BUCKET).remove(all.slice(i,i+100)); }catch(e){}
}

/* ---------- Face ID (passkeys) ---------- */
const pkCan = () => !!(window.PublicKeyCredential && navigator.credentials && window.isSecureContext);
const pkB = { dec:s => { const p = s.replace(/-/g,"+").replace(/_/g,"/") + "=".repeat((4 - s.length % 4) % 4); return Uint8Array.from(atob(p), c=>c.charCodeAt(0)).buffer; },
  enc:buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"") };
const pkCall = async body => { const { data, error } = await sb.functions.invoke("admin-passkey", { body }); if(error || !data || data.error) throw new Error((data && data.error) || "failed"); return data; };
async function pkLogin(){
  if(CS.pkBusy) return; CS.pkBusy = true;
  try{
    const o = await pkCall({ mode:"auth-options" }), op = o.options;
    const cred = await navigator.credentials.get({ publicKey:{ challenge:pkB.dec(op.challenge), rpId:op.rpId, timeout:op.timeout, userVerification:op.userVerification || "required", allowCredentials:[] } });
    if(!cred) throw new Error("cancelled");
    const r = cred.response, response = { id:cred.id, rawId:pkB.enc(cred.rawId), type:cred.type, clientExtensionResults:(cred.getClientExtensionResults && cred.getClientExtensionResults()) || {},
      response:{ clientDataJSON:pkB.enc(r.clientDataJSON), authenticatorData:pkB.enc(r.authenticatorData), signature:pkB.enc(r.signature), userHandle:r.userHandle ? pkB.enc(r.userHandle) : undefined } };
    const v = await pkCall({ mode:"auth-verify", cid:o.cid, response });
    const { error } = await sb.auth.verifyOtp({ token_hash:v.token_hash, type:"magiclink" }); if(error) throw error;
    const g = await sb.rpc("admin_claim_unlock", { p_grant:v.grant }); if(g.error || g.data!==true) throw new Error("unlock");
    CS.msg = ""; await afterPassword();
  }catch(e){ if(!/cancel|abort|NotAllowed/i.test(String(e && (e.name+" "+e.message)))){ CS.msg = t("pkFail"); CS.msgType = "err"; } if(CS.screen!=="app") render(); }
  finally{ CS.pkBusy = false; }
}
async function pkAdd(){
  try{
    const o = await pkCall({ mode:"reg-options" }), op = o.options;
    const cred = await navigator.credentials.create({ publicKey:{ challenge:pkB.dec(op.challenge), rp:op.rp, user:{ id:pkB.dec(op.user.id), name:op.user.name, displayName:op.user.displayName },
      pubKeyCredParams:op.pubKeyCredParams, timeout:op.timeout, attestation:"none", authenticatorSelection:op.authenticatorSelection,
      excludeCredentials:(op.excludeCredentials||[]).map(c=>({ type:"public-key", id:pkB.dec(c.id), transports:c.transports })) } });
    if(!cred) throw new Error("cancelled");
    const r = cred.response, response = { id:cred.id, rawId:pkB.enc(cred.rawId), type:cred.type, clientExtensionResults:(cred.getClientExtensionResults && cred.getClientExtensionResults()) || {},
      response:{ clientDataJSON:pkB.enc(r.clientDataJSON), attestationObject:pkB.enc(r.attestationObject), transports:(r.getTransports && r.getTransports()) || [] } };
    await pkCall({ mode:"reg-verify", cid:o.cid, response });
    CS.pkOffer = false; toast(t("pkAdded")); if(CS.tab==="audit") loadAudit(); else render();
  }catch(e){ if(!/cancel|abort|NotAllowed/i.test(String(e && (e.name+" "+e.message)))) toast(t("pkAddFail")); }
}
Object.assign(ACT, {
  pkGo: () => pkLogin(),
  pkUseCode: async () => { CS.pkSkip = true; await afterPassword(); },
  pkAdd: () => pkAdd(),
  pkLater: () => { CS.pkOffer = false; try{ localStorage.setItem("pkLater", String(Date.now())); }catch(e){} render(); },
  pkRemove: async (id, el) => { if(!armed(el, t("pkRemoveQ"))) return; const { error } = await sb.rpc("admin_passkey_remove", { p_id:id }); toast(error ? t("aFail") : "✓"); loadAudit(); },
});
// signed in with the password: if this admin has Face ID, offer it before the code
{ const _after = afterPassword; afterPassword = async function(){
    const { data:who } = await sb.rpc("admin_whoami");
    if(who && who.listed && !who.mfa && who.passkeys > 0 && pkCan() && !CS.pkSkip){ CS.screen = "pk"; render(); return; }
    CS.pkSkip = false;
    if(who && who.mfa){ let later = 0; try{ later = Number(localStorage.getItem("pkLater"))||0; }catch(e){}
      CS.pkOffer = !(who.passkeys > 0) && pkCan() && Date.now() - later > 7*86400e3; }
    return _after.apply(this, arguments);
  }; }
// the security tab lists this admin's Face ID devices
{ const _loadAudit = loadAudit; loadAudit = async function(){ try{ const r = await sb.rpc("admin_passkeys_list"); CS.pks = r.error ? null : (r.data || []); }catch(e){ CS.pks = null; } return _loadAudit.apply(this, arguments); }; }
{ const _auditView = auditView; auditView = function(){
    const pks = CS.pks, en = LANG==="en";
    const pk = `<div class="panel"><span class="label">${icon("face")} ${t("pkDevices")}</span>${pks && pks.length ? `<div class="list">${pks.map(p=>`<div class="row"><div class="m"><b>${esc(p.device||"—")}</b><span class="sub">${ago(p.created_at)}${p.last_used_at?` · ${en?"last used":"آخر استعمال"} ${ago(p.last_used_at)}`:""}</span></div><button class="btn sm ghost" data-act="pkRemove" data-id="${esc(p.id)}">${t("pkRemove")}</button></div>`).join("")}</div>` : `<span class="sub">${t("pkNone")}</span>`}
      ${pkCan() ? `<button class="btn" data-act="pkAdd">${icon("face")}${t("pkAdd")}</button>` : ""}</div>`;
    return pk + _auditView();
  }; }
if(["login","pk"].includes(CS.screen)) render();

/* =====================================================================
   v38 — the conversation works like Instagram:
   replying keeps you inside the conversation (even when the ticket leaves the current filter),
   the newest message stays at the bottom of its own scrolling box, and a refresh never throws you to the top.
   ===================================================================== */
{
  const CV = { justSent:false, opened:null };
  // one render per load: the open conversation stays in the list even after it leaves the current filter
  loadTickets = async function(){
    SM.quiet = true;
    try{ await load38(); } finally{ SM.quiet = false; }
    smCleanup();
  };
  async function load38(){
    const keep = CS.ticketId;
    const { data, error } = await sb.rpc("admin_tickets", {p_status: CS.ticketFilter==="all" ? null : CS.ticketFilter});
    if(error) return guardFail();
    let list = data || [];
    if(keep && !list.some(x=>x.id===keep)){
      try{ const r = await sb.rpc("admin_tickets", {p_status:null}); const tk = (r.data||[]).find(x=>x.id===keep); if(tk) list = [tk, ...list]; }catch(e){}
    }
    CS.tickets = list; render();
  }
  // remember where you were, render, then put you back (or at the newest message)
  const _r38 = render;
  render = function(){
    const box = document.querySelector(".msgs.flat"), y = scrollY;
    const was = box ? { top:box.scrollTop, bottom: box.scrollHeight - box.scrollTop - box.clientHeight < 40, id:CS.ticketId } : null;
    const r = _r38.apply(this, arguments);
    try{
      const nb = CS.screen==="app" && CS.tab==="tickets" && CS.ticketId ? document.querySelector(".msgs.flat") : null;
      if(nb){
        nb.classList.add("thread");
        const fresh = CV.opened !== CS.ticketId;
        if(fresh || CV.justSent || !was || was.id!==CS.ticketId || was.bottom) nb.scrollTop = nb.scrollHeight;
        else nb.scrollTop = was.top;
        if(fresh){ CV.opened = CS.ticketId; const f = document.getElementById("replyForm"); if(f) f.scrollIntoView({block:"end"}); }
        else window.scrollTo(0, CV.justSent && CV.y != null ? CV.y : y);
        if(CV.justSent){ CV.justSent = false; CV.y = null; const ta = document.getElementById("replyText"); if(ta) ta.focus({preventScroll:true}); }
      } else if(!CS.ticketId) CV.opened = null;
    }catch(e){}
    return r;
  };
  // a reply is "just sent": the thread goes to the bottom so you see it, the page stays where it is
  document.addEventListener("submit", e => { if(e.target && e.target.id==="replyForm"){ CV.justSent = true; CV.y = scrollY; } }, true);
  // Enter sends, Shift+Enter makes a new line (like Instagram on a computer)
  document.addEventListener("keydown", e => {
    if(e.target && e.target.id==="replyText" && e.key==="Enter" && !e.shiftKey && !e.isComposing && matchMedia("(pointer:fine)").matches){
      e.preventDefault(); const f = document.getElementById("replyForm"), b = f && f.querySelector('button[data-close="0"]'); if(b) f.requestSubmit(b);
    }
  });
}
