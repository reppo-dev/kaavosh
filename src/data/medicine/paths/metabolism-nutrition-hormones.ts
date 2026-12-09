import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Medicine Learning Path 6/8: Metabolism, Blood Sugar, Hormones & Nutrition Science.
 * Consumed by: src/data/medicine/paths/index.ts & /domains/medicine/paths/[slug].
 */
export const metabolismNutritionHormonesPath: LearningPath = {
  slug: "metabolism-nutrition-hormones",
  icon: "apple",
  accent: "amber",
  title: {
    fa: "متابولیسم، قند خون، هورمون‌ها و علم تغذیهٔ مبتنی بر شواهد",
    en: "Metabolism, Blood Sugar, Hormones & Nutrition Science",
  },
  tagline: {
    fa: "انسولین، مقاومت به انسولین، تیروئید، لپتین، GLP-1، فیبر، الکترولیت‌ها و میکروبیوم بدون مدهای رژیمی",
    en: "Insulin, thyroid, leptin, GLP-1, fiber, electrolytes & gut microbiome without fad-diet hype",
  },
  description: {
    fa: "به‌جای دنبال‌کردن رژیم‌های متضاد شبکه‌های اجتماعی، فیزیولوژی واقعی سوخت‌وساز، تنظیم قند خون، هورمون‌های گرسنگی و سیری، و نیازهای واقعی بدن به درشت‌مغذی‌ها و ریزمغذی‌ها را بیاموزید.",
    en: "Cut through conflicting diet trends by learning how insulin, glucagon, thyroid hormones, satiety signals, fiber, and micronutrients genuinely operate.",
  },
  level: "beginner",
  totalDuration: { fa: "۴ تا ۵ هفته", en: "4–5 weeks" },
  roles: [
    { fa: "علاقه‌مند تغذیهٔ علمی", en: "Evidence-Based Nutrition Learner" },
    { fa: "ورزشکار و مربی سلامت", en: "Athlete / Wellness Coach" },
    { fa: "فرد در مسیر پیشگیری متابولیک", en: "Metabolic Health Seeker" },
  ],
  stages: [
    {
      id: "metab-bmr-macros",
      title: { fa: "متابولیسم پایه (BMR)، درشت‌مغذی‌ها و تعادل انرژی", en: "BMR, Mitochondria & Macronutrient Balance" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "انرژی روزانه دقیقاً کجا مصرف می‌شود، نقش پروتئین، کربوهیدرات و چربی‌های سالم چیست و چرا رژیم‌های فوق‌کم‌کالری عضله را قربانی می‌کنند.",
        en: "Understand where daily calories actually go, how protein, carbs, and fats serve distinct roles, and how muscle mass anchors metabolic health.",
      },
      topics: ["Metabolism", "BMR", "Macronutrients", "Omega-3 Fatty Acids"],
      skills: [
        { fa: "ساختن بشقاب متعادل بر اساس پروتئین، فیبر و چربی‌های غیراشباع", en: "Build balanced meals combining protein, fiber, and unsaturated fats" },
      ],
      resources: [
        { title: { fa: "بشقاب تغذیهٔ سالم دانشکدهٔ سلامت هاروارد", en: "Harvard T.H. Chan — The Nutrition Source" }, url: "https://nutritionsource.hsph.harvard.edu/", type: "docs" },
      ],
      visual: "none",
    },
    {
      id: "metab-glucose-insulin",
      title: { fa: "منحنی قند خون، انسولین، گلوکاگون و مقاومت به انسولین", en: "Post-Meal Glucose Curves, Insulin & Insulin Resistance" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "ببینید یک وعدهٔ قند ساده چه جهش و سقوطی در خون می‌سازد و چطور فیبر، پروتئین و پیاده‌روی کوتاه پس از غذا منحنی قند را تخت و آرام می‌کنند.",
        en: "Compare sharp refined-sugar spikes against calm fiber-and-protein curves and learn how insulin resistance develops silently.",
      },
      topics: ["Insulin", "Glucagon", "Insulin Resistance", "Glycemic Index (GI)", "HbA1c"],
      skills: [
        { fa: "کاربرد ترکیب غذاها و تحرک بعد از وعده برای هموار کردن نوسان قند خون", en: "Use meal composition and post-meal movement to steady glucose curves" },
      ],
      resources: [
        { title: { fa: "NIDDK (NIH) — مقاومت به انسولین و پیش‌دیابت", en: "NIDDK — Insulin Resistance & Prediabetes" }, url: "https://www.niddk.nih.gov/health-information/diabetes/overview/what-is-diabetes/prediabetes-insulin-resistance", type: "docs" },
      ],
      visual: "glucose-insulin-curve",
    },
    {
      id: "metab-satiety-hormones",
      title: { fa: "هورمون‌های اشتها و متابولیسم: لپتین، گرلین، GLP-1 و تیروئید", en: "Appetite & Endocrine Signals: Leptin, Ghrelin, GLP-1 & Thyroid" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چرا اشتها فقط مسئلهٔ «اراده» نیست؛ شناخت شبکهٔ هورمونی گرسنگی، سیری، خواب و سرعت سوخت‌وساز تیروئید.",
        en: "See why hunger isn't pure willpower—understand leptin, ghrelin, incretin GLP-1, and thyroid T3/T4 regulation.",
      },
      topics: ["Leptin", "Ghrelin", "GLP-1", "Thyroid Hormones (T3/T4)", "TSH"],
      skills: [
        { fa: "تشخیص اثر کم‌خوابی و استرس بر افزایش گرلین و ولع غذایی", en: "Recognize how sleep debt shifts ghrelin and leptin toward cravings" },
      ],
      resources: [
        { title: { fa: "انجمن غدد درون‌ریز (Endocrine Society) — کتابخانهٔ هورمون‌ها", en: "Endocrine Society — Patient Health Library" }, url: "https://www.endocrine.org/patient-engagement/endocrine-library", type: "docs" },
      ],
      visual: "none",
    },
    {
      id: "metab-micro-electrolytes",
      title: { fa: "ریزمغذی‌ها، ویتامین D، آهن و تعادل الکترولیت‌ها و ORS", en: "Micronutrients, Vitamin D, Iron & Hydration Electrolytes" },
      duration: { fa: "۵ روز", en: "5 days" },
      summary: {
        fa: "کمبودهای واقعی و شایع (آهن، ویتامین D، B12، ید) در برابر مکمل‌های غیرضروری و علم واقعی هیدراتاسیون و محلول ORS.",
        en: "Focus on common proven gaps (iron, vitamin D, B12) instead of hype supplements, plus real electrolyte and ORS physiology.",
      },
      topics: ["Micronutrients", "Vitamin D (25-OH-D)", "Ferritin", "Electrolytes", "Dehydration & ORS"],
      skills: [
        { fa: "پرهیز از مسمومیت ویتامین‌های محلول در چربی و استفادهٔ درست از ORS در کم‌آبی", en: "Avoid fat-soluble vitamin megadosing and use electrolytes appropriately" },
      ],
      resources: [
        { title: { fa: "دفتر مکمل‌های غذایی NIH (برگه‌های علمی)", en: "NIH Office of Dietary Supplements — Fact Sheets" }, url: "https://ods.od.nih.gov/factsheets/list-all/", type: "docs" },
      ],
      visual: "none",
    },
    {
      id: "metab-fiber-microbiome",
      title: { fa: "فیبر غذایی، میکروبیوم روده و محور روده-مغز", en: "Dietary Fiber, Gut Microbiome & Probiotics vs Prebiotics" },
      duration: { fa: "۵ روز", en: "5 days" },
      summary: {
        fa: "چطور باکتری‌های روده فیبر را به مولکول‌های ضدالتهاب تبدیل می‌کنند و چرا تنوع گیاهی بهتر از کپسول‌های گران‌قیمت پروبیوتیک عمل می‌کند.",
        en: "Discover how fermentable plant fibers nurture gut microbes into anti-inflammatory metabolites far more reliably than random probiotic pills.",
      },
      topics: ["Dietary Fiber", "Gut Microbiome", "Probiotics vs Prebiotics", "Autophagy"],
      skills: [
        { fa: "طراحی الگوی ساده برای رساندن فیبر روزانه به محدودهٔ ۲۵ تا ۳۵ گرم", en: "Gradually build toward 25–35g daily fiber from diverse whole plant foods" },
      ],
      resources: [
        { title: { fa: "دانشگاه هاروارد — راهنمای علمی فیبر غذایی", en: "Harvard Nutrition Source — Fiber Guide" }, url: "https://nutritionsource.hsph.harvard.edu/carbohydrates/fiber/", type: "docs" },
      ],
      visual: "none",
    },
  ],
};
