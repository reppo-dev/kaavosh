/**
 * DATA FILE — Culinary Path 05: Fermentation, Koji, Preservation & Umami Craft (5 stages).
 * Consumed by: src/data/culinary/paths/index.ts
 */
import type { LearningPath } from "../../schema";

export const fermentationKojiPreservationPath: LearningPath = {
  slug: "fermentation-koji-preservation",
  icon: "clock",
  accent: "emerald",
  title: {
    fa: "تخمیر لاکتیکی، کوجی، میسو و نگهداری طبیعی غذا",
    en: "Fermentation, Koji, Preservation & Natural Umami",
  },
  tagline: {
    fa: "مهندسی ایمن زمان، نمک و میکروب‌های مفید: از خیارشور لاکتیکی و کیمچی تا کوجی، سرکهٔ طبیعی و درای ایج",
    en: "Safely harness time, salt, and beneficial microbes: from 2% lacto-pickles and kimchi to koji, natural vinegars, and dry aging",
  },
  description: {
    fa: "تخمیر قدیمی‌ترین روش حفظ غذا و مدرن‌ترین ابزار سرآشپزهای دنیا برای ساخت طعم‌های عمیق است. این مسیر با تکیه بر درصد وزنی نمک، pH و فعالیت آبی به شما یاد می‌دهد چطور بدون ترس و با ایمنی کامل در خانه تخمیر و عمل‌آوری کنید.",
    en: "Fermentation is both humanity's oldest preservation method and modern fine dining's favorite flavor engine. Grounded in salt percentages, pH, and water activity, this path teaches safe, delicious home fermentation from scratch.",
  },
  level: "intermediate",
  totalDuration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
  roles: [
    { fa: "متخصص تخمیر و لاردر (Fermentation & Pantry Chef)", en: "Fermentation & Larder Specialist" },
    { fa: "علاقه‌مند به غذاهای زنده و پروبیوتیک طبیعی", en: "Artisanal Home Fermenter" },
    { fa: "توسعه‌دهندهٔ سس‌ها و چاشنی‌های طبیعی", en: "Craft Condiment Maker" },
  ],
  stages: [
    {
      id: "lacto-fermentation-salt-math",
      title: { fa: "تخمیر لاکتیکی: ریاضی ۲٪ نمک، خیارشور، ساوئرکرات و کیمچی", en: "Lacto-Fermentation: 2% Salt Math, Kraut & Kimchi" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "یاد می‌گیرید چرا ۲ تا ۳٪ نمک نسبت به وزن کل و غوطه‌وری کامل زیر آب‌نمک، محیطی ایمن برای باکتری‌های لاکتوباسیلوس می‌سازد بدون نیاز به سرکه.",
        en: "Use precise 2–3% salt-by-weight ratios and airless submersion to turn cabbages, cucumbers, chilies, and garlic into crisp, tangy live ferments.",
      },
      topics: ["Lacto-Fermentation", "Kimchi Fermentation", "Osmosis in Cooking", "Quick Pickling", "Pickled Citrus & Preserved Lemons"],
      skills: [
        { fa: "تولید کیمچی، ساوئرکرات و ترشی‌های لاکتیکی ترد بدون کپک‌زدن", en: "Ferment crisp kimchi, sauerkraut, and lacto-pickles cleanly without mold" },
        { fa: "تشخیص تفاوت ترشی فوری سرکه‌ای از تخمیر زندهٔ لاکتیکی", en: "Choose intentionally between 30-minute vinegar quick pickles and multi-week lacto-ferments" },
      ],
      resources: [
        {
          title: { fa: "مبانی تخمیر خانگی — Sandor Katz / Wild Fermentation", en: "Wild Fermentation Guides — Sandor Katz" },
          url: "https://www.wildfermentation.com/",
          type: "book",
        },
      ],
      visual: "food-safety-danger-zone",
    },
    {
      id: "vinegars-kombucha-fermented-dairy",
      title: { fa: "تخمیر استیک و لبنی: مادر سرکه، کامبوچا، ماست و کشک", en: "Acetic & Dairy Ferments: Vinegars, Kombucha & Kashk" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "تفاوت تخمیر بی‌هوازی با تخمیر هوازیِ مادر سرکه و اسکوبی کامبوچا، و نقش تخمیر لبنی در ساخت ماست، دوغ و کشک سنتی.",
        en: "Contrast oxygen-loving Acetobacter (natural fruit vinegars and kombucha SCOBY) with lactic dairy cultures behind yogurt, cultured butter, and traditional kashk.",
      },
      topics: ["Vinegar Mother", "SCOBY", "Kashk & Fermented Dairy", "Milk Protein Coagulation", "Maceration"],
      skills: [
        { fa: "ساخت سرکه‌های میوه‌ای طبیعی و کامبوچای گازدار با کنترل تخمیر دوم", en: "Brew aromatic natural vinegars and sparkling second-ferment kombucha" },
        { fa: "رعایت اصول ایمنی و جوشاندن استاندارد فرآورده‌های لبنی تخمیری سنتی", en: "Handle and simmer traditional fermented dairy like kashk safely" },
      ],
      resources: [
        {
          title: { fa: "راهنمای تخمیر نوشیدنی‌ها و سرکه — Serious Eats", en: "Fermentation Fundamentals — Serious Eats" },
          url: "https://www.seriouseats.com/fermentation-5118007",
          type: "docs",
        },
      ],
      visual: "salt-fat-acid-heat",
    },
    {
      id: "koji-miso-shio-koji-garum",
      title: { fa: "دنیای کوجی: شیو-کوجی، میسو و گاروم‌های مدرن", en: "The World of Koji: Shio Koji, Miso & Modern Garums" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "آشنایی با قدرت آنزیمی کوجی (آمیلاز و پروتئاز) برای تبدیل حبوبات و قارچ به میسو، مرینیت جادویی شیو-کوجی و عصاره‌های گاروم سرشار از اومامی.",
        en: "Explore how Aspergillus oryzae enzymes unlock sweetness and intense savory amino acids in shio koji marinades, aged miso pastes, and innovative mushroom or meat garums.",
      },
      topics: ["Koji", "Miso", "Garum", "Umami", "Glutamate Synergy"],
      skills: [
        { fa: "استفاده از شیو-کوجی برای تردکردن و تشدید مایارد روی مرغ، ماهی و سبزیجات", en: "Use shio koji to tenderize proteins and supercharge golden browning" },
        { fa: "انتخاب و به‌کارگیری انواع میسو سفید و قرمز در سس‌ها، سوپ‌ها و حتی دسرها", en: "Deploy sweet white miso and robust red miso cleanly without boiling off aroma" },
      ],
      resources: [
        {
          title: { fa: "راهنمای علمی کوجی و تخمیر نوما — Noma Projects", en: "Koji & Fermentation Principles — Noma Guide" },
          url: "https://nomaprojects.com/",
          type: "book",
        },
      ],
      visual: "salt-fat-acid-heat",
    },
    {
      id: "curing-smoking-dry-aging",
      title: { fa: "عمل‌آوری پروتئین: کیورینگ، دودی‌کردن گرم و سرد و درای ایج", en: "Protein Craft: Curing, Hot/Cold Smoking & Dry Aging" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "یاد می‌گیرید چگونه نمک، شکر، جریان هوا و دودِ تمیز آبی‌رنگ، فعالیت آبی را کاهش داده و ماهی گراولاکس، بریسکت دودی و گوشت کهنه‌سازی‌شده می‌سازند.",
        en: "Combine salt-sugar cures, clean thin blue smoke, and controlled humidity to craft silky salmon gravlax, tender smoked meats, and deeply flavored dry-aged cuts.",
      },
      topics: ["Curing", "Hot vs Cold Smoking", "Dry Aging", "Water Activity", "Char & Smoke Balance"],
      skills: [
        { fa: "تهیهٔ سالمون گراولاکس خانگی در ۳۶ ساعت با تعادل دقیق نمک و شکر", en: "Cure silky homemade salmon gravlax safely in your refrigerator" },
        { fa: "تمیزدادن دود معطر آبی‌رنگ از دود سفید تلخ و مدیریت دمای دودی گرم در برابر سرد", en: "Produce clean blue smoke and respect strict safety boundaries of cold smoking" },
      ],
      resources: [
        {
          title: { fa: "علم دودی‌کردن و باربیکیو — AmazingRibs", en: "Woodsmoke & Curing Science — AmazingRibs" },
          url: "https://amazingribs.com/more-technique-and-science/grill-and-smoker-setup-and-firing/science-of-wood-and-smoke/",
          type: "docs",
        },
      ],
      visual: "maillard-heat-zones",
    },
    {
      id: "preservation-safety-botulism-water-activity",
      title: { fa: "ایمنی نگهداری: فعالیت آبی، pH زیر ۴٫۶ و پیشگیری از بوتولیسم", en: "Preservation Safety: Water Activity, pH < 4.6 & Botulism" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "مرزهای غیرقابل‌مصالحهٔ ایمنی در کنسروسازی، روغن‌های طعم‌دار (سیر در روغن) و ترشی‌ها تا هر محصول خانگی ۱۰۰٪ ایمن باشد.",
        en: "Master non-negotiable preservation science—water activity (<0.85), pH (<4.6), refrigeration rules for garlic-in-oil, and pressure canning vs boiling-water baths.",
      },
      topics: ["Botulism Safety", "Water Activity", "Danger Zone", "Pasteurization", "Vacuum Sealing & Freeze Quality"],
      skills: [
        { fa: "تشخیص غذاهای پرخطر بی‌هوازی و پیشگیری قطعی از سم بی‌بوی بوتولیسم", en: "Identify anaerobic low-acid risks and eliminate botulism hazards completely" },
        { fa: "انتخاب درست بین یخچال، فریزر وکیوم، اسیدی‌کردن یا زودپز کنسروسازی", en: "Match every food to the right preservation barrier (acid, cold, aw, or pressure)" },
      ],
      resources: [
        {
          title: { fa: "مرکز ملی نگهداری ایمن غذای خانگی — NCHFP", en: "National Center for Home Food Preservation" },
          url: "https://nchfp.uga.edu/",
          type: "docs",
        },
      ],
      visual: "food-safety-danger-zone",
    },
  ],
};
