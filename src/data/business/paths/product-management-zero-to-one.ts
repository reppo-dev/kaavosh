/**
 * Business Learning Path 2: Product Management: Zero to One
 * Consumed by: src/data/business/paths/index.ts → /domains/business/paths/product-management-zero-to-one
 */

import type { LearningPath } from '../../schema';

export const productManagementZeroToOnePath: LearningPath = {
  slug: 'product-management-zero-to-one',
  icon: 'lightbulb',
  accent: 'violet',
  title: {
    fa: 'مدیریت محصول: از ایده تا تناسب محصول و بازار',
    en: 'Product Management: Zero to One',
  },
  tagline: {
    fa: 'کشف مسئلهٔ واقعی، اولویت‌بندی بی‌رحمانه و خروج از تلهٔ «کارخانهٔ ویژگی»',
    en: 'Discover real customer problems, prioritize ruthlessly, and escape the feature factory',
  },
  description: {
    fa: 'مسیر کامل مدیر محصول مدرن: از مصاحبه‌های کشف مستمر و درخت فرصت-راه‌حل (OST) تا نوشتن PRD شفاف، اولویت‌بندی با RICE و مدل کانو، انتخاب معیار ستارهٔ قطبی و هدایت نقشهٔ راه نتیجه‌محور.',
    en: 'The complete modern PM craft: from continuous discovery interviews and Opportunity Solution Trees to crisp PRDs, RICE and Kano prioritization, North Star Metrics, and outcome-driven roadmaps.',
  },
  level: 'beginner',
  totalDuration: { fa: '۶ تا ۸ هفته', en: '6–8 weeks' },
  roles: [
    { fa: 'مدیر محصول (PM)', en: 'Product Manager' },
    { fa: 'مالک محصول (Product Owner)', en: 'Product Owner' },
    { fa: 'بنیان‌گذار محصول‌محور', en: 'Product-Minded Founder' },
  ],
  stages: [
    {
      id: 'discovery-jtbd',
      title: {
        fa: 'کشف محصول، کارهای انجام‌دادنی (JTBD) و درخت فرصت',
        en: 'Product Discovery, Jobs-to-Be-Done & Opportunity Trees',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'پیش از نوشتن حتی یک خط کد، یاد می‌گیرید با مصاحبه‌های رفتاری (نه سوال‌های فرضی)، «کار واقعی» مشتری را کشف کنید و با درخت فرصت-راه‌حل، ایدهٔ محصول را مستقیم به هدف کسب‌وکار پیوند بزنید.',
        en: 'Before writing a line of code, learn to uncover real customer Jobs-to-Be-Done through past-behavior interviews and link product ideas directly to business outcomes with an Opportunity Solution Tree.',
      },
      topics: ['Product Discovery', 'Jobs-to-Be-Done (JTBD)', 'Opportunity Solution Tree', 'Continuous Discovery'],
      skills: [
        {
          fa: 'طراحی مصاحبهٔ کشف محصول بدون پرسش‌های القایی دربارهٔ آینده',
          en: 'Run unbiased discovery interviews anchored in specific past customer behaviors',
        },
        {
          fa: 'ترسیم درخت فرصت-راه‌حل برای مقایسهٔ چند راه‌حل جایگزین در برابر یک فرصت مشخص',
          en: 'Map an Opportunity Solution Tree comparing multiple candidate solutions per opportunity',
        },
      ],
      resources: [
        {
          title: { fa: 'مقالات کشف محصول از Silicon Valley Product Group', en: 'SVPG — Product Discovery Articles' },
          url: 'https://www.svpg.com/articles/',
          type: 'docs',
        },
        {
          title: { fa: 'راهنمای درخت فرصت-راه‌حل (Product Talk)', en: 'Product Talk — Opportunity Solution Trees' },
          url: 'https://www.producttalk.org/opportunity-solution-trees/',
          type: 'docs',
        },
      ],
      visual: 'okr-cascade-alignment',
    },
    {
      id: 'mvp-pmf-validation',
      title: {
        fa: 'ساخت MVP هوشمندانه و سنجش تناسب محصول و بازار (PMF)',
        en: 'Smart MVPs & Measuring Product-Market Fit (PMF)',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'می‌فهمید چرا MVP به‌معنای «نسخهٔ ناقص و پرخطا» نیست، بلکه کوچک‌ترین آزمایش برای اثبات ارزش است؛ و چگونه با منحنی ماندگاری و آزمون شون الیس، رسیدن به PMF را بدون خودفریبی بسنجید.',
        en: 'Understand why an MVP is the smallest experiment that proves value—not a broken half-product—and how to verify genuine PMF with retention curves and Sean Ellis surveys rather than vanity metrics.',
      },
      topics: ['Minimum Viable Product (MVP)', 'Product-Market Fit (PMF)', 'Dogfooding', 'Beta Launch & Rollout'],
      skills: [
        {
          fa: 'انتخاب سریع‌ترین نوع آزمایش (کانسیرج، جادوگر شهر اُز، یا پروتوتایپ) برای هر فرضیه',
          en: 'Pick the fastest experiment format (concierge, Wizard of Oz, prototype) for each risk',
        },
        {
          fa: 'تشخیص نشانه‌های واقعی PMF (ماندگاری مسطح و کشش ارگانیک) از هیجان اولیهٔ لانچ',
          en: 'Distinguish genuine PMF (flattening retention and organic pull) from launch spikes',
        },
      ],
      resources: [
        {
          title: { fa: 'کتابخانهٔ Y Combinator — راهنمای واقعی MVP', en: 'Y Combinator — How to Plan an MVP' },
          url: 'https://www.ycombinator.com/library/6f-how-to-plan-an-mvp',
          type: 'docs',
        },
        {
          title: { fa: 'چارچوب Superhuman برای اندازه‌گیری PMF (First Round)', en: 'First Round Review — How Superhuman Built an Engine to Find PMF' },
          url: 'https://review.firstround.com/how-superhuman-built-an-engine-to-find-product-market-fit',
          type: 'docs',
        },
      ],
      visual: 'retention-cohort-curve',
    },
    {
      id: 'prioritization-frameworks',
      title: {
        fa: 'اولویت‌بندی علمی: RICE، مدل کانو و MoSCoW',
        en: 'Disciplined Prioritization: RICE, Kano Model & MoSCoW',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'از دام تصمیم‌گیری بر اساس «بلندترین صدا در جلسه» (HiPPO) خارج می‌شوید. یاد می‌گیرید ویژگی‌ها را با فرمول RICE وزن‌دهی کنید، نیازهای پایه و هیجان‌انگیز را در مدل کانو تفکیک کنید و با «نه» گفتنِ مستدل اعتماد بسازید.',
        en: 'Escape HiPPO (Highest Paid Person’s Opinion) decisions by scoring bets with RICE, separating must-haves from delighters via the Kano model, and saying no with transparent evidence.',
      },
      topics: ['RICE Prioritization', 'Kano Model', 'MoSCoW Method', 'Feature Factory'],
      skills: [
        {
          fa: 'محاسبهٔ امتیاز RICE و کشف تلهٔ پروژه‌های کم‌اطمینان و پرهزینه',
          en: 'Score roadmap candidates with RICE and expose low-confidence effort sinks',
        },
        {
          fa: 'دسته‌بندی خواسته‌های کاربران به نیاز پایه، عملکردی و شگفتی‌ساز در مدل کانو',
          en: 'Classify customer requests into Basic, Performance, and Delighter curves',
        },
      ],
      resources: [
        {
          title: { fa: 'مقالهٔ اصلی اولویت‌بندی RICE از Intercom', en: 'Intercom — RICE: Simple Prioritization for Product Managers' },
          url: 'https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/',
          type: 'docs',
        },
        {
          title: { fa: 'راهنمای کامل مدل کانو (Folding Burritos)', en: 'Folding Burritos — The Complete Guide to the Kano Model' },
          url: 'https://foldingburritos.com/blog/kano-model/',
          type: 'docs',
        },
      ],
      visual: 'rice-prioritization',
    },
    {
      id: 'prd-story-mapping-dual-track',
      title: {
        fa: 'نوشتن PRD شفاف، نقشه‌کشی داستان کاربر و چابک دومسیره',
        en: 'Crisp PRDs, User Story Mapping & Dual-Track Agile',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'به‌جای سندهای صدصفحه‌ای که هیچ‌کس نمی‌خواند، PRD یک‌تا‌سه‌صفحه‌ای می‌نویسید که مسئله، معیار موفقیت، محدودهٔ خارج از کار و ریسک‌ها را شفاف می‌کند؛ و کشف را هم‌زمان با تحویل در چابک دومسیره هماهنگ می‌سازید.',
        en: 'Replace unread 50-page specs with crisp 1–3 page PRDs clarifying problem, success metrics, non-goals, and risks, while running discovery alongside engineering delivery in Dual-Track Agile.',
      },
      topics: ['Product Requirements Document (PRD)', 'User Story Mapping', 'Dual-Track Agile', 'Product Roadmap'],
      skills: [
        {
          fa: 'نوشتن PRD ساختاریافته همراه با بخش صریح «خارج از محدوده» (Non-Goals)',
          en: 'Write an actionable PRD with explicit success metrics and non-goals',
        },
        {
          fa: 'تبدیل سفر کاربر به برش‌های قابل‌انتشار (Release Slices) با User Story Mapping',
          en: 'Slice end-to-end user journeys into deliverable releases via Story Mapping',
        },
      ],
      resources: [
        {
          title: { fa: 'الگوها و راهنمای مدیریت محصول در Atlassian', en: 'Atlassian Agile Coach — Product Management & Roadmaps' },
          url: 'https://www.atlassian.com/agile/product-management',
          type: 'docs',
        },
        {
          title: { fa: 'نقشه‌کشی داستان کاربر از جف پاتون', en: 'Jeff Patton — User Story Mapping Overview' },
          url: 'https://www.jpattonassociates.com/user-story-mapping/',
          type: 'book',
        },
      ],
      visual: 'none',
    },
    {
      id: 'north-star-plg-sunset',
      title: {
        fa: 'معیار ستارهٔ قطبی، رشد محصول‌محور (PLG) و بازنشستگی ویژگی',
        en: 'North Star Metrics, Product-Led Growth & Product Sunsetting',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'معیار ستارهٔ قطبی و درخت ورودی‌های آن را برای محصول تعریف می‌کنید، تجربهٔ خودخدمت (Self-Serve) رشد محصول‌محور را طراحی می‌کنید و یاد می‌گیرید ویژگی‌های کم‌مصرف را با احترام بازنشسته (Sunset) کنید.',
        en: 'Define a North Star Metric and its input tree, craft self-serve PLG onboarding moments, and learn the overlooked discipline of gracefully sunsetting underperforming features.',
      },
      topics: ['North Star Metric', 'Product-Led Growth (PLG)', 'Product Sunset', 'Activation Rate'],
      skills: [
        {
          fa: 'تعریف معیار ستارهٔ قطبی که ارزش تحویل‌شده به مشتری را پیش‌نگرانه اندازه می‌گیرد',
          en: 'Define a North Star Metric that acts as a leading indicator of delivered customer value',
        },
        {
          fa: 'اجرای برنامهٔ بازنشستگی ویژگی بدون آسیب به اعتماد کاربران وفادار',
          en: 'Execute a clean feature sunset with migration guidance and clear communication',
        },
      ],
      resources: [
        {
          title: { fa: 'کتابچهٔ معیار ستارهٔ قطبی از Amplitude', en: 'Amplitude — The North Star Playbook' },
          url: 'https://amplitude.com/books/north-star',
          type: 'book',
        },
        {
          title: { fa: 'مرجع رشد محصول‌محور از OpenView', en: 'OpenView — What Is Product-Led Growth?' },
          url: 'https://openviewpartners.com/product-led-growth/',
          type: 'docs',
        },
      ],
      visual: 'funnel-vs-growth-loop',
    },
  ],
};
