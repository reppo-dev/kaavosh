import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Medicine Learning Path 5/8: Evidence-Based Medicine & Reading Clinical Studies.
 * Consumed by: src/data/medicine/paths/index.ts & /domains/medicine/paths/[slug].
 */
export const readingMedicalStudiesEbmPath: LearningPath = {
  slug: "reading-medical-studies-ebm",
  icon: "clipboard-check",
  accent: "sky",
  title: {
    fa: "پزشکی مبتنی بر شواهد: چطور یک مقاله یا خبر پزشکی را داوری کنیم؟",
    en: "Evidence-Based Medicine: How to Read Any Clinical Study",
  },
  tagline: {
    fa: "تفکیک علم واقعی از تیترهای جنجالی: RCT، دوسوکور، خطر مطلق و نسبی، NNT، حساسیت و فراتحلیل",
    en: "Separate real evidence from clickbait headlines: RCTs, blinding, absolute vs relative risk, NNT & PPV",
  },
  description: {
    fa: "هر هفته خبری دربارهٔ یک خوراکی معجزه‌گر یا خطر تازه منتشر می‌شود. این مسیر به شما ابزارهای ساده اما ضدگلولهٔ اپیدمیولوژی و آمار بالینی را می‌دهد تا در ۵ دقیقه بفهمید یک ادعای سلامت چقدر معتبر است.",
    en: "Every week brings sensational health headlines. Master the practical toolkit of clinical trials, confounding, diagnostic accuracy, and risk math to evaluate any medical claim in minutes.",
  },
  level: "all",
  totalDuration: { fa: "۳ تا ۵ هفته", en: "3–5 weeks" },
  roles: [
    { fa: "خوانندهٔ نقاد اخبار سلامت", en: "Critical Health Reader" },
    { fa: "دانشجوی پژوهش پزشکی", en: "Medical Research Student" },
    { fa: "روزنامه‌نگار علمی", en: "Science Journalist" },
  ],
  stages: [
    {
      id: "ebm-hierarchy-trials",
      title: { fa: "هرم شواهد: همبستگی، کوهورت، RCT و کارآزمایی دوسوکور", en: "Evidence Hierarchy: Cohort Studies, RCTs & Blinding" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چرا مطالعهٔ موشی یا مشاهده‌ای به اندازهٔ کارآزمایی تصادفی دوسوکور معتبر نیست و متغیر مخدوش‌گر چطور تیترهای تغذیه را گمراه می‌کند.",
        en: "Why mouse studies and observational cohorts can't match double-blind RCTs, and how hidden confounding variables fool headlines.",
      },
      topics: ["EBM", "RCT", "Double-Blind Trial", "Control Group", "Confounding Variable"],
      skills: [
        { fa: "تشخیص سریع مطالعهٔ مشاهده‌ای (همبستگی) از کارآزمایی مداخله‌ای (علیت)", en: "Spot observational correlation vs experimental causation in seconds" },
      ],
      resources: [
        { title: { fa: "بنیاد کاکرین — آشنایی با پزشکی مبتنی بر شواهد", en: "Cochrane — What Is Evidence-Based Healthcare?" }, url: "https://www.cochrane.org/about-us/evidence-based-health-care", type: "docs" },
      ],
      visual: "clinical-trial-funnel",
    },
    {
      id: "ebm-risk-math",
      title: { fa: "خطر نسبی در برابر خطر مطلق و عدد NNT", en: "Relative vs Absolute Risk & Number Needed to Treat" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "ببینید چطور «۵۰٪ کاهش خطر نسبی» می‌تواند در عمل فقط تغییر از ۲ در هزار به ۱ در هزار باشد و چطور NNT ارزش واقعی یک دارو را شفاف می‌کند.",
        en: "Unmask headline percentages by converting relative risk into absolute risk reduction and Number Needed to Treat (NNT).",
      },
      topics: ["Relative vs Absolute Risk", "NNT", "p-Value", "Confidence Interval"],
      skills: [
        { fa: "تبدیل کاهش خطر مطلق به NNT و خواندن صحیح بازهٔ اطمینان ۹۵٪", en: "Convert absolute risk reduction into NNT and read 95% confidence intervals" },
      ],
      resources: [
        { title: { fa: "مرکز پزشکی مبتنی بر شواهد آکسفورد (CEBM)", en: "Oxford Centre for Evidence-Based Medicine — Study Tools" }, url: "https://www.cebm.ox.ac.uk/resources/ebm-tools", type: "docs" },
      ],
      visual: "none",
    },
    {
      id: "ebm-diagnostic-accuracy",
      title: { fa: "حساسیت، ویژگی، مثبت کاذب و پارادوکس غربالگری (PPV)", en: "Sensitivity, Specificity, PPV & Overdiagnosis" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چرا در یک بیماری نادر حتی تست با دقت ۹۹٪ می‌تواند ده‌ها مثبت کاذب بدهد و چرا تست غربالگری با تست تشخیصی متفاوت است.",
        en: "Understand why screening rare conditions creates false positives even with 99%-accurate tests, and how screening differs from confirmation.",
      },
      topics: ["Sensitivity", "Specificity", "PPV", "False Positive", "Overdiagnosis"],
      skills: [
        { fa: "تحلیل جدول ۲×۲ تست‌های تشخیصی و درک اثر شیوع بیماری بر PPV", en: "Read 2x2 diagnostic tables and see how prevalence drives PPV" },
      ],
      resources: [
        { title: { fa: "NIH StatPearls — حساسیت، ویژگی و ارزش اخباری", en: "NCBI StatPearls — Diagnostic Testing Accuracy" }, url: "https://www.ncbi.nlm.nih.gov/books/NBK557491/", type: "docs" },
      ],
      visual: "diagnostic-matrix",
    },
    {
      id: "ebm-trial-phases-safety",
      title: { fa: "مسیر تأیید دارو: فازهای ۱ تا ۴ و رضایت آگاهانه", en: "Drug Approval Pipeline: Phases I–IV & Ethics" },
      duration: { fa: "۵ روز", en: "5 days" },
      summary: {
        fa: "چرا تأیید یک داروی جدید سال‌ها زمان می‌برد، هر فاز چه سوالی را پاسخ می‌دهد و پایش ایمنی فاز ۴ پس از ورود به بازار چگونه کار می‌کند.",
        en: "Trace how candidate therapies move from small Phase I safety cohorts to massive Phase III RCTs and lifelong Phase IV pharmacovigilance.",
      },
      topics: ["Clinical Trial Phases (I–IV)", "Informed Consent", "Placebo & Nocebo", "Off-Label Use"],
      skills: [
        { fa: "ارزیابی اخبار «داروی معجزه‌گر» با بررسی این‌که در کدام فاز کارآزمایی است", en: "Gauge hype immediately by checking whether a drug is preclinical, Phase I, or Phase III" },
      ],
      resources: [
        { title: { fa: "ClinicalTrials.gov — پایگاه رسمی کارآزمایی‌های بالینی NIH", en: "ClinicalTrials.gov — Understanding Clinical Studies" }, url: "https://clinicaltrials.gov/study-basics/learn-about-studies", type: "docs" },
      ],
      visual: "clinical-trial-funnel",
    },
    {
      id: "ebm-meta-public-health",
      title: { fa: "مرور نظام‌مند، فراتحلیل و شاخص‌های سلامت عمومی (DALY/QALY)", en: "Systematic Reviews, Meta-Analysis & Population Metrics" },
      duration: { fa: "۵ روز", en: "5 days" },
      summary: {
        fa: "چگونه چندین مطالعه در یک فراتحلیل ترکیب می‌شوند و نظام‌های سلامت چطور با بروز، شیوع و DALY/QALY سیاست‌گذاری می‌کنند.",
        en: "Learn how systematic reviews and meta-analyses synthesize evidence, and how public health uses incidence, prevalence, and DALYs.",
      },
      topics: ["Systematic Review", "Meta-Analysis", "Incidence vs Prevalence", "DALY / QALY"],
      skills: [
        { fa: "جست‌وجوی مقالات معتبر در PubMed و مرور خلاصه‌های زبان سادهٔ کاکرین", en: "Navigate PubMed abstracts and Cochrane plain-language summaries" },
      ],
      resources: [
        { title: { fa: "PubMed — پایگاه کتابخانه ملی پزشکی آمریکا", en: "PubMed — National Library of Medicine" }, url: "https://pubmed.ncbi.nlm.nih.gov/", type: "interactive" },
      ],
      visual: "none",
    },
  ],
};
