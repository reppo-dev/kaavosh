import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Finance Learning Path 6/8: Derivatives, Options & Risk Hedging.
 * Consumed by: src/data/finance/paths/index.ts & /domains/finance/paths/derivatives-risk-hedging.
 */
export const derivativesRiskHedgingPath: LearningPath = {
  slug: "derivatives-risk-hedging",
  icon: "scale",
  accent: "rose",
  title: {
    fa: "ابزارهای مشتقه، اختیار معامله (آپشن) و مدیریت ریسک",
    en: "Derivatives, Options & Risk Hedging",
  },
  tagline: {
    fa: "از نمودار سودوزیان Call و Put و یونانی‌ها (Delta/Theta) تا قرارداد آتی، سوآپ و پوشش ریسک واقعی",
    en: "From Call/Put payoff hockey sticks and option Greeks to futures, swaps, and real corporate hedging",
  },
  description: {
    fa: "مشتقات یکی از مرموزترین بخش‌های دنیای مالی هستند، اما منطق آن‌ها ساده و شهودی است: انتقال و قیمت‌گذاری ریسک. در ۵ مرحله تمام مفاهیم پایه تا مدل بلک-شولز، آتی، فوروارد و سوآپ را شفاف یاد می‌گیرید.",
    en: "Derivatives look intimidating until you see their core purpose: transferring and pricing risk. Across five stages you'll master option payoffs, the Greeks, Black-Scholes intuition, futures, and swaps.",
  },
  level: "intermediate",
  totalDuration: { fa: "۵ تا ۷ هفته", en: "5–7 weeks" },
  roles: [
    { fa: "تحلیلگر ریسک و خزانه‌داری شرکتی", en: "Corporate Risk & Treasury Analyst" },
    { fa: "معامله‌گر و تحلیلگر مشتقات", en: "Derivatives Analyst" },
    { fa: "مدیر سبد پوشش ریسک", en: "Hedging Portfolio Specialist" },
  ],
  stages: [
    {
      id: "der-options-basics",
      title: {
        fa: "۱. دنیای اختیار معامله: Call، Put، قیمت اعمال و نمودار سودوزیان",
        en: "1. Options Foundations: Call, Put, Strike Price & Payoff Diagrams",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تفاوت «حق خریدار» با «تعهد فروشنده»، خواندن نمودار چوب‌هاکی سودوزیان Call و Put، محاسبهٔ نقطهٔ سر‌به‌سر و تفاوت ارزش ذاتی با ارزش زمانی پرمیوم.",
        en: "Contrast buyer rights versus seller obligations, read Call and Put hockey-stick payoff curves, calculate breakevens, and separate intrinsic from time value.",
      },
      topics: ["Derivative", "Call Option", "Put Option", "Strike Price", "Option Premium"],
      skills: [
        { fa: "رسم و محاسبهٔ نقطهٔ سر‌به‌سر و حداکثر زیان در خرید Call و Put", en: "Calculate exact breakeven and max loss on any Call or Put contract" },
        { fa: "استفاده از Put Option به‌عنوان بیمه‌نامهٔ کف قیمت سبد", en: "Structure a protective put to cap downside risk" },
      ],
      resources: [
        {
          title: { fa: "مرجع رسمی آموزش آپشن‌ها — Options Industry Council (OIC)", en: "Options Education Library — Options Industry Council (OCC)" },
          url: "https://www.optionseducation.org/",
          type: "docs",
        },
      ],
      visual: "option-payoff",
    },
    {
      id: "der-greeks-iv",
      title: {
        fa: "۲. یونانی‌های آپشن و نوسان ضمنی: Delta، Gamma، Theta، Vega و IV",
        en: "2. The Greeks & Volatility: Delta, Gamma, Theta, Vega & IV",
      },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "چرا گاهی قیمت سهم بالا می‌رود اما Call Option شما ضرر می‌کند؟ با درک نوسان ضمنی (IV)، افت زمان (Theta)، شتاب (Gamma) و مدل بلک-شولز، رفتار واقعی قیمت آپشن را می‌فهمید.",
        en: "Solve why an option can lose money even when the stock moves your way — unpacking IV crush, Theta decay, Delta/Gamma dynamics, and Black-Scholes intuition.",
      },
      topics: ["Implied Volatility (IV)", "Delta (Options)", "Gamma (Options)", "Theta (Time Decay)", "Vega (Volatility Sensitivity)", "Black-Scholes Model"],
      skills: [
        { fa: "پیش‌بینی اثر گذر زمان و جهش یا افت نوسان (IV Crush) روی قیمت قرارداد", en: "Anticipate time decay and post-earnings IV crush before trading" },
        { fa: "درک مفهوم پوشش Delta-Neutral توسط بازارسازها", en: "Explain how market makers hedge delta risk dynamically" },
      ],
      resources: [
        {
          title: { fa: "آموزش مبانی مشتقات و بلک-شولز — Khan Academy", en: "Options, Swaps & Futures — Khan Academy" },
          url: "https://www.khanacademy.org/economics-finance-domain/core-finance/derivative-securities",
          type: "course",
        },
      ],
      visual: "option-payoff",
    },
    {
      id: "der-covered-hedging",
      title: {
        fa: "۳. استراتژی‌های کاربردی: Covered Call و هنر پوشش ریسک (Hedging)",
        en: "3. Practical Strategies: Covered Calls & Real-World Hedging",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تفاوت بین سوداگری اهرمی و پوشش ریسک واقعی: چطور سهام‌داران با Covered Call درآمد اضافه می‌سازند، و چطور شرکت‌های هواپیمایی، معادن و صادرکنندگان ریسک قیمت سوخت و ارز را خنثی می‌کنند.",
        en: "Separate real hedging from speculation: compare Covered Calls, protective puts, and how airlines and exporters lock in fuel and FX margins.",
      },
      topics: ["Covered Call", "Hedging", "Short Selling", "Margin Call"],
      skills: [
        { fa: "تشخیص شرایط ایده‌آل و ریسک فرصت ازدست‌رفته در Covered Call", en: "Evaluate income vs capped-upside trade-offs in Covered Calls" },
        { fa: "محاسبهٔ ریسک کال مارجین در موقعیت‌های فروش استقراضی و اهرمی", en: "Identify margin-call mechanics and liquidation thresholds" },
      ],
      resources: [
        {
          title: { fa: "موسسهٔ آموزشی بورس کالا و مشتقات — CME Institute", en: "Derivatives & Risk Management Courses — CME Group Institute" },
          url: "https://www.cmegroup.com/education.html",
          type: "course",
        },
      ],
      visual: "option-payoff",
    },
    {
      id: "der-futures-commodities",
      title: {
        fa: "۴. قراردادهای آتی، فوروارد و ساختار بازار کالا (Contango و Backwardation)",
        en: "4. Futures, Forwards & Commodity Curves (Contango vs Backwardation)",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تفاوت قرارداد آتی بورسی (تسویهٔ روزانه بدون ریسک طرف مقابل) با فوروارد بانکی (OTC)، نقش قیمت نقدی (Spot) و دلیل هزینه‌تراشی کونتانگو در صندوق‌های کالایی.",
        en: "Contrast exchange-cleared Futures against private OTC Forwards, connect Spot to Futures curves, and diagnose Contango roll drag vs Backwardation carry.",
      },
      topics: ["Futures Contract", "Forward Contract", "Spot Price", "Contango", "Backwardation", "Brent vs WTI Crude"],
      skills: [
        { fa: "توضیح تفاوت حقوقی و عملیاتی قرارداد آتی بورسی با فوروارد سفارشی", en: "Explain daily mark-to-market clearing in futures vs OTC forwards" },
        { fa: "تشخیص وضعیت Contango و Backwardation از منحنی قیمت کالا", en: "Read commodity futures curves to spot physical shortages or roll costs" },
      ],
      resources: [
        {
          title: { fa: "راهنمای بازارهای آتی و کالا — CFTC", en: "Futures & Commodity Markets Guide — CFTC" },
          url: "https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/index.htm",
          type: "docs",
        },
      ],
      visual: "none",
    },
    {
      id: "der-swaps-systemic",
      title: {
        fa: "۵. سوآپ نرخ بهره، CDS و درس‌های بحران‌های سیستماتیک",
        en: "5. Interest Rate Swaps, CDS & Lessons from Systemic Crises",
      },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "آشنایی با غول‌های بازار مشتقات نهادی: معاوضهٔ بهرهٔ ثابت و شناور (Interest Rate Swap)، بیمهٔ نکول اعتباری (CDS) و نحوهٔ ارتباط اوراق بهادارسازی (Securitization) و ترانش‌ها با ریسک سیستماتیک.",
        en: "Explore institutional swaps (Interest Rate Swaps and Credit Default Swaps) and see how securitized tranches interact with systemic risk.",
      },
      topics: ["Interest Rate Swap", "Credit Default Swap (CDS)", "Securitization", "Tranche"],
      skills: [
        { fa: "توضیح کاربرد سوآپ نرخ بهره در تبدیل وام شناور شرکتی به نرخ ثابت", en: "Structure how a firm swaps floating-rate loan risk into fixed payments" },
        { fa: "تفسیر اسپرد CDS به‌عنوان شاخص زندهٔ سلامت اعتباری دولت‌ها و بانک‌ها", en: "Read 5-year CDS spreads as a live market gauge of credit stress" },
      ],
      resources: [
        {
          title: { fa: "آمار و تحلیل‌های جهانی بازار مشتقات — BIS", en: "Global Derivatives Statistics & Research — BIS" },
          url: "https://www.bis.org/statistics/derstats.htm",
          type: "docs",
        },
      ],
      visual: "bond-price-yield",
    },
  ],
};
