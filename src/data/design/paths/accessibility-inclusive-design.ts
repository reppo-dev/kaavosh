import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Design Learning Path 6/8: Accessibility (WCAG), Inclusive Design & RTL Craft.
 * Consumed by: src/data/design/paths/index.ts & /domains/design/paths/[slug].
 */
export const accessibilityInclusiveDesignPath: LearningPath = {
  slug: "accessibility-inclusive-design",
  icon: "eye",
  accent: "lime",
  title: {
    fa: "دسترس‌پذیری (WCAG)، طراحی فراگیر و تخصص RTL",
    en: "Accessibility (WCAG 2.2), Inclusive Design & Bilingual RTL Craft",
  },
  tagline: {
    fa: "طراحی برای همهٔ انسان‌ها: کنتراست، صفحه‌خوان، کیبورد، کاهش حرکت، میکروکپی ساده و آینه‌سازی بی‌نقص فارسی",
    en: "Design products everyone can use: contrast, screen readers, keyboard nav, reduced motion, plain language, and true RTL craft",
  },
  description: {
    fa: "دسترس‌پذیری چک‌لیست حقوقی آخر پروژه نیست؛ کیفیت بنیادی طراحی خوب است. از رنگ‌کوری و بزرگ‌نمایی ۴۰۰٪ تا ناوبری صفحه‌کلید و ظرایف زبان فارسی و دوجهته (BiDi)، یاد می‌گیرید چطور محصولاتی بسازید که هیچ کاربری را جا نگذارند.",
    en: "Accessibility isn't a last-minute compliance chore—it's the bedrock of humane design. Master WCAG 2.2, color-blind-safe visuals, assistive tech, calm UX writing, and authentic Persian/Arabic RTL engineering.",
  },
  level: "intermediate",
  totalDuration: { fa: "۴ تا ۵ هفته", en: "4–5 weeks" },
  roles: [
    { fa: "طراح محصول و UI/UX", en: "Product & UI/UX Designer" },
    { fa: "توسعه‌دهنده وب و موبایل", en: "Web & Mobile Developer" },
    { fa: "نویسنده تجربه کاربری (UX Writer)", en: "UX Writer & Content Designer" },
  ],
  stages: [
    {
      id: "a11y-pour-inclusive",
      title: { fa: "اصول چهارگانهٔ POUR، طراحی فراگیر و طراحی همگانی", en: "WCAG POUR Principles, Inclusive & Universal Design" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "درک طیف ناتوانی‌های دائمی، موقت و موقعیتی و چرایی این‌که راه‌حل‌های دسترس‌پذیر (مثل زیرنویس و رمپ) کیفیت تجربه را برای همهٔ کاربران بالا می‌برند.",
        en: "Understand permanent, temporary, and situational impairments, the POUR principles, and the curb-cut effect that lifts UX for all users.",
      },
      topics: ["WCAG (A / AA / AAA)", "Inclusive Design", "Universal Design", "Captions & Transcripts"],
      skills: [
        { fa: "شناسایی موانع پنهان تجربه کاربری در شرایط نوری، حرکتی و محیطی واقعی", en: "Spot situational and permanent barriers early during product scoping" },
        { fa: "ترجمهٔ معیارهای WCAG AA به چک‌لیست عملی در فایل طراحی", en: "Embed WCAG 2.2 AA acceptance criteria directly into design specs" },
      ],
      resources: [
        { title: { fa: "مجموعهٔ راهنمای طراحی فراگیر مایکروسافت", en: "Microsoft Inclusive Design Toolkit" }, url: "https://inclusive.microsoft.design/", type: "docs" },
        { title: { fa: "مرجع رسمی W3C WAI برای استاندارد WCAG", en: "W3C Web Accessibility Initiative (WAI)" }, url: "https://www.w3.org/WAI/standards-guidelines/wcag/", type: "docs" },
      ],
      visual: "color-contrast-wcag",
    },
    {
      id: "a11y-vision-contrast-zoom",
      title: { fa: "بینایی، کنتراست، رنگ‌کوری و بازچینش ۴۰۰٪", en: "Vision, Color Contrast, CVD & 400% Reflow" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تضمین کنتراست ۴.۵:۱ برای متن و ۳:۱ برای اجزای UI، هرگز تکیه نکردن به «فقط رنگ» در نمودارها و خطاها، و آزمودن صفحه در بزرگ‌نمایی ۴۰۰٪ بدون اسکرول افقی.",
        en: "Guarantee 4.5:1 text contrast, pair color with icons/patterns for color-blind users, and ensure crisp single-column reflow at 400% zoom.",
      },
      topics: ["Color Contrast Ratio", "Color Blindness (CVD)", "Reflow & Zoom (200–400%)", "Dyslexia-Friendly Typography"],
      skills: [
        { fa: "شبیه‌سازی دید دوترانوپیا و پروتانوپیا برای اطمینان از خوانایی نمودارها و فرم‌ها", en: "Audit charts, status badges, and alerts under red-green CVD simulation" },
        { fa: "طراحی کارت‌ها و نوارهای ابزار منعطف که در زوم ۲۰۰–۴۰۰٪ بریده نشوند", en: "Build zoom-resilient layouts that reflow cleanly without clipping" },
      ],
      resources: [
        { title: { fa: "ابزار بررسی کنتراست WebAIM", en: "WebAIM Color Contrast Checker" }, url: "https://webaim.org/resources/contrastchecker/", type: "interactive" },
      ],
      visual: "color-contrast-wcag",
    },
    {
      id: "a11y-keyboard-screenreader",
      title: { fa: "ناوبری کیبورد، حلقهٔ فوکوس، ARIA و صفحه‌خوان", en: "Keyboard Navigation, Focus Rings, ARIA & Screen Readers" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "پیمایش کامل سایت فقط با کلیدهای Tab و Enter، ساخت لینک پرش به محتوا، نشانه‌های معنایی ARIA و نوشتن Alt Text هوشمندانه برای کاربران VoiceOver و NVDA.",
        en: "Navigate entire flows keyboard-only, design visible focus rings, apply semantic landmarks, and write contextual alt text for screen readers.",
      },
      topics: ["Focus Ring (Keyboard Nav)", "Skip Navigation Link", "ARIA Landmark", "Screen Reader", "Alt Text", "Touch vs Pointer Parity"],
      skills: [
        { fa: "تست یک جریان کامل خرید یا ثبت‌نام با چشم بسته و صفحه‌خوان VoiceOver/NVDA", en: "Test a critical user journey end-to-end with keyboard and a screen reader" },
        { fa: "نوشتن ترتیب منطقی فوکوس و مدیریت درست بستن Modal با کلید Escape", en: "Specify logical Tab order, focus trapping in modals, and Escape return" },
      ],
      resources: [
        { title: { fa: "الگوهای تعاملی ARIA — W3C APG", en: "W3C ARIA Authoring Practices Guide (APG)" }, url: "https://www.w3.org/WAI/ARIA/apg/", type: "docs" },
      ],
      visual: "ux-laws-fitts-hick",
    },
    {
      id: "a11y-cognitive-uxwriting",
      title: { fa: "دسترس‌پذیری شناختی، زبان ساده و احترام به حرکت کاهش‌یافته", en: "Cognitive Clarity, Plain Language & Reduced Motion" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "کاهش بار شناختی با میکروکپی صریح و انسانی، اندازه‌های لمس استاندارد WCAG 2.2 و ارائهٔ جایگزین‌های آرام برای انیمیشن‌های پارالاکس و زوم.",
        en: "Lower cognitive load through calm plain-language microcopy, generous WCAG 2.2 touch targets, and respectful reduced-motion choreography.",
      },
      topics: ["Cognitive Load", "Plain Language (UX Writing)", "Microcopy", "Target Size (WCAG)", "Reduced Motion"],
      skills: [
        { fa: "بازنویسی پیام‌های خطای فنی به راهنمایی‌های شفاف و آرامش‌بخش", en: "Rewrite cryptic error alerts into calm, actionable plain-language copy" },
        { fa: "تعریف حالت `prefers-reduced-motion` برای تمام انتقال‌ها و افکت‌های اسکرول", en: "Design graceful opacity-based fallbacks for every animated transition" },
      ],
      resources: [
        { title: { fa: "راهنمای زبان ساده و نوشتن UX — PlainLanguage.gov", en: "Federal Plain Language Guidelines" }, url: "https://www.plainlanguage.gov/guidelines/", type: "docs" },
      ],
      visual: "motion-easing-curves",
    },
    {
      id: "a11y-rtl-bidi-craft",
      title: { fa: "مهندسی طراحی راست‌به‌چپ (RTL) و متن دوجهته (BiDi)", en: "Authentic RTL Mirroring & Bidirectional (BiDi) Craft" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "قوانین طلایی طراحی دوزبانه (فارسی/عربی و انگلیسی): کدام آیکون‌ها آینه می‌شوند (فلش بازگشت، نوار پیشرفت) و کدام‌ها نه (پخش ویدیو، تیک، ساعت، اعداد و کد) و استفاده از Logical Properties.",
        en: "Master bilingual Persian/English product design: knowing exactly which icons mirror, protecting LTR code/numbers inside RTL paragraphs, and using CSS logical properties.",
      },
      topics: ["RTL / BiDi Mirroring", "Spatial Continuity", "Breakpoints (Responsive)", "Grid System"],
      skills: [
        { fa: "تفکیک دقیق آیکون‌های جهت‌دار (آینه‌شونده) از نمادهای جهانی (ثابت)", en: "Classify directional icons to flip vs universal media/time icons to preserve" },
        { fa: "ساخت رابط‌های دوزبانهٔ بی‌نقص با ویژگی‌های منطقی CSS (`start`/`end`)", en: "Architect bidirectional UI cleanly using CSS logical properties" },
      ],
      resources: [
        { title: { fa: "راهنمای جامع طراحی دوجهته (Bidirectionality) — Material Design", en: "Bidirectionality & RTL Guidelines — Material Design" }, url: "https://m3.material.io/foundations/layout/applying-layout/window-size-classes", type: "docs" },
        { title: { fa: "کتابخانه و راهنمای طراحی RTL — RTL Styling 101", en: "RTL Styling 101 — Ahmad Shadeed" }, url: "https://rtlstyling.com/posts/rtl-styling/", type: "docs" },
      ],
      visual: "grid-spacing-system",
    },
  ],
};
