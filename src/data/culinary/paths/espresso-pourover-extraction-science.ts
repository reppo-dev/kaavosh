/**
 * DATA FILE — Culinary Path 07: Espresso, Pour-Over & Extraction Science (5 stages).
 * Consumed by: src/data/culinary/paths/index.ts
 */
import type { LearningPath } from "../../schema";

export const espressoPouroverExtractionSciencePath: LearningPath = {
  slug: "espresso-pourover-extraction-science",
  icon: "coffee",
  accent: "cyan",
  title: {
    fa: "علم عصاره‌گیری: دم‌آوری دمی، اسپرسو و کالیبراسیون طعم",
    en: "Extraction Science: Pour-Over, Espresso & Sensory Dial-In",
  },
  tagline: {
    fa: "برای همیشه با قهوهٔ ترش، تلخ یا آبکی خداحافظی کنید: تسلط بر EY%، TDS، آسیاب، پاک‌پرپ، آب و میکروفوم",
    en: "End sour, bitter, or hollow cups forever: master extraction yield, TDS, burr grind size, puck prep, water chemistry, and silky microfoam",
  },
  description: {
    fa: "چه با یک V60 ساده در خانه دم کنید و چه پشت دستگاه اسپرسوی ۹ بار بایستید، فیزیک عصاره‌گیری یکی است. این مسیر نقشهٔ کامل کنترل متغیرها، عیب‌یابی آنی طعم و بهینه‌سازی شیمی آب را به زبان ساده آموزش می‌دهد.",
    en: "Whether brewing a $10 V60 at home or pulling shots on a commercial espresso bar, extraction physics are identical. Master the Brewing Control Chart, one-variable dial-in, channeling fixes, and water chemistry.",
  },
  level: "all",
  totalDuration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
  roles: [
    { fa: "باریستای حرفه‌ای بار دمی و اسپرسو", en: "Head Barista (Espresso & Filter Bar)" },
    { fa: "باریستای خانگی دقیق و علمی", en: "Precision Home Barista" },
    { fa: "مربی کافه و کنترل کیفیت نوشیدنی", en: "Café Trainer & Beverage QC" },
  ],
  stages: [
    {
      id: "extraction-yield-tds-brewing-chart",
      title: { fa: "نقشهٔ عصاره‌گیری: تفکیک غلظت (TDS) از کیفیت عصاره‌گیری (EY%)", en: "The Extraction Map: Strength (TDS) vs Extraction Yield (EY%)" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "می‌فهمید چرا قهوهٔ رقیق می‌تواند تلخ و بیش‌عصاره‌گیری‌شده باشد و چطور با نسبت دم‌آوری و درجهٔ آسیاب دقیقاً روی نقطهٔ شیرین ۱۸ تا ۲۲٪ فرود بیایید.",
        en: "Separate cup strength (TDS) from extraction balance (18–22% EY), diagnose sour under-extraction vs dry bitter over-extraction, and weigh every brew with a scale.",
      },
      topics: ["Extraction Yield", "TDS in Coffee", "Under-Extraction", "Over-Extraction", "Brew Ratio"],
      skills: [
        { fa: "تشخیص فوری آندر (ترش/شور/کوتاه) از اور (تلخ/خشک/گس) در اولین جرعه", en: "Diagnose under-extraction vs over-extraction on the very first sip" },
        { fa: "استفاده از نسبت وزنی ثابت به‌جای قاشق و چشمی برای تکرارپذیری صددرصدی", en: "Use gram ratios and a timer to replicate your best cup every single morning" },
      ],
      resources: [
        {
          title: { fa: "قطب‌نمای قهوه — Barista Hustle Coffee Compass", en: "The Coffee Compass — Barista Hustle" },
          url: "https://www.baristahustle.com/app-archive-main/the-coffee-compass/",
          type: "interactive",
        },
      ],
      visual: "coffee-extraction-chart",
    },
    {
      id: "pourover-immersion-grinders-agitation",
      title: { fa: "دم‌آوری دمی و غوطه‌وری: V60، فرنچ‌پرس، ایروپرس، بلوم و تلاطم", en: "Pour-Over & Immersion: V60, French Press, AeroPress & Grind" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "مقایسهٔ پرکولیشن و ایمرشن، اهمیت حیاتی آسیاب برّ یکنواخت، کنترل بلومینگ ۴۵ ثانیه‌ای، مدیریت تلاطم و دم‌آوری کلدبرو در برابر فلش برو یخ.",
        en: "Compare percolation clarity against immersion body, see why uniform burr grinders beat blade choppers, control bloom and pour agitation, and brew vibrant Japanese flash-iced coffee.",
      },
      topics: ["Percolation vs Immersion", "Grind Distribution", "Bloom in Pour-Over", "Agitation in Brewing", "Cold Brew vs Flash Brew", "Bypass Brewing"],
      skills: [
        { fa: "دم‌کردن V60 شفاف و شیرین بدون گیرکردن فیلتر و بدون طعم گسی", en: "Brew clean, sweet V60 pour-overs without fines clogging or stalling" },
        { fa: "انتخاب هوشمندانه بین فرنچ‌پرس، موکاپات، جذوه، کلدبرو و فلش برو بر اساس دانه", en: "Pair each coffee roast and origin with its most flattering brew method" },
      ],
      resources: [
        {
          title: { fa: "راهنمای علمی دم‌آوری فیلتری — Coffee Ad Astra", en: "Physics of Filter Coffee — Jonathan Gagné" },
          url: "https://coffeeadastra.com/",
          type: "docs",
        },
      ],
      visual: "coffee-extraction-chart",
    },
    {
      id: "espresso-puck-prep-channeling-dialin",
      title: { fa: "اسپرسو از صفر تا کالیبراسیون: پاک‌پرپ، WDT، نسبت‌ها و چنلینگ", en: "Espresso Mastery: Puck Prep, WDT, Ratios & Fixing Channeling" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "تفاوت ریسترتو، نرماله و لونگو، ازبین‌بردن کلوخه با سوزن WDT، خواندن شات زیر پرتافیلتر نیکد و دایل‌این گام‌به‌گام بدون هدر دادن نیم‌کیلو قهوه.",
        en: "Eliminate clumps with WDT, read channeling cues on a bottomless portafilter, dial in by locking ratio before grind, and tune ristretto vs lungo for dark vs light roasts.",
      },
      topics: ["Dialing In", "Puck Prep & WDT", "Channeling", "Ristretto vs Lungo", "Pre-Infusion", "Pressure Profiling"],
      skills: [
        { fa: "تنظیم یک دانهٔ اسپرسوی جدید ظرف ۲ تا ۳ شات با تغییر تنها یک متغیر در هر بار", en: "Dial in a new espresso bean in 2–3 shots by changing one variable at a time" },
        { fa: "رفع سریع پاشش، چنلینگ و طعم هم‌زمان ترش-گس با بهبود پاک‌پرپ و پیش‌عصاره‌گیری", en: "Cure sour-and-bitter channeling shots through clean WDT, level tamping, and pre-infusion" },
      ],
      resources: [
        {
          title: { fa: "دستورالعمل دایل‌این اسپرسو — Barista Hustle", en: "Espresso Recipes & Dial-In — Barista Hustle" },
          url: "https://www.baristahustle.com/blog/espresso-recipes-putting-it-all-together/",
          type: "docs",
        },
      ],
      visual: "espresso-dial-in",
    },
    {
      id: "milk-science-microfoam-crema-moka-ibrik",
      title: { fa: "علم شیر و میکروفوم، کرما و روش‌های سنتی (موکاپات و جذوه)", en: "Milk Science, Microfoam, Crema & Classic Brewers (Moka / Ibrik)" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "شیمی پروتئین و لاکتوز شیر در دمای ۵۵–۶۵ درجه برای فوم براق لاته آرت، حقیقت دربارهٔ کرما، و ترفندهای طلایی شیرین‌شدن موکاپات و قهوهٔ ترک.",
        en: "Steam glossy wet-paint microfoam at 55–65°C without scorching whey proteins, understand crema stratification, and upgrade everyday moka pot and ibrik brews.",
      },
      topics: ["Microfoam", "Crema", "Moka Pot Mechanics", "Turkish Coffee (Ibrik)", "Body in Coffee"],
      skills: [
        { fa: "تولید میکروفوم ابریشمی و شیرین با تفکیک دقیق فاز هوادهی و گرداب‌سازی", en: "Texture glossy microfoam suitable for latte art by separating stretching from rolling" },
        { fa: "دم‌کردن موکاپات و قهوهٔ ترک شیرین بدون طعم سوختگی و گسی", en: "Brew sweet, non-scorched moka pot and Turkish ibrik coffee every time" },
      ],
      resources: [
        {
          title: { fa: "راهنمای علمی بخاردهی شیر — SCA", en: "Milk Chemistry & Steaming — SCA Resources" },
          url: "https://sca.coffee/research",
          type: "docs",
        },
      ],
      visual: "espresso-dial-in",
    },
    {
      id: "water-chemistry-tea-bridge",
      title: { fa: "شیمی آب (GH و KH) و پل به دنیای چای تخصصی و ماچا", en: "Water Chemistry (GH & KH) & Specialty Tea / Matcha Science" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چرا ۹۸٫۵٪ قهوه و ۹۹٪ چای آب است: تنظیم سختی منیزیم/کلسیم و بافر بی‌کربنات، و کاربرد دقیق دما در اکسیداسیون چای، گونگ‌فو و ماچا.",
        en: "Balance general hardness (Mg²⁺/Ca²⁺) and carbonate buffer (KH) so acids sparkle instead of going chalky, and apply the same extraction rigor to tea oxidation, gongfu, and matcha.",
      },
      topics: ["Water Hardness (GH)", "Water Alkalinity & Buffer", "Tea Oxidation", "Tea Brewing Temperature", "Gongfu Brewing", "Matcha Preparation"],
      skills: [
        { fa: "تشخیص و اصلاح آب بیش‌ازحد سخت یا پرقلیا برای جهش فوری کیفیت قهوه و چای خانگی", en: "Diagnose overly hard or overly alkaline tap water and fix chalky cups immediately" },
        { fa: "دم‌آوری بی‌گسی چای سبز، اولونگ، سیاه و ماچای کف‌دار با دمای دقیق", en: "Brew sweet, non-astringent green, oolong, black teas, and frothy ceremonial matcha" },
      ],
      resources: [
        {
          title: { fa: "استاندارد آب برای دم‌آوری قهوه — SCA Water Standards", en: "Water Quality Handbook — SCA" },
          url: "https://sca.coffee/research/coffee-standards",
          type: "docs",
        },
      ],
      visual: "coffee-extraction-chart",
    },
  ],
};
