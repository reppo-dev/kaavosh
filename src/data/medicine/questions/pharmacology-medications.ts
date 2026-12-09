import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Medicine Questions Track 2/8: Pharmacology & How Drugs Work (15 Qs: 5/5/5).
 * Consumed by: src/data/medicine/questions/index.ts & /domains/medicine/questions/pharmacology-medications.
 */
export const pharmacologyMedicationsTrack: InterviewField = {
  slug: "pharmacology-medications",
  title: {
    fa: "داروشناسی، نیمه‌عمر و تداخلات دارویی",
    en: "Pharmacology, Half-Life & Drug Interactions",
  },
  description: {
    fa: "۱۵ پرسش واقعی دربارهٔ نحوهٔ اثر داروها، نیمه‌عمر، داروهای ژنریک، مقاومت آنتی‌بیوتیکی، اثر دارونما و فارماکوژنومیکس.",
    en: "15 real-world questions on drug half-life, steady state, generics, antibiotic resistance, CYP450 interactions, and pharmacogenomics.",
  },
  icon: "pill",
  accent: "indigo",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "med-ph-01",
      difficulty: "junior",
      tags: ["Half-Life", "Dosing"],
      question: {
        fa: "منظور از «نیمه‌عمر دارو» چیست و چرا بعضی قرص‌ها هر ۸ ساعت و بعضی روزی یک بار مصرف می‌شوند؟",
        en: "What does a drug's half-life mean, and why are some pills taken every 8 hours while others are taken once daily?",
      },
      quickAnswer: {
        fa: "نیمه‌عمر مدتی است که غلظت دارو در خون به نصف می‌رسد؛ داروهایی با نیمه‌عمر کوتاه سریع از بدن پاک می‌شوند و برای ماندن در محدودهٔ اثربخش نیاز به دوزهای مکررتر دارند، اما داروهای با نیمه‌عمر طولانی با یک بار در روز سطح پایدار می‌سازند.",
        en: "Half-life is the time it takes for blood drug concentration to fall by 50%. Short-half-life drugs clear quickly and require multiple daily doses to stay effective, whereas long-half-life drugs hold steady on once-daily dosing.",
      },
      steps: [
        {
          title: { fa: "قانون ۵ نیمه‌عمر", en: "The 5 half-lives rule" },
          detail: {
            fa: "تقریباً ۵ نیمه‌عمر طول می‌کشد تا یک دارو از بدن پاک شود (بیش از ۹۷٪ دفع) و همین‌قدر هم طول می‌کشد تا با مصرف منظم به حالت پایدار برسد.",
            en: "It takes roughly 5 half-lives to clear >97% of a drug—and roughly 5 half-lives of regular dosing to reach steady state.",
          },
        },
        {
          title: { fa: "مثال روزمره: کافئین", en: "Everyday example: caffeine" },
          detail: {
            fa: "با نیمه‌عمر حدود ۵ ساعت، نیمی از کافئین یک قهوهٔ ساعت ۴ عصر هنوز ساعت ۹ شب در خون شماست.",
            en: "With a ~5-hour half-life, half of a 4 PM espresso is still circulating in your bloodstream at 9 PM.",
          },
        },
      ],
      visual: "drug-half-life",
      vocab: ["Half-Life", "Steady State", "Pharmacokinetics", "Therapeutic Window"],
    },
    {
      id: "med-ph-02",
      difficulty: "junior",
      tags: ["Generic Drug", "Bioequivalence"],
      question: {
        fa: "آیا داروهای ژنریک از نظر علمی ضعیف‌تر از نسخهٔ برند اصلی هستند؟",
        en: "Are generic medications scientifically weaker than brand-name originals?",
      },
      quickAnswer: {
        fa: "خیر: داروی ژنریک دقیقاً همان مولکول مادهٔ مؤثره، همان دوز و همان زیست‌هم‌ارزی (Bioequivalence) جذب در خون را دارد. تفاوت قیمت به‌خاطر حذف هزینهٔ تحقیقات اولیه و بازاریابی است، نه ضعف مادهٔ مؤثره.",
        en: "No. Approved generics contain the exact same active molecule, dose, and validated blood-absorption bioequivalence. Lower cost comes from avoiding original R&D and marketing expenses, not weaker active ingredients.",
      },
      steps: [
        {
          title: { fa: "مادهٔ مؤثره در برابر مواد جانبی", en: "Active ingredient vs excipients" },
          detail: {
            fa: "رنگ، شکل قرص و پرکننده‌های غیرفعال ممکن است متفاوت باشند که به‌ندرت باعث تفاوت تحمل گوارشی یا حساسیت در افراد خاص می‌شود.",
            en: "Binders, dyes, and fillers can differ slightly, which occasionally affects tolerability in sensitive individuals.",
          },
        },
        {
          title: { fa: "استثنای پنجرهٔ درمانی باریک", en: "Narrow therapeutic window exception" },
          detail: {
            fa: "در چند داروی حساس مثل لووتیروکسین تیروئید یا برخی داروهای ضدصرع، پزشکان معمولاً ترجیح می‌دهند بیمار روی یک تولیدکنندهٔ ثابت بماند.",
            en: "For narrow-window drugs like levothyroxine or certain antiepileptics, clinicians often prefer sticking to one consistent manufacturer.",
          },
        },
      ],
      vocab: ["Generic Drug", "Bioavailability", "Therapeutic Window"],
    },
    {
      id: "med-ph-03",
      difficulty: "junior",
      tags: ["Antibiotics", "Resistance"],
      question: {
        fa: "چرا مصرف آنتی‌بیوتیک برای سرماخوردگی ویروسی یا قطع زودهنگام دورهٔ آنتی‌بیوتیک خطرناک است؟",
        en: "Why is taking antibiotics for a viral cold—or stopping a prescribed course improperly—harmful?",
      },
      quickAnswer: {
        fa: "آنتی‌بیوتیک‌ها فقط ساختار باکتری‌ها را هدف می‌گیرند و هیچ اثری روی ویروس سرماخوردگی ندارند؛ مصرف بی‌جا باکتری‌های مفید روده را از بین می‌برد و به باکتری‌های مقاوم فرصت می‌دهد تکثیر شوند و داروهای آینده را بی‌اثر کنند.",
        en: "Antibiotics target bacterial structures and have zero effect on cold viruses. Misuse wipes out beneficial gut flora while selecting for resistant bacteria that render future treatments ineffective.",
      },
      steps: [
        {
          title: { fa: "فشار انتخابی تکاملی", en: "Evolutionary selection pressure" },
          detail: {
            fa: "هر بار مصرف غیرضروری آنتی‌بیوتیک، باکتری‌های حساس را می‌کشد و میدان را برای معدود باکتری‌های جهش‌یافتهٔ مقاوم باز می‌گذارد.",
            en: "Unnecessary antibiotic exposure kills susceptible bacteria while leaving mutated resistant strains free to dominate.",
          },
        },
        {
          title: { fa: "مسئولیت مشترک جامعه", en: "A shared public-health resource" },
          detail: {
            fa: "باکتری مقاوم فقط در بدن یک فرد نمی‌ماند و می‌تواند در بیمارستان‌ها و جامعه منتقل شود.",
            en: "Resistant bacteria spread across communities and hospitals—making antimicrobial stewardship everyone's concern.",
          },
        },
      ],
      vocab: ["Antibiotic Resistance", "Pathogen (Virus vs Bacteria)", "Gut Microbiome", "Antimicrobial Stewardship"],
    },
    {
      id: "med-ph-04",
      difficulty: "junior",
      tags: ["Placebo", "Nocebo"],
      question: {
        fa: "تفاوت «اثر دارونما» (Placebo) با «اثر نوسیبو» (Nocebo) چیست و آیا یعنی درد فرد «خیالی» بوده؟",
        en: "What is the difference between the placebo effect and the nocebo effect—and does placebo mean symptoms were 'all in your head'?",
      },
      quickAnswer: {
        fa: "در اثر دارونما، انتظار مثبت از درمان باعث ترشح واقعی اندورفین و دوپامین در مغز و کاهش محسوس درد می‌شود؛ در نوسیبو، انتظار منفی و ترس از عوارض واقعاً باعث سردرد یا تهوع می‌شود. هر دو پاسخ‌های عصبیِ واقعی هستند، نه تظاهر!",
        en: "In the placebo effect, positive treatment expectation triggers measurable endorphin and dopamine release that genuinely eases symptoms. In the nocebo effect, negative expectation provokes real discomfort. Both are biological brain responses, not fake.",
      },
      steps: [
        {
          title: { fa: "محدودیت دارونما را بدانید", en: "Know what placebo can and cannot do" },
          detail: {
            fa: "دارونما می‌تواند علائم ادراکی مثل درد یا خستگی را کاهش دهد، اما هرگز تومور را کوچک نمی‌کند یا عفونت باکتریایی را ریشه‌کن نمی‌کند.",
            en: "Placebos modulate perceived symptoms like pain or nausea, but they do not shrink tumors or cure bacterial infections.",
          },
        },
        {
          title: { fa: "چرا در کارآزمایی‌ها ضروری است؟", en: "Why trials require placebo controls" },
          detail: {
            fa: "برای اثبات اینکه داروی جدید واقعاً از «امید به درمان + بهبود طبیعی» بهتر است، باید در آزمایش دوسوکور با دارونما مقایسه شود.",
            en: "Double-blind placebo groups separate true pharmacological efficacy from natural recovery and expectation effects.",
          },
        },
      ],
      vocab: ["Placebo Effect", "Nocebo Effect", "Double-Blind Trial", "Dopamine"],
    },
    {
      id: "med-ph-05",
      difficulty: "junior",
      tags: ["Receptor", "Agonist"],
      question: {
        fa: "تفاوت سادهٔ داروی «آگونیست» و «آنتاگونیست» روی گیرنده‌های سلولی چیست؟",
        en: "What is the simple difference between an agonist drug and an antagonist drug at cellular receptors?",
      },
      quickAnswer: {
        fa: "اگر گیرندهٔ سلول را مثل «قفل» در نظر بگیریم، آگونیست کلیدی است که قفل را می‌چرخاند و سیگنال را روشن می‌کند (مثل گشادکنندهٔ برونش در آسم)؛ اما آنتاگونیست کلیدی است که داخل قفل می‌ماند و جلوی ورود کلیدهای دیگر را می‌گیرد (مثل بتابلوکرها یا آنتی‌هیستامین).",
        en: "If a cell receptor is a lock, an agonist turns the key to switch a signal on (like an asthma bronchodilator), while an antagonist sits inside the lock to block other keys from triggering it (like antihistamines or beta-blockers).",
      },
      steps: [
        {
          title: { fa: "آگونیست = فعال‌کننده", en: "Agonist activates" },
          detail: {
            fa: "آگونیست‌ها اثر یک هورمون یا انتقال‌دهندهٔ عصبی طبیعی را تقلید یا تقویت می‌کنند.",
            en: "Agonists mimic or amplify the action of a natural hormone or neurotransmitter.",
          },
        },
        {
          title: { fa: "آنتاگونیست = مسدودکننده", en: "Antagonist blocks" },
          detail: {
            fa: "آنتاگونیست‌ها سیگنال مزاحم یا بیش‌فعال (مثل هیستامین در آلرژی یا آدرنالین زیاد روی قلب) را مهار می‌کنند.",
            en: "Antagonists dampen excessive signaling—such as blocking histamine in allergy or adrenaline surges on the heart.",
          },
        },
      ],
      vocab: ["Receptor", "Agonist", "Antagonist", "Pharmacodynamics", "Bronchodilator"],
    },

    /* ── Mid (5) ── */
    {
      id: "med-ph-06",
      difficulty: "mid",
      tags: ["PK vs PD", "Bioavailability"],
      question: {
        fa: "تفاوت «فارماکوکینتیک» با «فارماکودینامیک» چیست و چرا برخی داروها فقط تزریقی هستند و قرص ندارند؟",
        en: "What distinguishes pharmacokinetics from pharmacodynamics, and why can't some drugs be swallowed as pills?",
      },
      quickAnswer: {
        fa: "فارماکوکینتیک می‌گوید «بدن با دارو چه می‌کند» (جذب، توزیع، متابولیسم، دفع) و فارماکودینامیک می‌گوید «دارو با بدن چه می‌کند» (اثر روی گیرنده). داروهایی مثل انسولین اگر خوراکی شوند توسط اسید معده و عبور اول کبدی نابود می‌شوند و زیست‌دسترس‌پذیری نزدیک به صفر دارند.",
        en: "Pharmacokinetics is what the body does to the drug (ADME), while pharmacodynamics is what the drug does to the body. Protein drugs like insulin are digested in the gut or destroyed by hepatic first-pass metabolism, giving near-zero oral bioavailability.",
      },
      steps: [
        {
          title: { fa: "چهار مرحلهٔ ADME", en: "Four stages of ADME" },
          detail: {
            fa: "جذب از روده، توزیع در خون و بافت، تجزیه در کبد و دفع از کلیه یا صفرا سرنوشت غلظت دارو را می‌سازند.",
            en: "Absorption, Distribution, Metabolism, and Excretion govern how much active drug reaches its target tissue.",
          },
        },
        {
          title: { fa: "اثر عبور اول کبدی", en: "First-pass hepatic extraction" },
          detail: {
            fa: "خون روده ابتدا از سیاهرگ باب وارد کبد می‌شود؛ بنابراین تزریق وریدی، زیرجلدی یا قرص زیرزبانی این ایست بازرسی اولیه را دور می‌زنند.",
            en: "Gut blood flows through the hepatic portal system first—so IV, subcutaneous, or sublingual routes bypass first-pass breakdown.",
          },
        },
      ],
      vocab: ["Pharmacokinetics", "Pharmacodynamics", "Bioavailability", "First-Pass Metabolism", "Hepatic Portal System"],
    },
    {
      id: "med-ph-07",
      difficulty: "mid",
      tags: ["CYP450", "Grapefruit"],
      question: {
        fa: "چرا آب گریپ‌فروت با ده‌ها داروی قلبی و کلسترول تداخل خطرناک دارد؟",
        en: "Why does grapefruit juice cause dangerous interactions with dozens of cholesterol and heart medications?",
      },
      quickAnswer: {
        fa: "گریپ‌فروت آنزیم کبدی و روده‌ای `CYP3A4` (از خانوادهٔ CYP450) را که وظیفهٔ شکستن بخشی از دارو را دارد مهار می‌کند؛ نتیجه این است که به‌جای مقدار معمولی، چند برابر دارو وارد خون می‌شود و عوارض سمی ایجاد می‌کند.",
        en: "Grapefruit inhibits the intestinal and liver enzyme CYP3A4 (part of the CYP450 family) that normally breaks down part of each pill—causing several times the intended drug dose to flood the bloodstream.",
      },
      steps: [
        {
          title: { fa: "مهارکننده‌ها در برابر القاکننده‌ها", en: "Enzyme inhibitors vs inducers" },
          detail: {
            fa: "مهارکنندهٔ CYP450 (مثل گریپ‌فروت یا برخی ضدقارچ‌ها) سطح دارو را بالا می‌برد؛ اما القاکننده (مثل گیاه گل راعی) آنزیم را تند می‌کند و دارو را بی‌اثر می‌سازد.",
            en: "CYP450 inhibitors raise blood drug levels toward toxicity, while inducers (like St. John's wort) clear drugs too fast.",
          },
        },
        {
          title: { fa: "فاصلهٔ زمانی کافی نیست", en: "Separating by a few hours doesn't fix it" },
          detail: {
            fa: "چون گریپ‌فروت آنزیم روده‌ای را به‌طور برگشت‌ناپذیر غیرفعال می‌کند، اثر آن ممکن است ۲۴ تا ۷۲ ساعت بماند تا سلول آنزیم جدید بسازد.",
            en: "Because grapefruit irreversibly inactivates gut CYP3A4, the effect lasts 24–72 hours until fresh enzyme is synthesized.",
          },
        },
      ],
      vocab: ["CYP450 Enzymes", "Drug Interaction", "First-Pass Metabolism", "Therapeutic Window"],
    },
    {
      id: "med-ph-08",
      difficulty: "mid",
      tags: ["Loading Dose", "Steady State"],
      question: {
        fa: "چرا در شروع بعضی درمان‌ها (مثل برخی آنتی‌بیوتیک‌ها یا داروهای قلبی) روز اول «دوز بارگیری» (Loading Dose) بزرگ‌تر داده می‌شود؟",
        en: "Why do clinicians sometimes give a larger 'loading dose' on day one before stepping down to a smaller daily dose?",
      },
      quickAnswer: {
        fa: "اگر دارویی نیمه‌عمر طولانی داشته باشد، رسیدن به سطح مؤثرِ حالت پایدار با دوز معمولی ممکن است روزها طول بکشد؛ دوز بارگیری مثل ریختن یک سطل اولیه در مخزن است تا دارو فوراً وارد پنجرهٔ درمانی شود و بعد دوز نگهدارنده آن را ثابت نگه دارد.",
        en: "For drugs with long half-lives, waiting 5 half-lives to reach steady state could take days. A loading dose fills the bloodstream into the therapeutic window right away, and smaller maintenance doses hold it there.",
      },
      steps: [
        {
          title: { fa: "پُر کردن حجم توزیع", en: "Filling the volume of distribution" },
          detail: {
            fa: "اندازهٔ دوز بارگیری به میزان پخش شدن دارو در بافت‌ها بستگی دارد، نه به سرعت دفع کلیوی آن.",
            en: "Loading dose size depends on how widely the drug distributes into tissues, not on kidney clearance speed.",
          },
        },
        {
          title: { fa: "تداوم با دوز نگهدارنده", en: "Holding with maintenance doses" },
          detail: {
            fa: "پس از پر شدن مخزن، دوز نگهدارنده دقیقاً برابر مقداری تنظیم می‌شود که بدن در هر فاصله دفع می‌کند.",
            en: "Afterward, maintenance dosing replaces exactly the fraction eliminated each dosing interval.",
          },
        },
      ],
      visual: "drug-half-life",
      vocab: ["Loading Dose", "Steady State", "Half-Life", "Therapeutic Window"],
    },
    {
      id: "med-ph-09",
      difficulty: "mid",
      tags: ["Off-Label", "Regulation"],
      question: {
        fa: "تجزیه و تحلیل «مصرف خارج از برچسب» (Off-Label Use) چیست و آیا به معنی غیرعلمی یا غیرقانونی بودن دارو است؟",
        en: "What is off-label prescribing, and does it mean a medication is experimental or unproven?",
      },
      quickAnswer: {
        fa: "خیر: Off-Label یعنی دارویی که قبلاً از نظر ایمنی تأیید رسمی گرفته، برای بیماری دیگری خارج از فهرست اولیهٔ بروشور آن تجویز می‌شود. این کار در پزشکی رایج است و وقتی مبتنی بر کارآزمایی‌های معتبر باشد کاملاً علمی است—ولی گاهی شواهد آن ضعیف‌تر است و پرسیدن از پزشک دربارهٔ پشتوانهٔ آن کاملاً به‌جاست.",
        en: "Not necessarily. Off-label means using an already approved drug for an indication not on its original regulatory label. It is common and often backed by strong trials (e.g., beta-blockers for migraine prevention), though evidence quality varies and deserves an informed conversation.",
      },
      steps: [
        {
          title: { fa: "چرا برچسب‌ها همیشه به‌روز نمی‌شوند؟", en: "Why labels lag behind science" },
          detail: {
            fa: "پس از تمام شدن حق ثبت یک داروی ارزان و قدیمی، معمولاً هیچ شرکتی میلیون‌ها دلار برای ثبت رسمی کاربرد جدید آن هزینه نمی‌کند.",
            en: "Once a cheap generic drug is off-patent, manufacturers rarely pay millions for formal label expansion even when trials support new uses.",
          },
        },
        {
          title: { fa: "معیار قضاوت", en: "How to evaluate off-label use" },
          detail: {
            fa: "باید دید آیا در راهنماهای بالینی معتبر (مثل Cochrane یا انجمن‌های تخصصی) توصیه شده یا صرفاً بر پایهٔ حدس است.",
            en: "Distinguish guideline-endorsed off-label practices from speculative uses lacking randomized evidence.",
          },
        },
      ],
      vocab: ["Off-Label Use", "Evidence-Based Medicine (EBM)", "Clinical Trial Phases (I–IV)", "Informed Consent"],
    },
    {
      id: "med-ph-10",
      difficulty: "mid",
      tags: ["Therapeutic Window", "Toxicity"],
      question: {
        fa: "منظور از «پنجرهٔ درمانی باریک» چیست و چرا برای برخی داروها باید مرتب آزمایش سطح خونی دارو داد؟",
        en: "What is a narrow therapeutic window, and why do a few medications require periodic blood-level monitoring?",
      },
      quickAnswer: {
        fa: "پنجرهٔ درمانی فاصلهٔ بین کمترین غلظت مؤثر دارو و کمترین غلظت سمی آن است. در داروهای با پنجرهٔ باریک (مثل لیتیوم، وارفارین یا دیگوکسین) فاصلهٔ بین بی‌اثری و مسمومیت بسیار کم است، بنابراین پایش خونی یا INR از آسیب جلوگیری می‌کند.",
        en: "The therapeutic window is the gap between minimum effective concentration and toxic concentration. For narrow-window drugs (lithium, warfarin, digoxin), that margin is slim, so blood-level or INR monitoring keeps dosing safe.",
      },
      steps: [
        {
          title: { fa: "تأثیر کم‌آبی یا تغییر کلیه", en: "Small body shifts matter" },
          detail: {
            fa: "در این داروها، حتی یک کم‌آبی ساده یا اضافه کردن مسکّن ضدالتهاب می‌تواند غلظت خون را از سقف ایمن عبور دهد.",
            en: "Even mild dehydration or an added NSAID painkiller can push levels past the toxicity ceiling.",
          },
        },
        {
          title: { fa: "تفاوت با داروهای پنجرهٔ پهن", en: "Contrast with wide-window drugs" },
          detail: {
            fa: "بسیاری از داروهای روزمره پنجرهٔ پهن‌تری دارند و برای اکثر افراد با دوز استاندارد بدون پایش خونی ایمن هستند.",
            en: "Wide-window drugs tolerate larger concentration swings without crossing into toxicity.",
          },
        },
      ],
      visual: "drug-half-life",
      vocab: ["Therapeutic Window", "Drug Interaction", "eGFR", "Pharmacokinetics"],
    },

    /* ── Senior (5) ── */
    {
      id: "med-ph-11",
      difficulty: "senior",
      tags: ["Pharmacogenomics", "Precision Medicine"],
      question: {
        fa: "چرا یک دوز ثابت از یک دارو در دو نفر با وزن یکسان ممکن است برای یکی کاملاً بی‌اثر و برای دیگری سمی باشد؟ (نقش فارماکوژنومیکس)",
        en: "How can the exact same drug dose be ineffective in one person and toxic in another of identical weight?",
      },
      quickAnswer: {
        fa: "تفاوت‌های ژنتیکی در آنزیم‌های CYP450 افراد را به متابولایزرهای «کند»، «عادی» و «فوق‌سریع» تقسیم می‌کند؛ برای مثال، در متابولایزر کندِ CYP2C19 پیش‌داروی کلوپیدوگرل به شکل فعال تبدیل نمی‌شود و اثر ضدانعقادی آن افت می‌کند.",
        en: "Inherited variations in CYP450 enzymes divide people into poor, normal, and ultra-rapid metabolizers. For instance, CYP2C19 poor metabolizers cannot convert the prodrug clopidogrel into its active antiplatelet form.",
      },
      steps: [
        {
          title: { fa: "داروی فعال در برابر پیش‌دارو (Prodrug)", en: "Active drug vs prodrug" },
          detail: {
            fa: "در داروی فعال، متابولیسم کند باعث تجمع و مسمومیت می‌شود؛ اما در پیش‌دارو (مثل کدئین یا کلوپیدوگرل)، متابولیسم کند دارو را بی‌اثر و متابولیسم فوق‌سریع آن را خطرناک می‌کند.",
            en: "Slow metabolism causes buildup of active drugs, whereas for prodrugs (codeine, clopidogrel) slow metabolism causes failure and ultra-rapid metabolism risks overdose.",
          },
        },
        {
          title: { fa: "کاربرد واقعی امروز", en: "Real clinical adoption" },
          detail: {
            fa: "پزشکی دقیق از تست‌های فارماکوژنومیکس در انکولوژی، قلب و روانپزشکی برای انتخاب داروهای حساس‌تر بهره می‌برد.",
            en: "Precision medicine already uses pharmacogenomic panels in oncology, cardiology, and psychiatry for selected high-impact drugs.",
          },
        },
      ],
      vocab: ["Pharmacogenomics", "CYP450 Enzymes", "Gene", "Mutation"],
    },
    {
      id: "med-ph-12",
      difficulty: "senior",
      tags: ["Chronopharmacology", "Circadian"],
      question: {
        fa: "«کرونوفارماکولوژی» چیست و چرا زمان شبانه‌روزی مصرف بعضی داروها روی اثربخشی یا عوارض آن‌ها اثر می‌گذارد؟",
        en: "What is chronopharmacology, and why does the time of day you take certain medications change their effect?",
      },
      quickAnswer: {
        fa: "بسیاری از آنزیم‌های کبدی، فشار خون و ترشح هورمون‌ها ریتم ۲۴ ساعتهٔ شبانه‌روزی دارند؛ به همین دلیل مثلاً استاتین‌های کوتاه‌اثر (مثل سیمواستاتین) شب‌ها مؤثرترند چون اوج ساخت کلسترول در کبد نیمه‌شب رخ می‌دهد، و کورتون‌ها صبح‌ها داده می‌شوند تا ریتم طبیعی کورتیزول را برهم نزنند.",
        en: "Liver enzymes, blood pressure, and hormone release follow 24-hour circadian rhythms. Short-acting statins work better at night when hepatic cholesterol synthesis peaks, whereas corticosteroids are dosed in the morning to mirror natural cortisol.",
      },
      steps: [
        {
          title: { fa: "هم‌گام‌سازی با ساعت زیستی", en: "Aligning with biological clocks" },
          detail: {
            fa: "نوسان شبانهٔ فشار خون (Nocturnal Dipping)، ترشح اسید معده و بیان آنزیم‌های کبدی همگی تحت کنترل ریتم شبانه‌روزی هستند.",
            en: "Nocturnal blood-pressure dipping, gastric acid secretion, and hepatic enzyme expression all cycle across 24 hours.",
          },
        },
        {
          title: { fa: "واقع‌بینی در پایبندی به دارو", en: "Adherence still comes first" },
          detail: {
            fa: "برای داروهای طولانی‌اثر مدرن، پایبندی منظم به یک ساعت ثابت روزانه معمولاً مهم‌تر از اختلاف جزئی صبح و شب است.",
            en: "For modern long-half-life drugs, consistent daily adherence usually outweighs minor morning-vs-evening differences.",
          },
        },
      ],
      vocab: ["Chronopharmacology", "Circadian Rhythm", "Cortisol", "Nocturnal Dipping"],
    },
    {
      id: "med-ph-13",
      difficulty: "senior",
      tags: ["Monoclonal Antibody", "Biologics"],
      question: {
        fa: "تفاوت داروهای شیمیایی مولکول‌کوچک (مثل آسپیرین) با «آنتی‌بادی‌های مونوکلونال» (بیولوژیک‌ها) چیست؟",
        en: "How do small-molecule drugs (like aspirin) differ from biologic monoclonal antibodies?",
      },
      quickAnswer: {
        fa: "داروهای شیمیایی مولکول‌های کوچکی هستند که در آزمایشگاه سنتز می‌شوند، معمولاً خوراکی‌اند و به اهداف متعدد می‌رسند؛ اما آنتی‌بادی‌های مونوکلونال پروتئین‌های عظیم تولیدشده در سلول‌های زنده هستند که با دقت لیزری فقط به یک پروتئین یا سایتوکاین خاص می‌چسبند و باید تزریق شوند.",
        en: "Small-molecule drugs are chemically synthesized, usually oral, and reach inside cells; monoclonal antibodies are massive engineered proteins grown in living cells that lock onto one exact target protein with laser specificity and must be injected.",
      },
      steps: [
        {
          title: { fa: "پسوند -mab را بشناسید", en: "Spot the -mab suffix" },
          detail: {
            fa: "نام بسیاری از این داروها به `-mab` ختم می‌شود و انقلابی در درمان آرتریت روماتوئید، آسم شدید، میگرن و برخی سرطان‌ها ایجاد کرده‌اند.",
            en: "Most end in '-mab' and have transformed autoimmune diseases, severe asthma, migraine, and targeted oncology.",
          },
        },
        {
          title: { fa: "محدودیت سد خونی-مغزی و هزینه", en: "Blood-brain barrier and cost trade-offs" },
          detail: {
            fa: "به‌خاطر اندازهٔ بزرگ، به‌سختی از سد خونی-مغزی عبور می‌کنند، به زنجیرهٔ سرد نیاز دارند و تولید پیچیده‌تری دارند.",
            en: "Their large size limits crossing the blood-brain barrier, requires cold-chain handling, and increases manufacturing complexity.",
          },
        },
      ],
      vocab: ["Monoclonal Antibody", "Antibody (Immunoglobulin)", "Cytokine", "Blood-Brain Barrier"],
    },
    {
      id: "med-ph-14",
      difficulty: "senior",
      tags: ["Blood-Brain Barrier", "CNS Drugs"],
      question: {
        fa: "چرا طراحی دارو برای بیماری‌های مغزی (مثل آلزایمر یا تومور مغزی) بسیار دشوارتر از داروهای قلبی یا کبدی است؟",
        en: "Why is designing medications for brain disorders far harder than developing drugs for the heart or liver?",
      },
      quickAnswer: {
        fa: "به دلیل وجود «سد خونی-مغزی» (BBB): اتصالات فوق‌العاده فشردهٔ سلول‌های اندوتلیوم مویرگ‌های مغز بیش از ۹۸٪ مولکول‌های دارویی کوچک و تقریباً ۱۰۰٪ داروهای بزرگ پروتئینی را پشت در نگه می‌دارند تا مغز از سموم حفظ شود.",
        en: "Because of the Blood-Brain Barrier: tightly sealed endothelial junctions in cerebral capillaries block >98% of small-molecule candidates and nearly all large protein drugs to shield neurons from toxins.",
      },
      steps: [
        {
          title: { fa: "فیلتر دوگانه: اندازه و چربی‌دوستی", en: "Tight size and lipophilicity filters" },
          detail: {
            fa: "علاوه بر دیوار فیزیکی، پمپ‌های فعال (مثل P-glycoprotein) داروهایی را که به داخل نفوذ کرده‌اند دوباره به خون پس می‌زنند.",
            en: "Beyond tight junctions, active efflux pumps expel many compounds back into the bloodstream.",
          },
        },
        {
          title: { fa: "تکنیک‌های هوشمندانهٔ عبور", en: "Engineering ways across" },
          detail: {
            fa: "در پارکینسون، خود دوپامین از سد عبور نمی‌کند؛ پس پیش‌ساز آن (لوودوپا) داده می‌شود که از دروازهٔ اسیدهای آمینه وارد مغز شود و آنجا به دوپامین تبدیل گردد.",
            en: "In Parkinson's, dopamine cannot cross the BBB, so clinicians give L-DOPA, which rides an amino-acid transporter inside before converting into dopamine.",
          },
        },
      ],
      vocab: ["Blood-Brain Barrier", "Endothelium", "Dopamine", "Neuron"],
    },
    {
      id: "med-ph-15",
      difficulty: "senior",
      tags: ["Phage Therapy", "AMR"],
      question: {
        fa: "«فاژتراپی» (Bacteriophage Therapy) چیست و چرا دوباره به‌عنوان سلاحی علیه اَبَرباکتری‌های مقاوم مطرح شده است؟",
        en: "What is bacteriophage therapy, and why is it re-emerging as a weapon against multidrug-resistant superbugs?",
      },
      quickAnswer: {
        fa: "باکتریوفاژها ویروس‌های طبیعی و فوق‌العاده اختصاصی هستند که فقط یک گونهٔ خاص از باکتری را شکار و متلاشی می‌کنند و هیچ آسیبی به سلول‌های انسان یا میکروبیوم مفید روده نمی‌زنند.",
        en: "Bacteriophages are naturally occurring viruses that infect and lyse only one specific bacterial strain, leaving human cells and beneficial gut microbiota completely untouched.",
      },
      steps: [
        {
          title: { fa: "مزیت تکثیر در محل عفونت", en: "Self-amplifying at the infection site" },
          detail: {
            fa: "فاژها تا زمانی که باکتری هدف وجود دارد در محل عفونت تکثیر می‌شوند و پس از نابودی باکتری به‌طور طبیعی حذف می‌گردند.",
            en: "Phages multiply right where target bacteria live and naturally fade once the bacterial host is cleared.",
          },
        },
        {
          title: { fa: "چرا هنوز درمان خط اول نیست؟", en: "Why it isn't routine first-line care yet" },
          detail: {
            fa: "اختصاصیت افراطی آن‌ها یعنی باید برای هر بیمار «کوکتل فاژ» اختصاصی منطبق با کشت باکتری پیدا کرد، و کارآزمایی‌های استاندارد فاز III آن هنوز در حال تکمیل است.",
            en: "Extreme specificity requires matching phages to each patient's isolate, and large-scale standardized Phase III trials are still maturing.",
          },
        },
      ],
      vocab: ["Bacteriophage Therapy", "Antibiotic Resistance", "Gut Microbiome", "Clinical Trial Phases (I–IV)"],
    },
  ],
};
