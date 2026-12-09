import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Finance Learning Path 7/8: Corporate Finance, Startup VC & M&A.
 * Consumed by: src/data/finance/paths/index.ts & /domains/finance/paths/corporate-finance-vc.
 */
export const corporateFinanceVcPath: LearningPath = {
  slug: "corporate-finance-vc",
  icon: "building-2",
  accent: "lime",
  title: {
    fa: "مالی شرکتی، تأمین مالی استارتاپ (VC) و ادغام و تملک (M&A)",
    en: "Corporate Finance, Startup VC & M&A",
  },
  tagline: {
    fa: "از ساختار سرمایه و WACC تا خواندن Term Sheet، جدول سهام‌داری، LBO و مذاکرهٔ ادغام",
    en: "From capital structure and WACC to decoding VC term sheets, cap tables, LBOs, and M&A deals",
  },
  description: {
    fa: "مخصوص بنیان‌گذاران، مدیران ارشد و علاقه‌مندان به بانکداری سرمایه‌گذاری. در ۵ مرحله می‌آموزید شرکت‌ها چطور بین بدهی و سهام تصمیم می‌گیرند، استارتاپ‌ها چطور با SAFE و Term Sheet جذب سرمایه می‌کنند و معاملات M&A و LBO چطور مهندسی می‌شوند.",
    en: "Built for founders, operators, and aspiring corporate finance analysts. Across five stages you'll navigate capital structure, startup fundraising mechanics, cap-table dilution, PE buyouts, and M&A.",
  },
  level: "intermediate",
  totalDuration: { fa: "۵ تا ۶ هفته", en: "5–6 weeks" },
  roles: [
    { fa: "بنیان‌گذار استارتاپ در مسیر جذب سرمایه", en: "Fundraising Startup Founder" },
    { fa: "تحلیلگر مالی شرکتی و FP&A", en: "Corporate Finance & FP&A Analyst" },
    { fa: "تحلیلگر VC / Private Equity / M&A", en: "VC, PE & M&A Associate" },
  ],
  stages: [
    {
      id: "cf-capital-structure",
      title: {
        fa: "۱. ساختار سرمایه، هزینهٔ سرمایه (WACC) و اهرم مالی",
        en: "1. Capital Structure, WACC & Financial Leverage",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چطور مدیر مالی میان وام بانکی و انتشار سهام تعادل برقرار می‌کند؟ محاسبهٔ WACC، سپر مالیاتی بدهی، نسبت بدهی به حقوق مالکانه و خط قرمز نسبت پوشش بهره.",
        en: "Balance debt tax shields against distress risk, compute WACC as the corporate hurdle rate, and monitor Debt-to-Equity and Interest Coverage.",
      },
      topics: ["Capital Structure", "WACC (Weighted Average Cost of Capital)", "Leverage", "Debt-to-Equity Ratio", "Interest Coverage Ratio"],
      skills: [
        { fa: "محاسبهٔ WACC و مقایسهٔ آن با بازده پروژه (ROIC) برای تصمیم سرمایه‌گذاری", en: "Compute WACC and judge capital projects against ROIC" },
        { fa: "تشخیص سطح ایمن اهرم مالی بر اساس پایداری جریان نقدی صنعت", en: "Determine prudent debt capacity based on cash-flow stability" },
      ],
      resources: [
        {
          title: { fa: "دورهٔ مالی شرکتی — پروفسور داموداران (NYU Stern)", en: "Corporate Finance Open Course — NYU Stern" },
          url: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/webcastcfspr.htm",
          type: "course",
        },
      ],
      visual: "valuation-multiples",
    },
    {
      id: "cf-startup-runway-safe",
      title: {
        fa: "۲. تأمین مالی استارتاپ: Burn Rate، Runway، SAFE و اوراق قابل‌تبدیل",
        en: "2. Startup Fundraising: Burn Rate, Runway, SAFEs & Convertible Notes",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "مدیریت اکسیژن نقدینگی استارتاپ (Burn Rate و Runway)، شناخت منطق Power Law در صندوق‌های VC و تفاوت عملی قراردادهای SAFE و Convertible Note در راند بذری.",
        en: "Manage startup cash runway, understand VC Power-Law economics, and compare Post-Money SAFEs against Convertible Notes.",
      },
      topics: ["Venture Capital (VC)", "Burn Rate & Runway", "SAFE Note", "Convertible Note", "Factoring"],
      skills: [
        { fa: "محاسبهٔ دقیق Gross Burn، Net Burn و زمان‌بندی شروع جذب سرمایهٔ بعدی", en: "Model Net Burn and Runway scenarios cleanly" },
        { fa: "توضیح تفاوت Valuation Cap و Discount در قراردادهای SAFE", en: "Model how SAFE valuation caps and discounts convert into shares" },
      ],
      resources: [
        {
          title: { fa: "راهنما و اسناد استاندارد SAFE — Y Combinator", en: "SAFE Financing Documents & Startup Library — Y Combinator" },
          url: "https://www.ycombinator.com/documents",
          type: "docs",
        },
      ],
      visual: "three-statements",
    },
    {
      id: "cf-termsheet-captable",
      title: {
        fa: "۳. رمزگشایی Term Sheet: Pre/Post-Money، Cap Table و اولویت تسویه",
        en: "3. Decoding the Term Sheet: Valuation, Cap Tables & Liquidation Preferences",
      },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "یاد می‌گیرید هر بند Term Sheet چه معنایی دارد: تفاوت Pre-Money و Post-Money، مدل‌سازی رقیق‌شدگی (Dilution) در Cap Table و تلهٔ بندهای Participating در Liquidation Preference.",
        en: "Read every major VC Term Sheet clause: Pre- vs Post-Money math, option-pool dilution on the Cap Table, and Liquidation Preference waterfalls.",
      },
      topics: ["Pre-Money vs Post-Money Valuation", "Term Sheet", "Liquidation Preference", "Cap Table", "Dilution"],
      skills: [
        { fa: "شبیه‌سازی جدول سهام‌داری و آبشار پرداخت خروج (Exit Waterfall)", en: "Simulate a startup Cap Table and exit payout waterfall across rounds" },
        { fa: "تشخیص بندهای استاندارد منصفانه از بندهای تهاجمی در Term Sheet", en: "Distinguish founder-friendly 1× non-participating terms from punitive clauses" },
      ],
      resources: [
        {
          title: { fa: "اسناد مدل تأمین مالی جسورانه — NVCA", en: "Model Venture Legal Documents — NVCA" },
          url: "https://nvca.org/model-legal-documents/",
          type: "docs",
        },
      ],
      visual: "none",
    },
    {
      id: "cf-pe-lbo-mezzanine",
      title: {
        fa: "۴. سهام خصوصی (PE)، تملک اهرمی (LBO) و بدهی مزانین",
        en: "4. Private Equity, Leveraged Buyouts (LBO) & Mezzanine Debt",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چطور صندوق‌های Private Equity شرکت‌ها را با اهرم بدهی می‌خرند (LBO)، سه موتور اصلی خلق بازده در LBO چیست، و بدهی مزانین چه شکافی میان وام بانکی و سهام پر می‌کند.",
        en: "Understand the three return engines of an LBO (debt paydown, EBITDA growth, multiple expansion) and where Mezzanine Debt fits in the stack.",
      },
      topics: ["Private Equity (PE)", "Leveraged Buyout (LBO)", "Mezzanine Debt", "EV/EBITDA"],
      skills: [
        { fa: "شناسایی ویژگی‌های یک شرکت هدف ایده‌آل برای معاملهٔ LBO", en: "Identify ideal LBO candidate traits (stable FCF, low CapEx)" },
        { fa: "درک ساختار لایه‌ای بدهی ممتاز، مزانین و سهام مالکانه", en: "Map the senior, mezzanine, and sponsor-equity financing stack" },
      ],
      resources: [
        {
          title: { fa: "مبانی سرمایه‌گذاری‌های جایگزین و PE — CFA Institute", en: "Private Equity & Alternative Investments — CFA Institute" },
          url: "https://www.cfainstitute.org/en/research",
          type: "docs",
        },
      ],
      visual: "valuation-multiples",
    },
    {
      id: "cf-ma-synergy-dd",
      title: {
        fa: "۵. ادغام و تملک (M&A): هم‌افزایی، سرقفلی و Due Diligence",
        en: "5. M&A Execution: Synergies, Goodwill & Due Diligence",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "از پیدا کردن هدف و ارزیابی Cost/Revenue Synergy تا اتاق داده (Due Diligence)، محاسبهٔ اثر افزاینده یا کاهنده روی EPS و ثبت سرقفلی (Goodwill) در ترازنامهٔ ترکیبی.",
        en: "Walk through M&A deal execution from synergy skepticism and financial due diligence to accretion/dilution checks and goodwill accounting.",
      },
      topics: ["Mergers & Acquisitions (M&A)", "Synergy", "Due Diligence", "Goodwill", "IPO (Initial Public Offering)"],
      skills: [
        { fa: "ارزیابی واقع‌بینانهٔ هم‌افزایی هزینه در برابر ادعاهای خوش‌بینانهٔ هم‌افزایی درآمد", en: "Stress-test M&A cost vs revenue synergy assumptions" },
        { fa: "آماده‌سازی چک‌لیست ارزیابی مالی و حقوقی (Due Diligence)", en: "Organize a structured financial and commercial due diligence checklist" },
      ],
      resources: [
        {
          title: { fa: "مقالات استراتژی ادغام و تملک — Harvard Business Review (M&A)", en: "Mergers & Acquisitions Strategy — MIT OpenCourseWare Finance" },
          url: "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/",
          type: "course",
        },
      ],
      visual: "none",
    },
  ],
};
