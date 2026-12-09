/**
 * Business Learning Path 3: SaaS Metrics, Retention & Unit Economics
 * Consumed by: src/data/business/paths/index.ts → /domains/business/paths/saas-metrics-unit-economics
 */

import type { LearningPath } from '../../schema';

export const saasMetricsUnitEconomicsPath: LearningPath = {
  slug: 'saas-metrics-unit-economics',
  icon: 'bar-chart-3',
  accent: 'emerald',
  title: {
    fa: 'معیارهای SaaS، ماندگاری و اقتصاد واحد',
    en: 'SaaS Metrics, Retention & Unit Economics',
  },
  tagline: {
    fa: 'خواندن نبض واقعی کسب‌وکار: LTV، CAC، NRR، کوهورت و قانون ۴۰',
    en: 'Read the real vital signs of a business: LTV, CAC, NRR, cohorts, and Rule of 40',
  },
  description: {
    fa: 'بسیاری از کسب‌وکارها با رشد ظاهریِ فروش ورشکست می‌شوند چون روی هر مشتری ضرر می‌دهند. در این مسیر یاد می‌گیرید اقتصاد واحد، دورهٔ بازگشت CAC، نرخ ریزش، تحلیل کوهورت، NRR و کارایی سرمایه را مثل یک مدیر محصول یا CFO ارزیابی کنید.',
    en: 'Many fast-growing ventures fail because they lose money on every customer. Learn to audit unit economics, CAC payback, churn, cohort retention curves, NRR, and capital efficiency like a seasoned operator or CFO.',
  },
  level: 'intermediate',
  totalDuration: { fa: '۴ تا ۶ هفته', en: '4–6 weeks' },
  roles: [
    { fa: 'مدیر محصول رشد', en: 'Growth Product Manager' },
    { fa: 'تحلیل‌گر عملیات درآمد (RevOps)', en: 'Revenue Operations (RevOps) Analyst' },
    { fa: 'مدیر استراتژی و مالی SaaS', en: 'SaaS Finance & Strategy Lead' },
  ],
  stages: [
    {
      id: 'recurring-revenue-foundations',
      title: {
        fa: 'معماری درآمد تکرارشونده: MRR، ARR، ARPU و حاشیهٔ سود ناخالص',
        en: 'Recurring Revenue Architecture: MRR, ARR, ARPU & Gross Margin',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'تفاوت درآمد شناخته‌شده، بیلینگ و MRR/ARR را درک می‌کنید، MRR را به چهار مؤلفه (جدید، توسعه، انقباض، ریزش) تفکیک می‌کنید و می‌بینید چرا حاشیهٔ سود ناخالصِ ۸۰٪ اساس ارزش‌گذاری نرم‌افزار است.',
        en: 'Separate recognized revenue, billings, and MRR/ARR; decompose MRR into New, Expansion, Contraction, and Churned; and understand why ~80% gross margin underpins SaaS multiples.',
      },
      topics: ['Monthly Recurring Revenue (MRR)', 'Annual Recurring Revenue (ARR)', 'ARPU / ARPA', 'Gross Margin (SaaS)'],
      skills: [
        {
          fa: 'ساخت جدول آبشاری MRR (جدید + ارتقا − کاهش − ریزش) برای تشخیص منبع واقعی رشد',
          en: 'Build an MRR waterfall (New + Expansion - Contraction - Churn) to spot true growth drivers',
        },
        {
          fa: 'محاسبهٔ حاشیهٔ سود ناخالص واقعی با لحاظ هزینهٔ سرور، پشتیبانی و استقرار',
          en: 'Compute true SaaS gross margin including hosting, customer support, and onboarding COGS',
        },
      ],
      resources: [
        {
          title: { fa: 'راهنمای معیارهای SaaS از a16z', en: 'a16z — 16 Startup Metrics' },
          url: 'https://a16z.com/16-startup-metrics/',
          type: 'docs',
        },
        {
          title: { fa: 'مبانی درآمد تکرارشونده در Bessemer Venture Partners', en: 'Bessemer Atlas — Cloud Metrics & Benchmarks' },
          url: 'https://www.bvp.com/atlas',
          type: 'docs',
        },
      ],
      visual: 'none',
    },
    {
      id: 'unit-economics-ltv-cac',
      title: {
        fa: 'اقتصاد واحد: نسبت LTV:CAC و دورهٔ بازگشت هزینهٔ جذب',
        en: 'Unit Economics: LTV:CAC Ratio & Payback Period',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'یاد می‌گیرید CAC تمام‌شده (شامل حقوق تیم فروش و بازاریابی) و LTV تعدیل‌شده با حاشیهٔ سود ناخالص را دقیق حساب کنید و چرا دورهٔ بازگشت CAC روی نقدینگی خیلی تعیین‌کننده‌تر از LTV اسمی است.',
        en: 'Calculate fully loaded CAC (including sales and marketing payroll) and gross-margin-adjusted LTV, and see why CAC Payback Period dictates cash survival far more than headline LTV.',
      },
      topics: ['Unit Economics', 'Customer Acquisition Cost (CAC)', 'Lifetime Value (LTV)', 'CAC Payback Period'],
      skills: [
        {
          fa: 'محاسبهٔ LTV با حاشیهٔ سود ناخالص و جلوگیری از اشتباه رایج استفاده از درآمد خام',
          en: 'Compute LTV on gross margin rather than raw revenue to avoid inflating profitability',
        },
        {
          fa: 'ارزیابی سلامت نقدینگی رشد با شاخص دورهٔ بازگشت CAC (کمتر از ۱۲ تا ۱۸ ماه)',
          en: 'Audit growth cash efficiency using CAC payback thresholds (<12–18 months)',
        },
      ],
      resources: [
        {
          title: { fa: 'مقالهٔ کلاسیک SaaS Metrics 2.0 از دیوید اسکاک', en: 'For Entrepreneurs — SaaS Metrics 2.0 by David Skok' },
          url: 'https://www.forentrepreneurs.com/saas-metrics-2/',
          type: 'docs',
        },
        {
          title: { fa: 'مبانی اقتصاد واحد در کتابخانهٔ Y Combinator', en: 'Y Combinator — Unit Economics & Key Metrics' },
          url: 'https://www.ycombinator.com/library/6j-key-metrics',
          type: 'docs',
        },
      ],
      visual: 'unit-economics-ltv-cac',
    },
    {
      id: 'cohorts-retention-stickiness',
      title: {
        fa: 'تحلیل کوهورت، منحنی ماندگاری و چسبندگی (DAU/MAU)',
        en: 'Cohort Analysis, Retention Curves & Stickiness (DAU/MAU)',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'میانگین‌های کلی حقیقت را پنهان می‌کنند؛ با جدول کوهورت می‌بینید کاربران هر ماه پس از ثبت‌نام چطور می‌مانند یا می‌ریزند. همچنین فعال‌سازی (Activation) و زمان رسیدن به ارزش (TTV) را برای مسطح‌کردن منحنی ماندگاری بهینه می‌کنید.',
        en: 'Aggregate averages hide decay. Read cohort tables to see whether retention flattens into a loyal core, and optimize Activation Rate and Time to Value (TTV) to lift the curve early.',
      },
      topics: ['Cohort Analysis', 'Retention Curve', 'DAU / MAU Stickiness', 'Time to Value (TTV)'],
      skills: [
        {
          fa: 'تفسیر جدول مثلثی کوهورت و تشخیص اثر تغییرات محصول روی دسته‌های جدید کاربران',
          en: 'Interpret triangular cohort tables to isolate whether product releases improved retention',
        },
        {
          fa: 'شناسایی لحظهٔ «آها!» (Aha Moment) و کوتاه‌کردن زمان رسیدن به ارزش اولیه',
          en: 'Pinpoint the onboarding Aha Moment and compress Time to Value',
        },
      ],
      resources: [
        {
          title: { fa: 'مقالات ماندگاری و درگیری کاربر از Reforge', en: 'Reforge — Retention & Engagement Deep Dives' },
          url: 'https://www.reforge.com/blog',
          type: 'docs',
        },
        {
          title: { fa: 'راهنمای تحلیل کوهورت و ماندگاری (Amplitude)', en: 'Amplitude — Mastering Retention Guide' },
          url: 'https://amplitude.com/blog/product-retention',
          type: 'docs',
        },
      ],
      visual: 'retention-cohort-curve',
    },
    {
      id: 'churn-nrr-expansion',
      title: {
        fa: 'ریزش مشتری، ماندگاری خالص درآمد (NRR) و رشد منفیِ ریزش',
        en: 'Churn Rate, Net Revenue Retention (NRR) & Negative Churn',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'تفاوت ریزش لوگو (Logo Churn) با ریزش درآمد ناخالص (GRR) و ماندگاری خالص درآمد (NRR) را یاد می‌گیرید و می‌بینید چرا NRR بالای ۱۲۰٪ حتی بدون جذب مشتری جدید، کسب‌وکار را رشد می‌دهد.',
        en: 'Distinguish logo churn, Gross Revenue Retention (GRR), and Net Revenue Retention (NRR), and understand how >120% NRR compounds revenue even with zero new logos.',
      },
      topics: ['Churn Rate', 'Net Revenue Retention (NRR)', 'Land and Expand', 'Activation Rate'],
      skills: [
        {
          fa: 'تفکیک ریزش ارادی از ریزش ناخواسته (خطای پرداخت) و طراحی اقدام اصلاحی برای هرکدام',
          en: 'Separate voluntary churn from involuntary payment failures and address each systematically',
        },
        {
          fa: 'محاسبهٔ GRR و NRR برای تشخیص رشد سالمِ توسعه‌ای از پنهان‌کردن ریزش بالا',
          en: 'Track GRR alongside NRR so expansion never masks an underlying leaky bucket',
        },
      ],
      resources: [
        {
          title: { fa: 'چرا NRR پادشاه معیارهای SaaS است؟ (Bessemer)', en: 'Bessemer — Why Net Dollar Retention Matters' },
          url: 'https://www.bvp.com/atlas/scaling-to-100-million',
          type: 'docs',
        },
        {
          title: { fa: 'راهنمای کاهش ریزش مشتری در Stripe', en: 'Stripe — Understanding & Reducing SaaS Churn' },
          url: 'https://stripe.com/resources/more/churn-rate',
          type: 'docs',
        },
      ],
      visual: 'retention-cohort-curve',
    },
    {
      id: 'efficiency-rule-of-40',
      title: {
        fa: 'کارایی رشد: قانون ۴۰، عدد جادویی و ضریب سوزاندن سرمایه',
        en: 'Growth Efficiency: Rule of 40, Magic Number & Burn Multiple',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'در بازارهای مدرن، «رشد به هر قیمت» شکست می‌خورد. سه سنجهٔ ارشد هیئت‌مدیره—قانون ۴۰، ضریب سوزاندن (Burn Multiple) و عدد جادویی فروش—را برای تعادل میان سرعت رشد و سودآوری می‌آموزید.',
        en: 'Growth at all costs no longer works. Master the three board-level efficiency benchmarks—Rule of 40, Burn Multiple, and SaaS Magic Number—to balance speed and profitability.',
      },
      topics: ['Rule of 40', 'Burn Multiple', 'Magic Number (SaaS)', 'Runway & Burn Rate'],
      skills: [
        {
          fa: 'محاسبهٔ ضریب سوزاندن (Net Burn / Net New ARR) و ارزیابی کارایی سرمایه‌گذاری',
          en: 'Compute Burn Multiple (Net Burn / Net New ARR) to diagnose capital efficiency',
        },
        {
          fa: 'استفاده از عدد جادویی برای تصمیم‌گیری دربارهٔ افزایش یا کاهش بودجهٔ فروش و بازاریابی',
          en: 'Use the SaaS Magic Number to decide when to accelerate or pause sales hiring',
        },
      ],
      resources: [
        {
          title: { fa: 'مقالهٔ Burn Multiple از دیوید سکز (Craft Ventures)', en: 'Craft Ventures — The Burn Multiple' },
          url: 'https://www.craftventures.com/articles/the-burn-multiple',
          type: 'docs',
        },
        {
          title: { fa: 'تحلیل قانون ۴۰ در نرم‌افزار (McKinsey)', en: 'McKinsey — SaaS and the Rule of 40' },
          url: 'https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/saas-and-the-rule-of-40-keys-to-the-critical-value-creation-metric',
          type: 'docs',
        },
      ],
      visual: 'unit-economics-ltv-cac',
    },
  ],
};
