/**
 * Business Learning Path 7: Startup Fundraising, Cap Tables & Org Leadership
 * Consumed by: src/data/business/paths/index.ts → /domains/business/paths/startup-fundraising-cap-table
 */

import type { LearningPath } from '../../schema';

export const startupFundraisingCapTablePath: LearningPath = {
  slug: 'startup-fundraising-cap-table',
  icon: 'pie-chart',
  accent: 'sky',
  title: {
    fa: 'جذب سرمایه، جدول سهام (Cap Table) و رهبری سازمانی',
    en: 'Startup Fundraising, Cap Tables & Org Leadership',
  },
  tagline: {
    fa: 'از وستینگ و SAFE تا درک رقیق‌شدن سهام، ترم‌شیت و ساخت تیم‌های پرعملکرد',
    en: 'From vesting cliffs and SAFEs to dilution math, term sheets, and high-trust teams',
  },
  description: {
    fa: 'بسیاری از بنیان‌گذاران هنگام جذب سرمایه یا تقسیم سهام، بندهایی امضا می‌کنند که سال‌ها بعد کنترل یا سودشان را از بین می‌برد. در این مسیر جدول سهام، وستینگ، SAFE، ارزش‌گذاری Pre/Post-Money، ترجیح نقدینگی، هیئت‌مدیره و رهبری تیم‌های مقیاس‌پذیر را شفاف می‌آموزید.',
    en: 'Founders often sign equity clauses early that quietly erase ownership years later. Master cap tables, 4-year vesting cliffs, post-money SAFEs, dilution math, liquidation preferences, board governance, and scaling leadership.',
  },
  level: 'intermediate',
  totalDuration: { fa: '۵ تا ۶ هفته', en: '5–6 weeks' },
  roles: [
    { fa: 'بنیان‌گذار و هم‌بنیان‌گذار', en: 'Founder & Co-Founder' },
    { fa: 'مدیر عملیات و مالی استارتاپ (COO/CFO)', en: 'Startup COO / Finance Lead' },
    { fa: 'مدیر ارشد تیم و سازمان', en: 'People & Engineering Manager' },
  ],
  stages: [
    {
      id: 'bootstrapping-vs-vc-runway',
      title: {
        fa: 'خودتأمین‌مالی (Bootstrapping) در برابر VC، نرخ سوزاندن و باند فرود',
        en: 'Bootstrapping vs Venture Capital, Burn Rate & Runway',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'پیش از جذب سرمایه می‌سنجید آیا مدل کسب‌وکار شما واقعاً به سرمایهٔ خطرپذیر (VC) نیاز دارد یا با Bootstrapping مستقل‌تر و ثروتمندتر می‌شوید؛ و نرخ سوزاندن خالص (Net Burn) و باند فرود (Runway) را مدل‌سازی می‌کنید.',
        en: 'Decide honestly whether your market demands venture scale or thrives better bootstrapped, and model gross burn, net burn, and default-alive runway across conservative scenarios.',
      },
      topics: ['Bootstrapping', 'Runway & Burn Rate', 'B-Corp & Cooperative', 'Franchise Model'],
      skills: [
        {
          fa: 'محاسبهٔ وضعیت «زندهٔ پیش‌فرض» (Default Alive) در برابر «مردهٔ پیش‌فرض» (Default Dead)',
          en: 'Run Paul Graham’s Default Alive vs Default Dead runway check on a live budget',
        },
        {
          fa: 'تشخیص تناسب ساختار تأمین مالی (درآمد، وام، فرشته، VC) با سرعت و سقف بازار هدف',
          en: 'Match financing paths (revenue, debt, angel, VC) to market ceiling and capital intensity',
        },
      ],
      resources: [
        {
          title: { fa: 'مقالهٔ Default Alive or Default Dead از پل گراهام', en: 'Paul Graham — Default Alive or Default Dead?' },
          url: 'https://paulgraham.com/aord.html',
          type: 'docs',
        },
        {
          title: { fa: 'راهنمای جذب سرمایهٔ بذری (Seed) از Y Combinator', en: 'Y Combinator — Guide to Seed Fundraising' },
          url: 'https://www.ycombinator.com/library/4A-a-guide-to-seed-fundraising',
          type: 'docs',
        },
      ],
      visual: 'unit-economics-ltv-cac',
    },
    {
      id: 'cap-table-vesting-option-pool',
      title: {
        fa: 'جدول سهام (Cap Table)، وستینگ، کلیف و استخر اختیار سهام',
        en: 'Cap Table Mechanics, Vesting Cliffs & Option Pools',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'یاد می‌گیرید چرا حتی بنیان‌گذاران باید برنامهٔ وستینگ ۴ساله با کلیف ۱ساله داشته باشند، چگونه استخر سهام کارکنان (Option Pool) پیش از سرمایه‌گذاری (Pre-Money Shuffle) درصد بنیان‌گذاران را رقیق می‌کند و ارزش‌گذاری 409A چیست.',
        en: 'Understand why founder vesting (4 years, 1-year cliff) protects everyone, how the pre-money option pool shuffle dilutes founders, and how 409A strike prices work for employee options.',
      },
      topics: ['Cap Table', 'Vesting & Cliff', 'Option Pool', '409A Valuation'],
      skills: [
        {
          fa: 'مدل‌سازی کامل جدول سهام روی اکسل از مرحلهٔ تأسیس تا پس از Series A',
          en: 'Model a complete cap table from incorporation through seed and Series A dilution',
        },
        {
          fa: 'توضیح تفاوت سهام، اختیار خرید سهام (Options)، قیمت اعمال (Strike) و کلیف برای کارکنان',
          en: 'Explain shares, options, strike price, cliff, and vesting clearly to new hires',
        },
      ],
      resources: [
        {
          title: { fa: 'راهنمای جدول سهام و سهام کارکنان از Carta', en: 'Carta — Cap Table & Equity 101' },
          url: 'https://carta.com/learn/equity/',
          type: 'docs',
        },
        {
          title: { fa: 'تقسیم سهام میان هم‌بنیان‌گذاران (Y Combinator)', en: 'Y Combinator — How to Split Equity Among Co-Founders' },
          url: 'https://www.ycombinator.com/library/5x-how-to-split-equity-among-co-founders',
          type: 'docs',
        },
      ],
      visual: 'cap-table-vesting-cliff',
    },
    {
      id: 'safe-notes-dilution',
      title: {
        fa: 'SAFE، اوراق قرضهٔ قابل‌تبدیل و ریاضیات رقیق‌شدن (Dilution)',
        en: 'SAFEs, Convertible Notes & Dilution Math',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'تفاوت SAFE با Convertible Note، نقش سقف ارزش‌گذاری (Valuation Cap) و تخفیف (Discount)، و اثر شگفت‌آور انباشت چند SAFE پس‌ازپول (Post-Money SAFE) بر سهم بنیان‌گذاران هنگام دور قیمت‌گذاری‌شده را محاسبه می‌کنید.',
        en: 'Compare post-money SAFEs against convertible notes, master valuation caps and discounts, and calculate how stacking multiple SAFEs compounds founder dilution at the priced round.',
      },
      topics: ['SAFE (Simple Agreement for Future Equity)', 'Convertible Note', 'Pre-Money vs Post-Money Valuation', 'Equity Dilution'],
      skills: [
        {
          fa: 'محاسبهٔ درصد دقیق واگذارشده در یک Post-Money SAFE (مبلغ ÷ سقف ارزش‌گذاری)',
          en: 'Compute exact ownership sold in a Post-Money SAFE (Investment / Post-Money Cap)',
        },
        {
          fa: 'جلوگیری از شوک رقیق‌شدن هنگام جمع‌شدن هم‌زمان SAFEها، استخر سهام جدید و راند Series A',
          en: 'Forecast stacked SAFE conversion alongside option-pool top-ups before signing Series A',
        },
      ],
      resources: [
        {
          title: { fa: 'اسناد و راهنمای رسمی SAFE از Y Combinator', en: 'Y Combinator — Official SAFE Financing Documents' },
          url: 'https://www.ycombinator.com/documents',
          type: 'docs',
        },
        {
          title: { fa: 'راهنمای جذب سرمایه و SAFE از Stripe Atlas', en: 'Stripe Atlas — Raising Startup Capital' },
          url: 'https://stripe.com/atlas/guides/startup-fundraising',
          type: 'docs',
        },
      ],
      visual: 'cap-table-vesting-cliff',
    },
    {
      id: 'term-sheet-governance-board',
      title: {
        fa: 'خواندن ترم‌شیت: ترجیح نقدینگی، ضد‌رقیق‌شدن و هیئت‌مدیره',
        en: 'Reading a Term Sheet: Liquidation Preference, Anti-Dilution & Boards',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'در ترم‌شیت فقط عدد ارزش‌گذاری مهم نیست؛ شرایط اقتصادی و کنترلی—مانند ترجیح نقدینگی ۱x بدون مشارکت در برابر مشارکتی، بند ضد‌رقیق‌شدن، حقوق Pro-Rata و Drag-Along و ترکیب هیئت‌مدیره—سرنوشت خروج (Exit) را تعیین می‌کنند.',
        en: 'Headline valuation is only half the deal. Decode economic and control clauses—1x non-participating vs participating liquidation preferences, anti-dilution, pro-rata, drag-along, and board seats—before signing.',
      },
      topics: ['Term Sheet', 'Liquidation Preference', 'Anti-Dilution Protection', 'Board of Directors'],
      skills: [
        {
          fa: 'شبیه‌سازی جدول توزیع درآمد فروش شرکت (Exit Waterfall) با ترجیح نقدینگی مشارکتی و غیرمشارکتی',
          en: 'Model an exit waterfall comparing 1x non-participating vs participating preferred shares',
        },
        {
          fa: 'تشخیص بندهای غیرمتعارف در ترم‌شیت و آماده‌سازی اتاق داده برای ارزیابی موشکافانه (Due Diligence)',
          en: 'Spot non-standard term-sheet traps and organize a clean Due Diligence data room',
        },
      ],
      resources: [
        {
          title: { fa: 'اسناد مدل استاندارد NVCA برای سرمایه‌گذاری خطرپذیر', en: 'NVCA — Model Legal Documents & Term Sheet' },
          url: 'https://nvca.org/model-legal-documents/',
          type: 'docs',
        },
        {
          title: { fa: 'مبانی ترم‌شیت برای بنیان‌گذاران (Y Combinator)', en: 'Y Combinator — Understanding Term Sheets' },
          url: 'https://www.ycombinator.com/library/6p-understanding-term-sheets',
          type: 'docs',
        },
      ],
      visual: 'negotiation-zopa-batna',
    },
    {
      id: 'org-design-leadership-culture',
      title: {
        fa: 'طراحی سازمان، امنیت روانی، صراحت همدلانه و قانون کانوی',
        en: 'Org Design, Psychological Safety, Radical Candor & Conway’s Law',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'وقتی تیم از ۱۰ به ۱۰۰ نفر رشد می‌کند، شکست اغلب سازمانی است نه فنی. یاد می‌گیرید چطور تیم‌های میان‌رشته‌ای با رهبر تک‌رشته‌ای بسازید، امنیت روانی و بازخورد صریح ایجاد کنید و با فرهنگ ناهم‌زمان (Async-First) مقیاس بگیرید.',
        en: 'As headcount grows from 10 to 100, bottlenecks become organizational. Design cross-functional teams around Conway’s Law, foster psychological safety and Radical Candor, and scale delegation cleanly.',
      },
      topics: ['Psychological Safety', 'Radical Candor', "Conway's Law", 'Single-Threaded Leader'],
      skills: [
        {
          fa: 'دادن بازخورد سازنده در چارچوب «صراحت همدلانه» (اهمیت شخصی + چالش مستقیم)',
          en: 'Deliver clear feedback using Radical Candor (Care Personally + Challenge Directly)',
        },
        {
          fa: 'هم‌راستاسازی ساختار تیم‌ها با معماری محصول و مدیریت کارآمد ذی‌نفعان ارشد',
          en: 'Align team topology with product boundaries and calibrate performance fairly',
        },
      ],
      resources: [
        {
          title: { fa: 'پژوهش ارسطو گوگل دربارهٔ امنیت روانی تیم‌ها (re:Work)', en: 'Google re:Work — Guide: Understand Team Effectiveness' },
          url: 'https://rework.withgoogle.com/en/guides/understanding-team-effectiveness',
          type: 'docs',
        },
        {
          title: { fa: 'مقالات مدیریت و مقیاس‌دهی تیم‌ها در First Round Review', en: 'First Round Review — Management & Leadership' },
          url: 'https://review.firstround.com/articles',
          type: 'docs',
        },
      ],
      visual: 'okr-cascade-alignment',
    },
  ],
};
