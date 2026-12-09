import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Medicine Glossary (Part 2/6): Pharmacology & Medications (18) + Heart, Circulation & Lungs (18) = 36 terms.
 * Consumed by: src/data/medicine/glossary/index.ts & /domains/medicine/glossary.
 */
export const medicineTermsPharmaCardio: GlossaryTerm[] = [
  /* ───────────── Pharmacology & Medications (18) ───────────── */
  {
    term: "Half-Life",
    fa: "نیمه‌عمر دارو",
    category: "pharmacology-drugs",
    definition: {
      fa: "مدت‌زمانی که طول می‌کشد تا غلظت یک دارو یا ماده (مثل کافئین) در خون به نصف مقدار اولیه برسد؛ این عدد تعیین می‌کند دارو هر چند ساعت یک‌بار باید مصرف شود.",
      en: "The time required for the concentration of a drug or substance in the bloodstream to drop by half—the main driver behind dosing intervals.",
    },
    analogy: {
      fa: "اگر نیمه‌عمر کافئین ۵ ساعت باشد، قهوهٔ ساعت ۴ عصر یعنی ساعت ۹ شب هنوز نصف آن کافئین در بدنت بیدار است.",
      en: "With a 5-hour half-life, a 4 PM coffee still leaves half its caffeine active at 9 PM.",
    },
    inConversation: {
      fa: "«این دارو نیمه‌عمر ۲۴ ساعته دارد؛ به همین دلیل روزی یک نوبت برای ثابت ماندن اثرش کافی است.»",
      en: "“Because this medication has a 24-hour half-life, once-daily dosing keeps blood levels steady.”",
    },
    related: ["Steady State", "Pharmacokinetics", "Loading Dose"],
  },
  {
    term: "Pharmacokinetics",
    fa: "فارماکوکینتیک (کار بدن با دارو)",
    category: "pharmacology-drugs",
    definition: {
      fa: "بررسی سرنوشت دارو در بدن در چهار مرحلهٔ ADME: جذب (Absorption)، توزیع (Distribution)، متابولیسم در کبد (Metabolism) و دفع از کلیه یا صفرا (Excretion).",
      en: "What the body does to a drug across four stages (ADME): Absorption, Distribution, Metabolism, and Excretion.",
    },
    analogy: {
      fa: "مثل مسیر یک بستهٔ پستی از لحظهٔ ورود به شهر (جذب) تا توزیع در محله‌ها و در نهایت جمع‌آوری بسته‌بندی خالی (دفع).",
      en: "Like tracking a parcel's journey from entry port through city delivery to final recycling.",
    },
    inConversation: {
      fa: "«کاهش عملکرد کلیه فارماکوکینتیک دارو را تغییر می‌دهد و ممکن است نیاز به کاهش دوز باشد.»",
      en: "“Reduced kidney function alters the drug's pharmacokinetics, requiring a lower dose.”",
    },
    related: ["Pharmacodynamics", "Half-Life", "Bioavailability"],
  },
  {
    term: "Pharmacodynamics",
    fa: "فارماکودینامیک (کار دارو با بدن)",
    category: "pharmacology-drugs",
    definition: {
      fa: "بررسی مکانیسم اثر دارو بر سلول‌ها و گیرنده‌ها و رابطهٔ میان غلظت دارو و شدت پاسخ درمانی یا عارضهٔ جانبی.",
      en: "What the drug does to the body—how it binds receptors, alters cell signaling, and produces therapeutic effects or side effects.",
    },
    analogy: {
      fa: "فارماکوکینتیک می‌گوید کلید چطور به در می‌رسد؛ فارماکودینامیک می‌گوید وقتی کلید در قفل چرخید چه اتفاقی در اتاق می‌افتد.",
      en: "Pharmacokinetics gets the key to the door; pharmacodynamics is what happens once the key turns the lock.",
    },
    inConversation: {
      fa: "«از نظر فارماکودینامیک، بتابلاکرها گیرنده‌های آدرنالین در قلب را مسدود می‌کنند تا ضربان آرام شود.»",
      en: "“Pharmacodynamically, beta-blockers block adrenaline receptors in the heart to slow heart rate.”",
    },
    related: ["Pharmacokinetics", "Receptor", "Agonist", "Antagonist"],
  },
  {
    term: "Bioavailability",
    fa: "فراهمی زیستی (درصد جذب مؤثر)",
    category: "pharmacology-drugs",
    definition: {
      fa: "درصدی از دوز مصرفی دارو که به‌صورت سالم و فعال وارد گردش خون عمومی می‌شود؛ تزریق وریدی ۱۰۰٪ است اما قرص خوراکی ممکن است فقط ۲۰ تا ۸۰٪ باشد.",
      en: "The fraction of an administered drug dose that reaches systemic circulation unchanged—100% for IV injections, often lower for oral tablets.",
    },
    analogy: {
      fa: "مثل پولی که بعد از کسر مالیات و کارمزد بانکی واقعاً به حسابت می‌نشیند.",
      en: "Like net take-home pay after taxes and processing fees are deducted.",
    },
    inConversation: {
      fa: "«مصرف این مکمل همراه وعدهٔ چرب فراهمی زیستی آن را دو برابر می‌کند.»",
      en: "“Taking this fat-soluble vitamin with a meal significantly boosts its bioavailability.”",
    },
    related: ["First-Pass Metabolism", "Pharmacokinetics", "Hepatic Portal System"],
  },
  {
    term: "First-Pass Metabolism",
    fa: "متابولیسم عبور اول کبدی",
    category: "pharmacology-drugs",
    definition: {
      fa: "تجزیهٔ بخشی از داروهای خوراکی در دیوارهٔ روده و کبد پیش از آنکه حتی یک‌بار به گردش خون عمومی برسند؛ دلیل آنکه برخی داروها زیرزبانی یا تزریقی تجویز می‌شوند.",
      en: "Pre-systemic breakdown of an oral drug in the gut wall and liver before it reaches general circulation—explaining why drugs like nitroglycerin go under the tongue.",
    },
    analogy: {
      fa: "مثل عوارضی که بخش زیادی از محموله را همان دروازهٔ ورودی کسر می‌کند؛ راه زیرزبانی مثل جادهٔ کمربندی است که آن عوارضی را دور می‌زند.",
      en: "Like a steep toll booth at the city gate that sublingual tablets bypass via a ring road.",
    },
    inConversation: {
      fa: "«نیتروگلیسیرین زیرزبانی گذاشته می‌شود تا متابولیسم عبور اول کبدی آن را خنثی نکند.»",
      en: "“Nitroglycerin is placed under the tongue specifically to bypass hepatic first-pass metabolism.”",
    },
    related: ["Hepatic Portal System", "Bioavailability", "CYP450 Enzymes"],
  },
  {
    term: "Therapeutic Window",
    fa: "پنجرهٔ درمانی",
    category: "pharmacology-drugs",
    definition: {
      fa: "بازهٔ غلظت دارو در خون که بالاتر از حداقل دوز مؤثر و پایین‌تر از حد سمی است؛ داروهایی با پنجرهٔ درمانی باریک (مثل وارفارین یا لیتیوم) نیاز به پایش خونی دارند.",
      en: "The concentration range between the minimum effective dose and the minimum toxic dose—narrow-window drugs require routine blood-level monitoring.",
    },
    analogy: {
      fa: "مثل جاده‌ای که یک طرفش دره (سمیت) و طرف دیگرش خاکی بی‌اثر است؛ هرچه جاده باریک‌تر باشد، فرمان‌گرفتن دقیق‌تر لازم است.",
      en: "Like driving a mountain lane between under-dosing on one side and toxicity on the other.",
    },
    inConversation: {
      fa: "«چون لیتیوم پنجرهٔ درمانی باریکی دارد، کم‌آبی بدن می‌تواند غلظتش را سریع به محدودهٔ سمی برساند.»",
      en: "“Because lithium has a narrow therapeutic window, dehydration can quickly push levels into toxicity.”",
    },
    related: ["Steady State", "Half-Life", "Drug Interaction"],
  },
  {
    term: "Loading Dose",
    fa: "دوز بارگیری (دوز اولیهٔ بالا)",
    category: "pharmacology-drugs",
    definition: {
      fa: "تجویز یک دوز اولیهٔ بزرگ‌تر برای رساندن فوری غلظت دارو به محدودهٔ مؤثر، پیش از ادامهٔ درمان با دوز نگهدارندهٔ کوچکتر.",
      en: "A larger initial dose given to rapidly reach therapeutic blood concentration before stepping down to a smaller maintenance dose.",
    },
    analogy: {
      fa: "مثل باز کردن کامل شیر آب برای پرکردن سریع وان، و بعد کم‌کردن شیر فقط به اندازهٔ جبران خروجی.",
      en: "Like turning the faucet full blast to fill a tub quickly, then dialing it down to match the drain.",
    },
    inConversation: {
      fa: "«برای آنتی‌بیوتیک آزیترومایسین، روز اول دوز بارگیری می‌دهند تا سطح بافتی دارو سریع بالا برود.»",
      en: "“A loading dose on day one gets tissue concentrations into the active range immediately.”",
    },
    related: ["Steady State", "Half-Life", "Therapeutic Window"],
  },
  {
    term: "Steady State",
    fa: "حالت پایدار دارویی",
    category: "pharmacology-drugs",
    definition: {
      fa: "نقطه‌ای که در آن سرعت ورود هر دوز جدید با سرعت دفع دارو از بدن برابر می‌شود؛ معمولاً پس از ۴ تا ۵ نیمه‌عمر به حالت پایدار می‌رسیم.",
      en: "The equilibrium reached after roughly 4–5 half-lives where drug intake equals drug elimination, keeping blood levels stable within the target band.",
    },
    analogy: {
      fa: "مثل سطلی که هم‌زمان آب داخلش می‌ریزد و از سوراخ پایینش خارج می‌شود تا سطح آب در یک ارتفاع ثابت بایستد.",
      en: "Like a bucket filling and draining at the exact same rate so the water level holds steady.",
    },
    inConversation: {
      fa: "«برای قضاوت دربارهٔ اثر واقعی این داروی فشار خون، باید صبر کنیم تا بعد از پنج نیمه‌عمر به حالت پایدار برسد.»",
      en: "“Wait four to five half-lives for steady state before judging the medication's full clinical effect.”",
    },
    related: ["Half-Life", "Loading Dose", "Therapeutic Window"],
  },
  {
    term: "Agonist",
    fa: "آگونیست (فعال‌کنندهٔ گیرنده)",
    category: "pharmacology-drugs",
    definition: {
      fa: "دارو یا مولکولی که به یک گیرندهٔ سلولی متصل می‌شود و آن را درست مثل پیام‌رسان طبیعی بدن فعال می‌کند (مانند آگونیست‌های GLP-1 یا سالبوتامول).",
      en: "A drug or molecule that binds a cellular receptor and activates it—mimicking the body's own natural chemical messenger.",
    },
    analogy: {
      fa: "مثل کلید یدکی که قفل را باز می‌کند و موتور را روشن می‌سازد.",
      en: "Like a spare key that fits the lock and starts the engine just like the original.",
    },
    inConversation: {
      fa: "«سالبوتامول یک آگونیست گیرندهٔ بتا-۲ است که عضلات راه‌های هوایی را شل و نفس‌کشیدن را آسان می‌کند.»",
      en: "“Albuterol acts as a beta-2 agonist, relaxing airway smooth muscle during an asthma flare.”",
    },
    related: ["Antagonist", "Receptor", "GLP-1", "Bronchodilator"],
  },
  {
    term: "Antagonist",
    fa: "آنتاگونیست (مسدودکنندهٔ گیرنده)",
    category: "pharmacology-drugs",
    definition: {
      fa: "دارویی که به گیرنده می‌چسبد اما آن را فعال نمی‌کند؛ بلکه راه اتصال هورمون یا پیام‌رسان مزاحم را می‌بندد (مثل آنتی‌هیستامین‌ها یا بتابلاکرها).",
      en: "A drug that binds a receptor without activating it, physically blocking the body's natural messenger or another drug from turning that switch on.",
    },
    analogy: {
      fa: "مثل چوب‌پنبه‌ای که در سوراخ کلید می‌گذارید تا هیچ کلیدی نتواند قفل را بچرخاند.",
      en: "Like putting a childproof plug into an outlet so nothing else can plug in.",
    },
    inConversation: {
      fa: "«کافئین به‌عنوان آنتاگونیست گیرندهٔ آدنوزین عمل می‌کند و موقتاً پیام خستگی را در مغز مسدود می‌سازد.»",
      en: "“Caffeine acts as an adenosine receptor antagonist, temporarily blocking sleepiness signals.”",
    },
    related: ["Agonist", "Receptor", "Adenosine"],
  },
  {
    term: "Receptor",
    fa: "گیرندهٔ سلولی",
    category: "pharmacology-drugs",
    definition: {
      fa: "پروتئین‌های اختصاصی روی سطح یا درون سلول‌ها که مثل قفل عمل می‌کنند و با دریافت هورمون، انتقال‌دهندهٔ عصبی یا دارو، رفتار سلول را تغییر می‌دهند.",
      en: "Specialized protein locks on or inside cells that trigger specific cellular actions when matched by the right hormone, neurotransmitter, or drug.",
    },
    analogy: {
      fa: "مثل دکمه‌های اختصاصی روی کنترل تلویزیون که هر سیگنال مشخص فقط دکمهٔ خودش را فشار می‌دهد.",
      en: "Like dedicated docking ports on a spacecraft that accept only one exact connector shape.",
    },
    inConversation: {
      fa: "«بیشتر عوارض جانبی زمانی رخ می‌دهند که دارو علاوه بر گیرندهٔ هدف، به گیرنده‌های مشابه در اندام دیگری هم بچسبد.»",
      en: "“Many side effects occur when a drug binds similar receptors outside its intended target tissue.”",
    },
    related: ["Agonist", "Antagonist", "Pharmacodynamics"],
  },
  {
    term: "Placebo Effect",
    fa: "اثر دارونما (پلاسبو)",
    category: "pharmacology-drugs",
    definition: {
      fa: "بهبود واقعی و قابل‌اندازه‌گیری علائم (به‌ویژه درد، اضطراب یا تهوع) ناشی از انتظار مثبت بیمار و سازوکارهای درونی مغز، حتی وقتی قرص هیچ مادهٔ مؤثری ندارد.",
      en: "Genuine symptom relief—mediated by brain expectation pathways and endorphins—occurring after receiving an inert treatment.",
    },
    analogy: {
      fa: "مثل این‌که مغز با دیدن جعبهٔ دارو، داروخانهٔ درونی خودش (اندورفین و دوپامین) را باز می‌کند.",
      en: "Like the brain unlocking its own internal pharmacy of endorphins simply because it expects relief.",
    },
    inConversation: {
      fa: "«برای سنجش اثر واقعی یک مسکن جدید، حتماً باید در کارآزمایی دوسوکور با اثر دارونما مقایسه شود.»",
      en: "“To prove a new pain reliever truly works, it must outperform the placebo effect in a double-blind trial.”",
    },
    related: ["Nocebo Effect", "Double-Blind Trial", "Control Group"],
  },
  {
    term: "Nocebo Effect",
    fa: "اثر نُسبو (تلقین منفی عارضه)",
    category: "pharmacology-drugs",
    definition: {
      fa: "نقطهٔ مقابل دارونما: بروز علائم ناخوشایند واقعی (مثل سردرد یا خستگی) صرفاً به دلیل انتظار منفی و ترس از عوارض جانبی یک دارو یا مادهٔ بی‌خطر.",
      en: "The negative mirror of placebo: experiencing real unpleasant symptoms purely because you expect a treatment or substance to cause harm.",
    },
    analogy: {
      fa: "وقتی در خبر می‌خوانی «فلان قرص ممکن است سردرد بدهد» و مغزت ناخودآگاه به هر تنش ریز سر حساس و هوشیار می‌شود.",
      en: "Like reading a scary side-effect warning and immediately feeling headaches even on a sugar pill.",
    },
    inConversation: {
      fa: "«در کارآزمایی‌های کور استاتین، بخش قابل‌توجهی از دردهای عضلانی در گروه دارونما هم دیده شد که اثر نُسبو را نشان می‌دهد.»",
      en: "“Blinded statin trials showed surprisingly high muscle-ache reports in the placebo arm—classic nocebo effect.”",
    },
    related: ["Placebo Effect", "Double-Blind Trial", "Psychoneuroimmunology"],
  },
  {
    term: "CYP450 Enzymes",
    fa: "آنزیم‌های کبدی CYP450",
    category: "pharmacology-drugs",
    definition: {
      fa: "خانواده‌ای از آنزیم‌های اصلی کبد که بخش عمدهٔ داروها را تجزیه و آمادهٔ دفع می‌کنند؛ تداخل داروها یا گریپ‌فروت با این آنزیم‌ها می‌تواند سطح دارو را خطرناک بالا یا پایین ببرد.",
      en: "A major superfamily of liver enzymes metabolizing most prescription drugs; inhibiting or inducing them causes critical drug-drug and food-drug interactions.",
    },
    analogy: {
      fa: "مثل خطوط تسمه‌نقالهٔ بازیافت در کبد؛ اگر گریپ‌فروت خط را مسدود کند، داروهای بعدی پشت در صف می‌کشند و انباشته می‌شوند.",
      en: "Like waste-processing conveyor belts in the liver—if grapefruit jams a belt, certain drugs pile up to toxic levels.",
    },
    inConversation: {
      fa: "«آب گریپ‌فروت آنزیم CYP3A4 را مهار می‌کند و می‌تواند سطح برخی داروهای فشار و کلسترول را بیش‌ازحد بالا ببرد.»",
      en: "“Grapefruit juice inhibits CYP3A4, which can spike blood levels of several blood-pressure and cholesterol drugs.”",
    },
    related: ["Drug Interaction", "First-Pass Metabolism", "Pharmacogenomics"],
  },
  {
    term: "Drug Interaction",
    fa: "تداخل دارویی",
    category: "pharmacology-drugs",
    definition: {
      fa: "تغییر اثر یا افزایش عارضهٔ یک دارو به دلیل مصرف هم‌زمان داروی دیگر، مکمل گیاهی یا خوراکی خاص — چه از راه تغییر جذب و دفع و چه از راه اثر مشترک روی بدن.",
      en: "When one medication, supplement, or food alters the absorption, breakdown, or clinical effect of another—either weakening therapy or raising toxicity.",
    },
    analogy: {
      fa: "مثل مخلوط کردن دو شویندهٔ خانگی که هرکدام به‌تنهایی امن‌اند اما کنار هم گاز سمی می‌سازند.",
      en: "Like mixing two safe household cleaners that become hazardous when combined.",
    },
    inConversation: {
      fa: "«حتی مکمل‌های گیاهی مثل گل راعی (St. John's Wort) تداخل دارویی شدید با داروهای رقیق‌کنندهٔ خون دارند.»",
      en: "“Even herbal supplements like St. John's Wort trigger severe drug interactions by revving up liver enzymes.”",
    },
    related: ["CYP450 Enzymes", "Therapeutic Window", "Pharmacokinetics"],
  },
  {
    term: "Antibiotic Resistance",
    fa: "مقاومت آنتی‌بیوتیکی",
    category: "pharmacology-drugs",
    definition: {
      fa: "توانایی باکتری‌ها در جهش و سازگاری طوری که آنتی‌بیوتیک‌های موجود دیگر قادر به کشتن آن‌ها نباشند؛ مصرف بی‌رویهٔ آنتی‌بیوتیک برای سرماخوردگی ویروسی محرک اصلی آن است.",
      en: "Evolution of bacteria to survive antibiotics that once killed them—accelerated by unnecessary prescriptions for viral infections and incomplete stewardship.",
    },
    analogy: {
      fa: "مثل دادن نقشهٔ سیستم امنیتی بانک به سارقان: باکتری‌های ضعیف‌تر حذف می‌شوند و قوی‌ترین و مقاوم‌ترین‌ها جایشان را می‌گیرند.",
      en: "Like training bacteria in an obstacle course until only armored survivors remain to multiply.",
    },
    inConversation: {
      fa: "«مصرف آنتی‌بیوتیک برای آنفولانزا نه‌تنها اثری روی ویروس ندارد، بلکه مقاومت آنتی‌بیوتیکی را در جامعه تشدید می‌کند.»",
      en: "“Taking antibiotics for viral flu doesn't help you recover and fuels community-wide antibiotic resistance.”",
    },
    related: ["Pathogen (Virus vs Bacteria)", "Antimicrobial Stewardship", "Bacteriophage Therapy"],
  },
  {
    term: "Generic Drug",
    fa: "داروی ژنریک",
    category: "pharmacology-drugs",
    definition: {
      fa: "نسخهٔ هم‌ارز داروی برند پس از انقضای پتنت که دقیقاً همان مادهٔ مؤثر، دوز و هم‌ارزی زیستی (Bioequivalence) را دارد اما با قیمت بسیار کمتر عرضه می‌شود.",
      en: "A patent-expired equivalent of a brand-name medication containing the exact same active ingredient, strength, and proven bioequivalence at much lower cost.",
    },
    analogy: {
      fa: "مثل خرید نمک طعام خالص با بسته‌بندی ساده به‌جای بسته‌بندی لوکس برنددار: فرمول شیمیایی NaCl دقیقاً یکی است.",
      en: "Like buying identical active ingredients in plain packaging instead of paying extra for the trademarked box.",
    },
    inConversation: {
      fa: "«داروی ژنریک برای تأیید باید ثابت کند میزان و سرعت جذبش در خون با داروی برند اصلی هم‌ارز است.»",
      en: "“Regulators require generic drugs to prove bioequivalence in blood absorption compared to the original brand.”",
    },
    related: ["Bioavailability", "Pharmacokinetics", "Off-Label Use"],
  },
  {
    term: "Off-Label Use",
    fa: "تجویز خارج از برچسب (Off-Label)",
    category: "pharmacology-drugs",
    definition: {
      fa: "تجویز قانونی و علمی یک داروی تأییدشده برای بیماری یا دوزی غیر از آنچه ابتدا در بروشور ثبتی آن ذکر شده، بر پایهٔ شواهد بالینی جدید (مثل پروپرانولول برای اضطراب اجرا).",
      en: "Legal, evidence-informed prescription of an approved medication for a condition or dosage outside its original regulatory label.",
    },
    analogy: {
      fa: "مثل استفاده از ابزار تاییدشدهٔ نجاری برای یک کار دقیق دیگر که سال‌ها تجربه ایمنی و کارایی آن را ثابت کرده است.",
      en: "Like using an approved tool for a second well-tested purpose that wasn't printed on the original box.",
    },
    inConversation: {
      fa: "«بسیاری از داروهای پرکاربرد در طب اطفال یا میگرن بر اساس دستورالعمل‌های علمی به‌صورت Off-Label تجویز می‌شوند.»",
      en: "“Several standard migraine preventives began as off-label uses of blood-pressure medications.”",
    },
    related: ["Clinical Trial Phases (I–IV)", "Evidence-Based Medicine (EBM)", "Informed Consent"],
  },

  /* ───────────── Heart, Circulation & Lungs (18) ───────────── */
  {
    term: "Systolic Blood Pressure",
    fa: "فشار خون سیستولیک (عدد بالایی)",
    category: "cardiology-respiratory",
    definition: {
      fa: "حداکثر فشار خون بر دیوارهٔ سرخرگ‌ها در لحظهٔ انقباض بطن چپ و پمپاژ خون به بدن؛ عدد طبیعی آن زیر ۱۲۰ میلی‌متر جیوه است.",
      en: "The peak pressure exerted on arterial walls when the heart contracts and pumps blood out—the top number, ideally below 120 mmHg.",
    },
    analogy: {
      fa: "مثل بیشترین فشار آب داخل شلنگ باغچه درست در لحظه‌ای که پمپ ضربه می‌زند.",
      en: "Like peak water pressure inside a garden hose at the exact moment the pump surges.",
    },
    inConversation: {
      fa: "«با بالارفتن سن و سفت‌شدن سرخرگ‌ها، فشار سیستولیک معمولاً بیش از دیاستولیک بالا می‌رود.»",
      en: "“As arteries stiffen with age, systolic blood pressure tends to rise faster than diastolic.”",
    },
    related: ["Diastolic Blood Pressure", "Hypertension", "Ejection Fraction"],
  },
  {
    term: "Diastolic Blood Pressure",
    fa: "فشار خون دیاستولیک (عدد پایینی)",
    category: "cardiology-respiratory",
    definition: {
      fa: "کمترین فشار باقی‌مانده در سرخرگ‌ها هنگام استراحت و پرشدن قلب بین دو ضربان؛ این فشار برای خون‌رسانی به رگ‌های کرونری خود قلب حیاتی است (طبیعی زیر ۸۰).",
      en: "The resting arterial pressure between heartbeats while the heart refills—critical for feeding the heart's own coronary arteries (normal <80 mmHg).",
    },
    analogy: {
      fa: "مثل فشار پایه‌ای که بین دو ضربهٔ پمپ همچنان لوله را پر و سرپا نگه می‌دارد.",
      en: "Like the baseline water pressure remaining inside pipes between pump strokes.",
    },
    inConversation: {
      fa: "«در فشار خون ۱۲۰ روی ۸۰، عدد ۸۰ همان فشار دیاستولیک در فاز استراحت قلب است.»",
      en: "“In a 120/80 reading, 80 mmHg is the diastolic pressure during ventricular relaxation.”",
    },
    related: ["Systolic Blood Pressure", "Hypertension", "Nocturnal Dipping"],
  },
  {
    term: "Hypertension",
    fa: "پرفشاری خون (فشار خون بالا)",
    category: "cardiology-respiratory",
    definition: {
      fa: "بالابودن مزمن فشار خون در سرخرگ‌ها که اغلب هیچ علامتی ندارد («قاتل خاموش») اما طی سال‌ها به رگ‌های قلب، مغز، کلیه و شبکیه آسیب می‌زند.",
      en: "Chronically elevated arterial blood pressure—often completely symptomless—that silently strains the heart, brain, kidneys, and eyes over years.",
    },
    analogy: {
      fa: "مثل رانندگی همیشگی با فشار باد لاستیک دو برابر استاندارد: ممکن است امروز نترکد، اما دیواره را به‌تدریج فرسوده می‌کند.",
      en: "Like running household plumbing at double its rated PSI—no noise today, but eventual leaks and wear.",
    },
    inConversation: {
      fa: "«اندازه‌گیری خانگی فشار خون در آرامش کمک می‌کند فشار واقعی از اثر روپوش سفید جدا شود.»",
      en: "“Home blood-pressure logs help separate true hypertension from white-coat elevation in the clinic.”",
    },
    related: ["Systolic Blood Pressure", "Diastolic Blood Pressure", "Endothelium", "Stroke (Ischemic vs Hemorrhagic)"],
  },
  {
    term: "Atherosclerosis",
    fa: "تصلب شرایین (پلاک‌گرفتگی عروق)",
    category: "cardiology-respiratory",
    definition: {
      fa: "فرایند تدریجی و چنددهه‌ای تجمع ذرات چربی (ApoB/LDL)، سلول‌های ایمنی و بافت فیبری در دیوارهٔ سرخرگ‌ها که رگ را تنگ یا مستعد پارگی پلاک و لخته‌شدن می‌کند.",
      en: "The gradual, multi-decade buildup of ApoB-containing lipid particles, immune cells, and fibrous plaque inside arterial walls that narrows flow or ruptures into clots.",
    },
    analogy: {
      fa: "مثل رسوب آهک در دیوارهٔ درونی لولهٔ آبگرمکن طی سال‌ها — و خطر اصلی زمانی است که یک تکهٔ سست کنده شود و ناگهان راه را ببندد.",
      en: "Like slow mineral scaling inside an old pipe, with acute danger when an unstable cap cracks and triggers a clot.",
    },
    inConversation: {
      fa: "«آترواسکلروز از جوانی آغاز می‌شود؛ کنترل ApoB، فشار خون و سیگار نکشیدن روند آن را به‌شدت کند می‌کند.»",
      en: "“Atherosclerosis starts decades before symptoms—controlling ApoB, blood pressure, and smoking slows it dramatically.”",
    },
    related: ["Endothelium", "LDL-C", "ApoB", "Myocardial Infarction"],
  },
  {
    term: "Ejection Fraction",
    fa: "کسر جهشی قلب (EF)",
    category: "cardiology-respiratory",
    definition: {
      fa: "درصدی از خونِ داخل بطن چپ که در هر تپش به بیرون پمپ می‌شود؛ مقدار طبیعی ۵۵ تا ۷۰ درصد است (قلب هیچ‌وقت ۱۰۰٪ خالی نمی‌شود).",
      en: "The percentage of blood inside the left ventricle pumped out with each beat—normal is 55–70% (a healthy heart never empties 100%).",
    },
    analogy: {
      fa: "مثل فشردن یک اسفنج خیس: در هر فشار حدود ۶۰ درصد آبش بیرون می‌آید و همین برای گردش کامل بدن کافی است.",
      en: "Like squeezing a wet sponge—normal pumping pushes out roughly 60% of the volume each beat.",
    },
    inConversation: {
      fa: "«در اکوکاردیوگرافی گزارش شد EF برابر ۶۰ درصد است که نشان‌دهندهٔ قدرت پمپاژ طبیعی بطن چپ است.»",
      en: "“The echocardiogram showed a 60% ejection fraction, confirming normal left-ventricular pumping strength.”",
    },
    related: ["Systolic Blood Pressure", "ECG (Electrocardiogram)", "Ultrasound"],
  },
  {
    term: "ECG (Electrocardiogram)",
    fa: "نوار قلب (الکتروکاردیوگرام)",
    category: "cardiology-respiratory",
    definition: {
      fa: "ثبت بدون درد و فوری سیگنال‌های الکتریکی قلب از روی پوست که ریتم تپش، آریتمی‌ها، اختلال هدایت و نشانه‌های کم‌خونی عضلهٔ قلب (ایسکمی) را آشکار می‌کند.",
      en: "A fast, painless surface recording of the heart's electrical waves (P-QRS-T) used to spot arrhythmias, conduction blocks, and acute ischemia.",
    },
    analogy: {
      fa: "مثل نقشهٔ برق‌کشی زندهٔ یک موتور که نشان می‌دهد جرقه در سیلندرها با نظم و زمان‌بندی درست می‌زند یا نه.",
      en: "Like an electrical timing readout checking whether every spark plug fires in clean sequence.",
    },
    inConversation: {
      fa: "«در درد قفسهٔ سینه، اولین اقدام اورژانس گرفتن نوار قلب در کمتر از ۱۰ دقیقه است.»",
      en: "“For acute chest pain, emergency teams aim to capture an ECG within ten minutes of arrival.”",
    },
    related: ["Arrhythmia", "Atrial Fibrillation", "Myocardial Infarction"],
  },
  {
    term: "Arrhythmia",
    fa: "آریتمی (بی‌نظمی ضربان قلب)",
    category: "cardiology-respiratory",
    definition: {
      fa: "هرگونه اختلال در سرعت یا نظم سیستم الکتریکی قلب: تپش بیش‌ازحد تند (تاکیکاردی)، بیش‌ازحد کند (برادیکاردی) یا نامنظم.",
      en: "Any irregularity in the heart's electrical rhythm—beating too fast (tachycardia), too slow (bradycardia), or out of sync.",
    },
    analogy: {
      fa: "مثل طبل‌زن گروه موسیقی که ناگهان ریتم را تند می‌کند، جا می‌اندازد یا نامنظم می‌زند.",
      en: "Like a drummer speeding up, skipping beats, or losing tempo mid-song.",
    },
    inConversation: {
      fa: "«خیلی از تپش‌های لحظه‌ای بی‌خطرند اما آریتمی پایدار همراه با سرگیجه نیازمند بررسی با نوار قلب یا هولتر است.»",
      en: "“Occasional skipped beats are often benign, but sustained arrhythmia with dizziness warrants ECG or Holter monitoring.”",
    },
    related: ["ECG (Electrocardiogram)", "Atrial Fibrillation", "AED (Defibrillator)"],
  },
  {
    term: "Atrial Fibrillation",
    fa: "فیبریلاسیون دهلیزی (AFib)",
    category: "cardiology-respiratory",
    definition: {
      fa: "شایع‌ترین آریتمی پایدار که در آن دهلیزهای قلب به‌جای انقباض منظم دچار لرزش نامنظم می‌شوند؛ مهم‌ترین خطر آن رکود خون در دهلیز و تشکیل لختهٔ مولد سکتهٔ مغزی است.",
      en: "The most common sustained arrhythmia, where upper heart chambers quiver chaotically instead of contracting cleanly—raising stroke risk from blood pooling into clots.",
    },
    analogy: {
      fa: "مثل ظرف آبی که به‌جای سرریز منظم، فقط می‌لرزد؛ در گوشه‌های آرام ظرف ممکن است رسوب (لخته) شکل بگیرد.",
      en: "Like water quivering in a bowl instead of flowing cleanly—stagnant eddies allow clots to form.",
    },
    inConversation: {
      fa: "«برای بیماران مبتلا به AFib، پزشک علاوه بر کنترل ضربان، امتیاز ریسک سکته را برای تجویز ضدانعقاد محاسبه می‌کند.»",
      en: "“In atrial fibrillation, preventing stroke with anticoagulation is just as important as controlling heart rate.”",
    },
    related: ["Arrhythmia", "ECG (Electrocardiogram)", "Stroke (Ischemic vs Hemorrhagic)"],
  },
  {
    term: "Myocardial Infarction",
    fa: "سکتهٔ قلبی (انفارکتوس میوکارد)",
    category: "cardiology-respiratory",
    definition: {
      fa: "انسداد ناگهانی یکی از سرخرگ‌های کرونری (معمولاً بر اثر پارگی پلاک و لخته) که خون‌رسانی به بخشی از عضلهٔ قلب را قطع کرده و در صورت تأخیر باعث مرگ بافت می‌شود.",
      en: "A heart attack caused by sudden blockage of a coronary artery—usually from a ruptured plaque and clot—starving heart muscle of oxygen.",
    },
    analogy: {
      fa: "مثل بسته شدن ناگهانی لولهٔ سوخت موتور در حین حرکت؛ هر دقیقه تأخیر در بازکردن مسیر یعنی آسیب بیشتر به عضلهٔ قلب.",
      en: "Like an abrupt fuel-line blockage while the engine is running—every minute counts to restore flow.",
    },
    inConversation: {
      fa: "«در پزشکی می‌گویند Time is Muscle: بازکردن سریع رگ در سکتهٔ قلبی، کسر جهشی قلب را نجات می‌دهد.»",
      en: "“Cardiologists say 'time is muscle'—rapidly reopening the blocked artery preserves ejection fraction.”",
    },
    related: ["Atherosclerosis", "Ischemia", "ECG (Electrocardiogram)"],
  },
  {
    term: "Ischemia",
    fa: "ایسکمی (کم‌خونی موضعی بافت)",
    category: "cardiology-respiratory",
    definition: {
      fa: "کاهش جریان خون و اکسیژن به یک اندام یا بافت (مثل قلب، مغز یا پا) کمتر از نیاز آن؛ اگر موقتی باشد درد هشدار می‌دهد و اگر طولانی شود به مرگ بافت می‌انجامد.",
      en: "Insufficient blood and oxygen supply to a tissue relative to its demand—reversible if brief, tissue-damaging if prolonged.",
    },
    analogy: {
      fa: "مثل باغچه‌ای که شلنگ آبش نیمه‌خم شده: گیاهان اول پژمرده می‌شوند (ایسکمی) و اگر شلنگ باز نشود خشک می‌شوند (انفارکتوس).",
      en: "Like kinking a garden hose: plants wilt first (ischemia) and die only if water isn't restored (infarction).",
    },
    inConversation: {
      fa: "«درد قفسهٔ سینه که با راه‌رفتن تند شروع و با استراحت کم می‌شود نشانهٔ کلاسیک ایسکمی قلبی (آنژین) است.»",
      en: "“Chest pressure triggered by brisk walking and relieved by rest is a classic sign of cardiac ischemia.”",
    },
    related: ["Myocardial Infarction", "Atherosclerosis", "Stroke (Ischemic vs Hemorrhagic)"],
  },
  {
    term: "Stroke (Ischemic vs Hemorrhagic)",
    fa: "سکتهٔ مغزی (انسدادی در برابر خونریزی‌دهنده)",
    category: "cardiology-respiratory",
    definition: {
      fa: "اختلال ناگهانی خون‌رسانی مغز به دو شکل: ایسکمیک (حدود ۸۵٪، ناشی از لخته) و هموراژیک (پارگی رگ و خونریزی)؛ تفکیک فوری آن‌ها با سی‌تی‌اسکن حیاتی است چون درمانشان کاملاً متفاوت است.",
      en: "Sudden disruption of brain blood flow—either ischemic (~85%, caused by a clot) or hemorrhagic (vessel rupture and bleeding)—requiring immediate CT scan before treatment.",
    },
    analogy: {
      fa: "ایسکمیک مثل گرفتگی لوله است (نیاز به لوله‌بازکن/حل‌کنندهٔ لخته)، اما هموراژیک مثل ترکیدگی لوله است که لوله‌بازکن اوضاع را بدتر می‌کند!",
      en: "Ischemic is a clogged pipe needing clot removal; hemorrhagic is a burst pipe where clot-busters would be dangerous.",
    },
    inConversation: {
      fa: "«با دیدن علائم FAST باید فوراً با اورژانس تماس گرفت تا پیش از هر دارویی سی‌تی‌اسکن مغز انجام شود.»",
      en: "“Spotting FAST signs means calling emergency services immediately for a rapid CT scan.”",
    },
    related: ["FAST (Stroke Signs)", "CT Scan", "Hypertension", "Atrial Fibrillation"],
  },
  {
    term: "Pulse Oximetry (SpO2)",
    fa: "پالس‌اکسی‌متری (اشباع اکسیژن خون)",
    category: "cardiology-respiratory",
    definition: {
      fa: "سنجش غیرتهاجمی درصد هموگلوبینِ حامل اکسیژن در خون با گیرهٔ نوری انگشتی؛ در سطح دریا معمولاً ۹۵ تا ۱۰۰ درصد طبیعی است و افت زیر ۹۲ درصد نیاز به بررسی فوری دارد.",
      en: "Non-invasive fingertip light sensor measuring the percentage of hemoglobin saturated with oxygen—typically 95–100% at sea level.",
    },
    analogy: {
      fa: "مثل چک‌کردن این‌که چند درصد صندلی‌های اتوبوس‌های خون (هموگلوبین) در لحظه مسافر اکسیژن سوار کرده‌اند.",
      en: "Like checking what percentage of oxygen seats on red blood cell buses are occupied.",
    },
    inConversation: {
      fa: "«دست‌های بسیار سرد یا لاک تیره ممکن است خوانش پالس‌اکسی‌متر را خطادار کند.»",
      en: "“Very cold fingers or dark nail polish can distort pulse oximetry readings.”",
    },
    related: ["Hemoglobin", "Alveoli", "Acute Mountain Sickness (AMS)"],
  },
  {
    term: "Spirometry",
    fa: "اسپیرومتری (تست تنفس ریه)",
    category: "cardiology-respiratory",
    definition: {
      fa: "آزمون استاندارد سنجش عملکرد ریه که اندازه می‌گیرد چقدر هوا و با چه سرعتی (FEV1 و FVC) می‌توانید در ثانیهٔ اول بیرون بدهید؛ پایهٔ تشخیص آسم و COPD است.",
      en: "The standard lung-function breathing test measuring how much air you can exhale and how fast (FEV1/FVC)—key to diagnosing asthma and COPD.",
    },
    analogy: {
      fa: "مثل تست سرعت و حجم باد خروجی از یک شلنگ برای فهمیدن این‌که مسیر هوا باز است یا تنگ شده است.",
      en: "Like measuring both total flow volume and peak blast speed to tell whether airways are open or narrowed.",
    },
    inConversation: {
      fa: "«بهبود واضح عدد FEV1 بعد از اسپری گشادکنندهٔ برونش در اسپیرومتری، تشخیص آسم را تأیید می‌کند.»",
      en: "“A clear jump in FEV1 after an inhaler on spirometry supports the diagnosis of asthma.”",
    },
    related: ["Bronchodilator", "Alveoli", "Pulse Oximetry (SpO2)"],
  },
  {
    term: "Bronchodilator",
    fa: "گشادکنندهٔ مجاری هوایی (برونکودیلاتور)",
    category: "cardiology-respiratory",
    definition: {
      fa: "داروهای استنشاقی که عضلات صافِ منقبض‌شدهٔ اطراف نایژک‌ها را شل می‌کنند تا مجرای هوا سریع باز شود و خس‌خس و تنگی نفس فروکش کند.",
      en: "Inhaled medications that relax tight smooth muscle around lung airways, rapidly widening airflow to relieve wheezing and shortness of breath.",
    },
    analogy: {
      fa: "مثل بازکردن گرهٔ یک شلنگ خم‌شده تا جریان هوا دوباره آزادانه عبور کند.",
      en: "Like releasing a clamp squeezing an air hose so airflow opens back up immediately.",
    },
    inConversation: {
      fa: "«برونکودیلاتورهای سریع‌الاثر علائم را فوری آرام می‌کنند، اما در آسم مزمن نباید جایگزین کنترل‌کنندهٔ ضدالتهاب شوند.»",
      en: "“Rescue bronchodilators give fast relief, but persistent asthma also needs anti-inflammatory controller therapy.”",
    },
    related: ["Agonist", "Spirometry", "Inflammation"],
  },
  {
    term: "Pulmonary Embolism",
    fa: "آمبولی ریه (PE)",
    category: "cardiology-respiratory",
    definition: {
      fa: "انسداد ناگهانی یکی از شریان‌های ریه توسط لختهٔ خونی که معمولاً از وریدهای عمقی پا حرکت کرده است؛ یک اورژانس حیاتی با علائم تنگی نفس ناگهانی و درد قفسهٔ سینه.",
      en: "A medical emergency where a blood clot—typically traveling from deep leg veins—lodges in a lung artery, causing sudden shortness of breath and chest pain.",
    },
    analogy: {
      fa: "مثل لخته‌ای که از جادهٔ فرعی (ورید پا) کنده شده و درست در ورودی تصفیه‌خانهٔ اکسیژن (ریه) گیر کرده است.",
      en: "Like debris detaching from a side road and suddenly blocking the main tunnel into the lungs.",
    },
    inConversation: {
      fa: "«تورم یک‌طرفهٔ ساق پا بعد از پرواز طولانی که با تنگی نفس ناگهانی همراه شود، زنگ خطر آمبولی ریه است.»",
      en: "“One-sided calf swelling after a long flight followed by sudden breathlessness demands urgent evaluation for pulmonary embolism.”",
    },
    related: ["Deep Vein Thrombosis (DVT)", "CT Scan", "Pulse Oximetry (SpO2)"],
  },
  {
    term: "Deep Vein Thrombosis (DVT)",
    fa: "لختهٔ ورید عمقی پا (DVT)",
    category: "cardiology-respiratory",
    definition: {
      fa: "تشکیل لختهٔ خون درون سیاهرگ‌های عمقی (اغلب در ساق یا ران) به دلیل بی‌حرکتی طولانی، جراحی، آسیب رگ یا استعداد انعقادی؛ اگر کنده شود می‌تواند به آمبولی ریه تبدیل شود.",
      en: "A blood clot forming inside a deep vein—usually in the leg—driven by prolonged immobility, surgery, or clotting risk, carrying danger of traveling to the lungs.",
    },
    analogy: {
      fa: "مثل راکد ماندن مایع در لوله هنگام توقف طولانی پمپ: تکان‌دادن مچ پا در پرواز طولانی پمپ عضلانی را فعال نگه می‌دارد.",
      en: "Like sluggish water clotting in a still channel—calf contractions act as the pump keeping venous blood moving.",
    },
    inConversation: {
      fa: "«ساق پای متورم، گرم و دردناکِ یک‌طرفه را با سونوگرافی داپلر از نظر DVT بررسی می‌کنند.»",
      en: "“Unilateral warm, swollen calf pain is checked with a Doppler ultrasound to rule out DVT.”",
    },
    related: ["Pulmonary Embolism", "Ultrasound", "Platelets"],
  },
  {
    term: "Orthostatic Hypotension",
    fa: "افت فشار خون وضعیتی (هنگام بلندشدن)",
    category: "cardiology-respiratory",
    definition: {
      fa: "سیاهی‌رفتن چشم یا سرگیجهٔ کوتاه هنگام بلندشدن سریع از حالت نشسته یا خوابیده، چون جاذبه خون را به پاها می‌کشد و رگ‌ها با کمی تأخیر منقبض می‌شوند.",
      en: "A sudden drop in blood pressure upon standing up—causing lightheadedness—when gravity pulls blood into the legs faster than vessels constrict to compensate.",
    },
    analogy: {
      fa: "مثل کم‌شدن لحظه‌ای فشار آب طبقهٔ بالا درست وقتی شیر حیاط را ناگهان باز می‌کنی.",
      en: "Like water pressure briefly dipping upstairs the instant a ground-floor tap opens wide.",
    },
    inConversation: {
      fa: "«کم‌آبی بدن یا شروع داروی جدید فشار خون از شایع‌ترین دلایل افت فشار وضعیتی هستند.»",
      en: "“Dehydration and starting new blood-pressure pills are common causes of orthostatic hypotension.”",
    },
    related: ["Autonomic Nervous System", "Dehydration & ORS", "Systolic Blood Pressure"],
  },
  {
    term: "Heart Rate Variability (HRV)",
    fa: "تغییرپذیری ضربان قلب (HRV)",
    category: "cardiology-respiratory",
    definition: {
      fa: "تغییرات میلی‌ثانیه‌ای طبیعی در فاصلهٔ میان ضربان‌های متوالی قلب؛ برعکس تصور عمومی، قلب سالم مثل مترونوم خشک نیست و HRV بالاتر معمولاً نشانهٔ انعطاف و ریکاوری بهتر سیستم عصبی است.",
      en: "Natural millisecond-level variation between consecutive heartbeats—a healthy heart isn't a rigid metronome, and higher baseline HRV generally signals strong parasympathetic recovery.",
    },
    analogy: {
      fa: "مثل رانندهٔ ماهری که هر لحظه ریزفرمان می‌گیرد تا خودرو روی جاده متعادل بماند، نه فرمانی که قفل شده است.",
      en: "Like a responsive suspension absorbing micro-bumps smoothly rather than a stiff, locked axle.",
    },
    inConversation: {
      fa: "«افت چندروزهٔ HRV نسبت به میانگین شخصی شما اغلب اولین سرنخ کم‌خوابی، استرس بالا یا شروع یک عفونت است.»",
      en: "“A multi-day dip in HRV below your personal baseline often flags poor sleep, high stress, or early illness.”",
    },
    related: ["Autonomic Nervous System", "Parasympathetic Nervous System", "Vagus Nerve"],
  },
];
