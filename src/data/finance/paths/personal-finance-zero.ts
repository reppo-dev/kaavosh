import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Finance Learning Path 1/8: Personal Finance, Compounding & Wealth Foundations.
 * Consumed by: src/data/finance/paths/index.ts & /domains/finance/paths/personal-finance-zero.
 */
export const personalFinanceZeroPath: LearningPath = {
  slug: "personal-finance-zero",
  icon: "piggy-bank",
  accent: "emerald",
  title: {
    fa: "سواد مالی شخصی، بودجه‌بندی و ساخت ثروت از صفر",
    en: "Personal Finance, Compounding & Wealth Foundations",
  },
  tagline: {
    fa: "از جریان نقد ماهانه و صندوق اضطراری تا شکست تورم با بهرهٔ مرکب و سبد شاخصی",
    en: "From monthly cash flow and emergency funds to beating inflation with compounding and index investing",
  },
  description: {
    fa: "هیچ پیش‌زمینهٔ اقتصادی لازم نیست. در پنج مرحله یاد می‌گیرید چطور ترازنامهٔ شخصی بنویسید، بدهی گران را مهار کنید، اثر بهرهٔ مرکب و تورم را با قانون ۷۲ بسنجید و یک سیستم سرمایه‌گذاری خودکار و کم‌هزینه بسازید.",
    en: "Zero prior finance background required. In five structured stages you'll map personal net worth, tame high-cost debt, measure compounding versus inflation via the Rule of 72, and build an automated low-fee investing system.",
  },
  level: "beginner",
  totalDuration: { fa: "۴ تا ۶ هفته", en: "4–6 weeks" },
  roles: [
    { fa: "شهروند با سواد مالی مستقل", en: "Financially independent individual" },
    { fa: "سرمایه‌گذار بلندمدت آگاه", en: "Disciplined long-term investor" },
    { fa: "برنامه‌ریز بودجهٔ خانوار", en: "Household financial planner" },
  ],
  stages: [
    {
      id: "pf-cashflow-networth",
      title: {
        fa: "۱. عکس‌برداری از وضعیت مالی: جریان نقد و خالص دارایی",
        en: "1. Financial Snapshot: Cash Flow & Net Worth",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تفاوت درآمد بالا با ثروت واقعی را می‌بینید، دارایی مولد را از بدهی مصرفی تفکیک می‌کنید و سیستم سادهٔ ردیابی جریان نقدی و صندوق‌های هدفمند (Sinking Fund) می‌سازید.",
        en: "Separate high income from real wealth, distinguish productive assets from liabilities, and set up clean personal cash-flow and sinking-fund tracking.",
      },
      topics: ["Net Worth", "Cash Flow (Personal)", "Asset vs Liability", "Sinking Fund"],
      skills: [
        { fa: "محاسبهٔ دقیق خالص دارایی و نرخ پس‌انداز ماهانه", en: "Calculate personal net worth and monthly savings rate" },
        { fa: "تفکیک هزینه‌های پیش‌بینی‌شده از بحران‌های اضطراری", en: "Separate predictable irregular expenses from true emergencies" },
      ],
      resources: [
        {
          title: { fa: "دورهٔ رایگان سواد مالی شخصی — Khan Academy", en: "Personal Finance Course — Khan Academy" },
          url: "https://www.khanacademy.org/college-careers-more/personal-finance",
          type: "course",
        },
        {
          title: { fa: "راهنمای پایه‌ای سرمایه‌گذاران — SEC Investor.gov", en: "Introduction to Investing — SEC Investor.gov" },
          url: "https://www.investor.gov/introduction-investing",
          type: "docs",
        },
      ],
      visual: "none",
    },
    {
      id: "pf-emergency-debt",
      title: {
        fa: "۲. سپر ایمنی: صندوق اضطراری، بیمه و مهار بدهی گران",
        en: "2. Safety Net: Emergency Fund, Insurance & Debt Control",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چرا قبل از هر سرمایه‌گذاری به ۳ تا ۶ ماه صندوق اضطراری نقد نیاز دارید، چطور تفاوت APR و APY و جدول اقساط وام (Amortization) را بخوانید و فرانشیز بیمه را هوشمندانه انتخاب کنید.",
        en: "Build a 3–6 month liquid emergency cushion first, decode APR vs APY and loan amortization schedules, and align insurance deductibles with cash reserves.",
      },
      topics: ["Emergency Fund", "Liquidity", "APR vs APY", "Amortization", "Credit Score", "Deductible"],
      skills: [
        { fa: "تشخیص نرخ مؤثر واقعی وام‌ها و اولویت‌بندی تسویهٔ بدهی گران", en: "Compute true effective loan costs and prioritize high-APR debt payoff" },
        { fa: "طراحی سپر نقدینگی بدون قفل‌شدن پول در ابزار غیرنقدشونده", en: "Size a liquid emergency reserve without locking funds prematurely" },
      ],
      resources: [
        {
          title: { fa: "مبانی اعتبار و مدیریت بدهی — CFPB", en: "Credit & Debt Guides — Consumer Financial Protection Bureau" },
          url: "https://www.consumerfinance.gov/consumer-tools/",
          type: "docs",
        },
      ],
      visual: "none",
    },
    {
      id: "pf-compounding-inflation",
      title: {
        fa: "۳. ریاضیات زمان: بهرهٔ مرکب، قانون ۷۲ و فرسایش تورمی",
        en: "3. The Math of Time: Compound Interest, Rule of 72 & Inflation",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "موتور اصلی ثروت بلندمدت (بهرهٔ مرکب) را در برابر دشمن خاموش پول نقد (فرسایش تورمی) مقایسه می‌کنید و با قانون ۷۲ یاد می‌گیرید چرا «زمان شروع» و «نرخ کارمزد» حیاتی‌تر از حدس بازارند.",
        en: "Contrast exponential compounding against silent inflation erosion using the Rule of 72, seeing why time in the market and low fees dominate market timing.",
      },
      topics: ["Compound Interest", "Rule of 72", "Inflation Erosion", "Purchasing Power", "Opportunity Cost"],
      skills: [
        { fa: "تخمین ذهنی زمان دوبرابر شدن سرمایه یا نصف شدن قدرت خرید", en: "Mentally estimate doubling times and inflation halving horizons" },
        { fa: "محاسبهٔ بازده واقعی (Real Return) پس از کسر تورم", en: "Compute real after-inflation returns instead of nominal illusions" },
      ],
      resources: [
        {
          title: { fa: "ماشین‌حساب رسمی بهرهٔ مرکب — SEC Investor.gov", en: "Compound Interest Calculator — SEC Investor.gov" },
          url: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator",
          type: "interactive",
        },
      ],
      visual: "compound-interest",
    },
    {
      id: "pf-index-dca",
      title: {
        fa: "۴. سرمایه‌گذاری ساده و کم‌هزینه: صندوق شاخصی، ETF و خرید پله‌ای",
        en: "4. Simple Low-Fee Investing: Index Funds, ETFs & DCA",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "آشنایی با ابزارهای مدرن سرمایه‌گذاری غیرفعال (Index Fund و ETF)، اثر ویرانگر Expense Ratio بالا، و خودکارسازی خرید ماهانه (DCA) برای حذف احساسات و FOMO.",
        en: "Use broad low-fee Index Funds and ETFs, measure how high expense ratios compound against you, and automate Dollar-Cost Averaging to remove emotional timing.",
      },
      topics: ["Index Fund", "ETF (Exchange-Traded Fund)", "Expense Ratio", "Dollar-Cost Averaging (DCA)", "Tax-Advantaged Account"],
      skills: [
        { fa: "مقایسهٔ دو صندوق بر اساس Expense Ratio و نقدشوندگی", en: "Compare funds objectively by expense ratio, tracking, and liquidity" },
        { fa: "اجرای برنامهٔ خرید دوره‌ای خودکار در روز واریز حقوق", en: "Set up an automated monthly investing schedule immune to headlines" },
      ],
      resources: [
        {
          title: { fa: "راهنمای صندوق‌های شاخصی و ETF — Bogleheads Wiki", en: "Getting Started Guide — Bogleheads Wiki" },
          url: "https://www.bogleheads.org/wiki/Getting_started",
          type: "docs",
        },
      ],
      visual: "risk-return-frontier",
    },
    {
      id: "pf-fire-rebalance",
      title: {
        fa: "۵. برنامه‌ریزی بلندمدت: قانون ۴ درصد، بازتوازن و مصونیت رفتاری",
        en: "5. Long-Term Blueprint: 4% Rule, Rebalancing & Behavioral Guardrails",
      },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "چطور سرمایهٔ هدف بازنشستگی را با قانون ۴ درصد تخمین بزنید، سالانه سبدتان را بازتوازن (Rebalance) کنید و با معماری انتخاب (Nudge) از دام زیان‌گریزی و FOMO دور بمانید.",
        en: "Estimate long-term independence targets with the 4% rule, apply annual portfolio rebalancing, and use behavioral nudges to avoid panic selling.",
      },
      topics: ["4% Rule (FIRE)", "Asset Allocation", "Rebalancing", "Nudge Theory", "Loss Aversion"],
      skills: [
        { fa: "تنظیم سند خط‌مشی سرمایه‌گذاری شخصی (IPS) یک‌صفحه‌ای", en: "Write a concise one-page personal Investment Policy Statement" },
        { fa: "اجرای بازتوازن منظم سالانه بدون دخالت هیجان بازار", en: "Execute disciplined yearly rebalancing during both rallies and drawdowns" },
      ],
      resources: [
        {
          title: { fa: "اصول تخصیص دارایی و بازتوازن — CFA Institute", en: "Asset Allocation Foundations — CFA Institute" },
          url: "https://www.cfainstitute.org/en/research/foundation",
          type: "docs",
        },
      ],
      visual: "none",
    },
  ],
};
