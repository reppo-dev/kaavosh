/**
 * DATA FILE — Culinary Path 06: Specialty Coffee Origins, Processing, Roasting & Cupping (5 stages).
 * Consumed by: src/data/culinary/paths/index.ts
 */
import type { LearningPath } from "../../schema";

export const specialtyCoffeeOriginsRoastingPath: LearningPath = {
  slug: "specialty-coffee-origins-roasting",
  icon: "bean",
  accent: "amber",
  title: {
    fa: "قهوهٔ تخصصی: از مزرعه و فرآوری تا علم رُست و کاپینگ",
    en: "Specialty Coffee: Origins, Processing, Roasting & Sensory",
  },
  tagline: {
    fa: "بفهمید پشت برچسب یک بسته قهوهٔ تخصصی چه می‌گذرد: ارتفاع، فرآوری شسته و عسلی، ترک اول، DTR و چرخ طعم",
    en: "Decode every specialty coffee bag: elevation, washed vs natural vs anaerobic processing, first crack, DTR, and sensory cupping",
  },
  description: {
    fa: "پیش از آنکه حتی یک قطره آب روی قهوه بریزید، بیش از ۷۰٪ شخصیت فنجان در مزرعه، ایستگاه فرآوری و درام رُستر ساخته شده است. این مسیر شما را از تفاوت عربیکا و روبوستا تا خواندن منحنی رُست و برگزاری جلسهٔ کاپینگ همراهی می‌کند.",
    en: "Over 70% of what ends up in your cup is shaped before water ever touches ground coffee—through agronomy, processing, and roast development. Follow the seed from high-altitude farms to cupping spoons.",
  },
  level: "beginner",
  totalDuration: { fa: "۵ تا ۷ هفته", en: "5–7 weeks" },
  roles: [
    { fa: "باریستای تخصصی و خریدار آگاه قهوه", en: "Specialty Barista & Coffee Buyer" },
    { fa: "دستیار رُستر و کنترل کیفیت (QC)", en: "Roastery QC & Apprentice Roaster" },
    { fa: "علاقه‌مند جدی به دنیای قهوهٔ موج سوم", en: "Third-Wave Home Coffee Enthusiast" },
  ],
  stages: [
    {
      id: "botany-terroir-specialty-standards",
      title: { fa: "گیاه‌شناسی، عربیکا و روبوستا، تروآر و استاندارد اسپشالتی", en: "Botany, Arabica vs Robusta, Terroir & Specialty Grading" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "یاد می‌گیرید چرا ارتفاع مزرعه چگالی و قند دانه را بالا می‌برد، تفاوت تک‌خاستگاه با بلند چیست و امتیاز ۸۰+ انجمن SCA چه معنایی دارد.",
        en: "Compare Arabica and Robusta genetics, see how high elevation builds denser sweeter seeds, and learn what SCA 80+ specialty grading and single-origin traceability mean.",
      },
      topics: ["Arabica vs Robusta", "Specialty Coffee", "Single Origin", "Terroir in Coffee", "Bean Density & Roast"],
      skills: [
        { fa: "خواندن دقیق اطلاعات روی بستهٔ قهوه و انتخاب دانه مطابق ذائقهٔ شخصی", en: "Read any specialty coffee bag label and pick beans matched to your flavor preference" },
        { fa: "پیش‌بینی رفتار دانه در آسیاب و دم‌آوری بر اساس ارتفاع و چگالی", en: "Anticipate grind resistance and brew temperature needs from elevation and density" },
      ],
      resources: [
        {
          title: { fa: "استانداردها و پژوهش‌های انجمن قهوهٔ تخصصی — SCA", en: "Coffee Standards & Research — SCA" },
          url: "https://sca.coffee/research",
          type: "docs",
        },
      ],
      visual: "coffee-roast-curve",
    },
    {
      id: "post-harvest-processing-methods",
      title: { fa: "فرآوری پس از برداشت: شسته، طبیعی، عسلی و بی‌هوازی", en: "Post-Harvest Processing: Washed, Natural, Honey & Anaerobic" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "می‌بینید چگونه جداکردن یا نگه‌داشتن لایهٔ میوه‌ای گیلاس قهوه طعم فنجان را از شفافیت مرکباتی به شیرینی مربایی و نت‌های استوایی تغییر می‌دهد.",
        en: "See how removing or drying fruit mucilage shifts the cup from sparkling washed clarity to jammy natural berry body and experimental anaerobic aromatics.",
      },
      topics: ["Washed Process", "Natural Process", "Honey Process", "Anaerobic Fermentation Coffee", "Refractometer & Brix"],
      skills: [
        { fa: "تشخیص امضای طعمی فرآوری شسته در برابر طبیعی و عسلی در فنجان", en: "Taste and identify washed clarity versus natural fruitiness and honey balance" },
        { fa: "تنظیم دمای آب و آسیاب متناسب با حلال‌پذیری بالای قهوه‌های بی‌هوازی و نچرال", en: "Adjust brew recipes for high-solubility anaerobic and natural lots" },
      ],
      resources: [
        {
          title: { fa: "راهنمای علمی فرآوری قهوه — Barista Hustle", en: "Coffee Processing Guides — Barista Hustle" },
          url: "https://www.baristahustle.com/blog/",
          type: "docs",
        },
      ],
      visual: "coffee-roast-curve",
    },
    {
      id: "roasting-chemistry-cracks-ror-dtr",
      title: { fa: "شیمی رُست قهوه: فاز خشک‌کردن، مایارد، ترک اول، RoR و DTR", en: "Roasting Science: Drying, Maillard, First Crack, RoR & DTR" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "سفر ۱۲ دقیقه‌ای دانهٔ سبز تا قهوه‌ای را روی منحنی دما و نرخ صعود (RoR) می‌بینید و عیوب رُست (خام، Baked و سوخته) را تشخیص می‌دهید.",
        en: "Trace the 10–12 minute roast curve across drying, Maillard browning, first crack, declining RoR, and DTR—and learn how underdeveloped, baked, and scorched defects taste.",
      },
      topics: ["First Crack", "Second Crack", "Development Time Ratio", "Rate of Rise", "Maillard Reaction"],
      skills: [
        { fa: "خواندن نمودار رُست و فهم تفاوت پروفایل فیلتر (لایت) با اسپرسو (مدیوم)", en: "Interpret roast temperature and RoR curves for filter vs espresso profiles" },
        { fa: "تشخیص طعم رُست نارس (علفی/بادام‌زمینی خام) از رُست Baked (تخت و نانی)", en: "Identify grassy underdeveloped beans versus flat baked roasts in the cup" },
      ],
      resources: [
        {
          title: { fa: "اصول نرخ صعود (RoR) و رُست — Scott Rao", en: "Coffee Roasting & RoR Fundamentals — Scott Rao" },
          url: "https://www.scottrao.com/blog",
          type: "docs",
        },
      ],
      visual: "coffee-roast-curve",
    },
    {
      id: "degassing-storage-solubility",
      title: { fa: "گاززدایی، نگهداری دانه و حلال‌پذیری در فنجان", en: "Degassing, Freshness Storage & Bean Solubility" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چرا قهوهٔ «دیروز رُست‌شده» همیشه بهترین نیست، چطور دانه را از اکسیژن و رطوبت حفظ یا به‌درستی فریز کنید، و حلال‌پذیری چگونه دستور دم را عوض می‌کند.",
        en: "Understand why beans need degassing rest after roasting, how to freeze single doses cleanly without condensation, and why solubility governs grind and temperature.",
      },
      topics: ["Degassing", "Solubility in Coffee", "Bean Density & Roast", "Vacuum Sealing & Freeze Quality"],
      skills: [
        { fa: "تعیین پنجرهٔ طلایی مصرف پس از رُست برای دمی (۵–۳۰ روز) و اسپرسو (۱۰–۴۰ روز)", en: "Rest light and medium roasts to their peak degassing window before brewing" },
        { fa: "نگهداری بدون افت عطر و جلوگیری از اکسیداسیون سریع سابهٔ ازپیش آسیاب‌شده", en: "Protect aromatics from oxygen, light, and moisture—and grind right before brewing" },
      ],
      resources: [
        {
          title: { fa: "علم گاززدایی و نگهداری قهوه — James Hoffmann / Barista Hustle", en: "Degassing & Storage Science — Barista Hustle" },
          url: "https://www.baristahustle.com/blog/",
          type: "docs",
        },
      ],
      visual: "coffee-extraction-chart",
    },
    {
      id: "cupping-flavor-wheel-palate-calibration",
      title: { fa: "کاپینگ استاندارد، چرخ طعم SCA و تربیت کام حسی", en: "Standardized Cupping, SCA Flavor Wheel & Palate Training" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "برگزاری کاپینگ خانگی با دو یا سه قهوهٔ مختلف، تفکیک اسیدیتهٔ مطلوب از ترشی، استفاده از چرخ طعم و شناخت بویایی پس‌بینی.",
        en: "Run side-by-side home cuppings, navigate the SCA Flavor Wheel from center to rim, separate juicy acidity from sourness, and train retronasal aroma recall.",
      },
      topics: ["Cupping", "Flavor Wheel", "Acidity in Coffee", "Retronasal Olfaction", "Supertasters & Palate Calibration"],
      skills: [
        { fa: "اجرای یک جلسهٔ کاپینگ استاندارد و ارزیابی شفافیت، شیرینی، اسیدیته و پس‌مزه", en: "Host a proper comparative cupping and evaluate sweetness, acidity, body, and finish" },
        { fa: "توصیف دقیق طعم‌ها با چرخ طعم به‌جای عبارات مبهم «خوب» یا «تلخ»", en: "Articulate concrete sensory descriptors using the SCA Flavor Wheel" },
      ],
      resources: [
        {
          title: { fa: "چرخ طعم رسمی انجمن قهوهٔ تخصصی — SCA", en: "Coffee Taster's Flavor Wheel — SCA" },
          url: "https://sca.coffee/research/coffee-tasters-flavor-wheel",
          type: "interactive",
        },
      ],
      visual: "coffee-extraction-chart",
    },
  ],
};
