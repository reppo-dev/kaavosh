import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Finance Learning Path 4/8: Macroeconomics, Inflation & Central Banks.
 * Consumed by: src/data/finance/paths/index.ts & /domains/finance/paths/macroeconomics-central-banks.
 */
export const macroeconomicsCentralBanksPath: LearningPath = {
  slug: "macroeconomics-central-banks",
  icon: "landmark",
  accent: "sky",
  title: {
    fa: "اقتصاد کلان، تورم، نرخ بهره و سیاست بانک مرکزی",
    en: "Macroeconomics, Inflation & Central Bank Policy",
  },
  tagline: {
    fa: "اخبار اقتصادی، تصمیم‌های بانک مرکزی، منحنی بازده و نوسان ارز را مثل یک اقتصاددان بخوانید",
    en: "Decode GDP prints, inflation reports, central bank rate hikes, yield curves, and currency cycles",
  },
  description: {
    fa: "بسیاری از حرکات بزرگ بورس، طلا، مسکن و نرخ ارز ریشه در اقتصاد کلان دارند. در ۵ مرحله ارتباط واقعی میان تولید ناخالص، تورم، نقدینگی، سیاست پولی و مالی، منحنی بازده و تجارت بین‌الملل را شفاف می‌بینید.",
    en: "Major swings in stocks, bonds, real estate, and currencies trace back to macro forces. Across five stages you'll connect GDP, CPI, monetary and fiscal policy, yield curves, and global trade balances.",
  },
  level: "all",
  totalDuration: { fa: "۴ تا ۶ هفته", en: "4–6 weeks" },
  roles: [
    { fa: "تحلیلگر اقتصاد کلان و بازار", en: "Macro & Markets Analyst" },
    { fa: "مدیر ریسک و خزانه‌داری", en: "Treasury & Risk Manager" },
    { fa: "روزنامه‌نگار و پژوهشگر اقتصادی", en: "Economic Journalist & Researcher" },
  ],
  stages: [
    {
      id: "mac-gdp-cycles",
      title: {
        fa: "۱. نبض اقتصاد: GDP واقعی، بیکاری و چرخهٔ رکود و رونق",
        en: "1. Pulse of the Economy: Real GDP, Unemployment & Business Cycles",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تفاوت GDP اسمی و واقعی، چرا نرخ بیکاری شاخصی با تأخیر است و چطور شاخص‌های پیشرو (Leading) را از شاخص‌های پسرو (Lagging) در گزارش‌های ماهانه تفکیک کنید.",
        en: "Distinguish Nominal vs Real GDP, see why unemployment lags turning points, and separate leading indicators from lagging headlines.",
      },
      topics: ["GDP (Gross Domestic Product)", "Recession", "Unemployment Rate", "Purchasing Power Parity (PPP)"],
      skills: [
        { fa: "خوانش دقیق گزارش‌های فصلی رشد اقتصادی و تفکیک اثر تورم", en: "Interpret quarterly Real GDP releases accurately" },
        { fa: "مقایسهٔ واقعی اقتصاد کشورها با شاخص برابری قدرت خرید (PPP)", en: "Compare cross-country living standards using PPP" },
      ],
      resources: [
        {
          title: { fa: "دورهٔ جامع اقتصاد کلان — Khan Academy", en: "Macroeconomics Course — Khan Academy" },
          url: "https://www.khanacademy.org/economics-finance-domain/macroeconomics",
          type: "course",
        },
        {
          title: { fa: "پایگاه داده‌های اقتصادی زنده — FRED (فدرال رزرو سنت لوئیس)", en: "Federal Reserve Economic Data — FRED" },
          url: "https://fred.stlouisfed.org/",
          type: "interactive",
        },
      ],
      visual: "none",
    },
    {
      id: "mac-inflation-money",
      title: {
        fa: "۲. کالبدشکافی تورم: CPI، تورم هسته، نقدینگی و رکود تورمی",
        en: "2. Inside Inflation: CPI, Core Inflation, M2 & Stagflation",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چطور سبد CPI ساخته می‌شود، چرا بانک مرکزی به تورم هسته (Core) حساس‌تر است، چرا تورم منفی (Deflation) می‌تواند به اندازهٔ تورم بالا مخرب باشد و چرا رکود تورمی (Stagflation) تلهٔ سیاست‌گذاران است.",
        en: "Unpack how CPI is weighted, why policymakers watch Core Inflation, why deflation spirals scare central banks, and why stagflation traps policy.",
      },
      topics: ["CPI (Consumer Price Index)", "Core Inflation", "Money Supply (M2)", "Deflation", "Stagflation"],
      skills: [
        { fa: "تفسیر واکنش فوری بازارها به گزارش ماهانهٔ CPI و Core CPI", en: "Predict why markets react sharply to Core CPI surprises" },
        { fa: "تحلیل رابطهٔ رشد نقدینگی (M2) و ظرفیت تولید اقتصاد", en: "Connect money-supply growth to medium-term inflation dynamics" },
      ],
      resources: [
        {
          title: { fa: "آموزش مبانی اقتصاد کلان — صندوق بین‌المللی پول (IMF)", en: "Back to Basics: Macroeconomics — IMF" },
          url: "https://www.imf.org/en/Publications/fandd/basics",
          type: "docs",
        },
      ],
      visual: "none",
    },
    {
      id: "mac-central-bank",
      title: {
        fa: "۳. سازوکار بانک مرکزی: نرخ بهره، ریپو، QE و QT",
        en: "3. Central Bank Toolkit: Policy Rates, Repo, QE & QT",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "سفر یک تغییر ۲۵ واحد پایه در نرخ بهرهٔ پایه را از اتاق تصمیم‌گیری بانک مرکزی تا نرخ وام مسکن، بازار اوراق، سود شرکت‌ها و تورم دنبال می‌کنید و با ابزارهای بحران (QE/QT و Repo) آشنا می‌شوید.",
        en: "Trace a 25 bps policy-rate move through bank lending, mortgages, corporate spending, and inflation, alongside Repo plumbing and QE/QT.",
      },
      topics: ["Central Bank", "Policy Interest Rate", "Basis Point (bps)", "Monetary Policy", "Quantitative Easing (QE)", "Quantitative Tightening (QT)", "Repo Rate"],
      skills: [
        { fa: "توضیح گام‌به‌گام کانال انتقال سیاست پولی (Transmission Mechanism)", en: "Trace the central bank monetary transmission chain step by step" },
        { fa: "تشخیص تفاوت سیاست پولی (بانک مرکزی) با سیاست مالی (بودجهٔ دولت)", en: "Distinguish monetary policy levers from fiscal budget policy" },
      ],
      resources: [
        {
          title: { fa: "راهنمای رسمی سیاست پولی — فدرال رزرو (Federal Reserve)", en: "Monetary Policy Principles & Practice — Federal Reserve" },
          url: "https://www.federalreserve.gov/monetarypolicy.htm",
          type: "docs",
        },
      ],
      visual: "central-bank-transmission",
    },
    {
      id: "mac-yield-fiscal",
      title: {
        fa: "۴. منحنی بازده، بدهی حاکمیتی و سیاست مالی دولت",
        en: "4. The Yield Curve, Sovereign Debt & Fiscal Policy",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "یاد می‌گیرید چطور منحنی بازده (عادی، مسطح و معکوس) را به‌عنوان دماسنج رکود بخوانید و اثر کسری بودجه و بدهی حاکمیتی را روی نرخ‌های بهرهٔ بلندمدت و ارز ارزیابی کنید.",
        en: "Read Normal, Flat, and Inverted yield curves as recession thermometers, and assess fiscal deficits and sovereign debt sustainability.",
      },
      topics: ["Yield Curve", "Inverted Yield Curve", "Fiscal Policy", "Sovereign Debt"],
      skills: [
        { fa: "تشخیص علت معکوس شدن منحنی بازده و اثر آن بر سودآوری بانک‌ها", en: "Explain why inverted yield curves squeeze bank lending margins" },
        { fa: "تمایز بدهی حاکمیتی به ارز ملی در برابر بدهی به ارز خارجی", en: "Evaluate local-currency versus foreign-currency sovereign debt risk" },
      ],
      resources: [
        {
          title: { fa: "پژوهش‌های ثبات مالی و بانکداری مرکزی — BIS", en: "Central Banking & Financial Stability Papers — BIS" },
          url: "https://www.bis.org/research/index.htm",
          type: "docs",
        },
      ],
      visual: "yield-curve",
    },
    {
      id: "mac-fx-trade",
      title: {
        fa: "۵. اقتصاد جهانی: نرخ ارز، تراز پرداخت‌ها، ارز ذخیره و بیماری هلندی",
        en: "5. Global Economy: FX Rates, Balance of Payments & Dutch Disease",
      },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "چطور تراز پرداخت‌ها و حساب جاری بر نرخ ارز اثر می‌گذارد، چرا میخ‌کوب ارزی (Peg) گاهی می‌شکند، و چرا کشورهای منابع‌محور برای فرار از بیماری هلندی صندوق ثروت ملی (SWF) می‌سازند.",
        en: "Connect Balance of Payments, currency pegs, reserve currencies, tariffs, and Sovereign Wealth Funds guarding against Dutch Disease.",
      },
      topics: ["Exchange Rate", "Balance of Payments", "Current Account", "Reserve Currency", "Currency Peg", "Dutch Disease", "Tariff"],
      skills: [
        { fa: "تحلیل نیروهای محرک نرخ ارز (اختلاف بهره، تورم و تراز تجاری)", en: "Analyze FX drivers across rate differentials, inflation, and trade flows" },
        { fa: "درک سازوکار ارز ذخیره، SDR و اثر تعرفه‌های گمرکی بر تورم", en: "Explain reserve currencies, IMF SDRs, and tariff pass-through" },
      ],
      resources: [
        {
          title: { fa: "گزارش چشم‌انداز اقتصاد جهانی — IMF WEO", en: "World Economic Outlook — IMF" },
          url: "https://www.imf.org/en/Publications/WEO",
          type: "docs",
        },
      ],
      visual: "none",
    },
  ],
};
