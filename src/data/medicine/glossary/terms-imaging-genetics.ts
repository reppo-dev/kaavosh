import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Medicine Glossary (Part 5/6): Imaging, Pathology & Screening (18) + Genetics & Molecular Biology (18) = 36 terms.
 * Consumed by: src/data/medicine/glossary/index.ts & /domains/medicine/glossary.
 */
export const medicineTermsImagingGenetics: GlossaryTerm[] = [
  /* ───────────── Imaging, Pathology & Screening (18) ───────────── */
  {
    term: "X-Ray (Radiography)",
    fa: "رادیوگرافی (اشعه ایکس)",
    category: "imaging-diagnostics",
    definition: {
      fa: "سریع‌ترین تصویربرداری پزشکی با دوز بسیار کم پرتو یونیزان که استخوان‌های متراکم (سفید) و هوای ریه (سیاه) را عالی تفکیک می‌کند و خط اول بررسی شکستگی و عفونت ریه است.",
      en: "Fast, low-dose ionizing-radiation imaging excelling at bone fractures and chest/lung evaluation because dense bone absorbs rays (white) while air passes them (black).",
    },
    analogy: {
      fa: "مثل انداختن سایهٔ دست روی دیوار با چراغ‌قوه، با این تفاوت که نور اشعه از بافت نرم رد می‌شود و پشت استخوان سایه می‌اندازد.",
      en: "Like casting a shadowgram where soft tissue stays translucent and dense bone casts a crisp bright shadow.",
    },
    inConversation: {
      fa: "«دوز پرتو در یک عکس سادهٔ قفسهٔ سینه تقریباً معادل چند روز پرتوگیری طبیعی زمین است.»",
      en: "“A standard chest X-ray carries roughly the same radiation dose as a few days of natural background exposure.”",
    },
    related: ["CT Scan", "MRI", "DEXA Scan"],
  },
  {
    term: "CT Scan",
    fa: "سی‌تی‌اسکن (توموگرافی رایانه‌ای)",
    category: "imaging-diagnostics",
    definition: {
      fa: "تصویربرداری سه‌بعدی و فوق‌سریع با ترکیب صدها برش اشعهٔ ایکس از زوایای مختلف؛ ابزار شمارهٔ یک اورژانس برای تشخیص خونریزی مغزی، آمبولی ریه، تروما و سنگ کلیه است.",
      en: "Rapid 3D cross-sectional imaging assembled from rotating X-ray slices—the emergency gold standard for brain bleeds, trauma, pulmonary embolism, and kidney stones.",
    },
    analogy: {
      fa: "مثل برش‌زدن مجازی یک قرص نان به صدها اسلایس نازک تا درون هر برش را با وضوح بالا ببینی.",
      en: "Like virtually slicing a loaf of bread into millimeter-thin cross-sections to inspect inside.",
    },
    inConversation: {
      fa: "«سی‌تی‌اسکن طی چند ثانیه انجام می‌شود اما پرتو یونیزان دارد؛ بنابراین فقط وقتی سود تشخیصی‌اش روشن است تجویز می‌شود.»",
      en: "“CT scans finish in seconds and excel in emergencies, though clinicians weigh their ionizing radiation dose.”",
    },
    related: ["X-Ray (Radiography)", "MRI", "Contrast Agent", "Stroke (Ischemic vs Hemorrhagic)"],
  },
  {
    term: "MRI",
    fa: "ام‌آر‌آی (تصویربرداری تشدید مغناطیسی)",
    category: "imaging-diagnostics",
    definition: {
      fa: "تصویربرداری بدون اشعهٔ یونیزان با استفاده از میدان مغناطیسی قوی و امواج رادیویی که بهترین وضوح را برای بافت‌های نرم (مغز، نخاع، دیسک کمر، رباط و مینیسک زانو) ارائه می‌دهد.",
      en: "Radiation-free imaging using strong magnetic fields and radio waves to produce unmatched soft-tissue contrast of the brain, spine, nerves, and ligaments.",
    },
    analogy: {
      fa: "سی‌تی‌اسکن شاه استخوان و خونریزی فوری است؛ MRI مثل دوربین فوق‌دقیق بافت‌های نرم، رباط‌ها و مغز بدون هیچ اشعهٔ ایکسی.",
      en: "CT excels at bone and acute bleeds; MRI is the high-definition camera for brain, spinal discs, and ligaments without radiation.",
    },
    inConversation: {
      fa: "«به دلیل میدان مغناطیسی بسیار قوی، پیش از ورود به اتاق MRI باید تمام فلزات و وجود پیس‌میکر یا ایمپلنت بررسی شود.»",
      en: "“Because of the powerful magnet, patients are always screened for metal implants or pacemakers before an MRI.”",
    },
    related: ["CT Scan", "Contrast Agent", "Ultrasound"],
  },
  {
    term: "Ultrasound",
    fa: "سونوگرافی (امواج فراصوت)",
    category: "imaging-diagnostics",
    definition: {
      fa: "تصویربرداری کاملاً ایمن، زنده و بدون اشعه با امواج صوتی فرکانس بالا؛ برای بارداری، بررسی کبد، کیسهٔ صفرا، تیروئید، قلب (اکو) و جریان خون عروق (داپلر) بی‌نظیر است.",
      en: "Completely radiation-free, real-time imaging using high-frequency sound waves—ideal for pregnancy, gallbladder, thyroid, heart echo, and Doppler blood flow.",
    },
    analogy: {
      fa: "دقیقاً مثل سونار زیردریایی یا پژواک‌یابی دلفین‌ها که با برگشت امواج صوتی تصویر زنده می‌سازد.",
      en: "Just like submarine sonar or dolphin echolocation mapping internal structures from reflected sound echoes.",
    },
    inConversation: {
      fa: "«سونوگرافی داپلر جریان خون در سیاهرگ‌های پا را زنده نشان می‌دهد تا لختهٔ DVT رد شود.»",
      en: "“Doppler ultrasound visualizes live venous flow to check for deep vein thrombosis.”",
    },
    related: ["Ejection Fraction", "Deep Vein Thrombosis (DVT)", "MRI"],
  },
  {
    term: "PET Scan",
    fa: "اسکن PET (تصویربرداری متابولیک)",
    category: "imaging-diagnostics",
    spotlight: "niche",
    definition: {
      fa: "تصویربرداری هسته‌ای که با تزریق مقدار ناچیزی قند نشان‌دارشده (FDG)، نقاطی از بدن را که مصرف انرژی فوق‌العاده بالایی دارند (مانند تومورهای فعال یا کانون التهاب) روشن می‌کند.",
      en: "Nuclear functional imaging using a tiny radioactive glucose tracer to light up areas of intense metabolic activity—essential for cancer staging and brain disorders.",
    },
    analogy: {
      fa: "CT و MRI نقشهٔ ساختمان را نشان می‌دهند، اما PET Scan مثل دوربین حرارتی نشان می‌دهد در کدام اتاق‌ها برق و سوخت بیشتری دارد مصرف می‌شود.",
      en: "CT and MRI show structural blueprints; a PET scan shows which rooms are burning the most electricity.",
    },
    inConversation: {
      fa: "«ترکیب PET-CT هم مکان دقیق آناتومیک و هم فعالیت متابولیک توده را هم‌زمان نشان می‌دهد.»",
      en: "“Hybrid PET-CT overlays metabolic hotspots directly onto sharp anatomical CT slices.”",
    },
    related: ["CT Scan", "Metastasis", "Benign vs Malignant"],
  },
  {
    term: "Contrast Agent",
    fa: "مادهٔ حاجب (کنتراست)",
    category: "imaging-diagnostics",
    definition: {
      fa: "ماده‌ای (معمولاً بر پایهٔ ید در CT یا گادولینیوم در MRI) که از طریق رگ یا خوراکی داده می‌شود تا رگ‌های خونی، التهاب و تومورها با تضاد بسیار شفاف‌تر در تصویر دیده شوند.",
      en: "An injected or swallowed dye (iodine for CT, gadolinium for MRI) that highlights blood vessels, organs, and lesions with crisp visual contrast.",
    },
    analogy: {
      fa: "مثل کشیدن ماژیک هایلایتر روی خطوط مهم یک صفحه تا چشم پزشک دقیقاً مسیر رگ‌ها و ضایعات را تفکیک کند.",
      en: "Like running a neon highlighter over vessels and tissues so subtle abnormalities stand out cleanly.",
    },
    inConversation: {
      fa: "«قبل از تزریق مادهٔ حاجب وریدی، معمولاً عملکرد کلیه (eGFR) و سابقهٔ حساسیت بیمار چک می‌شود.»",
      en: "“Clinicians check kidney eGFR and allergy history before administering intravenous contrast.”",
    },
    related: ["CT Scan", "MRI", "eGFR"],
  },
  {
    term: "Biopsy",
    fa: "بیوپسی (نمونه‌برداری بافتی)",
    category: "imaging-diagnostics",
    definition: {
      fa: "برداشتن نمونهٔ کوچکی از بافت یا سلول‌های یک توده (با سوزن ظریف یا آندوسکوپی) برای بررسی زیر میکروسکوپ؛ تنها راه قطعی تفکیک ضایعهٔ خوش‌خیم از بدخیم است.",
      en: "Removing a small sample of tissue or cells for microscopic examination—the definitive gold standard for confirming whether a lesion is benign or malignant.",
    },
    analogy: {
      fa: "تصویربرداری مثل دیدن یک بسته از بیرون با اشعه است؛ بیوپسی یعنی بازکردن یک نمونهٔ کوچک و خواندن برچسب دقیق محتویات زیر میکروسکوپ.",
      en: "Imaging reveals the shape of a parcel; biopsy inspects the actual contents under the microscope.",
    },
    inConversation: {
      fa: "«در انکولوژی می‌گویند Tissue is the Issue: تا جواب بیوپسی و پاتولوژی نیاید، نوع دقیق درمان انتخاب نمی‌شود.»",
      en: "“Oncologists say 'tissue is the issue'—biopsy confirms the exact cell type before treatment begins.”",
    },
    related: ["Histopathology", "Benign vs Malignant", "Liquid Biopsy"],
  },
  {
    term: "Histopathology",
    fa: "پاتولوژی بافتی (آسیب‌شناسی میکروسکوپی)",
    category: "imaging-diagnostics",
    definition: {
      fa: "بررسی تخصصی برش‌های رنگ‌آمیزی‌شدهٔ نمونهٔ بیوپسی توسط پزشک پاتولوژیست زیر میکروسکوپ برای تعیین نوع دقیق سلول، درجهٔ تهاجم و گیرنده‌های مولکولی.",
      en: "Microscopic analysis of stained biopsy tissue by a pathologist to identify exact cell architecture, grade, margins, and molecular receptors.",
    },
    analogy: {
      fa: "مثل کارشناسی دقیق جواهرشناس با ذره‌بین که عیار و ساختار بلوری سنگ را با قطعیت تعیین می‌کند.",
      en: "Like a master gemologist examining crystal structure under magnification to certify exact composition.",
    },
    inConversation: {
      fa: "«گزارش هیستوپاتولوژی مشخص کرد که حاشیهٔ جراحی (Margins) کاملاً پاک بوده است.»",
      en: "“Histopathology confirmed clean surgical margins around the removed polyp.”",
    },
    related: ["Biopsy", "Benign vs Malignant", "Tumor Marker"],
  },
  {
    term: "Benign vs Malignant",
    fa: "خوش‌خیم در برابر بدخیم",
    category: "imaging-diagnostics",
    definition: {
      fa: "تودهٔ خوش‌خیم رشد محدود و آرام دارد و به بافت‌های دور دست تهاجم یا گسترش (متاستاز) نمی‌دهد؛ تودهٔ بدخیم (سرطانی) رشد کنترل‌نشده دارد و می‌تواند به بافت مجاور یا نقاط دور گسترش یابد.",
      en: "Benign growths stay localized without invading distant organs; malignant tumors divide uncontrollably, invade surrounding tissues, and can metastasize.",
    },
    analogy: {
      fa: "خوش‌خیم مثل گیاهی در گلدان بسته است؛ بدخیم مثل علف هرزی که ریشه‌هایش از دیوار باغچه رد می‌شود و بذرش با باد به نقاط دیگر می‌رود.",
      en: "Benign stays neatly inside its container; malignant breaks walls and seeds distant soil.",
    },
    inConversation: {
      fa: "«بیشتر توده‌های پستانی یا ندول‌های تیروئید در بررسی دقیق خوش‌خیم از آب درمی‌آیند، اما ارزیابی به‌موقع خیال را راحت می‌کند.»",
      en: "“Most thyroid nodules are completely benign, yet proper ultrasound and biopsy rule out malignancy.”",
    },
    related: ["Biopsy", "Histopathology", "Metastasis"],
  },
  {
    term: "Metastasis",
    fa: "متاستاز (گسترش تومور به اندام دور)",
    category: "imaging-diagnostics",
    definition: {
      fa: "جداشدن سلول‌های سرطانی از تومور اولیه و سفر آن‌ها از طریق جریان خون یا دستگاه لنفاوی برای ساخت کلونی جدید در اندامی دیگر (همچنان با نام سرطان مبدأ شناخته می‌شود).",
      en: "The spread of cancer cells from their original site via bloodstream or lymphatics to form secondary tumors in distant organs.",
    },
    analogy: {
      fa: "مثل قاصدک‌هایی که بذرشان با جریان رودخانه (خون یا لنف) به زمین‌های دورتر منتقل می‌شود.",
      en: "Like dandelion seeds riding water currents (blood or lymph) to sprout in distant fields.",
    },
    inConversation: {
      fa: "«هدف اصلی غربالگری به‌موقع کشف ضایعات پیش‌سرطانی یا مراحل اولیه پیش از وقوع متاستاز است.»",
      en: "“The primary aim of timely screening is catching cancer early before metastasis can occur.”",
    },
    related: ["Benign vs Malignant", "Lymphatic System", "PET Scan"],
  },
  {
    term: "Tumor Marker",
    fa: "تومورمارکر (نشانگر توموری)",
    category: "imaging-diagnostics",
    definition: {
      fa: "پروتئین‌ها یا موادی در خون (مثل PSA، CEA یا CA-125) که برخی تومورها — و همچنین بسیاری از التهاب‌های خوش‌خیم — تولید می‌کنند؛ بیشتر برای پیگیری درمان کاربرد دارند تا غربالگری کور.",
      en: "Blood substances (like PSA, CEA, or CA-125) elevated by certain cancers as well as benign inflammation—generally better for monitoring therapy than blind screening.",
    },
    analogy: {
      fa: "مثل دود از دودکش: ممکن است نشانهٔ آتش باشد یا فقط پخت‌وپز عادی (التهاب خوش‌خیم)؛ پس هرگز به‌تنهایی جای بیوپسی را نمی‌گیرد.",
      en: "Like smoke from a chimney—it can come from benign inflammation as easily as a tumor, so it never replaces diagnosis.",
    },
    inConversation: {
      fa: "«انجام چک‌آپ کامل تومورمارکرها در فرد سالم بدون علامت اغلب باعث مثبت کاذب و اضطراب بی‌مورد می‌شود.»",
      en: "“Ordering broad tumor marker panels on healthy asymptomatic adults frequently causes false positives.”",
    },
    related: ["Biomarker", "False Positive / False Negative", "Liquid Biopsy"],
  },
  {
    term: "Screening vs Diagnostic Test",
    fa: "تست غربالگری در برابر تست تشخیصی",
    category: "imaging-diagnostics",
    definition: {
      fa: "غربالگری برای افراد «سالم و بی‌علامت» انجام می‌شود تا بیماری خاموش زود کشف شود (مثل کولونوسکوپی یا ماموگرافی)؛ تست تشخیصی وقتی علامت یا شک مشخص دارید برای اثبات یا رد بیماری انجام می‌شود.",
      en: "Screening checks asymptomatic people to catch silent disease early; diagnostic testing investigates specific symptoms or confirms an abnormal screening flag.",
    },
    analogy: {
      fa: "غربالگری مثل معاینهٔ فنی دوره‌ای ماشین سالم است؛ تست تشخیصی مثل بردن ماشین به مکانیک وقتی چراغ چک موتور روشن شده است.",
      en: "Screening is a routine safety inspection on a smooth-running car; diagnostic testing investigates a check-engine light.",
    },
    inConversation: {
      fa: "«اگر تست خون مخفی مدفوع (غربالگری) مثبت شود، کولونوسکوپی به‌عنوان تست تشخیصی انجام می‌شود.»",
      en: "“An abnormal stool screening test leads to a diagnostic colonoscopy for definitive evaluation.”",
    },
    related: ["Sensitivity", "Overdiagnosis", "Colonoscopy", "Mammography"],
  },
  {
    term: "Overdiagnosis",
    fa: "بیش‌تشخیصی (تشخیص ضایعهٔ بی‌ضرر)",
    category: "imaging-diagnostics",
    definition: {
      fa: "کشف یک ناهنجاری یا تومور فوق‌العاده کندرشد در غربالگری که در طول عمر طبیعی فرد هرگز علامت یا خطری ایجاد نمی‌کرد، اما باعث جراحی یا درمان غیرضروری می‌شود.",
      en: "Detecting a real but ultra-slow-growing abnormality via screening that would never have caused symptoms or harm in a person's lifetime, yet triggers unnecessary treatment.",
    },
    analogy: {
      fa: "مثل پیداکردن یک لاک‌پشت بسیار کند در باغچه و فراخواندن بولدوزر برای تخریب آن، در حالی که هرگز به خانه نمی‌رسید.",
      en: "Like finding a tiny, non-progressive hairline crack in concrete and demolishing the whole wall over it.",
    },
    inConversation: {
      fa: "«پزشکان دستورالعمل‌های سن غربالگری را با دقت تنظیم می‌کنند تا تعادل میان نجات جان و پرهیز از بیش‌تشخیصی حفظ شود.»",
      en: "“Screening age guidelines carefully balance early detection benefits against the harms of overdiagnosis.”",
    },
    related: ["Screening vs Diagnostic Test", "Positive Predictive Value (PPV)", "Preventive Medicine"],
  },
  {
    term: "Endoscopy",
    fa: "آندوسکوپی",
    category: "imaging-diagnostics",
    definition: {
      fa: "معاینهٔ مستقیم درون دستگاه گوارش فوقانی (مری، معده و اثنی‌عشر) با یک لولهٔ باریک، انعطاف‌پذیر و دوربین‌دار که هم‌زمان امکان بیوپسی یا بندآوردن خونریزی را می‌دهد.",
      en: "Direct visual inspection of the upper digestive tract (esophagus, stomach, duodenum) via a thin flexible camera tube that can also take biopsies on the spot.",
    },
    analogy: {
      fa: "مثل دوربین فیبر نوری کوچکی که به‌جای حدس‌زدن از بیرون، داخل مسیر را زنده با نور کامل نشان می‌دهد.",
      en: "Like a miniature illuminated HD scope letting doctors inspect and sample lining directly.",
    },
    inConversation: {
      fa: "«در رفلاکس طولانی‌مدت همراه با علائم هشدار، آندوسکوپی کمک می‌کند التهاب مری و هلیکوباکتر دقیق بررسی شوند.»",
      en: "“For persistent reflux with alarm signs, upper endoscopy directly checks the esophageal lining.”",
    },
    related: ["Colonoscopy", "Biopsy", "Microvilli"],
  },
  {
    term: "Colonoscopy",
    fa: "کولونوسکوپی",
    category: "imaging-diagnostics",
    definition: {
      fa: "معاینهٔ کامل رودهٔ بزرگ با دوربین باریک تحت آرام‌بخشی؛ نقطهٔ قوت منحصربه‌فردش این است که هم غربالگری می‌کند و هم همان لحظه پولیپ‌های پیش‌سرطانی را پیش از تبدیل به سرطان برمی‌دارد.",
      en: "Camera examination of the large intestine under sedation—uniquely both screening and preventive because doctors remove precancerous polyps during the exact same procedure.",
    },
    analogy: {
      fa: "مثل باغبانی که نه‌تنها علف‌های هرز جوان (پولیپ‌ها) را می‌بیند، بلکه همان لحظه از ریشه درمی‌آورد تا هرگز رشد نکنند.",
      en: "Like inspecting a garden and pulling tiny weeds (polyps) immediately before they can ever become invasive.",
    },
    inConversation: {
      fa: "«توصیهٔ استاندارد غربالگری سرطان رودهٔ بزرگ برای افراد با ریسک متوسط معمولاً از سن ۴۵ سالگی آغاز می‌شود.»",
      en: "“Routine colorectal screening for average-risk adults typically starts at age 45.”",
    },
    related: ["Endoscopy", "Screening vs Diagnostic Test", "Preventive Medicine"],
  },
  {
    term: "Mammography",
    fa: "ماموگرافی",
    category: "imaging-diagnostics",
    definition: {
      fa: "رادیوگرافی تخصصی با دوز بسیار پایین از بافت پستان برای کشف توده‌ها یا رسوبات میکروسکوپی کلسیم سال‌ها پیش از آنکه با دست قابل لمس باشند.",
      en: "Specialized low-dose X-ray imaging of breast tissue capable of spotting tiny tumors or microcalcifications years before they can be felt.",
    },
    analogy: {
      fa: "مثل دوربین با وضوح فوق‌العاده که نشانه‌های اولیه را پیش از بزرگ‌شدن آشکار می‌کند تا درمان بسیار ساده‌تر باشد.",
      en: "Like a high-resolution early radar detecting subtle changes while treatment is simplest and most effective.",
    },
    inConversation: {
      fa: "«در بافت پستان متراکم، پزشک ممکن است سونوگرافی یا ماموگرافی سه‌بعدی (توموسنتز) را کنار آن پیشنهاد دهد.»",
      en: "“For dense breast tissue, clinicians sometimes pair 3D mammography with supplemental ultrasound.”",
    },
    related: ["X-Ray (Radiography)", "Screening vs Diagnostic Test", "Biopsy"],
  },
  {
    term: "DEXA Scan",
    fa: "اسکن دکسا (سنجش تراکم استخوان و ترکیب بدن)",
    category: "imaging-diagnostics",
    spotlight: "niche",
    definition: {
      fa: "اسکن اشعهٔ ایکس دوگانه با دوز ناچیز که هم استاندارد طلایی سنجش تراکم استخوان (تشخیص پوکی استخوان با T-Score) است و هم درصد چربی احشایی و تودهٔ عضلانی را دقیق اندازه می‌گیرد.",
      en: "Low-dose dual-energy X-ray scan serving as the gold standard for bone mineral density (osteoporosis T-score) as well as precise lean-muscle and visceral-fat measurement.",
    },
    analogy: {
      fa: "ترازو فقط وزن کل خانه را می‌گوید؛ DEXA دقیقاً تفکیک می‌کند چند کیلو اسکلت بتنی (استخوان)، چند کیلو موتور (عضله) و چند کیلو بار اضافه (چربی) است.",
      en: "A bathroom scale gives one number; DEXA breaks down exact bone strength, lean muscle, and visceral fat.",
    },
    inConversation: {
      fa: "«عدد T-Score کمتر از منفی ۲.۵ در اسکن DEXA معیار تعریف پوکی استخوان است.»",
      en: "“A DEXA T-score of −2.5 or lower defines osteoporosis.”",
    },
    related: ["Vitamin D (25-OH-D)", "Spaceflight Osteopenia", "Basal Metabolic Rate (BMR)"],
  },
  {
    term: "PCR Test",
    fa: "تست PCR (واکنش زنجیره‌ای پلیمراز)",
    category: "imaging-diagnostics",
    definition: {
      fa: "تکنیک فوق‌حساس آزمایشگاهی که در چند ساعت یک قطعهٔ بسیار ناچیز از DNA یا RNA ویروس/باکتری را میلیاردها بار تکثیر می‌کند تا با دقت بسیار بالا شناسایی شود.",
      en: "An ultra-sensitive molecular technique that amplifies microscopic traces of pathogen DNA or RNA billions of times so even tiny infections can be detected accurately.",
    },
    analogy: {
      fa: "مثل دستگاه فتوکپی جادویی که یک کلمهٔ محو از کتابخانه را پیدا می‌کند و یک میلیارد کپی پررنگ از آن می‌گیرد تا به راحتی خوانده شود.",
      en: "Like a molecular photocopier turning a single faint needle in a haystack into a billion bright copies.",
    },
    inConversation: {
      fa: "«حساسیت PCR بسیار بالاتر از تست سریع آنتی‌ژن است، اما ممکن است بقایای بی‌خطر ویروس را تا هفته‌ها پس از بهبودی هم تشخیص دهد.»",
      en: "“PCR is far more sensitive than rapid antigen swabs, though it can still detect harmless viral fragments after recovery.”",
    },
    related: ["DNA & Double Helix", "mRNA", "Sensitivity", "Pathogen (Virus vs Bacteria)"],
  },

  /* ───────────── Genetics & Molecular Biology (18) ───────────── */
  {
    term: "DNA & Double Helix",
    fa: "دی‌ان‌ای و مارپیچ دوگانه",
    category: "genetics-molecular-bio",
    definition: {
      fa: "مولکول بلند و دو رشته‌ای درون هستهٔ تقریباً تمام سلول‌های بدن که با چهار حرف شیمیایی (A، T، C، G) کل کتابچهٔ دستورالعمل ساخت و ادارهٔ بدن انسان را ذخیره کرده است.",
      en: "The double-stranded molecular instruction manual inside nearly every cell encoding human biology in a four-letter chemical alphabet (A, T, C, G).",
    },
    analogy: {
      fa: "مثل سورس‌کد اصلی ۳ میلیارد حرفی بدن انسان که درون یک گاوصندوق (هستهٔ سلول) نگهداری می‌شود.",
      en: "Like a 3-billion-letter master codebase stored safely inside each cell's nuclear vault.",
    },
    inConversation: {
      fa: "«۹۹.۹ درصد توالی DNA میان تمام انسان‌های روی کرهٔ زمین یکسان است؛ تمام تفاوت‌های ژنتیکی ما در همان ۰.۱ درصد نهفته است.»",
      en: "“Humans share 99.9% of their DNA sequence; our genetic diversity lives inside that remaining 0.1%.”",
    },
    related: ["Gene", "Chromosome", "mRNA", "Genome Sequencing (WGS)"],
  },
  {
    term: "Gene",
    fa: "ژن (واحد دستور ساخت پروتئین)",
    category: "genetics-molecular-bio",
    definition: {
      fa: "قطعهٔ مشخصی از رشتهٔ DNA که دستورالعمل ساخت یک پروتئین یا مولکول RNA کارکردی خاص را در خود دارد (انسان حدود ۲۰٬۰۰۰ ژن کدکنندهٔ پروتئین دارد).",
      en: "A distinct functional segment of DNA carrying the recipe for building a specific protein or regulatory RNA—humans have roughly 20,000 protein-coding genes.",
    },
    analogy: {
      fa: "اگر DNA یک کتاب آشپزی کامل باشد، هر ژن یک دستور پخت مشخص درون آن کتاب است.",
      en: "If DNA is an entire cookbook, each gene is a single recipe inside it.",
    },
    inConversation: {
      fa: "«بیشتر بیماری‌های شایع مثل دیابت نوع ۲ تک‌ژنی نیستند، بلکه نتیجهٔ تعامل صدها ژن با سبک زندگی‌اند.»",
      en: "“Most common conditions like heart disease aren't single-gene switches—they reflect hundreds of genes interacting with environment.”",
    },
    related: ["DNA & Double Helix", "Mutation", "Polygenic Risk Score"],
  },
  {
    term: "Chromosome",
    fa: "کروموزوم",
    category: "genetics-molecular-bio",
    definition: {
      fa: "بسته‌های فشرده و منظم از رشتهٔ DNA و پروتئین‌ها درون هستهٔ سلول؛ انسان‌ها ۲۳ جفت (۴۶ عدد) کروموزوم دارند که نیمی از مادر و نیمی از پدر به ارث می‌رسد.",
      en: "Tightly wound packages of DNA inside the cell nucleus—humans normally carry 23 pairs (46 chromosomes), inheriting one copy of each pair from each parent.",
    },
    analogy: {
      fa: "اگر DNA یک کتاب ۲۳ جلدی باشد، هر کروموزوم یک جلد صحافی‌شده از آن دایره‌المعارف است.",
      en: "Like 23 paired bound volumes organizing two meters of microscopic DNA neatly inside each cell.",
    },
    inConversation: {
      fa: "«سندرم داون (تریزومی ۲۱) زمانی رخ می‌دهد که سه نسخه به‌جای دو نسخه از کروموزوم ۲۱ وجود داشته باشد.»",
      en: "“Down syndrome (trisomy 21) arises from having three copies of chromosome 21 instead of two.”",
    },
    related: ["DNA & Double Helix", "Gene", "Telomere"],
  },
  {
    term: "mRNA",
    fa: "آر‌ان‌ای پیام‌رسان (mRNA)",
    category: "genetics-molecular-bio",
    definition: {
      fa: "نسخهٔ کپی موقت و یک‌بارمصرف از یک ژن که دستور ساخت پروتئین را از هستهٔ سلول به کارگاه پروتئین‌سازی (ریبوزوم) می‌برد و سپس به‌سرعت تجزیه می‌شود.",
      en: "Messenger RNA: a temporary working copy of a gene that carries protein-building instructions from the nucleus to ribosomes before naturally breaking down.",
    },
    analogy: {
      fa: "DNA کتاب مرجع نفیس داخل کتابخانه است که بیرون برده نمی‌شود؛ mRNA یادداشت کوچکی است که روی کاغذ می‌نویسی، به آشپزخانه می‌بری و بعد از پخت غذا دور می‌اندازی.",
      en: "DNA is the archival recipe book locked in the vault; mRNA is the sticky note carried to the kitchen and recycled after cooking.",
    },
    inConversation: {
      fa: "«واکسن‌های mRNA تنها همین یادداشت موقت را به ریبوزوم می‌رسانند و هیچ راهی برای ویرایش DNA هسته ندارند.»",
      en: "“mRNA vaccines hand ribosomes a temporary protein blueprint and never enter the nucleus or alter DNA.”",
    },
    related: ["DNA & Double Helix", "Gene", "Vaccine (mRNA vs Subunit)"],
  },
  {
    term: "Mutation",
    fa: "جهش ژنتیکی (واریانت)",
    category: "genetics-molecular-bio",
    definition: {
      fa: "تغییر در یک یا چند حرف از توالی DNA؛ بیشتر جهش‌ها کاملاً بی‌اثرند، برخی مفیدند و تنها گروهی کوچک باعث تغییر کارکرد پروتئین و افزایش خطر بیماری می‌شوند.",
      en: "A change in the DNA letter sequence—most variants are completely harmless, a few are beneficial, and some alter protein function to cause disease.",
    },
    analogy: {
      fa: "مثل یک غلط تایپی در دستور پخت: گاهی اصلاً طعم غذا عوض نمی‌شود، اما اگر «۱ قاشق نمک» شود «۱ پیمانه نمک» نتیجه خراب می‌شود.",
      en: "Like a typo in a recipe—often unnoticed, occasionally changing one crucial ingredient completely.",
    },
    inConversation: {
      fa: "«جهش‌های ارثی در ژن‌های BRCA1/2 ریسک سرطان پستان و تخمدان را بالا می‌برند اما قطعی بودن بیماری را معنا نمی‌کنند.»",
      en: "“Inherited BRCA mutations raise lifetime cancer risk significantly, which allows proactive screening.”",
    },
    related: ["DNA & Double Helix", "Gene", "CRISPR-Cas9"],
  },
  {
    term: "Epigenetics",
    fa: "اپی‌ژنتیک (روشن و خاموش کردن ژن‌ها)",
    category: "genetics-molecular-bio",
    definition: {
      fa: "برچسب‌های شیمیایی روی DNA که بدون تغییر خود حروف ژنتیکی تعیین می‌کنند کدام ژن در کدام سلول روشن یا خاموش باشد؛ خواب، تغذیه، استرس و دود سیگار بر الگوی اپی‌ژنتیک اثر می‌گذارند.",
      en: "Reversible chemical tags sitting atop DNA that dial genes up or down without changing the underlying sequence—shaped by tissue type, aging, smoking, diet, and stress.",
    },
    analogy: {
      fa: "DNA نت‌های ثابت روی برگهٔ موسیقی است؛ اپی‌ژنتیک علامت‌های «بلند بزن»، «آرام بزن» یا «این خط را نخوان» روی همان نت‌هاست.",
      en: "DNA is the printed sheet music; epigenetics is the conductor's pencil marking which instruments play loud or stay silent.",
    },
    inConversation: {
      fa: "«سلول پوست و سلول مغز شما دقیقاً DNA یکسانی دارند؛ این اپی‌ژنتیک است که آن‌ها را کاملاً متفاوت می‌سازد.»",
      en: "“Your skin cell and brain neuron share identical DNA—epigenetics determines which genes stay switched on.”",
    },
    related: ["DNA & Double Helix", "Gene", "Telomere"],
  },
  {
    term: "Genome Sequencing (WGS)",
    fa: "توالی‌یابی کل ژنوم",
    category: "genetics-molecular-bio",
    spotlight: "niche",
    definition: {
      fa: "خواندن تمام ۳ میلیارد حرف DNA یک فرد برای کشف علت بیماری‌های نادر، انتخاب داروهای هدفمند سرطان یا بررسی ریسک‌های ارثی.",
      en: "Reading virtually all 3 billion letters of an individual's DNA to diagnose rare genetic disorders, guide targeted cancer care, or map inherited risks.",
    },
    analogy: {
      fa: "اگر تست‌های ژنتیکی قدیمی مثل خواندن فقط فهرست کتاب بود، توالی‌یابی کل ژنوم یعنی خواندن خط‌به‌خط تمام صفحات.",
      en: "Old gene tests checked a few headlines; whole-genome sequencing reads every page from cover to cover.",
    },
    inConversation: {
      fa: "«هزینهٔ توالی‌یابی کل ژنوم از صد میلیون دلار در سال ۲۰۰۱ به چند صد دلار امروز رسیده است.»",
      en: "“Whole-genome sequencing dropped from $100 million in 2001 to a few hundred dollars today.”",
    },
    related: ["DNA & Double Helix", "Orphan Disease", "Pharmacogenomics"],
  },
  {
    term: "Autosomal Dominant vs Recessive",
    fa: "توارث اتوزومال غالب در برابر مغلوب",
    category: "genetics-molecular-bio",
    definition: {
      fa: "در بیماری غالب، به ارث بردن فقط یک نسخهٔ جهش‌یافته از یکی از والدین برای بروز بیماری کافی است؛ در بیماری مغلوب (مثل تالاسمی ماژور)، هر دو نسخه از پدر و مادر باید معیوب باشند.",
      en: "In autosomal dominant traits, one mutated copy from either parent causes the condition; in recessive traits (like cystic fibrosis or beta-thalassemia major), both copies must carry variants.",
    },
    analogy: {
      fa: "غالب مثل چراغی با دو کلید موازی است که یکی روشن شود چراغ روشن است؛ مغلوب مثل دو کلید سری که هر دو باید زده شوند تا اثرش دیده شود.",
      en: "Dominant needs just one active switch; recessive requires both parental copies to be switched on.",
    },
    inConversation: {
      fa: "«چون تالاسمی توارث مغلوب دارد، آزمایش ازدواج ناقلین (مینور) را پیش از بارداری شناسایی می‌کند.»",
      en: "“Because beta-thalassemia is autosomal recessive, pre-marital screening spots asymptomatic carriers.”",
    },
    related: ["Carrier", "Gene", "Mutation"],
  },
  {
    term: "Carrier",
    fa: "ناقل ژنتیکی (سالمِ حامل ژن مغلوب)",
    category: "genetics-molecular-bio",
    definition: {
      fa: "فرد کاملاً سالمی که یک نسخهٔ سالم و یک نسخهٔ جهش‌یافته از یک ژن مغلوب دارد؛ خودش بیمار نمی‌شود اما اگر هر دو والد ناقل باشند، در هر بارداری ۲۵٪ احتمال ابتلای فرزند وجود دارد.",
      en: "A healthy person holding one normal copy and one recessive disease variant—unaffected themselves, but if both parents are carriers each pregnancy has a 25% chance of the condition.",
    },
    analogy: {
      fa: "مثل داشتن یک لاستیک پنچر در صندوق عقب در حالی که هر چهار چرخ سالم روی جاده‌اند؛ مشکل زمانی است که هر دو والد همان قطعهٔ معیوب را هم‌زمان تحویل بدهند.",
      en: "Like carrying a backup copy that works seamlessly while quietly holding an inactive recessive variant.",
    },
    inConversation: {
      fa: "«غربالگری ناقلین پیش از بارداری به زوج‌ها امکان تصمیم‌گیری آگاهانه و مشاورهٔ ژنتیک می‌دهد.»",
      en: "“Preconception carrier screening lets couples understand recessive risks with a genetic counselor.”",
    },
    related: ["Autosomal Dominant vs Recessive", "Gene", "Genome Sequencing (WGS)"],
  },
  {
    term: "Polygenic Risk Score",
    fa: "امتیاز خطر چندژنی (PRS)",
    category: "genetics-molecular-bio",
    spotlight: "niche",
    definition: {
      fa: "عددی که اثر کوچکِ هزاران واریانت ژنتیکی مختلف را با هم جمع می‌زند تا برآوردی نسبی از استعداد ژنتیکی فرد نسبت به بیماری‌های پیچیده (مثل بیماری عروق کرونر) ارائه دهد.",
      en: "A statistical score summing tiny effects across thousands of genetic variants to estimate relative inherited predisposition for complex diseases like heart disease.",
    },
    analogy: {
      fa: "مثل ترازویی که به‌جای یک وزنهٔ ۱۰ کیلویی، هزار سکهٔ ریز را جمع می‌زند تا جهت کلی کفه را نشان دهد — اما سبک زندگی همچنان وزنه‌ای بسیار سنگین است.",
      en: "Like tallying thousands of tiny nudges rather than one giant switch—probabilistic, never absolute destiny.",
    },
    inConversation: {
      fa: "«حتی افراد با امتیاز خطر چندژنی بالا برای بیماری قلبی می‌توانند با سبک زندگی سالم و کنترل LDL خطرشان را نصف کنند.»",
      en: "“Even people in the top polygenic risk bracket for heart disease cut their actual events dramatically with healthy habits.”",
    },
    related: ["Gene", "Genome Sequencing (WGS)", "Preventive Medicine"],
  },
  {
    term: "CRISPR-Cas9",
    fa: "کریسپر-کَس۹ (قیچی ویرایش ژن)",
    category: "genetics-molecular-bio",
    spotlight: "niche",
    definition: {
      fa: "ابزار زیست‌فناوری الهام‌گرفته از سیستم دفاعی باکتری‌ها که با یک RNA راهنما دقیقاً به آدرس مشخصی از DNA می‌رود و امکان برش، اصلاح یا خاموش‌کردن یک ژن معیوب را می‌دهد.",
      en: "A precision gene-editing tool adapted from bacterial immunity using a guide RNA to locate and edit an exact DNA sequence—now powering approved therapies for sickle cell disease.",
    },
    analogy: {
      fa: "مثل قابلیت «Find & Replace» در ویرایشگر متن، اما روی کد ۳ میلیارد حرفی DNA!",
      en: "Like a molecular Find-and-Replace cursor for editing exact typos inside the DNA codebase.",
    },
    inConversation: {
      fa: "«اولین درمان تأییدشدهٔ مبتنی بر CRISPR-Cas9 برای کم‌خونی داسی‌شکل و تالاسمی بتا نقطهٔ عطفی در پزشکی ژنتیکی بود.»",
      en: "“The first approved CRISPR-Cas9 therapies for sickle cell disease marked a watershed moment in genetic medicine.”",
    },
    related: ["Gene Therapy", "DNA & Double Helix", "Mutation"],
  },
  {
    term: "Gene Therapy",
    fa: "ژن‌درمانی",
    category: "genetics-molecular-bio",
    spotlight: "niche",
    definition: {
      fa: "درمان بیماری‌های ارثی یا سرطان با واردکردن نسخهٔ سالم یک ژن، غیرفعال‌کردن ژن آسیب‌رسان یا ویرایش مستقیم DNA سلول‌های بیمار (اغلب با حامل‌های ویروسی بی‌خطر مثل AAV).",
      en: "Treating genetic disorders or cancer by delivering a healthy gene copy, silencing a harmful gene, or editing patient DNA directly.",
    },
    analogy: {
      fa: "به‌جای تعمیر روزانهٔ محصول معیوب کارخانه (قرص همیشگی)، خود نقشهٔ خط تولید (ژن) را یک‌بار اصلاح می‌کنیم.",
      en: "Instead of taking daily pills to patch a symptom, gene therapy repairs the factory's underlying blueprint.",
    },
    inConversation: {
      fa: "«ژن‌درمانی توانسته در برخی بیماری‌های نادر شبکیه و آتروفی عضلانی نخاعی (SMA) مسیر بیماری را متحول کند.»",
      en: "“Gene therapy has transformed outcomes in rare inherited retinal blindness and spinal muscular atrophy.”",
    },
    related: ["CRISPR-Cas9", "Orphan Disease", "CAR-T Cell Therapy"],
  },
  {
    term: "Pharmacogenomics",
    fa: "فارماکوژنومیکس (تناسب دارو با ژن شما)",
    category: "genetics-molecular-bio",
    spotlight: "niche",
    definition: {
      fa: "بررسی این‌که تفاوت‌های ژنتیکی شما (مثلاً در آنزیم‌های کبدی CYP450) چطور باعث می‌شود یک دارو برایتان سریع دفع و بی‌اثر شود یا دیر دفع و سمی گردد.",
      en: "Studying how your inherited genetic variants (especially in liver CYP450 enzymes) determine whether a medication works smoothly, fails, or causes toxicity.",
    },
    analogy: {
      fa: "به‌جای تجویز یک سایز کفش برای همه، فارماکوژنومیکس دوز و نوع دارو را متناسب با متابولیسم ژنتیکی خود شما انتخاب می‌کند.",
      en: "Tailoring drug choice and dosage to your personal genetic metabolism instead of one-size-fits-all prescribing.",
    },
    inConversation: {
      fa: "«در برخی بیماران قلبی، تست فارماکوژنومیکس CYP2C19 نشان می‌دهد کلوپیدوگرل در بدنشان فعال نمی‌شود و باید داروی جایگزین بگیرند.»",
      en: "“CYP2C19 pharmacogenomics flags patients who cannot activate clopidogrel effectively and need an alternative.”",
    },
    related: ["CYP450 Enzymes", "Pharmacokinetics", "Genome Sequencing (WGS)"],
  },
  {
    term: "Telomere",
    fa: "تلومر (کلاهک محافظ انتهای کروموزوم)",
    category: "genetics-molecular-bio",
    definition: {
      fa: "قطعات تکراری DNA در دو سر هر کروموزوم که از فرسایش ژن‌های حیاتی هنگام تقسیم سلولی محافظت می‌کنند و با هر تقسیم به‌تدریج کوتاه‌تر می‌شوند (یکی از شاخص‌های پیری سلولی).",
      en: "Protective repetitive DNA caps at the tips of chromosomes that prevent genetic fraying during cell division and shorten progressively with age.",
    },
    analogy: {
      fa: "دقیقاً مثل کلاهک پلاستیکی نوک بند کفش که نمی‌گذارد بند ریش‌ریش و باز شود.",
      en: "Just like the plastic aglets at the ends of shoelaces stopping the threads from unraveling.",
    },
    inConversation: {
      fa: "«وقتی تلومرها بیش‌ازحد کوتاه شوند، سلول تقسیم را متوقف کرده و وارد پیری سلولی یا آپوپتوز می‌شود.»",
      en: "“Once telomeres shorten critically, cells stop dividing to protect genomic stability.”",
    },
    related: ["Chromosome", "Apoptosis", "Epigenetics"],
  },
  {
    term: "Apoptosis",
    fa: "آپوپتوز (مرگ برنامه‌ریزی‌شدهٔ تمیز سلول)",
    category: "genetics-molecular-bio",
    definition: {
      fa: "فرایند منظم و خودخواستهٔ برچیده‌شدن سلول‌های پیر، آسیب‌دیده یا مستعد سرطانی‌شدن بدون ایجاد التهاب؛ از کار افتادن آپوپتوز یکی از نشانه‌های کلیدی سرطان است.",
      en: "Orderly, programmed cellular self-destruction that safely removes damaged or obsolete cells without sparking inflammation—evading apoptosis is a hallmark of cancer.",
    },
    analogy: {
      fa: "مثل تخریب مهندسی‌شده و ایمن یک ساختمان فرسوده که آوارش مرتب جمع‌آوری می‌شود و به همسایه‌ها آسیبی نمی‌زند.",
      en: "Like a controlled, tidy architectural dismantling that recycles parts cleanly without damaging neighboring buildings.",
    },
    inConversation: {
      fa: "«ژن نگهبان p53 در صورت آسیب شدید به DNA، فرمان آپوپتوز صادر می‌کند تا سلول سرطانی نشود.»",
      en: "“When DNA suffers irreparable damage, the p53 tumor suppressor triggers apoptosis to prevent cancer.”",
    },
    related: ["Autophagy", "Benign vs Malignant", "Mitochondria"],
  },
  {
    term: "Autophagy",
    fa: "اتوفاژی (بازیافت درون‌سلولی)",
    category: "genetics-molecular-bio",
    definition: {
      fa: "سامانهٔ خانه‌تکانی و بازیافت سلولی که پروتئین‌های خراب و اندامک‌های فرسوده را تجزیه و دوباره به اجزای سالم تبدیل می‌کند؛ کشف مکانیسم آن برندهٔ نوبل پزشکی ۲۰۱۶ شد.",
      en: "The cell's internal recycling program that breaks down misfolded proteins and worn-out organelles into fresh building blocks—honored with the 2016 Nobel Prize.",
    },
    analogy: {
      fa: "مثل کارگاه بازیافت درون هر خانه که وسایل شکسته را خرد کرده و با موادش قطعات نو می‌سازد.",
      en: "Like an in-house recycling workshop turning broken machinery into spare parts and clean energy.",
    },
    inConversation: {
      fa: "«اتوفاژی همیشه در سطح پایه فعال است و با ورزش و تعادل انرژی تقویت می‌شود؛ نیازی به روزه‌های افراطی خطرناک نیست.»",
      en: "“Autophagy runs continuously at baseline and is supported by regular exercise and balanced nutrition.”",
    },
    related: ["Apoptosis", "Mitochondria", "Metabolism"],
  },
  {
    term: "Monoclonal Antibody",
    fa: "آنتی‌بادی مونوکلونال (-mab)",
    category: "genetics-molecular-bio",
    definition: {
      fa: "آنتی‌بادی‌های مهندسی‌شده و یکدست ساخته‌شده در آزمایشگاه که مثل موشک نقطه‌زن فقط به یک هدف مولکولی خاص (سلول سرطانی، سایتوکاین التهابی یا ویروس) متصل می‌شوند؛ نامشان به -mab ختم می‌شود.",
      en: "Lab-engineered identical antibodies designed to lock onto one exact molecular target—revolutionizing cancer immunotherapy, autoimmune care, and migraine prevention (ending in '-mab').",
    },
    analogy: {
      fa: "شیمی‌درمانی قدیمی مثل بمباران کل منطقه است، اما آنتی‌بادی مونوکلونال مثل پهپاد نقطه‌زنی است که فقط یک پلاک مشخص را هدف می‌گیرد.",
      en: "Like precision-guided molecular keys engineered to neutralize one exact target protein.",
    },
    inConversation: {
      fa: "«هر وقت انتهای نام یک داروی جدید پسوند -mab دیدید، بدانید یک آنتی‌بادی مونوکلونال هدفمند است.»",
      en: "“Whenever a drug name ends in '-mab', you know it is a targeted monoclonal antibody.”",
    },
    related: ["Antibody (Immunoglobulin)", "Autoimmune Disease", "CAR-T Cell Therapy"],
  },
  {
    term: "CAR-T Cell Therapy",
    fa: "سلول‌درمانی CAR-T",
    category: "genetics-molecular-bio",
    spotlight: "niche",
    definition: {
      fa: "درمان فوق‌پیشرفتهٔ ایمونوتراپی که در آن سلول‌های T خود بیمار گرفته شده، در آزمایشگاه به گیرندهٔ شکارچی سرطان (CAR) مجهز می‌شوند و به‌عنوان «داروی زنده» به خون بیمار بازگردانده می‌شوند.",
      en: "Cutting-edge living immunotherapy where a patient's own T-cells are genetically equipped in a lab with cancer-homing receptors (CARs) and re-infused to hunt blood cancers.",
    },
    analogy: {
      fa: "مثل اعزام سربازان ایمنی خود بدن به دورهٔ کماندویی پیشرفته، تجهیزشان به رادار شکار تومور و بازگرداندنشان به میدان.",
      en: "Like upgrading a patient's own immune guards with custom cancer-seeking radar and sending them back into action.",
    },
    inConversation: {
      fa: "«سلول‌درمانی CAR-T در برخی لوسمی‌ها و لنفوم‌های مقاوم به درمان، بهبودی‌های طولانی‌مدت بی‌سابقه‌ای ایجاد کرده است.»",
      en: "“CAR-T cell therapy has achieved durable remissions in otherwise treatment-resistant leukemias and lymphomas.”",
    },
    related: ["T-Cell", "Gene Therapy", "Cytokine Storm"],
  },
];
