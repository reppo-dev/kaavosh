import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Design Learning Path 5/8: Design Systems, Tokens & Engineering Handoff.
 * Consumed by: src/data/design/paths/index.ts & /domains/design/paths/[slug].
 */
export const designSystemsTokensCraftPath: LearningPath = {
  slug: "design-systems-tokens-craft",
  icon: "component",
  accent: "emerald",
  title: {
    fa: "طراحی سیستم دیزاین، توکن‌ها و تحویل مهندسی",
    en: "Design Systems, Tokens & Design-to-Code Craft",
  },
  tagline: {
    fa: "مقیاس‌پذیری طراحی در تیم‌های بزرگ: معماری توکن معنایی، Auto Layout، الگوی Slot و حکمرانی سیستم",
    en: "Scale UI craft across teams: semantic tokens, Auto Layout, slot patterns, handoff specs, and governance",
  },
  description: {
    fa: "وقتی یک محصول از ۱۰ صفحه به ۲۰۰ صفحه و چند تیم می‌رسد، کپی‌پیست کردن کارت‌ها باعث بدهی طراحی و ناهماهنگی می‌شود. این مسیر روش ساخت یک سیستم دیزاین زنده، همگام با کد و قابل نگهداری را گام‌به‌گام آموزش می‌دهد.",
    en: "When products scale from ten screens to hundreds across multiple squads, ad-hoc styling creates massive design debt. Learn to architect a living token-driven design system synchronized cleanly with code.",
  },
  level: "intermediate",
  totalDuration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
  roles: [
    { fa: "طراح سیستم دیزاین", en: "Design Systems Designer" },
    { fa: "مهندس فرانت‌اند UI", en: "Frontend UI Engineer" },
    { fa: "راهبر طراحی محصول", en: "Lead Product Designer" },
  ],
  stages: [
    {
      id: "ds-audit-foundations",
      title: { fa: "ممیزی رابط، معماری Atomic و پایه‌های فضایی", en: "Interface Inventory, Atomic Structure & Foundations" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "جمع‌آوری همهٔ دکمه‌ها، فرم‌ها و رنگ‌های پراکنده در محصول (UI Audit)، تجمیع آن‌ها در یک مقیاس فاصله و شعاع گوشهٔ واحد و درک فلسفهٔ Atomic Design.",
        en: "Run an interface inventory to expose duplicate buttons and drifted colors, then consolidate spacing, elevation, and nested radii.",
      },
      topics: ["Design System", "Atomic Design", "Spacing Scale", "Nested Border Radius", "Elevation & Shadow", "Design Debt"],
      skills: [
        { fa: "اجرای ممیزی رابط و کاهش ۱۵ نوع دکمهٔ پراکنده به یک سیستم منسجم", en: "Run an interface audit collapsing fragmented UI into one coherent catalog" },
        { fa: "محاسبهٔ شعاع گوشهٔ تودرتو (`R_outer = R_inner + padding`) برای تمیزی نوری کارت‌ها", en: "Apply concentric nested border radii across cards, inputs, and badges" },
      ],
      resources: [
        { title: { fa: "کتاب طراحی اتمی — برد فراست", en: "Atomic Design (Free Online Book) — Brad Frost" }, url: "https://atomicdesign.bradfrost.com/", type: "book" },
      ],
      visual: "grid-spacing-system",
    },
    {
      id: "ds-tokens-theming",
      title: { fa: "معماری توکن‌های طراحی: Primitive، Semantic و چندتمی", en: "Design Token Architecture: Primitive, Semantic & Multi-Theme" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "لایهٔ پایه (Primitive مثل `blue-600`) را از لایهٔ معنایی (Semantic مثل `color.action.primary`) جدا کنید تا تم روشن، تم تاریک و چندبرندی با یک متغیر تغییر کنند.",
        en: "Separate primitive palettes from semantic intent tokens so light mode, dark mode, high contrast, and multi-brand themes switch seamlessly.",
      },
      topics: ["Design Token", "Primitive vs Semantic Token", "Semantic Color Token", "Dark Mode Elevation", "OKLCH Color Space"],
      skills: [
        { fa: "نام‌گذاری ساختاریافتهٔ توکن‌ها در Figma Variables و متغیرهای CSS", en: "Structure semantic tokens identically across Figma Variables and CSS custom properties" },
        { fa: "پشتیبانی بی‌دردسر از تم روشن و تاریک بدون بازطراحی تک‌تک کامپوننت‌ها", en: "Power full light/dark theming through semantic surface and ink tokens" },
      ],
      resources: [
        { title: { fa: "استاندارد رسمی توکن‌های طراحی W3C DTCG", en: "W3C Design Tokens Community Group Specification" }, url: "https://www.designtokens.org/", type: "docs" },
      ],
      visual: "color-contrast-wcag",
    },
    {
      id: "ds-components-slots",
      title: { fa: "معماری کامپوننت در فیگما و کد: Variants، Auto Layout و Slot", en: "Component APIs: Variants, Props, Auto Layout & Slots" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "طراحی کامپوننت‌های منعطف با API دقیقاً هم‌نام با React/CSS، مهار انفجار واریانت‌ها و استفاده از الگوی Slot تا تیم‌ها مجبور به Detach کردن کامپوننت‌ها نشوند.",
        en: "Architect composable components with mirrored Figma/React props, Auto Layout responsive constraints, and flexible Slot placeholders.",
      },
      topics: ["Component Library", "Variant & Prop", "Auto Layout", "Slot Pattern", "Figma Component"],
      skills: [
        { fa: "تبدیل کامپوننت‌های شکنندهٔ ۵۰۰ واریانتی به ساختار تمیز با Boolean و Slot", en: "Refactor bloated variant matrices into clean boolean props and slot patterns" },
        { fa: "همسان‌سازی نام Propهای فیگما (`size`, `variant`, `disabled`) با کد React", en: "Mirror Figma component properties 1:1 with frontend TypeScript props" },
      ],
      resources: [
        { title: { fa: "مستندات کامل کامپوننت‌ها و Auto Layout — Figma", en: "Components, Variants & Auto Layout — Figma Help" }, url: "https://help.figma.com/hc/en-us/articles/360038662654-Guide-to-components-in-Figma", type: "docs" },
      ],
      visual: "grid-spacing-system",
    },
    {
      id: "ds-handoff-specs",
      title: { fa: "تحویل مهندسی (Handoff)، مستندسازی و همکاری طراح-توسعه‌دهنده", en: "Design Handoff, Living Specs & Design-Dev Pairing" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "جایگزینی «پرتاب فایل به سمت برنامه‌نویس» با همکاری مستمر، مشخص‌کردن دقیق حالت‌های فوکوس/خطا/RTL، رفتار ریسپانسیو و کتابخانه مستندات زنده.",
        en: "Move beyond static redlines to continuous pairing—documenting keyboard focus, RTL mirroring, responsive wrapping, and live component stories.",
      },
      topics: ["Design Handoff", "Redlining & Specs", "Style Guide", "Breakpoints (Responsive)", "RTL / BiDi Mirroring"],
      skills: [
        { fa: "نوشتن مشخصات اجرایی شامل حالت‌های کیبورد، بارگذاری و رفتار متون خیلی طولانی", en: "Annotate focus order, truncation rules, and RTL behavior in handoff specs" },
        { fa: "برگزاری بررسی کیفیت بصری (Design QA) پیش از انتشار نهایی با توسعه‌دهندگان", en: "Run constructive Design QA reviews alongside frontend engineers before ship" },
      ],
      resources: [
        { title: { fa: "راهنمای سیستم دیزاین — Primer (GitHub)", en: "Primer Design System Guidelines — GitHub" }, url: "https://primer.style/", type: "docs" },
      ],
      visual: "visual-hierarchy",
    },
    {
      id: "ds-governance-adoption",
      title: { fa: "حکمرانی سیستم، نسخه‌بندی و جلوگیری از قبرستان کامپوننت", en: "Governance, Contribution Models & Long-Term Adoption" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چگونه سیستم دیزاین را از یک فایل خشک و بوروکراتیک به محصولی محبوب در سازمان تبدیل کنیم: فرآیند RFC، مدل مشارکت فدرال و سنجش نرخ پذیرش واقعی.",
        en: "Keep a design system alive without becoming a bottleneck: lightweight RFCs, federated contributions, deprecation paths, and adoption tracking.",
      },
      topics: ["Design Governance", "Design System", "Design Critique", "Modular Design"],
      skills: [
        { fa: "طراحی فرآیند شفاف برای پیشنهاد کامپوننت جدید و بازنشستگی الگوهای قدیمی", en: "Establish a clear contribution and deprecation workflow for product squads" },
        { fa: "سنجش سلامت سیستم دیزاین با شاخص‌های پذیرش و کاهش نرخ Detach", en: "Track design system adoption and detach rates to fix real friction" },
      ],
      resources: [
        { title: { fa: "راهنمای کامل سیستم‌های دیزاین — DesignSystems.com", en: "Design Systems Guides & Case Studies — Figma" }, url: "https://www.designsystems.com/", type: "docs" },
      ],
      visual: "ux-laws-fitts-hick",
    },
  ],
};
