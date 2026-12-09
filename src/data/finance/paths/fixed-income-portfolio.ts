import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Finance Learning Path 5/8: Fixed Income, Bonds & Portfolio Engineering.
 * Consumed by: src/data/finance/paths/index.ts & /domains/finance/paths/fixed-income-portfolio.
 */
export const fixedIncomePortfolioPath: LearningPath = {
  slug: "fixed-income-portfolio",
  icon: "pie-chart",
  accent: "violet",
  title: {
    fa: "اوراق بدهی، تنوع‌بخشی و مهندسی سبد سرمایه‌گذاری",
    en: "Fixed Income, Bonds & Portfolio Construction",
  },
  tagline: {
    fa: "از الاکلنگ قیمت و بازده اوراق تا مرز کارای مارکوویتز، نسبت شارپ و کنترل دراودان",
    en: "From the bond price–yield seesaw and duration to Markowitz's Efficient Frontier, Sharpe ratio, and drawdown control",
  },
  description: {
    fa: "بازار اوراق بدهی از بازار سهام بزرگ‌تر است و ستون اصلی مدیریت ریسک سبدهاست. در ۵ مرحله یاد می‌گیرید اوراق را تحلیل کنید، شکاف اعتباری را بخوانید و سبدی با بهترین نسبت بازده به ریسک بسازید.",
    en: "The global bond market dwarfs equities and anchors portfolio risk management. Across five stages you'll master bond math, credit spreads, correlation, and modern portfolio construction.",
  },
  level: "intermediate",
  totalDuration: { fa: "۵ تا ۶ هفته", en: "5–6 weeks" },
  roles: [
    { fa: "مدیر سبد و مشاور سرمایه‌گذاری", en: "Portfolio & Wealth Manager" },
    { fa: "تحلیلگر اوراق درآمد ثابت", en: "Fixed Income Analyst" },
    { fa: "تحلیلگر مدیریت ریسک صندوق", en: "Fund Risk Analyst" },
  ],
  stages: [
    {
      id: "fi-bond-mechanics",
      title: {
        fa: "۱. الفبای اوراق قرضه: ارزش اسمی، کوپن، YTM و اسناد خزانه",
        en: "1. Bond Mechanics: Par Value, Coupon, YTM & T-Bills",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "فرق کوپن ثابت با بازده تا سررسید (YTM) را یاد می‌گیرید و می‌فهمید چرا وقتی نرخ بهرهٔ بازار بالا می‌رود قیمت اوراق موجود افت می‌کند — همراه با آشنایی با اوراق بدون کوپن (اخزا و T-Bill).",
        en: "Distinguish fixed coupons from Yield to Maturity, understand discount/premium pricing, and learn how zero-coupon T-Bills anchor short-term yields.",
      },
      topics: ["Bond", "Par Value (Face Value)", "Coupon Rate", "Yield to Maturity (YTM)", "Treasury Bill (T-Bill)", "Zero-Coupon Bond"],
      skills: [
        { fa: "مقایسهٔ اوراق مختلف بر مبنای YTM واقعی به‌جای کوپن اسمی", en: "Compare bonds accurately via Yield to Maturity" },
        { fa: "درک اثر «کشش به ارزش اسمی» (Pull-to-Par) در نزدیک سررسید", en: "Explain pull-to-par convergence as bonds approach maturity" },
      ],
      resources: [
        {
          title: { fa: "راهنمای اوراق بدهی و درآمد ثابت — SEC Investor.gov", en: "Bonds & Fixed Income Basics — SEC Investor.gov" },
          url: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products",
          type: "docs",
        },
      ],
      visual: "bond-price-yield",
    },
    {
      id: "fi-duration-convexity",
      title: {
        fa: "۲. فیزیک نرخ بهره: دیرش (Duration)، تحدب و اوراق TIPS",
        en: "2. Interest-Rate Physics: Duration, Convexity & TIPS",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "با Duration پیش‌بینی می‌کنید یک شوک ۱٪ نرخ بهره چقدر قیمت اوراق شما را تکان می‌دهد، تحدب مثبت و منفی (اوراق Callable) را می‌شناسید و با اوراق مصون از تورم (TIPS) آشنا می‌شوید.",
        en: "Quantify rate-shock price impact with Duration, unpack positive vs negative Convexity in callable debt, and hedge inflation surprises with TIPS.",
      },
      topics: ["Duration", "Convexity", "Callable Bond", "TIPS (Inflation-Protected Bond)", "Municipal Bond"],
      skills: [
        { fa: "تخمین فوری افت یا رشد قیمت صندوق اوراق در برابر تغییر ۱۰۰ bps نرخ بهره", en: "Estimate bond-fund price changes from a 100 bps rate move" },
        { fa: "تطبیق دیرش اوراق با افق زمانی نیاز مالی خود", en: "Match bond duration to your true spending horizon" },
      ],
      resources: [
        {
          title: { fa: "مرجع آموزشی اوراق دولتی و TIPS — TreasuryDirect", en: "Treasury Securities & TIPS Reference — TreasuryDirect" },
          url: "https://www.treasurydirect.gov/marketable-securities/",
          type: "docs",
        },
      ],
      visual: "bond-price-yield",
    },
    {
      id: "fi-credit-spreads",
      title: {
        fa: "۳. ریسک اعتبار: رتبه‌بندی، شکاف اعتباری و صف تسویه",
        en: "3. Credit Risk: Ratings, Credit Spreads & Priority Waterfall",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "فرق اوراق Investment Grade و High-Yield (Junk)، نقش مؤسسات رتبه‌بندی، دلیل باز شدن Credit Spread در بحران و تفاوت اولویت دریافت پول میان بدهی ممتاز (Senior) و فرعی.",
        en: "Compare Investment Grade vs High-Yield bonds, read Credit Spreads as macro stress signals, and trace bankruptcy priority from Senior to Subordinated debt.",
      },
      topics: ["Credit Spread", "Investment Grade", "High-Yield (Junk) Bond", "Default Risk", "Rating Agency", "Senior vs Subordinated Debt"],
      skills: [
        { fa: "تفکیک ریسک نرخ بهره (Duration) از ریسک نکول (Credit Spread)", en: "Separate interest-rate duration risk from credit-default risk" },
        { fa: "درک اینکه چرا اوراق Junk در سقوط بورس نقش پناهگاه امن ندارند", en: "Explain why high-yield bonds drop alongside equities in recessions" },
      ],
      resources: [
        {
          title: { fa: "راهنمای بازار بدهی و اوراق شرکتی — FINRA", en: "Fixed Income & Corporate Bond Learning — FINRA" },
          url: "https://www.finra.org/investors/investing/investment-products/bonds",
          type: "docs",
        },
      ],
      visual: "yield-curve",
    },
    {
      id: "fi-mpt-frontier",
      title: {
        fa: "۴. نظریهٔ مدرن پورتفولیو: همبستگی، تنوع‌بخشی و مرز کارا",
        en: "4. Modern Portfolio Theory: Correlation, Diversification & Efficient Frontier",
      },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "چطور ترکیب دارایی‌هایی با همبستگی پایین (سهام + اوراق دولتی + طلا) بدون کاهش چشمگیر بازده، نوسان سبد را شدیداً افت می‌دهد و شما را روی منحنی مرز کارای مارکوویتز قرار می‌دهد.",
        en: "Combine low-correlation assets to slash portfolio volatility without sacrificing expected return, moving toward Markowitz's Efficient Frontier.",
      },
      topics: ["Diversification", "Correlation", "Asset Allocation", "Efficient Frontier", "Systematic vs Unsystematic Risk"],
      skills: [
        { fa: "تفکیک ریسک قابل‌حذف شرکتی از ریسک سیستماتیک کل بازار", en: "Eliminate unsystematic single-company risk through diversification" },
        { fa: "طراحی ماتریس همبستگی ساده برای یک سبد چنددارایی", en: "Evaluate how adding bonds or gold lowers overall portfolio variance" },
      ],
      resources: [
        {
          title: { fa: "مبانی نظریهٔ سبد و تنوع‌بخشی — CFA Institute", en: "Portfolio Management Fundamentals — CFA Institute" },
          url: "https://www.cfainstitute.org/en/insights",
          type: "docs",
        },
      ],
      visual: "risk-return-frontier",
    },
    {
      id: "fi-risk-metrics",
      title: {
        fa: "۵. اندازه‌گیری عملکرد و ریسک: بتا، آلفا، شارپ، سورتینو و VaR",
        en: "5. Measuring Risk & Performance: Beta, Alpha, Sharpe, Sortino & VaR",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چطور دو صندوق را منصفانه مقایسه کنید: بازده تعدیل‌شده به ریسک (Sharpe و Sortino)، حداکثر افت تاریخی (Maximum Drawdown)، ارزش در معرض ریسک (VaR) و نقش حیاتی Rebalancing.",
        en: "Evaluate funds cleanly using Alpha, Beta, Sharpe vs Sortino ratios, Maximum Drawdown, Value at Risk (VaR), and disciplined rebalancing.",
      },
      topics: ["Beta", "Alpha", "Sharpe Ratio", "Sortino Ratio", "Maximum Drawdown", "Value at Risk (VaR)", "Rebalancing"],
      skills: [
        { fa: "تشخیص مدیرانی که صرفاً با Beta یا اهرم بالا ادعای Alpha دارند", en: "Spot fake alpha generated merely by taking extra market beta" },
        { fa: "درک محدودیت VaR در بحران‌های نادر (Tail Risk) و اهمیت دراودان", en: "Explain why VaR must be paired with drawdown and stress analysis" },
      ],
      resources: [
        {
          title: { fa: "دورهٔ بازارهای مالی — دانشگاه ییل (رابرت شیلر)", en: "Financial Markets Open Course — Yale University (Robert Shiller)" },
          url: "https://oyc.yale.edu/economics/econ-252",
          type: "course",
        },
      ],
      visual: "risk-return-frontier",
    },
  ],
};
