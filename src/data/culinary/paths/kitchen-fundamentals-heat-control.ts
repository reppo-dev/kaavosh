/**
 * DATA FILE — Culinary Path 01: Kitchen Fundamentals, Knife Skills & Heat Control (5 stages).
 * Consumed by: src/data/culinary/paths/index.ts
 */
import type { LearningPath } from "../../schema";

export const kitchenFundamentalsHeatControlPath: LearningPath = {
  slug: "kitchen-fundamentals-heat-control",
  icon: "flame",
  accent: "amber",
  title: {
    fa: "اصول آشپزخانه، مهارت چاقو و کنترل حرارت",
    en: "Kitchen Fundamentals, Knife Skills & Heat Control",
  },
  tagline: {
    fa: "آشپزی بدون وابستگی به دستور: چگونه گرما، زمان و تیغه را مثل یک آشپز حرفه‌ای رام کنید",
    en: "Cook intuitively without clinging to recipes: master heat transfer, mise en place, and clean knife control",
  },
  description: {
    fa: "بیشتر خطاهای آشپزی خانگی از «ندانستن دستور» نیست، از مدیریت نادرست حرارت و آماده‌سازی است. این مسیر از چیدمان پیش از پخت و گرفتن چاقو تا فیزیک واکنش مایارد و مدیریت دوگانهٔ گرمای خشک و مرطوب را گام‌به‌گام آموزش می‌دهد.",
    en: "Most home-cooking frustrations stem from heat control and workflow, not bad recipes. This path takes you from mise en place and safe knife grips through Maillard browning, dry vs moist heat, and pan-level precision.",
  },
  level: "beginner",
  totalDuration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
  roles: [
    { fa: "آشپز خانگی مستقل و بدون وابستگی به دستور", en: "Confident Recipe-Free Home Cook" },
    { fa: "کمک‌آشپز ایستگاه آماده‌سازی (Prep Cook)", en: "Prep & Line Cook" },
    { fa: "تولیدکنندهٔ محتوای آموزش آشپزی", en: "Culinary Educator & Creator" },
  ],
  stages: [
    {
      id: "mise-en-place-knife-ergonomics",
      title: { fa: "میزان‌پلاس، ارگونومی چاقو و برش‌های یکنواخت", en: "Mise en Place, Knife Ergonomics & Uniform Cuts" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "قبل از روشن‌کردن شعله، نظم میز کار و نحوهٔ ایمن گرفتن چاقو (پینچ گریپ و دست پنجه‌ای) را یاد می‌گیرید تا مواد هم‌اندازه خرد شوند و هم‌زمان بپزند.",
        en: "Build calm pre-heat staging (mise en place) and master the pinch grip, claw hand, honing vs sharpening, and uniform cuts so everything cooks at the exact same rate.",
      },
      topics: ["Mise en Place", "Pinch Grip", "Claw Grip", "Julienne", "Brunoise", "Honing vs Sharpening"],
      skills: [
        { fa: "خردکردن سریع، ایمن و هم‌اندازهٔ پیاز، هویج و سبزیجات بدون فشار به مچ", en: "Dice aromatics and julienne vegetables evenly and safely without wrist strain" },
        { fa: "تشخیص زمان نیاز چاقو به مسقل‌زدن در برابر سنگ چاقوتیزکنی", en: "Tell instantly when a knife needs quick honing versus whetstone sharpening" },
      ],
      resources: [
        {
          title: { fa: "راهنمای جامع مهارت چاقو — Serious Eats", en: "Knife Skills Fundamentals — Serious Eats" },
          url: "https://www.seriouseats.com/knife-skills-5118014",
          type: "docs",
        },
        {
          title: { fa: "اصول میزان‌پلاس و نظم آشپزخانه — America's Test Kitchen", en: "Mise en Place & Kitchen Workflow — ATK" },
          url: "https://www.americastestkitchen.com/articles",
          type: "docs",
        },
      ],
      visual: "none",
    },
    {
      id: "heat-transfer-cookware-physics",
      title: { fa: "فیزیک انتقال حرارت، جرم حرارتی و انتخاب ظروف", en: "Heat Transfer Physics, Thermal Mass & Cookware" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تفاوت رسانش، همرفت و تابش را می‌بینید و می‌فهمید چرا تابهٔ استیل فوند می‌سازد، چدن افت دما نمی‌دهد و نقطهٔ دود روغن مرز طعم و تلخی است.",
        en: "Compare conduction, convection, and infrared radiation, and learn why stainless steel builds fond, cast iron holds thermal mass, and oil smoke points matter.",
      },
      topics: ["Conduction", "Convection", "Radiation Heat", "Thermal Mass", "Smoke Point"],
      skills: [
        { fa: "انتخاب ظرف و روغن مناسب برای هر تکنیک (سیرکردن، سوته، آرام‌پز و فر)", en: "Pair the right pan material and fat with searing, sautéing, roasting, or simmering" },
        { fa: "پیش‌گرم‌کردن اصولی تابه و جلوگیری از چسبیدن گوشت و ماهی به استیل", en: "Preheat stainless and carbon steel properly so proteins release cleanly" },
      ],
      resources: [
        {
          title: { fa: "راهنمای انتخاب تابه و جرم حرارتی — Serious Eats", en: "Cookware Heat & Thermal Mass Guide — Serious Eats" },
          url: "https://www.seriouseats.com/equipment-5117985",
          type: "docs",
        },
      ],
      visual: "maillard-heat-zones",
    },
    {
      id: "dry-heat-maillard-caramelization",
      title: { fa: "حرارت خشک: واکنش مایارد، کاراملی‌شدن و رُست", en: "Dry Heat: Maillard Browning, Caramelization & Roasting" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "می‌آموزید چرا رطوبت سطحی مانع برشته‌شدن بالای ۱۰۰ درجه است و چگونه با خشک‌کردن سطح، شلوغ‌نکردن تابه و کنترل دما، طلایی‌شدن عمیق بسازید.",
        en: "See why surface moisture caps pans at 100°C and how patting dry, spacing ingredients, and managing heat unlock golden Maillard crusts and roasted sweetness.",
      },
      topics: ["Maillard Reaction", "Caramelization", "Searing", "Roasting", "Sautéing", "Wok Hei"],
      skills: [
        { fa: "ایجاد پوستهٔ طلایی و ترد روی استیک، مرغ و سبزیجات بدون آب‌انداختن", en: "Sear meats and roast vegetables with deep browning instead of steaming" },
        { fa: "تمیزدادن مرز طلایی‌شدن معطر از سوختن تلخ در پیاز، سیر و فوند", en: "Judge mahogany browning versus bitter pyrolysis on onions, garlic, and fond" },
      ],
      resources: [
        {
          title: { fa: "مبانی علمی واکنش مایارد — Serious Eats", en: "An Introduction to the Maillard Reaction — Serious Eats" },
          url: "https://www.seriouseats.com/what-is-maillard-reaction-cooking-science",
          type: "docs",
        },
      ],
      visual: "maillard-heat-zones",
    },
    {
      id: "moist-heat-braising-poaching-blanching",
      title: { fa: "حرارت مرطوب: بلانچ، پوچینگ، سیمر و آرام‌پز ترکیبی", en: "Moist Heat: Blanching, Poaching, Simmering & Braising" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "دمای دقیق آب از ۷۵ درجه (پوچ ماهی و تخم‌مرغ) تا ۹۰ درجه (بریزینگ گوشت‌های سفت) و شوک یخ سبزیجات را یاد می‌گیرید.",
        en: "Master water temperature bands from 75°C poaching for delicate fish and eggs to 90°C braising for collagen-rich cuts, plus blanching and ice-shocking greens.",
      },
      topics: ["Poaching", "Simmering", "Braising", "Stewing", "Blanching", "Shocking"],
      skills: [
        { fa: "تبدیل برش‌های ارزان و سفت گوشت به خورشت و ماهیچهٔ کاملاً نرم و ژلاتینی", en: "Transform tough shoulder and shank cuts into meltingly tender braises" },
        { fa: "حفظ رنگ سبز زمردی و بافت ترد سبزیجات با بلانچ و شوک یخ", en: "Lock vibrant color and crisp bite into green vegetables via blanching and shocking" },
      ],
      resources: [
        {
          title: { fa: "تکنیک‌های بریزینگ و آرام‌پز — Harvard Science & Cooking", en: "Heat & Phase Transitions — Harvard Science & Cooking" },
          url: "https://www.edx.org/learn/food-science/harvard-university-science-cooking-from-haute-cuisine-to-soft-matter-science-chemistry",
          type: "course",
        },
      ],
      visual: "food-safety-danger-zone",
    },
    {
      id: "precision-finish-reverse-sear-carryover",
      title: { fa: "پخت دقیق: سیر معکوس، پخت پس‌ماند و استراحت گوشت", en: "Precision Finishing: Reverse Sear, Carryover & Resting" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "با ترکیب دماسنج فوری، محاسبهٔ پخت پس‌ماند و استراحت‌دادن گوشت، هر بار بدون بریدن و حدس‌زدن به بافت آبدار دقیق می‌رسید.",
        en: "Combine instant-read thermometers, carryover temperature math, reverse searing, and proper resting so thick roasts and steaks come out juicy edge-to-edge every time.",
      },
      topics: ["Reverse Sear", "Carryover Cooking", "Resting Meat", "Internal Temperature Probes", "Fond"],
      skills: [
        { fa: "پخت استیک و مرغ بدون خشک‌شدن و بدون نیاز به تکیه بر تایمرهای نادقیق", en: "Hit exact doneness on steaks and poultry using core temperature rather than timers" },
        { fa: "استفاده از زمان استراحت گوشت برای ساخت یک سس تابه‌ای سریع با فوند", en: "Turn resting time and skillet fond into a glossy 5-minute pan sauce" },
      ],
      resources: [
        {
          title: { fa: "تکنیک سیر معکوس — Serious Eats", en: "How to Reverse Sear a Steak — Serious Eats" },
          url: "https://www.seriouseats.com/reverse-seared-steak-recipe",
          type: "docs",
        },
      ],
      visual: "food-safety-danger-zone",
    },
  ],
};
