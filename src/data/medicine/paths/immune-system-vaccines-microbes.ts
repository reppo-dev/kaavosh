import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Medicine Learning Path 4/8: Immunity, Infections, Vaccines & Microbiome.
 * Consumed by: src/data/medicine/paths/index.ts & /domains/medicine/paths/[slug].
 */
export const immuneSystemVaccinesMicrobesPath: LearningPath = {
  slug: "immune-system-vaccines-microbes",
  icon: "shield-plus",
  accent: "emerald",
  title: {
    fa: "سیستم ایمنی، عفونت‌ها، واکسن‌ها و دنیای میکروبیوم",
    en: "Immunity, Infections, Vaccines & the Human Microbiome",
  },
  tagline: {
    fa: "چطور ایمنی ذاتی و اکتسابی، سلول‌های T و B، آنتی‌بادی‌ها و واکسن‌ها از بدن محافظت می‌کنند",
    en: "How innate & adaptive defenses, T/B cells, antibodies, vaccines, and gut microbes work together",
  },
  description: {
    fa: "سیستم ایمنی دومین شبکهٔ پیچیدهٔ بدن بعد از مغز است. در این مسیر بدون حفظ کردن نام‌های خشک، می‌فهمید التهاب، آلرژی، خودایمنی، واکسن‌های mRNA، ایمنی جمعی و میکروبیوم روده چگونه عمل می‌کنند.",
    en: "The immune system rivals the brain in complexity. Learn how inflammation, allergies, autoimmunity, mRNA vaccines, herd immunity, and gut microbes operate in plain language.",
  },
  level: "all",
  totalDuration: { fa: "۴ تا ۵ هفته", en: "4–5 weeks" },
  roles: [
    { fa: "علاقه‌مند ایمنی‌شناسی و سلامت", en: "Immunology & Health Learner" },
    { fa: "والدین و مراقبان آگاه", en: "Informed Parent / Caregiver" },
    { fa: "دانشجوی علوم زیستی", en: "Life-Sciences Student" },
  ],
  stages: [
    {
      id: "immune-innate-inflammation",
      title: { fa: "خط دفاع اول: ایمنی ذاتی، التهاب حاد و سایتوکاین‌ها", en: "First Responders: Innate Immunity & Inflammation" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "آشنایی با سدهای فیزیکی، نوتروفیل‌ها و سایتوکاین‌ها و درک مرز میان التهاب حادِ ترمیم‌کننده و طوفان سایتوکاینی یا التهاب مزمن خاموش.",
        en: "Meet skin barriers, neutrophils, and cytokines—and learn the line between healing acute inflammation and harmful chronic inflammation or cytokine storms.",
      },
      topics: ["Innate Immunity", "Inflammation", "Cytokine", "Cytokine Storm", "Sepsis"],
      skills: [
        { fa: "تشخیص علت تب و بدن‌درد هنگام عفونت و شناخت زنگ‌های خطر سپسیس", en: "Understand why cytokines cause fever/aches and recognize sepsis red flags" },
      ],
      resources: [
        { title: { fa: "NIAID (NIH) — مرور سیستم ایمنی انسان", en: "NIAID (NIH) — Overview of the Immune System" }, url: "https://www.niaid.nih.gov/research/immune-system-overview", type: "docs" },
      ],
      visual: "immune-response",
    },
    {
      id: "immune-adaptive-memory",
      title: { fa: "ایمنی اکتسابی: آنتی‌ژن، آنتی‌بادی، سلول B و سلول T", en: "Adaptive Immunity: Antigens, Antibodies, T & B Cells" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چرا در مواجههٔ اول چند روز طول می‌کشد تا سیستم ایمنی پیروز شود، اما در مواجههٔ دوم سلول‌های خاطره‌ای در چند ساعت مهاجم را خنثی می‌کنند.",
        en: "See why primary immune responses take days to ramp up whereas memory B- and T-cells stop repeat invaders within hours.",
      },
      topics: ["Adaptive Immunity", "Antigen", "Antibody (IgM/IgG)", "B-Cell", "T-Cell"],
      skills: [
        { fa: "توضیح تفاوت نقش آنتی‌بادی (خارج سلول) و سلول T کشنده (داخل سلول آلوده)", en: "Contrast extracellular antibodies with intracellular killer T-cell defense" },
      ],
      resources: [
        { title: { fa: "جامعهٔ ایمنی‌شناسی بریتانیا — راهنمای مصور ایمنی", en: "British Society for Immunology — BiteSized Immunology" }, url: "https://www.immunology.org/public-information/bitesized-immunology", type: "docs" },
      ],
      visual: "immune-response",
    },
    {
      id: "immune-vaccines-epidemiology",
      title: { fa: "واکسن‌ها، R0، ایمنی جمعی و زئونوزها", en: "Vaccines, R0, Herd Immunity & Outbreak Math" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تفاوت واکسن‌های زیرواحدی و mRNA، معنی واقعی دورهٔ کمون و عدد تکثیر پایه (R0) و نحوهٔ شکل‌گیری ایمنی جمعی.",
        en: "Compare subunit and mRNA vaccines, decode incubation periods and R0, and see how herd immunity protects vulnerable neighbors.",
      },
      topics: ["Vaccine (mRNA vs Subunit)", "Herd Immunity", "R0", "Incubation Period", "Zoonosis"],
      skills: [
        { fa: "تفکیک دقیق تفاوت آندمیک، اپیدمی و پاندمی در اخبار سلامت", en: "Accurately distinguish endemic, epidemic, and pandemic in health news" },
      ],
      resources: [
        { title: { fa: "سازمان جهانی بهداشت — واکسن‌ها چطور عمل می‌کنند؟", en: "WHO — How Do Vaccines Work?" }, url: "https://www.who.int/news-room/feature-stories/detail/how-do-vaccines-work", type: "docs" },
      ],
      visual: "clinical-trial-funnel",
    },
    {
      id: "immune-allergy-autoimmune",
      title: { fa: "وقتی ایمنی اشتباه می‌زند: آلرژی، آنافیلاکسی و خودایمنی", en: "Misfires: Allergies, Anaphylaxis & Autoimmune Disease" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چرا بدن گاهی به گردهٔ بی‌ضرر واکنش شدید IgE نشان می‌دهد، چرا اپی‌نفرین نجات‌بخش آنافیلاکسی است و در بیماری‌های خودایمنی چه رخ می‌دهد.",
        en: "Understand IgE allergies, emergency anaphylaxis response with epinephrine, and loss of self-tolerance in autoimmune disorders.",
      },
      topics: ["Allergen & IgE", "Anaphylaxis", "Autoimmune Disease", "Monoclonal Antibody"],
      skills: [
        { fa: "شناخت علائم فوری آنافیلاکسی و تفاوت آن با حساسیت خفیف پوستی", en: "Recognize life-threatening anaphylaxis signs vs mild seasonal allergy" },
      ],
      resources: [
        { title: { fa: "NIAID — راهنمای آلرژی و بیماری‌های خودایمنی", en: "NIAID — Autoimmune Diseases Overview" }, url: "https://www.niaid.nih.gov/diseases-conditions/autoimmune-diseases", type: "docs" },
      ],
      visual: "none",
    },
    {
      id: "immune-microbiome-frontiers",
      title: { fa: "میکروبیوم روده، پیوند میکروبیوتا (FMT) و ایمونوتراپی CAR-T", en: "Gut Microbiome, FMT & Frontier Immunotherapies" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چگونه ۷۰ درصد سلول‌های ایمنی در حاشیهٔ روده با میکروبیوم تعامل دارند و چطور ایمونوتراپی‌های جدید مثل CAR-T و فاژدرمانی آیندهٔ درمان را می‌سازند.",
        en: "See how gut microbes educate immune cells and explore modern breakthroughs including FMT, bacteriophages, and CAR-T therapy.",
      },
      topics: ["Gut Microbiome", "Probiotics vs Prebiotics", "FMT", "CAR-T Cell Therapy"],
      skills: [
        { fa: "تفکیک پروبیوتیک از پری‌بیوتیک و پرهیز از ادعاهای شبه‌علمی «تقویت فوری ایمنی»", en: "Distinguish probiotics vs prebiotics and spot pseudo-science 'immune booster' hype" },
      ],
      resources: [
        { title: { fa: "مؤسسهٔ ملی سرطان (NCI) — سلول‌درمانی CAR-T", en: "NCI — CAR T-Cell Therapy Explained" }, url: "https://www.cancer.gov/about-cancer/treatment/research/car-t-cells", type: "docs" },
      ],
      visual: "none",
    },
  ],
};
