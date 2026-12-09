import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Medicine Questions Track 1/8: Reading Lab Reports & Biomarkers (15 Qs: 5/5/5).
 * Consumed by: src/data/medicine/questions/index.ts & /domains/medicine/questions/lab-reports-biomarkers.
 */
export const labReportsBiomarkersTrack: InterviewField = {
  slug: "lab-reports-biomarkers",
  title: {
    fa: "خواندن برگهٔ آزمایش و بیومارکرهای خون",
    en: "Reading Lab Reports & Blood Biomarkers",
  },
  description: {
    fa: "۱۵ پرسش واقعی دربارهٔ CBC، HbA1c، فریتین، ApoB، تیروئید (TSH)، کلیه (eGFR) و منطق بازهٔ مرجع در برگهٔ آزمایش.",
    en: "15 practical questions on CBC, HbA1c, ferritin, ApoB, TSH, eGFR, liver enzymes, and how lab reference ranges work.",
  },
  icon: "flask-conical",
  accent: "cyan",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "med-lab-01",
      difficulty: "junior",
      tags: ["Reference Range", "Biomarker"],
      question: {
        fa: "اگر یکی از عددهای آزمایش خون کمی خارج از «بازهٔ مرجع» باشد، آیا حتماً به معنی بیماری است؟",
        en: "If one number on a blood test falls slightly outside the reference range, does it automatically mean you are sick?",
      },
      quickAnswer: {
        fa: "نه لزوماً! بازهٔ مرجع معمولاً ۹۵٪ میانی افراد سالم را پوشش می‌دهد؛ یعنی در هر آزمایش، ۵٪ افراد کاملاً سالم به‌طور طبیعی اندکی بیرون از بازه می‌افتند و روی یک برگه با ۲۰ شاخص، احتمال داشتن یک علامت ستاره به‌طور تصادفی خیلی بالاست.",
        en: "Not necessarily. Reference ranges typically capture the central 95% of a healthy population—meaning 5% of healthy people fall outside on any single test, and on a 20-marker panel a borderline flag happens often by pure chance.",
      },
      steps: [
        {
          title: { fa: "قانون ۹۵٪ را بشناسید", en: "Understand the 95% statistical interval" },
          detail: {
            fa: "آزمایشگاه‌ها بازهٔ مرجع را بر اساس توزیع آماری جمعیت سالم تعیین می‌کنند، نه مرز مطلق سلامت و بیماری.",
            en: "Labs construct reference intervals from statistical distributions of healthy volunteers, not hard disease cutoffs.",
          },
        },
        {
          title: { fa: "به روند و علائم نگاه کنید", en: "Evaluate trends and clinical context" },
          detail: {
            fa: "پزشک عدد را در کنار علائم، کم‌آبی، ورزش روز قبل، داروها و مقایسه با آزمایش‌های سال قبل تفسیر می‌کند.",
            en: "Clinicians interpret a flag alongside symptoms, hydration, recent exercise, medications, and prior baseline labs.",
          },
        },
      ],
      visual: "diagnostic-matrix",
      vocab: ["Reference Range", "Biomarker", "False Positive / False Negative"],
    },
    {
      id: "med-lab-02",
      difficulty: "junior",
      tags: ["CBC", "Hemoglobin"],
      question: {
        fa: "آزمایش CBC دقیقاً چه سه خانوادهٔ سلولی خون را می‌شمارد و هرکدام چه نقشی دارند؟",
        en: "Which three blood cell families does a CBC measure, and what does each family do?",
      },
      quickAnswer: {
        fa: "CBC سه خط سلولی ساخته شده در مغز استخوان را می‌سنجد: گلبول‌های قرمز و هموگلوبین (اکسیژن‌رسانی)، گلبول‌های سفید WBC (دفاع ایمنی)، و پلاکت‌ها (انعقاد و بندآوردن خونریزی).",
        en: "A Complete Blood Count evaluates three bone-marrow lineages: red blood cells and hemoglobin (oxygen transport), white blood cells (immune defense), and platelets (clotting).",
      },
      steps: [
        {
          title: { fa: "گلبول قرمز و هموگلوبین", en: "Red cells & hemoglobin" },
          detail: {
            fa: "هموگلوبین پروتئین حامل اکسیژن است و هماتوکریت درصد حجمی گلبول‌های قرمز در خون را نشان می‌دهد.",
            en: "Hemoglobin carries oxygen, while hematocrit reports the percentage of total blood volume occupied by red cells.",
          },
        },
        {
          title: { fa: "WBC و پلاکت‌ها", en: "WBCs & platelets" },
          detail: {
            fa: "بالا یا پایین رفتن WBC سرنخ عفونت یا التهاب می‌دهد و پلاکت‌ها مسئول تشکیل لختهٔ اولیه در محل زخم هستند.",
            en: "WBC shifts hint at infection or inflammation, whereas platelets seal microscopic vessel injuries.",
          },
        },
      ],
      visual: "oxygen-hemoglobin",
      vocab: ["CBC (Complete Blood Count)", "Hemoglobin", "Hematocrit", "WBC (White Blood Cells)", "Platelets", "Bone Marrow"],
    },
    {
      id: "med-lab-03",
      difficulty: "junior",
      tags: ["HbA1c", "Glucose"],
      question: {
        fa: "تفاوت قند ناشتا (FBS) با HbA1c چیست و چرا پزشکان هر دو را با هم می‌بینند؟",
        en: "What is the difference between Fasting Blood Glucose and HbA1c, and why are both checked together?",
      },
      quickAnswer: {
        fa: "قند ناشتا یک «عکس لحظه‌ای» از قند خون همان صبح است که با یک شب بی‌خوابی یا شام سنگین عوض می‌شود؛ اما HbA1c «میانگین ۲ تا ۳ ماه گذشته» را از روی درصد هموگلوبین قندی‌شده ثبت می‌کند.",
        en: "Fasting glucose is a single-morning snapshot affected by sleep or last night's meal, whereas HbA1c reflects your average glucose over the past 2–3 months via sugar bound to hemoglobin.",
      },
      steps: [
        {
          title: { fa: "عمر ۱۲۰ روزهٔ گلبول قرمز", en: "The 120-day red cell clock" },
          detail: {
            fa: "گلوکز خون به‌آرامی به هموگلوبین می‌چسبد و چون گلبول قرمز حدود ۳ ماه عمر دارد، HbA1c خاطرهٔ قندی چند ماه اخیر است.",
            en: "Glucose steadily attaches to hemoglobin over red cells' ~3-month lifespan, creating a rolling metabolic log.",
          },
        },
        {
          title: { fa: "چرا به هر دو نیاز است؟", en: "Why both add value" },
          detail: {
            fa: "ممکن است قند ناشتا عادی باشد اما اوج قند بعد از غذاها HbA1c را بالا ببرد؛ یا در کم‌خونی، HbA1c دقیق نباشد.",
            en: "Post-meal spikes can elevate HbA1c despite normal fasting glucose, while anemia can skew HbA1c.",
          },
        },
      ],
      visual: "glucose-insulin-curve",
      vocab: ["HbA1c", "Fasting Blood Glucose", "Hemoglobin", "Insulin Resistance"],
    },
    {
      id: "med-lab-04",
      difficulty: "junior",
      tags: ["Iron", "Ferritin"],
      question: {
        fa: "چرا ممکن است هموگلوبین کسی در آزمایش «نرمال» باشد ولی با کمبود شدید ذخیرهٔ آهن (فریتین پایین) خسته باشد؟",
        en: "How can someone have a normal hemoglobin level yet suffer from depleted iron stores (low ferritin)?",
      },
      quickAnswer: {
        fa: "فریتین انبار ذخیرهٔ آهن بدن است و هموگلوبین پول جاری در گردش؛ بدن تا آخرین لحظه از انبار فریتین برداشت می‌کند تا هموگلوبین نیفتد، پس فریتین خیلی زودتر از بروز کم‌خونیِ آشکار کم می‌شود.",
        en: "Ferritin represents your iron warehouse while hemoglobin is cash in circulation. The body drains ferritin stores first to protect hemoglobin, so ferritin drops long before overt anemia appears.",
      },
      steps: [
        {
          title: { fa: "تخلیهٔ مرحله‌به‌مرحله", en: "Staged depletion" },
          detail: {
            fa: "ابتدا فریتین افت می‌کند (کمبود آهن بدون کم‌خونی)، سپس حجم گلبول قرمز (MCV) کوچک می‌شود و در آخر هموگلوبین می‌افتد.",
            en: "First ferritin falls, then red blood cell size (MCV) shrinks, and finally hemoglobin drops.",
          },
        },
        {
          title: { fa: "نکتهٔ مهم در التهاب", en: "Inflammation caveat" },
          detail: {
            fa: "چون فریتین در عفونت و التهاب به‌طور کاذب بالا می‌رود، پزشکان اغلب آن را کنار CRP بررسی می‌کنند.",
            en: "Because ferritin rises falsely during acute inflammation, clinicians often read it alongside CRP.",
          },
        },
      ],
      vocab: ["Ferritin", "Hemoglobin", "MCV (Mean Corpuscular Volume)", "CRP / hs-CRP"],
    },
    {
      id: "med-lab-05",
      difficulty: "junior",
      tags: ["Lipid Panel", "Cholesterol"],
      question: {
        fa: "در پنل چربی خون، تفاوت سادهٔ LDL، HDL و تری‌گلیسرید چیست؟",
        en: "In a standard lipid panel, what is the practical difference between LDL-C, HDL-C, and triglycerides?",
      },
      quickAnswer: {
        fa: "LDL ذرات رسانندهٔ کلسترول به بافت‌هاست که در مقادیر بالا می‌تواند زیر دیوارهٔ رگ پلاک بسازد؛ HDL در مسیر برگشت کلسترول نقش دارد؛ و تری‌گلیسرید چربی ذخیره‌ای انرژی در خون است که بیشتر به قند اضافی و مقاومت به انسولین حساس است.",
        en: "LDL delivers cholesterol and drives arterial plaque when elevated; HDL participates in reverse cholesterol transport; and triglycerides carry stored energy fats that rise strongly with excess sugar and insulin resistance.",
      },
      steps: [
        {
          title: { fa: "ننگ «کلسترول بد» را دقیق‌تر بفهمید", en: "Look beyond 'good vs bad'" },
          detail: {
            fa: "خود کلسترول برای ساخت هورمون و غشای سلول ضروری است؛ مشکل تجمع بیش‌ازحد ذرات حامل (LDL/ApoB) در دیوارهٔ شریان است.",
            en: "Cholesterol itself is vital for hormones and membranes; cardiovascular risk comes from excess atherogenic carrier particles entering vessel walls.",
          },
        },
        {
          title: { fa: "تری‌گلیسرید و سبک زندگی", en: "Triglycerides track metabolic load" },
          detail: {
            fa: "تری‌گلیسرید بالا اغلب همراه با HDL پایین دیده می‌شود و نشانهٔ زودهنگام فشار متابولیک روی کبد و انسولین است.",
            en: "High triglycerides paired with low HDL often serve as an early clue to insulin resistance.",
          },
        },
      ],
      vocab: ["Lipid Panel", "LDL-C", "HDL-C", "Triglycerides", "Atherosclerosis"],
    },

    /* ── Mid (5) ── */
    {
      id: "med-lab-06",
      difficulty: "mid",
      tags: ["MCV", "Anemia"],
      question: {
        fa: "شاخص MCV در برگهٔ CBC چگونه به پزشک کمک می‌کند علت کم‌خونی را تفکیک کند؟",
        en: "How does MCV on a CBC help narrow down the underlying cause of anemia?",
      },
      quickAnswer: {
        fa: "MCV میانگین حجم هر گلبول قرمز است: گلبول‌های کوچک (MCV پایین / میکروسیتیک) اغلب نشانهٔ کمبود آهن یا تالاسمی هستند، اما گلبول‌های بزرگ (MCV بالا / ماکروسیتیک) بیشتر به کمبود ویتامین B12 یا فولات اشاره می‌کنند.",
        en: "MCV measures average red blood cell volume: small cells (low MCV / microcytic) commonly point to iron deficiency or thalassemia, whereas oversized cells (high MCV / macrocytic) suggest B12 or folate deficiency.",
      },
      steps: [
        {
          title: { fa: "سه‌گانهٔ اندازهٔ سلول", en: "Three morphological buckets" },
          detail: {
            fa: "کم‌خونی به سه دستهٔ میکروسیتیک (کوچک)، نورموسیتیک (عادی) و ماکروسیتیک (بزرگ) تقسیم می‌شود تا آزمایش‌های بعدی هدفمند انتخاب شوند.",
            en: "Classifying anemia into microcytic, normocytic, or macrocytic guides targeted follow-up testing instead of guesswork.",
          },
        },
        {
          title: { fa: "چرا این تفکیک حیاتی است؟", en: "Why blind supplementation backfires" },
          detail: {
            fa: "مصرف خودسرانهٔ قرص آهن برای کسی که کم‌خونی ناشی از کمبود B12 یا تالاسمی دارد نه‌تنها مشکل را حل نمی‌کند، بلکه می‌تواند باعث مسمومیت آهن شود.",
            en: "Taking iron supplements for B12 deficiency or thalassemia trait fails to help and risks iron overload.",
          },
        },
      ],
      vocab: ["MCV (Mean Corpuscular Volume)", "CBC (Complete Blood Count)", "Ferritin", "Hemoglobin"],
    },
    {
      id: "med-lab-07",
      difficulty: "mid",
      tags: ["TSH", "Thyroid"],
      question: {
        fa: "چرا در کم‌کاری تیروئید عدد TSH «بالا» می‌رود و در پرکاری تیروئید «پایین» می‌آید؟",
        en: "Why does TSH rise in hypothyroidism and drop in hyperthyroidism—the exact opposite of thyroid activity?",
      },
      quickAnswer: {
        fa: "چون TSH هورمون خود تیروئید نیست، بلکه «پدال گاز» غدهٔ هیپوفیز در مغز است! وقتی هورمون‌های تیروئید (T3/T4) کم می‌شوند، مغز برای وادار کردن تیروئید به کار بیشتر، TSH زیادی ترشح می‌کند.",
        en: "Because TSH is not made by the thyroid—it is the pituitary gland's gas pedal. When thyroid hormones (T3/T4) run low, the brain pumps out more TSH to push the thyroid harder.",
      },
      steps: [
        {
          title: { fa: "حلقهٔ بازخورد منفی", en: "Negative feedback loop" },
          detail: {
            fa: "این رابطهٔ معکوس نمونهٔ کلاسیک هموستاز است: ترموستات مغز (هیپوفیز) هر زمان T4 کم شود فرمان TSH را افزایش می‌دهد.",
            en: "This inverse loop is textbook homeostasis—the brain's thermostat ramps TSH up whenever circulating T4 dips.",
          },
        },
        {
          title: { fa: "بررسی هم‌زمان Free T4", en: "Pairing TSH with Free T4" },
          detail: {
            fa: "اگر TSH بالا باشد ولی Free T4 هنوز نرمال باشد، به آن کم‌کاری تیروئید تحت‌بالینی می‌گویند که تصمیم‌گیری دربارهٔ درمان آن به شرایط فرد بستگی دارد.",
            en: "Elevated TSH with normal Free T4 indicates subclinical hypothyroidism, which clinicians weigh carefully against symptoms and age.",
          },
        },
      ],
      vocab: ["TSH", "Thyroid Hormones (T3/T4)", "Homeostasis"],
    },
    {
      id: "med-lab-08",
      difficulty: "mid",
      tags: ["Liver Enzymes", "ALT/AST"],
      question: {
        fa: "وقتی ALT و AST در آزمایش بالا می‌روند، آیا همیشه مشکل از کبد است؟",
        en: "When ALT and AST are elevated on a lab panel, does it always mean liver disease?",
      },
      quickAnswer: {
        fa: "نه همیشه: ALT بیشتر اختصاصیِ سلول‌های کبد است، اما AST علاوه بر کبد در عضلات اسکلتی و قلب هم فراوان است؛ به همین دلیل یک تمرین بدنسازی سنگین ۲۴ تا ۴۸ ساعت قبل از آزمایش می‌تواند AST (و گاهی ALT) را موقتاً بالا ببرد.",
        en: "Not always. ALT is relatively liver-specific, whereas AST is also abundant in skeletal muscle and heart—so an intense workout 24–48 hours before a blood draw can temporarily spike AST (and mildly ALT).",
      },
      steps: [
        {
          title: { fa: "مقایسهٔ منشأ دو آنزیم", en: "Compare tissue origins" },
          detail: {
            fa: "اگر هر دو بالا باشند و کبد چرب یا مصرف دارو مطرح باشد، تمرکز روی کبد است؛ اما جهش شدید AST بعد از ورزش سنگین نیازمند تکرار آزمایش پس از استراحت است.",
            en: "Persistent elevation points toward fatty liver, viral hepatitis, or medications; post-workout spikes clear after rest.",
          },
        },
        {
          title: { fa: "آزمایش تکمیلی برای افتراق", en: "Differentiating muscle vs liver" },
          detail: {
            fa: "بررسی کراتین کیناز (CK) یا GGT به پزشک نشان می‌دهد منشأ آنزیم از عضله بوده یا از بافت کبد.",
            en: "Checking muscle markers (CK) or biliary markers (GGT) clarifies whether the source is muscular or hepatic.",
          },
        },
      ],
      vocab: ["ALT / AST (Liver Enzymes)", "Biomarker", "Reference Range"],
    },
    {
      id: "med-lab-09",
      difficulty: "mid",
      tags: ["eGFR", "Kidney"],
      question: {
        fa: "چرا پزشکان برای ارزیابی عملکرد کلیه به جای کراتینین خام، بیشتر به eGFR توجه می‌کنند؟",
        en: "Why do clinicians rely on eGFR rather than raw serum creatinine alone to judge kidney function?",
      },
      quickAnswer: {
        fa: "چون کراتینین محصول طبیعی سوخت‌وساز عضله است؛ یک ورزشکار عضلانیِ جوان می‌تواند کراتینین بالاتر از یک فرد سالمند کم‌عضله داشته باشد در حالی که کلیه‌های بسیار سالم‌تری دارد. فرمول eGFR سن و جنس را برای تخمین تصفیهٔ واقعی نفرون‌ها لحاظ می‌کند.",
        en: "Creatinine comes from normal muscle turnover—a muscular athlete naturally produces more creatinine than a frail older adult despite healthier kidneys. eGFR adjusts for age and sex to estimate true nephron filtration.",
      },
      steps: [
        {
          title: { fa: "اثر تودهٔ عضلانی و مکمل کراتین", en: "Muscle mass and supplement confounders" },
          detail: {
            fa: "مصرف مکمل کراتین یا عضلهٔ بالا می‌تواند eGFR محاسبه‌شده از کراتینین را به‌طور کاذب پایین‌تر نشان دهد.",
            en: "High muscle mass or creatine supplements can artificially depress creatinine-based eGFR.",
          },
        },
        {
          title: { fa: "جایگزین دقیق‌تر در موارد مشکوک", en: "Confirming with Cystatin C" },
          detail: {
            fa: "در این شرایط، پزشکان از بیومارکر Cystatin C که مستقل از تودهٔ عضلانی است و نیز آزمایش آلبومین ادرار استفاده می‌کنند.",
            en: "In ambiguous cases, Cystatin C (muscle-independent) plus urine albumin-to-creatinine ratio confirm true kidney health.",
          },
        },
      ],
      vocab: ["eGFR", "Nephron", "Biomarker"],
    },
    {
      id: "med-lab-10",
      difficulty: "mid",
      tags: ["hs-CRP", "Inflammation"],
      question: {
        fa: "تفاوت آزمایش CRP معمولی با hs-CRP (حساسیت بالا) چیست و چرا هنگام سرماخوردگی نباید hs-CRP را برای ریسک قلبی تفسیر کرد؟",
        en: "How does hs-CRP differ from standard CRP, and why shouldn't you interpret hs-CRP for heart risk during a cold?",
      },
      quickAnswer: {
        fa: "هر دو یک پروتئین کبدیِ التهابی را می‌سنجند، اما hs-CRP مقادیر خیلی ریز (زیر ۳ میلی‌گرم بر لیتر) را برای سنجش التهاب مزمن رگ‌ها اندازه می‌گیرد. یک سرماخوردگی ساده یا عفونت دندانی آن را ناگهان بالای ۱۰ می‌برد و ریسک قلبی را پنهان می‌کند.",
        en: "Both measure the same liver-made inflammatory protein, but hs-CRP detects tiny elevations (<3 mg/L) tied to chronic vascular inflammation. A simple cold or tooth infection spikes it above 10, masking baseline cardiac risk.",
      },
      steps: [
        {
          title: { fa: "التهاب حاد در برابر التهاب خاموش", en: "Acute spike vs chronic hum" },
          detail: {
            fa: "مقادیر بالای ۱۰ معمولاً نشان‌دهندهٔ عفونت حاد، جراحت یا بیماری التهابی فعال هستند و باید ۲ هفته بعد از بهبودی تکرار شوند.",
            en: "Readings above 10 mg/L point to acute infection or injury and should be repeated two weeks after full recovery.",
          },
        },
        {
          title: { fa: "جایگاه در ارزیابی قلبی", en: "Role in cardiovascular stratification" },
          detail: {
            fa: "hs-CRP پایدارِ بین ۱ تا ۳ یا بالاتر از ۳ در فرد سالم بدون عفونت، کنار LDL/ApoB به برآورد التهاب عروقی کمک می‌کند.",
            en: "Persistently elevated hs-CRP in an infection-free person adds inflammatory context alongside LDL-C or ApoB.",
          },
        },
      ],
      vocab: ["CRP / hs-CRP", "Inflammation", "Atherosclerosis", "Biomarker"],
    },

    /* ── Senior (5) ── */
    {
      id: "med-lab-11",
      difficulty: "senior",
      tags: ["ApoB", "Discordance"],
      question: {
        fa: "چرا در بسیاری از دستورالعمل‌های جدید قلب، شاخص ApoB گاهی دقیق‌تر از LDL-C ریسک آترواسکلروز را پیش‌بینی می‌کند؟",
        en: "Why does ApoB often predict atherosclerotic risk more accurately than standard LDL-C?",
      },
      quickAnswer: {
        fa: "روی هر ذرهٔ پلاک‌ساز خون (LDL، VLDL، IDL و Lp(a)) دقیقاً یک مولکول پروتئین ApoB قرار دارد؛ بنابراین ApoB تعداد واقعی ذرات مهاجم به دیوارهٔ رگ را می‌شمارد، در حالی که LDL-C فقط وزن کلسترول داخل آن‌ها را تخمین می‌زند.",
        en: "Every atherogenic lipoprotein particle (LDL, VLDL, IDL, Lp(a)) carries exactly one ApoB protein. ApoB counts the actual number of particles colliding with the arterial wall, whereas LDL-C estimates only the cholesterol cargo weight.",
      },
      steps: [
        {
          title: { fa: "پدیدهٔ ناهم‌خوانی (Discordance)", en: "Lipid discordance in metabolic syndrome" },
          detail: {
            fa: "در افراد دارای مقاومت به انسولین یا تری‌گلیسرید بالا، ذرات LDL کوچک و پرشمار می‌شوند؛ یعنی LDL-C ممکن است عادی به نظر برسد ولی تعداد ذرات (ApoB) خطرناک و بالا باشد.",
            en: "In insulin resistance or high triglycerides, LDL particles become small and cholesterol-depleted—making LDL-C look normal while particle count (ApoB) is dangerously high.",
          },
        },
        {
          title: { fa: "مقیاس ترافیک جاده", en: "The highway traffic rule" },
          detail: {
            fa: "ترافیک و تصادف (ورود ذرات به زیر اندوتلیوم) تابع «تعداد ماشین‌ها» (ApoB) است، نه فقط تعداد مسافران داخل آن‌ها (LDL-C).",
            en: "Plaque entry into the endothelium tracks the number of cars on the road (ApoB), not just passenger count (LDL-C).",
          },
        },
      ],
      vocab: ["ApoB", "LDL-C", "Endothelium", "Atherosclerosis", "Insulin Resistance"],
    },
    {
      id: "med-lab-12",
      difficulty: "senior",
      tags: ["Screening", "PPV"],
      question: {
        fa: "چرا انجام آزمایش‌های «چکاپ جامع تومورمارکر» برای افراد سالم بدون علامت، در پزشکی مبتنی بر شواهد توصیه نمی‌شود؟",
        en: "Why does evidence-based medicine advise against broad tumor-marker panels in healthy, symptom-free people?",
      },
      quickAnswer: {
        fa: "اکثر تومورمارکرها (مثل CA-125 یا CEA) در بیماری‌های کاملاً خوش‌خیم و التهابی هم بالا می‌روند؛ وقتی شیوع سرطان در جمعیت سالم کم است، بخش بزرگی از نتایج مثبت، «مثبت کاذب» خواهند بود و فرد را وارد چرخهٔ اضطراب، سی‌تی‌اسکن و بیوپسی غیرضروری می‌کنند.",
        en: "Most tumor markers (such as CA-125 or CEA) also rise in benign inflammation. In low-prevalence healthy populations, positive results are overwhelmingly false positives—triggering anxiety, unnecessary radiation, and invasive biopsies.",
      },
      steps: [
        {
          title: { fa: "قضیهٔ ارزش اخباری مثبت (PPV)", en: "The Positive Predictive Value trap" },
          detail: {
            fa: "حتی آزمایشی با ویژگی ۹۵٪، اگر روی جمعیت کم‌شیوع انجام شود می‌تواند بیش از ۸۰٪ مثبت کاذب تولید کند.",
            en: "Even a 95%-specific test produces mostly false positives when applied to a rare condition in healthy people.",
          },
        },
        {
          title: { fa: "کاربرد درست تومورمارکر", en: "Where tumor markers truly shine" },
          detail: {
            fa: "تومورمارکرها برای پایش پاسخ به درمان یا تشخیص عود پس از تشخیص قطعی سرطان طراحی شده‌اند، نه غربالگری کور.",
            en: "Tumor markers are primarily validated for monitoring treatment response or detecting recurrence after a confirmed diagnosis.",
          },
        },
      ],
      visual: "diagnostic-matrix",
      vocab: ["Tumor Marker", "Positive Predictive Value (PPV)", "False Positive / False Negative", "Overdiagnosis", "Screening vs Diagnostic Test"],
    },
    {
      id: "med-lab-13",
      difficulty: "senior",
      tags: ["Vitamin D", "Supplementation"],
      question: {
        fa: "چرا برای سنجش وضعیت ویتامین D در خون، فرم `25-OH-D` اندازه‌گیری می‌شود و نه فرم فعال آن (`1,25-(OH)2-D`)؟",
        en: "Why do labs measure 25-OH-Vitamin D instead of the hormonally active 1,25-dihydroxyvitamin D?",
      },
      quickAnswer: {
        fa: "فرم `25-OH-D` نیمه‌عمر طولانی (۲ تا ۳ هفته) دارد و انعکاس دقیقی از ذخیرهٔ کل بدن است؛ اما فرم فعال نیمه‌عمر چند ساعته دارد و بدن حتی هنگام کمبود شدید ویتامین D با کمک هورمون پاراتیروئید آن را به‌طور مصنوعی نرمال یا بالا نگه می‌دارد.",
        en: "25-OH-D has a 2–3 week half-life and accurately mirrors total body stores, whereas active 1,25-(OH)2-D lasts only hours and stays normal or elevated even during severe deficiency via parathyroid compensation.",
      },
      steps: [
        {
          title: { fa: "گول‌زننده بودن فرم فعال", en: "Why active form misleads" },
          detail: {
            fa: "اندازه‌گیری فرم فعال در کمبود سادهٔ ویتامین D می‌تواند عدد نرمال بدهد و کمبود واقعی را کاملاً پنهان کند.",
            en: "Testing active vitamin D for routine deficiency can look normal while stores are severely depleted.",
          },
        },
        {
          title: { fa: "احتیاط در مصرف دوزهای مگا", en: "Avoid unmonitored megadoses" },
          detail: {
            fa: "ویتامین D محلول در چربی است و مصرف بی‌رویهٔ دوزهای خیلی بالا می‌تواند باعث افزایش کلسیم خون و آسیب کلیوی شود.",
            en: "Because vitamin D is fat-soluble, excessive unmonitored megadoses can trigger hypercalcemia and kidney injury.",
          },
        },
      ],
      vocab: ["Vitamin D (25-OH-D)", "Half-Life", "Homeostasis", "Biomarker"],
    },
    {
      id: "med-lab-14",
      difficulty: "senior",
      tags: ["Pre-analytical", "Lab Error"],
      question: {
        fa: "بیشترین خطاهای برگهٔ آزمایش در «مرحلهٔ پیش‌تحلیلی» رخ می‌دهد؛ این مرحله چیست و چه عواملی نتیجه را خراب می‌کنند؟",
        en: "Most lab errors occur in the 'pre-analytical phase'—what is that phase and what commonly distorts results?",
      },
      quickAnswer: {
        fa: "مرحلهٔ پیش‌تحلیلی شامل هر چیزی از آماده شدن بیمار تا رسیدن لولهٔ خون به دستگاه است: ناشتا نبودن، همولیز (پاره شدن گلبول قرمز هنگام خون‌گیری و افزایش کاذب پتاسیم)، مصرف مکمل بیوتین (اختلال در تست تیروئید)، و ساعت خون‌گیری.",
        en: "The pre-analytical phase covers everything before the analyzer runs: fasting status, hemolysis during blood draw (falsely spiking potassium), biotin supplements skewing thyroid assays, and time-of-day hormonal rhythms.",
      },
      steps: [
        {
          title: { fa: "تداخل پنهان بیوتین (ویتامین B7)", en: "The hidden biotin interference" },
          detail: {
            fa: "مکمل‌های مو و ناخن حاوی دوز بالای بیوتین می‌توانند آزمایش‌های ایمونواسی مثل TSH و تروپونین را به‌شدت منحرف کنند.",
            en: "High-dose hair/nail biotin supplements interfere with streptavidin-biotin lab assays like TSH and troponin.",
          },
        },
        {
          title: { fa: "همولیز و پتاسیم کاذب", en: "Hemolysis and pseudohyperkalemia" },
          detail: {
            fa: "بستن طولانی گارو یا مشت کردن شدید دست هنگام خون‌گیری می‌تواند گلبول قرمز را بشکند و پتاسیم را به‌طور کاذب بالا نشان دهد.",
            en: "Prolonged tourniquet use or fist clenching can rupture red cells and produce dangerously fake high potassium.",
          },
        },
      ],
      vocab: ["Electrolytes", "TSH", "Circadian Rhythm", "Biomarker"],
    },
    {
      id: "med-lab-15",
      difficulty: "senior",
      tags: ["PCR", "Liquid Biopsy"],
      question: {
        fa: "آزمایش «بیوپسی مایع» (Liquid Biopsy) در خون چگونه عمل می‌کند و چرا هنوز جایگزین کامل بیوپسی بافتی نیست؟",
        en: "How does a blood-based liquid biopsy work, and why hasn't it completely replaced traditional tissue biopsy?",
      },
      quickAnswer: {
        fa: "بیوپسی مایع قطعات بسیار ریز DNA آزاد تومور (ctDNA) را که از سلول‌های سرطانی وارد جریان خون شده‌اند توالی‌یابی می‌کند؛ اما در تومورهای مراحل اولیه که DNA کمی به خون می‌ریزند، حساسیت آن پایین‌تر از نمونه‌برداری مستقیم بافت است.",
        en: "Liquid biopsy sequences microscopic fragments of circulating tumor DNA (ctDNA) shed into the bloodstream. However, early-stage tumors shed very little DNA, making sensitivity lower than direct tissue sampling.",
      },
      steps: [
        {
          title: { fa: "کاربردهای طلایی امروز", en: "Current clinical strengths" },
          detail: {
            fa: "ردیابی جهش‌های مقاوم به دارو، پایش باقی‌ماندهٔ میکروسکوپی بیماری (MRD) و دسترسی به تومورهایی که نمونه‌برداری از آن‌ها دشوار است.",
            en: "Tracking resistance mutations, monitoring minimal residual disease (MRD), and profiling hard-to-reach tumors.",
          },
        },
        {
          title: { fa: "چرا هیستوپاتولوژی بافت هنوز ضروری است؟", en: "Why tissue histopathology remains essential" },
          detail: {
            fa: "بیوپسی بافتی علاوه بر DNA، معماری سلولی و رنگ‌آمیزی بافت را زیر میکروسکوپ نشان می‌دهد و نتیجهٔ منفی در بیوپسی مایع، سرطان را رد نمی‌کند.",
            en: "Tissue biopsy reveals cellular architecture under microscopy, and a negative liquid biopsy cannot rule out cancer.",
          },
        },
      ],
      vocab: ["Liquid Biopsy", "Biopsy", "Histopathology", "Sensitivity", "Genome Sequencing (WGS)"],
    },
  ],
};
