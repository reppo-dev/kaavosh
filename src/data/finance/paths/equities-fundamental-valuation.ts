import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Finance Learning Path 3/8: Equities & Fundamental Valuation.
 * Consumed by: src/data/finance/paths/index.ts & /domains/finance/paths/equities-fundamental-valuation.
 */
export const equitiesFundamentalValuationPath: LearningPath = {
  slug: "equities-fundamental-valuation",
  icon: "trending-up",
  accent: "amber",
  title: {
    fa: "تحلیل بنیادی سهام و ارزش‌گذاری شرکت‌ها (از P/E تا DCF)",
    en: "Equities & Fundamental Company Valuation (P/E to DCF)",
  },
  tagline: {
    fa: "قیمت یک سهم را از ارزش واقعی کسب‌وکار تفکیک کنید — مثل تحلیلگران بنیادی حرفه‌ای",
    en: "Separate stock-ticker noise from intrinsic business value using multiples, moats, and DCF",
  },
  description: {
    fa: "از درک تفاوت قیمت سهم با ارزش بازار (Market Cap) و ارزش بنگاه (EV) تا بررسی خندق اقتصادی، نرخ بازده سرمایه (ROIC)، ساخت مدل تنزیل جریان نقد (DCF) و اعمال حاشیهٔ امن.",
    en: "Progress from Market Cap vs Enterprise Value and valuation multiples (P/E, PEG, EV/EBITDA) to economic moats, capital allocation, DCF modeling, and Margin of Safety.",
  },
  level: "intermediate",
  totalDuration: { fa: "۵ تا ۷ هفته", en: "5–7 weeks" },
  roles: [
    { fa: "تحلیلگر بنیادی بازار سرمایه", en: "Equity Research Analyst" },
    { fa: "سرمایه‌گذار ارزشی مستقل", en: "Fundamental Value Investor" },
    { fa: "تحلیلگر سهام در صندوق سرمایه‌گذاری", en: "Buy-Side Investment Analyst" },
  ],
  stages: [
    {
      id: "eq-size-enterprise",
      title: {
        fa: "۱. اندازهٔ واقعی شرکت: Market Cap در برابر Enterprise Value",
        en: "1. True Company Size: Market Cap vs Enterprise Value",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چرا سهم ۱۰ دلاری لزوماً ارزان‌تر از سهم ۵۰۰ دلاری نیست، تجزیهٔ سهام (Stock Split) چه تأثیری دارد، و چرا برای مقایسهٔ شرکت‌های بدهکار باید سراغ Enterprise Value رفت.",
        en: "See why share price alone is meaningless, why stock splits don't create value, and how Enterprise Value reveals the true debt-inclusive takeover price.",
      },
      topics: ["Market Capitalization", "Enterprise Value (EV)", "Stock Split", "EPS (Earnings Per Share)"],
      skills: [
        { fa: "محاسبهٔ دقیق Enterprise Value از ترازنامه و ارزش بازار", en: "Calculate Enterprise Value accurately from market cap, debt, and cash" },
        { fa: "تفکیک EPS پایه از Diluted EPS برای لحاظ اثر رقیق‌شدگی", en: "Use Diluted EPS rather than Basic EPS to reflect option pools" },
      ],
      resources: [
        {
          title: { fa: "درسنامهٔ جامع ارزش‌گذاری — پروفسور اسوات داموداران", en: "Valuation Course & Spreadsheets — Prof. Aswath Damodaran" },
          url: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/webcastvalonline.htm",
          type: "course",
        },
      ],
      visual: "valuation-multiples",
    },
    {
      id: "eq-multiples",
      title: {
        fa: "۲. ضرایب ارزش‌گذاری: P/E، PEG، P/B و EV/EBITDA",
        en: "2. Valuation Multiples: P/E, PEG, P/B & EV/EBITDA",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "یاد می‌گیرید هر ضریب در کدام صنعت کار می‌کند (مثلاً P/B برای بانک‌ها و EV/EBITDA برای صنایع بدهکار)، چطور رشد را با PEG وارد مقایسه کنید و در تلهٔ P/E پایینِ شرکت‌های در حال افول نیفتید.",
        en: "Match the right multiple to each industry (P/B for banks, EV/EBITDA for industrials, PEG for growth) and avoid cyclical low-P/E value traps.",
      },
      topics: ["P/E Ratio", "PEG Ratio", "P/B Ratio", "EV/EBITDA"],
      skills: [
        { fa: "مقایسهٔ منصفانهٔ ارزش‌گذاری نسبی یک شرکت در برابر هم‌گروهی‌هایش", en: "Run clean peer-group relative valuation comparisons" },
        { fa: "تشخیص تلهٔ ارزش (Value Trap) در صنایع چرخه‌ای", en: "Recognize why cyclical stocks look cheapest right at peak earnings" },
      ],
      resources: [
        {
          title: { fa: "مجموعه مقالات ارزش‌گذاری سهام — CFA Institute", en: "Equity Valuation Curriculum Insights — CFA Institute" },
          url: "https://www.cfainstitute.org/en/programs/cfa/curriculum",
          type: "docs",
        },
      ],
      visual: "valuation-multiples",
    },
    {
      id: "eq-quality-moat",
      title: {
        fa: "۳. کیفیت کسب‌وکار: خندق اقتصادی، ROIC و تخصیص سرمایه",
        en: "3. Business Quality: Economic Moats, ROIC & Capital Allocation",
      },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "چرا برخی شرکت‌ها دهه‌ها سود بالا می‌سازند؟ تحلیل ۵ منبع خندق اقتصادی، مقایسهٔ ROIC با WACC و ارزیابی تصمیم مدیرعامل میان سود نقدی، بازخرید سهام و سرمایه‌گذاری مجدد.",
        en: "Analyze durable competitive advantages, compare ROIC against WACC, and judge how management deploys cash across dividends, buybacks, and reinvestment.",
      },
      topics: ["Economic Moat", "ROIC (Return on Invested Capital)", "Dividend Yield", "Payout Ratio", "Share Buyback"],
      skills: [
        { fa: "تشخیص خندق واقعی از مزیت موقت و تشخیص تلهٔ سود نقدی", en: "Distinguish durable moats from temporary fads and spot dividend yield traps" },
        { fa: "ارزیابی هوشمندانه بودن یا نبودن برنامهٔ بازخرید سهام", en: "Judge whether share buybacks create or destroy per-share value" },
      ],
      resources: [
        {
          title: { fa: "نامه‌های سالانهٔ وارن بافت به سهام‌داران — Berkshire Hathaway", en: "Warren Buffett's Annual Shareholder Letters — Berkshire Hathaway" },
          url: "https://www.berkshirehathaway.com/letters/letters.html",
          type: "book",
        },
      ],
      visual: "none",
    },
    {
      id: "eq-dcf-intrinsic",
      title: {
        fa: "۴. ارزش ذاتی و مدل DCF: تبدیل پول آینده به امروز",
        en: "4. Intrinsic Value & DCF Modeling: Discounting Future Cash",
      },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "گام‌به‌گام یاد می‌گیرید چطور جریان نقد آزاد ۵ تا ۱۰ سال آینده را برآورد کنید، ارزش پایانی را حساب کنید و با WACC تنزیل نمایید — همراه با جدول حساسیت (Sensitivity) به‌جای یک عدد شکننده.",
        en: "Project multi-year Free Cash Flows, compute terminal value, discount at WACC, and frame intrinsic value as a sensitivity range rather than a false point estimate.",
      },
      topics: ["Discounted Cash Flow (DCF)", "Intrinsic Value", "WACC (Weighted Average Cost of Capital)", "Free Cash Flow (FCF)"],
      skills: [
        { fa: "ساخت مدل سادهٔ تنزیل جریان نقد آزاد (DCF) و آزمون حساسیت آن", en: "Build a clean 5-year DCF and run WACC/growth sensitivity tables" },
        { fa: "درک دلیل ریزش شدید سهام رشدی هنگام افزایش نرخ بهره", en: "Explain mathematically why rising rates hit long-duration growth stocks hardest" },
      ],
      resources: [
        {
          title: { fa: "داده‌های نرخ تنزیل و ریسک صنایع جهان — NYU Stern Data", en: "Global Industry WACC & Multiples Datasets — NYU Stern" },
          url: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datacurrent.html",
          type: "interactive",
        },
      ],
      visual: "compound-interest",
    },
    {
      id: "eq-margin-safety-short",
      title: {
        fa: "۵. حاشیهٔ امن، چرخهٔ IPO و ریسک فروش استقراضی",
        en: "5. Margin of Safety, IPO Mechanics & Short-Selling Risks",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چطور حاشیهٔ امن از خطاهای پیش‌بینی شما محافظت می‌کند، چرا در عرضهٔ اولیه (IPO) باید صبور بود و چطور سازوکار Short Selling و Short Squeeze عمل می‌کند.",
        en: "Apply Margin of Safety to absorb forecast error, evaluate IPO lock-ups objectively, and understand the asymmetric risk profile of short selling.",
      },
      topics: ["Margin of Safety", "IPO (Initial Public Offering)", "Short Selling", "Confirmation Bias"],
      skills: [
        { fa: "نوشتن تز سرمایه‌گذاری یک‌صفحه‌ای شامل سناریوی بدبینانه (Bear Case)", en: "Write a disciplined investment memo including explicit bear-case triggers" },
        { fa: "ارزیابی منطقی عرضه‌های اولیه بدون افتادن در دام هیجان روز اول", en: "Evaluate IPO filings calmly without chasing first-day hype" },
      ],
      resources: [
        {
          title: { fa: "منابع آموزشی بازار سهام — SEC Investor.gov", en: "Stocks & Market Education — SEC Investor.gov" },
          url: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks",
          type: "docs",
        },
      ],
      visual: "none",
    },
  ],
};
