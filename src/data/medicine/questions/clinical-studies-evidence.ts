import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Medicine Questions Track 7/8: Clinical Studies, Statistics & EBM (15 Qs: 5/5/5).
 * Consumed by: src/data/medicine/questions/index.ts & /domains/medicine/questions/clinical-studies-evidence.
 */
export const clinicalStudiesEvidenceTrack: InterviewField = {
  slug: "clinical-studies-evidence",
  title: {
    fa: "خواندن پژوهش‌های پزشکی و شواهد علمی (EBM)",
    en: "Reading Medical Studies & Evidence-Based Medicine",
  },
  description: {
    fa: "۱۵ پرسش واقعی دربارهٔ کارآزمایی RCT، ریسک نسبی در برابر مطلق، NNT، ارزش اخباری مثبت (PPV)، فازهای کارآزمایی و متاآنالیز.",
    en: "15 real-world questions on RCTs, relative vs absolute risk, NNT, sensitivity/specificity/PPV, p-values, meta-analyses, and clinical trial phases.",
  },
  icon: "clipboard-check",
  accent: "sky",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "med-eb-01",
      difficulty: "junior",
      tags: ["Relative vs Absolute", "Headlines"],
      question: {
        fa: "وقتی خبری تیتر می‌زند «داروی X خطر حملهٔ قلبی را ۵۰٪ کاهش داد!»، چرا قبل از هیجان‌زدگی باید دنبال «کاهش ریسک مطلق» بگردیم؟",
        en: "When a headline claims 'Drug X slashes heart-attack risk by 50%!', why must you check Absolute Risk Reduction first?",
      },
      quickAnswer: {
        fa: "کاهش ۵۰٪ معمولاً «ریسک نسبی» است: اگر خطر پایه از ۲ در ۱۰۰ نفر به ۱ در ۱۰۰ نفر برسد، کاهش نسبی ۵۰٪ به نظر می‌رسد اما کاهش «مطلق» فقط ۱٪ است (یعنی از هر ۱۰۰ نفر، ۱ نفر سود برده و ۹۹ نفر نتیجه‌ای متفاوت نگرفته‌اند).",
        en: "A '50% reduction' is almost always Relative Risk: dropping baseline risk from 2-in-100 to 1-in-100 is a 50% relative cut, yet only a 1% Absolute Risk Reduction (meaning 1 extra person per 100 benefited).",
      },
      steps: [
        {
          title: { fa: "خطر پایه همه چیز را عوض می‌کند", en: "Baseline risk changes everything" },
          detail: {
            fa: "همان کاهش نسبی ۵۰٪ در بیمار پرخطر (از ۴۰٪ به ۲۰٪) برابر با ۲۰٪ سود مطلق و فوق‌العاده ارزشمند است، اما در فرد کم‌خطر ممکن است سودش از عوارض دارو کمتر باشد.",
            en: "That same 50% relative cut in a high-risk patient (40% → 20%) is a huge 20% absolute win, whereas in a low-risk person side effects may outweigh benefit.",
          },
        },
        {
          title: { fa: "پرسش کلیدی از هر گزارش علمی", en: "One question to ask every headline" },
          detail: {
            fa: "همیشه بپرسید: «در گروه شاهد از هر ۱۰۰ نفر چند نفر دچار حادثه شدند و در گروه درمان چند نفر؟»",
            en: "Always ask: 'Out of 100 people in the control group vs 100 in the treatment group, how many had the event?'",
          },
        },
      ],
      vocab: ["Relative Risk vs Absolute Risk", "Number Needed to Treat (NNT)", "Control Group", "Evidence-Based Medicine (EBM)"],
    },
    {
      id: "med-eb-02",
      difficulty: "junior",
      tags: ["Correlation", "Causation"],
      question: {
        fa: "چرا «همبستگی به معنی علیت نیست» و «متغیر مخدوش‌کننده» (Confounder) چطور پژوهش‌های پزشکی را فریب می‌دهد؟",
        en: "Why doesn't correlation prove causation, and how does a confounding variable fool medical studies?",
      },
      quickAnswer: {
        fa: "اگر دو پدیده هم‌زمان با هم زیاد شوند، ممکن است عامل سومی (متغیر مخدوش‌کننده) باعث هر دو شده باشد؛ مثلاً در مطالعه‌ای مشاهده شد مصرف قهوه با سرطان ریه همراه است—اما پس از کنترل متغیر مخدوش‌کنندهٔ «سیگار کشیدن»، کل این رابطه ناپدید شد!",
        en: "Two variables moving together may both be driven by a hidden third factor (a confounder). Early studies linked coffee drinking to lung cancer—until researchers controlled for smoking (the confounder), and the coffee link vanished completely.",
      },
      steps: [
        {
          title: { fa: "جادوی تصادفی‌سازی (Randomization)", en: "How randomization beats confounders" },
          detail: {
            fa: "در RCT، تقسیم تصادفی افراد به دو گروه باعث می‌شود حتی مخدوش‌کننده‌هایی که اصلاً نمی‌شناسیم به‌طور مساوی بین دو گروه پخش شوند.",
            en: "In an RCT, random assignment balances even unknown confounders evenly between treatment and control arms.",
          },
        },
        {
          title: { fa: "علیت معکوس (Reverse Causation)", en: "Watch for reverse causation" },
          detail: {
            fa: "گاهی افراد به‌خاطر اینکه از قبل بیمارند رفتار خاصی دارند (مثلاً مصرف نوشابهٔ رژیمی در افراد دارای اضافه وزن)، نه اینکه آن رفتار علت اولیه بوده باشد.",
            en: "Sometimes existing illness drives a habit rather than the habit causing the illness.",
          },
        },
      ],
      vocab: ["Correlation vs Causation", "Confounding Variable", "Randomized Controlled Trial (RCT)", "Cohort Study"],
    },
    {
      id: "med-eb-03",
      difficulty: "junior",
      tags: ["Double-Blind", "RCT"],
      question: {
        fa: "در کارآزمایی بالینی «تصادفیِ دوسوکور» (Double-Blind RCT)، چه کسانی کور (بی‌اطلاع) هستند و چرا این طراحی استاندارد طلایی است؟",
        en: "In a double-blind RCT, who is kept blinded and why is this design the gold standard of clinical proof?",
      },
      quickAnswer: {
        fa: "هم «بیمار» و هم «پزشک/ارزیاب» نمی‌دانند کدام فرد داروی واقعی و کدام فرد دارونما (یا درمان استاندارد) گرفته است؛ این کار هم‌زمان اثر انتظار بیمار (Placebo) و سوگیری ناخودآگاه پزشک هنگام ثبت بهبودی را حذف می‌کند.",
        en: "Both participants and the treating clinicians/assessors are unaware of who receives the active drug versus control. This simultaneously eliminates patient expectation bias (placebo) and unconscious clinician scoring bias.",
      },
      steps: [
        {
          title: { fa: "هرم شواهد علمی", en: "Where RCTs sit in the evidence pyramid" },
          detail: {
            fa: "گزارش موردی و مطالعهٔ حیوانی صرفاً «فرضیه» می‌سازند؛ RCT و متاآنالیزِ RCTهای باکیفیت پایهٔ تصمیم‌گیری درمانی‌اند.",
            en: "Animal studies and anecdotes generate hypotheses; well-run RCTs and systematic reviews establish clinical efficacy.",
          },
        },
        {
          title: { fa: "گروه کنترل همیشه قرص قند نیست", en: "Control group ≠ always sugar pill" },
          detail: {
            fa: "وقتی درمان مؤثری از قبل وجود دارد، محروم کردن بیمار از آن غیراخلاقی است؛ پس داروی جدید با «بهترین درمان استاندارد فعلی» مقایسه می‌شود.",
            en: "When effective care already exists, ethics require comparing the new drug against current standard of care—not nothing.",
          },
        },
      ],
      visual: "clinical-trial-funnel",
      vocab: ["Randomized Controlled Trial (RCT)", "Double-Blind Trial", "Control Group", "Placebo Effect"],
    },
    {
      id: "med-eb-04",
      difficulty: "junior",
      tags: ["Trial Phases", "Drug Approval"],
      question: {
        fa: "چهار فاز کارآزمایی بالینی (فاز I تا IV) دقیقاً چه تفاوتی دارند و چرا تیتر «موفقیت در موش‌ها یا فاز ۱» هنوز خیلی با داروخانه فاصله دارد؟",
        en: "What happens in Clinical Trial Phases I through IV, and why is a 'Phase I breakthrough' still far from pharmacy shelves?",
      },
      quickAnswer: {
        fa: "فاز I (۲۰–۸۰ نفر) فقط ایمنی و دوز را می‌سنجد؛ فاز II (۱۰۰–۳۰۰ نفر) سرنخ اولیهٔ اثربخشی را بررسی می‌کند؛ فاز III (هزاران نفر، RCT) اثبات قطعی در برابر درمان استاندارد برای مجوز است؛ و فاز IV پایش عوارض نادر پس از ورود به بازار است. بیش از ۸۵٪ داروهای واردشده به فاز I هرگز به تأیید نهایی نمی‌رسند!",
        en: "Phase I (20–80 people) checks basic safety/dosing; Phase II (100–300) looks for early efficacy signals; Phase III (thousands, RCT) proves benefit vs standard care for approval; Phase IV monitors rare real-world side effects. Over 85% of Phase I drugs never reach approval.",
      },
      steps: [
        {
          title: { fa: "قیف ریزش عظیم پژوهش", en: "The massive attrition funnel" },
          detail: {
            fa: "از هر ۵۰۰۰ تا ۱۰۰۰۰ مولکول آزمایشگاهی، تنها چند مورد به فاز انسانی می‌رسند و فقط حدود ۱ مورد پس از ۱۰ تا ۱۵ سال مجوز می‌گیرد.",
            en: "Out of thousands of preclinical compounds, only a tiny fraction survive through Phase III approval.",
          },
        },
        {
          title: { fa: "چرا فاز IV حیاتی است؟", en: "Why Phase IV surveillance matters" },
          detail: {
            fa: "عارضه‌ای که در ۱ از هر ۵۰٬۰۰۰ نفر رخ می‌دهد در یک کارآزمایی ۳٬۰۰۰ نفره دیده نمی‌شود و فقط در پایش پس از عرضه کشف می‌گردد.",
            en: "A 1-in-50,000 side effect cannot reliably appear in a 3,000-person trial—making Phase IV pharmacovigilance essential.",
          },
        },
      ],
      visual: "clinical-trial-funnel",
      vocab: ["Clinical Trial Phases (I–IV)", "Randomized Controlled Trial (RCT)", "Evidence-Based Medicine (EBM)"],
    },
    {
      id: "med-eb-05",
      difficulty: "junior",
      tags: ["Screening", "Overdiagnosis"],
      question: {
        fa: "تفاوت «تست غربالگری» (Screening) با «تست تشخیصی» (Diagnostic) چیست؟",
        en: "What is the difference between a screening test and a diagnostic test?",
      },
      quickAnswer: {
        fa: "تست غربالگری روی افراد سالمِ بی‌علامت انجام می‌شود تا موارد مشکوک را زود صید کند (پس حساسیت بالا می‌خواهد، مثل ماموگرافی یا کولونوسکوپی دوره‌ای)؛ تست تشخیصی روی فرد دارای علامت یا غربالگری مثبت انجام می‌شود تا وجود بیماری را قطعی کند (مثل بیوپسی).",
        en: "A screening test is run on asymptomatic healthy people to catch early risk (prioritizing high sensitivity, like mammography or colonoscopy); a diagnostic test confirms or rules out disease in someone with symptoms or a positive screen (like a biopsy).",
      },
      steps: [
        {
          title: { fa: "غربالگری مثبت ≠ تشخیص قطعی", en: "A positive screen is a yellow light, not a verdict" },
          detail: {
            fa: "بسیاری از تست‌های غربالگری مثبت پس از بررسی تشخیصی دقیق‌تر کاملاً خوش‌خیم از آب درمی‌آیند.",
            en: "Many positive screening flags turn out completely benign upon definitive diagnostic follow-up.",
          },
        },
        {
          title: { fa: "سنجش سود در برابر زیان", en: "Every screen balances benefit vs harm" },
          detail: {
            fa: "غربالگری فقط وقتی مفید است که درمان زودهنگام واقعاً جان نجات دهد و از زیان مثبت کاذب و بیش‌تشخیصی بیشتر باشد.",
            en: "Screening is recommended only when early intervention saves lives more than false positives and overdiagnosis cause harm.",
          },
        },
      ],
      visual: "diagnostic-matrix",
      vocab: ["Screening vs Diagnostic Test", "Sensitivity", "Specificity", "Biopsy"],
    },

    /* ── Mid (5) ── */
    {
      id: "med-eb-06",
      difficulty: "mid",
      tags: ["Sensitivity", "Specificity"],
      question: {
        fa: "تفاوت «حساسیت» (Sensitivity) و «ویژگی» (Specificity) چیست و چرا معمولاً نمی‌توان هر دو را هم‌زمان به ۱۰۰٪ رساند؟",
        en: "How do Sensitivity and Specificity differ, and why is there usually a trade-off between them?",
      },
      quickAnswer: {
        fa: "حساسیت یعنی «از میان بیماران واقعی، تست چند درصد را درست شکار می‌کند؟» (تست حساسِ منفی بیماری را رد می‌کند: SnNOut). ویژگی یعنی «از میان سالم‌ها، چند درصد را درست منفی اعلام می‌کند؟» (تست ویژهٔ مثبت بیماری را تأیید می‌کند: SpPIn).",
        en: "Sensitivity asks 'of people who truly have the disease, what % test positive?' (high sensitivity rules OUT when negative). Specificity asks 'of healthy people, what % test negative?' (high specificity rules IN when positive).",
      },
      steps: [
        {
          title: { fa: "تور ماهیگیری گشاد در برابر تنگ", en: "Wide net vs narrow net" },
          detail: {
            fa: "پایین آوردن آستانهٔ هشدار (تور گشاد) هیچ بیماری را جا نمی‌گذارد (حساسیت بالا) اما سالم‌های بیشتری را هم به اشتباه می‌گیرد (افت ویژگی).",
            en: "Lowering the cutoff catches nearly every case (high sensitivity) at the cost of more false alarms (lower specificity).",
          },
        },
        {
          title: { fa: "استراتژی دومرحله‌ای پزشکی", en: "Medicine's two-step strategy" },
          detail: {
            fa: "ابتدا یک تست ارزان با حساسیت بالا می‌گیریم تا کسی از قلم نیفتد، و موارد مثبت را با یک تست با ویژگی بالا تأیید می‌کنیم.",
            en: "Clinicians screen first with a high-sensitivity test, then confirm positives with a high-specificity test.",
          },
        },
      ],
      visual: "diagnostic-matrix",
      vocab: ["Sensitivity", "Specificity", "False Positive / False Negative", "Screening vs Diagnostic Test"],
    },
    {
      id: "med-eb-07",
      difficulty: "mid",
      tags: ["NNT", "Clinical Value"],
      question: {
        fa: "شاخص «تعداد لازم برای درمان» (NNT) چیست و چگونه به ما کمک می‌کند ارزش واقعی یک درمان پیشگیرانه را بفهمیم؟",
        en: "What is the Number Needed to Treat (NNT), and how does it clarify the real-world impact of a preventive medicine?",
      },
      quickAnswer: {
        fa: "NNT برابر `100 / کاهش ریسک مطلق (٪)` است و نشان می‌دهد چند نفر باید یک دارو را در بازهٔ مشخص (مثلاً ۵ سال) مصرف کنند تا از «یک» حادثه (مثل سکته یا مرگ) جلوگیری شود. هرچه NNT به ۱ نزدیک‌تر باشد اثر درمانی قوی‌تر است.",
        en: "NNT equals 100 divided by Absolute Risk Reduction (%)—telling you how many people must receive a treatment over a set period (e.g., 5 years) to prevent ONE bad event. Closer to 1 means stronger direct impact.",
      },
      steps: [
        {
          title: { fa: "مقایسهٔ NNT با NNH (زیان)", en: "Always weigh NNT against NNH" },
          detail: {
            fa: "درمان خوب زمانی ارزشمند است که NNT کوچک (سود ملموس) و NNH (تعداد لازم برای ایجاد یک عارضهٔ جدی) بسیار بزرگ باشد.",
            en: "Smart medical decisions balance NNT against NNH (Number Needed to Harm)—especially for lifelong preventive pills.",
          },
        },
        {
          title: { fa: "شدت پیامد هم مهم است", en: "Severity of the prevented event matters" },
          detail: {
            fa: "NNT برابر ۵۰ برای جلوگیری از «مرگ» یا «سکتهٔ فلج‌کننده» می‌تواند کاملاً ارزشمند باشد، اما برای تسکین یک روز سرماخوردگی نه!",
            en: "An NNT of 50 to prevent fatal stroke is compelling; an NNT of 50 to shorten a sniffle by one day is not.",
          },
        },
      ],
      vocab: ["Number Needed to Treat (NNT)", "Relative Risk vs Absolute Risk", "Evidence-Based Medicine (EBM)", "Preventive Medicine"],
    },
    {
      id: "med-eb-08",
      difficulty: "mid",
      tags: ["p-Value", "Confidence Interval"],
      question: {
        fa: "چرا «معناداری آماری» (`p < 0.05`) لزوماً به معنی «اهمیت بالینی» نیست و چرا «بازهٔ اطمینان» (Confidence Interval) از p-Value ارزشمندتر است؟",
        en: "Why doesn't statistical significance (p < 0.05) guarantee clinical importance, and why do confidence intervals tell you more?",
      },
      quickAnswer: {
        fa: "با نمونهٔ بسیار بزرگ (مثلاً ۱۰۰ هزار نفر)، حتی یک کاهش فشار خونِ بی‌ارزش به اندازهٔ ۰٫۵ میلی‌متر جیوه هم می‌تواند `p < 0.001` بدهد! اما «بازهٔ اطمینان ۹۵٪» هم‌زمان «اندازهٔ واقعی اثر» و «میزان عدم قطعیت» آن را نشان می‌دهد.",
        en: "With a huge sample (say 100,000 people), even a clinically meaningless 0.5 mmHg drop in blood pressure yields p < 0.001. A 95% Confidence Interval reveals both the actual size of the benefit and how precise the estimate is.",
      },
      steps: [
        {
          title: { fa: "p-Value چه چیزی «نیست»", en: "What a p-value does NOT mean" },
          detail: {
            fa: "`p = 0.03` به معنی «۹۷٪ احتمال درست بودن دارو» نیست؛ بلکه یعنی اگر دارو هیچ اثری نداشت، فقط ۳٪ شانس داشتیم چنین اختلافی را صرفاً از روی شانس ببینیم.",
            en: "p = 0.03 does not mean '97% chance the drug works'—it measures how surprising the data would be if there were truly zero effect.",
          },
        },
        {
          title: { fa: "پهنای بازهٔ اطمینان", en: "Reading CI width" },
          detail: {
            fa: "بازهٔ اطمینان خیلی پهن نشان می‌دهد پژوهش کم‌جمعیت و نامطمئن است؛ بازهٔ باریک دقت بالا را نشان می‌دهد.",
            en: "A wide confidence interval signals statistical uncertainty; a narrow interval signals high precision.",
          },
        },
      ],
      vocab: ["p-Value", "Confidence Interval", "Evidence-Based Medicine (EBM)"],
    },
    {
      id: "med-eb-09",
      difficulty: "mid",
      tags: ["Meta-Analysis", "Systematic Review"],
      question: {
        fa: "تفاوت «مرور نظام‌مند» (Systematic Review) و «متاآنالیز» (Meta-Analysis) چیست و چرا حتی یک متاآنالیز هم می‌تواند نتیجه‌گیری غلط بدهد؟",
        en: "How do a Systematic Review and a Meta-Analysis differ, and how can a meta-analysis still produce the wrong answer?",
      },
      quickAnswer: {
        fa: "مرور نظام‌مند همهٔ پژوهش‌های مرتبط را با پروتکل شفاف و بی‌طرفانه جمع‌آوری و نقد کیفیت می‌کند؛ متاآنالیز بخش آماری آن است که داده‌های آن‌ها را ترکیب می‌کند. اما قانون «آشغال ورودی = آشغال خروجی» برقرار است: ترکیب ۱۰ مطالعهٔ ضعیف یا سوگیری انتشار، حقیقت نمی‌سازد!",
        en: "A systematic review rigorously collects and grades all studies on a question using a pre-specified protocol; a meta-analysis statistically pools their numbers. Yet 'garbage in, garbage out' applies: pooling flawed trials or unpublished negative data yields a misleading average.",
      },
      steps: [
        {
          title: { fa: "سوگیری انتشار (Publication Bias)", en: "Publication bias hides null results" },
          detail: {
            fa: "مجلات بیشتر مقالات «مثبت و هیجان‌انگیز» را چاپ می‌کنند و کارآزمایی‌های بی‌نتیجه اغلب در کشوی میز می‌مانند.",
            en: "Journals disproportionately publish positive findings while null trials sit unpublished, skewing pooled averages.",
          },
        },
        {
          title: { fa: "اهمیت ثبت پیشاپیش (Pre-registration)", en: "Check trial registries" },
          detail: {
            fa: "مرورهای معتبر مانند Cochrane کیفیت هر کارآزمایی (خطر سوگیری) و ناهمگونی نتایج را به‌دقت گزارش می‌کنند.",
            en: "Gold-standard reviews (like Cochrane) grade risk of bias and heterogeneity across every included trial.",
          },
        },
      ],
      vocab: ["Meta-Analysis", "Systematic Review", "Evidence-Based Medicine (EBM)", "Randomized Controlled Trial (RCT)"],
    },
    {
      id: "med-eb-10",
      difficulty: "mid",
      tags: ["Incidence", "Prevalence"],
      question: {
        fa: "تفاوت «بروز» (Incidence) و «شیوع» (Prevalence) در آمار بیماری‌ها چیست و چرا بهبود درمان می‌تواند «شیوع» یک بیماری را بالا ببرد؟",
        en: "How do Incidence and Prevalence differ in epidemiology, and how can a better treatment actually INCREASE prevalence?",
      },
      quickAnswer: {
        fa: "بروز تعداد «موارد جدید» در یک بازهٔ زمانی (شیر آب ورودی به وان) است، اما شیوع «کل افراد مبتلای زنده» در یک لحظه (کل آب داخل وان) است. وقتی درمان جدیدی بیماران را زنده نگه می‌دارد (مثل دیابت یا HIV)، چون طول عمر بیماران زیاد می‌شود، شیوع افزایش می‌یابد حتی اگر موارد جدید کم شده باشند!",
        en: "Incidence counts NEW cases over a period (water flowing from the tap), while Prevalence counts ALL living people with the condition at a point in time (water in the tub). Better treatments that extend survival raise prevalence even when new cases fall!",
      },
      steps: [
        {
          title: { fa: "سوءبرداشت رایج رسانه‌ها", en: "A common media misreading" },
          detail: {
            fa: "بالا رفتن آمار مبتلایان زنده به یک سرطان می‌تواند نشانهٔ «بقای بهتر» یا «تشخیص زودتر» باشد، نه لزوماً افزایش خطر ابتلا.",
            en: "Rising numbers of people living with a condition often reflect improved survival or detection rather than worsening risk.",
          },
        },
        {
          title: { fa: "چرا هر دو عدد لازم‌اند؟", en: "Why policymakers need both" },
          detail: {
            fa: "بروز نشان می‌دهد برنامهٔ پیشگیری موفق بوده یا نه؛ شیوع نشان می‌دهد جامعه به چند کلینیک و تخت بیمارستانی نیاز دارد.",
            en: "Incidence tracks prevention success; prevalence guides healthcare capacity and resource planning.",
          },
        },
      ],
      vocab: ["Incidence vs Prevalence", "Epidemiology", "Preventive Medicine"],
    },

    /* ── Senior (5) ── */
    {
      id: "med-eb-11",
      difficulty: "senior",
      tags: ["PPV", "Bayes"],
      question: {
        fa: "چطور ممکن است یک تست فوق‌العاده دقیق (حساسیت ۹۵٪ و ویژگی ۹۵٪) وقتی روی بیماری نادر با شیوع ۱ در ۱۰۰۰ اجرا می‌شود، در ۹۸٪ موارد مثبت اشتباه کند؟",
        en: "How can an impressive test (95% sensitivity, 95% specificity) be wrong ~98% of the time when positive for a 1-in-1,000 rare disease?",
      },
      quickAnswer: {
        fa: "به‌خاطر «مغلطهٔ نرخ پایه» و فرمول ارزش اخباری مثبت (PPV): از هر ۱٬۰۰۰ نفر، فقط ۱ نفر بیمار واقعی است (که با شانس ۹۵٪ مثبت می‌شود)، اما از ۹۹۹ فرد سالم، ۵٪ (حدود ۵۰ نفر!) به‌طور کاذب مثبت می‌شوند. پس از کل ۵۱ نتیجهٔ مثبت، فقط ۱ مورد (~۲٪) واقعاً بیمار است!",
        en: "Base-rate math (Bayes' theorem / PPV): out of 1,000 people, 1 truly has the disease (~1 true positive), while 5% of the 999 healthy people (~50 people!) generate false positives. So only 1 of 51 positive results (~2%) is truly sick!",
      },
      steps: [
        {
          title: { fa: "مقایسهٔ دو سناریو", en: "Prevalence transforms PPV" },
          detail: {
            fa: "اگر همان تست دقیقاً روی فردی با علائم قوی و احتمال پیش‌تست ۵۰٪ انجام شود، PPV به ۹۵٪ جهش می‌کند!",
            en: "Run that exact same test in a symptomatic patient with 50% pre-test probability, and PPV jumps to 95%.",
          },
        },
        {
          title: { fa: "درس بزرگ برای آزمایش‌های غیرضروری", en: "Why unfocused testing harms" },
          detail: {
            fa: "انجام تست‌های گران بدون اندیکاسیون بالینی (مثل MRI کل بدن برای همه) سیل نتایج کاذب و اضطراب می‌آفریند.",
            en: "Running tests without clinical indication floods healthy people with low-PPV false alarms.",
          },
        },
      ],
      visual: "diagnostic-matrix",
      vocab: ["Positive Predictive Value (PPV)", "Sensitivity", "Specificity", "False Positive / False Negative"],
    },
    {
      id: "med-eb-12",
      difficulty: "senior",
      tags: ["Overdiagnosis", "Lead-Time Bias"],
      question: {
        fa: "«بیش‌تشخیصی» (Overdiagnosis) چیست و چرا نرخ «بقای ۵ ساله» به‌تنهایی می‌تواند موفقیت یک برنامهٔ غربالگری سرطان را به‌طور کاذب بزرگ نشان دهد؟",
        en: "What is overdiagnosis, and why can '5-year survival rate' alone artificially exaggerate the benefit of cancer screening?",
      },
      quickAnswer: {
        fa: "بیش‌تشخیصی یعنی کشف تومور بسیار کُندرشـدی که در تمام عمر طبیعی فرد هرگز علامت یا مرگ ایجاد نمی‌کرد—اما پس از کشف تحت جراحی و درمان سنگین قرار می‌گیرد. همچنین «سوگیری زمان پیش‌انداخت» (Lead-Time Bias) یعنی تشخیص ۵ سال زودتر، حتی بدون یک روز افزایش طول عمر واقعی، آمار بقای ۵ ساله را بالا می‌برد!",
        en: "Overdiagnosis finds indolent lesions that would never cause symptoms or harm in a person's lifetime, yet leads to invasive treatment. Meanwhile, lead-time bias starts the diagnostic clock earlier—boosting 5-year survival percentages even if the patient dies on the exact same date.",
      },
      steps: [
        {
          title: { fa: "معیار طلایی غربالگری چیست؟", en: "The true benchmark: mortality reduction" },
          detail: {
            fa: "تنها معیار بدون خطای موفقیت غربالگری، «کاهش مرگ‌ومیر اختصاصی و کل» در کارآزمایی تصادفی است، نه فقط بالا رفتن درصد بقای ۵ ساله.",
            en: "The gold-standard proof of screening benefit is lower disease-specific and all-cause mortality in randomized trials, not 5-year survival stats.",
          },
        },
        {
          title: { fa: "پاسخ هوشمندانهٔ پزشکی: پایش فعال", en: "Active surveillance as an antidote" },
          detail: {
            fa: "برای برخی سرطان‌های کم‌خطر پروستات یا تیروئید، پزشکان امروز به‌جای جراحی فوری، «پایش فعال» منظم را پیشنهاد می‌کنند.",
            en: "For select low-risk prostate or thyroid cancers, active surveillance safely avoids immediate overtreatment.",
          },
        },
      ],
      vocab: ["Overdiagnosis", "Screening vs Diagnostic Test", "Benign vs Malignant", "Randomized Controlled Trial (RCT)"],
    },
    {
      id: "med-eb-13",
      difficulty: "senior",
      tags: ["Surrogate Endpoints", "EBM"],
      question: {
        fa: "تفاوت «پیامد جایگزین» (Surrogate Endpoint) با «پیامد بالینی واقعی» چیست و چرا بسیاری از داروها روی عدد آزمایشگاه عالی‌اند اما جان نجات نمی‌دهند؟",
        en: "How do surrogate endpoints differ from hard clinical outcomes, and why can a drug improve a lab number without saving lives?",
      },
      quickAnswer: {
        fa: "پیامد جایگزین یک عدد آزمایشگاهی یا تصویری (مثل بالا رفتن HDL یا کوچک شدن موقت تومور) است؛ پیامد بالینی واقعی چیزی است که بیمار حس و تجربه می‌کند (طول عمر، پیشگیری از سکته، کیفیت زندگی). تاریخ پزشکی پر از داروهایی است (مثل برخی افزایش‌دهنده‌های HDL) که عدد آزمایش را عالی کردند ولی هیچ سکته‌ای را کم نکردند!",
        en: "A surrogate endpoint is a lab value or scan measure (like raising HDL-C), whereas a clinical outcome is what patients actually care about (survival, fewer strokes, quality of life). Several drugs famously raised HDL on lab tests yet failed to prevent a single heart attack.",
      },
      steps: [
        {
          title: { fa: "چرا پژوهشگران از پیامد جایگزین استفاده می‌کنند؟", en: "Why surrogates exist" },
          detail: {
            fa: "سنجش پیامد جایگزین سریع‌تر و ارزان‌تر است (ماه‌ها به‌جای سال‌ها)، اما فقط زمانی قابل‌اعتماد است که قبلاً در کارآزمایی‌ها پیوند علّی آن با پیامد واقعی ثابت شده باشد.",
            en: "Surrogates speed up early trials, but only validated surrogates (like blood pressure or ApoB/LDL reduction) reliably predict hard outcomes.",
          },
        },
        {
          title: { fa: "پرسش هوشمندانه هنگام خواندن مقاله", en: "Check the primary endpoint" },
          detail: {
            fa: "همیشه ببینید «پیامد اولیهٔ کارآزمایی» (Primary Endpoint) یک عدد آزمایشگاهی بوده یا حادثهٔ بالینی واقعی.",
            en: "Always inspect whether the trial's primary endpoint was a biomarker shift or a patient-centered outcome.",
          },
        },
      ],
      vocab: ["Evidence-Based Medicine (EBM)", "Biomarker", "HDL-C", "Clinical Trial Phases (I–IV)"],
    },
    {
      id: "med-eb-14",
      difficulty: "senior",
      tags: ["DALY", "QALY"],
      question: {
        fa: "شاخص‌های `DALY` و `QALY` در سیاست‌گذاری سلامت چگونه عمر و کیفیت زندگی را با هم ترکیب می‌کنند؟",
        en: "How do public-health metrics DALY and QALY combine lifespan and quality of life to guide medical priorities?",
      },
      quickAnswer: {
        fa: "`DALY` (سال‌های عمر ازدست‌رفته + سال‌های زیسته‌شده با ناتوانی) «بار بیماری» را می‌سنجد و هدف کاهش آن است؛ `QALY` (سال‌های عمر تعدیل‌شده با کیفیت، از ۰ تا ۱) «ارزش یک درمان» را می‌سنجد و هدف افزایش آن است. این دو شاخص نشان می‌دهند چرا بیماری‌های ناتوان‌کننده ولی غیرکشنده (مثل میگرن یا افسردگی) بار عظیمی بر جامعه دارند.",
        en: "DALY sums years lost to premature death plus years lived with disability (lower is better), while QALY weights each gained year of life by its quality from 0 to 1 (higher is better). They reveal why non-fatal disabling conditions like depression or back pain carry massive societal burden.",
      },
      steps: [
        {
          title: { fa: "فراتر از آمار خام مرگ‌ومیر", en: "Looking beyond mortality alone" },
          detail: {
            fa: "اگر فقط مرگ را بشماریم، اختلالات اسکلتی-عضلانی، کم‌شنوایی و سلامت روان نادیده گرفته می‌شوند؛ DALY تصویر واقعی رنج جامعه را آشکار می‌کند.",
            en: "Mortality counts alone overlook chronic pain, vision loss, and mental health—DALYs make hidden disability visible.",
          },
        },
        {
          title: { fa: "تخصیص منصفانهٔ بودجهٔ سلامت", en: "Comparing interventions fairly" },
          detail: {
            fa: "واکسیناسیون، کنترل فشار خون و آب سالم اغلب کم‌هزینه‌ترین راه خرید بیشترین QALY برای کل جامعه هستند.",
            en: "Vaccination, hypertension control, and clean water routinely deliver the highest QALY gain per dollar spent.",
          },
        },
      ],
      vocab: ["DALY / QALY", "Epidemiology", "Preventive Medicine", "Social Determinants of Health"],
    },
    {
      id: "med-eb-15",
      difficulty: "senior",
      tags: ["Informed Consent", "Palliative Care"],
      question: {
        fa: "چرا «مراقبت تسکینی» (Palliative Care) با مراقبت پایان حیات (Hospice) یکی نیست و «رضایت آگاهانه» دقیقاً چه حقوقی به بیمار می‌دهد؟",
        en: "Why isn't Palliative Care the same as end-of-life hospice, and what does true Informed Consent guarantee a patient?",
      },
      quickAnswer: {
        fa: "مراقبت تسکینی تیم تخصصی مدیریت درد، تنگی نفس و کیفیت زندگی در «هر مرحله» از بیماری جدی (حتی هم‌زمان با درمان قطعی سرطان) است—نه فقط روزهای آخر. رضایت آگاهانه نیز امضای یک فرم ساده نیست، بلکه گفت‌وگوی شفاف دربارهٔ سودها، خطرها، جایگزین‌ها و حتی گزینهٔ عدم درمان بر اساس ارزش‌های خود بیمار است.",
        en: "Palliative care focuses on relieving pain, symptoms, and stress at ANY stage of serious illness—often alongside curative therapy—not just end-of-life hospice. Informed consent is an active conversation covering benefits, risks, alternatives, and the option to decline, aligned with the patient's own values.",
      },
      steps: [
        {
          title: { fa: "شواهد RCT دربارهٔ مراقبت تسکینی زودهنگام", en: "Early palliative care improves outcomes" },
          detail: {
            fa: "کارآزمایی‌های معروف نشان داده‌اند افزودن زودهنگام مراقبت تسکینی در بیماری‌های پیشرفته نه‌تنها کیفیت زندگی و خلق بیمار را بهتر می‌کند، بلکه گاهی طول عمر را هم افزایش می‌دهد.",
            en: "Landmark trials showed early palliative care alongside standard oncology improved both quality of life and survival.",
          },
        },
        {
          title: { fa: "چهار پرسش تصمیم‌گیری مشترک", en: "Four shared decision-making questions" },
          detail: {
            fa: "سود واقعی (NNT) چیست؟ عوارض احتمالی کدام‌اند؟ جایگزین‌ها چیستند؟ و اگر فعلاً صبر کنیم چه اتفاقی می‌افتد؟",
            en: "What are my options, benefits, risks, and what happens if we wait and watch?",
          },
        },
      ],
      vocab: ["Palliative Care", "Informed Consent", "Evidence-Based Medicine (EBM)"],
    },
  ],
};
