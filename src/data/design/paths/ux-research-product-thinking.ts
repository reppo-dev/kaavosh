import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Design Learning Path 3/8: UX Research, Information Architecture & Product Thinking.
 * Consumed by: src/data/design/paths/index.ts & /domains/design/paths/[slug].
 */
export const uxResearchProductThinkingPath: LearningPath = {
  slug: "ux-research-product-thinking",
  icon: "compass",
  accent: "cyan",
  title: {
    fa: "پژوهش تجربه کاربری (UX)، معماری اطلاعات و تفکر محصول",
    en: "UX Research, Information Architecture & Product Thinking",
  },
  tagline: {
    fa: "پیش از کشیدن حتی یک پیکسل: مصاحبه بدون سوگیری، JTBD، مرتب‌سازی کارت، تست کاربردپذیری و سنجش SUS",
    en: "Before drawing a pixel: unbiased interviews, JTBD, card sorting, usability testing, and SUS scoring",
  },
  description: {
    fa: "بزرگ‌ترین شکست‌های محصول از زیبایی کم نیست؛ از حل کردن مسئلهٔ اشتباه یا گیج کردن کاربر در ساختار منوهاست. در این مسیر یاد می‌گیرید چطور با ۵ کاربر واقعی فرضیه‌ها را محک بزنید و معماری اطلاعاتی بسازید که دقیقاً با مدل ذهنی مخاطب جفت شود.",
    en: "Most product failures come from solving the wrong problem or confusing navigation—not ugly buttons. Learn to uncover real user jobs, map information architecture cleanly, and run high-signal usability tests.",
  },
  level: "beginner",
  totalDuration: { fa: "۵ تا ۷ هفته", en: "5–7 weeks" },
  roles: [
    { fa: "پژوهشگر و طراح UX", en: "UX Researcher & Product Designer" },
    { fa: "مدیر محصول", en: "Product Manager" },
    { fa: "بنیان‌گذار استارتاپ", en: "Startup Founder" },
  ],
  stages: [
    {
      id: "ux-discovery-jtbd",
      title: { fa: "پژوهش کشفی، پرسشگری بدون سوگیری و چارچوب JTBD", en: "Discovery Research, Unbiased Interviews & JTBD" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "تفاوت پرسیدن دربارهٔ رفتار واقعی گذشته به جای آرزوهای فرضی، کشف «وظیفهٔ واقعی» (Jobs To Be Done) و پرهیز از سوگیری تأیید در مصاحبه.",
        en: "Ask about concrete past behaviors instead of hypothetical wishes, frame needs via Jobs To Be Done, and guard against confirmation bias.",
      },
      topics: ["User Experience (UX)", "User Research", "Jobs To Be Done (JTBD)", "Contextual Inquiry", "Survivorship & Confirmation Bias"],
      skills: [
        { fa: "طراحی راهنمای مصاحبهٔ غیرجهت‌دار که واقعیت را آشکار کند نه تعریف و تمجید", en: "Write non-leading interview scripts that surface real pain points" },
        { fa: "تبدیل یافته‌های خام میدانی به بیانیه‌های دقیق JTBD و فرصت‌های محصول", en: "Synthesize raw field notes into actionable JTBD statements" },
      ],
      resources: [
        { title: { fa: "راهنمای مصاحبه کاربری — گروه نیلسن نورمن", en: "User Interviews 101 — Nielsen Norman Group" }, url: "https://www.nngroup.com/articles/user-interviews/", type: "docs" },
      ],
      visual: "ux-laws-fitts-hick",
    },
    {
      id: "ux-mapping-service",
      title: { fa: "پرسونای مبتنی بر داده، نقشهٔ سفر و بلوپرینت خدمت", en: "Evidence Personas, Journey Maps & Service Blueprints" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "ترسیم مسیر کامل کاربر از کشف تا پشتیبانی در نقشهٔ سفر (Journey Map) و اتصال آن به فرآیندهای پشت‌پردهٔ تیم‌ها در بلوپرینت خدمت.",
        en: "Visualize end-to-end emotional highs, friction valleys, and backstage operational handoffs across journey maps and service blueprints.",
      },
      topics: ["User Persona", "User Journey Map", "Service Blueprint", "Mental Model"],
      skills: [
        { fa: "ساخت نقشهٔ سفر مبتنی بر شواهد که گره‌های اصلی ریزش کاربر را نشان دهد", en: "Build an evidence-backed journey map pinpointing top drop-off moments" },
        { fa: "همسوسازی تیم طراحی، فنی و پشتیبانی روی یک بلوپرینت خدمت مشترک", en: "Align product, engineering, and support workflows via a service blueprint" },
      ],
      resources: [
        { title: { fa: "راهنمای بلوپرینت خدمت — Nielsen Norman Group", en: "Service Blueprints: Definition — NN/g" }, url: "https://www.nngroup.com/articles/service-blueprints-definition/", type: "docs" },
      ],
      visual: "gestalt-principles",
    },
    {
      id: "ux-ia-navigation",
      title: { fa: "معماری اطلاعات (IA)، مرتب‌سازی کارت و تست درختی", en: "Information Architecture, Card Sorting & Tree Testing" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "چیدمان دسته‌بندی‌ها و منوها مطابق مدل ذهنی کاربر با تمرین Card Sorting (باز و بسته) و راستی‌آزمایی پیداشدن سریع مسیرها با Tree Testing پیش از طراحی بصری.",
        en: "Structure categories and navigation menus around user mental models using open/closed card sorting and validate findability with tree testing.",
      },
      topics: ["Information Architecture (IA)", "Card Sorting", "Tree Testing", "Breadcrumb Navigation", "Hick's Law"],
      skills: [
        { fa: "اجرای مرتب‌سازی کارت باز برای کشف برچسب‌های طبیعی کاربران", en: "Run an open card sort to uncover how users naturally name and group items" },
        { fa: "سنجش نرخ پیداشدن مسیرها با تست درختی قبل از طراحی حتی یک دکمه", en: "Validate navigation hierarchy via tree testing before high-fidelity UI work" },
      ],
      resources: [
        { title: { fa: "مبانی معماری اطلاعات — Usability.gov / Digital.gov", en: "Information Architecture Basics — Usability.gov" }, url: "https://www.usability.gov/what-and-why/information-architecture.html", type: "docs" },
      ],
      visual: "ux-laws-fitts-hick",
    },
    {
      id: "ux-heuristics-usability",
      title: { fa: "ارزیابی اکتشافی (Heuristics) و تست کاربردپذیری با صدای بلند", en: "Heuristic Evaluation & Think-Aloud Usability Testing" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "ممیزی سریع محصول با ۱۰ اصل اکتشافی نیلسن و اجرای تست کاربردپذیری با ۵ تا ۸ کاربر با پروتکل Think-Aloud برای دیدن دقیق‌ترین نقاط سردرگمی.",
        en: "Audit interfaces rapidly against Nielsen's 10 usability heuristics and run moderated think-aloud sessions to watch real friction unfold.",
      },
      topics: ["Heuristic Evaluation", "Usability Testing", "Think-Aloud Protocol", "Wireframe (Lo-Fi vs Hi-Fi)", "Prototype"],
      skills: [
        { fa: "انجام ارزیابی اکتشافی و رتبه‌بندی شدت مشکلات UX از ۱ تا ۴", en: "Conduct a 10-heuristic audit with clear severity ratings and quick wins" },
        { fa: "هدایت جلسهٔ تست کاربردپذیری بدون راهنمایی کردن یا دفاع از طرح", en: "Moderate a think-aloud usability test silently without nudging participants" },
      ],
      resources: [
        { title: { fa: "ده اصل اکتشافی کاربردپذیری — جیکوب نیلسن", en: "10 Usability Heuristics for User Interface Design — NN/g" }, url: "https://www.nngroup.com/articles/ten-usability-heuristics/", type: "docs" },
      ],
      visual: "visual-hierarchy",
    },
    {
      id: "ux-metrics-ab",
      title: { fa: "سنجش کمی: نرخ موفقیت تسک، امتیاز SUS و تست A/B اخلاقی", en: "Quantitative UX: Task Success, SUS & Ethical A/B Testing" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "ترکیب بینش کیفی با داده‌های قابل دفاع برای ذی‌نفعان: اندازه‌گیری Task Success Rate، زمان انجام کار، پرسشنامهٔ SUS و طراحی آزمایش A/B بدون افتادن در دام Dark Patterns.",
        en: "Pair qualitative insights with rigorous metrics—task success rate, SUS benchmarks, and ethical A/B experiments that reject dark patterns.",
      },
      topics: ["Task Success Rate", "System Usability Scale (SUS)", "A/B Testing (Design)", "Dark Pattern (Deceptive UX)"],
      skills: [
        { fa: "محاسبه و تفسیر امتیاز SUS (معیار جهانی ۶۸+) برای نسخه‌های متوالی محصول", en: "Score and benchmark System Usability Scale (SUS) surveys across releases" },
        { fa: "طراحی فرضیهٔ تست A/B همراه با شاخص نگهبان برای جلوگیری از آسیب به اعتماد کاربر", en: "Pair conversion A/B metrics with guardrail metrics to prevent deceptive UX" },
      ],
      resources: [
        { title: { fa: "راهنمای سنجش SUS — Usability.gov", en: "System Usability Scale (SUS) — Usability.gov" }, url: "https://www.usability.gov/how-to-and-tools/methods/system-usability-scale.html", type: "docs" },
      ],
      visual: "ux-laws-fitts-hick",
    },
  ],
};
