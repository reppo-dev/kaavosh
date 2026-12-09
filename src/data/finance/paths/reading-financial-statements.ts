import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Finance Learning Path 2/8: Reading Financial Statements for Non-Accountants.
 * Consumed by: src/data/finance/paths/index.ts & /domains/finance/paths/reading-financial-statements.
 */
export const readingFinancialStatementsPath: LearningPath = {
  slug: "reading-financial-statements",
  icon: "file-spreadsheet",
  accent: "indigo",
  title: {
    fa: "خواندن صورت‌های مالی (ترازنامه، سودوزیان و جریان نقد) از صفر",
    en: "Reading Financial Statements for Non-Accountants",
  },
  tagline: {
    fa: "زبان رسمی کسب‌وکارها را یاد بگیرید و سود واقعی را از سود کاغذی تشخیص دهید",
    en: "Learn the official language of business and tell real cash flow apart from paper profits",
  },
  description: {
    fa: "صورت‌های مالی قلب تمام تصمیم‌های سرمایه‌گذاری، مدیریت و کارآفرینی هستند. در ۵ مرحله یاد می‌گیرید چطور سه گزارش اصلی به هم متصل می‌شوند و چطور نشانه‌های هشداردهنده را ظرف ۱۰ دقیقه در گزارش یک شرکت کشف کنید.",
    en: "Financial statements are the scorecard of every company. Across five practical stages you'll connect all three statements, decode accrual accounting, and spot red flags in any annual report within minutes.",
  },
  level: "beginner",
  totalDuration: { fa: "۴ تا ۵ هفته", en: "4–5 weeks" },
  roles: [
    { fa: "مدیر محصول و مدیر کسب‌وکار", en: "Product or Business Manager" },
    { fa: "تحلیلگر مالی تازه‌کار", en: "Junior Financial Analyst" },
    { fa: "بنیان‌گذار استارتاپ", en: "Startup Founder" },
  ],
  stages: [
    {
      id: "fs-double-entry-accrual",
      title: {
        fa: "۱. منطق حسابداری دوطرفه و حسابداری تعهدی",
        en: "1. Double-Entry Logic & Accrual Accounting",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "می‌فهمید چرا ترازنامه همیشه دقیقاً مساوی است (دارایی = بدهی + حقوق مالکانه) و چرا در حسابداری تعهدی، ثبت فروش نسیه یا پیش‌دریافت اشتراک با لحظهٔ واریز پول فرق دارد.",
        en: "Master why Assets always equal Liabilities + Equity, and how accrual accounting separates earning revenue from collecting cash.",
      },
      topics: ["Double-Entry Bookkeeping", "Accrual Accounting", "Accounts Receivable", "Deferred Revenue"],
      skills: [
        { fa: "ردیابی اثر هر معامله (فروش نقدی، نسیه یا وام) روی هر دو سمت ترازنامه", en: "Trace how cash sales, credit sales, and loans keep the balance sheet balanced" },
        { fa: "درک دلیل بدهی بودن درآمد پیش‌دریافت (Deferred Revenue) در شرکت‌های اشتراکی", en: "Explain why prepaid subscriptions appear as liabilities before delivery" },
      ],
      resources: [
        {
          title: { fa: "مبانی حسابداری و صورت‌های مالی — Khan Academy", en: "Accounting & Financial Statements — Khan Academy" },
          url: "https://www.khanacademy.org/economics-finance-domain/core-finance/accounting-and-financial-stateme",
          type: "course",
        },
      ],
      visual: "three-statements",
    },
    {
      id: "fs-income-statement",
      title: {
        fa: "۲. کالبدشکافی صورت سود و زیان (از فروش تا سود خالص)",
        en: "2. Dissecting the Income Statement (Top Line to Bottom Line)",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "پله‌به‌پله از درآمد فروش (Revenue) پایین می‌آیید: حاشیهٔ سود ناخالص، هزینه‌های عملیاتی (OpEx)، سود عملیاتی (EBIT)، EBITDA و سود خالص — و یاد می‌گیرید هر لایه چه داستانی دربارهٔ قدرت قیمت‌گذاری شرکت می‌گوید.",
        en: "Walk line by line from Revenue through Gross Margin, OpEx, EBIT, EBITDA, and Net Income to see where pricing power and cost discipline show up.",
      },
      topics: ["Income Statement", "Revenue vs Profit", "Gross Margin", "Operating Income (EBIT)", "EBITDA", "Net Income"],
      skills: [
        { fa: "محاسبه و مقایسهٔ حاشیهٔ سود ناخالص و عملیاتی میان دو رقیب", en: "Compute and benchmark gross, operating, and net profit margins" },
        { fa: "درک محدودیت‌های EBITDA در صنایع با تجهیزات سنگین", en: "Spot when EBITDA overstates real cash generation" },
      ],
      resources: [
        {
          title: { fa: "راهنمای مبتدی خواندن صورت‌های مالی — SEC", en: "Beginners' Guide to Financial Statements — SEC" },
          url: "https://www.sec.gov/reportspubs/investor-publications/investorpubsbegfinstmtguidehtm",
          type: "docs",
        },
      ],
      visual: "none",
    },
    {
      id: "fs-balance-sheet",
      title: {
        fa: "۳. خواندن ترازنامه: نقدینگی، سرمایه در گردش و سرقفلی",
        en: "3. Reading the Balance Sheet: Working Capital, Debt & Goodwill",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "بررسی سلامت ساختار مالی شرکت: نقد و مطالبات در برابر بدهی کوتاه‌مدت (سرمایه در گردش)، نقش سود انباشته (Retained Earnings) و مراقبت از Goodwill متورم پس از خریدهای گران‌قیمت.",
        en: "Evaluate financial durability via Working Capital, Retained Earnings, Accounts Payable/Receivable cycles, and Goodwill impairment risk.",
      },
      topics: ["Balance Sheet", "Working Capital", "Accounts Payable", "Retained Earnings", "Goodwill"],
      skills: [
        { fa: "تشخیص سلامت تنفس نقدی کوتاه‌مدت شرکت از روی سرمایه در گردش", en: "Assess short-term liquidity health from working-capital dynamics" },
        { fa: "شناسایی ریسک سرقفلی (Goodwill) متورم در شرکت‌های ادغام‌محور", en: "Flag bloated goodwill balances on acquisitive balance sheets" },
      ],
      resources: [
        {
          title: { fa: "استانداردهای بین‌المللی گزارشگری مالی — IFRS Foundation", en: "International Financial Reporting Standards — IFRS" },
          url: "https://www.ifrs.org/issued-standards/list-of-standards/",
          type: "docs",
        },
      ],
      visual: "none",
    },
    {
      id: "fs-cash-flow",
      title: {
        fa: "۴. حقیقت‌سنج نهایی: صورت جریان نقد و جریان نقد آزاد (FCF)",
        en: "4. The Truth Serum: Cash Flow Statement & Free Cash Flow",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چرا استهلاک (D&A) دوباره به سود خالص برمی‌گردد، تفاوت مخارج سرمایه‌ای (CapEx) با OpEx چیست، و چطور جریان نقد آزاد (FCF) را حساب کنیم تا شرکت‌های با سود کاغذی لو بروند.",
        en: "Reconcile Net Income to Operating Cash Flow, distinguish CapEx from OpEx, and compute Free Cash Flow to verify earnings quality.",
      },
      topics: ["Cash Flow Statement", "Free Cash Flow (FCF)", "CapEx (Capital Expenditure)", "OpEx (Operating Expense)", "Depreciation & Amortization"],
      skills: [
        { fa: "محاسبهٔ جریان نقد آزاد (FCF) و نسبت تبدیل سود به نقد", en: "Calculate Free Cash Flow and cash-conversion ratios" },
        { fa: "تشخیص سریع شرکت‌هایی که سود خالص بالا اما جریان نقد عملیاتی منفی دارند", en: "Spot divergences between rising net income and weak operating cash flow" },
      ],
      resources: [
        {
          title: { fa: "کلاس رایگان حسابداری و جریان نقد — پروفسور داموداران (NYU Stern)", en: "Accounting & Cash Flow Lectures — Aswath Damodaran (NYU Stern)" },
          url: "https://pages.stern.nyu.edu/~adamodar/",
          type: "course",
        },
      ],
      visual: "three-statements",
    },
    {
      id: "fs-red-flags",
      title: {
        fa: "۵. چک‌لیست ۱۰ دقیقه‌ای کشف نشانه‌های خطر در گزارش سالانه (10-K)",
        en: "5. Ten-Minute Red-Flag Checklist on a Real Annual Report (10-K)",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تمام سه صورت مالی را کنار هم می‌گذارید: بررسی نسبت پوشش بهره، رشد غیرعادی حساب‌های دریافتنی نسبت به فروش، رقیق‌شدگی سهام و مقایسهٔ سودآوری سرمایه (ROIC و ROE).",
        en: "Synthesize all three statements: check interest coverage, receivables outpacing revenue, silent share dilution, and capital returns (ROIC & ROE).",
      },
      topics: ["Interest Coverage Ratio", "Debt-to-Equity Ratio", "ROE (Return on Equity)", "ROIC (Return on Invested Capital)", "Dilution"],
      skills: [
        { fa: "تحلیل کامل یک گزارش سالانهٔ واقعی شرکت بورسی در ۱۰ دقیقه", en: "Audit a real public company's annual filing in ten minutes" },
        { fa: "تشخیص ۴ نشانهٔ کلاسیک فشار مالی یا حساب‌سازی", en: "Identify four classic early warning signs of balance-sheet stress" },
      ],
      resources: [
        {
          title: { fa: "جست‌وجوی گزارش‌های رسمی شرکت‌ها — SEC EDGAR", en: "Public Company Filings Database — SEC EDGAR" },
          url: "https://www.sec.gov/edgar/searchedgar/companysearch",
          type: "interactive",
        },
      ],
      visual: "valuation-multiples",
    },
  ],
};
