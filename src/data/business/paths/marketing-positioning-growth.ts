/**
 * Business Learning Path 4: Marketing, Positioning & Growth Loops
 * Consumed by: src/data/business/paths/index.ts → /domains/business/paths/marketing-positioning-growth
 */

import type { LearningPath } from '../../schema';

export const marketingPositioningGrowthPath: LearningPath = {
  slug: 'marketing-positioning-growth',
  icon: 'megaphone',
  accent: 'rose',
  title: {
    fa: 'بازاریابی، جایگاه‌یابی و حلقه‌های رشد',
    en: 'Marketing, Positioning & Growth Loops',
  },
  tagline: {
    fa: 'از تعریف دقیق مشتری ایده‌آل و جایگاه‌یابی تا ساخت موتورهای رشد مرکب',
    en: 'From razor-sharp ICP and positioning to building self-compounding growth loops',
  },
  description: {
    fa: 'بازاریابی حرفه‌ای یعنی ساختن درک شفاف از چرایی برتری محصول قبل از خرج‌کردن روی تبلیغات. این مسیر شما را از پروفایل مشتری ایده‌آل (ICP)، جایگاه‌یابی و قیف AARRR تا حلقه‌های رشد، سئو، بازاریابی جامعه‌محور و مدل‌های اسناد (Attribution) هدایت می‌کند.',
    en: 'Great marketing makes your product’s advantage unmistakable before spending a dollar on ads. Move from ICP and positioning through AARRR funnels, compounding growth loops, SEO content moats, community growth, and realistic attribution.',
  },
  level: 'beginner',
  totalDuration: { fa: '۵ تا ۶ هفته', en: '5–6 weeks' },
  roles: [
    { fa: 'مدیر بازاریابی محصول (PMM)', en: 'Product Marketing Manager (PMM)' },
    { fa: 'متخصص رشد (Growth Marketer)', en: 'Growth Marketer' },
    { fa: 'استراتژیست برند و محتوا', en: 'Brand & Content Strategist' },
  ],
  stages: [
    {
      id: 'icp-segmentation-positioning',
      title: {
        fa: 'پروفایل مشتری ایده‌آل (ICP)، بخش‌بندی و جایگاه‌یابی',
        en: 'Ideal Customer Profile (ICP), Segmentation & Positioning',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'با روش پنج‌مرحله‌ای آپریل دانفورد یاد می‌گیرید جایگاه‌یابی را بر اساس جایگزین‌های واقعی مشتری، ویژگی‌های منحصربه‌فرد، ارزش اثبات‌شده و دسته‌بندی بازار تعریف کنید—نه شعارهای تبلیغاتی توخالی.',
        en: 'Use April Dunford’s positioning methodology—competitive alternatives, unique attributes, proven value, target ICP, and market category—so prospects instantly grasp why you win.',
      },
      topics: ['Positioning', 'Ideal Customer Profile (ICP)', 'Customer Segmentation', 'Category Design'],
      skills: [
        {
          fa: 'تدوین سند جایگاه‌یابی شفاف با مقایسهٔ دقیق در برابر رقیب یا راه‌حل فعلی مشتری (مثلاً اکسل)',
          en: 'Draft a positioning canvas anchored against the real status-quo alternative (e.g., spreadsheets)',
        },
        {
          fa: 'تفکیک مشتریان هدف ایده‌آل از مشتریانی که هزینهٔ پشتیبانی بالا و ریزش سریع دارند',
          en: 'Separate high-LTV ideal customers from poor-fit segments that drain support and churn fast',
        },
      ],
      resources: [
        {
          title: { fa: 'راهنمای جایگاه‌یابی از April Dunford', en: 'April Dunford — Obviously Awesome Positioning Guide' },
          url: 'https://www.aprildunford.com/books',
          type: 'book',
        },
        {
          title: { fa: 'اصول بازاریابی محصول در First Round Review', en: 'First Round Review — Product Marketing & Positioning' },
          url: 'https://review.firstround.com/articles',
          type: 'docs',
        },
      ],
      visual: 'none',
    },
    {
      id: 'aarrr-funnel-landing-cro',
      title: {
        fa: 'قیف دزدان دریایی (AARRR) و بهینه‌سازی نرخ تبدیل صفحهٔ فرود',
        en: 'AARRR Pirate Metrics & Landing Page Conversion',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'پنج گام جذب، فعال‌سازی، ماندگاری، ارجاع و درآمد را اندازه‌گیری می‌کنید، گلوگاه اصلی ریزش در قیف را می‌یابید و ساختار پیام، اثبات اجتماعی و دعوت به اقدام (CTA) صفحهٔ فرود را بهینه می‌سازید.',
        en: 'Instrument Acquisition, Activation, Retention, Referral, and Revenue; isolate the biggest drop-off bottleneck; and optimize landing-page clarity, social proof, and calls to action.',
      },
      topics: ['AARRR Pirate Metrics', 'Conversion Funnel', 'Landing Page Optimization', 'Freemium Conversion'],
      skills: [
        {
          fa: 'تشخیص گلوگاه دارای بیشترین اهرم در قیف تبدیل به‌جای صرف بودجه روی ترافیک بیشتر',
          en: 'Locate the highest-leverage conversion leak before pouring budget into top-of-funnel traffic',
        },
        {
          fa: 'بازنویسی بخش بالای صفحهٔ فرود (Hero) برای پاسخ به سه سوال: چیست، برای کیست و چه سودی دارد',
          en: 'Rewrite above-the-fold copy to answer what it is, who it serves, and why it matters in 5 seconds',
        },
      ],
      resources: [
        {
          title: { fa: 'کتابچهٔ بهینه‌سازی تبدیل و بازاریابی رشد (CXL)', en: 'CXL — Conversion Optimization Guides' },
          url: 'https://cxl.com/blog/',
          type: 'docs',
        },
        {
          title: { fa: 'راهنمای رشد استارتاپ از Y Combinator', en: 'Y Combinator — Startup Growth Guide' },
          url: 'https://www.ycombinator.com/library/4A-a-guide-to-seed-fundraising',
          type: 'docs',
        },
      ],
      visual: 'funnel-vs-growth-loop',
    },
    {
      id: 'growth-loops-virality',
      title: {
        fa: 'حلقه‌های رشد مرکب، ضریب ویروسی (K-Factor) و حلقهٔ ارجاع',
        en: 'Compounding Growth Loops, K-Factor & Referral Loops',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'می‌بینید چرا قیف‌های خطی تبلیغاتی با گران‌شدن کلیک کند می‌شوند، اما حلقه‌های رشد (محتوایی، ویروسی، محصولی) خروجی هر چرخه را به ورودی چرخهٔ بعد تبدیل می‌کنند و مزیت توزیع پایدار می‌سازند.',
        en: 'See why linear ad funnels suffer rising CPMs while growth loops—viral, UGC content, and referral—reinvest each cycle’s output into new user acquisition.',
      },
      topics: ['Growth Loop', 'Viral Coefficient (K-Factor)', 'Referral Loop', 'Community-Led Growth'],
      skills: [
        {
          fa: 'ترسیم یک حلقهٔ رشد بسته و شناسایی گام کُندکنندهٔ سرعت چرخش آن',
          en: 'Diagram a closed growth loop and identify the step throttling cycle velocity',
        },
        {
          fa: 'محاسبهٔ ضریب K و طراحی انگیزه‌های ارجاع دوطرفه که با ارزش واقعی محصول گره خورده‌اند',
          en: 'Calculate K-Factor and structure double-sided referral rewards tied to core product value',
        },
      ],
      resources: [
        {
          title: { fa: 'چرا حلقه‌های رشد جای قیف‌ها را می‌گیرند (Reforge)', en: 'Reforge — Growth Loops Are the New Funnels' },
          url: 'https://www.reforge.com/blog/growth-loops',
          type: 'docs',
        },
        {
          title: { fa: 'مبانی رشد محصولی و ویروسی در Lenny’s Newsletter', en: 'Lenny’s Newsletter — Growth & Marketplace Playbooks' },
          url: 'https://www.lennysnewsletter.com/',
          type: 'docs',
        },
      ],
      visual: 'funnel-vs-growth-loop',
    },
    {
      id: 'organic-seo-content-moat',
      title: {
        fa: 'جذب ارگانیک در برابر پولی، سئو و خندق محتوایی',
        en: 'Organic vs Paid Acquisition, SEO & Content Moats',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'یاد می‌گیرید چگونه میان جذب پولی (سریع ولی وابسته به بودجهٔ مداوم) و جذب ارگانیک/سئو (آهسته ولی انباشت‌پذیر) تعادل ایجاد کنید و با محتوای اصیل و داده‌محور، خندق ترافیکی بسازید.',
        en: 'Balance paid acquisition (fast, rented attention) against SEO and content moats (slow, compounding owned demand) built around real search intent and proprietary insight.',
      },
      topics: ['Organic vs Paid Acquisition', 'Search Engine Optimization (SEO)', 'Content Moat', 'Brand Equity'],
      skills: [
        {
          fa: 'انتخاب کانال جذب متناسب با قیمت محصول و نیت جست‌وجوی مخاطب (تقاضای موجود یا خلق تقاضا)',
          en: 'Match channels to ACV and buyer intent—capturing existing search demand vs creating new demand',
        },
        {
          fa: 'طراحی خوشه‌های محتوای ماندگار (Evergreen) که نرخ تبدیل واقعی دارند نه فقط بازدید',
          en: 'Design evergreen content clusters measured by qualified signups, not vanity pageviews',
        },
      ],
      resources: [
        {
          title: { fa: 'راهنمای شروع سئو رسمی گوگل', en: 'Google Search Central — SEO Starter Guide' },
          url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide',
          type: 'docs',
        },
        {
          title: { fa: 'راهنمای جامع بازاریابی محتوا و سئو (Ahrefs)', en: 'Ahrefs — SEO & Content Marketing Guides' },
          url: 'https://ahrefs.com/blog/seo-basics/',
          type: 'docs',
        },
      ],
      visual: 'none',
    },
    {
      id: 'attribution-dark-social-brand',
      title: {
        fa: 'مدل‌های اسناد (Attribution)، شبکهٔ اجتماعی تاریک و ارزش برند',
        en: 'Attribution Modeling, Dark Social & Brand Equity',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'چرا «آخرین کلیک» معمولاً به کانال‌های برند و محتوا کم‌لطفی می‌کند؟ با محدودیت‌های اسناد دیجیتال، پدیدهٔ Dark Social (توصیه‌ها در اسلک، تلگرام و پادکست) و ترکیب سنجش کیفی و آزمایش افزایشی (Incrementality) آشنا می‌شوید.',
        en: 'Understand why last-touch attribution undervalues brand and word-of-mouth, how Dark Social drives B2B discovery in private chats and podcasts, and how to pair self-reported attribution with incrementality tests.',
      },
      topics: ['Attribution Modeling', 'Dark Social', 'Brand Equity', 'Community-Led Growth'],
      skills: [
        {
          fa: 'تشخیص خطای مدل آخرین کلیک و استفاده از سوال خوداظهاری «چطور با ما آشنا شدید؟»',
          en: 'Spot last-click bias and layer self-reported attribution alongside analytics tracking',
        },
        {
          fa: 'طراحی آزمایش افزایشی (Holdout/Geo Test) برای سنجش اثر واقعی بودجهٔ تبلیغات',
          en: 'Design simple holdout or geo-lift tests to verify whether paid ads drive incremental sales',
        },
      ],
      resources: [
        {
          title: { fa: 'اصول مدل‌های اسناد در گوگل آنالیتیکس', en: 'Google Analytics — Attribution Modeling Overview' },
          url: 'https://support.google.com/analytics/answer/10596866',
          type: 'docs',
        },
        {
          title: { fa: 'چگونه اثر برند و بازاریابی را بسنجیم (HBR)', en: 'Harvard Business Review — Measuring Marketing Effectiveness' },
          url: 'https://hbr.org/topic/subject/marketing',
          type: 'docs',
        },
      ],
      visual: 'unit-economics-ltv-cac',
    },
  ],
};
