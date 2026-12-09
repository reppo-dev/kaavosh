import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Design Learning Path 1/8: Visual Design Fundamentals, Composition & Color.
 * Consumed by: src/data/design/paths/index.ts & /domains/design/paths/[slug].
 */
export const visualDesignFundamentalsPath: LearningPath = {
  slug: "visual-design-fundamentals",
  icon: "grid-3x3",
  accent: "violet",
  title: {
    fa: "مبانی طراحی بصری، ترکیب‌بندی، شبکه و رنگ",
    en: "Visual Design Fundamentals, Composition, Grids & Color",
  },
  tagline: {
    fa: "تسلط بر چشم طراح: سلسله‌مراتب بصری، اصول گشتالت، سیستم شبکه ۸پیکسلی و تئوری رنگ مدرن OKLCH",
    en: "Train a designer's eye: visual hierarchy, Gestalt perception, 8pt grids, and modern OKLCH color craft",
  },
  description: {
    fa: "طراحی خوب سلیقه‌ای و اتفاقی نیست؛ ریشه در روان‌شناسی ادراک، تناسبات هندسی و فیزیک نور دارد. در این مسیر از صفر می‌آموزید چگونه صفحات آرام، خوانا و حرفه‌ای بسازید که چشم مخاطب را دقیقاً به هدف هدایت کنند.",
    en: "Great visual design isn't guesswork—it rests on perceptual psychology, spatial rhythm, and color physics. Learn how to compose calm, unmistakable layouts that effortlessly guide the human eye.",
  },
  level: "beginner",
  totalDuration: { fa: "۴ تا ۶ هفته", en: "4–6 weeks" },
  roles: [
    { fa: "طراح تازه‌کار UI و گرافیک", en: "Aspiring UI & Graphic Designer" },
    { fa: "توسعه‌دهنده فرانت‌اند با دید بصری", en: "Design-Minded Frontend Engineer" },
    { fa: "سازنده محصول مستقل", en: "Indie Product Maker" },
  ],
  stages: [
    {
      id: "vis-hierarchy-weight",
      title: { fa: "سلسله‌مراتب بصری، وزن و فضای منفی", en: "Visual Hierarchy, Weight & Whitespace" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "یاد بگیرید چگونه با چهار اهرم مقیاس، کنتراست، وزن و فضای خالی (Whitespace)، ترتیب خوانش صفحه را بدون شلوغی و کادرهای اضافه مدیریت کنید.",
        en: "Master scale, contrast, weight, and generous whitespace so every screen has one clear focal point and an effortless reading order.",
      },
      topics: ["Visual Hierarchy", "Whitespace (Negative Space)", "Visual Weight", "Focal Point", "F-Pattern & Z-Pattern"],
      skills: [
        { fa: "تشخیص سلسله‌مراتب تخت و اصلاح آن با کنتراست اندازه و رنگ", en: "Spot flat layouts and fix them with deliberate scale and contrast jumps" },
        { fa: "جایگزین کردن خطوط جداکنندهٔ اضافه با فضای منفی هدفمند", en: "Replace noisy borders and boxes with intentional negative space" },
      ],
      resources: [
        { title: { fa: "اصول سلسله‌مراتب بصری — گروه نیلسن نورمن (NN/g)", en: "Visual Hierarchy in UX — Nielsen Norman Group" }, url: "https://www.nngroup.com/articles/visual-hierarchy-ux-definition/", type: "docs" },
        { title: { fa: "راهنمای چیدمان و ریتم — Material Design 3", en: "Layout & Spacing Fundamentals — Material Design 3" }, url: "https://m3.material.io/foundations/layout/understanding-layout/overview", type: "docs" },
      ],
      visual: "visual-hierarchy",
    },
    {
      id: "vis-gestalt-perception",
      title: { fa: "اصول گشتالت و ادراک ناخودآگاه مغز", en: "Gestalt Principles & Perceptual Grouping" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چگونه مغز عناصر پراکنده را از طریق مجاورت، شباهت، شکل-زمینه، بستار و پیوستگی به گروه‌های معنادار تبدیل می‌کند و چطور از آن در طراحی کارت‌ها و فرم‌ها استفاده کنیم.",
        en: "Discover how proximity, similarity, figure-ground, closure, and continuity silently organize every screen before the user reads a single word.",
      },
      topics: ["Gestalt Principles", "Proximity", "Figure-Ground Relationship", "Alignment", "Optical Alignment"],
      skills: [
        { fa: "گروه‌بندی لیبل و فیلدها صرفاً با قانون مجاورت دقیق", en: "Group form labels, helper text, and cards cleanly using strict proximity" },
        { fa: "تنظیم هم‌ترازی نوری (Optical Alignment) برای آیکون‌ها و دکمه‌های نامتقارن", en: "Apply optical alignment tweaks for play triangles and curved icons" },
      ],
      resources: [
        { title: { fa: "قوانین UX و گشتالت — Laws of UX", en: "Laws of UX — Gestalt Laws Reference" }, url: "https://lawsofux.com/law-of-proximity/", type: "docs" },
      ],
      visual: "gestalt-principles",
    },
    {
      id: "vis-grid-8pt-rhythm",
      title: { fa: "سیستم شبکه (۱۲ ستونه) و ریتم فضایی ۸ پیکسلی", en: "Responsive Column Grids & 8pt Spatial Rhythm" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "ساخت ستون‌ها، گاترها، حاشیه‌ها و مقیاس فاصله‌گذاری ۸ پیکسلی برای خلق هماهنگی ریاضی در دسکتاپ، تبلت و موبایل.",
        en: "Build responsive 12/8/4 column grids, margins, gutters, and an 8pt spacing scale so layouts feel structured on every viewport.",
      },
      topics: ["Grid System", "8pt Grid System", "Gutter & Margin", "Baseline Grid", "Breakpoints (Responsive)"],
      skills: [
        { fa: "طراحی شبکهٔ ۱۲ ستونه دسکتاپ و تبدیل روان آن به ۴ ستون موبایل", en: "Adapt a 12-column desktop grid cleanly down to 8-col tablet and 4-col mobile" },
        { fa: "حذف فواصل تصادفی (مثل 13px و 19px) و پایبندی به پله‌های 4/8/16/24/32", en: "Eliminate arbitrary spacing numbers in favor of disciplined 4/8/16/24/32 steps" },
      ],
      resources: [
        { title: { fa: "راهنمای شبکه‌های طراحی — Figma Design Basics", en: "Layout Grids & Responsive Design — Figma" }, url: "https://help.figma.com/hc/en-us/articles/360040450513-Create-layout-grids-with-grids-columns-and-rows", type: "docs" },
      ],
      visual: "grid-spacing-system",
    },
    {
      id: "vis-color-oklch-wcag",
      title: { fa: "تئوری رنگ کاربردی، قانون ۶۰-۳۰-۱۰ و OKLCH", en: "Applied Color Theory, 60-30-10 & OKLCH" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "از چرخهٔ رنگ کلاسیک تا فضاهای ادراکی مدرن OKLCH، کنترل کنتراست WCAG، ساخت پالت معنایی و مدیریت عمق سطوح در تم تاریک (Dark Mode).",
        en: "Move from HSL to perceptually uniform OKLCH palettes, apply the 60-30-10 balance rule, verify WCAG contrast, and elevate dark-mode surfaces cleanly.",
      },
      topics: ["Hue, Saturation & Lightness (HSL)", "OKLCH Color Space", "60-30-10 Rule", "Color Contrast Ratio", "Dark Mode Elevation"],
      skills: [
        { fa: "ساخت پالت رنگ با ۶۰٪ پس‌زمینه خنثی، ۳۰٪ سطوح و ۱۰٪ رنگ تأکید", en: "Build calm palettes using 60% neutral canvas, 30% surfaces, and 10% accent" },
        { fa: "طراحی تم تاریک بدون مشکی مطلق و با ته‌رنگ سطحی متمایز", en: "Design refined dark mode using layered surface elevation instead of harsh pure black" },
      ],
      resources: [
        { title: { fa: "ابزار انتخاب رنگ OKLCH — Evil Martians", en: "OKLCH Color Picker & Converter — Evil Martians" }, url: "https://oklch.com/", type: "interactive" },
        { title: { fa: "سیستم رنگ — Apple Human Interface Guidelines", en: "Color Foundations — Apple HIG" }, url: "https://developer.apple.com/design/human-interface-guidelines/color", type: "docs" },
      ],
      visual: "color-contrast-wcag",
    },
    {
      id: "vis-composition-critique",
      title: { fa: "تعادل نامتقارن، ریشه‌های سبک سوئیسی و نقد بصری", en: "Asymmetric Balance, Swiss Roots & Visual Critique" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "ترکیب همهٔ اصول بالا برای بازطراحی یک صفحهٔ واقعی از ابتدا تا انتها، تمرین چشم با قانون یک‌سوم و ارائهٔ دفاعیهٔ ساختاریافته در نقد طراحی.",
        en: "Combine grids, hierarchy, color, and Swiss asymmetric balance in a full screen redesign while defending every decision in structured critique.",
      },
      topics: ["Asymmetry & Balance", "Rule of Thirds", "Golden Ratio", "Swiss Style (International Typographic)", "Design Critique"],
      skills: [
        { fa: "بازطراحی یک صفحهٔ شلوغ واقعی و مستندسازی تصمیم‌های قبل و بعد", en: "Redesign a cluttered real-world interface and articulate before/after improvements" },
        { fa: "نقد طرح همکاران با زبان اصول بصری به‌جای سلیقهٔ شخصی", en: "Give actionable design critique grounded in hierarchy and perception" },
      ],
      resources: [
        { title: { fa: "راهنمای نقد طراحی — Nielsen Norman Group", en: "Design Critiques: Encouraging a Positive Culture — NN/g" }, url: "https://www.nngroup.com/articles/design-critiques/", type: "docs" },
      ],
      visual: "visual-hierarchy",
    },
  ],
};
