import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Design Learning Path 2/8: Typography, Editorial Systems & Type Craft.
 * Consumed by: src/data/design/paths/index.ts & /domains/design/paths/[slug].
 */
export const typographyEditorialCraftPath: LearningPath = {
  slug: "typography-editorial-craft",
  icon: "type",
  accent: "indigo",
  title: {
    fa: "تایپوگرافی، صفحه‌آرایی و هنر طراحی حروف",
    en: "Typography, Editorial Systems & Type Foundry Craft",
  },
  tagline: {
    fa: "۹۰٪ وب و نشریه متن است: از آناتومی حرف و کرنینگ تا مقیاس ماژولار، فونت‌های متغیر و تلهٔ مرکب",
    en: "90% of interfaces are text: from letter anatomy and kerning to modular scales, variable fonts, and ink traps",
  },
  description: {
    fa: "این مسیر نگاه شما را به حروف برای همیشه تغییر می‌دهد؛ از انتخاب جفت فونت مناسب برای فارسی و انگلیسی و تنظیم طول سطر تا رازهای حرفه‌ای فاندری‌های حروف مثل Overshoot، اعداد جدولی و صفحه‌آرایی شبکه‌محور.",
    en: "Transform how you see letterforms forever—covering bilingual type pairing, micro-typography, tabular numerals, variable fonts, editorial grids, and foundry craft secrets like overshoot and ink traps.",
  },
  level: "beginner",
  totalDuration: { fa: "۴ تا ۶ هفته", en: "4–6 weeks" },
  roles: [
    { fa: "طراح محصول و UI", en: "Product & UI Designer" },
    { fa: "طراح گرافیک و نشریه", en: "Editorial & Graphic Designer" },
    { fa: "علاقه‌مند طراحی حروف (Type Design)", en: "Type Craft Enthusiast" },
  ],
  stages: [
    {
      id: "type-anatomy-class",
      title: { fa: "آناتومی حروف و شناخت خانواده‌های تایپ‌فیس", en: "Letterform Anatomy & Typeface Classification" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تفاوت دقیق Typeface و Font، خط پایه (Baseline)، ارتفاع x-Height، بالارونده و پایین‌رونده، و چرایی خواناتر بودن سنس‌سریف‌های باز در UI و سریف‌ها در کتاب.",
        en: "Master baseline, x-height, ascenders, descenders, and how serif vs sans-serif anatomy dictates legibility on screens and paper.",
      },
      topics: ["Typeface vs Font", "Serif vs Sans-Serif", "Baseline", "x-Height", "Ascender & Descender"],
      skills: [
        { fa: "تشخیص تایپ‌فیس مناسب متن طولانی از فونت نمایشی (Display)", en: "Evaluate whether a typeface has the x-height and open counters for body text" },
        { fa: "تحلیل تناسبات فونت‌های فارسی مدرن (مثل وزیرمتن) کنار فونت‌های لاتین", en: "Harmonize Persian and Latin baseline and x-height pairings in bilingual UI" },
      ],
      resources: [
        { title: { fa: "کتاب آنلاین Thinking with Type — الن لاپتون", en: "Thinking with Type — Ellen Lupton" }, url: "https://thinkingwithtype.com/", type: "book" },
        { title: { fa: "دانشنامه تایپوگرافی Google Fonts Knowledge", en: "Google Fonts Knowledge — Typography Library" }, url: "https://fonts.google.com/knowledge", type: "docs" },
      ],
      visual: "typography-anatomy",
    },
    {
      id: "type-micro-spacing",
      title: { fa: "میکروتایپوگرافی: کرنینگ، ترکینگ، لیدینگ و طول سطر", en: "Micro-Typography: Kerning, Tracking, Leading & Measure" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تنظیم جادویی فاصلهٔ بین جفت حروف در تیترها، فاصلهٔ خطوط (۱.۵ تا ۱.۸ برای فارسی)، کنترل عرض سطر (۴۵ تا ۷۵ کاراکتر) و حذف کلمات یتیم و بیوه.",
        en: "Fine-tune letter pairs, generous line-height, comfortable 45–75 character line lengths, and banish awkward orphans and widows.",
      },
      topics: ["Kerning", "Tracking (Letter-Spacing)", "Leading (Line Height)", "Measure (Line Length)", "Orphan & Widow"],
      skills: [
        { fa: "تنظیم فاصلهٔ خطوط بهینه برای متون فارسی و انگلیسی در موبایل و دسکتاپ", en: "Dial in crisp leading and measure ratios for both Persian and English prose" },
        { fa: "تشخیص و اصلاح کرنینگ دستی در لوگو و تیترهای بزرگ", en: "Spot and manually balance optical kerning gaps in headlines and wordmarks" },
      ],
      resources: [
        { title: { fa: "بازی تمرین چشم کرنینگ — KernType", en: "KernType — Interactive Kerning Practice Game" }, url: "https://type.method.ac/", type: "interactive" },
        { title: { fa: "تایپوگرافی کاربردی وب — Butterick's Practical Typography", en: "Butterick's Practical Typography" }, url: "https://practicaltypography.com/", type: "book" },
      ],
      visual: "typography-anatomy",
    },
    {
      id: "type-scale-ui-numbers",
      title: { fa: "مقیاس ماژولار، اعداد جدولی و تایپوگرافی رابط کاربری", en: "Modular Scales, Tabular Numerals & UI Type Systems" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "ساخت پله‌های هماهنگ اندازهٔ متن (مثل نسبت ۱.۲۵ Major Third)، استفاده از اعداد هم‌عرض (`tabular-nums`) در جداول و قیمت‌ها، و انتخاب فونت مونو برای کد و شناسه.",
        en: "Build consistent modular type scales, lock dashboard metrics cleanly with tabular numerals, and pair monospace fonts for technical UI.",
      },
      topics: ["Modular Type Scale", "Display vs Body Type", "Tabular Numerals", "Monospace Font", "Baseline Grid"],
      skills: [
        { fa: "ساخت سیستم تایپوگرافی کامل از H1 تا Caption با نسبت ریاضی مشخص", en: "Define a complete 6-step responsive type scale mapped to CSS tokens" },
        { fa: "جلوگیری از لرزش افقی تایمرها و جداول مالی با فعال‌سازی Tabular Numerals", en: "Prevent live counters and price tables from jittering via tabular-nums" },
      ],
      resources: [
        { title: { fa: "ساخت مقیاس تایپ سیال — Utopia Fluid Type Calculator", en: "Utopia — Fluid Responsive Type Scale Calculator" }, url: "https://utopia.fyi/type/calculator/", type: "interactive" },
      ],
      visual: "grid-spacing-system",
    },
    {
      id: "type-foundry-craft",
      title: { fa: "اسرار فاندری حروف: Overshoot، تلهٔ مرکب و فونت متغیر", en: "Type Foundry Secrets: Overshoot, Ink Traps & Variable Fonts" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "چرا حرف O باید کمی از H بلندتر باشد؟ چرا در فونت‌های چاپی و ریز بریدگی Ink Trap می‌گذارند؟ و چگونه محورهای فونت متغیر (وزن، عرض، اندازه نوری) وب را متحول کرده‌اند.",
        en: "Uncover optical overshoot, ink traps, optical sizing axes, ligatures, font hinting, and modern multi-axis variable fonts.",
      },
      topics: ["Overshoot (Typography)", "Ink Trap", "Variable Font", "Optical Size", "Ligature", "Font Hinting"],
      skills: [
        { fa: "بهره‌گیری از محورهای `wght` و `opsz` در فونت‌های متغیر برای سبک‌سازی سایت", en: "Use variable font weight and optical-size axes to cut payload and sharpen headings" },
        { fa: "شناخت دقیق ظرافت‌های نوری طراحی حروف در بررسی کیفیت یک تایپ‌فیس", en: "Audit any typeface's optical overshoot, kerning pairs, and OpenType features" },
      ],
      resources: [
        { title: { fa: "مقدمهٔ فونت‌های متغیر — web.dev", en: "Introduction to Variable Fonts on the Web — web.dev" }, url: "https://web.dev/articles/variable-fonts", type: "docs" },
      ],
      visual: "typography-anatomy",
    },
    {
      id: "type-editorial-accessible",
      title: { fa: "صفحه‌آرایی نشریه و تایپوگرافی دسترس‌پذیر", en: "Editorial Grid Pacing & Accessible Reading" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "پیاده‌سازی یک صفحهٔ مقالهٔ بلند یا مجلهٔ دوصفحه‌ای با شبکهٔ ستونی، ریتم نقل‌قول‌ها، رعایت اصول تایپوگرافی مناسب دیسلکسیا و پشتیبانی بی‌نقص RTL.",
        en: "Compose a longform editorial spread balancing rhythm, pull quotes, dyslexia-friendly readability rules, and crisp RTL/BiDi support.",
      },
      topics: ["Grid-Based Editorial Design", "Dyslexia-Friendly Typography", "RTL / BiDi Mirroring", "Kinetic Typography"],
      skills: [
        { fa: "صفحه‌آرایی یک مقالهٔ عمیق با خوانایی عالی روی موبایل و دسکتاپ", en: "Design an editorial reading experience that stays effortless across devices" },
        { fa: "حذف دام‌های خوانایی مثل متن Justify با رودخانه‌های سفید یا کنتراست کم", en: "Eliminate readability traps like justified rivers and cramped leading" },
      ],
      resources: [
        { title: { fa: "راهنمای خوانایی و دیسلکسیا — British Dyslexia Association", en: "Dyslexia Friendly Style Guide — BDA" }, url: "https://www.bdadyslexia.org.uk/advice/employers/creating-a-dyslexia-friendly-workplace/dyslexia-friendly-style-guide", type: "docs" },
      ],
      visual: "visual-hierarchy",
    },
  ],
};
