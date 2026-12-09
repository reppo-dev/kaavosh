import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Finance Learning Path 8/8: Specialized & Niche Finance (Behavioral, Quant, Islamic, Real Estate & Alternatives).
 * Consumed by: src/data/finance/paths/index.ts & /domains/finance/paths/specialized-global-finance.
 */
export const specializedGlobalFinancePath: LearningPath = {
  slug: "specialized-global-finance",
  icon: "coins",
  accent: "cyan",
  title: {
    fa: "دنیای مالی تخصصی و کمترشناخته‌شده: رفتاری، کوانت، مالی اسلامی و جایگزین‌ها",
    en: "Specialized & Niche Finance: Behavioral, Quant, Islamic & Alternatives",
  },
  tagline: {
    fa: "فراتر از بورس و بانک سنتی: از روانشناسی بازار و استخر تاریک تا صکوک، اوراق فاجعه و اعتبار کربن",
    en: "Beyond plain stocks & banks: behavioral biases, order books & dark pools, Islamic Sukuk, REITs, Cat Bonds & Carbon markets",
  },
  description: {
    fa: "بخش بزرگی از دنیای مالی مدرن پشت صحنه و در شاخه‌های تخصصی می‌گذرد که در کتاب‌های مقدماتی کمتر توضیح داده شده‌اند. این مسیر اختصاصی شما را با زبان مالی رفتاری، ریزساختار کوانت، مالی اسلامی، املاک و ابزارهای خاص جهانی آشنا می‌کند.",
    en: "Huge segments of modern finance operate outside introductory textbooks. This dedicated explorer path demystifies behavioral finance, quant microstructure, Islamic finance, real estate REITs, and exotic risk markets.",
  },
  level: "all",
  totalDuration: { fa: "۵ تا ۷ هفته", en: "5–7 weeks" },
  roles: [
    { fa: "پژوهشگر بازارهای مالی مدرن", en: "Modern Markets Researcher" },
    { fa: "تحلیلگر مالی کمی / فین‌تک", en: "Quant & FinTech Analyst" },
    { fa: "متخصص ابزارهای مالی اسلامی و جایگزین", en: "Islamic & Alternative Finance Specialist" },
  ],
  stages: [
    {
      id: "sp-behavioral-mind",
      title: {
        fa: "۱. مالی رفتاری: چرا مغز هوشمند در بازار اشتباه می‌کند؟",
        en: "1. Behavioral Finance: Why Smart Minds Misprice Risk",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تلاقی روانشناسی با اقتصاد: زیان‌گریزی کانمن و تورسکی، اثر تمایل، لنگر ذهنی، سوگیری بازماندگان، حباب‌ها و مقایسهٔ مالی رفتاری با فرضیهٔ بازار کارا (EMH).",
        en: "Contrast Behavioral Finance biases (Loss Aversion, Disposition Effect, Survivorship Bias, Bubbles) with the Efficient Market Hypothesis.",
      },
      topics: ["Loss Aversion", "Disposition Effect", "Anchoring Bias", "Survivorship Bias", "Market Bubble", "Efficient Market Hypothesis (EMH)"],
      skills: [
        { fa: "شناسایی ۶ خطای شناختی پرهزینه در تصمیم‌های مالی شخصی", en: "Diagnose six costly cognitive biases in your own investing workflow" },
        { fa: "توضیح سازوکار شکل‌گیری حباب‌های مالی از نگاه روانشناسی جمعی", en: "Explain how Herd Mentality and Greater Fool dynamics inflate bubbles" },
      ],
      resources: [
        {
          title: { fa: "مقدمهٔ مالی رفتاری و نوبل اقتصاد — NobelPrize.org (تیلر و کانمن)", en: "Nobel Lectures in Behavioral Economics — NobelPrize.org" },
          url: "https://www.nobelprize.org/prizes/economic-sciences/2017/thaler/facts/",
          type: "docs",
        },
      ],
      visual: "none",
    },
    {
      id: "sp-microstructure-quant",
      title: {
        fa: "۲. ریزساختار بازار و کوانت: دفتر سفارش، بازارساز، HFT و استخر تاریک",
        en: "2. Market Microstructure & Quant: Order Books, Market Makers, HFT & Dark Pools",
      },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "پشت صحنهٔ یک کلیک «خرید» در صدم ثانیه چه اتفاقی می‌افتد؟ دفتر سفارشات، شکاف خریدوفروش، لغزش قیمتی (Slippage)، بازارسازها، معاملات بسامد بالا (HFT)، استخرهای تاریک و PFOF.",
        en: "Look inside the matching engine: Order Books, Bid-Ask Spreads, Slippage, Market Makers, HFT, Dark Pools, Circuit Breakers, and PFOF.",
      },
      topics: ["Order Book", "Market Maker", "Limit Order vs Market Order", "Slippage", "High-Frequency Trading (HFT)", "Dark Pool", "Circuit Breaker"],
      skills: [
        { fa: "استفادهٔ درست از Limit Order برای جلوگیری از لغزش قیمتی در بازارهای کم‌عمق", en: "Control execution quality and slippage using limit orders" },
        { fa: "توضیح دلیل وجود Dark Poolها و کلیدهای قطع اضطراری (Circuit Breaker)", en: "Explain how dark pools minimize institutional impact and why circuit breakers halt panics" },
      ],
      resources: [
        {
          title: { fa: "مستندات ساختار بازار و اجرای سفارش — SEC Market Structure", en: "Market Structure Research — US SEC" },
          url: "https://www.sec.gov/marketstructure",
          type: "docs",
        },
      ],
      visual: "none",
    },
    {
      id: "sp-quant-modeling",
      title: {
        fa: "۳. استراتژی‌های کمی: آربیتراژ آماری، فکتور اینوستینگ، مونت‌کارلو و AMM",
        en: "3. Quant Modeling: Stat-Arb, Factor Investing, Monte Carlo & AMMs",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چطور کوانت‌ها مدل می‌سازند و چرا بیشتر بک‌تست‌ها روی کاغذ عالی و در عمل شکست‌خورده‌اند؟ آشنایی با فکتورهای فاما-فرنچ، شبیه‌سازی مونت‌کارلو، حرکت براونی و بازارساز خودکار (AMM).",
        en: "Explore Statistical Arbitrage, Factor Investing, Backtesting pitfalls, Monte Carlo simulation, Geometric Brownian Motion, and DeFi AMM liquidity pools.",
      },
      topics: ["Arbitrage", "Statistical Arbitrage", "Factor Investing", "Backtesting", "Monte Carlo Simulation", "Liquidity Pool / AMM"],
      skills: [
        { fa: "تشخیص Overfitting و Look-Ahead Bias در بک‌تست‌های معاملاتی", en: "Spot overfitting and survivorship bias in strategy backtests" },
        { fa: "تفسیر خروجی شبیه‌سازی مونت‌کارلو در آزمون مقاومت سبد", en: "Interpret Monte Carlo probability bands for portfolio stress testing" },
      ],
      resources: [
        {
          title: { fa: "کتابخانهٔ داده‌های فکتورهای بازار — پروفسور کنت فرنچ", en: "Fama-French Factor Data Library — Kenneth R. French" },
          url: "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html",
          type: "interactive",
        },
      ],
      visual: "risk-return-frontier",
    },
    {
      id: "sp-islamic-finance",
      title: {
        fa: "۴. نظام مالی اسلامی: صکوک، مرابحه، مشارکت، مضاربه و تکافل",
        en: "4. Islamic Finance Architecture: Sukuk, Murabaha, Musharakah, Mudarabah & Takaful",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "مالی اسلامی یکی از سریع‌ترین بخش‌های در حال رشد مالی جهان است. تفاوت ساختاری صکوک مبتنی بر دارایی با اوراق قرضه، منطق ممنوعیت ربا و غرر، و نحوهٔ کارکرد قراردادهای مرابحه، مشارکت و بیمهٔ تکافل را دقیق می‌آموزید.",
        en: "Understand how asset-backed Sukuk differ structurally from interest-bearing bonds, the prohibition of Riba and Gharar, and practical Murabaha, Musharakah, Mudarabah, and Takaful contracts.",
      },
      topics: ["Sukuk", "Murabaha", "Musharakah", "Mudarabah", "Riba (Prohibition of Interest)", "Takaful"],
      skills: [
        { fa: "توضیح تفاوت حقوقی و مالی صکوک اجاره با اوراق قرضهٔ متعارف", en: "Contrast asset-backed Sukuk cash flows against conventional bonds" },
        { fa: "تفکیک کاربرد عقد مرابحه، مشارکت کاهنده و مضاربه در بانکداری", en: "Match Murabaha, Diminishing Musharakah, and Mudarabah to real financing cases" },
      ],
      resources: [
        {
          title: { fa: "استانداردهای بین‌المللی مالی اسلامی — AAOIFI", en: "Global Islamic Finance Standards — AAOIFI" },
          url: "https://aaoifi.com/?lang=en",
          type: "docs",
        },
        {
          title: { fa: "گزارش‌های جهانی مالی اسلامی — IMF Islamic Finance", en: "Islamic Finance Primer & Research — IMF" },
          url: "https://www.imf.org/en/Topics/islamic-finance",
          type: "docs",
        },
      ],
      visual: "none",
    },
    {
      id: "sp-realestate-exotics",
      title: {
        fa: "۵. املاک بورسی، علم اکچوئری و ابزارهای خاص: REIT، Cat Bond و بازار کربن",
        en: "5. Real Assets & Niche Markets: REITs, Actuarial Science, Cat Bonds & Carbon Credits",
      },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "ارزش‌گذاری املاک درآمدزا با Cap Rate و REIT، نقش صندوق‌های ثروت ملی (SWF)، منطق علم اکچوئری، انتقال ریسک بلایای طبیعی با اوراق فاجعه (Cat Bond) و بازارهای مدرن اعتبار کربن.",
        en: "Evaluate real estate via Cap Rates and REITs, unpack Sovereign Wealth Funds, Actuarial risk pricing, zero-correlation Catastrophe Bonds, and compliance Carbon Credits.",
      },
      topics: ["REIT (Real Estate Investment Trust)", "Cap Rate", "Sovereign Wealth Fund (SWF)", "Catastrophe Bond (Cat Bond)", "Carbon Credit", "Actuarial Science"],
      skills: [
        { fa: "محاسبهٔ سریع Cap Rate یک ملک تجاری و مقایسهٔ آن با بازده اوراق", en: "Calculate a property's Cap Rate and compare it against borrowing rates" },
        { fa: "توضیح نقش ابزارهای غیرهمبسته مثل Cat Bond و بازار کربن در سبد نهادی", en: "Explain how Cat Bonds and carbon markets fit into modern institutional allocation" },
      ],
      resources: [
        {
          title: { fa: "مرجع جهانی املاک بورسی — Nareit REIT Basics", en: "REIT Investing Basics — Nareit" },
          url: "https://www.reit.com/what-reit",
          type: "docs",
        },
      ],
      visual: "none",
    },
  ],
};
