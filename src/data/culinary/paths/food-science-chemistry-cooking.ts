/**
 * DATA FILE — Culinary Path 03: Food Science & Chemistry of Cooking (5 stages).
 * Consumed by: src/data/culinary/paths/index.ts
 */
import type { LearningPath } from "../../schema";

export const foodScienceChemistryCookingPath: LearningPath = {
  slug: "food-science-chemistry-cooking",
  icon: "flask-conical",
  accent: "violet",
  title: {
    fa: "علم غذا: شیمی پروتئین، نشاسته، چربی و بافت",
    en: "Food Science: Chemistry of Proteins, Starches, Fats & Texture",
  },
  tagline: {
    fa: "«چرایی» مولکولی پشت هر اتفاق در قابلمه: چرا تخم‌مرغ عسلی می‌شود، نان در یخچال بیات می‌شود و بادمجان روغن می‌کشد",
    en: "Discover the molecular 'why' behind every pot: egg coagulation thresholds, starch staling, pH control, and crystal size",
  },
  description: {
    fa: "آشپزخانه در واقع آزمایشگاه شیمی و فیزیک روزمره است. این مسیر با زبان ساده و کاربردی نشان می‌دهد چگونه دناتوره‌شدن پروتئین، ژلاتینی‌شدن نشاسته، اسمز، pH و کنترل بلورها، کیفیت نهایی غذا را دقیق و قابل‌پیش‌بینی می‌کنند.",
    en: "Every kitchen is a soft-matter chemistry lab. Learn in plain language how protein denaturation, collagen hydrolysis, starch behavior, osmosis, pH tuning, and crystal control turn cooking into predictable craft.",
  },
  level: "intermediate",
  totalDuration: { fa: "۷ تا ۹ هفته", en: "7–9 weeks" },
  roles: [
    { fa: "پژوهشگر و توسعه‌دهندهٔ محصول غذایی (R&D Chef)", en: "Culinary R&D & Test Kitchen Cook" },
    { fa: "علاقه‌مند جدی به علم غذا و گاسترونومی", en: "Food Science Enthusiast" },
    { fa: "مربی و نویسندهٔ تخصصی آشپزی", en: "Culinary Science Writer" },
  ],
  stages: [
    {
      id: "protein-denaturation-eggs-meat",
      title: { fa: "پروتئین‌ها: دناتوره‌شدن، انعقاد تخم‌مرغ و آبداری گوشت", en: "Proteins: Denaturation, Egg Thresholds & Meat Juiciness" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "درک اختلاف دمایی ۶۲ تا ۶۸ درجه در سفیده و زردهٔ تخم‌مرغ و علت فشرده‌شدن رشته‌های میوزین و اکتین در گوشت بیش‌پخته.",
        en: "Map exact protein folding temperatures—from silky 63°C eggs and custards to preventing actin moisture squeeze-out in lean poultry and steak.",
      },
      topics: ["Denaturation", "Coagulation", "Carryover Moisture Loss", "Enzymatic Tenderizing", "Milk Protein Coagulation"],
      skills: [
        { fa: "پخت تخم‌مرغ، کاستارد و کرم‌کارامل لطیف بدون دَلَمه‌شدن و آب‌انداختن", en: "Cook custards, scrambled eggs, and poached yolks silky without curdling" },
        { fa: "استفادهٔ کنترل‌شده از آنزیم‌های کیوی و آناناس برای تردکردن گوشت بدون له‌شدن", en: "Time fruit-enzyme marinades precisely so meat tenderizes without turning pasty" },
      ],
      resources: [
        {
          title: { fa: "دورهٔ علم و آشپزی دانشگاه هاروارد — HarvardX", en: "Science & Cooking: Chemistry — HarvardX" },
          url: "https://www.edx.org/learn/food-science/harvard-university-science-cooking-from-haute-cuisine-to-soft-matter-science-chemistry",
          type: "course",
        },
      ],
      visual: "maillard-heat-zones",
    },
    {
      id: "collagen-gelatin-slow-science",
      title: { fa: "کلاژن، ژلاتین و فیزیک پخت تحت فشار", en: "Collagen Hydrolysis, Gelatin & Pressure Cooking" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چگونه بافت همبند سفت با زمان، رطوبت و دمای ۷۰–۱۲۱ درجه به ژلاتین مخملی تبدیل می‌شود و چرا زودپز این فرآیند را ۴ برابر سریع‌تر می‌کند.",
        en: "Explore how tough collagen unwinds into lush gelatin across braises, bone stocks, and 121°C pressure cookers while avoiding rapid-vent drying.",
      },
      topics: ["Collagen Hydrolysis", "Pressure Cooking Science", "Mouthfeel", "Braising", "Demi-Glace"],
      skills: [
        { fa: "تشخیص برش‌های کم‌کلاژن (پخت سریع) از پرکلاژن (آرام‌پز یا زودپز)", en: "Match low-collagen cuts to rapid cooking and high-collagen cuts to moist low-and-slow" },
        { fa: "بهره‌گیری از رهاسازی طبیعی فشار در زودپز برای حفظ آبداری گوشت", en: "Use natural pressure release so meat juices stay inside muscle fibers" },
      ],
      resources: [
        {
          title: { fa: "علم زودپز و انتقال گرما — Serious Eats", en: "How Pressure Cookers Actually Work — Serious Eats" },
          url: "https://www.seriouseats.com/how-pressure-cookers-work",
          type: "docs",
        },
      ],
      visual: "food-safety-danger-zone",
    },
    {
      id: "starches-gelatinization-retrogradation",
      title: { fa: "نشاسته‌ها: ژلاتینی‌شدن، بیات‌شدن نان و پخت برنج", en: "Starches: Gelatinization, Staling & Grain Textures" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "رفتار آمیلوز و آمیلوپکتین را در پخت سیب‌زمینی، سس‌ها، ریزوتو و چلو می‌شناسید و می‌فهمید چرا یخچال نان را ظرف یک شب بیات می‌کند.",
        en: "Understand amylose vs amylopectin across rice, potatoes, and thickeners—and why fridge temperatures speed up starch retrogradation (staling) sixfold.",
      },
      topics: ["Starch Gelatinization", "Starch Retrogradation", "Slurry", "Roux", "Chelow"],
      skills: [
        { fa: "نگهداری اصولی نان (دمای اتاق یا فریزر، نه یخچال) و احیای نان بیات با حرارت", en: "Store bread properly to prevent staling and refresh crusts via heat" },
        { fa: "انتخاب سیب‌زمینی آردی یا مومی برای پوره، سرخ‌کردنی ترد یا سالاد", en: "Control starch release for fluffy mash, crispy fries, or creamy risotto" },
      ],
      resources: [
        {
          title: { fa: "علم سیب‌زمینی و نشاسته — Serious Eats", en: "Food Lab Science of Starches — Serious Eats" },
          url: "https://www.seriouseats.com/the-food-lab-5118015",
          type: "docs",
        },
      ],
      visual: "gluten-hydration-fermentation",
    },
    {
      id: "ph-osmosis-enzymatic-reactions",
      title: { fa: "کنترل pH، اسمز، قهوه‌ای‌شدن آنزیمی و پکتین", en: "pH Control, Osmosis, Enzymatic Browning & Pectin" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "اثر شگفت‌انگیز یک پینچ جوش‌شیرین بر نرمی نخود و سرعت مایارد، اثر اسید بر سفت‌ماندن حبوبات و ژل‌شدن مربا، و نقش اسمز در بادمجان و مرینیت.",
        en: "Harness alkalinity (baking soda for velvety chickpeas and bouncy ramen), acidity (pectin jam setting, blocking apple browning), and osmosis in salting and macerating.",
      },
      topics: ["pH in Cooking", "Osmosis in Cooking", "Enzymatic Browning", "Pectin Gelation", "Water Activity"],
      skills: [
        { fa: "تنظیم pH آب پخت برای هوموس ابریشمی، حبوبات نرم و نودل کشسان", en: "Adjust cooking-water pH for silky hummus, tender beans, and springy alkaline noodles" },
        { fa: "بستن طبیعی مربا با تعادل پکتین، اسید و شکر بدون ژلاتین اضافه", en: "Set fruit preserves cleanly by balancing native pectin, sugar, and lemon acid" },
      ],
      resources: [
        {
          title: { fa: "نقش pH در آشپزی و قهوه‌ای‌شدن — Serious Eats", en: "Baking Soda, pH & Browning Science" },
          url: "https://www.seriouseats.com/what-is-maillard-reaction-cooking-science",
          type: "docs",
        },
      ],
      visual: "salt-fat-acid-heat",
    },
    {
      id: "fats-crystals-sugar-chocolate-icecream",
      title: { fa: "چربی‌ها و کنترل بلور: کرهٔ فندقی، شکر اینورت و بستنی", en: "Fats & Crystallization: Brown Butter, Invert Sugar & Ice Cream" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "تفاوت نقطهٔ دود روغن‌ها، علم کرهٔ تصفیه‌شده و فندقی، جلوگیری از شکرک‌زدن شربت و کنترل اندازهٔ بلور یخ و کرهٔ کاکائو را می‌آموزید.",
        en: "Control crystal geometry across glossy tempered chocolate, grain-free syrups via invert sugar, velvety small-crystal ice cream, and nutty brown butter.",
      },
      topics: ["Crystallization Control", "Invert Sugar", "Clarified Butter", "Beurre Noisette", "Tempering Chocolate"],
      skills: [
        { fa: "پخت شربت باقلوا و کارامل شفاف با صفر درصد شکرک‌زدن", en: "Cook crystal-free syrups, jams, and caramel using invert sugar principles" },
        { fa: "ساخت بستنی خانگی کرمی و بدون تکهٔ یخ با مدیریت چربی و هیدروکلوئید", en: "Formulate scoopable, ultra-creamy ice cream and sorbets without icy grit" },
      ],
      resources: [
        {
          title: { fa: "مبانی علمی بلورسازی شکلات و بستنی — Modernist Cuisine", en: "Food Science Insights — Modernist Cuisine" },
          url: "https://modernistcuisine.com/mc/articles/",
          type: "docs",
        },
      ],
      visual: "emulsion-stability",
    },
  ],
};
