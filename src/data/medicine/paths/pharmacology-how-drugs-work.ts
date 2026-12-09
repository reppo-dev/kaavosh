import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Medicine Learning Path 3/8: Pharmacology & How Medications Actually Work.
 * Consumed by: src/data/medicine/paths/index.ts & /domains/medicine/paths/[slug].
 */
export const pharmacologyHowDrugsWorkPath: LearningPath = {
  slug: "pharmacology-how-drugs-work",
  icon: "pill",
  accent: "indigo",
  title: {
    fa: "داروشناسی برای همه: داروها در بدن دقیقاً چه می‌کنند؟",
    en: "Pharmacology Explained: How Medications Actually Work",
  },
  tagline: {
    fa: "نیمه‌عمر، جذب، متابولیسم کبدی، قفل و کلید گیرنده‌ها، تداخل دارویی و مقاومت آنتی‌بیوتیکی",
    en: "Half-life, bioavailability, liver metabolism, receptors, drug interactions & antibiotic stewardship",
  },
  description: {
    fa: "چرا یک قرص را روزی سه بار و دیگری را هفته‌ای یک‌بار می‌خوریم؟ چرا آب گریپ‌فروت با بعضی داروها تداخل دارد و داروی ژنریک چه فرقی با برند دارد؟ این مسیر زبان داروسازان را کاملاً شفاف می‌کند.",
    en: "Why are some pills taken every 6 hours and others once weekly? Why does grapefruit clash with prescriptions? Decode the language of pharmacology clearly.",
  },
  level: "all",
  totalDuration: { fa: "۴ تا ۶ هفته", en: "4–6 weeks" },
  roles: [
    { fa: "بیمار آگاه به ایمنی دارو", en: "Medication-Safe Patient" },
    { fa: "دانشجوی داروسازی و پزشکی", en: "Pharmacy / Pre-Med Student" },
    { fa: "نویسنده و پژوهشگر سلامت", en: "Health Communicator" },
  ],
  stages: [
    {
      id: "pharma-pk-adme",
      title: { fa: "فارماکوکینتیک (ADME): سفر دارو از قرص تا دفع", en: "Pharmacokinetics (ADME) & Bioavailability" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چهار ایستگاه جذب، توزیع، متابولیسم و دفع؛ چرا برخی داروها زیرزبانی یا تزریقی‌اند تا از متابولیسم عبور اول کبدی فرار کنند.",
        en: "Trace Absorption, Distribution, Metabolism, and Excretion and see why first-pass liver breakdown changes how drugs are delivered.",
      },
      topics: ["Pharmacokinetics", "Bioavailability", "First-Pass Metabolism", "Blood-Brain Barrier"],
      skills: [
        { fa: "درک علت تفاوت روش مصرف خوراکی، زیرزبانی و تزریقی", en: "Explain why certain medications must be sublingual or injected" },
      ],
      resources: [
        { title: { fa: "کتابچهٔ رایگان فارماکوکینتیک Merck Manual", en: "Merck Manual — Drug Administration & Kinetics" }, url: "https://www.merckmanuals.com/home/drugs/administration-and-kinetics-of-drugs/overview-of-drug-kinetics", type: "docs" },
      ],
      visual: "drug-half-life",
    },
    {
      id: "pharma-halflife-steady",
      title: { fa: "نیمه‌عمر، دوز بارگیری، حالت پایدار و پنجرهٔ درمانی", en: "Half-Life, Steady State & Therapeutic Window" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "ریاضیات سادهٔ نیمه‌عمر (از کافئین تا داروهای روزانه)، چرا رسیدن به اثر کامل ۴ تا ۵ نیمه‌عمر طول می‌کشد و چرا دو برابر کردن دوز فراموش‌شده خطرناک است.",
        en: "See how half-life drives dosing schedules, why steady state takes 4–5 half-lives, and why narrow therapeutic windows require care.",
      },
      topics: ["Half-Life", "Steady State", "Loading Dose", "Therapeutic Window"],
      skills: [
        { fa: "محاسبهٔ ذهنی میزان باقیماندهٔ یک ماده (مثل کافئین) پس از ۱ تا ۳ نیمه‌عمر", en: "Estimate remaining drug or caffeine levels across half-lives" },
      ],
      resources: [
        { title: { fa: "مقالهٔ آموزشی نیمه‌عمر دارو — NCBI StatPearls", en: "Drug Half-Life — NCBI StatPearls" }, url: "https://www.ncbi.nlm.nih.gov/books/NBK554498/", type: "docs" },
      ],
      visual: "drug-half-life",
    },
    {
      id: "pharma-receptors-pd",
      title: { fa: "فارماکودینامیک: گیرنده، آگونیست، آنتاگونیست و دارونما", en: "Receptors, Agonists, Antagonists & Placebo/Nocebo" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تفاوت داروهایی که یک مسیر زیستی را روشن می‌کنند (آگونیست) با آن‌هایی که مسدود می‌کنند (آنتاگونیست) و شناخت علمی اثرات پلاسبو و نُسبو.",
        en: "Distinguish drugs that turn cellular switches on (agonists) from blockers (antagonists), plus the neurobiology of placebo and nocebo.",
      },
      topics: ["Pharmacodynamics", "Receptor", "Agonist", "Antagonist", "Placebo & Nocebo"],
      skills: [
        { fa: "تشخیص مکانیسم پایهٔ داروهای رایج مثل بتابلاکر، آنتی‌هیستامین و GLP-1", en: "Identify core receptor mechanisms behind common medication classes" },
      ],
      resources: [
        { title: { fa: "Merck Manual — فارماکودینامیک به زبان ساده", en: "Merck Manual — Drug Action & Receptors" }, url: "https://www.merckmanuals.com/home/drugs/drug-dynamics/overview-of-drug-dynamics", type: "docs" },
      ],
      visual: "none",
    },
    {
      id: "pharma-cyp-interactions",
      title: { fa: "آنزیم‌های کبدی CYP450، تداخل‌ها و فارماکوژنومیکس", en: "CYP450 Interactions, Generics & Pharmacogenomics" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چرا دو دارو یا یک مکمل گیاهی می‌توانند سطح یکدیگر را در کبد تغییر دهند، تفاوت واقعی ژنریک و برند چیست و زمان‌بندی زیستی دارو (کرونوفارماکولوژی) چه نقشی دارد.",
        en: "Learn how CYP450 enzymes cause food and drug interactions, why bioequivalent generics match brands, and how genes and timing personalize dosing.",
      },
      topics: ["CYP450 Enzymes", "Drug Interaction", "Generic Drug", "Off-Label Use", "Pharmacogenomics"],
      skills: [
        { fa: "عادت به بررسی تداخل داروها و مکمل‌های گیاهی با داروساز پیش از مصرف هم‌زمان", en: "Check prescription and herbal interactions proactively with a pharmacist" },
      ],
      resources: [
        { title: { fa: "پایگاه رسمی اطلاعات دارویی FDA (حقایق داروهای ژنریک)", en: "FDA — Generic Drug Facts & Bioequivalence" }, url: "https://www.fda.gov/drugs/generic-drugs/generic-drug-facts", type: "docs" },
      ],
      visual: "none",
    },
    {
      id: "pharma-antibiotics-biologics",
      title: { fa: "آنتی‌بیوتیک‌ها، مقاومت میکروبی و داروهای زیستی (-mab)", en: "Antibiotic Stewardship & Targeted Biologics (-mab)" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چرا آنتی‌بیوتیک روی ویروس اثر ندارد، مقاومت آنتی‌بیوتیکی چطور تهدید جهانی شده و نسل جدید داروهای نقطه‌زن مثل آنتی‌بادی‌های مونوکلونال چطور عمل می‌کنند.",
        en: "See why antibiotics fail against viruses, how antimicrobial stewardship protects future medicine, and how precision monoclonal antibodies work.",
      },
      topics: ["Antibiotic Resistance", "Antimicrobial Stewardship", "Monoclonal Antibody", "Bacteriophage Therapy"],
      skills: [
        { fa: "تشخیص اصول مصرف مسئولانهٔ آنتی‌بیوتیک و آشنایی با پسوندهای داروهای زیستی", en: "Practice responsible antibiotic awareness and recognize biologic drug suffixes" },
      ],
      resources: [
        { title: { fa: "سازمان جهانی بهداشت — مقاومت ضدمیکروبی (AMR)", en: "WHO — Antimicrobial Resistance Fact Sheet" }, url: "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance", type: "docs" },
      ],
      visual: "immune-response",
    },
  ],
};
