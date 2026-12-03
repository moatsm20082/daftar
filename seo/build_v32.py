# v32: صفحات بحث جوجل الجديدة (جو فوترة، فواتير ضريبية، الموزعين، المحاسبين، العملات) + نسخ إنجليزية.
# بتستعمل صفحة /for/shops/ كقالب عشان نفس التصميم. شغّل:  python3 seo/build_v32.py
import json, os, re, html
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "docs")
SITE = "https://daftarapp.co"
TPL = open(os.path.join(ROOT, "for", "shops", "index.html"), encoding="utf-8").read()
E = html.escape

PAGES = [
 dict(path="/jofotara/", lang="ar", img="p-invoice.webp", alt="فاتورة بيع مع رمز QR",
  title="برنامج فواتير مربوط مع جو فوترة", desc="ابعت فواتيرك لنظام الفوترة الوطني الأردني (جو فوترة) من تلفونك، ورمز QR بيرجع على الفاتورة لحاله. ضريبة عامة وخاصة، مرتجعات، وتقرير الضريبة لكل فترة.",
  kicker="الربط مع جو فوترة", h1="فواتيرك لجو فوترة<br>بكبسة وحدة.", lead="دفتر مربوط مع نظام الفوترة الوطني الأردني. بتعمل الفاتورة، بتكبس «ابعت للضريبة»، وبيرجع رمز QR الرسمي عليها.",
  feats=[("ربط بمفاتيحك","بتحط الرقم الضريبي ومفاتيح جو فوترة مرة وحدة، ومحفوظين مشفّرين."),("فاتورة ضريبية ومرتجع","فواتير بيع وإشعارات دائن على الفاتورة الأصلية، بنفس الرقم التسلسلي."),("ضريبة عامة وخاصة","نسب الضريبة العامة، والضريبة الخاصة على كل سطر للمسجلين فيها."),("تقرير الضريبة","ضريبة المبيعات والمشتريات والصافي لكل فترة، جاهز للإقرار ومع Excel."),("الفواتير المتكررة","الفواتير الشهرية بتنبعت للضريبة لحالها إذا بدك."),("رابط للزبون","الزبون بيفتح الفاتورة مع رمز QR من الواتساب بدون حساب.")],
  faq=[("هل دفتر معتمد من الضريبة؟","دفتر مربوط مع نظام الفوترة الوطني (جو فوترة) بالواجهة الرسمية، والفواتير بتنبعت بمفاتيح شركتك نفسها."),("من وين بجيب مفاتيح جو فوترة؟","من بوابة جو فوترة بحساب شركتك: بتنشئ تسلسل مصدر الدخل وبتطلّع Client ID و Secret Key."),("إذا قطع النت وقت الإرسال؟","الفاتورة بتضل «بالانتظار» وبتنعاد بنفس الرقم والـ UUID، فما بتتكرر عند الضريبة.")]),
 dict(path="/tax-invoice/", lang="ar", img="p-invoice.webp", alt="فاتورة ضريبية",
  title="برنامج فواتير ضريبية مجاني", desc="اعمل فاتورة ضريبية من تلفونك بثواني: الزبون، الأصناف، الضريبة والخصم. اطبعها PDF أو ابعتها واتساب، وتابع المدفوع والباقي.",
  kicker="فواتير ضريبية", h1="فاتورة ضريبية<br>من تلفونك بثواني.", lead="الأصناف والضريبة والخصم بيتحسبوا لحالهم. اطبعها، ابعتها واتساب، أو ابعتها لجو فوترة.",
  feats=[("الضريبة محسوبة","16% أو أي نسبة، شامل أو غير شامل، على كل سطر."),("PDF وطباعة","فاتورة مرتبة بشعارك، أو وصل حراري من نقطة البيع."),("المدفوع والباقي","سندات قبض على الفاتورة، وكشف حساب لكل زبون."),("عروض أسعار","حوّل عرض السعر لفاتورة بكبسة."),("عملة ثانية","فاتورة بالدولار والدفاتر بعملتك، بسعر اليوم."),("جو فوترة","ابعتها للضريبة وبيرجع رمز QR الرسمي.")],
  faq=[("الفاتورة فيها رقم تسلسلي؟","آه، كل فاتورة إلها رقم تلقائي بيكمل ورا اللي قبلها."),("بقدر أحط شعار شركتي؟","آه، من إعدادات الشركة."),("بقدر أعمل فاتورة بالدولار؟","آه، بتختار عملة الفاتورة وسعر الصرف، والحسابات بتضل بعملة شركتك.")]),
 dict(path="/for/distributors/", lang="ar", img="p-today.webp", alt="شاشة اليوم",
  title="برنامج للموزعين والمندوبين", desc="خطوط سير لكل يوم، زيارة المحلات بالترتيب، بيع وتحصيل ومرتجع من التلفون، تحميل السيارة وجردها آخر اليوم، وتقرير المندوب على الواتساب.",
  kicker="دفتر للموزعين", h1="خط السير والمحلات<br>والتحصيل بتلفونك.", lead="رتّب محلاتك على خطوط لكل يوم، وزورها بالترتيب: بيع، تحصيل، مرتجع، أو «ما في طلب». وبآخر اليوم التقرير جاهز.",
  feats=[("خطوط سير","لكل خط أيامه ومحلاته بالترتيب، ومين المندوب."),("زيارة المحل","بيع، تحصيل، مرتجع، أو «ما في طلب»، وكل محل بيتعلّم لما تخلص."),("ديون المحلات","قدام كل محل كم عليه قبل ما تدخل."),("السيارة","تحميل الصبح وجرد آخر اليوم، والفرق بيطلع لحاله."),("تقرير المندوب","زيارات ومبيعات وتحصيل ومرتجعات، بتنبعت واتساب."),("صلاحيات","المندوب بيشوف البيع والتحصيل بس، مش كل حسابات الشركة.")],
  faq=[("كل مندوب إله حساب لحاله؟","آه، بتضيفه للفريق بقالب «مندوب مبيعات» وبيدخل بإيميله."),("بيشتغل بدون نت؟","المبيعات والتحصيل والزيارات بتنحفظ على التلفون وبتنرفع لما يرجع النت."),("بقدر أطبع فاتورة للمحل؟","آه، PDF أو وصل حراري، أو رابط للمحل على الواتساب.")]),
 dict(path="/for/accountants/", lang="ar", img="d-home.webp", alt="لوحة دفتر",
  title="دفتر للمحاسبين", desc="صاحب الشركة بيعطيك دخول على حساباته بصلاحية محددة: قيود، ميزانية، تقرير الضريبة، وتصدير Excel. ولكل موظف قسمه: مشتريات، مبيعات، كاشير، مستودع.",
  kicker="دفتر للمحاسبين", h1="ادخل على حسابات<br>زباينك بصلاحيتك.", lead="الزبون بيبعتلك رابط، وبتدخل بإيميلك على أقسامه: الحسابات، الضريبة، التقارير، بدون ما تشوف اللي مش إلك.",
  feats=[("صلاحيات بالأقسام","مبيعات، مشتريات، صندوق، مخزون، موظفين… وكل قسم: يشوف، يضيف، أو كامل."),("قيود وميزانية","دليل حسابات، قيود يومية، ميزان مراجعة وقائمة دخل."),("تقرير الضريبة","المبيعات والمشتريات والصافي لكل فترة."),("Excel","كل البيانات بشيت لكل قسم."),("سجل النشاط","مين سجّل شو ومتى."),("سلة محذوفات","30 يوم، واللي بينحذف بيرجع.")],
  faq=[("الحماية بالشاشة بس؟","لا، القواعد مطبّقة بقاعدة البيانات نفسها، فالمستخدم ما بيوصل لقسم مش إله حتى من برا التطبيق."),("بقدر أحصر موظف بفرع واحد؟","آه، بتختار المشاريع أو الفروع اللي بيشتغل عليها."),("الإعدادات مين بيغيّرها؟","صاحب الحساب بس.")]),
 dict(path="/multi-currency/", lang="ar", img="p-invoice.webp", alt="فاتورة بعملة ثانية",
  title="برنامج محاسبة بالدولار والليرة", desc="سجّل الفواتير والمصاريف بالدولار أو أي عملة بسعر اليوم، والدفاتر بتضل بعملة شركتك. الأسعار بتتحدّث لحالها كل يوم.",
  kicker="عملات متعددة", h1="بالدولار أو بالليرة،<br>والحساب صح.", lead="فاتورة أو مصروف بعملة ثانية، والسعر بيتعبّى لحاله. وكل يوم الصبح الأسعار بتتحدّث لحالها، بدون ما تغيّر إشي.",
  feats=[("سعر اليوم","السعر الرسمي بيتعبّى لحاله كل يوم."),("بدون تعب","ما بتغيّر الأسعار بإيدك، بتتحدّث كل يوم."),("فاتورة بالدولار","الأسعار بالدولار، والدفاتر والضريبة بعملة شركتك."),("مصاريف ودخل","بأي عملة، مع المبلغ الأصلي والسعر محفوظين."),("تقارير بعملة وحدة","الأرباح والأرصدة كلها محسوبة صح."),("كل العملات العربية","والدولار واليورو والليرة التركية وغيرها.")],
  faq=[("وين بحط سعر الصرف؟","من المزيد ← أسعار الصرف، أو مباشرة جوا الفاتورة أو المصروف."),("الفاتورة بتنطبع بأي عملة؟","بعملة شركتك، ومكتوب عليها قيمتها بالعملة الثانية والسعر."),("بيغيّر الفواتير القديمة إذا تغيّر السعر؟","لا، كل فاتورة بتضل بالسعر اللي انعملت فيه.")]),
 dict(path="/en/jofotara/", lang="en", img="en-p-invoice.webp", alt="Sale invoice with QR",
  title="Invoicing app linked with JoFotara", desc="Send your invoices to Jordan's national e-invoicing system (JoFotara) from your phone and get the official QR on each invoice. General and special tax, credit notes and a sales-tax report.",
  kicker="JoFotara e-invoicing", h1="Invoices to JoFotara<br>in one tap.", lead="Daftar is linked with Jordan's national e-invoicing system. Create the invoice, tap “Send to JoFotara”, and the official QR comes back on it.",
  feats=[("Your own keys","Enter your tax number and JoFotara keys once; they are stored encrypted."),("Invoices and credit notes","Credit notes reference the original invoice and its UUID."),("General and special tax","Standard rates, plus a special-tax amount per line for registered companies."),("Sales-tax report","Output, input and net tax for any period, with Excel."),("Recurring invoices","Monthly invoices can go to JoFotara by themselves."),("Customer link","Customers open the invoice with its QR from WhatsApp, no account.")],
  faq=[("Is Daftar approved by the tax department?","Daftar is linked with the national e-invoicing system (JoFotara) through the official interface, using your company's own keys."),("Where do I get the JoFotara keys?","From the JoFotara portal under your company: create the income-source sequence and copy the Client ID and Secret Key."),("What if the connection drops while sending?","The invoice stays pending and is resent with the same number and UUID, so it is never duplicated.")]),
 dict(path="/en/accounting-app/", lang="en", img="en-p-home.webp", alt="Daftar home screen",
  title="Free accounting app for small businesses", desc="Invoices, expenses, cheques, stock, point of sale, staff and payroll on your phone, in Arabic and English. Linked with JoFotara, with team permissions by section.",
  kicker="Accounting on your phone", h1="Your whole business,<br>one app.", lead="Invoices, expenses, cheques, stock, staff and payroll, in Arabic and English. Free to start.",
  feats=[("Invoices and quotes","Print, send on WhatsApp, or send to JoFotara."),("Expenses and income","By project or branch, with photos of receipts."),("Cheques","Incoming and outgoing, with due-date reminders."),("Stock and POS","Warehouses, barcode sales and receipts."),("Staff and payroll","Attendance from the worker's phone, advances and salaries."),("Team permissions","Each person only sees their sections and branches.")],
  faq=[("Does it work offline?","Sales, receipts and expenses are kept on the phone and sync when you're back online."),("Can my accountant use it?","Yes, invite them with the sections they need."),("Which currencies?","Any currency, with daily exchange rates for invoices and expenses in another one.")]),
]

ALL_AR = [("/jofotara/","الربط مع جو فوترة"),("/tax-invoice/","فواتير ضريبية"),("/for/distributors/","دفتر للموزعين"),("/for/accountants/","دفتر للمحاسبين"),("/multi-currency/","محاسبة بالدولار والليرة"),
          ("/for/shops/","دفتر للمحلات"),("/for/contractors/","دفتر للمقاولين"),("/for/restaurants/","دفتر للمطاعم والكافيهات"),("/for/salons/","دفتر للصالونات"),("/for/clinics/","دفتر للعيادات")]
ALL_EN = [("/en/accounting-app/","Accounting app"),("/en/jofotara/","JoFotara e-invoicing"),("/en/","Daftar")]

def build(p):
    s = TPL
    en = p["lang"] == "en"
    url = SITE + p["path"]
    faq_ld = [{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in p["faq"]]},
              {"@context":"https://schema.org","@type":"SoftwareApplication","name":"Daftar" if en else "دفتر","url":url,"applicationCategory":"BusinessApplication","operatingSystem":"Web, Android, iOS, Windows","inLanguage":p["lang"],"offers":{"@type":"Offer","price":"0","priceCurrency":"JOD"}}]
    s = re.sub(r'<html lang="ar" dir="rtl">', f'<html lang="{p["lang"]}" dir="{"ltr" if en else "rtl"}">', s, 1)
    s = re.sub(r"<title>.*?</title>", f"<title>{E(p['title'])} | {'Daftar' if en else 'دفتر'}</title>", s, 1)
    s = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{E(p["desc"])}">', s, 1)
    s = re.sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{url}">', s, 1)
    s = re.sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{E(p["title"])}">', s, 1)
    s = re.sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{E(p["desc"])}">', s, 1)
    s = re.sub(r'<script type="application/ld\+json">.*?</script>', '<script type="application/ld+json">' + json.dumps(faq_ld, ensure_ascii=False).replace("</", "<\\/") + '</script>', s, 1, flags=re.S)
    s = re.sub(r'<p class="lp-kicker">.*?</p>', f'<p class="lp-kicker">{E(p["kicker"])}</p>', s, 1)
    s = re.sub(r'<h1 class="lp-title">.*?</h1>', f'<h1 class="lp-title">{p["h1"]}</h1>', s, 1)
    s = re.sub(r'<p class="lp-lead">.*?</p>', f'<p class="lp-lead">{E(p["lead"])}</p>', s, 1)
    s = re.sub(r'<img src="/get/media/[^"]+" alt="[^"]*"', f'<img src="/get/media/{p["img"]}" alt="{E(p["alt"])}"', s, 1)
    feats = "".join(f"<li><b>{E(a)}</b><span>{E(b)}</span></li>" for a,b in p["feats"])
    s = re.sub(r'<h2 class="sec-title">شو بيعملك دفتر</h2><ul class="lp-list">.*?</ul>', f'<h2 class="sec-title">{"What Daftar does" if en else "شو بيعملك دفتر"}</h2><ul class="lp-list">{feats}</ul>', s, 1, flags=re.S)
    faqs = "".join(f"<details><summary>{E(q)}</summary><p>{E(a)}</p></details>" for q,a in p["faq"])
    s = re.sub(r'<h2 class="sec-title">أسئلة سريعة</h2><div class="faq__list">.*?</div></div></section>', f'<h2 class="sec-title">{"Quick questions" if en else "أسئلة سريعة"}</h2><div class="faq__list">{faqs}</div></div></section>', s, 1, flags=re.S)
    links = ALL_EN if en else ALL_AR
    s = re.sub(r'<nav class="foot__links" aria-label="دفتر لكل شغل">.*?</nav>', f'<nav class="foot__links" aria-label="{"Daftar" if en else "دفتر لكل شغل"}">' + "".join(f'<a href="{h}">{E(t)}</a>' for h,t in links if h != p["path"]) + "</nav>", s, 1, flags=re.S)
    if en:
        s = s.replace('aria-label="دفتر"><svg', 'aria-label="Daftar"><svg').replace("<span>دفتر</span></a>", "<span>Daftar</span></a>")
        s = s.replace('href="/#download">نزّل التطبيق</a>', 'href="/en/#download">Get the app</a>')
        s = s.replace('href="/#download" data-track="for_get">نزّل دفتر</a>', 'href="/en/#download" data-track="for_get">Get Daftar</a>')
        s = s.replace('data-track="for_demo">جرّب بدون تسجيل</a>', 'data-track="for_demo">Try without signing up</a>')
        s = s.replace('<h2 class="sec-title">جاهز تبلّش؟</h2><a class="btn btn--light btn--lg" href="/#download">نزّل دفتر ببلاش</a>', '<h2 class="sec-title">Ready to start?</h2><a class="btn btn--light btn--lg" href="/en/#download">Get Daftar free</a>')
        s = re.sub(r'<nav class="foot__links" aria-label="روابط">.*?</nav>', '<nav class="foot__links" aria-label="Links"><a href="/en/">Home</a><a href="/privacy.html">Privacy</a></nav>', s, 1, flags=re.S)
    leftover = re.findall(r"[؀-ۿ]{3,}", re.sub(r"<script.*?</script>", "", s, flags=re.S)) if en else []
    out = os.path.join(ROOT, p["path"].strip("/"), "index.html")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w", encoding="utf-8").write(s)
    return out, leftover[:5]

for p in PAGES:
    o, left = build(p)
    print(p["path"], "ok", ("LEFTOVER AR: " + " ".join(left)) if left else "")

# footer of the older sector pages: link the new ones too
for f in ["shops","contractors","restaurants","salons","clinics"]:
    fp = os.path.join(ROOT, "for", f, "index.html"); s = open(fp, encoding="utf-8").read()
    path = f"/for/{f}/"
    s = re.sub(r'<nav class="foot__links" aria-label="دفتر لكل شغل">.*?</nav>', '<nav class="foot__links" aria-label="دفتر لكل شغل">' + "".join(f'<a href="{h}">{E(t)}</a>' for h,t in ALL_AR if h != path) + "</nav>", s, 1, flags=re.S)
    open(fp, "w", encoding="utf-8").write(s)

# sitemap
sm = os.path.join(ROOT, "sitemap.xml"); s = open(sm, encoding="utf-8").read()
for p in PAGES:
    loc = SITE + p["path"]
    if loc not in s:
        s = s.replace("</urlset>", f"  <url><loc>{loc}</loc><lastmod>2026-12-02</lastmod><priority>0.85</priority></url>\n</urlset>")
open(sm, "w", encoding="utf-8").write(s)
print("sitemap ok")
