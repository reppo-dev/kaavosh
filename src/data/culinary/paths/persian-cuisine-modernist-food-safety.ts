/**
 * DATA FILE — Culinary Path 08: Persian Culinary Craft, Modernist Techniques & Food Safety (5 stages).
 * Consumed by: src/data/culinary/paths/index.ts
 */
import type { LearningPath } from "../../schema";

export const persianCuisineModernistFoodSafetyPath: LearningPath = {
  slug: "persian-cuisine-modernist-food-safety",
  icon: "chef-hat",
  accent: "emerald",
  title: {
    fa: "آشپزی اصیل ایرانی، تکنیک‌های مدرن و ایمنی غذایی",
    en: "Persian Culinary Mastery, Modernist Craft & Food Safety",
  },
  tagline: {
    fa: "از علم ته‌دیگ، چلو، زعفران و جاافتادن خورشت تا سو-وید، هیدروکلوئیدها و استانداردهای HACCP",
    en: "Unite Iranian culinary classics (tahdig, chelow, saffron, khoresh) with modernist precision (sous vide, hydrocolloids) and HACCP food safety",
  },
  description: {
    fa: "این مسیر پل میان اصالت آشپزی ایرانی و جهان (پلو، خورشت، ادویه، ریزوتو و تکنیک‌های آسیایی) با ابزارهای مدرن آشپزخانهٔ علمی (سو-وید، آگار، زانتان، زودپز، اجاق القایی) و قوانین طلایی ایمنی مواد غذایی است.",
    en: "Bridge the deep craft of Persian and global cuisines—crispy tahdig, blooming saffron, slow khoresh, risotto, and wok techniques—with modernist tools (sous vide, fluid gels, pressure cookers) and rock-solid food safety.",
  },
  level: "intermediate",
  totalDuration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
  roles: [
    { fa: "سرآشپز خلاق آشپزی معاصر ایرانی و فیوژن", en: "Contemporary Persian & Fusion Chef" },
    { fa: "مدیر آشپزخانه و ناظر کیفیت و ایمنی غذا", en: "Kitchen Manager & Food Safety Lead" },
    { fa: "پژوهشگر آشپزی علمی و مدرن خانگی", en: "Modernist Home Cook" },
  ],
  stages: [
    {
      id: "persian-rice-tahdig-saffron-physics",
      title: { fa: "فیزیک پلو ایرانی: چلو، کته، ته‌دیگ طلایی و دم‌کردن زعفران", en: "Persian Rice Physics: Chelow, Kateh, Tahdig & Saffron Blooming" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "شیمی نشاسته در خیساندن با نمک، آبکش دقیق برای قدکشیدن دانه‌ها، مدیریت حرارت رسانشی برای ته‌دیگ یکنواخت و استخراج حداکثری رنگ و عطر زعفران با یخ.",
        en: "Master salted soaking, parboiling timing, steam vents, steady conductive heat for shattering saffron tahdig, and ice-cube blooming for peak crocin and safranal extraction.",
      },
      topics: ["Tahdig", "Chelow", "Kateh", "Saffron Blooming", "Clarified Butter"],
      skills: [
        { fa: "پخت چلو قدکشیده و دانه-جدا با ته‌دیگ طلاییِ یکدست در هر بار", en: "Produce elongated, fluffy chelow with a golden, even tahdig reliably" },
        { fa: "استخراج حداکثر رنگ و عطر زعفران بدون جوشاندن و هدررفتن ترکیبات فرّار", en: "Bloom saffron over ice or 75°C water for vivid color and intense floral aroma" },
      ],
      resources: [
        {
          title: { fa: "علم پخت برنج و ته‌دیگ — Serious Eats", en: "Persian Tahdig & Rice Science — Serious Eats" },
          url: "https://www.seriouseats.com/tahdig-persian-crunchy-rice-5189678",
          type: "docs",
        },
      ],
      visual: "maillard-heat-zones",
    },
    {
      id: "khoresh-advieh-global-techniques",
      title: { fa: "هنر خورشت، ادویه‌های ایرانی و تکنیک‌های طلایی جهان", en: "Khoresh Alchemy, Advieh & Signature World Techniques" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "راز «جاافتادن» و روغن‌انداختن خورشت، تعادل اسیدهای میوه‌ای (لیمو عمانی، غوره، انار)، ترکیب ادویهٔ پلو و قیاس آن با مانتکاتورای ریزوتو، ولوتینگ چینی و نیکستامالیزاسیون.",
        en: "Master slow khoresh emulsification and dried-lime/pomegranate balance, build aromatic advieh blends, and cross-pollinate with Italian mantecatura, Chinese velveting, and Mexican mole.",
      },
      topics: ["Khoresh", "Advieh", "Flavor Pairing Principles", "Risotto Mantecatura", "Velveting", "Nixtamalization"],
      skills: [
        { fa: "جاانداختن قورمه‌سبزی و فسنجان با تعادل دقیق چربی، اسید و تلخی مطلوب", en: "Simmer cohesive, glossy khoresh balancing fruit acids, herbs, and roasted nuts" },
        { fa: "به‌کارگیری تکنیک‌های اصیل ایتالیایی و شرق آسیا در آشپزی روزمره", en: "Apply al dente pasta emulsions, velveting, and two-zone grilling fluently" },
      ],
      resources: [
        {
          title: { fa: "راهنمای تکنیک‌های کلاسیک آشپزی جهان — Serious Eats", en: "Global Cooking Techniques — Serious Eats" },
          url: "https://www.seriouseats.com/techniques-5118012",
          type: "docs",
        },
      ],
      visual: "salt-fat-acid-heat",
    },
    {
      id: "sous-vide-induction-cast-iron-craft",
      title: { fa: "تجهیزات دقیق: سو-وید، اجاق القایی، زودپز و سیزنینگ چدن", en: "Precision Gear: Sous Vide, Induction, Pressure & Cast Iron" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "پخت در حمام آب کنترل‌شده تا ۰٫۱ درجه، بازده و کنترل آنی القایی، آب‌بندی (سیزنینگ) چدن و فولاد کربنی برای نچسبی مادام‌العمر.",
        en: "Unlock 0.1°C sous vide water baths, instant induction control, rapid pressure-cooker stocks, and polymerized seasoning on carbon steel and cast iron.",
      },
      topics: ["Sous Vide", "Induction vs Gas Heat", "Pressure Cooking Science", "Cast Iron & Carbon Steel Seasoning", "French Brigade System"],
      skills: [
        { fa: "اجرای پخت سو-وید + سیر سریع برای مرغ، استیک و سبزیجات با دقت آزمایشگاهی", en: "Combine sous vide precision with high-heat searing for foolproof proteins" },
        { fa: "آب‌بندی و نگهداری مادام‌العمر تابه‌های چدنی و فولاد کربنی بدون چسبندگی", en: "Season and restore cast iron and carbon steel into glassy naturally nonstick pans" },
      ],
      resources: [
        {
          title: { fa: "راهنمای علمی سو-وید — Douglas Baldwin", en: "A Practical Guide to Sous Vide Cooking — Douglas Baldwin" },
          url: "https://douglasbaldwin.com/sous-vide.html",
          type: "docs",
        },
      ],
      visual: "food-safety-danger-zone",
    },
    {
      id: "modernist-hydrocolloids-gels-foams",
      title: { fa: "آشپزی مدرن کاربردی: هیدروکلوئیدها، ژل سیال، شفاف‌سازی و فوم", en: "Practical Modernist Craft: Hydrocolloids, Fluid Gels & Foams" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "کاربرد روزمره و غیرنمایشی ابزارهای مدرن: ۰٫۱۵٪ زانتان برای سس نبریده، ژل سیال براق با آگار، شفاف‌سازی عصارهٔ گوجه و اسپومای سبک.",
        en: "Use modernist ingredients purposefully: 0.15% xanthan to stabilize dressings, glossy agar fluid gels, crystal-clear freeze-thaw clarifications, and airy siphon espumas.",
      },
      topics: ["Hydrocolloids", "Agar-Agar vs Gelatin", "Xanthan Gum", "Fluid Gel", "Clarification (Consommé & Agar)", "Culinary Foams & Espuma"],
      skills: [
        { fa: "ساخت ژل سیال براق، سس‌های پایدار با زانتان و آبمیوه‌های شفاف‌شده در خانه", en: "Craft smooth agar fluid gels, xanthan-stabilized sauces, and clarified broths" },
        { fa: "انتخاب دقیق بین ژلاتین حیوانی و آگار گیاهی بر اساس دمای سرو و بافت هدف", en: "Choose gelatin vs agar-agar cleanly based on serving heat and desired melt" },
      ],
      resources: [
        {
          title: { fa: "مرجع علمی هیدروکلوئیدها — Modernist Pantry / Khymos", en: "Texture: A Hydrocolloid Recipe Collection — Khymos" },
          url: "https://blog.khymos.org/recipe-collection/",
          type: "book",
        },
      ],
      visual: "emulsion-stability",
    },
    {
      id: "food-safety-haccp-pasteurization-allergens",
      title: { fa: "ایمنی غذایی حرفه‌ای: منطقهٔ خطر، پاستوریزاسیون، HACCP و آلرژن‌ها", en: "Pro Food Safety: Danger Zone, Pasteurization, HACCP & Allergens" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "یادگیری منحنی دما-زمان پاستوریزاسیون، قانون دو ساعت (سم مقاوم برنج مانده)، یخ‌زدایی ایمن، جلوگیری از آلودگی متقاطع و مدیریت آلرژن‌ها.",
        en: "Apply USDA/FSIS pasteurization curves, the two-hour chilling rule (preventing Bacillus cereus in rice), safe thawing, cross-contamination barriers, and allergen discipline.",
      },
      topics: ["Danger Zone", "Pasteurization", "Two-Hour Rule", "Cross-Contamination", "Safe Thawing Methods", "HACCP", "Food Allergen Controls"],
      skills: [
        { fa: "پخت، سردکردن، یخ‌زدایی و نگهداری هر نوع غذا با استاندارد ایمنی رستوران‌های معتبر", en: "Cook, rapidly chill, thaw, and store food to commercial HACCP safety standards" },
        { fa: "طراحی ایمن میز کار برای مهمانان دارای حساسیت غذایی بدون انتقال متقاطع", en: "Prevent allergen and raw-protein cross-contamination across shared kitchen tools" },
      ],
      resources: [
        {
          title: { fa: "جدول دماهای ایمن و پاستوریزاسیون — USDA FSIS", en: "Safe Minimum Internal Temperature Chart — USDA FSIS" },
          url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart",
          type: "docs",
        },
      ],
      visual: "food-safety-danger-zone",
    },
  ],
};
