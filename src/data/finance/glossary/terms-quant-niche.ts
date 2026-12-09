import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Finance Glossary (Part 6/6): Quant & Microstructure (16) & Islamic, Alternative & Niche Finance (18) = 34 terms.
 * Consumed by: src/data/finance/glossary/index.ts
 */
export const financeTermsQuantNiche: GlossaryTerm[] = [
  /* ───────────────────────── Quant Finance & Microstructure (16) ───────────────────────── */
  {
    term: "Order Book",
    fa: "دفتر سفارشات (تابلوی عرضه و تقاضا)",
    category: "quant-microstructure",
    spotlight: "niche",
    definition: {
      fa: "فهرست الکترونیکی زندهٔ تمام سفارش‌های خرید (Bids) و فروش (Asks) منتظر در بورس، مرتب‌شده بر اساس قیمت و زمان؛ عمق بازار (Depth) نشان می‌دهد چقدر حجم می‌توان بدون تکان دادن قیمت معامله کرد.",
      en: "The live electronic queue of all open buy (Bid) and sell (Ask) limit orders on an exchange, ranked by price and time priority.",
    },
    analogy: {
      fa: "مثل تابلوی صف خریداران و فروشندگان در حراجی زنده که دقیقاً می‌بینید در هر قیمت چند نفر منتظر ایستاده‌اند.",
      en: "A live X-ray of supply and demand showing exactly how much volume sits waiting at every price level.",
    },
    inConversation: {
      fa: "«وقتی Order Book نازک (Thin) باشد، حتی یک سفارش فروش متوسط می‌تواند قیمت را چند درصد پرتاب کند.»",
      en: "“Check order-book depth before sending a large order so you don't move the market against yourself.”",
    },
    related: ["Bid-Ask Spread", "Slippage", "Limit Order vs Market Order"],
  },
  {
    term: "Market Maker",
    fa: "بازارساز (تأمین‌کنندهٔ نقدینگی)",
    category: "quant-microstructure",
    spotlight: "niche",
    definition: {
      fa: "نهاد یا الگوریتم تخصصی که پیوسته هر دو سمت خرید و فروش یک دارایی را هم‌زمان روی تابلو می‌گذارد تا همیشه طرف معامله وجود داشته باشد و از شکاف کوچک Bid-Ask Spread سود می‌برد.",
      en: "A specialized firm or algorithm continuously quoting both buy and sell prices to guarantee instant liquidity, profiting from the tiny bid-ask spread while hedging inventory risk.",
    },
    analogy: {
      fa: "مثل مغازهٔ صرافی یا فروشگاه عمده‌فروش بازار که همیشه هم می‌خرد و هم می‌فروشد تا بازار هرگز قفل نشود.",
      en: "The wholesale shopkeeper of exchanges who always stands ready on both sides of a trade.",
    },
    inConversation: {
      fa: "«بازارسازها به دنبال حدس جهت بازار نیستند؛ هدفشان چرخش سریع و حفظ پوزیشن Delta-Neutral است.»",
      en: "“Without active market makers, ETF bid-ask spreads would widen dramatically.”",
    },
    related: ["Bid-Ask Spread", "Order Book", "High-Frequency Trading (HFT)"],
  },
  {
    term: "Slippage",
    fa: "لغزش قیمتی در اجرا (اسلیپیج)",
    category: "quant-microstructure",
    spotlight: "niche",
    definition: {
      fa: "تفاوت میان قیمتی که در لحظهٔ زدن دکمهٔ خرید یا فروش روی صفحه می‌بینید و قیمتی که سفارش واقعاً در آن اجرا می‌شود — رایج در زمان اخبار فوری یا بازارهای کم‌عمق.",
      en: "The difference between the expected price of a trade and the actual price at which it fills — common during fast news spikes or in thin order books.",
    },
    analogy: {
      fa: "می‌دوید تا کالای ۱۰۰ هزار تومانی بخرید اما وقتی به صندوق می‌رسید قیمتش ۱۰۲ هزار تومان شده است.",
      en: "Seeing $50.00 on screen, hitting market buy, and getting filled at $50.35 as liquidity moves.",
    },
    inConversation: {
      fa: "«بک‌تستی که کارمزد و Slippage را صفر فرض کند، در دنیای واقعی تقریباً همیشه شکست می‌خورد.»",
      en: "“Use limit orders in illiquid stocks to cap your maximum slippage.”",
    },
    related: ["Order Book", "Limit Order vs Market Order", "Backtesting"],
  },
  {
    term: "Limit Order vs Market Order",
    fa: "سفارش محدود (Limit) در برابر سفارش بازار (Market)",
    category: "quant-microstructure",
    definition: {
      fa: "سفارش بازار (Market) فوراً با هر بهترین قیمت موجود اجرا می‌شود (تضمین اجرا، بدون تضمین قیمت)؛ سفارش محدود (Limit) فقط روی قیمت تعیین‌شدهٔ شما یا بهتر از آن انجام می‌شود (تضمین قیمت، بدون تضمین اجرا).",
      en: "A Market Order executes immediately at whatever price is available; a Limit Order executes only at your specified price or better, protecting you from bad fills.",
    },
    analogy: {
      fa: "سفارش بازار یعنی «همین الان بخر هرچقدر هست»؛ سفارش محدود یعنی «بخر ولی فقط اگر زیر ۵۰ دلار بود».",
      en: "Market order prioritizes speed; limit order prioritizes price control.",
    },
    inConversation: {
      fa: "«در دقیقهٔ اول بازگشایی بازار که نوسان شدید است، هرگز Market Order نگذار؛ همیشه از Limit Order استفاده کن.»",
      en: "“Limit orders add liquidity to the order book while market orders consume it.”",
    },
    related: ["Order Book", "Slippage", "Bid-Ask Spread"],
  },
  {
    term: "High-Frequency Trading (HFT)",
    fa: "معاملات بسامد بالا (میکروثانیه‌ای)",
    category: "quant-microstructure",
    spotlight: "niche",
    definition: {
      fa: "شاخه‌ای از معاملات الگوریتمی که با سرورهای مستقر در کنار دیتاسنتر بورس (Co-location) و شبکه‌های مایکروویو، هزاران سفارش بازارسازی و آربیتراژ را در کسری از میلی‌ثانیه اجرا می‌کند.",
      en: "Ultra-low-latency algorithmic trading using co-located servers and custom hardware to execute market-making and arbitrage strategies in microseconds.",
    },
    analogy: {
      fa: "مسابقهٔ فرمول ۱ در سطح میکروثانیه که در آن فاصلهٔ فیزیکی کابل فیبر نوری تا سرور بورس تعیین‌کننده است.",
      en: "Formula 1 trading measured in microseconds where fiber-optic cable length matters.",
    },
    inConversation: {
      fa: "«HFT از یک سو اسپرد معاملات خرد را بسیار باریک کرده، اما از سوی دیگر در سقوط‌های لحظه‌ای (Flash Crash) ممکن است ناگهان نقدینگی را جمع کند.»",
      en: "“HFT firms tightened everyday equity spreads dramatically while introducing new flash-crash dynamics.”",
    },
    related: ["Algorithmic Trading", "Market Maker", "Arbitrage"],
  },
  {
    term: "Arbitrage",
    fa: "آربیتراژ (سود بدون ریسک از اختلاف قیمت)",
    category: "quant-microstructure",
    spotlight: "niche",
    definition: {
      fa: "خرید هم‌زمان یک دارایی دقیقاً یکسان در بازار ارزان‌تر و فروش آن در بازار گران‌تر برای کسب سود مطمئن — نیروی نامرئی که قیمت‌ها را در سراسر جهان هم‌تراز نگه می‌دارد.",
      en: "Simultaneously buying an identical asset in one market and selling it higher in another for risk-free profit — the invisible force keeping global prices aligned.",
    },
    analogy: {
      fa: "اگر همان شمش طلا هم‌زمان در بازار الف ۱۰۰ میلیون و در بازار ب ۱۰۱ میلیون باشد، خرید هم‌زمان از الف و فروش در ب یک میلیون سود بی‌ریسک است تا دو قیمت یکی شوند.",
      en: "Buying an identical gold bar at Booth A for $2,000 and instantly selling it at Booth B for $2,005 until prices equalize.",
    },
    inConversation: {
      fa: "«آربیتراژِ ETF توسط نهادهای مجاز (AP) باعث می‌شود قیمت ETF تقریباً همیشه به NAV واقعی دارایی‌هایش چسبیده بماند.»",
      en: "“True risk-free arbitrage opportunities vanish in milliseconds in modern electronic markets.”",
    },
    related: ["Statistical Arbitrage", "ETF (Exchange-Traded Fund)", "Efficient Market Hypothesis (EMH)"],
  },
  {
    term: "Statistical Arbitrage",
    fa: "آربیتراژ آماری (معاملات جفتی / کوانت)",
    category: "quant-microstructure",
    spotlight: "niche",
    definition: {
      fa: "استراتژی کمی مبتنی بر بازگشت به میانگین (Mean Reversion) که روی صدها جفت سهم هم‌بسته (مثل کوکاکولا و پپسی) زمانی که فاصلهٔ قیمتی آن‌ها به‌طور غیرعادی باز می‌شود معامله می‌کند — برخلاف آربیتراژ خالص، بدون ریسک نیست!",
      en: "Quantitative mean-reversion strategies trading hundreds of historically correlated asset pairs (buying the laggard, shorting the leader) when spreads diverge — statistically favorable, not risk-free.",
    },
    analogy: {
      fa: "مثل دو سگ که با کش به هم بسته‌اند: وقتی موقتاً خیلی از هم دور می‌شوند، مدل آماری روی نزدیک‌شدن دوباره‌شان شرط می‌بندد.",
      en: "Trading two runners connected by a rubber band when one temporarily pulls far ahead.",
    },
    inConversation: {
      fa: "«در Statistical Arbitrage خطر اصلی تغییر ساختار بنیادی (Regime Shift) است که باعث می‌شود دو سهم دیگر هرگز به میانگین قبلی برنگردند.»",
      en: "“Pairs trading is the simplest building block of modern statistical arbitrage desks.”",
    },
    related: ["Arbitrage", "Correlation", "Algorithmic Trading"],
  },
  {
    term: "Dark Pool",
    fa: "استخر تاریک (بازار معاملات بلوکی خصوصی)",
    category: "quant-microstructure",
    spotlight: "niche",
    definition: {
      fa: "سامانهٔ معاملاتی خصوصی و قانون‌گذاری‌شده که صندوق‌های بزرگ در آن بلوک‌های عظیم سهام را بدون افشای فوری حجم سفارش در دفتر سفارشات عمومی معامله می‌کنند تا قیمت علیه خودشان حرکت نکند.",
      en: "A private regulated trading venue where institutional funds swap massive blocks of shares without displaying order sizes publicly beforehand, preventing front-running and market impact.",
    },
    analogy: {
      fa: "اگر یک صندوق بازنشستگی بخواهد ۱۰ میلیون سهم بفروشد و روی تابلوی عمومی بگذارد همه می‌ترسند و قیمت می‌ریزد؛ پس در اتاق مذاکرهٔ بسته با یک خریدار بزرگ دیگر معامله می‌کند.",
      en: "Negotiating a giant wholesale trade in a private room so the public auction floor doesn't panic ahead of you.",
    },
    inConversation: {
      fa: "«نتیجهٔ معاملات Dark Pool پس از اجرا در گزارش رسمی بورس ثبت می‌شود، اما سفارش‌های منتظرش قبل از معامله پنهان است.»",
      en: "“Institutional desks route huge block orders through dark pools to minimize price impact.”",
    },
    related: ["Order Book", "Slippage", "Market Maker"],
  },
  {
    term: "Algorithmic Trading",
    fa: "معاملات الگوریتمی",
    category: "quant-microstructure",
    spotlight: "niche",
    definition: {
      fa: "استفاده از برنامه‌های کامپیوتری قانون‌مند برای اجرای خودکار معاملات — از خردکردن هوشمند سفارش‌های بزرگ (TWAP/VWAP) تا استراتژی‌های آماری و مبتنی بر یادگیری ماشین.",
      en: "Using automated software rules to execute trades — ranging from institutional execution algos (TWAP/VWAP) that slice giant orders gently to quantitative signal strategies.",
    },
    analogy: {
      fa: "مثل خلبان خودکار در بازار مالی: دقیق، سریع و بی‌احساس — البته اگر کدش باگ داشته باشد در چند ثانیه می‌تواند میلیون‌ها دلار خسارت بزند!",
      en: "Autopilot for trading: tireless and emotion-free, yet demanding strict kill-switches against software bugs.",
    },
    inConversation: {
      fa: "«بخش بزرگی از Algorithmic Trading در وال‌استریت برای «پیش‌بینی قیمت» نیست، بلکه برای «اجرای ارزان سفارش‌های بزرگ با حداقل لغزش» است.»",
      en: "“Execution algorithms like VWAP split million-share institutional orders across the day to hide their footprint.”",
    },
    related: ["High-Frequency Trading (HFT)", "Backtesting", "Slippage"],
  },
  {
    term: "Backtesting",
    fa: "آزمون گذشته (بک‌تستینگ استراتژی)",
    category: "quant-microstructure",
    spotlight: "niche",
    definition: {
      fa: "شبیه‌سازی یک استراتژی معاملاتی یا سرمایه‌گذاری روی داده‌های تاریخی گذشته برای سنجش بازده و دراودان — که اگر مراقب Overfitting و Look-Ahead Bias نباشید، نتایج کاذب و فریبنده می‌دهد.",
      en: "Simulating a trading or allocation strategy on historical market data to evaluate risk and return — notorious for failing live if distorted by overfitting or look-ahead bias.",
    },
    analogy: {
      fa: "مثل تمرین روی آزمون‌های کنکور سال‌های گذشته: اگر فقط پاسخ‌نامه را حفظ کنید (Overfitting)، سر آزمون واقعی غافلگیر می‌شوید.",
      en: "Testing a flight simulator on past storms — useless if you tuned the rules only to memorize yesterday's weather.",
    },
    inConversation: {
      fa: "«برای اعتبارسنجی Backtesting حتماً از داده‌های خارج از نمونه (Out-of-Sample) و بدون Survivorship Bias استفاده کن.»",
      en: "“Every strategy looks brilliant in an overfitted backtest — validate strictly out-of-sample.”",
    },
    related: ["Survivorship Bias", "Monte Carlo Simulation", "Algorithmic Trading"],
  },
  {
    term: "Factor Investing",
    fa: "سرمایه‌گذاری عاملی (فکتور اینوستینگ)",
    category: "quant-microstructure",
    spotlight: "niche",
    definition: {
      fa: "رویکرد علمی میان سرمایه‌گذاری غیرفعال و فعال (بر پایهٔ مدل فاما-فرنچ) که سبد را به‌طور سیستماتیک به سمت عوامل ثابت‌شدهٔ بازده‌ساز متمایل می‌کند: ارزش (Value)، اندازه (Size)، مومنتوم (Momentum)، کیفیت (Quality) و نوسان کم.",
      en: "A systematic approach (rooted in Fama-French research) tilting portfolios toward empirically documented return drivers: Value, Size, Momentum, Quality, and Low Volatility.",
    },
    analogy: {
      fa: "مثل نگاه کردن به تغذیه بر اساس «مواد مغذی» (پروتئین، فیبر، ویتامین) به‌جای اسم برندهای غذا.",
      en: "Choosing investments by their underlying nutritional factors (Value, Quality, Momentum) rather than individual stock stories.",
    },
    inConversation: {
      fa: "«صندوق‌های Smart Beta در واقع ابزارهای ارزان‌قیمت برای اجرای Factor Investing هستند.»",
      en: "“Combining Value and Momentum factors works well because they often perform strongly in different cycles.”",
    },
    related: ["Index Fund", "Alpha", "Efficient Market Hypothesis (EMH)"],
  },
  {
    term: "Liquidity Pool / AMM",
    fa: "استخر نقدینگی و بازارساز خودکار (DeFi)",
    category: "quant-microstructure",
    spotlight: "niche",
    definition: {
      fa: "سازوکار معاملاتی غیرمتمرکز در دنیای مالی نوین که به‌جای دفتر سفارشات سنتی، کاربران دو دارایی را در قرارداد هوشمند قفل می‌کنند و قیمت بر اساس فرمول ریاضی (مثل x · y = k) به‌طور خودکار تنظیم می‌شود.",
      en: "A decentralized finance (DeFi) trading mechanism replacing traditional order books with smart-contract asset pools priced automatically by a formula (such as x · y = k).",
    },
    analogy: {
      fa: "مثل یک دستگاه فروش خودکار دوطرفه که هرچه یک کالا در آن کمیاب‌تر شود، قیمتش را خودکار بالا می‌برد تا همیشه نقدینگی بماند.",
      en: "A mathematical vending machine that raises an asset's price automatically as buyers deplete its reserve.",
    },
    inConversation: {
      fa: "«تأمین‌کنندگان نقدینگی در AMM کارمزد می‌گیرند، اما در نوسانات شدید با ریسک زیان ناپایدار (Impermanent Loss) روبه‌رو می‌شوند.»",
      en: "“AMMs democratized market making while introducing smart-contract risk and impermanent loss.”",
    },
    related: ["Market Maker", "Order Book", "Slippage"],
  },
  {
    term: "Circuit Breaker",
    fa: "کلید قطع اضطراری بازار (توقف معاملات)",
    category: "quant-microstructure",
    spotlight: "niche",
    definition: {
      fa: "سازوکار خودکار بورس‌ها که در صورت سقوط ناگهانی و شدید شاخص یا یک سهم (مثلاً ۷٪، ۱۳٪ و ۲۰٪ در بورس آمریکا)، معاملات را برای ۱۵ دقیقه یا تا پایان روز متوقف می‌کند تا وحشت آرام شود.",
      en: "An automatic exchange halt triggered when an index or stock plunges past preset thresholds (e.g., −7%, −13%, −20%), giving traders a cooling-off pause to prevent panic spirals.",
    },
    analogy: {
      fa: "دقیقاً مثل فیوز برق خانه که هنگام اتصالی جریان را قطع می‌کند تا سیم‌کشی آتش نگیرد.",
      en: "A home electrical fuse that trips during a surge before the whole wiring catches fire.",
    },
    inConversation: {
      fa: "«در مارس ۲۰۲۰ هنگام شوک کرونا، Circuit Breaker بورس آمریکا چهار بار ظرف ده روز فعال شد.»",
      en: "“Market-wide circuit breakers were introduced after the 1987 Black Monday crash.”",
    },
    related: ["High-Frequency Trading (HFT)", "Maximum Drawdown", "Herd Mentality"],
  },
  {
    term: "Payment for Order Flow (PFOF)",
    fa: "پرداخت در ازای جریان سفارشات خرد",
    category: "quant-microstructure",
    spotlight: "niche",
    definition: {
      fa: "مدل درآمدی کارگزاری‌های «بدون کارمزد» که در آن سفارش‌های مشتریان خرد به‌جای ارسال مستقیم به بورس عمومی، به بازارسازهای عمده‌فروش هدایت می‌شود و بازارساز در ازای آن به کارگزار پورسانت می‌پردازد.",
      en: "The compensation brokers receive for routing retail orders to wholesale market makers rather than public exchanges — funding zero-commission apps while sparking conflict-of-interest debates.",
    },
    analogy: {
      fa: "وقتی اپ معاملاتی کارمزد صفر می‌گیرد، جریان سفارشات شما همان محصولی است که به بازارسازها فروخته می‌شود.",
      en: "Why 'free' brokerage trades aren't truly free: wholesalers pay for access to less-toxic retail order flow.",
    },
    inConversation: {
      fa: "«اتحادیهٔ اروپا PFOF را ممنوع کرده است، اما در آمریکا با شرط بهبود قیمت اجرا (Price Improvement) همچنان رایج است.»",
      en: "“Regulators debate whether PFOF saves retail investors pennies or weakens public price discovery.”",
    },
    related: ["Market Maker", "Bid-Ask Spread", "Dark Pool"],
  },
  {
    term: "Monte Carlo Simulation",
    fa: "شبیه‌سازی مونت‌کارلو",
    category: "quant-microstructure",
    spotlight: "niche",
    definition: {
      fa: "تکنیک محاسباتی که هزاران مسیر تصادفی ممکن از آیندهٔ بازار، تورم و نرخ بهره را اجرا می‌کند تا به‌جای یک پیش‌بینی تک‌عددی، توزیع احتمال موفقیت (مثلاً ۹۲٪ احتمال دوام سبد بازنشستگی) را نشان دهد.",
      en: "A computational technique running thousands of randomized market and inflation scenarios to produce a probability distribution of outcomes rather than a fragile single-point forecast.",
    },
    analogy: {
      fa: "مثل شبیه‌سازی ۱۰٬۰۰۰ بارهٔ سفر یک کشتی در آب‌وهواهای مختلف تا ببینید در چند درصد سناریوها سالم به بندر می‌رسد.",
      en: "Running 10,000 parallel futures to see how your portfolio survives bad luck in early retirement.",
    },
    inConversation: {
      fa: "«در برنامه‌ریزی بازنشستگی و قیمت‌گذاری آپشن‌های پیچیده، شبیه‌سازی مونت‌کارلو استاندارد طلایی است.»",
      en: "“Monte Carlo simulations expose sequence-of-returns risk that simple average-return calculators completely miss.”",
    },
    related: ["Value at Risk (VaR)", "Brownian Motion (Finance)", "4% Rule (FIRE)"],
  },
  {
    term: "Brownian Motion (Finance)",
    fa: "حرکت براونی (مدل گام تصادفی قیمت‌ها)",
    category: "quant-microstructure",
    spotlight: "niche",
    definition: {
      fa: "مدل ریاضی برگرفته از فیزیک (حرکت نامنظم ذرات گرده در آب) که در مالی کمی برای مدل‌سازی مسیر پیوسته و تصادفی قیمت دارایی‌ها (Geometric Brownian Motion) و پایهٔ فرمول بلک-شولز به کار می‌رود.",
      en: "A stochastic process borrowed from physics (random particle jitter) used in quant finance (Geometric Brownian Motion) to model continuous random asset-price paths and derive Black-Scholes.",
    },
    analogy: {
      fa: "مثل مسیر قدم‌های یک رهگذر تصادفی با شیب ملایم رو به بالا (Drift) و لرزش‌های غیرقابل‌پیش‌بینی (Volatility).",
      en: "A random walk combining an average upward drift with unpredictable noise shocks.",
    },
    inConversation: {
      fa: "«مدل حرکت براونی هندسی جهش‌های ناگهانی بازار (Fat Tails) را دست‌کم می‌گیرد، پس کوانت‌ها به آن مدل‌های Jump-Diffusion اضافه می‌کنند.»",
      en: "“Geometric Brownian Motion underpins Black-Scholes, though real markets exhibit fatter crash tails.”",
    },
    related: ["Black-Scholes Model", "Monte Carlo Simulation", "Standard Deviation (Volatility)"],
  },

  /* ──────────────── Islamic, Insurance, Real Estate & Alternative Niche Finance (18) ──────────────── */
  {
    term: "Sukuk",
    fa: "صکوک (اوراق بهادار اسلامی مبتنی بر دارایی)",
    category: "islamic-alternative-niche",
    spotlight: "niche",
    definition: {
      fa: "اوراق مالی منطبق با شریعت که برخلاف اوراق قرضهٔ ربوی، بیانگر مالکیت مشاع و واقعی در یک دارایی فیزیکی، منفعت اجاره یا پروژهٔ مشخص است و سود آن از جریان درآمد همان دارایی (مثلاً صکوک اجاره یا مرابحه) پرداخت می‌شود.",
      en: "Shariah-compliant financial certificates representing proportional ownership in an underlying tangible asset, lease, or project — paying returns from real asset cash flows rather than interest.",
    },
    analogy: {
      fa: "در اوراق قرضهٔ سنتی صرفاً روی «پول» بهره می‌گیرید؛ در صکوک اجاره شما در مالکیت یک هواپیما یا ساختمان شریک می‌شوید و سهمتان از «اجارهٔ واقعی» آن را می‌گیرید.",
      en: "Instead of lending cash for interest, Sukuk holders co-own the underlying asset (like an aircraft or toll road) and earn its lease income.",
    },
    inConversation: {
      fa: "«دولت‌ها و شرکت‌های بزرگ از مالزی و امارات تا بریتانیا و ایران برای تأمین مالی زیرساخت‌ها میلیاردها دلار Sukuk منتشر کرده‌اند.»",
      en: "“Global Sukuk issuance now exceeds hundreds of billions of dollars across sovereign and corporate markets.”",
    },
    related: ["Murabaha", "Riba (Prohibition of Interest)", "Bond"],
  },
  {
    term: "Murabaha",
    fa: "عقد مرابحه (فروش با حاشیهٔ سود شفاف)",
    category: "islamic-alternative-niche",
    spotlight: "niche",
    definition: {
      fa: "پُرکاربردترین قرارداد تأمین مالی اسلامی که در آن بانک ابتدا کالای واقعی (مثلاً ماشین‌آلات یا مسکن) را خودش می‌خرد و سپس با اعلام شفاف قیمت خرید + حاشیهٔ سود توافق‌شده، به‌صورت اقساطی به مشتری می‌فروشد.",
      en: "A widely used Islamic cost-plus sale contract where the financier purchases a real asset first and resells it to the buyer on deferred installments at a transparent, agreed markup.",
    },
    analogy: {
      fa: "به‌جای اینکه بانک به شما پول قرض بدهد و بهره بگیرد، خودش کالا را می‌خرد و با قیمت تمام‌شده + سود مشخص و قسطی به شما می‌فروشد.",
      en: "A transparent buy-and-resell trade transaction rather than an interest-bearing cash loan.",
    },
    inConversation: {
      fa: "«در تأمین مالی خرید تجهیزات کارخانه‌ها و خرید مسکن اسلامی، عقد Murabaha جایگزین اصلی وام بانکی سنتی است.»",
      en: "“In a valid Murabaha, the bank must genuinely own and bear asset risk before reselling it to the client.”",
    },
    related: ["Sukuk", "Riba (Prohibition of Interest)", "Musharakah"],
  },
  {
    term: "Musharakah",
    fa: "مشارکت (تأمین مالی مبتنی بر شریک شدن در سود و زیان)",
    category: "islamic-alternative-niche",
    spotlight: "niche",
    definition: {
      fa: "قرارداد مشارکت مالی اسلامی که در آن هر دو طرف (مثلاً بانک و کارآفرین) سرمایه می‌آورند و سود به نسبت توافقی اما زیان دقیقاً متناسب با سهم سرمایهٔ هر طرف تقسیم می‌شود — از جمله در خرید خانه با «مشارکت کاهنده» (Diminishing Musharakah).",
      en: "An Islamic joint-venture equity partnership where all partners contribute capital, share profits by agreed ratio, and absorb losses strictly proportional to capital contributed.",
    },
    analogy: {
      fa: "مثل خرید مشترک یک خانه با بانک (مشارکت کاهنده): هر ماه هم اجارهٔ سهم بانک را می‌دهید و هم بخشی از سهم بانک را می‌خرید تا کل خانه مال شما شود.",
      en: "True risk-sharing equity co-ownership — including Diminishing Musharakah used for Shariah-compliant home financing.",
    },
    inConversation: {
      fa: "«فلسفهٔ مالی اسلامی بر انتقال از بدهیِ یک‌طرفه به سمت مشارکت واقعی در ریسک مثل Musharakah است.»",
      en: "“Diminishing Musharakah lets homeowners gradually buy out the bank's equity share over time.”",
    },
    related: ["Mudarabah", "Murabaha", "Sukuk"],
  },
  {
    term: "Mudarabah",
    fa: "مضاربه (سرمایه از یک طرف، کار از طرف دیگر)",
    category: "islamic-alternative-niche",
    spotlight: "niche",
    definition: {
      fa: "قرارداد شراکت اسلامی میان صاحب سرمایه (رب‌المال) و کارآفرین یا مدیر متخصص (مضارب): سود بر اساس درصد توافقی تقسیم می‌شود و در صورت زیانِ بدون تقصیر، زیان مالی بر عهدهٔ صاحب سرمایه و زیان زمان و زحمت بر عهدهٔ مضارب است.",
      en: "An Islamic trust-financing partnership where one party supplies 100% of the capital and the entrepreneur supplies expertise — profits are split by ratio, while non-negligent financial loss falls on capital.",
    },
    analogy: {
      fa: "شباهت ساختاری شگفت‌انگیزی به مدل مدرن صندوق‌های Venture Capital (شریک محدود LP و شریک مدیر GP) دارد!",
      en: "A centuries-old precursor to modern Limited Partner (capital) and General Partner (manager) venture funds.",
    },
    inConversation: {
      fa: "«حساب‌های سپردهٔ سرمایه‌گذاری در بانکداری اسلامی عمدتاً بر پایهٔ قرارداد Mudarabah طراحی می‌شوند.»",
      en: "“Under Mudarabah, the entrepreneur loses time and effort if the venture fails, unless negligence occurred.”",
    },
    related: ["Musharakah", "Venture Capital (VC)", "Riba (Prohibition of Interest)"],
  },
  {
    term: "Riba (Prohibition of Interest)",
    fa: "ربا (ممنوعیت بهرهٔ تضمینی بدون ریسک و دارایی)",
    category: "islamic-alternative-niche",
    spotlight: "niche",
    definition: {
      fa: "اصل بنیادین مالی اسلامی مبنی بر ممنوعیت دریافت مازادِ تضمینی صرفاً در ازای قرض دادن پول (بدون مشارکت در ریسک تجاری یا مبادلهٔ دارایی واقعی) — همراه با ممنوعیت غَرَر (ابهام افراطی) و میسر (قمار).",
      en: "The foundational principle of Islamic finance prohibiting predetermined interest on pure money lending detached from real assets or shared risk — alongside bans on Gharar (excessive uncertainty).",
    },
    analogy: {
      fa: "در منطق مالی اسلامی، «پول» وسیلهٔ مبادله است نه کالایی که خودبه‌خود بدون کار یا دارایی واقعی تولیدمثل کند.",
      en: "Money is treated strictly as a medium of exchange that earns a return only when paired with real trade or productive risk.",
    },
    inConversation: {
      fa: "«شناخت تفاوت Riba با سود تجاری در Murabaha و Sukuk کلید فهم کل نظام مالی اسلامی است.»",
      en: "“Avoiding Riba and Gharar drives the asset-backed design of Islamic banking products.”",
    },
    related: ["Sukuk", "Murabaha", "Takaful"],
  },
  {
    term: "Takaful",
    fa: "تکافل (بیمهٔ تعاونی و مشارکتی اسلامی)",
    category: "islamic-alternative-niche",
    spotlight: "niche",
    definition: {
      fa: "نظام بیمهٔ منطبق با شریعت بر پایهٔ همیاری متقابل (تعاون): اعضا مبلغی را در یک صندوق مشترک می‌ریزند تا خسارت هر عضو آسیب‌دیده از آن جبران شود و مازاد سالانه پس از کارمزد مدیریت می‌تواند میان اعضا برگردد.",
      en: "Shariah-compliant mutual insurance where participants pool contributions into a shared cooperative fund to cover one another's losses, eliminating conventional insurance uncertainty (Gharar).",
    },
    analogy: {
      fa: "مثل صندوق همیاری محله که همه در آن سهم می‌گذارند تا اگر خانهٔ یکی دچار آتش‌سوزی شد، همه با هم خسارتش را جبران کنند.",
      en: "Cooperative mutual risk-sharing where policyholders collectively own the protection pool.",
    },
    inConversation: {
      fa: "«در مدل Takaful، شرکت بیمه به‌جای مالک کل حق بیمه‌ها، نقش وکیل یا مدیر صندوق (مدل وکالت یا مضاربه) را دارد.»",
      en: "“Takaful separates the shared policyholder risk pool from the operator's management fee.”",
    },
    related: ["Riba (Prohibition of Interest)", "Deductible", "Actuarial Science"],
  },
  {
    term: "REIT (Real Estate Investment Trust)",
    fa: "صندوق املاک و مستغلات (ریت)",
    category: "islamic-alternative-niche",
    spotlight: "niche",
    definition: {
      fa: "شرکت یا صندوق بورسی که مالک و گردانندهٔ املاک درآمدزا (برج اداری، انبار لجستیک، دیتاسنتر، بیمارستان یا مسکونی) است و طبق قانون معمولاً دست‌کم ۹۰٪ سود مشمول مالیاتش را به‌عنوان سود نقدی بین سهام‌داران تقسیم می‌کند.",
      en: "A publicly traded company owning and operating income-producing real estate (warehouses, data centers, apartments) legally required to distribute ~90% of taxable income as dividends.",
    },
    analogy: {
      fa: "مثل صاحب شدن بخشی از ۱۰۰ ساختمان اداری و انبار تجاری با سرمایه‌ای کوچک و نقدشوندگی فوری در بورس — بدون دردسر مستأجر و تعمیر لوله!",
      en: "Becoming a landlord of skyscrapers and data centers with $100 and zero midnight plumbing calls.",
    },
    inConversation: {
      fa: "«برای ارزش‌گذاری REIT به‌جای EPS از شاخص FFO (وجوه حاصل از عملیات) استفاده می‌کنند چون استهلاک دفتری ساختمان‌ها سود را غیرواقعی کوچک نشان می‌دهد.»",
      en: "“REITs offer liquid real-estate exposure and strong dividend yields, though they are sensitive to interest rates.”",
    },
    related: ["Cap Rate", "Dividend Yield", "ETF (Exchange-Traded Fund)"],
  },
  {
    term: "Cap Rate",
    fa: "نرخ سرمایه‌گذاری ملک (کپ ریت)",
    category: "islamic-alternative-niche",
    spotlight: "niche",
    definition: {
      fa: "شاخص کلیدی ارزش‌گذاری املاک درآمدزا: خالص درآمد اجارهٔ سالانه (NOI، پس از کسر هزینه‌های نگهداری و مالیات ملک) تقسیم بر قیمت خرید ملک — معادل بازده سالانهٔ ملک در حالت خرید نقدی بدون وام.",
      en: "Capitalization Rate = Net Operating Income (NOI) ÷ Property Value — measuring a real estate property's unlevered annual cash yield.",
    },
    analogy: {
      fa: "همان Dividend Yield اما برای ساختمان‌ها: ملکی با قیمت ۱۰ میلیارد و اجارهٔ خالص ۶۰۰ میلیون در سال، Cap Rate برابر ۶٪ دارد.",
      en: "The real-estate equivalent of dividend yield: $60k net annual rent on a $1M building equals a 6% cap rate.",
    },
    inConversation: {
      fa: "«در مناطق مرغوب شهر Cap Rate پایین‌تر (ریسک کمتر) و در مناطق حاشیه‌ای Cap Rate بالاتر است.»",
      en: "“When mortgage rates rise above a property's cap rate, debt leverage turns negative.”",
    },
    related: ["REIT (Real Estate Investment Trust)", "Dividend Yield", "Yield to Maturity (YTM)"],
  },
  {
    term: "Sovereign Wealth Fund (SWF)",
    fa: "صندوق ثروت ملی",
    category: "islamic-alternative-niche",
    spotlight: "niche",
    definition: {
      fa: "صندوق سرمایه‌گذاری دولتی عظیم (مثل صندوق ۱.۷ تریلیون دلاری نروژ، ADIA امارات یا GIC سنگاپور) که مازاد درآمدهای نفتی یا تجاری کشور را در بازارهای جهانی سهام، اوراق و زیرساخت برای نسل‌های آینده سرمایه‌گذاری می‌کند.",
      en: "A giant state-owned investment fund (such as Norway's NBIM, Abu Dhabi's ADIA, or Singapore's GIC) investing national commodity or trade surpluses globally for future generations.",
    },
    analogy: {
      fa: "مثل قلکِ سرمایه‌گذاری بلندمدت یک ملت تا وقتی نفت یا منابع زیرزمینی تمام شد، سود دارایی‌های جهانی جای آن را پر کند.",
      en: "A nation's intergenerational endowment converting finite underground oil into permanent global financial wealth.",
    },
    inConversation: {
      fa: "«صندوق ثروت ملی نروژ به‌تنهایی حدود ۱.۵ درصد از کل سهام شرکت‌های بورسی سراسر کرهٔ زمین را در اختیار دارد.»",
      en: "“Sovereign wealth funds have the longest time horizon of any institutional investor on earth.”",
    },
    related: ["Dutch Disease", "Asset Allocation", "Petrodollar"],
  },
  {
    term: "Catastrophe Bond (Cat Bond)",
    fa: "اوراق قرضهٔ فاجعه (کت باند)",
    category: "islamic-alternative-niche",
    spotlight: "niche",
    definition: {
      fa: "اوراق بدهی تخصصی و پربازده که شرکت‌های بیمه منتشر می‌کنند تا ریسک بلایای طبیعی عظیم (زلزله، طوفان) را به بازار سرمایه منتقل کنند: اگر فاجعه رخ ندهد سود بسیار بالایی می‌دهد، اگر رخ دهد اصل پول صرف جبران خسارت می‌شود.",
      en: "High-yielding insurance-linked bonds transferring extreme disaster risk (hurricanes, earthquakes) to capital markets — paying juicy coupons unless a defined catastrophe strikes, which forgives principal.",
    },
    analogy: {
      fa: "دارایی کاملاً غیرهمبسته با بورس: اینکه در کالیفرنیا زلزله بیاید یا نه، هیچ ربطی به نرخ بهره یا گزارش سود اپل ندارد!",
      en: "Pure zero-correlation diversification — hurricanes don't care what the central bank or stock market is doing.",
    },
    inConversation: {
      fa: "«صندوق‌های بازنشستگی بزرگ بخش کوچکی از سبد را به Cat Bond اختصاص می‌دهند چون همبستگی آن با سهام نزدیک صفر است.»",
      en: "“Cat bonds allow insurers to offload tail-risk hurricanes while giving investors uncorrelated yield.”",
    },
    related: ["Correlation", "Actuarial Science", "High-Yield (Junk) Bond"],
  },
  {
    term: "Carbon Credit",
    fa: "اعتبار کربن (بازار مجوز انتشار)",
    category: "islamic-alternative-niche",
    spotlight: "niche",
    definition: {
      fa: "گواهی قابل‌معامله‌ای که نمایندهٔ حق انتشار (یا حذف و جلوگیری از انتشار) دقیقاً یک تن دی‌اکسید کربن است و به شرکت‌های پاک اجازه می‌دهد مجوز مازاد خود را در بازار کربن به صنایع آلاینده‌تر بفروشند.",
      en: "A tradable permit or offset representing one metric ton of CO₂ emitted or removed — creating a financial price signal that rewards cleaner industrial technologies.",
    },
    analogy: {
      fa: "قیمت‌گذاری روی آلودگی هوا تا کارخانه‌ای که تکنولوژی پاک‌تر می‌سازد مستقیماً پاداش مالی بگیرد.",
      en: "Putting a concrete market price tag on carbon emissions so cutting pollution becomes profitable.",
    },
    inConversation: {
      fa: "«بازار اجباری اعتبار کربن اتحادیهٔ اروپا (EU ETS) یکی از بزرگ‌ترین بازارهای کالایی جدید جهان است.»",
      en: "“Compliance carbon markets like EU ETS differ sharply in quality from voluntary carbon offsets.”",
    },
    related: ["Spot Price", "Futures Contract", "Tariff"],
  },
  {
    term: "Repo Rate",
    fa: "نرخ ریپو (عملیات بازار باز و بازخرید کوتاه‌مدت)",
    category: "islamic-alternative-niche",
    spotlight: "niche",
    definition: {
      fa: "نرخ بهرهٔ وام‌های فوق‌کوتاه‌مدت (معمولاً یک‌شبه) میان بانک‌ها و بانک مرکزی با وثیقهٔ اوراق دولتی: فروش اوراق امروز و تعهد «بازخرید» آن فردا با قیمتی اندکی بالاتر — لوله‌کشی حیاتی نقدینگی کل سیستم بانکی.",
      en: "The interest rate on overnight collateralized loans (Repurchase Agreements) where banks sell government bonds and agree to buy them back tomorrow — the core plumbing of global liquidity.",
    },
    analogy: {
      fa: "مثل امانت‌گذاشتن سکهٔ طلا نزد بانک مرکزی برای یک شب تا نقدینگی فردا صبح تأمین شود و پس‌گرفتن آن با کارمزد ناچیز.",
      en: "The overnight pawnshop of institutional banking that keeps trillions in short-term funding flowing smoothly.",
    },
    inConversation: {
      fa: "«وقتی نرخ Repo یک‌شبه ناگهان جهش می‌کند، یعنی لوله‌کشی نقدینگی میان‌بانکی دچار گرفتگی شده و بانک مرکزی باید فوری ورود کند.»",
      en: "“Central banks execute monetary policy daily through repo and reverse-repo operations.”",
    },
    related: ["Central Bank", "Policy Interest Rate", "Liquidity"],
  },
  {
    term: "Special Drawing Rights (SDR)",
    fa: "حق برداشت مخصوص صندوق بین‌المللی پول (SDR)",
    category: "islamic-alternative-niche",
    spotlight: "niche",
    definition: {
      fa: "دارایی ذخیرهٔ بین‌المللی ساخته‌شده توسط صندوق بین‌المللی پول (IMF) که ارز مستقل نیست، بلکه سبدی وزن‌دار از ۵ ارز بزرگ جهان (دلار، یورو، یوان، ین و پوند) برای تقویت ذخایر ارزی کشورها در بحران است.",
      en: "An international reserve asset created by the IMF valued from a weighted basket of five major currencies (USD, EUR, CNY, JPY, GBP) to supplement countries' official reserves.",
    },
    analogy: {
      fa: "مثل یک ارز سبدی جهانیِ پنج‌ضلعی میان دولت‌ها و IMF که وابستگی به یک ارز منفرد را کم می‌کند.",
      en: "A five-currency diplomatic reserve basket managed by the IMF.",
    },
    inConversation: {
      fa: "«در سال ۲۰۲۱ صندوق بین‌المللی پول معادل ۶۵۰ میلیارد دلار SDR جدید میان کشورهای عضو توزیع کرد تا بحران ارزی پساکرونا مهار شود.»",
      en: "“Member nations can exchange IMF SDRs with other central banks for freely usable hard currencies.”",
    },
    related: ["Reserve Currency", "Balance of Payments", "Sovereign Debt"],
  },
  {
    term: "Securitization",
    fa: "اوراق‌بهادارسازی دارایی‌ها",
    category: "islamic-alternative-niche",
    spotlight: "niche",
    definition: {
      fa: "فرآیند تجمیع هزاران دارایی غیرنقدشونده اما دارای جریان نقدی (مثل وام مسکن، وام خودرو یا مطالبات کارت اعتباری) در یک بسته و تبدیل آن‌ها به اوراق قابل‌معامله (مثل MBS و ABS).",
      en: "Pooling thousands of illiquid cash-generating loans (mortgages, auto loans, student debt) into tradable securities (MBS/ABS) sold to capital-market investors.",
    },
    analogy: {
      fa: "مثل تبدیل هزار قسط ریزِ وام مسکنِ یک بانک به یک کیک استاندارد و قابل معامله در بورس تا بانک بتواند دوباره به افراد جدید وام بدهد.",
      en: "Bundling thousands of individual mortgages into a standardized security so banks can recycle cash into new loans.",
    },
    inConversation: {
      fa: "«اوراق‌بهادارسازی ابزار مفیدی برای افزایش نقدینگی است، اما وقتی کیفیت وام‌های داخل بسته سقوط کرد، جرقّهٔ بحران ۲۰۰۸ زده شد.»",
      en: "“Securitization improves credit availability when underwriting stays disciplined, and spreads contagion when it doesn't.”",
    },
    related: ["Tranche", "Credit Default Swap (CDS)", "Liquidity"],
  },
  {
    term: "Tranche",
    fa: "ترانش (لایه‌بندی ریسک و بازده در اوراق ساختاری)",
    category: "islamic-alternative-niche",
    spotlight: "niche",
    definition: {
      fa: "برش‌های افقی با درجات ریسک مختلف در یک بستهٔ اوراق بهادارسازی‌شده: لایهٔ بالا (Senior) اولین دریافت‌کنندهٔ پول با کمترین ریسک و سود است و لایهٔ پایین (Equity/Junior) اولین ضربه‌گیر نکول با بالاترین بازده.",
      en: "Risk-layered slices of a securitized debt pool: Senior tranches get paid first at lower yield, while Mezzanine and Equity tranches absorb first losses in exchange for higher returns.",
    },
    analogy: {
      fa: "مثل آبشار سه‌طبقهٔ لیوان‌ها: آبِ اقساط اول لیوان بالایی (Senior) را پر می‌کند، سپس میانی را، و اگر نکول رخ دهد اول لیوان پایینی خالی می‌ماند.",
      en: "A waterfall of stacked glasses where senior investors fill up first and junior tranches absorb any shortfall.",
    },
    inConversation: {
      fa: "«هر Tranche از یک بستهٔ اوراق می‌تواند رتبهٔ اعتباری کاملاً متفاوتی از AAA تا بدون رتبه دریافت کند.»",
      en: "“Tranching tailors one loan pool to match both conservative pension funds and yield-hungry hedge funds.”",
    },
    related: ["Securitization", "Senior vs Subordinated Debt", "Mezzanine Debt"],
  },
  {
    term: "Factoring",
    fa: "فاکتورینگ (فروش مطالبات و فاکتورهای مدت‌دار)",
    category: "islamic-alternative-niche",
    spotlight: "niche",
    definition: {
      fa: "تأمین مالی سریع سرمایهٔ در گردش که در آن شرکت، فاکتورهای فروش نسیه (Accounts Receivable) خود را با تخفیف اندکی به یک مؤسسهٔ مالی می‌فروشد تا به‌جای ۶۰ روز انتظار، همان روز پول نقد بگیرد.",
      en: "Selling a business's unpaid customer invoices (Accounts Receivable) at a small discount to a financial factor to receive immediate working capital instead of waiting 60–90 days.",
    },
    analogy: {
      fa: "مثل نقد کردن چک معتبرِ دوماهه امروز با چند درصد تخفیف برای خرید فوری مواد اولیه و از دست ندادن سفارش جدید.",
      en: "Converting 60-day customer IOUs into instant cash today for a small fee.",
    },
    inConversation: {
      fa: "«در زنجیرهٔ تأمین صنعتی و صادراتی، Factoring نجات‌دهندهٔ کسب‌وکارهای کوچک در برابر مهلت پرداخت طولانی خریداران بزرگ است.»",
      en: "“Invoice factoring fixes cash-flow timing gaps without adding traditional bank debt.”",
    },
    related: ["Accounts Receivable", "Working Capital", "Liquidity"],
  },
  {
    term: "Mezzanine Debt",
    fa: "بدهی مزانین (تأمین مالی بینابینی بدهی و سهام)",
    category: "islamic-alternative-niche",
    spotlight: "niche",
    definition: {
      fa: "تأمین مالی ترکیبی میان بدهی ممتاز و سهام عادی (معمولاً در تملک‌ها و توسعهٔ شرکت‌های متوسط): نرخ سود بالایی دارد، در صف تسویه پایین‌تر از وام بانکی است و اغلب همراه با حق خرید سهام (Warrant) ارائه می‌شود.",
      en: "Hybrid subordinated financing sitting between senior bank debt and common equity — carrying higher interest rates plus equity kickers (warrants) to bridge buyout or growth funding gaps.",
    },
    analogy: {
      fa: "مثل نیم‌طبقه (Mezzanine) میان همکف (وام بانکی امن) و طبقهٔ بالا (سهام مالکانه).",
      en: "The architectural half-floor between safe senior bank loans and risky common equity.",
    },
    inConversation: {
      fa: "«مؤسسان شرکت‌ها گاهی Mezzanine Debt را ترجیح می‌دهند چون کمتر از جذب سرمایهٔ سهامی باعث Dilution می‌شود.»",
      en: "“Private equity sponsors often layer mezzanine debt beneath senior loans to complete mid-market LBOs.”",
    },
    related: ["Senior vs Subordinated Debt", "Leveraged Buyout (LBO)", "Capital Structure"],
  },
  {
    term: "Actuarial Science",
    fa: "علم اکچوئری (ریاضیات ریسک، بیمه و بازنشستگی)",
    category: "islamic-alternative-niche",
    spotlight: "niche",
    definition: {
      fa: "شاخهٔ تخصصی ترکیب آمار، احتمال و مالی برای قیمت‌گذاری دقیق حق بیمه‌ها، محاسبهٔ جدول امید به زندگی و اطمینان از اینکه صندوق‌های بازنشستگی تا ۵۰ سال آینده توان پرداخت مستمری را دارند.",
      en: "The quantitative discipline combining probability, statistics, and financial math to price insurance policies, model longevity tables, and keep pension funds solvent decades ahead.",
    },
    analogy: {
      fa: "معماران ریاضی پشت صحنهٔ صنعت بیمه و صندوق‌های بازنشستگی که ریسک‌های نامعلوم آینده را به قیمت‌های دقیق امروز تبدیل می‌کنند.",
      en: "The statistical engineers behind every insurance premium and pension funding calculation.",
    },
    inConversation: {
      fa: "«بدون محاسبات دقیق اکچوئری و اصلاح سن بازنشستگی، بسیاری از صندوق‌های بازنشستگی با پیری جمعیت دچار کسری مزمن می‌شوند.»",
      en: "“Actuaries model mortality, inflation, and interest rates simultaneously to price life annuities.”",
    },
    related: ["Catastrophe Bond (Cat Bond)", "Takaful", "Deductible"],
  },
];
