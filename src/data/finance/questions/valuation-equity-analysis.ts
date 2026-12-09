import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Finance Questions Track 3/8: Valuation, P/E, DCF & Equity Analysis (15 Qs: 5/5/5).
 * Consumed by: src/data/finance/questions/index.ts & /domains/finance/questions/valuation-equity-analysis.
 */
export const valuationEquityAnalysisTrack: InterviewField = {
  slug: "valuation-equity-analysis",
  title: {
    fa: "ارزش‌گذاری، P/E، DCF و تحلیل سهام",
    en: "Valuation, P/E, DCF & Equity Analysis",
  },
  description: {
    fa: "۱۵ پرسش عملی دربارهٔ ارزش بازار و بنگاه، ضرایب ارزش‌گذاری، خندق اقتصادی، مدل DCF، سود نقدی و حاشیهٔ امن.",
    en: "15 practical questions on Market Cap vs EV, valuation multiples, economic moats, DCF modeling, capital allocation, and Margin of Safety.",
  },
  icon: "trending-up",
  accent: "amber",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "fin-val-01",
      difficulty: "junior",
      tags: ["Market Cap", "Stock Split"],
      question: {
        fa: "چرا سهم ۲۰ دلاری لزوماً «ارزان‌تر» از سهم ۵۰۰ دلاری نیست و تجزیهٔ سهام (Stock Split) چه تغییری در ارزش شرکت می‌دهد؟",
        en: "Why isn't a $20 stock automatically cheaper than a $500 stock, and what does a Stock Split actually change?",
      },
      quickAnswer: {
        fa: "قیمت یک برگه سهم بدون دانستن تعداد کل سهام هیچ معنایی ندارد — اندازهٔ واقعی شرکت از «ارزش بازار» (Market Cap = قیمت × تعداد سهم) به دست می‌آید و تجزیهٔ سهام صرفاً همان کیک را به برش‌های کوچک‌تر تقسیم می‌کند بدون آنکه ارزش شرکت یک سنت عوض شود.",
        en: "Share price alone is meaningless without share count — true size is Market Cap (Price × Shares), and a stock split merely cuts the exact same pie into more slices without changing company value.",
      },
      steps: [
        {
          title: { fa: "مثال عددی سریع", en: "Quick math check" },
          detail: {
            fa: "شرکت الف با ۱۰ میلیون سهم ۵۰۰ دلاری ۵ میلیارد دلار می‌ارزد؛ شرکت ب با ۱ میلیارد سهم ۲۰ دلاری ۲۰ میلیارد دلار (۴ برابر بزرگ‌تر!) است.",
            en: "10M shares at $500 = $5B market cap; 1B shares at $20 = $20B (4× larger).",
          },
        },
      ],
      vocab: ["Market Capitalization", "Stock Split", "EPS (Earnings Per Share)"],
    },
    {
      id: "fin-val-02",
      difficulty: "junior",
      tags: ["P/E Ratio", "PEG Ratio"],
      question: {
        fa: "آیا سهمی با نسبت P/E برابر ۸ همیشه بهتر از سهمی با P/E برابر ۲۵ است؟",
        en: "Is a stock with a P/E ratio of 8 always a better bargain than one with a P/E of 25?",
      },
      quickAnswer: {
        fa: "خیر — P/E پایین ممکن است نشانهٔ شرکت در حال افول یا بدهی سنگین (Value Trap) باشد، در حالی که شرکتی با P/E بیست‌وپنج و رشد سود سالانهٔ ۳۰٪ (PEG زیر ۱) و خندق قوی ممکن است در ۵ سال آینده بسیار ارزان‌تر از آب دربیاید.",
        en: "No — an 8× P/E can signal shrinking profits or heavy debt (a value trap), whereas a 25× P/E business compounding earnings at 30%/year (PEG < 1) with a strong moat may prove far cheaper.",
      },
      steps: [
        {
          title: { fa: "رشد را با PEG بسنجید", en: "Adjust for growth with PEG" },
          detail: {
            fa: "تقسیم P/E بر نرخ رشد سالانهٔ سود نشان می‌دهد بابت هر واحد رشد چقدر قیمت می‌پردازید.",
            en: "Dividing P/E by expected earnings growth rate puts slow and fast growers on common footing.",
          },
        },
        {
          title: { fa: "کیفیت سود و بدهی را چک کنید", en: "Verify debt and cash flow" },
          detail: {
            fa: "برای مقایسهٔ شرکت‌های بدهکار کنار P/E حتماً ضریب EV/EBITDA را بررسی کنید.",
            en: "Check EV/EBITDA and Free Cash Flow alongside P/E.",
          },
        },
      ],
      visual: "valuation-multiples",
      vocab: ["P/E Ratio", "PEG Ratio", "EV/EBITDA"],
    },
    {
      id: "fin-val-03",
      difficulty: "junior",
      tags: ["Dividend", "Yield Trap"],
      question: {
        fa: "تلهٔ سود نقدی (Dividend Yield Trap) چیست و چطور در آن نیفتیم؟",
        en: "What is a Dividend Yield Trap, and how do you spot it before buying?",
      },
      quickAnswer: {
        fa: "چون Dividend Yield برابر «سود نقدی ÷ قیمت سهم» است، وقتی قیمت سهمی به‌دلیل بحران کسب‌وکار سقوط می‌کند، بازده سود نقدی‌اش ناگهان خیلی جذاب (مثلاً ۱۲٪) دیده می‌شود — درست پیش از آنکه شرکت سود نقدی را قطع کند!",
        en: "Because Dividend Yield equals Dividend ÷ Price, a crashing stock makes its historical yield look tempting (e.g., 12%) right before management is forced to slash the dividend.",
      },
      steps: [
        {
          title: { fa: "نسبت تقسیم سود (Payout Ratio) را روی FCF چک کنید", en: "Check FCF Payout Ratio" },
          detail: {
            fa: "اگر شرکت بیش از ۸۵ تا ۱۰۰ درصد جریان نقد آزادش را سود نقدی می‌دهد (یا با وام سود نقدی می‌دهد)، آن سود پایدار نیست.",
            en: "If dividends exceed Free Cash Flow (payout ratio > 100%), the payout is unsustainable.",
          },
        },
      ],
      vocab: ["Dividend Yield", "Payout Ratio", "Free Cash Flow (FCF)"],
    },
    {
      id: "fin-val-04",
      difficulty: "junior",
      tags: ["Economic Moat", "Quality"],
      question: {
        fa: "خندق اقتصادی (Economic Moat) چیست و کدام نشانه‌ها در صورت‌های مالی وجود آن را اثبات می‌کنند؟",
        en: "What is an Economic Moat, and what financial numbers prove a company actually has one?",
      },
      quickAnswer: {
        fa: "خندق اقتصادی مزیت ساختاری بادوامی است (اثر شبکه‌ای، هزینهٔ جابه‌جایی بالا، برند یا مقیاس هزینه) که جلوی رقیبان را می‌گیرد؛ در اعداد، ردپای آن حاشیهٔ سود ناخالص بالا و ROIC پیوسته بالاتر از WACC طی یک دهه است.",
        en: "A durable competitive advantage (network effects, switching costs, scale, brand) that protects profits from rivals — evidenced quantitatively by persistently high Gross Margins and ROIC well above WACC over 10+ years.",
      },
      steps: [
        {
          title: { fa: "داستان بدون عدد کافی نیست", en: "Verify the story with ROIC" },
          detail: {
            fa: "بسیاری از شرکت‌ها ادعای برند خوب دارند، اما فقط شرکت‌هایی که ROIC بالای ۱۵٪ را سال‌ها حفظ می‌کنند واقعاً خندق دارند.",
            en: "A true moat shows up as durable double-digit ROIC that competition fails to erode.",
          },
        },
      ],
      vocab: ["Economic Moat", "ROIC (Return on Invested Capital)", "Gross Margin"],
    },
    {
      id: "fin-val-05",
      difficulty: "junior",
      tags: ["Margin of Safety", "Intrinsic Value"],
      question: {
        fa: "چرا حتی پس از محاسبهٔ دقیق «ارزش ذاتی» یک سهم، سرمایه‌گذاران ارزشی بر «حاشیهٔ امن» (Margin of Safety) اصرار دارند؟",
        en: "Why do value investors insist on a Margin of Safety even after carefully estimating Intrinsic Value?",
      },
      quickAnswer: {
        fa: "چون ارزش ذاتی هرگز یک عدد دقیق ریاضی نیست بلکه یک «بازهٔ تخمینی» وابسته به آیندهٔ نامعلوم است؛ خرید با ۲۰ تا ۳۰ درصد تخفیف زیر ارزش برآوردی، ضربه‌گیر خطای مدل و اتفاقات غیرمنتظرهٔ اقتصادی است.",
        en: "Because intrinsic value is always an uncertain range built on future assumptions — buying 20–30% below that estimate absorbs forecast errors and bad luck without permanent capital loss.",
      },
      steps: [
        {
          title: { fa: "عدم تقارن ریسک و بازده", en: "Asymmetric downside protection" },
          detail: {
            fa: "حاشیهٔ امن باعث می‌شود اگر پیش‌بینی شما درست بود سود عالی بگیرید و اگر کمی اشتباه بود پولتان حفظ شود.",
            en: "If your thesis is right you earn strong upside; if growth disappoints slightly, you still avoid major loss.",
          },
        },
      ],
      vocab: ["Intrinsic Value", "Margin of Safety", "Discounted Cash Flow (DCF)"],
    },

    /* ── Mid (5) ── */
    {
      id: "fin-val-06",
      difficulty: "mid",
      tags: ["Enterprise Value", "EV/EBITDA"],
      question: {
        fa: "چرا در محاسبهٔ ارزش بنگاه (Enterprise Value) پول نقد شرکت را «کم» و بدهی را «اضافه» می‌کنیم؟",
        en: "Why do we ADD debt and SUBTRACT cash when calculating Enterprise Value (EV)?",
      },
      quickAnswer: {
        fa: "فرض کنید می‌خواهید کل شرکت را بخرید: باید هم سهامش را بخرید (Market Cap) و هم بدهی‌هایش را به بانک‌ها بپردازید (+Debt)، اما به محض مالک شدن، پول نقد داخل گاوصندوق شرکت مال خودتان می‌شود و عملاً قیمت خرید شما را کاهش می‌دهد (−Cash).",
        en: "Think of buying the whole business: you pay for all shares (Market Cap) and inherit its debt (+Debt), while immediately keeping the cash sitting in its bank account (−Cash), lowering your true net takeover cost.",
      },
      steps: [
        {
          title: { fa: "فرمول EV", en: "The EV formula" },
          detail: {
            fa: "EV = Market Cap + Total Debt − Cash & Marketable Securities.",
            en: "EV = Market Cap + Total Debt − Cash & Equivalents.",
          },
        },
        {
          title: { fa: "چرا EV را با EBITDA جفت می‌کنیم نه با سود خالص؟", en: "Matching numerator and denominator" },
          detail: {
            fa: "EV متعلق به هر دو گروه (سهام‌دار و طلبکار) است، پس مخرج آن هم باید سودِ پیش از بهره (EBITDA یا EBIT) باشد نه سود خالص.",
            en: "EV belongs to both debt and equity holders, so it must pair with pre-interest metrics like EBITDA or EBIT.",
          },
        },
      ],
      visual: "valuation-multiples",
      vocab: ["Enterprise Value (EV)", "Market Capitalization", "EV/EBITDA"],
    },
    {
      id: "fin-val-07",
      difficulty: "mid",
      tags: ["Share Buyback", "Capital Allocation"],
      question: {
        fa: "چرا بازخرید سهام (Share Buyback) گاهی برای سهام‌داران شاهکار خلق ثروت است و گاهی پول‌سوزی محض؟",
        en: "When does a Share Buyback create massive shareholder value versus destroy it?",
      },
      quickAnswer: {
        fa: "همه‌چیز به «قیمت خرید نسبت به ارزش ذاتی» بستگی دارد: خریدن یک اسکناس ۱۰ دلاری به قیمت ۶ دلار (زیر ارزش ذاتی) سهم هر سهام‌دار را ارزشمندتر می‌کند، اما بازخرید در اوج حباب (با قیمتی دو برابر ارزش واقعی) نقدینگی شرکت را نابود می‌کند.",
        en: "Everything hinges on price versus intrinsic value: retiring shares at 60 cents on the dollar compounds per-share wealth, while buying back overpriced shares at bubble peaks burns cash.",
      },
      steps: [
        {
          title: { fa: "مقایسه با سود نقدی از نظر مالیات", en: "Tax flexibility vs dividends" },
          detail: {
            fa: "برخلاف سود نقدی که در بسیاری کشورها فوری مشمول مالیات است، بازخرید سهام به سهام‌داران اجازه می‌دهد تا زمان فروش واقعی مالیات ندهند.",
            en: "Unlike taxable cash dividends, well-timed buybacks compound value tax-deferred for long-term holders.",
          },
        },
      ],
      vocab: ["Share Buyback", "Intrinsic Value", "EPS (Earnings Per Share)"],
    },
    {
      id: "fin-val-08",
      difficulty: "mid",
      tags: ["Cyclicals", "P/E Trap"],
      question: {
        fa: "چرا در صنایع چرخه‌ای (فولاد، پتروشیمی، کشتیرانی و نیمه‌هادی)، خرید سهم وقتی P/E در «پایین‌ترین» حد تاریخی است اغلب بدترین زمان ممکن است؟",
        en: "Why is buying a cyclical stock (steel, shipping, commodities) at its lowest P/E ratio often the worst possible timing?",
      },
      quickAnswer: {
        fa: "چون در اوج رونق کالا، سود شرکت (مخرج P/E) به‌طور موقت بسیار بزرگ شده و بازار هوشمندانه می‌داند این سود پایدار نیست پس قیمت را بالا نمی‌برد؛ در نتیجه P/E به عدد فریبندهٔ ۳ یا ۴ می‌رسد — درست قبل از ریزش چرخه!",
        en: "At peak cycle boom, earnings (the P/E denominator) are temporarily inflated and the market refuses to pay a high multiple for peak profits — making P/E look deceptively tiny right before earnings collapse.",
      },
      steps: [
        {
          title: { fa: "قانون پیتر لینچ برای چرخه‌ای‌ها", en: "Peter Lynch's cyclical rule" },
          detail: {
            fa: "در شرکت‌های چرخه‌ای به‌جای P/E یک‌ساله، از میانگین سود کل چرخه (Normalized Earnings) یا نسبت P/B و EV به ظرفیت تولید استفاده کنید.",
            en: "Value cyclicals using mid-cycle normalized earnings or Price-to-Book rather than trailing single-year P/E.",
          },
        },
      ],
      vocab: ["P/E Ratio", "P/B Ratio", "Spot Price"],
    },
    {
      id: "fin-val-09",
      difficulty: "mid",
      tags: ["DCF", "Interest Rates"],
      question: {
        fa: "چرا وقتی نرخ بهرهٔ بانک مرکزی بالا می‌رود، سهام شرکت‌های فناوری رشدی (که سود اصلی‌شان ۵ تا ۱۰ سال دیگر است) بسیار شدیدتر از شرکت‌های بالغ می‌ریزند؟",
        en: "Why do high-growth tech stocks drop much harder than mature value stocks when interest rates rise?",
      },
      quickAnswer: {
        fa: "چون سهام رشدی مثل اوراق قرضه با «دیرش بلند» (Long Duration) عمل می‌کنند: در فرمول DCF، جریان‌های نقدی سال هشتم و دهم با توان ۸ و ۱۰ روی نرخ تنزیل (WACC) تقسیم می‌شوند، پس حتی ۱٪ افزایش نرخ بهره ارزش فعلی آن‌ها را به‌شدت افت می‌دهد.",
        en: "Growth stocks behave like long-duration bonds: in a DCF model, cash flows arriving 8–10 years out are discounted exponentially by (1 + WACC)^n, so even a 1% rate jump sharply slashes their present value.",
      },
      steps: [
        {
          title: { fa: "ریاضیات توان در مخرج DCF", en: "Exponential discounting math" },
          detail: {
            fa: "ارزش فعلی ۱۰۰ دلارِ سال دهم در نرخ ۶٪ برابر ۵۶ دلار است، اما در نرخ ۱۰٪ به ۳۹ دلار سقوط می‌کند — ۳۰٪ افت ارزش بدون تغییر در کسب‌وکار!",
            en: "$100 arriving in year 10 is worth $56 at 6% WACC, but drops 30% to $39 at 10% WACC.",
          },
        },
      ],
      visual: "valuation-multiples",
      vocab: ["Discounted Cash Flow (DCF)", "WACC (Weighted Average Cost of Capital)", "Duration"],
    },
    {
      id: "fin-val-10",
      difficulty: "mid",
      tags: ["Banks", "P/B Ratio"],
      question: {
        fa: "چرا تحلیلگران برای ارزش‌گذاری بانک‌ها و شرکت‌های بیمه از EV/EBITDA و DCF معمولی استفاده نمی‌کنند و به جای آن سراغ P/B و ROE می‌روند؟",
        en: "Why don't analysts use EV/EBITDA or standard FCF DCF to value banks, relying on P/B and ROE instead?",
      },
      quickAnswer: {
        fa: "چون برای یک بانک، «بدهی» (سپرده‌های مردم و وام‌ها) صرفاً ابزار تأمین مالی نیست بلکه «مادهٔ اولیهٔ کسب‌وکار» است! بنابراین تفکیک بدهی از عملیات در EV و تعریف CapEx در بانک بی‌معناست و ارزش بانک از سرمایهٔ ترازنامه (Book Value) و بازده آن (ROE) سنجیده می‌شود.",
        en: "For a bank, debt and deposits are the raw materials of operations rather than mere financing — making Enterprise Value and CapEx meaningless; instead, P/B paired with ROE directly captures value creation.",
      },
      steps: [
        {
          title: { fa: "رابطهٔ طلایی P/B با ROE", en: "The P/B vs ROE relationship" },
          detail: {
            fa: "بانکی که پیوسته ROE بالاتر از هزینهٔ سرمایه (مثلاً ۱۵٪ در برابر ۱۰٪) می‌سازد، شایستهٔ معامله بالای P/B برابر ۱ است.",
            en: "A bank earning ROE consistently above its cost of equity justifies trading above 1.0× Book Value.",
          },
        },
      ],
      vocab: ["P/B Ratio", "ROE (Return on Equity)", "Enterprise Value (EV)"],
    },

    /* ── Senior (5) ── */
    {
      id: "fin-val-11",
      difficulty: "senior",
      tags: ["ROIC", "WACC", "Value Creation"],
      question: {
        fa: "چطور ممکن است شرکتی هر سال فروشش را ۳۰٪ رشد دهد اما هم‌زمان در حال «نابود کردن» ثروت سهام‌داران باشد؟",
        en: "How can a company grow revenue 30% every year while actively destroying shareholder value?",
      },
      quickAnswer: {
        fa: "هرگاه نرخ بازده سرمایهٔ به‌کارگرفته‌شده (ROIC) کمتر از هزینهٔ تأمین سرمایه (WACC) باشد (مثلاً ROIC=6% و WACC=10%)، هر دلار جدیدی که شرکت برای رشد سرمایه‌گذاری می‌کند ۴٪ ارزش منفی می‌سازد — رشد فقط زمانی ارزش خلق می‌کند که ROIC > WACC باشد.",
        en: "Whenever Return on Invested Capital (ROIC) sits below WACC (e.g., 6% ROIC vs 10% WACC), every new dollar invested to chase revenue growth earns less than its funding cost — mathematically destroying value.",
      },
      steps: [
        {
          title: { fa: "اسپرد ارزش‌ساز (ROIC − WACC)", en: "The Economic Spread (ROIC − WACC)" },
          detail: {
            fa: "اسپرد مثبت همراه با نرخ سرمایه‌گذاری مجدد بالا، فرمول دقیق شرکت‌های «مرکب‌ساز بزرگ» (Compounders) است.",
            en: "Positive ROIC−WACC spread combined with high reinvestment runway defines great long-term compounders.",
          },
        },
      ],
      vocab: ["ROIC (Return on Invested Capital)", "WACC (Weighted Average Cost of Capital)", "Economic Moat"],
    },
    {
      id: "fin-val-12",
      difficulty: "senior",
      tags: ["DCF", "Terminal Value"],
      question: {
        fa: "چرا در بیشتر مدل‌های ۵ سالهٔ DCF، بین ۶۰٪ تا ۸۰٪ کل ارزش محاسبه‌شده در «ارزش پایانی» (Terminal Value) جمع می‌شود و چه خطایی آنجا رخ می‌دهد؟",
        en: "Why does Terminal Value often represent 60–80% of a 5-year DCF, and what critical mistake breaks it?",
      },
      quickAnswer: {
        fa: "چون شرکتی که قرار است دهه‌ها زنده بماند بخش اصلی نقدینگی‌اش پس از سال پنجم تولید می‌شود؛ خطای مرگبار، انتخاب نرخ رشد پایانی ابدی (g) بالاتر از رشد بلندمدت اقتصاد (GDP اسمی) است که از نظر ریاضی فرض می‌کند شرکت روزی از کل اقتصاد جهان بزرگ‌تر می‌شود!",
        en: "Because mature businesses generate most lifetime cash beyond year five — and the fatal error is setting perpetual terminal growth (g) above long-run nominal GDP, mathematically implying the firm eventually swallows the global economy.",
      },
      steps: [
        {
          title: { fa: "بررسی متقاطع دو روش Terminal Value", en: "Cross-check Gordon Growth vs Exit Multiple" },
          detail: {
            fa: "تحلیلگران ارشد روش رشد دائمی گوردون (FCF ÷ (WACC − g)) را با روش ضریب خروج (Exit EV/EBITDA) مقایسه می‌کنند تا از عددی معقول مطمئن شوند.",
            en: "Cross-check perpetuity growth against a realistic exit EV/EBITDA multiple to catch inflated assumptions.",
          },
        },
      ],
      vocab: ["Discounted Cash Flow (DCF)", "WACC (Weighted Average Cost of Capital)", "GDP (Gross Domestic Product)"],
    },
    {
      id: "fin-val-13",
      difficulty: "senior",
      tags: ["Reverse DCF", "Expectations"],
      question: {
        fa: "تکنیک «DCF معکوس» (Reverse DCF) چیست و چرا تحلیلگران حرفه‌ای آن را از پیش‌بینی عادی سودمندتر می‌دانند؟",
        en: "What is a Reverse DCF, and why do institutional analysts often prefer it over building a standard forecast?",
      },
      quickAnswer: {
        fa: "به‌جای اینکه حدس بزنید شرکت ۱۰ سال آینده چقدر می‌ارزد، قیمت فعلی بازار را به‌عنوان «خروجی» مدل می‌گذارید و معکوس حل می‌کنید تا ببینید «بازار امروز چه نرخ رشدی را در قیمت سهم پیش‌خور کرده است» — سپس فقط قضاوت می‌کنید آیا آن انتظار منطقی است یا نه.",
        en: "Instead of guessing intrinsic value from scratch, you plug today's stock price into the DCF and solve backward for the exact growth rate the market is already pricing in — turning valuation into a clean reality check.",
      },
      steps: [
        {
          title: { fa: "سؤال درست: آیا انتظارات بازار زیادی خوش‌بینانه است؟", en: "Judge expectations, not crystal balls" },
          detail: {
            fa: "اگر Reverse DCF نشان دهد برای توجیه قیمت امروز شرکت باید ۱۰ سال پیاپی سالی ۳۵٪ جریان نقد آزاد رشد دهد، ریسک عدم تحقق بسیار روشن می‌شود.",
            en: "If today's price implies 35% annual FCF compounding for ten straight years, the embedded bar is dangerously high.",
          },
        },
      ],
      vocab: ["Discounted Cash Flow (DCF)", "Intrinsic Value", "Margin of Safety"],
    },
    {
      id: "fin-val-14",
      difficulty: "senior",
      tags: ["Short Selling", "Short Squeeze"],
      question: {
        fa: "چرا فروش استقراضی (Short Selling) حتی زمانی که یک شرکت واقعاً گران یا دچار ضعف بنیادی است، از نظر ریاضی و اجرایی به‌مراتب سخت‌تر از خرید عادی (Long) است؟",
        en: "Why is Short Selling structurally and mathematically much harder than Long investing, even when you spot an overpriced company?",
      },
      quickAnswer: {
        fa: "در خرید عادی حداکثر زیان ۱۰۰٪ و سود نامحدود است؛ اما در Short Selling حداکثر سود ۱۰۰٪ و زیان از نظر تئوری نامحدود است! علاوه‌براین، هرچه سهم خلاف جهت شما رشد کند وزن پوزیشن بزرگ‌تر شده و هزینهٔ قرض سهم (Borrow Fee) و خطر Margin Call و Short Squeeze شما را وسط راه مجبور به بستن با ضرر می‌کند.",
        en: "Shorting flips payoff asymmetry against you (max +100% gain vs unlimited loss), losing shorts grow larger in your portfolio as they rally, borrow fees drain cash daily, and forced short squeezes can trigger margin calls before fundamentals matter.",
      },
      steps: [
        {
          title: { fa: "محدودیت آربیتراژ (Limits to Arbitrage)", en: "The market can stay irrational longer than you stay solvent" },
          detail: {
            fa: "به همین دلیل بسیاری از مدیران ریسک برای بیان دیدگاه نزولی به‌جای شورت مستقیم، از Put Option با زیان محدود استفاده می‌کنند.",
            en: "Many funds express bearish views via Put Options to cap worst-case losses cleanly.",
          },
        },
      ],
      vocab: ["Short Selling", "Margin Call", "Put Option"],
    },
    {
      id: "fin-val-15",
      difficulty: "senior",
      tags: ["IPO", "Lock-up", "Primary vs Secondary"],
      question: {
        fa: "در بررسی دفترچهٔ عرضهٔ اولیه (IPO Prospectus / S-1)، چه تفاوتی میان عرضهٔ سهام اولیه (Primary) و فروش سهام‌داران قبلی (Secondary) وجود دارد؟",
        en: "In an IPO prospectus, why does the split between Primary shares and Secondary shares matter so much?",
      },
      quickAnswer: {
        fa: "پول حاصل از فروش سهام Primary مستقیم وارد حساب شرکت می‌شود تا صرف رشد یا تسویهٔ بدهی گردد (که باعث Dilution هم می‌شود)؛ اما پول سهام Secondary مستقیم به جیب بنیان‌گذاران یا VCهای قدیمی می‌رود و هیچ نقدی به ترازنامهٔ شرکت اضافه نمی‌کند.",
        en: "Proceeds from Primary shares go straight onto the company's balance sheet to fund growth, while proceeds from Secondary shares go directly into the pockets of exiting insiders and early VCs.",
      },
      steps: [
        {
          title: { fa: "توجه به تاریخ پایان قفل سهام (Lock-up Expiry)", en: "Watch the 180-day Lock-up Expiration" },
          detail: {
            fa: "پس از معمولاً ۱۸۰ روز، محدودیت فروش سهام‌داران اولیه برداشته می‌شود و افزایش ناگهانی عرضهٔ سهام می‌تواند فشار قیمتی ایجاد کند.",
            en: "When the 180-day insider lock-up lifts, a sudden wave of share supply often tests the stock's valuation.",
          },
        },
      ],
      vocab: ["IPO (Initial Public Offering)", "Dilution", "Venture Capital (VC)"],
    },
  ],
};
