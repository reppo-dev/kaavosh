/**
 * DATA FILE — Culinary Path 02: Flavor Architecture, Seasoning, Stocks & Sauces (5 stages).
 * Consumed by: src/data/culinary/paths/index.ts
 */
import type { LearningPath } from "../../schema";

export const flavorBuildingSaucesStocksPath: LearningPath = {
  slug: "flavor-building-sauces-stocks",
  icon: "soup",
  accent: "rose",
  title: {
    fa: "معماری طعم، ادویه‌شناسی، عصاره‌ها و سس‌های مادر",
    en: "Flavor Architecture, Seasoning, Stocks & Mother Sauces",
  },
  tagline: {
    fa: "چگونه یک غذای معمولی را با تعادل نمک، چربی، اسید، اومامی و سس‌های براق به سطح رستورانی برسانید",
    en: "Elevate everyday ingredients into restaurant-grade plates using seasoning balance, umami synergy, stocks, and glossy emulsions",
  },
  description: {
    fa: "طعم عالی تصادفی نیست؛ ترکیبی مهندسی‌شده از پنج مزه، بویایی پس‌بینی، عصاره‌های غنی از ژلاتین و سس‌های پایدار است. در این مسیر یاد می‌گیرید چطور بدون نگاه به دستور، غذا را بچشید و دقیقاً بفهمید چه چیزی کم دارد.",
    en: "Memorable flavor follows clear rules: layered seasoning, fat-soluble spice blooming, glutamate-nucleotide synergy, gelatinous stocks, and stable sauces. Learn to taste any pot and diagnose exactly what it needs.",
  },
  level: "all",
  totalDuration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
  roles: [
    { fa: "سس‌ساز (Saucier) و طراح منو", en: "Saucier & Menu Developer" },
    { fa: "آشپز حرفه‌ای و خالق دستورهای اصیل", en: "Recipe Developer" },
    { fa: "آشپز خانگی مسلط به طعم‌سازی", en: "Flavor-First Home Chef" },
  ],
  stages: [
    {
      id: "salt-fat-acid-heat-matrix",
      title: { fa: "ماتریس تعادل طعم: نمک، چربی، اسید و حرارت", en: "The Seasoning Matrix: Salt, Fat, Acid & Heat" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "نقش علمی هر چهار عنصر را در درک طعم می‌شناسید و تمرین می‌کنید چگونه یک سوپ یا خورشت تخت را با یک قاشق اسید یا نمک لایه‌لایه زنده کنید.",
        en: "Understand how salt amplifies aroma, fat carries volatiles, acid cuts richness, and heat builds textural contrast—and practice fixing flat dishes live.",
      },
      topics: ["Seasoning in Layers", "Acid Adjustment", "Taste vs Flavor", "Finishing Salt", "Dry Brining"],
      skills: [
        { fa: "تشخیص فوری کمبود نمک در برابر کمبود اسید یا چربی هنگام چشیدن غذا", en: "Diagnose whether a flat dish lacks salt, bright acid, or rounding fat" },
        { fa: "اجرای نمک‌سود خشک (Dry Brining) برای گوشت و مرغ آبدار با پوست ترد", en: "Apply dry brining overnight for seasoned interiors and crisp roasted skin" },
      ],
      resources: [
        {
          title: { fa: "مبانی نمک، چربی، اسید و حرارت — Salt Fat Acid Heat", en: "Salt, Fat, Acid, Heat Principles" },
          url: "https://www.saltfatacidheat.com/",
          type: "book",
        },
      ],
      visual: "salt-fat-acid-heat",
    },
    {
      id: "aromatics-spices-umami-synergy",
      title: { fa: "پایه‌های معطر، شکوفاسازی ادویه و هم‌افزایی اومامی", en: "Aromatic Bases, Spice Blooming & Umami Synergy" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "تفاوت میرپوآ، سوفریتو و تَدکا را می‌آموزید، ادویه‌های درسته را بو می‌دهید و با جفت‌کردن گلوتامات و نوکلئوتید، عمق اومامی غذاهای گوشتی و گیاهی را چندبرابر می‌کنید.",
        en: "Build mirepoix, sofrito, and sizzling tadka, dry-toast whole spices, and stack glutamate + nucleotide pairings for unmistakable umami depth.",
      },
      topics: ["Mirepoix", "Sofrito", "Blooming Spices", "Toasting Whole Spices", "Umami", "Glutamate Synergy"],
      skills: [
        { fa: "استخراج عطرهای چربی‌دوست ادویه بدون سوزاندن و تلخ‌کردن روغن", en: "Bloom whole and ground spices in warm fat without scorching" },
        { fa: "ساخت عمق طعمی قدرتمند در غذاهای گیاهی با قارچ، کومبو، میسو و رب گوجه", en: "Engineer deep savory richness in plant-based dishes using umami synergy" },
      ],
      resources: [
        {
          title: { fa: "علم اومامی و هم‌افزایی گلوتامات — Umami Information Center", en: "Science of Umami Synergy — Umami Info Center" },
          url: "https://www.umamiinfo.com/what/whatisumami/",
          type: "docs",
        },
      ],
      visual: "salt-fat-acid-heat",
    },
    {
      id: "stocks-broths-dashi-reductions",
      title: { fa: "عصاره‌های پایه: استاک استخوان، براث، داشی و تغلیظ", en: "Foundational Liquids: Stocks, Broths, Dashi & Reductions" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "یاد می‌گیرید چرا استاک بی‌نمک روی شعلهٔ شمعی پخته می‌شود تا شفاف و پرژلاتین بماند و چطور در ۱۵ دقیقه داشی ژاپنی بسازید.",
        en: "Simmer clear, gelatin-rich unsalted stocks, contrast them with seasoned broths, steep 15-minute Japanese dashi, and reduce liquids cleanly to nappe.",
      },
      topics: ["Stock", "Broth", "Dashi", "Reduction", "Nappe", "Bouquet Garni"],
      skills: [
        { fa: "تهیهٔ استاک مرغ و گوشت شفاف که در یخچال از ژلاتین طبیعی مثل ژله ببندد", en: "Produce crystal-clear gelatinous bone stocks that gel firmly when chilled" },
        { fa: "ساخت دمی‌گلاس سریع و تنظیم غلظت نَپه بدون اضافه‌کردن آرد اضافه", en: "Reduce stocks smoothly to glossy nappe consistency" },
      ],
      resources: [
        {
          title: { fa: "راهنمای علمی استاک و ژلاتین — Serious Eats", en: "Best Chicken Stock Science — Serious Eats" },
          url: "https://www.seriouseats.com/best-rich-easy-white-chicken-stock-recipe",
          type: "docs",
        },
      ],
      visual: "emulsion-stability",
    },
    {
      id: "emulsions-broken-sauce-rescue",
      title: { fa: "فیزیک امولسیون‌ها: مایونز، وینیگرت، هولندیز و نجات سس بریده", en: "Emulsion Physics: Vinaigrette, Mayo, Hollandaise & Rescue" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "مکانیزم امولسیفایرها (لسیتین، خردل، نشاستهٔ پاستا و پروتئین کره) را می‌بینید و یاد می‌گیرید هر سس بریده‌ای را ظرف یک دقیقه نجات دهید.",
        en: "Master how emulsifiers coat microscopic oil droplets in vinaigrettes, mayonnaise, hollandaise, and starchy pasta sauces—and how to rescue any split emulsion.",
      },
      topics: ["Emulsion", "Emulsifier", "Broken Sauce", "Vinaigrette", "Hollandaise", "Pasta Water Emulsion"],
      skills: [
        { fa: "ساخت وینیگرت غلیظ، مایونز خانگی و هولندیز ابریشمی بدون بریدن", en: "Build stable vinaigrettes, homemade mayo, and warm hollandaise reliably" },
        { fa: "نجات فوری سس بریده با بازسازی فاز آبی و هم‌زدن تدریجی", en: "Rescue split butter or yolk emulsions in 60 seconds using warm water or yolk" },
      ],
      resources: [
        {
          title: { fa: "هولندیز تضمینی و علم امولسیون — Serious Eats", en: "Foolproof Hollandaise & Emulsion Science" },
          url: "https://www.seriouseats.com/foolproof-2-minute-hollandaise-recipe",
          type: "docs",
        },
      ],
      visual: "emulsion-stability",
    },
    {
      id: "mother-sauces-pan-sauces-gastrique",
      title: { fa: "سس‌های مادر، سس‌های تابه‌ای سریع و گاستریک‌های ملس", en: "Mother Sauces, 5-Minute Pan Sauces & Gastriques" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "از بشامل و ولوته با روِ تفت‌داده تا سس‌های تابه‌ای سریع با فوند و مونته او بُر (کرهٔ سرد) را به سبک رستوران‌های مدرن اجرا می‌کنید.",
        en: "Put roux-thickened mother sauces, fond-based 5-minute pan sauces, cold-butter mounting (monte au beurre), and sweet-sour gastriques into daily rotation.",
      },
      topics: ["Mother Sauces", "Roux", "Béchamel", "Pan Sauce", "Monte au Beurre", "Gastrique"],
      skills: [
        { fa: "خلق سس تابه‌ای براق و مخملی در ۵ دقیقه زمان استراحت استیک یا مرغ", en: "Build glossy restaurant pan sauces from fond and cold butter in five minutes" },
        { fa: "انتخاب هوشمندانه بین رو، اسلاری نشاسته، تغلیظ یا امولسیون برای غلیظ‌کردن سس", en: "Choose intentionally between roux, slurry, reduction, or butter emulsion" },
      ],
      resources: [
        {
          title: { fa: "راهنمای کامل سس‌های تابه‌ای — Serious Eats", en: "How to Make a Classic Pan Sauce — Serious Eats" },
          url: "https://www.seriouseats.com/just-add-water-how-to-make-a-pan-sauce",
          type: "docs",
        },
      ],
      visual: "emulsion-stability",
    },
  ],
};
