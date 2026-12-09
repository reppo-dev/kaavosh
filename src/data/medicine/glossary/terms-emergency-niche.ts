import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Medicine Glossary (Part 6/6): Emergency & Public Health (18) + Rare, Precision & Extreme Medicine (18) = 36 terms.
 * Consumed by: src/data/medicine/glossary/index.ts & /domains/medicine/glossary.
 */
export const medicineTermsEmergencyNiche: GlossaryTerm[] = [
  /* ───────────── Emergency, First Aid & Public Health (18) ───────────── */
  {
    term: "Triage",
    fa: "تریاژ (اولویت‌بندی فوریت بیماران)",
    category: "emergency-public-health",
    definition: {
      fa: "سامانهٔ علمی اولویت‌بندی بیماران در اورژانس بر اساس تهدید فوری حیات، نه بر اساس «چه کسی زودتر آمده»؛ بیمار با درد قفسهٔ سینه یا تنگی نفس همیشه پیش از شکستگی ساده ویزیت می‌شود.",
      en: "Rapid clinical sorting of emergency patients by immediate threat to life—not arrival order—ensuring heart attacks, strokes, and breathing emergencies go first.",
    },
    analogy: {
      fa: "مثل برج مراقبت فرودگاه که به هواپیمای دچار نقص موتور همیشه پیش از پروازهای عادی اجازهٔ فرود فوری می‌دهد.",
      en: "Like air-traffic control clearing a distressed aircraft to land ahead of routine flights.",
    },
    inConversation: {
      fa: "«اگر در اورژانس کمی منتظر ماندید، در واقع خبر خوبی است: یعنی در تریاژ وضعیت حیاتی شما پایدار تشخیص داده شده است.»",
      en: "“Waiting in the ER is usually reassuring news—triage determined your vital signs are stable.”",
    },
    related: ["Sepsis", "Anaphylaxis", "Shock (Circulatory)"],
  },
  {
    term: "CPR (Cardiopulmonary Resuscitation)",
    fa: "احیای قلبی-ریوی (CPR)",
    category: "emergency-public-health",
    definition: {
      fa: "فشارهای قفسهٔ سینهٔ محکم و سریع (۱۰۰ تا ۱۲۰ بار در دقیقه، عمق ۵ تا ۶ سانتی‌متر) در فرد بی‌هوش و بدون تنفس طبیعی، تا خون اکسیژن‌دار به مغز برسد و زمان طلایی تا رسیدن شوک (AED) حفظ شود.",
      en: "Hard, fast chest compressions (100–120/min, 5–6 cm deep) for an unresponsive, non-breathing person to manually pump blood to the brain until an AED or paramedics arrive.",
    },
    analogy: {
      fa: "وقتی پمپ طبیعی قلب ایستاده، دست‌های شما موقتاً پمپ دستی بدن می‌شوند تا مغز زنده بماند.",
      en: "Your hands temporarily become a manual heart pump keeping oxygen reaching the brain.",
    },
    inConversation: {
      fa: "«شروع فوری CPR فقط-با-دست (Hands-Only CPR) توسط حاضران، شانس زنده ماندن در ایست قلبی خارج از بیمارستان را دو تا سه برابر می‌کند.»",
      en: "“Immediate bystander hands-only CPR doubles or triples survival in out-of-hospital cardiac arrest.”",
    },
    related: ["AED (Defibrillator)", "Arrhythmia", "Myocardial Infarction"],
  },
  {
    term: "AED (Defibrillator)",
    fa: "دستگاه شوک خودکار (AED)",
    category: "emergency-public-health",
    definition: {
      fa: "دستگاه هوشمند و سخنگو در مکان‌های عمومی که ریتم قلب را خودش تحلیل می‌کند و فقط در صورت وجود آریتمی‌های شوک‌پذیر (مثل فیبریلاسیون بطنی) شوک ایمن می‌دهد؛ هیچ فرد عادی نمی‌تواند با آن اشتباهاً به قلب سالم شوک بدهد.",
      en: "An automated public defibrillator that speaks step-by-step prompts, analyzes heart rhythm itself, and delivers a shock ONLY when a shockable rhythm is detected.",
    },
    analogy: {
      fa: "برخلاف فیلم‌ها، AED قلبِ صاف‌شده را روشن نمی‌کند؛ بلکه قلبِ دچار هرج‌ومرج الکتریکی را ریست (Reboot) می‌کند تا ریتم طبیعی برگردد.",
      en: "Contrary to movies, an AED doesn't jump-start a flatline—it reboots electrical chaos so the heart's natural pacemaker can resume.",
    },
    inConversation: {
      fa: "«استفاده از AED کنار CPR ظرف ۳ تا ۵ دقیقهٔ اول ایست قلبی بیشترین نرخ نجات جان را دارد.»",
      en: "“Pairing CPR with an AED within the first 3–5 minutes delivers the highest cardiac-arrest survival rates.”",
    },
    related: ["CPR (Cardiopulmonary Resuscitation)", "Arrhythmia", "ECG (Electrocardiogram)"],
  },
  {
    term: "FAST (Stroke Signs)",
    fa: "نشانهٔ سریع سکتهٔ مغزی (FAST)",
    category: "emergency-public-health",
    definition: {
      fa: "کد یادآوری جهانی علائم اورژانسی سکتهٔ مغزی: Face (افتادگی یک طرف صورت)، Arm (ضعف یک دست)، Speech (تکلم بریده یا نامفهوم) و Time (تماس فوری با اورژانس بدون اتلاف وقت).",
      en: "Global emergency acronym for stroke: Face drooping, Arm weakness, Speech slurring, Time to call emergency services immediately.",
    },
    analogy: {
      fa: "مثل چک‌لیست ۱۰ ثانیه‌ای آتش‌نشانی: در سکتهٔ مغزی هر دقیقه حدود ۱.۹ میلیون نورون از دست می‌رود، پس منتظر «خوب شدن خودبه‌خودی» نمی‌مانیم.",
      en: "A 10-second alarm checklist—because every minute counts to save brain tissue during stroke.",
    },
    inConversation: {
      fa: "«یادداشت دقیق آخرین ساعتی که بیمار کاملاً طبیعی بوده (Last Known Well) برای تیم اورژانس سکته حیاتی است.»",
      en: "“Noting the exact time the person was last seen completely normal determines clot-busting eligibility.”",
    },
    related: ["Stroke (Ischemic vs Hemorrhagic)", "CT Scan", "Triage"],
  },
  {
    term: "Shock (Circulatory)",
    fa: "شوک گردش خون",
    category: "emergency-public-health",
    definition: {
      fa: "وضعیت بحرانی افت شدید خون‌رسانی و اکسیژن به اندام‌های حیاتی (به علت خونریزی شدید، سپسیس، نارسایی حاد قلب یا آنافیلاکسی)؛ در پزشکی «شوک» یک اختلال فیزیولوژیک حیاتی است نه صرفاً شوکه شدن روانی!",
      en: "A life-threatening failure of circulation to deliver adequate oxygen to vital organs—caused by severe bleeding, sepsis, heart failure, or anaphylaxis (distinct from emotional shock).",
    },
    analogy: {
      fa: "مثل افت ناگهانی فشار آب در کل شبکهٔ شهر طوری که طبقات بالا (مغز و کلیه‌ها) دیگر آب دریافت نمی‌کنند.",
      en: "Like a sudden catastrophic pressure collapse across the city water main starving every vital building.",
    },
    inConversation: {
      fa: "«پوست سرد و مرطوب، نبض تند و ضعیف و افت هوشیاری از نشانه‌های کلاسیک شوک گردش خون هستند.»",
      en: "“Cool clammy skin, rapid weak pulse, and confusion are classic signs of circulatory shock.”",
    },
    related: ["Sepsis", "Anaphylaxis", "Triage"],
  },
  {
    term: "Dehydration & ORS",
    fa: "کم‌آبی بدن و محلول او‌آر‌اس (ORS)",
    category: "emergency-public-health",
    definition: {
      fa: "کم‌آبی یعنی افت آب و املاح حیاتی بدن؛ محلول خوراکی ORS با نسبت دقیق آب، سدیم و کمی گلوکز از طریق هم‌انتقال‌دهندهٔ روده‌ای آب را بسیار سریع‌تر و مؤثرتر از آب خالص جذب خون می‌کند.",
      en: "Loss of vital fluid and electrolytes; Oral Rehydration Solution (ORS) pairs precise sodium and glucose ratios to unlock rapid intestinal water absorption—one of medicine's greatest lifesavers.",
    },
    analogy: {
      fa: "گلوکز در ORS مثل کارت عبور است که دروازهٔ جذب سدیم و آب را در دیوارهٔ روده حتی در اسهال شدید باز نگه می‌دارد.",
      en: "The pinch of glucose in ORS unlocks the gut's sodium-water express pump even during severe diarrhea.",
    },
    inConversation: {
      fa: "«سازمان جهانی بهداشت ORS را یکی از ارزان‌ترین و نجات‌بخش‌ترین کشفیات قرن بیستم می‌داند.»",
      en: "“The WHO credits simple ORS packets with saving tens of millions of children's lives worldwide.”",
    },
    related: ["Electrolytes", "Heatstroke", "Hematocrit"],
  },
  {
    term: "Hypothermia",
    fa: "هیپوترمی (افت خطرناک دمای هستهٔ بدن)",
    category: "emergency-public-health",
    definition: {
      fa: "افت دمای مرکزی بدن به زیر ۳۵ درجهٔ سانتی‌گراد که باعث کندشدن مغز، لرز شدید (و در مرحلهٔ پیشرفته، توقف خطرناک لرز!) و اختلال ریتم قلب می‌شود؛ گرم‌کردن باید تدریجی و ایمن انجام شود.",
      en: "Core body temperature falling below 35°C (95°F), impairing judgment, shivering, and heart rhythm—requiring gentle rewarming rather than abrupt hot baths.",
    },
    analogy: {
      fa: "مثل یخ‌زدن روغن موتور در سرمای شدید: اگر ناگهان حرارت شدید به دست‌وپا بدهی، خون سرد به قلب برمی‌گردد و آریتمی می‌دهد؛ پس تنه را آرام گرم می‌کنند.",
      en: "Rewarming must focus gently on the core trunk so icy blood from limbs doesn't shock the heart.",
    },
    inConversation: {
      fa: "«خیس‌بودن لباس در باد ملایم می‌تواند حتی در دمای بالای صفر هم هیپوترمی ایجاد کند.»",
      en: "“Wet clothing plus wind can trigger hypothermia even well above freezing temperatures.”",
    },
    related: ["Homeostasis", "Heatstroke", "Arrhythmia"],
  },
  {
    term: "Heatstroke",
    fa: "گرمازدگی شدید (هیپرترمی بحرانی)",
    category: "emergency-public-health",
    definition: {
      fa: "اورژانس پزشکی زمانی که سامانهٔ تعریق و خنک‌سازی بدن از کار می‌افتد، دمای مرکزی از ۴۰ درجه عبور می‌کند و علائم مغزی (گیجی، هذیان یا بیهوشی) ظاهر می‌شود؛ سردکردن فوری حیاتی است.",
      en: "A life-threatening medical emergency where body cooling fails, core temperature exceeds 40°C (104°F), and brain dysfunction (confusion, collapse) appears—demanding immediate cooling.",
    },
    analogy: {
      fa: "گرماخستگی (Heat Exhaustion) مثل چراغ هشدار داغ‌شدن موتور است؛ اما Heatstroke یعنی موتور جوش آورده و نیاز به خنک‌سازی فوری با یخ و آب سرد دارد.",
      en: "Heat exhaustion is the overheating gauge; heatstroke is a blown radiator needing immediate ice-water cooling.",
    },
    inConversation: {
      fa: "«قانون طلایی در Heatstroke این است: ابتدا خنک کن (Cool First) و هم‌زمان اورژانس خبر کن.»",
      en: "“In exertional heatstroke, emergency guidelines emphasize 'cool first, transport second' using cold water immersion.”",
    },
    related: ["Homeostasis", "Dehydration & ORS", "Hypothermia"],
  },
  {
    term: "Informed Consent",
    fa: "رضایت آگاهانه",
    category: "emergency-public-health",
    definition: {
      fa: "فرایند اخلاقی و قانونی گفت‌وگوی شفاف پزشک و بیمار پیش از هر جراحی، درمان یا پژوهش دربارهٔ منافع، خطرات، گزینه‌های جایگزین و پیامدهای انجام ندادن کار — نه فقط امضای یک برگه!",
      en: "An ethical and legal dialogue ensuring a patient clearly understands benefits, risks, alternatives, and the option to decline before any procedure or trial—far more than signing a form.",
    },
    analogy: {
      fa: "مثل شفاف‌سازی کامل نقشهٔ مسیر و هزینه‌ها پیش از سوارشدن به کشتی، تا خود مسافر با چشم باز تصمیم بگیرد.",
      en: "Like reviewing the full route, weather forecast, and exits openly before agreeing to set sail.",
    },
    inConversation: {
      fa: "«رضایت آگاهانه واقعی یعنی بیمار بتواند با زبان خودش بگوید چرا این عمل را انتخاب کرده و ریسک‌هایش چیست.»",
      en: "“True informed consent means the patient can explain the benefits, risks, and alternatives in their own words.”",
    },
    related: ["Evidence-Based Medicine (EBM)", "Number Needed to Treat (NNT)", "Clinical Trial Phases (I–IV)"],
  },
  {
    term: "Palliative Care",
    fa: "مراقبت تسکینی (بهبود کیفیت زندگی)",
    category: "emergency-public-health",
    definition: {
      fa: "مراقبت تخصصی چندتخصصی برای کنترل درد، تنگی نفس، اضطراب و حفظ کیفیت زندگی در بیماری‌های جدی در هر مرحله‌ای — برخلاف تصور رایج، فقط مخصوص روزهای پایانی (Hospice) نیست و می‌تواند کنار درمان اصلی ارائه شود.",
      en: "Specialized medical care focused on relieving pain, symptoms, and stress of serious illness at ANY stage alongside curative treatment—distinct from end-of-life hospice care.",
    },
    analogy: {
      fa: "اگر پزشک متخصص روی جنگ با خود بیماری کار می‌کند، تیم مراقبت تسکینی روی آرامش، کرامت و کیفیت زندگی خود انسان کار می‌کند.",
      en: "While oncology targets the tumor, palliative care adds an extra layer of support protecting comfort and quality of life.",
    },
    inConversation: {
      fa: "«مطالعات بالینی نشان داده‌اند شروع زودهنگام مراقبت تسکینی هم کیفیت زندگی و هم گاهی طول عمر بیماران را افزایش می‌دهد.»",
      en: "“Clinical trials show early palliative care improves quality of life and can even extend survival.”",
    },
    related: ["Informed Consent", "Evidence-Based Medicine (EBM)", "Preventive Medicine"],
  },
  {
    term: "Preventive Medicine",
    fa: "پزشکی پیشگیرانه (سطوح اول، دوم و سوم)",
    category: "emergency-public-health",
    definition: {
      fa: "سه لایهٔ محافظت سلامت: پیشگیری اول (جلوگیری از بروز بیماری با واکسن و سبک زندگی)، دوم (کشف زودهنگام با غربالگری) و سوم (جلوگیری از عوارض پس از بروز بیماری).",
      en: "Three layers of health defense: Primary (preventing disease via vaccines & habits), Secondary (early screening), and Tertiary (preventing complications once diagnosed).",
    },
    analogy: {
      fa: "پیشگیری اول یعنی بستن کمربند ایمنی؛ دوم یعنی سنسور ترمز اضطراری؛ سوم یعنی توانبخشی حرفه‌ای پس از حادثه.",
      en: "Primary prevents the fire, secondary catches smoke early, and tertiary restores the building cleanly.",
    },
    inConversation: {
      fa: "«هر یک دلار سرمایه‌گذاری در پزشکی پیشگیرانه و واکسیناسیون چندین برابر هزینهٔ بستری بیمارستانی را کاهش می‌دهد.»",
      en: "“Every dollar invested in preventive medicine saves multiples in downstream hospital care.”",
    },
    related: ["Screening vs Diagnostic Test", "Vaccine (mRNA vs Subunit)", "Social Determinants of Health"],
  },
  {
    term: "Epidemiology",
    fa: "اپیدمیولوژی (همه‌گیرشناسی و علم الگوهای بیماری)",
    category: "emergency-public-health",
    definition: {
      fa: "علم کارآگاهی سلامت عمومی که بررسی می‌کند بیماری‌ها در چه جمعیتی، چرا و چگونه پخش می‌شوند (چه عفونی و چه غیرواگیر مثل دیابت) و کدام مداخله‌ها جامعه را سالم‌تر می‌کند.",
      en: "The detective science of public health studying who gets sick, why, how diseases spread across populations, and which interventions protect communities.",
    },
    analogy: {
      fa: "پزشک بالینی یک درخت را درمان می‌کند؛ اپیدمیولوژیست نقشهٔ کل جنگل را رصد می‌کند تا منبع خشکسالی یا آفت را بیابد.",
      en: "Clinicians care for individual patients; epidemiologists treat whole populations by mapping patterns.",
    },
    inConversation: {
      fa: "«جان اسنو در سال ۱۸۵۴ با نقشه‌کشیدن موارد وبا در لندن و بستن پمپ آب آلوده، علم اپیدمیولوژی مدرن را بنیان گذاشت.»",
      en: "“John Snow launched modern epidemiology in 1854 by mapping London cholera deaths to a single contaminated pump.”",
    },
    related: ["Incidence vs Prevalence", "Endemic vs Epidemic vs Pandemic", "Cohort Study"],
  },
  {
    term: "Incidence vs Prevalence",
    fa: "بروز (موارد جدید) در برابر شیوع (کل مبتلایان)",
    category: "emergency-public-health",
    definition: {
      fa: "بروز (Incidence) تعداد موارد «جدید» بیماری در یک بازهٔ زمانی (مثلاً امسال) است؛ شیوع (Prevalence) کل افرادی است که در یک لحظه با آن بیماری زندگی می‌کنند (جدید + قدیمی).",
      en: "Incidence counts brand-new cases appearing over a time window; prevalence counts all people currently living with the condition (both new and existing).",
    },
    analogy: {
      fa: "بروز مثل سرعت آبی است که از شیر وارد وان می‌شود؛ شیوع مثل کل آبی است که الان درون وان جمع شده است.",
      en: "Incidence is water pouring from the faucet each minute; prevalence is the total water sitting in the tub.",
    },
    inConversation: {
      fa: "«با پیشرفت داروهای دیابت، بیماران عمر طولانی‌تری دارند؛ پس حتی اگر بروز ثابت بماند، شیوع در جامعه بالا می‌رود.»",
      en: "“Better treatments help patients live longer, which naturally raises prevalence even if annual incidence stays flat.”",
    },
    related: ["Epidemiology", "Positive Predictive Value (PPV)", "DALY / QALY"],
  },
  {
    term: "Endemic vs Epidemic vs Pandemic",
    fa: "بومی (آندمیک)، همه‌گیری (اپیدمی) و جهان‌گیری (پاندمی)",
    category: "emergency-public-health",
    definition: {
      fa: "آندمیک یعنی حضور دائمی و قابل‌پیش‌بینی بیماری در یک منطقه (مثل مالاریا در برخی مناطق استوایی)؛ اپیدمی یعنی جهش ناگهانی بالاتر از انتظار در یک منطقه؛ پاندمی یعنی گسترش آن در چند قاره و جهان.",
      en: "Endemic means steady predictable presence in a region; epidemic is a sudden spike above baseline locally; pandemic is an epidemic crossing continents globally.",
    },
    analogy: {
      fa: "آندمیک مثل ترافیک همیشگی ساعت ۵ عصر است؛ اپیدمی مثل قفل‌شدن ناگهانی کل یک شهر؛ پاندمی یعنی ترافیک سراسری در چند کشور و قاره.",
      en: "Endemic is predictable baseline presence; epidemic is a regional surge; pandemic spans multiple continents.",
    },
    inConversation: {
      fa: "«آندمیک‌شدن یک بیماری به معنی بی‌خطرشدن آن نیست — سل و مالاریا آندمیک‌اند اما همچنان سالانه صدها هزار قربانی می‌گیرند.»",
      en: "“Endemic never automatically means mild—malaria and TB are endemic yet remain major global killers.”",
    },
    related: ["Epidemiology", "R0 (Basic Reproduction Number)", "Zoonosis"],
  },
  {
    term: "Zoonosis",
    fa: "بیماری زئونوز (مشترک انسان و حیوان)",
    category: "emergency-public-health",
    definition: {
      fa: "عفونت‌هایی که به‌طور طبیعی از حیوانات مهره‌دار به انسان منتقل می‌شوند (مانند هاری، تب مالت، آنفولانزای پرندگان یا بیماری لایم) — حدود ۶۰٪ بیماری‌های عفونی نوپدید زئونوزند.",
      en: "Infectious diseases naturally transmitted from vertebrate animals to humans—such as rabies, brucellosis, Lyme disease, or avian flu (~60% of emerging infections).",
    },
    analogy: {
      fa: "مثل ویروسی که سال‌ها در اکوسیستم حیات‌وحش زندگی می‌کرد و با نزدیک‌شدن انسان به زیستگاه حیوانات از مرز گونه‌ای پرش می‌کند (Spillover).",
      en: "Like a microbe jumping across species boundaries when human activity intersects wildlife habitats.",
    },
    inConversation: {
      fa: "«رویکرد سلامت واحد (One Health) سلامت انسان، دام و محیط‌زیست را یکپارچه برای مهار زئونوزها رصد می‌کند.»",
      en: "“The One Health framework links human medicine, veterinary care, and ecology to catch zoonoses early.”",
    },
    related: ["Pathogen (Virus vs Bacteria)", "Vector-Borne Disease", "Epidemiology"],
  },
  {
    term: "Antimicrobial Stewardship",
    fa: "مدیریت هوشمند مصرف آنتی‌بیوتیک",
    category: "emergency-public-health",
    definition: {
      fa: "برنامه‌های بالینی برای تجویز «داروی درست، با دوز درست، در مدت درست و فقط هنگام نیاز واقعی» تا هم بیمار بهترین نتیجه را بگیرد و هم آنتی‌بیوتیک‌ها برای نسل‌های آینده کارآمد بمانند.",
      en: "Coordinated clinical practice ensuring the right antimicrobial, right dose, and right duration—only when truly needed—to preserve lifesaving drugs for the future.",
    },
    analogy: {
      fa: "مثل مدیریت منابع آب کمیاب در خشکسالی تا در زمان آتش‌سوزی واقعی مخازن خالی نمانند.",
      en: "Like conserving vital antibiotics as a shared global resource so they still work in true emergencies.",
    },
    inConversation: {
      fa: "«تست سریع استرپتوکوک در مطب بخشی از مدیریت هوشمند آنتی‌بیوتیک است تا برای گلودردهای ویروسی دارو تجویز نشود.»",
      en: "“Rapid strep swabs are classic antimicrobial stewardship, avoiding unnecessary antibiotics for viral sore throats.”",
    },
    related: ["Antibiotic Resistance", "Pathogen (Virus vs Bacteria)", "Bacteriophage Therapy"],
  },
  {
    term: "Social Determinants of Health",
    fa: "عوامل اجتماعی تعیین‌کنندهٔ سلامت",
    category: "emergency-public-health",
    definition: {
      fa: "شرایط غیرپزشکی محل تولد، رشد، کار و زندگی — مانند هوای پاک، آب سالم، آموزش، امنیت شغلی، مسکن و دسترسی به غذای سالم — که بیش از نیمی از پیامدهای سلامت یک جامعه را شکل می‌دهند.",
      en: "Non-medical conditions where people are born, live, and work—clean air, safe water, housing, education, and income—shaping more than half of population health outcomes.",
    },
    analogy: {
      fa: "درمان مکرر آسم کودک بدون برطرف‌کردن آلودگی هوا یا رطوبت قارچی خانه، مثل خشک‌کردن کف اتاق در حالی است که سقف همچنان چکه می‌کند.",
      en: "Treating asthma while ignoring moldy housing or air pollution is like mopping the floor under a leaking roof.",
    },
    inConversation: {
      fa: "«در سلامت عمومی می‌گویند کد پستی محل زندگی گاهی به اندازهٔ کد ژنتیکی بر امید به زندگی اثر می‌گذارد.»",
      en: "“Public-health experts note that a person's ZIP code can shape life expectancy as powerfully as their genetic code.”",
    },
    related: ["Preventive Medicine", "Epidemiology", "DALY / QALY"],
  },
  {
    term: "DALY / QALY",
    fa: "سال‌های عمر تعدیل‌شده با ناتوانی و کیفیت (DALY / QALY)",
    category: "emergency-public-health",
    definition: {
      fa: "واحدهای استاندارد اقتصاد و سیاست سلامت: QALY سال‌های عمرِ باکیفیتِ اضافه‌شده توسط یک درمان را می‌سنجد و DALY سال‌های عمر ازدست‌رفته بر اثر مرگ زودرس یا ناتوانی یک بیماری را محاسبه می‌کند.",
      en: "Standard health-policy metrics: QALY measures quality-adjusted life years gained by a treatment, while DALY sums years lost to premature death and disability.",
    },
    analogy: {
      fa: "اگر دو برنامهٔ سلامت بودجهٔ یکسانی بخواهند، DALY و QALY نشان می‌دهند کدام برنامه بیشترین سال زندگی سالم را برای مردم خلق می‌کند.",
      en: "Like a unified compass letting health ministries compare completely different interventions—from vaccines to cataract surgery—fairly.",
    },
    inConversation: {
      fa: "«سازمان جهانی بهداشت بار جهانی بیماری‌ها را با شاخص DALY رتبه‌بندی می‌کند تا اولویت‌های پژوهشی مشخص شوند.»",
      en: "“The Global Burden of Disease ranks conditions by DALYs so health systems direct funding where it matters most.”",
    },
    related: ["Epidemiology", "Preventive Medicine", "Incidence vs Prevalence"],
  },

  /* ───────────── Rare, Precision & Extreme Medicine (18 — ALL spotlight: "niche") ───────────── */
  {
    term: "Orphan Disease",
    fa: "بیماری نادر (یتیم)",
    category: "niche-rare-subspecialties",
    spotlight: "niche",
    definition: {
      fa: "بیماری‌هایی با شیوع بسیار پایین (مثلاً کمتر از ۱ در ۲٬۰۰۰ نفر)، اما چون بیش از ۷٬۰۰۰ نوع بیماری نادر وجود دارد، در مجموع حدود ۳۰۰ میلیون نفر در جهان با یکی از آن‌ها زندگی می‌کنند.",
      en: "A rare condition affecting fewer than ~1 in 2,000 people—yet with over 7,000 distinct rare diseases, roughly 300 million people globally live with one.",
    },
    analogy: {
      fa: "هر بیماری نادر به‌تنهایی مثل یک جزیرهٔ کوچک است، اما مجموعهٔ این جزایر به اندازهٔ سومین کشور پرجمعیت جهان جمعیت دارد!",
      en: "Each rare disease is a tiny island, yet together they form a population the size of the world's third-largest nation.",
    },
    inConversation: {
      fa: "«قوانین داروهای یتیم مشوق‌های پژوهشی ایجاد کرده‌اند تا شرکت‌ها برای بیماری‌های نادر هم ژن‌درمانی توسعه دهند.»",
      en: "“Orphan drug incentives encourage research into therapies for conditions affecting small patient groups.”",
    },
    related: ["Genome Sequencing (WGS)", "Gene Therapy", "CRISPR-Cas9"],
  },
  {
    term: "Prion",
    fa: "پریون (پروتئین بدتاخوردهٔ عفونی)",
    category: "niche-rare-subspecialties",
    spotlight: "niche",
    definition: {
      fa: "عامل بیماری‌زای عجیب و نادر مغزی که هیچ DNA یا RNA ندارد! بلکه یک پروتئین بدشکل‌شده است که پروتئین‌های سالم مجاور را هم با تماس وادار به تغییر شکل زنجیره‌ای می‌کند.",
      en: "A bizarre infectious agent containing zero DNA or RNA—a misfolded protein that forces normal neighboring brain proteins to misfold in a chain reaction.",
    },
    analogy: {
      fa: "مثل یک دومینو یا بلور یخ که با لمس کردن پروتئین سالم بغلی، شکل آن را هم مثل خودش خراب می‌کند.",
      en: "Like a rogue origami fold that makes every flat sheet it touches snap into the exact same broken crease.",
    },
    inConversation: {
      fa: "«بیماری کروتزفلد-جاکوب (CJD) نمونه‌ای بسیار نادر از بیماری‌های پریونی است که به روش‌های استریلیزاسیون عادی مقاوم‌اند.»",
      en: "“Creutzfeldt-Jakob disease is a rare prion disorder notable for extreme resistance to standard sterilization.”",
    },
    related: ["Pathogen (Virus vs Bacteria)", "Orphan Disease", "Neuron"],
  },
  {
    term: "Hyperbaric Oxygen Therapy",
    fa: "اکسیژن‌درمانی پرفشار (HBOT)",
    category: "niche-rare-subspecialties",
    spotlight: "niche",
    definition: {
      fa: "تنفس اکسیژن ۱۰۰٪ درون اتاقک پرفشار (۲ تا ۳ برابر فشار جو) که باعث می‌شود اکسیژن مستقیماً در پلاسمای خون حل شود؛ درمان استاندارد بیماری غواصی، مسمومیت مونوکسیدکربن و زخم‌های دیابتی مقاوم است.",
      en: "Breathing 100% oxygen inside a pressurized chamber (2–3 ATA) to dissolve extra oxygen directly into blood plasma—gold-standard therapy for decompression sickness and carbon monoxide poisoning.",
    },
    analogy: {
      fa: "مثل گازدار کردن نوشابه تحت فشار: فشار بالا گاز اکسیژن بیشتری را مستقیم در مایع خون حل می‌کند تا به بافت‌های کم‌خون برسد.",
      en: "Like carbonating water under pressure—higher ambient pressure pushes far more oxygen directly into liquid plasma.",
    },
    inConversation: {
      fa: "«در مسمومیت شدید مونوکسیدکربن، اتاقک اکسیژن پرفشار نیمه‌عمر دفع CO از هموگلوبین را به‌شدت کوتاه می‌کند.»",
      en: "“Hyperbaric oxygen therapy slashes carbon monoxide half-life on hemoglobin in severe poisoning.”",
    },
    related: ["Decompression Sickness", "Hemoglobin", "Ischemia"],
  },
  {
    term: "Decompression Sickness",
    fa: "بیماری کاهش فشار غواصان (The Bends)",
    category: "niche-rare-subspecialties",
    spotlight: "niche",
    definition: {
      fa: "وقتی غواص پس از عمق زیاد بیش‌ازحد سریع به سطح آب بیاید، گاز نیتروژنِ حل‌شده در خون و بافت‌ها به‌صورت حباب‌های خطرناک آزاد می‌شود و درد مفصل یا علائم عصبی ایجاد می‌کند.",
      en: "Dangerous formation of nitrogen gas bubbles in blood and tissues when a scuba diver ascends too quickly from depth—causing joint pain or neurologic injury.",
    },
    analogy: {
      fa: "دقیقاً مثل بازکردن ناگهانی درِ بطری نوشابهٔ تکان‌خورده که گاز حل‌شده ناگهان به هزاران حباب تبدیل می‌شود.",
      en: "Exactly like popping a pressurized soda cap too fast—dissolved gas flashes instantly into bubbles.",
    },
    inConversation: {
      fa: "«توقف ایمنی (Safety Stop) هنگام صعود از غواصی و پرهیز از پرواز تا ۲۴ ساعت بعد از آن از بیماری کاهش فشار جلوگیری می‌کند.»",
      en: "“Slow ascents, safety stops, and waiting before flying prevent decompression sickness.”",
    },
    related: ["Hyperbaric Oxygen Therapy", "Alveoli", "Acute Mountain Sickness (AMS)"],
  },
  {
    term: "Acute Mountain Sickness (AMS)",
    fa: "بیماری حاد ارتفاع (ارتفاع‌زدگی)",
    category: "niche-rare-subspecialties",
    spotlight: "niche",
    definition: {
      fa: "سردرد، تهوع و سرگیجه ناشی از صعود سریع به ارتفاع بالای ۲۵۰۰ متر به دلیل افت فشار اکسیژن هوا؛ در صورت بی‌توجهی می‌تواند به ادم مغزی (HACE) یا ریوی ارتفاع (HAPE) پیشرفت کند.",
      en: "Headache, nausea, and dizziness triggered by ascending too rapidly above ~2,500 m where barometric oxygen pressure drops—capable of progressing to fatal lung or brain swelling if ignored.",
    },
    analogy: {
      fa: "در ارتفاع بالا درصد اکسیژن هنوز ۲۱٪ است، اما فشار جو کمتر شده و مولکول‌های اکسیژن از هم فاصله گرفته‌اند؛ بدن برای سازگاری چند روز زمان می‌خواهد.",
      en: "Air still holds 21% oxygen up high, but lower pressure spreads molecules farther apart, requiring gradual acclimatization.",
    },
    inConversation: {
      fa: "«قانون طلایی طب کوهستان: بالا صعود کن، پایین بخواب — و در صورت بدتر شدن علائم AMS، فوری‌ترین درمان کاهش ارتفاع است.»",
      en: "“In mountain medicine, 'climb high, sleep low' prevents AMS, and immediate descent is the #1 treatment if it worsens.”",
    },
    related: ["Pulse Oximetry (SpO2)", "Alveoli", "Decompression Sickness"],
  },
  {
    term: "G-LOC (Aviation Medicine)",
    fa: "بیهوشی ناشی از شتاب گرانش (G-LOC)",
    category: "niche-rare-subspecialties",
    spotlight: "niche",
    definition: {
      fa: "از دست رفتن ناگهانی هوشیاری در خلبانان جنگنده یا آکروباتیک هنگام شتاب‌های مثبت بالا (+Gz)، چون نیروی گرانش خون را از مغز به سمت پاها می‌کشد؛ با لباس ضد-G و مانور تنفسی مهار می‌شود.",
      en: "G-force-induced Loss of Consciousness in aerobatic or fighter pilots when high positive acceleration drains blood away from the brain toward the legs.",
    },
    analogy: {
      fa: "مثل شکل فوق‌شدید و ناگهانی افت فشار وضعیتی که پیش از بیهوشی ابتدا دید خاکستری و تونلی (Tunnel Vision) ایجاد می‌کند.",
      en: "Like extreme orthostatic hypotension under 7G—first narrowing vision to gray tunnel sight before blackout.",
    },
    inConversation: {
      fa: "«لباس‌های G-Suit با بادشدن دور پاها و شکم از تجمع خون در اندام تحتانی و بروز G-LOC جلوگیری می‌کنند.»",
      en: "“Anti-G suits inflate around the legs and abdomen to keep blood perfusing the pilot's brain.”",
    },
    related: ["Orthostatic Hypotension", "Ischemia", "Spaceflight Osteopenia"],
  },
  {
    term: "Spaceflight Osteopenia",
    fa: "پوکی استخوان فضایی (طب فضایی)",
    category: "niche-rare-subspecialties",
    spotlight: "niche",
    definition: {
      fa: "افت سریع تراکم استخوان در فضانوردان (حدود ۱ تا ۱.۵ درصد در هر ماهِ بی‌وزنی!) به دلیل حذف بار مکانیکی جاذبه؛ مهار آن نیازمند تمرین مقاومتی روزانه با دستگاه‌های ویژه در ایستگاه فضایی است.",
      en: "Rapid bone mineral loss (~1–1.5% per month) suffered by astronauts in microgravity because bones shed density when mechanical loading disappears.",
    },
    analogy: {
      fa: "استخوان بافت زنده و صرفه‌جوست: وقتی جاذبه برداشته می‌شود، فکر می‌کند دیگر به ستون‌های محکم نیازی نیست و شروع به آب‌کردن آن‌ها می‌کند!",
      en: "Bone obeys 'use it or lose it'—without gravity's daily mechanical pull, bone cells actively dismantle unused density.",
    },
    inConversation: {
      fa: "«مطالعهٔ پوکی استخوان فضایی درک ما را از نقش تمرین مقاومتی برای پیشگیری از پوکی استخوان سالمندان روی زمین عمیق‌تر کرده است.»",
      en: "“Research into spaceflight osteopenia directly informs how resistance training protects bone density on Earth.”",
    },
    related: ["DEXA Scan", "Vitamin D (25-OH-D)", "G-LOC (Aviation Medicine)"],
  },
  {
    term: "Chronopharmacology",
    fa: "کرونوفارماکولوژی (زمان‌بندی زیستی مصرف دارو)",
    category: "niche-rare-subspecialties",
    spotlight: "niche",
    definition: {
      fa: "شاخه‌ای تخصصی که بررسی می‌کند مصرف یک دارو در چه ساعتی از چرخهٔ شبانه‌روزی (صبح یا شب) بیشترین اثربخشی و کمترین عارضه را دارد (مثلاً استاتین‌های کوتاه‌اثر در شب هم‌زمان با اوج ساخت کلسترول کبد).",
      en: "The study of how timing a medication against the body's 24-hour circadian clock maximizes benefit and minimizes side effects.",
    },
    analogy: {
      fa: "مثل آبیاری باغچه در خنکای صبح به‌جای ظهر داغ: همان مقدار آب، اما اثربخشی کاملاً متفاوت به دلیل زمان‌بندی هوشمند.",
      en: "Like watering plants at dawn instead of noon—the exact same dose delivers better results when timed to biology.",
    },
    inConversation: {
      fa: "«بر پایهٔ کرونوفارماکولوژی، کورتیکواستروئیدها معمولاً صبح‌ها تجویز می‌شوند تا با اوج طبیعی کورتیزول هم‌راستا باشند و خواب شب را خراب نکنند.»",
      en: "“Chronopharmacology guides morning dosing of steroids so they mirror natural cortisol peaks and spare sleep.”",
    },
    related: ["Circadian Rhythm", "Cortisol", "Pharmacokinetics"],
  },
  {
    term: "Liquid Biopsy",
    fa: "بیوپسی مایع (تشخیص تومور از آزمایش خون)",
    category: "niche-rare-subspecialties",
    spotlight: "niche",
    definition: {
      fa: "آزمایش خون فوق‌حساسی که قطعات ریز DNA تومورِ در حال گردش (ctDNA) را بدون نیاز به جراحی پیدا می‌کند تا جهش‌های هدفمند، پاسخ به درمان یا عود زودهنگام سرطان رصد شود.",
      en: "A non-invasive blood draw capturing tiny circulating tumor DNA (ctDNA) fragments to detect targetable mutations, track treatment response, or spot relapse early.",
    },
    analogy: {
      fa: "به‌جای فرستادن غواص به عمق دریاچه برای نمونه‌برداری (بیوپسی سنتی)، از آب رودخانهٔ خروجی (خون) ردپای DNA را شکار می‌کنیم.",
      en: "Instead of cutting into tissue, liquid biopsy catches molecular breadcrumbs shed by tumors into the bloodstream.",
    },
    inConversation: {
      fa: "«بیوپسی مایع در سرطان ریه کمک می‌کند جهش‌های مقاوم به دارو را سریع‌تر از تغییر اندازهٔ تومور در CT ببینیم.»",
      en: "“Liquid biopsy helps oncologists detect resistance mutations months before tumors visibly grow on scans.”",
    },
    related: ["Biopsy", "Tumor Marker", "Genome Sequencing (WGS)"],
  },
  {
    term: "Fecal Microbiota Transplant (FMT)",
    fa: "پیوند میکروبیوتای روده (FMT)",
    category: "niche-rare-subspecialties",
    spotlight: "niche",
    definition: {
      fa: "انتقال کنترل‌شده و غربالگری‌شدهٔ جامعهٔ میکروبی سالم از اهداکننده به رودهٔ بیمار برای بازسازی اکوسیستم نابودشدهٔ روده؛ درمان فوق‌مؤثر عفونت مقاوم و عودکنندهٔ کلستریدیوئیدس دیفیسیل (C. diff) است.",
      en: "Transferring screened healthy donor gut microbes into a patient's colon to rebuild a collapsed microbiome—achieving ~90% cure rates in recurrent C. difficile infection.",
    },
    analogy: {
      fa: "مثل کاشتن دوبارهٔ یک چمنزار سالم و متراکم در زمینی که پس از آتش‌سوزی فقط علف هرز سمی در آن روییده بود.",
      en: "Like reseeding a thriving native forest onto scorched soil so invasive weeds get crowded out naturally.",
    },
    inConversation: {
      fa: "«FMT ثابت کرد میکروبیوم روده مثل یک اندام واقعی عمل می‌کند که پیوند آن می‌تواند یک عفونت مهلک را درمان کند.»",
      en: "“FMT proved the microbiome acts like a transplantable organ capable of curing stubborn C. diff.”",
    },
    related: ["Gut Microbiome", "Antibiotic Resistance", "Probiotics vs Prebiotics"],
  },
  {
    term: "Bacteriophage Therapy",
    fa: "فاژدرمانی (استفاده از ویروس‌های شکارچی باکتری)",
    category: "niche-rare-subspecialties",
    spotlight: "niche",
    definition: {
      fa: "استفاده از ویروس‌های طبیعی اختصاصیِ باکتری‌خوار (باکتریوفاژها) که به سلول‌های انسان هیچ آسیبی نمی‌زنند و فقط یک گونهٔ مشخص از باکتری‌های مقاوم به آنتی‌بیوتیک را شکار و نابود می‌کنند.",
      en: "Using natural bacteria-hunting viruses (bacteriophages) that ignore human cells entirely to target and destroy multidrug-resistant bacterial infections.",
    },
    analogy: {
      fa: "آنتی‌بیوتیک مثل سم‌پاشی کل باغچه است (باکتری خوب و بد را می‌زند)، اما فاژ مثل کفشدوزکی است که فقط شتهٔ مزاحم را می‌خورد.",
      en: "Broad antibiotics carpet-bomb friendly microbes too; phages act like precision predators hunting only one resistant bacterial strain.",
    },
    inConversation: {
      fa: "«با گسترش اَبَرباکتری‌های مقاوم، فاژدرمانی دوباره وارد کارآزمایی‌های بالینی مدرن در آمریکا و اروپا شده است.»",
      en: "“As superbugs rise, personalized bacteriophage therapy is re-entering modern clinical trials.”",
    },
    related: ["Antibiotic Resistance", "Pathogen (Virus vs Bacteria)", "Antimicrobial Stewardship"],
  },
  {
    term: "Xenotransplantation",
    fa: "پیوند عضو بین‌گونه‌ای (زنوترانسپلنت)",
    category: "niche-rare-subspecialties",
    spotlight: "niche",
    definition: {
      fa: "پیوند اندام‌های اصلاح‌شده با ویرایش ژن CRISPR (مانند کلیه یا قلب خوک مهندسی‌شده برای حذف آنتی‌ژن‌های پس‌زنی) به انسان، با هدف حل بحران کمبود جهانی اعضای پیوندی.",
      en: "Transplanting CRISPR-gene-edited animal organs (typically engineered pig kidneys or hearts with rejection triggers removed) into humans to solve donor-organ shortages.",
    },
    analogy: {
      fa: "مثل ویرایش کد پلاک‌های روی سطح اندام اهداشده تا سیستم ایمنی انسان آن را به‌عنوان غریبه پس نزند.",
      en: "Editing out foreign surface markers on donor organs so the human immune system stops attacking them.",
    },
    inConversation: {
      fa: "«پیوندهای آزمایشی کلیهٔ اصلاح‌شده با CRISPR اولین گام‌های عملی زنوترانسپلنت در دههٔ ۲۰۲۰ بوده‌اند.»",
      en: "“Compassionate-use CRISPR pig kidney transplants marked historic early milestones for xenotransplantation.”",
    },
    related: ["CRISPR-Cas9", "Antigen", "Adaptive Immunity"],
  },
  {
    term: "Organoid",
    fa: "ارگانوئید (مینی‌اندام آزمایشگاهی)",
    category: "niche-rare-subspecialties",
    spotlight: "niche",
    definition: {
      fa: "نسخه‌های سه‌بعدی و میلی‌متری از اندام‌های انسانی (مثل مینی‌روده، مینی‌کبد یا مینی‌مغز) که از سلول‌های بنیادی خود بیمار رشد داده می‌شوند تا داروها پیش از تجویز، بیرون از بدن روی آن‌ها تست شوند.",
      en: "Tiny, self-organizing 3D miniature organs grown from a patient's own stem cells in a dish to model disease and test drug effectiveness before prescribing.",
    },
    analogy: {
      fa: "مثل ساختن یک ماکت زندهٔ دقیق از بافت خود بیمار در آزمایشگاه برای تست داروها بدون هیچ خطری برای خود او.",
      en: "Like growing a living miniature twin of a patient's tissue to screen treatments safely outside their body.",
    },
    inConversation: {
      fa: "«ارگانوئیدهای رودهٔ بیماران سیستیک فیبروزیس کمک کرده‌اند دقیقاً مشخص شود کدام دارو روی جهش نادر آن‌ها جواب می‌دهد.»",
      en: "“Patient-derived gut organoids already help match cystic fibrosis patients to the right precision drug.”",
    },
    related: ["Stem Cell", "Orphan Disease", "Pharmacogenomics"],
  },
  {
    term: "Optogenetics",
    fa: "اپتوژنتیک (کنترل نورون‌ها با نور)",
    category: "niche-rare-subspecialties",
    spotlight: "niche",
    definition: {
      fa: "تکنیک انقلابی علوم اعصاب که پروتئین‌های حساس به نور را وارد گروه خاصی از نورون‌ها می‌کند تا پژوهشگران با پالس‌های میلی‌ثانیه‌ای نور، مدارهای مغزی را دقیق روشن یا خاموش کنند.",
      en: "A breakthrough neuroscience tool inserting light-sensitive ion channels into targeted neurons so researchers can switch specific brain circuits on or off with millisecond light pulses.",
    },
    analogy: {
      fa: "مثل نصب کلید برق کنترل‌از‌راه‌دور نوری روی تک‌تک لامپ‌های مغز برای فهمیدن کار دقیق هر مدار.",
      en: "Like wiring individual brain circuits with light-controlled switches to map exact neural behavior.",
    },
    inConversation: {
      fa: "«اپتوژنتیک حتی در کارآزمایی‌های اولیه برای بازگرداندن بخشی از درک نور در نوعی نابینایی شبکیه‌ای به کار رفته است.»",
      en: "“Early clinical trials have even used optogenetics to restore partial light perception in inherited retinal blindness.”",
    },
    related: ["Neuron", "Gene Therapy", "Synapse"],
  },
  {
    term: "Psychoneuroimmunology",
    fa: "روان‌عصب‌ایمنی‌شناسی (PNI)",
    category: "niche-rare-subspecialties",
    spotlight: "niche",
    definition: {
      fa: "دانش بین‌رشته‌ای بررسی ارتباط دوطرفه و زیستی میان ذهن، سیستم عصبی، هورمون‌های استرس و سیستم ایمنی — توضیح علمی این‌که چرا استرس مزمن ترمیم زخم را کند و پاسخ واکسن را ضعیف‌تر می‌کند.",
      en: "The interdisciplinary science mapping two-way biological pathways between psychological stress, nervous circuits, hormones, and immune function.",
    },
    analogy: {
      fa: "مغز و سیستم ایمنی در دو جزیرهٔ جدا نیستند؛ مثل دو بخش یک شرکت با خط تلفن مستقیم که هر بحران روانی به بودجهٔ دفاعی ایمنی هم اثر می‌گذارد.",
      en: "The brain and immune system share a direct hotline—chronic stress hormones physically dial down immune efficiency.",
    },
    inConversation: {
      fa: "«پژوهش‌های PNI نشان داده‌اند حمایت اجتماعی و خواب باکیفیت به‌طور قابل‌اندازه‌گیری بر نشانگرهای التهابی اثر می‌گذارند.»",
      en: "“Psychoneuroimmunology studies show chronic stress measurable slows wound healing and dampens vaccine antibody response.”",
    },
    related: ["HPA Axis", "Cortisol", "Cytokine", "Nocebo Effect"],
  },
  {
    term: "Neglected Tropical Diseases",
    fa: "بیماری‌های گرمسیری مغفول‌مانده (NTDs)",
    category: "niche-rare-subspecialties",
    spotlight: "niche",
    definition: {
      fa: "مجموعه‌ای حدود ۲۰ بیماری عفونی و انگلی (مثل دنگی، لیشمانیوز/سالک، شاگاس و شیستوزومیازیس) که بیش از یک میلیارد نفر را در مناطق گرمسیری و کم‌درآمد درگیر می‌کنند اما سهم کمی از بودجهٔ پژوهشی جهانی دارند.",
      en: "A group of ~20 tropical infectious and parasitic illnesses (dengue, leishmaniasis, Chagas, schistosomiasis) affecting over a billion people yet historically underfunded in R&D.",
    },
    analogy: {
      fa: "بیماری‌هایی که نادر نیستند، بلکه صرفاً چون بیشتر در مناطق کم‌برخوردار رخ می‌دهند، کمتر زیر نورافکن رسانه‌ها و شرکت‌های دارویی قرار گرفته‌اند.",
      en: "Not rare by numbers, but overlooked by commercial drug pipelines because they strike lower-income tropical regions.",
    },
    inConversation: {
      fa: "«سالک (لیشمانیوز پوستی) یکی از بیماری‌های فهرست NTDs سازمان جهانی بهداشت است که در خاورمیانه هم اهمیت سلامت عمومی دارد.»",
      en: "“Cutaneous leishmaniasis is a prominent WHO neglected tropical disease transmitted by sandflies.”",
    },
    related: ["Vector-Borne Disease", "Endemic vs Epidemic vs Pandemic", "Social Determinants of Health"],
  },
  {
    term: "Vector-Borne Disease",
    fa: "بیماری‌های منتقله توسط ناقل (پشه، کنه، پشه‌خاکی)",
    category: "niche-rare-subspecialties",
    spotlight: "niche",
    definition: {
      fa: "عفونت‌هایی که توسط موجودات زندهٔ خون‌خوار (ناقل‌ها مثل پشهٔ آنوفل، آئدس یا کنه) بین انسان‌ها یا از حیوان به انسان منتقل می‌شوند (مانند مالاریا، تب دنگی و لایم).",
      en: "Infections carried between hosts by living arthropod vectors—mosquitoes, ticks, or sandflies—including malaria, dengue, Zika, and Lyme disease.",
    },
    analogy: {
      fa: "پشه خودش عامل بیماری نیست؛ مثل پیک موتوری است که بستهٔ ویروس یا انگل را از میزبان قبلی به خون فرد بعدی تحویل می‌دهد.",
      en: "The mosquito isn't the pathogen itself—it's a flying courier delivering parasites or viruses between hosts.",
    },
    inConversation: {
      fa: "«حذف آب‌های راکد و پشه‌بند آغشته به حشره‌کش دو ابزار ساده اما فوق‌العاده مؤثر برای مهار بیماری‌های منتقله توسط ناقل‌اند.»",
      en: "“Eliminating standing water and using treated bed nets sharply curb vector-borne transmission.”",
    },
    related: ["Neglected Tropical Diseases", "Zoonosis", "Epidemiology"],
  },
  {
    term: "Nocturnal Dipping",
    fa: "افت شبانهٔ طبیعی فشار خون (Nocturnal Dipping)",
    category: "niche-rare-subspecialties",
    spotlight: "niche",
    definition: {
      fa: "کاهش طبیعی ۱۰ تا ۲۰ درصدی فشار خون در طول خواب شبانه نسبت به بیداری؛ نبودِ این افت (Non-Dipping) در هولتر ۲۴ساعتهٔ فشار خون یک نشانگر پنهان و بسیار مهم خطر قلبی و کلیوی است.",
      en: "The healthy 10–20% drop in blood pressure during overnight sleep—its absence ('non-dipping') on 24-hour monitoring is a potent hidden predictor of cardiovascular and kidney risk.",
    },
    analogy: {
      fa: "مثل شیفت استراحت شبانه برای رگ‌های خونی و قلب: اگر فشار خون در خواب هم پایین نیاید، رگ‌ها ۲۴ ساعته زیر فشارند.",
      en: "Like an overnight break for your arteries—if pressure stays high through sleep, vessels never get a rest.",
    },
    inConversation: {
      fa: "«آپنهٔ خواب و استرس مزمن از شایع‌ترین علل از بین رفتن افت شبانهٔ فشار خون (Nocturnal Dipping) هستند.»",
      en: "“Sleep apnea and chronic kidney strain frequently blunt healthy nocturnal blood-pressure dipping.”",
    },
    related: ["Hypertension", "Diastolic Blood Pressure", "Sleep Apnea"],
  },
];
