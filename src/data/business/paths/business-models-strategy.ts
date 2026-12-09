/**
 * Business Learning Path 1: Business Models & Competitive Strategy
 * Consumed by: src/data/business/paths/index.ts → /domains/business/paths/business-models-strategy
 */

import type { LearningPath } from '../../schema';

export const businessModelsStrategyPath: LearningPath = {
  slug: 'business-models-strategy',
  icon: 'compass',
  accent: 'indigo',
  title: {
    fa: 'مدل‌های کسب‌وکار و استراتژی رقابتی',
    en: 'Business Models & Competitive Strategy',
  },
  tagline: {
    fa: 'چگونه ارزش بسازیم، بازار را تحلیل کنیم و خندق رقابتی پایدار ایجاد کنیم',
    en: 'How to design value creation, analyze markets, and build durable competitive moats',
  },
  description: {
    fa: 'از طراحی بوم مدل کسب‌وکار و تخمین دقیق اندازهٔ بازار تا تحلیل پنج نیروی پورتر، اثرات شبکه‌ای، استراتژی اقیانوس آبی و زمان‌بندی چرخش استراتژیک (Pivot). این مسیر ذهنیت استراتژیک بنیان‌گذاران و مدیران کسب‌وکار را پایه‌گذاری می‌کند.',
    en: 'From mapping a Business Model Canvas and sizing markets accurately to Porter’s Five Forces, network effects, Blue Ocean positioning, and disciplined pivoting. This path builds the strategic toolkit used by founders and operators.',
  },
  level: 'beginner',
  totalDuration: { fa: '۵ تا ۷ هفته', en: '5–7 weeks' },
  roles: [
    { fa: 'بنیان‌گذار استارتاپ', en: 'Startup Founder' },
    { fa: 'تحلیل‌گر استراتژی کسب‌وکار', en: 'Business Strategy Analyst' },
    { fa: 'مدیر توسعهٔ کسب‌وکار', en: 'Business Development Manager' },
  ],
  stages: [
    {
      id: 'value-creation-bmc',
      title: {
        fa: 'طراحی ارزش و بوم مدل کسب‌وکار',
        en: 'Value Creation & Business Model Canvas',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'یاد می‌گیرید هر کسب‌وکار چگونه برای مشتری ارزش خلق می‌کند، آن را تحویل می‌دهد و بخشی از آن را به‌صورت درآمد جذب می‌کند. بوم نه‌بخشی مدل کسب‌وکار را برای یک ایدهٔ واقعی پر و فرضیه‌های پرریسک آن را مشخص می‌کنید.',
        en: 'Learn how a business creates, delivers, and captures value. Map all nine blocks of the Business Model Canvas for a real venture and isolate the riskiest assumptions before spending capital.',
      },
      topics: ['Business Model Canvas', 'Value Proposition', 'Core Competency', 'Revenue Streams'],
      skills: [
        {
          fa: 'تدوین گزارهٔ ارزش شفاف که درد واقعی مشتری را از ویژگی صرف جدا می‌کند',
          en: 'Write a crisp value proposition that separates real customer pain from feature lists',
        },
        {
          fa: 'تشخیص فرضیه‌های حیاتی مدل درآمدی و ساختار هزینه در صفحهٔ یکم بوم',
          en: 'Identify make-or-break revenue and cost-structure assumptions on a single canvas',
        },
      ],
      resources: [
        {
          title: { fa: 'کتابخانهٔ استارتاپی Y Combinator — ارزیابی ایده‌ها', en: 'Y Combinator Startup Library — Evaluating Ideas' },
          url: 'https://www.ycombinator.com/library',
          type: 'docs',
        },
        {
          title: { fa: 'راهنمای رسمی بوم مدل کسب‌وکار (Strategyzer)', en: 'Strategyzer — Business Model Canvas Guide' },
          url: 'https://www.strategyzer.com/library/the-business-model-canvas',
          type: 'interactive',
        },
      ],
      visual: 'unit-economics-ltv-cac',
    },
    {
      id: 'market-sizing-structure',
      title: {
        fa: 'ساختار صنعت و برآورد واقعی بازار (TAM/SAM/SOM)',
        en: 'Industry Structure & Realistic Market Sizing (TAM/SAM/SOM)',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'به‌جای اعداد کلانِ ساختگی، اندازهٔ بازار را از پایین به بالا (Bottom-Up) محاسبه می‌کنید و با پنج نیروی پورتر می‌سنجید چرا برخی صنایع به‌طور ساختاری سودآورند و برخی در جنگ قیمتی می‌سوزند.',
        en: 'Move past hand-wavy top-down numbers by building bottom-up TAM/SAM/SOM models and using Porter’s Five Forces to see why some industries compound profit while others bleed in price wars.',
      },
      topics: ['TAM / SAM / SOM', "Porter's Five Forces", 'Market Segmentation', 'Bottom-Up Sizing'],
      skills: [
        {
          fa: 'ساخت مدل برآورد بازار پایین‌به‌بالا بر اساس تعداد مشتری هدف و میانگین درآمد سالانه',
          en: 'Build a defensible bottom-up market sizing model from target account counts and ACV',
        },
        {
          fa: 'تحلیل قدرت چانه‌زنی خریداران، تأمین‌کنندگان و تهدید جایگزین‌ها پیش از ورود به صنعت',
          en: 'Evaluate buyer power, supplier leverage, and substitutes before entering an industry',
        },
      ],
      resources: [
        {
          title: { fa: 'مقالهٔ پنج نیروی رقابتی پورتر در HBR', en: 'Harvard Business Review — The Five Competitive Forces' },
          url: 'https://hbr.org/2008/01/the-five-competitive-forces-that-shape-strategy',
          type: 'docs',
        },
        {
          title: { fa: 'راهنمای برآورد بازار از دید سرمایه‌گذاران (Sequoia)', en: 'Sequoia Capital — Sizing Your Market' },
          url: 'https://www.sequoiacap.com/article/writing-a-business-plan/',
          type: 'docs',
        },
      ],
      visual: 'none',
    },
    {
      id: 'moats-network-effects',
      title: {
        fa: 'خندق‌های رقابتی، اثرات شبکه‌ای و هزینهٔ جابه‌جایی',
        en: 'Competitive Moats, Network Effects & Switching Costs',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'تفاوت میان صرفاً «اولین بودن» و داشتن مزیت دفاع‌پذیر را می‌شناسید: اثرات شبکه‌ای مستقیم و غیرمستقیم، صرفه‌جویی مقیاس، هزینهٔ جابه‌جایی، یکپارچه‌سازی عمودی و چرخ‌دندهٔ خودتقویت‌شونده.',
        en: 'Distinguish being first from being defensible: direct and cross-side network effects, economies of scale, high switching costs, vertical integration, and compounding flywheels.',
      },
      topics: ['Competitive Moat', 'Network Effects', 'Switching Costs', 'Flywheel Effect'],
      skills: [
        {
          fa: 'تشخیص نوع خندق رقابتی واقعی یک محصول و نقاط ضعف آن در برابر تازه‌واردها',
          en: 'Diagnose which moat genuinely protects a business and where challengers can attack',
        },
        {
          fa: 'طراحی مکانیزم‌های چرخ‌دنده (Flywheel) که رشد را در طول زمان ارزان‌تر می‌کند',
          en: 'Design compounding flywheel loops that lower marginal acquisition cost over time',
        },
      ],
      resources: [
        {
          title: { fa: 'کتابچهٔ اثرات شبکه‌ای از NFX', en: 'NFX — The Network Effects Manual' },
          url: 'https://www.nfx.com/post/network-effects-manual',
          type: 'docs',
        },
        {
          title: { fa: 'تحلیل‌های استراتژی پلتفرم و تجمیع‌کننده‌ها (Stratechery)', en: 'Stratechery — Aggregation Theory' },
          url: 'https://stratechery.com/2015/aggregation-theory/',
          type: 'docs',
        },
      ],
      visual: 'funnel-vs-growth-loop',
    },
    {
      id: 'platforms-marketplaces',
      title: {
        fa: 'پلتفرم‌ها، بازارگاه‌های دوطرفه و نوآوری تحول‌آفرین',
        en: 'Platforms, Two-Sided Marketplaces & Disruptive Innovation',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'با معمای «مرغ و تخم‌مرغ» در بازارگاه‌های دوطرفه، نرخ کمیسیون (Take Rate)، نقدینگی بازار و چگونگی شکست‌دادن غول‌های مستقر از طریق نوآوری تحول‌آفرین و اقیانوس آبی آشنا می‌شوید.',
        en: 'Master the chicken-and-egg liquidity problem of two-sided marketplaces, take-rate trade-offs, and how entrants outflank incumbents via disruptive innovation and Blue Ocean curves.',
      },
      topics: ['Two-Sided Marketplace', 'Platform Business Model', 'Disruptive Innovation', 'Blue Ocean Strategy'],
      skills: [
        {
          fa: 'انتخاب سمت محدودکنندهٔ بازارگاه برای حل مسئلهٔ نقدینگی اولیه در یک جغرافیا یا نیچ',
          en: 'Constrain initial marketplace scope to solve cold-start liquidity on the scarcer side',
        },
        {
          fa: 'ترسیم منحنی ارزش اقیانوس آبی با چارچوب حذف، کاهش، افزایش و خلق',
          en: 'Draw a Blue Ocean value curve using the Eliminate-Reduce-Raise-Create grid',
        },
      ],
      resources: [
        {
          title: { fa: 'مجموعه مقالات بازارگاه‌ها از a16z', en: 'a16z — Marketplace 100 & Liquidity Playbooks' },
          url: 'https://a16z.com/marketplace-100/',
          type: 'docs',
        },
        {
          title: { fa: 'مرور رسمی استراتژی اقیانوس آبی', en: 'Blue Ocean Strategy — Tools & Frameworks' },
          url: 'https://www.blueoceanstrategy.com/what-is-blue-ocean-strategy/',
          type: 'docs',
        },
      ],
      visual: 'none',
    },
    {
      id: 'gtm-and-pivoting',
      title: {
        fa: 'استراتژی ورود به بازار (GTM) و تصمیم‌گیری برای چرخش (Pivot)',
        en: 'Go-to-Market (GTM) & Disciplined Pivoting',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'می‌آموزید چگونه اولین بخش بازار (Beachhead) را انتخاب کنید، کانال توزیع را با مدل درآمدی هم‌راستا کنید و با شواهد کمی بفهمید چه زمانی باید بر استراتژی پافشاری کرد و چه زمانی چرخش هدفمند (Pivot) انجام داد.',
        en: 'Learn to pick an initial beachhead segment, align distribution channels with price point, and read empirical signals to know when to persevere versus execute a targeted pivot.',
      },
      topics: ['Go-to-Market (GTM)', 'Pivot', 'First-Mover Advantage', 'Vertical Integration'],
      skills: [
        {
          fa: 'تدوین برنامهٔ ورود به بازار یک‌صفحه‌ای شامل مشتری ایده‌آل، پیام کلیدی و کانال اولیه',
          en: 'Draft a one-page GTM brief covering ICP, positioning message, and primary channel',
        },
        {
          fa: 'تفکیک چرخش استراتژیک مبتنی بر داده از تغییر مسیر هیجانی در استارتاپ‌ها',
          en: 'Separate evidence-based strategic pivots from reactive thrashing',
        },
      ],
      resources: [
        {
          title: { fa: 'راهنمای ورود به بازار استارتاپ‌ها (Stripe Atlas)', en: 'Stripe Atlas — Startup Guides & GTM' },
          url: 'https://stripe.com/atlas/guides',
          type: 'docs',
        },
        {
          title: { fa: 'چه زمانی و چگونه Pivot کنیم؟ (Y Combinator)', en: 'Y Combinator — How and When to Pivot' },
          url: 'https://www.ycombinator.com/library/5v-how-to-pivot',
          type: 'docs',
        },
      ],
      visual: 'okr-cascade-alignment',
    },
  ],
};
