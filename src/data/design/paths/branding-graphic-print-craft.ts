import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Design Learning Path 7/8: Branding, Graphic Craft & Specialized Print.
 * Consumed by: src/data/design/paths/index.ts & /domains/design/paths/[slug].
 */
export const brandingGraphicPrintCraftPath: LearningPath = {
  slug: "branding-graphic-print-craft",
  icon: "printer",
  accent: "amber",
  title: {
    fa: "هویت برند، طراحی گرافیک و هنر تخصصی چاپ و بسته‌بندی",
    en: "Brand Identity, Graphic Craft & Specialized Print Production",
  },
  tagline: {
    fa: "از استراتژی هویت برند و منحنی بزیه تا فایل آمادهٔ چاپ CMYK، ریزوگراف، لترپرس و دای‌لاین بسته‌بندی",
    en: "From brand systems and Bezier geometry to CMYK prepress, Risograph, letterpress, and packaging dielines",
  },
  description: {
    fa: "جهان طراحی به صفحه‌نمایش ختم نمی‌شود؛ هر کتاب، بستهٔ قهوه، پوستر نمایشگاه و هویت ماندگار روی کاغذ و جوهر واقعی نفس می‌کشد. این مسیر شما را از مودبورد و لوگوتایپ تا ظرایف فنی چاپخانه و چاپ‌های هنری مستقل می‌برد.",
    en: "Design lives far beyond glowing glass—every book, coffee box, poster, and lasting mark meets physical ink and paper. Journey from brand strategy and Bezier logo craft to offset prepress, Risograph, and tactile packaging.",
  },
  level: "intermediate",
  totalDuration: { fa: "۵ تا ۷ هفته", en: "5–7 weeks" },
  roles: [
    { fa: "طراح هویت برند و گرافیک", en: "Brand & Graphic Designer" },
    { fa: "طراح بسته‌بندی و چاپ", en: "Packaging & Print Designer" },
    { fa: "کارگردان هنری", en: "Art Director" },
  ],
  stages: [
    {
      id: "brand-strategy-moodboard",
      title: { fa: "جهت هنری، مودبورد و تعریف زبان بصری برند", en: "Art Direction, Moodboards & Visual Language" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تبدیل شخصیت و جایگاه برند به دو جهت هنری متمایز با مودبورد، انتخاب سبک عکاسی، بافت، هندسه و پالت رنگ پیش از شروع طراحی لوگو.",
        en: "Translate brand positioning into clear visual territories through curated moodboards, geometry rules, photography voice, and color anchors.",
      },
      topics: ["Brand Identity", "Visual Language", "Moodboard", "Color Harmony"],
      skills: [
        { fa: "ساخت مودبوردهای هدفمند که قبل از اجرا توافق دقیق ذی‌نفعان را بگیرد", en: "Present distinct art-direction moodboards to align clients before execution" },
        { fa: "تعریف ستون‌های زبان بصری فراتر از یک علامت لوگوی تنها", en: "Define repeatable visual rules that work across web, print, and packaging" },
      ],
      resources: [
        { title: { fa: "آرشیو هویت‌های بصری جهان — Brand New (UnderConsideration)", en: "Brand New — Identity Design Reviews & Case Studies" }, url: "https://www.underconsideration.com/brandnew/", type: "docs" },
      ],
      visual: "color-contrast-wcag",
    },
    {
      id: "brand-logo-bezier",
      title: { fa: "طراحی لوگو، لوگوتایپ و دقت ریاضی منحنی‌های بزیه", en: "Logomarks, Wordmarks & Precision Bezier Vector Craft" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "تفاوت لوگومارک و لوگوتایپ، آزمون خوانایی در سایز ۱۶ پیکسل و نسخهٔ سیاه‌وسفید، و ساخت انحناهای بی‌نقص با قرار دادن دقیق نقاط اکسترمم بزیه.",
        en: "Craft timeless logomarks and custom wordmarks that survive monochrome and 16px favicon stress tests using crisp extrema Bezier curves.",
      },
      topics: ["Logomark vs Logotype", "Vector vs Raster", "SVG (Scalable Vector Graphics)", "Bezier Curve", "Optical Alignment"],
      skills: [
        { fa: "رسم فرم‌های برداری تمیز با حداقل نقاط لنگر و انحنای پیوسته", en: "Draw crisp vector marks with minimal anchors placed cleanly at extrema" },
        { fa: "آزمودن لوگو در رنگ تک‌رنگ، پس‌زمینهٔ تاریک و اندازهٔ خیلی کوچک", en: "Stress-test logos in pure black/white, inverted backgrounds, and micro sizes" },
      ],
      resources: [
        { title: { fa: "بازی تمرین منحنی بزیه — The Bézier Game", en: "The Bézier Game — Interactive Pen Tool Mastery" }, url: "https://bezier.method.ac/", type: "interactive" },
      ],
      visual: "typography-anatomy",
    },
    {
      id: "brand-prepress-cmyk",
      title: { fa: "پیش‌ازچاپ افست: CMYK، پنتون، ۳۰۰ PPI، بلید و روچاپ", en: "Offset Prepress: CMYK, Pantone, 300 PPI, Bleed & Trapping" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "چرا رنگ آبی نئونی مانیتور در چاپ کدر می‌شود؟ مدیریت دقیق فضای CMYK و رنگ‌های ساختنی Pantone، تنظیم ۳ میلی‌متر بلید، گرماژ کاغذ و جلوگیری از هالهٔ سفید با Overprint و Trapping.",
        en: "Bridge screen and press cleanly: manage CMYK gamuts, Pantone spot inks, 300 PPI imagery, 3mm bleed, GSM paper stock, and overprint/trapping.",
      },
      topics: ["RGB vs CMYK", "Pantone / Spot Color", "DPI vs PPI", "Bleed, Trim & Safe Zone", "Overprint & Trapping", "Paper Weight (GSM)"],
      skills: [
        { fa: "آماده‌سازی فایل PDF چاپخانه بدون خطای رنگ، رزولوشن یا برش حاشیه", en: "Preflight press-ready CMYK PDFs with clean bleed, crop marks, and overprint black" },
        { fa: "انتخاب گرماژ و نوع کاغذ (کتد، تحریر، پنبه‌ای) متناسب با کاربرد پروژه", en: "Specify paper stock weight (GSM) and uncoated/coated finishes accurately" },
      ],
      resources: [
        { title: { fa: "مبانی پیش‌ازچاپ و مدیریت رنگ — Adobe Print Guide", en: "Print Production & Color Management Basics — Adobe" }, url: "https://helpx.adobe.com/indesign/using/preparing-pdfs-service-providers.html", type: "docs" },
      ],
      visual: "color-contrast-wcag",
    },
    {
      id: "brand-niche-print-craft",
      title: { fa: "چاپ‌های هنری و تخصصی: ریزوگراف، لترپرس، ترام و طلاکوب", en: "Tactile & Indie Print: Risograph, Letterpress, Halftone & Foil" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "ورود به دنیای جادویی چاپ لمسی: جداسازی لایه‌های رنگی برای چاپ ریزوگراف با مرکب سویا، عمق فرورفتگی لترپرس روی کاغذ پنبه‌ای، بافت ترام (Halftone) و امباس بدون رنگ.",
        en: "Prepare spot-color separation layers for indie Risograph zines, tactile cotton letterpress, expressive halftone screens, and blind-embossed foil finishes.",
      },
      topics: ["Risograph Printing", "Letterpress", "Halftone", "Foil Stamping & Embossing", "Ink Trap"],
      skills: [
        { fa: "آماده‌سازی فایل چندکانالهٔ خاکستری برای چاپ دو یا سه رنگ ریزوگراف", en: "Separate multi-layer grayscale masters for vibrant 2- or 3-ink Risograph prints" },
        { fa: "طراحی لایه‌های وکتور جداگانه برای کلیشهٔ طلاکوب و برجسته‌سازی (Spot Layer)", en: "Build clean vector die layers for foil stamping and blind debossing" },
      ],
      resources: [
        { title: { fa: "راهنمای جامع چاپ ریزوگراف — Stencil.wiki", en: "Stencil.wiki — Global Risograph Print Knowledge Base" }, url: "https://www.stencil.wiki/", type: "docs" },
      ],
      visual: "visual-hierarchy",
    },
    {
      id: "brand-packaging-guidelines",
      title: { fa: "بسته‌بندی سه‌بعدی (دای‌لاین) و کتابچهٔ راهنمای برند", en: "3D Packaging Dielines & Living Brand Guidelines" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "ساخت و تا زدن ماکت واقعی از نقشهٔ خط تیغ بسته‌بندی (Packaging Dieline) و تدوین یک کتابچهٔ راهنمای برند کاربردی که تیم‌های داخلی و چاپخانه‌ها واقعاً بتوانند از آن استفاده کنند.",
        en: "Engineer fold-tested packaging dielines and author pragmatic brand guidelines that empower designers, agencies, and printers alike.",
      },
      topics: ["Packaging Dieline", "Brand Guidelines", "Grid-Based Editorial Design", "Circular Design"],
      skills: [
        { fa: "تفکیک صحیح خطوط برش، خط تا و زبانهٔ چسب در لایهٔ غیرچاپی دای‌لاین", en: "Construct non-printing spot dieline layers distinguishing cuts, folds, and glue flaps" },
        { fa: "تدوین کتابچهٔ راهنمای برند شامل حریم امن، پالت چاپی/دیجیتال و نمونه‌های درست و غلط", en: "Deliver an actionable brand book covering clear space, dual color specs, and real mockups" },
      ],
      resources: [
        { title: { fa: "گالری و تحلیل طراحی بسته‌بندی — The Dieline", en: "Dieline — Packaging Design Craft & Sustainability" }, url: "https://thedieline.com/", type: "docs" },
      ],
      visual: "grid-spacing-system",
    },
  ],
};
