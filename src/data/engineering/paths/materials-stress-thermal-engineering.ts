import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Engineering Learning Path 4/8: Materials Science, Structural Stress & Thermal Engineering (5 stages).
 * Consumed by: src/data/engineering/paths/index.ts
 */
export const materialsStressThermalPath: LearningPath = {
  slug: "materials-stress-thermal-engineering",
  icon: "fan",
  accent: "cyan",
  title: {
    fa: "مقاومت مصالح، انتخاب متریال و مهندسی حرارت",
    en: "Materials Strength, Stress Analysis & Thermal Design",
  },
  tagline: {
    fa: "از نمودار تنش-کرنش، خستگی و FEA تا محاسبهٔ مقاومت حرارتی هیت‌سینک، فن و ایمنی باتری",
    en: "From stress-strain curves, fatigue, and FEA to thermal resistance, heatsink sizing, airflow, and battery safety",
  },
  description: {
    fa: "یاد بگیر چرا قطعات زیر بار خم می‌شوند یا پس از یک سال از خستگی می‌شکنند، چطور بهترین فلز یا پلاستیک را انتخاب کنی و چطور قطعات الکترونیکی داغ را به‌طور علمی خنک نگه داری.",
    en: "Understand why parts yield, buckle, or fatigue—how to pick metals vs polymers, verify with FEA, and engineer thermal stacks that keep electronics cool.",
  },
  level: "all",
  totalDuration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
  roles: [
    { fa: "مهندس تحلیل سازه و FEA", en: "Structural / FEA Engineer" },
    { fa: "مهندس حرارت و بسته‌بندی الکترونیک", en: "Thermal Engineer" },
    { fa: "مهندس طراحی مکانیک", en: "Mechanical Engineer" },
  ],
  stages: [
    {
      id: "mat-stage-1",
      title: { fa: "نمودار جسم آزاد، تنش، کرنش و مدول یانگ", en: "Free-Body Diagrams, Stress, Strain & Young’s Modulus" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "تحلیل نیروهای وارد به سازه با FBD، تفکیک سختی (Stiffness) از استحکام (Strength) و خواندن نمودار تنش-کرنش تا نقطهٔ تسلیم و شکست.",
        en: "Draw Free-Body Diagrams, separate stiffness (Young’s Modulus) from strength (Yield/UTS), and read stress-strain curves fluently.",
      },
      topics: ["Free-Body Diagram (FBD)", "Stress", "Strain", "Young’s Modulus", "Yield Strength"],
      skills: [
        { fa: "تشخیص تفاوت بین قطعهٔ سفت ولی شکننده و قطعهٔ منعطف ولی مقاوم", en: "Distinguish stiffness, yield strength, and toughness when choosing materials" },
        { fa: "محاسبهٔ ضریب اطمینان (FoS) برای براکت یا شفت تحت بار", en: "Compute realistic Factor of Safety margins for loaded brackets" },
      ],
      resources: [
        {
          title: { fa: "درس آنلاین مکانیک مواد — MIT 2.001 (OCW)", en: "MIT OCW 2.001 Mechanics & Materials" },
          url: "https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/",
          type: "course",
        },
      ],
      visual: "stress-strain-materials",
    },
    {
      id: "mat-stage-2",
      title: { fa: "خمش، کمانش، تمرکز تنش و خستگی فلزات", en: "Bending, Buckling, Stress Concentration & Fatigue" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "چرایی شکل تیرآهن I-Beam، جلوگیری از کمانش ستون‌های باریک، حذف گوشه‌های تیز و درک منحنی S-N خستگی در قطعات چرخان.",
        en: "Understand bending stiffness, prevent sudden column buckling, relieve sharp-corner stress raisers with fillets, and design for fatigue life.",
      },
      topics: ["Bending Moment", "Buckling", "Stress Concentration", "Fatigue & S-N Curve", "Factor of Safety (FoS)"],
      skills: [
        { fa: "افزایش چندبرابری مقاومت خمش با تغییر هندسه (دنده/ریب) به‌جای صرفاً سنگین‌کردن قطعه", en: "Boost bending stiffness via ribs and cross-section geometry instead of bulk weight" },
        { fa: "تشخیص نقاط مستعد ترک خستگی در گوشه‌های تیز و شیارها", en: "Eliminate fatigue crack starters at sharp inner notches" },
      ],
      resources: [
        {
          title: { fa: "آموزش مصور مکانیک جامدات — Efficient Engineer", en: "The Efficient Engineer — Mechanics Articles" },
          url: "https://efficientengineer.com/mechanics-of-materials/",
          type: "docs",
        },
      ],
      visual: "stress-strain-materials",
    },
    {
      id: "mat-stage-3",
      title: { fa: "انتخاب هوشمند متریال و پوشش سطح", en: "Practical Material Selection & Surface Finishes" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "مقایسهٔ آلومینیوم ۶۰۶۱، استیل ۳۰۴/۳۱۶، پلاستیک‌های PLA/PETG/ABS و فیبر کربن به همراه آنودایز و عملیات حرارتی.",
        en: "Weigh weight, stiffness, corrosion, cost, and machinability across 6061 aluminum, 304/316 steel, engineering plastics, and composites.",
      },
      topics: ["Aluminum 6061", "Stainless Steel 304/316", "ABS vs PLA vs PETG", "Anodizing", "Carbon Fiber Composite"],
      skills: [
        { fa: "انتخاب آلیاژ و پوشش ضدخوردگی مناسب برای محیط مرطوب، دریایی یا صنعتی", en: "Match alloy and finish (anodize vs 316 steel) to environmental exposure" },
        { fa: "اجتناب از خوردگی گالوانیک میان فلزات ناهمسان (مثل آلومینیوم و مس/استیل)", en: "Prevent galvanic corrosion between dissimilar metals" },
      ],
      resources: [
        {
          title: { fa: "بانک خواص مهندسی مواد MatWeb", en: "MatWeb Material Property Data" },
          url: "https://www.matweb.com/",
          type: "docs",
        },
      ],
      visual: "stress-strain-materials",
    },
    {
      id: "mat-stage-4",
      title: { fa: "مبانی تحلیل المان محدود (FEA) بدون خطای رایج", en: "Finite Element Analysis (FEA) Without Classic Traps" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "نحوهٔ تعریف درست قیدها، مش‌زنی همگرا، تفسیر تنش فون‌میزس و تشخیص تکینگی‌های کاذب (Stress Singularities) در شبیه‌سازی.",
        en: "Apply realistic boundary conditions, verify mesh convergence, read Von Mises stress, and spot artificial sharp-corner singularities.",
      },
      topics: ["FEA (Finite Element Analysis)", "Factor of Safety (FoS)", "Yield Strength"],
      skills: [
        { fa: "راستی‌آزمایی خروجی FEA با یک محاسبهٔ دستی سریع پیش از اعتماد به رنگ‌های قرمز/آبی", en: "Sanity-check FEA plots against hand calculations before trusting colorful meshes" },
      ],
      resources: [
        {
          title: { fa: "راهنمای شبیه‌سازی FEA — SimScale Documentation", en: "SimScale FEA Fundamentals Guide" },
          url: "https://www.simscale.com/docs/simwiki/fea-finite-element-analysis/",
          type: "docs",
        },
      ],
      visual: "stress-strain-materials",
    },
    {
      id: "mat-stage-5",
      title: { fa: "انتقال حرارت، مقاومت حرارتی و طراحی خنک‌کاری", en: "Heat Transfer, Thermal Resistance & Cooling Design" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "مدل‌سازی زنجیرهٔ مقاومت حرارتی (Junction → Case → TIM → Heatsink → Ambient)، همرفت اجباری با فن، لوله‌های حرارتی و پیشگیری از فرار حرارتی.",
        en: "Build thermal resistance stacks (Rth), size heatsinks and fans, select TIM pads, and prevent semiconductor or Li-Ion thermal runaway.",
      },
      topics: ["Conduction", "Convection", "Thermal Resistance (Rth)", "Heatsink", "Thermal Interface Material (TIM)", "Heat Pipe"],
      skills: [
        { fa: "محاسبهٔ دمای دقیق تراشه (Tj) بر اساس وات مصرفی و Rth هیت‌سینک", en: "Calculate junction temperature Tj = Ta + P × ΣRth for any regulator or CPU" },
        { fa: "طراحی مسیر جریان هوا (ورودی/خروجی) بدون تلهٔ هوای گرم داخل محفظه", en: "Route enclosure intake/exhaust airflow cleanly across hot components" },
      ],
      resources: [
        {
          title: { fa: "راهنمای طراحی حرارتی قطعات نیمه‌هادی — Texas Instruments", en: "TI Semiconductor & IC Thermal Metrics Guide" },
          url: "https://www.ti.com/lit/an/spra953c/spra953c.pdf",
          type: "docs",
        },
      ],
      visual: "heat-transfer-thermal-stack",
    },
  ],
};
