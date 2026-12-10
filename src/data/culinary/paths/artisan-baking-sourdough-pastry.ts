/**
 * DATA FILE — Culinary Path 04: Artisan Baking, Sourdough & Pastry Science (5 stages).
 * Consumed by: src/data/culinary/paths/index.ts
 */
import type { LearningPath } from "../../schema";

export const artisanBakingSourdoughPastryPath: LearningPath = {
  slug: "artisan-baking-sourdough-pastry",
  icon: "wheat",
  accent: "amber",
  title: {
    fa: "نانوایی حرفه‌ای، خمیرترش، لمینیت و قنادی",
    en: "Artisan Baking, Sourdough, Lamination & Pastry",
  },
  tagline: {
    fa: "از درصد نانوایی و ساخت خمیرترش زنده تا مغز حفره‌دار، کروسان لایه‌ای و شکلات تمپرشده",
    en: "Go from baker's percentages and living sourdough starters to lacy open crumb, flaky croissants, and mirror-gloss chocolate",
  },
  description: {
    fa: "نانوایی و قنادی ترکیبی جادویی از دقت ریاضی و شهود لمسی است. با یادگیری درصد نانوایی، هیدراتاسیون، شبکهٔ گلوتن و کنترل دمای تخمیر، به‌جای کپی‌کردن دستورها، خمیر را «می‌خوانید» و خودتان فرمول می‌سازید.",
    en: "Baking blends mathematical ratios with tactile intuition. Once you grasp baker's percentages, hydration, gluten elasticity, leavening chemistry, and fermentation temperature, you read dough directly instead of guessing.",
  },
  level: "all",
  totalDuration: { fa: "۸ تا ۱۰ هفته", en: "8–10 weeks" },
  roles: [
    { fa: "نانوای نان‌های آرتیزان و خمیرترش", en: "Artisan & Sourdough Baker" },
    { fa: "قناد و پتیسیر (Pastry Chef)", en: "Pastry Cook / Pâtissier" },
    { fa: "نانوای خانگی حرفه‌ای", en: "Serious Home Baker" },
  ],
  stages: [
    {
      id: "bakers-percentages-hydration-gluten",
      title: { fa: "درصد نانوایی، هیدراتاسیون، اتولیز و شبکهٔ گلوتن", en: "Baker's Percentages, Hydration, Autolyse & Gluten" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "یاد می‌گیرید هر دستور نان را به درصد وزنی تبدیل کنید، تفاوت آرد قوی و ضعیف را بشناسید و با اتولیز و تست پنجره، کشسانی گلوتن را بسنجید.",
        en: "Convert any recipe into baker's percentages, scale cleanly by weight, hydrate flour via autolyse, and verify gluten strength with the windowpane test.",
      },
      topics: ["Baker's Percentage", "Hydration", "Gluten Network", "Autolyse", "Windowpane Test"],
      skills: [
        { fa: "طراحی و مقیاس‌دهی دقیق فرمول نان با ترازوی دیجیتال بدون پیمانهٔ حجمی", en: "Formulate and scale bread doughs by gram weight with zero cup-measure errors" },
        { fa: "مدیریت خمیرهای پُرهیدراتاسیون (۷۵٪+) با تاکردن‌های آرام به‌جای ورز سخت", en: "Develop high-hydration doughs smoothly using coil folds and autolyse" },
      ],
      resources: [
        {
          title: { fa: "راهنمای درصد نانوایی — King Arthur Baking", en: "Baker's Percentage Guide — King Arthur Baking" },
          url: "https://www.kingarthurbaking.com/pro/reference/bakers-percentage",
          type: "docs",
        },
      ],
      visual: "gluten-hydration-fermentation",
    },
    {
      id: "sourdough-starter-bulk-cold-retard",
      title: { fa: "خمیرترش زنده، لِوَن، تخمیر اولیه و تخمیر سرد", en: "Living Sourdough Starter, Levain, Bulk & Cold Retard" },
      duration: { fa: "۲ تا ۳ هفته", en: "2–3 weeks" },
      summary: {
        fa: "کشت استارتر وحشی، کنترل دمای خمیر در بالک (تخمیر اولیه) و استفاده از تخمیر سرد ۱۲ تا ۱۸ ساعته در یخچال برای طعم پیچیده و پوستهٔ تاول‌دار.",
        en: "Cultivate a vigorous wild starter, judge bulk fermentation by rise and dough temperature, and harness overnight cold retardation for deep flavor and blistered crusts.",
      },
      topics: ["Sourdough Starter", "Levain", "Bulk Fermentation", "Proofing", "Cold Retardation"],
      skills: [
        { fa: "نگهداری و احیای استارتر سالم و زمان‌بندی اوج فعالیت لِوَن", en: "Maintain a resilient starter and hit peak levain vigor consistently" },
        { fa: "تشخیص دقیق زمان پایان بالک و پروفینگ بدون تکیه کورکورانه بر ساعت", en: "Read dough jiggle, rise percentage, and poke-test spring accurately" },
      ],
      resources: [
        {
          title: { fa: "راهنمای کامل نان خمیرترش — The Perfect Loaf", en: "Sourdough Baking Guides — The Perfect Loaf" },
          url: "https://www.theperfectloaf.com/guides/",
          type: "roadmap",
        },
      ],
      visual: "gluten-hydration-fermentation",
    },
    {
      id: "shaping-scoring-steam-oven-spring",
      title: { fa: "فرم‌دهی، تیغ‌زدن، بخار فر و خواندن مغز نان", en: "Shaping, Scoring, Steam & Reading Crumb Structure" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "ایجاد کشش سطحی هنگام فرم‌دهی، تیغ‌زدن با زاویهٔ ۴۵ درجه، حبس بخار در قابلمهٔ چدنی یا سنگ پخت و عیب‌یابی مغز نان پس از برش.",
        en: "Build taut surface tension, score cleanly with a lame, trap oven steam for towering oven spring, and diagnose crumb structure like a head baker.",
      },
      topics: ["Scoring", "Oven Spring", "Crumb Structure", "Thermal Mass", "Starch Retrogradation"],
      skills: [
        { fa: "ایجاد پوستهٔ طلایی ترد با «گوش نان» برجسته در فر خانگی", en: "Achieve crisp blistered crusts and dramatic ears in an ordinary home oven" },
        { fa: "تشخیص آندرپروف از اورپروف تنها با نگاه به حفره‌های مغز نان", en: "Diagnose under-proofed tunneling versus over-proofed flat loaves from the crumb" },
      ],
      resources: [
        {
          title: { fa: "آموزش تیغ‌زدن و بخار نان — King Arthur Baking", en: "Scoring Bread Dough — King Arthur Baking" },
          url: "https://www.kingarthurbaking.com/blog/2017/08/04/scoring-bread-dough",
          type: "docs",
        },
      ],
      visual: "gluten-hydration-fermentation",
    },
    {
      id: "cakes-leavening-pastry-lamination",
      title: { fa: "شیمی کیک، مرنگ، خمیر شو و لمینیت کروسان", en: "Cake Chemistry, Meringues, Choux & Croissant Lamination" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "تفاوت بیکینگ‌پودر و جوش‌شیرین، روش کرم‌زدن کره و شکر، سه سبک مرنگ، پف بخاری خمیر شو و کنترل دمای کره در لمینیت هزارلا و کروسان.",
        en: "Master chemical vs mechanical leavening, cool-butter creaming, French/Swiss/Italian meringues, hollow steam-puffed choux, and cold-butter lamination.",
      },
      topics: ["Baking Powder vs Soda", "Creaming Method", "Meringue", "Choux Pastry", "Lamination", "Shortening & Fat Coating"],
      skills: [
        { fa: "پخت کیک‌های لطیف و پای‌های ترد با کنترل دقیق تشکیل گلوتن و هوادهی", en: "Bake tender crumb cakes and flaky pie crusts by curbing excess gluten" },
        { fa: "اجرای خمیر شو توخالی و لایه‌سازی تمیز کره در خمیر هزارلا و کروسان", en: "Pipe hollow crisp choux puffs and laminate clean butter layers without melting" },
      ],
      resources: [
        {
          title: { fa: "تفاوت بیکینگ‌پودر و جوش‌شیرین — Serious Eats", en: "Baking Powder vs Baking Soda — Serious Eats" },
          url: "https://www.seriouseats.com/cookie-science-baking-powder-vs-baking-soda",
          type: "docs",
        },
      ],
      visual: "maillard-heat-zones",
    },
    {
      id: "chocolate-tempering-ganache-sugar-stages",
      title: { fa: "قنادی دقیق: تمپرکردن شکلات، گاناش و مراحل قوام شکر", en: "Precision Pastry: Tempering Chocolate, Ganache & Sugar Stages" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "منحنی دمایی بلور Form V در شکلات واقعی، نسبت‌های امولسیون گاناش و شیمی قوام شربت از توپ نرم تا کارامل و جلوگیری از شکرک.",
        en: "Guide cocoa butter into shiny snap-crisp Form V temper, build silky ratios of ganache emulsion, and hit exact candy syrup stages without crystallization.",
      },
      topics: ["Tempering Chocolate", "Ganache", "Sugar Syrup Stages", "Invert Sugar", "Beurre Noisette"],
      skills: [
        { fa: "تمپرکردن شکلات تلخ و شیری به روش سیدینگ (Seeding) با براقیت آینه‌ای", en: "Temper couverture chocolate reliably via seeding for shine and clean snap" },
        { fa: "ساخت گاناش بدون بریدن و کارامل عمیق بدون شکرک‌زدن", en: "Emulsify silky ganache and cook smooth caramel without grainy recrystallization" },
      ],
      resources: [
        {
          title: { fa: "راهنمای علمی تمپرکردن شکلات — Serious Eats", en: "The Food Lab Guide to Tempering Chocolate" },
          url: "https://www.seriouseats.com/the-food-lab-best-way-to-temper-chocolate",
          type: "docs",
        },
      ],
      visual: "emulsion-stability",
    },
  ],
};
