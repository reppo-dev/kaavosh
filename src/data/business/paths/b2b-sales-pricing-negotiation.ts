/**
 * Business Learning Path 5: B2B Sales, Pricing & Principled Negotiation
 * Consumed by: src/data/business/paths/index.ts → /domains/business/paths/b2b-sales-pricing-negotiation
 */

import type { LearningPath } from '../../schema';

export const b2bSalesPricingNegotiationPath: LearningPath = {
  slug: 'b2b-sales-pricing-negotiation',
  icon: 'handshake',
  accent: 'amber',
  title: {
    fa: 'فروش B2B، قیمت‌گذاری و مذاکرهٔ اصولی',
    en: 'B2B Sales, Pricing & Principled Negotiation',
  },
  tagline: {
    fa: 'از مدیریت قیف فروش سازمانی و معماری قیمت تا مذاکرهٔ حرفه‌ای با BATNA و ZOPA',
    en: 'From enterprise sales pipelines and value-based pricing to BATNA and ZOPA negotiation',
  },
  description: {
    fa: 'فروش سازمانی «متقاعدسازی پرحرف» نیست؛ حل مسئلهٔ اقتصادی خریدار است. این مسیر شما را با چرخهٔ فروش B2B، چارچوب MEDDPICC، قیمت‌گذاری مبتنی بر ارزش، استراتژی Land & Expand و مذاکرهٔ اصولی هاروارد آشنا می‌کند.',
    en: 'Enterprise sales is not slick persuasion—it is diagnosing a buyer’s economic problem. Master B2B pipelines, MEDDPICC qualification, value-based pricing architecture, Land & Expand customer success, and principled negotiation.',
  },
  level: 'intermediate',
  totalDuration: { fa: '۵ تا ۶ هفته', en: '5–6 weeks' },
  roles: [
    { fa: 'مدیر فروش سازمانی (AE)', en: 'Account Executive (AE)' },
    { fa: 'مدیر موفقیت مشتری (CSM)', en: 'Customer Success Manager' },
    { fa: 'بنیان‌گذار در مرحلهٔ فروش اولیه', en: 'Founder-Led Sales Lead' },
  ],
  stages: [
    {
      id: 'b2b-pipeline-discovery',
      title: {
        fa: 'قیف فروش B2B، جلسهٔ کشف (Discovery) و ارزیابی با MEDDPICC',
        en: 'B2B Sales Pipeline, Discovery Calls & MEDDPICC Qualification',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'نقش SDR و AE، تفاوت MQL و SQL، و اجرای جلسهٔ کشف بدون نمایش زودهنگام دمو را می‌آموزید. با چارچوب MEDDPICC می‌سنجید آیا واقعاً معیار اقتصادی، حامی داخلی (Champion) و خریدار نهایی درگیر هستند یا معامله سراب است.',
        en: 'Clarify SDR vs AE handoffs and MQL vs SQL criteria, run discovery calls before jumping into demos, and qualify deals rigorously with MEDDPICC so phantom deals never clog your forecast.',
      },
      topics: ['Sales Pipeline', 'Discovery Call', 'Lead Qualification (MEDDPICC)', 'Champion & Economic Buyer'],
      skills: [
        {
          fa: 'اجرای جلسهٔ کشف ساختاری که هزینهٔ «انجام‌ندادن هیچ کاری» را برای مشتری آشکار می‌کند',
          en: 'Lead structured discovery calls that quantify the buyer’s cost of inaction',
        },
        {
          fa: 'ارزیابی سلامت معاملات سازمانی بر اساس وجود حامی داخلی واقعی و فرآیند تصمیم‌گیری شفاف',
          en: 'Audit enterprise deals for an authentic internal champion and verified decision process',
        },
      ],
      resources: [
        {
          title: { fa: 'راهنمای فروش برای بنیان‌گذاران در Y Combinator', en: 'Y Combinator — Founder-Led B2B Sales Guide' },
          url: 'https://www.ycombinator.com/library/5z-the-founder-s-guide-to-b2b-sales',
          type: 'docs',
        },
        {
          title: { fa: 'مقالات مدیریت فروش و قیف در HubSpot Sales', en: 'HubSpot — B2B Sales Pipeline & Qualification' },
          url: 'https://blog.hubspot.com/sales',
          type: 'docs',
        },
      ],
      visual: 'none',
    },
    {
      id: 'enterprise-poc-channels',
      title: {
        fa: 'چرخهٔ فروش سازمانی: PoC، RFP و کانال‌های شراکتی',
        en: 'Enterprise Deals: PoC, RFP & Channel Partnerships',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'یاد می‌گیرید چگونه اثبات مفهوم (PoC) زمان‌بندی‌شده با معیار موفقیت مشترک تعریف کنید، در برابر RFPهای ازپیش‌نوشته‌شده هوشمندانه تصمیم بگیرید و از کانال‌های شراکتی و نمایندگان فروش (VAR) برای توسعهٔ بازار بهره ببرید.',
        en: 'Scope time-boxed Proofs of Concept with mutual exit criteria, decide when to walk away from rigged RFPs, and expand distribution through resellers, VARs, and white-label channel partners.',
      },
      topics: ['Enterprise Sales Cycle', 'Proof of Concept (PoC)', 'Request for Proposal (RFP)', 'Channel Partnerships'],
      skills: [
        {
          fa: 'تنظیم برنامهٔ اقدام مشترک (Mutual Action Plan) و معیار پذیرش روشن پیش از شروع PoC',
          en: 'Agree on written success criteria and a Mutual Action Plan before starting any PoC',
        },
        {
          fa: 'طراحی انگیزهٔ تجاری شریک کانال بدون تضاد منافع با تیم فروش مستقیم',
          en: 'Structure partner margins and deal registration to avoid direct-sales channel conflict',
        },
      ],
      resources: [
        {
          title: { fa: 'راهنمای فروش سازمانی از a16z', en: 'a16z — Enterprise Sales & Go-to-Market' },
          url: 'https://a16z.com/enterprise/',
          type: 'docs',
        },
        {
          title: { fa: 'مبانی فروش B2B در Stripe Atlas', en: 'Stripe Atlas — B2B Sales for Startups' },
          url: 'https://stripe.com/atlas/guides/business-of-saas',
          type: 'docs',
        },
      ],
      visual: 'none',
    },
    {
      id: 'value-based-pricing-architecture',
      title: {
        fa: 'معماری قیمت‌گذاری: مبتنی بر ارزش، پلکانی و مصرف‌محور',
        en: 'Pricing Architecture: Value-Based, Tiered & Usage-Based',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'چرا قیمت‌گذاری «هزینه به‌علاوهٔ سود» پول را روی میز می‌گذارد؟ با سنجش تمایل به پرداخت (WTP)، کشش قیمتی، انتخاب واحد ارزش (صندلی، مصرف یا خروجی)، لنگراندازی (Anchoring) و بسته‌بندی (Bundling) آشنا می‌شوید.',
        en: 'Learn why cost-plus leaves massive margin on the table. Design pricing around Willingness to Pay (WTP), value metrics (seats vs usage), tiered Good-Better-Best anchoring, and strategic bundling.',
      },
      topics: ['Value-Based Pricing', 'Willingness to Pay (WTP)', 'Usage-Based Pricing', 'Bundling & Unbundling'],
      skills: [
        {
          fa: 'انتخاب معیار قیمت‌گذاری (Value Metric) که همراه با رشد ارزش برای مشتری به‌طور طبیعی بالا می‌رود',
          en: 'Pick a value metric that scales naturally as customers derive more value',
        },
        {
          fa: 'تفکیک حاشیهٔ سود (Margin) از اضافه‌بها (Markup) و جلوگیری از تخفیف‌دهی بی‌انضباط',
          en: 'Distinguish Margin from Markup and enforce disciplined give-get discounting rules',
        },
      ],
      resources: [
        {
          title: { fa: 'راهنمای جامع قیمت‌گذاری SaaS (Paddle / ProfitWell)', en: 'Paddle — SaaS Pricing Strategy Guides' },
          url: 'https://www.paddle.com/resources/pricing',
          type: 'docs',
        },
        {
          title: { fa: 'قیمت‌گذاری استارتاپ در کتابخانهٔ Y Combinator', en: 'Y Combinator — Startup Pricing 101' },
          url: 'https://www.ycombinator.com/library/6h-startup-pricing-101',
          type: 'docs',
        },
      ],
      visual: 'unit-economics-ltv-cac',
    },
    {
      id: 'principled-negotiation-batna-zopa',
      title: {
        fa: 'مذاکرهٔ اصولی: BATNA، ZOPA و تبدیل تقابل به خلق ارزش',
        en: 'Principled Negotiation: BATNA, ZOPA & Value Creation',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'با مفاهیم کلیدی مکتب مذاکرهٔ هاروارد—بهترین جایگزین در صورت عدم توافق (BATNA)، منطقهٔ توافق ممکن (ZOPA)، قیمت رزرو و تفکیک «موضع» از «منفعت»—یاد می‌گیرید بدون تخریب رابطه، قراردادهای برد-برد ببندید.',
        en: 'Apply Harvard’s principled negotiation toolkit—BATNA, ZOPA, reservation prices, and separating positions from underlying interests—to close durable win-win agreements without eroding trust.',
      },
      topics: ['BATNA', 'ZOPA (Zone of Possible Agreement)', 'Principled Negotiation', 'Discounting Discipline'],
      skills: [
        {
          fa: 'محاسبهٔ نقطهٔ انصراف و تقویت BATNA پیش از نشستن پای میز مذاکرهٔ قیمت یا قرارداد',
          en: 'Define your walk-away point and strengthen your BATNA before entering any negotiation',
        },
        {
          fa: 'استفاده از مبادلهٔ «بده-بستان» (مثلاً تخفیف در ازای قرارداد دوساله یا پیش‌پرداخت سالانه)',
          en: 'Trade multi-issue concessions (e.g., annual prepayment or case study in exchange for a discount)',
        },
      ],
      resources: [
        {
          title: { fa: 'برنامهٔ مذاکرهٔ دانشکدهٔ حقوق هاروارد (PON)', en: 'Program on Negotiation at Harvard Law School — BATNA & ZOPA' },
          url: 'https://www.pon.harvard.edu/tag/batna/',
          type: 'docs',
        },
        {
          title: { fa: 'مقالات مذاکرهٔ اصولی در Harvard Business Review', en: 'Harvard Business Review — Negotiation Topic Hub' },
          url: 'https://hbr.org/topic/subject/negotiation',
          type: 'docs',
        },
      ],
      visual: 'negotiation-zopa-batna',
    },
    {
      id: 'customer-success-land-expand',
      title: {
        fa: 'موفقیت مشتری (Customer Success)، استقرار و Land & Expand',
        en: 'Customer Success, Onboarding & Land-and-Expand',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'بستن قرارداد پایان کار نیست؛ آغاز رابطهٔ چندساله است. یاد می‌گیرید چطور استقرار سریع (Onboarding)، بررسی‌های فصلی ارزش (QBR) و توسعهٔ حساب (Expansion) را برای به حداکثر رساندن NRR مدیریت کنید.',
        en: 'Signing the contract is day one of the relationship. Build proactive Customer Success health scores, executive business reviews, and expansion motions that turn initial beachheads into enterprise accounts.',
      },
      topics: ['Customer Success (CS)', 'Land and Expand', 'Annual Contract Value (ACV)', 'Subscription Fatigue'],
      skills: [
        {
          fa: 'طراحی شاخص سلامت حساب مشتری (Health Score) برای شناسایی زودهنگام خطر ریزش',
          en: 'Build a customer health score combining usage depth and sponsor engagement to flag churn early',
        },
        {
          fa: 'تبدیل موفقیت یک تیم اولیه در سازمان به قرارداد جامع کل شرکت (Land and Expand)',
          en: 'Turn one high-performing department deployment into an organization-wide expansion',
        },
      ],
      resources: [
        {
          title: { fa: 'راهنمای موفقیت مشتری و توسعهٔ درآمد (Gainsight)', en: 'Gainsight — Essential Guide to Customer Success' },
          url: 'https://www.gainsight.com/essential-guide-to-customer-success/',
          type: 'docs',
        },
        {
          title: { fa: 'مقالات مدیریت درآمد و موفقیت مشتری در OpenView', en: 'OpenView — Expansion & Customer Success' },
          url: 'https://openviewpartners.com/blog/',
          type: 'docs',
        },
      ],
      visual: 'retention-cohort-curve',
    },
  ],
};
