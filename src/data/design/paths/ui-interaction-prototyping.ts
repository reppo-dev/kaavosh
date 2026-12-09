import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Design Learning Path 4/8: UI Interaction Design, Prototyping & Motion Craft.
 * Consumed by: src/data/design/paths/index.ts & /domains/design/paths/[slug].
 */
export const uiInteractionPrototypingPath: LearningPath = {
  slug: "ui-interaction-prototyping",
  icon: "mouse-pointer-click",
  accent: "sky",
  title: {
    fa: "طراحی تعامل (UI)، الگوهای رابط و موشن کاربردی",
    en: "UI Interaction Design, Interface Patterns & Functional Motion",
  },
  tagline: {
    fa: "از قانون فیتس و هیک تا طراحی همهٔ حالت‌های لبه، پروتوتایپ تعاملی و انیمیشن با فیزیک فنر",
    en: "From Fitts's & Hick's laws to edge states, interactive prototypes, easing curves, and spring physics",
  },
  description: {
    fa: "یک رابط کاربری فقط عکس ثابت نیست؛ گفت‌وگوی زنده بین انسان و نرم‌افزار است. در این مسیر قوانین روان‌شناسی تعامل، طراحی هوشمند فرم‌ها، وضعیت‌های خالی و خطا، و کارگردانی حرکت‌های ۶۰ فریمی با هدف وضوح (نه صرفاً زرق‌وبرق) را یاد می‌گیرید.",
    en: "An interface isn't a static poster—it's a live conversation. Learn interaction laws, error-proof UI patterns, empty and loading states, and purposeful 60 FPS motion choreography.",
  },
  level: "intermediate",
  totalDuration: { fa: "۵ تا ۷ هفته", en: "5–7 weeks" },
  roles: [
    { fa: "طراح محصول و UI", en: "Product & UI Designer" },
    { fa: "مهندس دیزاین (Design Engineer)", en: "Design Engineer" },
    { fa: "طراح موشن رابط کاربری", en: "UI Motion Designer" },
  ],
  stages: [
    {
      id: "ui-laws-affordance",
      title: { fa: "قوانین تعامل: Affordance، فیتس، هیک و جیکوب", en: "Interaction Laws: Affordances, Fitts, Hick & Jakob" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چگونه نشانگرها (Signifiers) حس کلیک‌پذیری می‌سازند، چرا هدف‌های بزرگ و نزدیک شست سرعت عمل را چند برابر می‌کنند و چرا کاهش گزینه‌های هم‌زمان نرخ تصمیم را بالا می‌برد.",
        en: "Turn cognitive psychology into crisp UI: unmistakable signifiers, thumb-friendly Fitts's targets, curated Hick's menus, and familiar Jakob's conventions.",
      },
      topics: ["Affordance", "Signifier", "Fitts's Law", "Hick's Law", "Jakob's Law", "Miller's Law"],
      skills: [
        { fa: "طراحی نوار اقدام موبایل در منطقهٔ دسترسی طبیعی شست با اندازه ۴۸px", en: "Place primary mobile actions in the natural thumb zone at 48×48px" },
        { fa: "خلوت کردن منوهای پرتعدد با افشای تدریجی و گروه‌بندی منطقی", en: "Trim overwhelming option lists using progressive disclosure and chunking" },
      ],
      resources: [
        { title: { fa: "مجموعه قوانین UX — Laws of UX", en: "Laws of UX — Interactive Reference" }, url: "https://lawsofux.com/", type: "docs" },
      ],
      visual: "ux-laws-fitts-hick",
    },
    {
      id: "ui-patterns-navigation",
      title: { fa: "الگوهای کلیدی رابط: مودال، کشو، آنبوردینگ و افشای تدریجی", en: "Core UI Patterns: Modals, Drawers, Onboarding & Disclosure" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "انتخاب درست میان Modal و Drawer، طراحی تجربهٔ ورود کاربر بدون اسلایدهای خسته‌کننده، و پیاده‌سازی افشای تدریجی برای ابزارهای پیشرفته.",
        en: "Choose cleanly between dialogs, side drawers, and inline sheets; craft friction-free onboarding and layered progressive disclosure.",
      },
      topics: ["Progressive Disclosure", "Modal vs Drawer", "Onboarding Flow", "Touch Target Size", "Breadcrumb Navigation"],
      skills: [
        { fa: "تشخیص زمان درست استفاده از Drawer جانبی به جای Modal مسدودکننده", en: "Select non-blocking drawers vs focus-trapping modals by task urgency" },
        { fa: "طراحی آنبوردینگ «یادگیری حین انجام کار» به‌جای تورهای ۵ مرحله‌ای تکراری", en: "Build learn-by-doing onboarding flows instead of dismissible carousel popups" },
      ],
      resources: [
        { title: { fa: "الگوهای تعامل — Apple Human Interface Guidelines", en: "Patterns & Navigation — Apple HIG" }, url: "https://developer.apple.com/design/human-interface-guidelines/patterns", type: "docs" },
      ],
      visual: "visual-hierarchy",
    },
    {
      id: "ui-edge-states-trust",
      title: { fa: "طراحی حالت‌های لبه: وضعیت خالی، اسکلتون، پیشگیری خطا و Undo", en: "Edge States: Empty States, Skeletons, Error Prevention & Undo" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تفاوت طراح مبتدی و حرفه‌ای در طراحی ۹ حالت فراموش‌شده است: بارگذاری اسکلتونی، وضعیت خالی الهام‌بخش، پیشگیری از خطای کاربر و ارائهٔ Undo فوری به جای پاپ‌آپ‌های آزاردهنده.",
        en: "Craft the complete state matrix—skeleton loaders, helpful empty states, inline error prevention, and instant Undo toasts instead of confirmation fatigue.",
      },
      topics: ["Empty State", "Skeleton Screen", "Feedback & System Status", "Error Prevention", "Undo vs Confirmation"],
      skills: [
        { fa: "طراحی ماتریس کامل حالت‌ها (عادی، خالی، بارگذاری، خطا، طولانی، مجوز نداشتن)", en: "Design every screen across ideal, empty, loading, error, and overflow states" },
        { fa: "جایگزینی پنجرهٔ «آیا مطمئنید؟» در کارهای برگشت‌پذیر با نوار Undo پنج‌ثانیه‌ای", en: "Replace nagging confirmations with graceful 5-second Undo toasts where reversible" },
      ],
      resources: [
        { title: { fa: "طراحی وضعیت‌های خالی — Material Design", en: "Empty States Guidelines — Material Design" }, url: "https://m3.material.io/foundations/content-design/overview", type: "docs" },
      ],
      visual: "gestalt-principles",
    },
    {
      id: "ui-motion-easing-spring",
      title: { fa: "موشن کاربردی: منحنی Easing، فیزیک فنر و پیوستگی فضایی", en: "Functional Motion: Easing Curves, Springs & Spatial Continuity" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "چرا انیمیشن خطی حس رباتیک دارد؟ تنظیم منحنی Ease-Out، استفاده از فیزیک فنر قابل‌توقف برای ژست‌های لمسی، انتقال عنصر مشترک و احترام به Reduced Motion.",
        en: "Replace stiff linear transitions with crisp ease-out curves, interruptible spring physics, shared-element transitions, and reduced-motion fallbacks.",
      },
      topics: ["Easing Curve (Cubic Bezier)", "Spring Physics (Motion)", "Duration & Choreography", "Shared Element Transition", "Spatial Continuity", "Reduced Motion"],
      skills: [
        { fa: "انتخاب مدت‌زمان و منحنی مناسب برای ریزتعامل‌ها (۱۵۰ms) و انتقال‌ها (۳۰۰ms)", en: "Tune easing and duration tokens so UI feels swift, grounded, and never sluggish" },
        { fa: "حفظ ۶۰ فریم بر ثانیه با انیمیشن صرف روی `transform` و `opacity`", en: "Keep animations silky at 60 FPS by compositing only transform and opacity" },
      ],
      resources: [
        { title: { fa: "اصول حرکت و منحنی‌های سرعت — Material Motion", en: "Motion Easing & Duration — Material Design 3" }, url: "https://m3.material.io/styles/motion/overview", type: "docs" },
        { title: { fa: "مستندات Motion برای React و وب", en: "Motion for React & Web Documentation" }, url: "https://motion.dev/docs", type: "docs" },
      ],
      visual: "motion-easing-curves",
    },
    {
      id: "ui-prototyping-rive",
      title: { fa: "پروتوتایپ تعاملی، ریزتعامل‌ها و انیمیشن ماشین حالت (Lottie/Rive)", en: "Interactive Prototyping, Micro-Interactions & Lottie/Rive" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تبدیل طرح‌های ثابت به پروتوتایپ قابل آزمایش در فیگما یا کد و افزودن موشن وکتور سبک و واکنش‌گرا با Lottie و Rive.",
        en: "Turn static frames into testable interactive prototypes and build responsive vector micro-interactions with Lottie and Rive state machines.",
      },
      topics: ["Prototype", "Micro-interaction", "Stagger Animation", "Lottie / Vector Motion", "Rive / State-Machine Motion"],
      skills: [
        { fa: "ساخت پروتوتایپ کامل با حالت‌های Hover، خطا و انتقال‌های پیوسته برای تست واقعی", en: "Build high-signal interactive prototypes ready for usability testing and handoff" },
        { fa: "تشخیص کاربرد Lottie خطی در برابر ماشین حالت تعاملی Rive", en: "Choose appropriately between CSS/Motion, Lottie clips, and Rive state machines" },
      ],
      resources: [
        { title: { fa: "راهنمای پروتوتایپینگ تعاملی — Figma", en: "Guide to Prototyping in Figma" }, url: "https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma", type: "docs" },
      ],
      visual: "motion-easing-curves",
    },
  ],
};
