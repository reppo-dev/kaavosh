import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Finance Questions Track 6/8: Derivatives, Options & Hedging (15 Qs: 5/5/5).
 * Consumed by: src/data/finance/questions/index.ts & /domains/finance/questions/derivatives-options-hedging.
 */
export const derivativesOptionsHedgingTrack: InterviewField = {
  slug: "derivatives-options-hedging",
  title: {
    fa: "قراردادهای آتی، آپشن و پوشش ریسک",
    en: "Derivatives, Options & Risk Hedging",
  },
  description: {
    fa: "۱۵ پرسش شفاف دربارهٔ Call و Put، یونانی‌های آپشن (Delta/Gamma/Theta/Vega)، IV Crush، آتی، فوروارد و سوآپ.",
    en: "15 crystal-clear questions on Calls & Puts, Option Greeks, IV crush, Covered Calls, Futures vs Forwards, Contango, and Swaps.",
  },
  icon: "scale",
  accent: "rose",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "fin-der-01",
      difficulty: "junior",
      tags: ["Call Option", "Put Option"],
      question: {
        fa: "تفاوت سادهٔ اختیار خرید (Call Option) و اختیار فروش (Put Option) چیست و حداکثر زیان خریدار هر کدام چقدر است؟",
        en: "What is the plain-English difference between a Call Option and a Put Option, and what is the buyer's maximum loss?",
      },
      quickAnswer: {
        fa: "خریدار Call «حق خرید» دارایی با قیمت اعمال (Strike) را دارد و از رشد قیمت سود می‌برد؛ خریدار Put «حق فروش» با قیمت Strike را دارد و از افت قیمت سود می‌برد (یا سبدش را بیمه می‌کند) — حداکثر زیان خریدار در هر دو دقیقاً محدود به همان پرمیوم اولیه است.",
        en: "A Call grants the right to BUY at the strike price (betting on upside); a Put grants the right to SELL at the strike (betting on downside or insuring a portfolio) — for both, the buyer's worst-case loss is strictly capped at the upfront Option Premium.",
      },
      steps: [
        {
          title: { fa: "عدم تقارن خریدار در برابر فروشنده", en: "Buyer has rights; seller has obligations" },
          detail: {
            fa: "خریدار فقط حق دارد و اگر معامله به ضررش بود اعمال نمی‌کند؛ اما فروشنده (Writer) پرمیوم را می‌گیرد و متعهد به اجرای قرارداد است.",
            en: "Buyers hold an optional right; sellers collect premium upfront in exchange for a binding obligation.",
          },
        },
      ],
      visual: "option-payoff",
      vocab: ["Call Option", "Put Option", "Option Premium"],
    },
    {
      id: "fin-der-02",
      difficulty: "junior",
      tags: ["Futures", "Options"],
      question: {
        fa: "فرق بنیادین قرارداد آتی (Futures) با اختیار معامله (Option) در چیست؟",
        en: "What is the fundamental difference between a Futures Contract and an Option?",
      },
      quickAnswer: {
        fa: "در قرارداد آتی هر دو طرف «ملزم» به اجرای معامله در قیمت توافق‌شده‌اند و هر روز سودوزیانشان به حساب وجه تضمین واریز یا کسر می‌شود (ریسک کال مارجین دوطرفه)؛ در آپشن، خریدار فقط «حق» دارد نه اجبار و در صورت اشتباه فقط پرمیوم را از دست می‌دهد.",
        en: "A Futures contract legally obligates BOTH buyer and seller with daily mark-to-market cash settlement (and margin-call risk), whereas an Option gives the buyer a one-way right with no obligation to exercise.",
      },
      steps: [
        {
          title: { fa: "پروفایل خطی در برابر غیرخطی", en: "Linear vs hockey-stick payoff" },
          detail: {
            fa: "نمودار سودوزیان فیوچرز یک خط راست متقارن است؛ نمودار آپشن شکل چوب‌هاکی (خمیده) با کف زیان مشخص دارد.",
            en: "Futures have symmetric straight-line payoffs; options have asymmetric hockey-stick payoffs.",
          },
        },
      ],
      visual: "option-payoff",
      vocab: ["Futures Contract", "Derivative", "Margin Call"],
    },
    {
      id: "fin-der-03",
      difficulty: "junior",
      tags: ["Hedging", "Speculation"],
      question: {
        fa: "چطور یک خط هواپیمایی یا یک کشاورز از ابزارهای مشتقه برای «کاهش ریسک» (Hedging) استفاده می‌کند نه قمار؟",
        en: "How does an airline or a wheat farmer use derivatives to REDUCE risk (Hedging) rather than speculate?",
      },
      quickAnswer: {
        fa: "خط هوایی اگر قیمت نفت دو برابر شود ورشکست می‌شود، پس با خرید قرارداد آتی یا Call نفت قیمت سوخت سال آینده را امروز قفل می‌کند؛ اگر نفت گران شد سود مشتقه هزینهٔ سوخت را جبران می‌کند و اگر ارزان شد سود بلیت‌هایش بیشتر می‌شود — هر دو حالت حاشیهٔ سودش پایدار می‌ماند.",
        en: "An airline buys oil futures or calls to lock in next year's fuel bill: if oil spikes, derivative gains offset pricier jet fuel; if oil falls, cheaper fuel offsets the hedge — stabilizing business cash flows.",
      },
      steps: [
        {
          title: { fa: "هجینگ یعنی حذف ریسکی که تخصصت نیست", en: "Remove risks outside your core edge" },
          detail: {
            fa: "تخصص خط هوایی پرواز است نه پیش‌بینی قیمت نفت؛ پوشش ریسک اجازه می‌دهد روی کسب‌وکار اصلی تمرکز کند.",
            en: "Airlines excel at running flights, not forecasting crude oil — hedging removes unwanted commodity volatility.",
          },
        },
      ],
      vocab: ["Hedging", "Futures Contract", "Derivative"],
    },
    {
      id: "fin-der-04",
      difficulty: "junior",
      tags: ["Covered Call", "Income"],
      question: {
        fa: "استراتژی «کاورد کال» (Covered Call) چگونه کار می‌کند و بزرگ‌ترین ریسک پنهانش چیست؟",
        en: "How does a Covered Call generate extra income, and what is its main trade-off?",
      },
      quickAnswer: {
        fa: "وقتی ۱۰۰ سهم از یک شرکت را دارید و روی آن یک Call Option با قیمت بالاتر می‌فروشید، فوراً پرمیوم نقد می‌گیرید؛ اما اگر سهم ناگهان ۵۰٪ جهش کند مجبورید آن را به همان Strike بفروشید (سقف سود محدود) در حالی که اگر سهم ۵۰٪ سقوط کند تقریباً کل ضررش همچنان روی دوش شماست!",
        en: "You own shares and sell an out-of-the-money Call against them to pocket upfront premium — great in flat markets, but you cap all upside above the strike while keeping almost all downside crash risk.",
      },
      steps: [
        {
          title: { fa: "زمان طلایی استفاده از Covered Call", en: "Best market environment" },
          detail: {
            fa: "در بازارهای خنثی یا صعودیِ ملایم که نوسان ضمنی (IV) بالاست، پرمیوم دریافتی بازده خوبی اضافه می‌کند.",
            en: "Performs best in sideways or mildly rising markets when implied volatility makes call premiums rich.",
          },
        },
      ],
      visual: "option-payoff",
      vocab: ["Covered Call", "Strike Price", "Option Premium"],
    },
    {
      id: "fin-der-05",
      difficulty: "junior",
      tags: ["Futures", "Forward"],
      question: {
        fa: "تفاوت قرارداد آتی (Futures) و قرارداد فوروارد (Forward) چیست؟",
        en: "What distinguishes an exchange-traded Futures contract from an OTC Forward contract?",
      },
      quickAnswer: {
        fa: "فیوچرز قراردادی استاندارد در بورس با تسویهٔ روزانه و ضمانت اتاق پایاپای است (ریسک نکول طرف مقابل تقریباً صفر)؛ فوروارد قراردادی خصوصی و سفارشی بین شرکت و بانک (OTC) با تاریخ و مبلغ دلخواه است که تسویهٔ آن یک‌جا در پایان دوره انجام می‌شود و ریسک طرف مقابل دارد.",
        en: "Futures are standardized, exchange-cleared contracts settled daily with minimal counterparty risk; Forwards are customized private bank (OTC) contracts settled at maturity with direct counterparty credit risk.",
      },
      steps: [
        {
          title: { fa: "چرا شرکت‌های واردکننده اغلب Forward را ترجیح می‌دهند؟", en: "Why corporate treasuries love Forwards" },
          detail: {
            fa: "چون می‌توانند دقیقاً تاریخ و مبلغ فاکتور ارزی خود (مثلاً ۱.۳۷ میلیون یورو در ۱۷ آبان) را بدون دردسر مارجین روزانه قفل کنند.",
            en: "Forwards match exact invoice dates and odd amounts without daily margin-call cash management.",
          },
        },
      ],
      vocab: ["Futures Contract", "Forward Contract", "Hedging"],
    },

    /* ── Mid (5) ── */
    {
      id: "fin-der-06",
      difficulty: "mid",
      tags: ["IV Crush", "Earnings"],
      question: {
        fa: "چطور ممکن است شب گزارش سود یک شرکت Call Option بخرید، فردا سهم ۵٪ رشد کند، اما آپشن شما همچنان ۳۰٪ ضرر بدهد؟",
        en: "How can you buy a Call Option before earnings, watch the stock jump 5%, and STILL lose 30% on the option?",
      },
      quickAnswer: {
        fa: "به‌خاطر پدیدهٔ «له‌شدن نوسان ضمنی» (IV Crush): پیش از گزارش سود، به‌خاطر عدم‌قطعیت، نوسان ضمنی (IV) و قیمت آپشن به‌شدت باد کرده است؛ صبح بعد از انتشار گزارش، ابهام از بین می‌رود، IV ناگهان سقوط می‌کند و افت ارزش ناشی از وگا (Vega) و زمان (Theta) سود ۵٪ حرکت سهم را می‌بلعد!",
        en: "IV Crush! Ahead of earnings, uncertainty inflates Implied Volatility (IV) and option prices; once results are out, uncertainty vanishes and IV plunges — the Vega drop plus Theta decay wipes out the modest 5% stock gain.",
      },
      steps: [
        {
          title: { fa: "حرکت ضمنی بازار (Implied Move)", en: "Check the market's priced-in Implied Move" },
          detail: {
            fa: "قیمت آپشن قبل از گزارش نشان می‌دهد بازار مثلاً انتظار حرکت ±۸٪ داشته؛ پس رشد ۵٪ کمتر از انتظار بازار بوده است.",
            en: "If options were pricing an ±8% earnings move, a +5% rally falls short of what buyers already paid for.",
          },
        },
      ],
      vocab: ["Implied Volatility (IV)", "Vega (Volatility Sensitivity)", "Theta (Time Decay)"],
    },
    {
      id: "fin-der-07",
      difficulty: "mid",
      tags: ["Greeks", "Delta", "Theta"],
      question: {
        fa: "چهار یونانی اصلی آپشن (Delta، Gamma، Theta و Vega) به زبان ساده هر کدام چه چیزی را اندازه می‌گیرند؟",
        en: "In plain language, what do the four main Option Greeks — Delta, Gamma, Theta, and Vega — each measure?",
      },
      quickAnswer: {
        fa: "Delta حساسیت قیمت آپشن به ۱ دلار تغییر قیمت سهم (سرعت) است؛ Gamma سرعت تغییر خودِ Delta (شتاب) است؛ Theta مقدار افت ارزش آپشن در هر روز گذشت زمان است؛ و Vega حساسیت آپشن به ۱٪ تغییر در نوسان ضمنی (IV) است.",
        en: "Delta is price sensitivity per $1 stock move (speed); Gamma is how fast Delta changes (acceleration); Theta is daily time-decay bleed; Vega is sensitivity to a 1% shift in Implied Volatility.",
      },
      steps: [
        {
          title: { fa: "معاوضهٔ طبیعی گاما و تتا", en: "The Gamma vs Theta trade-off" },
          detail: {
            fa: "خریدار آپشن از حرکت‌های انفجاری (گامای مثبت) سود می‌برد و بهایش را با فرسایش روزانه (تتای منفی) می‌پردازد — فروشنده دقیقاً برعکس.",
            en: "Option buyers own positive Gamma (love big moves) and pay negative Theta (hate quiet days); sellers take the opposite side.",
          },
        },
      ],
      vocab: ["Delta (Options)", "Gamma (Options)", "Theta (Time Decay)", "Vega (Volatility Sensitivity)"],
    },
    {
      id: "fin-der-08",
      difficulty: "mid",
      tags: ["Contango", "Commodities"],
      question: {
        fa: "چرا بسیاری از سرمایه‌گذاران خرد که در سال ۲۰۲۰ ETF نفت (مبتنی بر قرارداد آتی) خریدند، حتی بعد از رشد قیمت نقدی نفت باز هم عملکرد ضعیفی گرفتند؟",
        en: "Why can a futures-based oil ETF lag badly behind the spot price of crude oil during steep Contango?",
      },
      quickAnswer: {
        fa: "چون ETF نفت نمی‌تواند بشکهٔ واقعی انبار کند و مجبور است هر ماه قرارداد سررسیدشونده را بفروشد و قرارداد ماه بعد را بخرد (Roll): در وضعیت Contango، قرارداد ماه بعد همیشه گران‌تر از امروز است، پس صندوق مدام «ارزان می‌فروشد و گران می‌خرد» و Roll Drag سود را می‌خورد.",
        en: "Because futures ETFs cannot store physical oil and must roll expiring contracts forward each month: in steep Contango, next-month futures cost more than near-term ones, forcing the fund to sell low and buy high repeatedly.",
      },
      steps: [
        {
          title: { fa: "در مقابل: سود رول در Backwardation", en: "The reverse happens in Backwardation" },
          detail: {
            fa: "وقتی بازار در Backwardation (کمبود عرضهٔ فوری) باشد، قرارداد ماه بعد ارزان‌تر است و صندوق از تمدید قرارداد سود اضافه (Positive Roll Yield) می‌برد.",
            en: "In Backwardation, rolling forward buys cheaper next-month contracts, creating positive roll yield.",
          },
        },
      ],
      vocab: ["Contango", "Backwardation", "Spot Price"],
    },
    {
      id: "fin-der-09",
      difficulty: "mid",
      tags: ["Interest Rate Swap", "Corporate Treasury"],
      question: {
        fa: "یک سوآپ نرخ بهره (Interest Rate Swap) چطور به یک شرکت دارای وام شناور کمک می‌کند بدون فسخ وام، سودش را ثابت کند؟",
        en: "How does an Interest Rate Swap let a company turn a floating-rate bank loan into a fixed-rate payment without refinancing?",
      },
      quickAnswer: {
        fa: "شرکت یک قرارداد سوآپ با بانک می‌بندد: نرخ ثابت (مثلاً ۵٪) را به بانک می‌پردازد و نرخ شناور بازار (SOFR) را از بانک می‌گیرد؛ نرخ شناور دریافتی دقیقاً قسط شناور وام اصلی را خنثی می‌کند و هزینهٔ خالص شرکت روی همان ۵٪ ثابت قفل می‌شود (بدون جابه‌جایی اصل پول!).",
        en: "The company agrees to pay a fixed rate (say 5%) to a swap dealer in exchange for receiving the floating benchmark rate — the floating leg cancels out its bank loan's variable interest, locking in a clean 5% fixed cost with zero principal exchanged.",
      },
      steps: [
        {
          title: { fa: "فقط مابه‌التفاوت سود تسویه می‌شود", en: "Net cash-flow exchange only" },
          detail: {
            fa: "اصل مبلغ (Notional Principal) فقط برای محاسبه است و دست‌به‌دست نمی‌شود، که ریسک اعتباری معامله را بسیار کم می‌کند.",
            en: "Notional principal never changes hands — only the net difference between fixed and floating legs settles periodically.",
          },
        },
      ],
      vocab: ["Interest Rate Swap", "Hedging", "Policy Interest Rate"],
    },
    {
      id: "fin-der-10",
      difficulty: "mid",
      tags: ["CDS", "Credit Risk"],
      question: {
        fa: "سوآپ نکول اعتباری (CDS) چیست و چرا اسپرد CDS یک کشور یا بانک گاهی زودتر از مؤسسات رتبه‌بندی (S&P/Moody's) خطر را نشان می‌دهد؟",
        en: "What is a Credit Default Swap (CDS), and why do CDS spreads often warn of trouble long before Rating Agencies downgrade?",
      },
      quickAnswer: {
        fa: "CDS بیمه‌نامهٔ نکول بدهی است که هر ثانیه در بازار نهادی قیمت‌گذاری می‌شود: وقتی معامله‌گران بزرگ بوی بحران ترازنامه را حس می‌کنند فوراً حق بیمهٔ CDS را بالا می‌برند، در حالی که مؤسسات رتبه‌بندی معمولاً با کمیته و تأخیر چندماهه رتبه را کاهش می‌دهند.",
        en: "A CDS is traded default insurance repriced continuously by institutional desks — when balance-sheet stress emerges, CDS premiums spike immediately, whereas Rating Agencies update grades slowly via committees.",
      },
      steps: [
        {
          title: { fa: "خواندن عدد اسپرد CDS", en: "Reading a CDS quote in bps" },
          detail: {
            fa: "اسپرد ۵۰۰ bps یعنی برای بیمه کردن ۱۰ میلیون دلار اوراق برای یک سال باید سالانه ۵٪ (۵۰۰ هزار دلار) حق بیمه بپردازید.",
            en: "A 500 bps CDS spread means paying 5% annually to insure $10M of debt against default.",
          },
        },
      ],
      vocab: ["Credit Default Swap (CDS)", "Rating Agency", "Default Risk"],
    },

    /* ── Senior (5) ── */
    {
      id: "fin-der-11",
      difficulty: "senior",
      tags: ["Black-Scholes", "Volatility Smile"],
      question: {
        fa: "کدام فرض کلیدی مدل بلک-شولز (Black-Scholes) در بازارهای واقعی به‌وضوح نقض می‌شود و چرا «لبخند/کجی نوسان» (Volatility Skew) شکل می‌گیرد؟",
        en: "Which core assumption of the Black-Scholes model fails in real markets, creating the 'Volatility Skew'?",
      },
      quickAnswer: {
        fa: "بلک-شولز فرض می‌کند بازده سهام توزیع نرمال (بدون سقوط‌های ناگهانی) و نوسان ثابت در همهٔ Strikeها دارد؛ اما در واقعیت سهام «پله‌پله بالا می‌روند و با آسانسور سقوط می‌کنند» (Fat Tails)، بنابراین تقاضای سنگین برای بیمهٔ سقوط (Putهای زیر قیمت بازار) نوسان ضمنی (IV) آن‌ها را بسیار گران‌تر از Callها می‌کند (Volatility Skew).",
        en: "Black-Scholes assumes constant volatility and log-normal continuous paths (Brownian Motion); real markets crash faster than they rally (fat left tails), driving heavy demand for downside crash Puts and steepening Implied Volatility at lower strikes (Volatility Skew).",
      },
      steps: [
        {
          title: { fa: "تأثیر سقوط ۱۹۸۷ روی قیمت‌گذاری آپشن", en: "Born after the 1987 crash" },
          detail: {
            fa: "پیش از سقوط یک‌روزهٔ ۲۲٪ سال ۱۹۸۷ منحنی IV تقریباً تخت بود؛ از آن روز بازارسازها ریسک پرش (Jump Risk) را همیشه در Putهای پایین قیمت‌گذاری می‌کنند.",
            en: "Ever since the −22% one-day crash of 1987, options markets permanently price crash-tail skew into downside puts.",
          },
        },
      ],
      vocab: ["Black-Scholes Model", "Implied Volatility (IV)", "Brownian Motion (Finance)"],
    },
    {
      id: "fin-der-12",
      difficulty: "senior",
      tags: ["Gamma Squeeze", "Delta Hedging"],
      question: {
        fa: "«گاما اسکوئیز» (Gamma Squeeze) چطور اتفاق می‌افتد و بازارسازهای Delta-Neutral چگونه ناخواسته به آن دامن می‌زنند؟",
        en: "How does a Gamma Squeeze unfold, and why do Delta-Neutral Market Makers mechanically amplify it?",
      },
      quickAnswer: {
        fa: "وقتی موج عظیمی از خریداران، Call Option کوتاه‌مدت می‌خرند، بازارسازها طرف فروشنده قرار می‌گیرند و برای خنثی نگه داشتن ریسک جهت (Delta-Neutral) بخشی از خود سهم را می‌خرند؛ با بالا رفتن قیمت سهم، دلتای آن Callها به‌خاطر «گامای بالا» سریع جهش می‌کند و بازارساز مجبور می‌شود پیوسته سهام بیشتری بخرد و حلقهٔ بازخورد انفجاری بسازد!",
        en: "When waves of traders buy short-dated Calls, Market Makers sell them and buy underlying shares to stay Delta-Neutral; as the stock rises, high Gamma forces Option Delta sharply higher, compelling dealers to buy even more shares in a self-reinforcing loop.",
      },
      steps: [
        {
          title: { fa: "برگشت سریع پس از سررسید", en: "Unwinds just as violently" },
          detail: {
            fa: "به محض کاهش خرید Call یا رسیدن به روز سررسید، بازارساز سهام پوشش‌شده را می‌فروشد و قیمت اغلب به همان سرعت افت می‌کند.",
            en: "Once call buying fades or contracts expire, dealers dump their hedge shares and the spike reverses rapidly.",
          },
        },
      ],
      vocab: ["Gamma (Options)", "Delta (Options)", "Market Maker"],
    },
    {
      id: "fin-der-13",
      difficulty: "senior",
      tags: ["Put-Call Parity", "Arbitrage"],
      question: {
        fa: "اصل «برابری پوت و کال» (Put-Call Parity) چیست و چطور از نظر آربیتراژی قیمت Call، Put و خود سهم را به هم قفل می‌کند؟",
        en: "What is Put-Call Parity, and how does Arbitrage lock Call, Put, stock, and risk-free bond prices together?",
      },
      quickAnswer: {
        fa: "برای آپشن‌های اروپایی با Strike و سررسید یکسان، همیشه معادلهٔ «خرید Call + پول نقد تنزیل‌شدهٔ Strike = خرید سهم + خرید Put» برقرار است؛ چون هر دو سبد در روز سررسید دقیقاً سودوزیان یکسانی دارند و اگر یک سنت اختلاف بیفتد الگوریتم‌های آربیتراژ در میلی‌ثانیه آن را می‌بندند.",
        en: "For European options with identical strike and expiry, Call + PV(Strike) always equals Stock + Put because both portfolios deliver the exact same payoff at expiration — any tiny mispricing is instantly closed by arbitrageurs.",
      },
      steps: [
        {
          title: { fa: "ساخت موقعیت مصنوعی (Synthetic Position)", en: "Synthetic equivalence" },
          detail: {
            fa: "از همین معادله نتیجه می‌شود که خرید Call هم‌زمان با فروش Put دقیقاً مثل مالکیت خود سهم (بدون پرداخت کل پول سهم) عمل می‌کند.",
            en: "Buying a Call and selling a Put at the same strike synthetically replicates owning the stock itself.",
          },
        },
      ],
      vocab: ["Arbitrage", "Call Option", "Put Option"],
    },
    {
      id: "fin-der-14",
      difficulty: "senior",
      tags: ["WTI", "Negative Oil", "Futures"],
      question: {
        fa: "چطور در آوریل ۲۰۲۰ قیمت قرارداد آتی نفت WTI به منفی ۳۷ دلار رسید و چرا چنین اتفاقی برای نفت برنت نیفتاد؟",
        en: "How did WTI crude oil futures crash to −$37 per barrel in April 2020 while Brent crude stayed positive?",
      },
      quickAnswer: {
        fa: "قرارداد WTI «تحویل فیزیکی» در مخازن خشکیِ اوکلاهما دارد: با قفل‌شدن دنیا در کرونا، مخازن پر شدند و معامله‌گران مالیِ دارای قرارداد سررسیدشونده حاضر شدند ۳۷ دلار هم روی بشکه پول بدهند تا مجبور به تحویل‌گرفتن واقعی نفت بدون انبار نشوند؛ اما برنت دریایی است و تسویهٔ نقدی/شناور روی نفتکش دارد.",
        en: "WTI futures require physical pipeline delivery in landlocked Cushing, Oklahoma: when COVID lockdowns filled storage tanks, financial traders holding expiring contracts paid $37/barrel to avoid taking physical delivery, whereas seaborne Brent could load onto tankers and cash-settle.",
      },
      steps: [
        {
          title: { fa: "درس حیاتی: تفاوت تحویل فیزیکی و تسویهٔ نقدی", en: "Physical delivery vs cash settlement" },
          detail: {
            fa: "هر قرارداد آتیِ کالایی قوانین تحویل خاص خود را دارد و در لحظهٔ بحران انبارداری، محدودیت فیزیکی بر تئوری مالی غلبه می‌کند.",
            en: "Physical storage bottlenecks can break theoretical zero-price floors in physically delivered futures.",
          },
        },
      ],
      vocab: ["Brent vs WTI Crude", "Futures Contract", "Contango"],
    },
    {
      id: "fin-der-15",
      difficulty: "senior",
      tags: ["Margin", "Leverage", "Tail Risk"],
      question: {
        fa: "چرا فروش آپشن بدون پوشش (Naked Option Selling) اغلب به «جمع کردن سکه جلوی غلطک راه‌سازی» تشبیه می‌شود؟",
        en: "Why is selling unhedged (Naked) options compared to 'picking up pennies in front of a steamroller'?",
      },
      quickAnswer: {
        fa: "فروشندهٔ آپشن بدون پوشش در ۸۵ تا ۹۰ درصد ماه‌ها به‌لطف افت زمان (Theta) سود کوچک و منظمی می‌گیرد و دچار بیش‌اطمینانی می‌شود؛ اما یک جهش غیرمنتظرهٔ ۵ انحراف معیاری (که مدل‌ها نادیده گرفته‌اند) می‌تواند ظرف یک روز سود ۵ سال گذشته به‌علاوهٔ کل حساب را با Margin Call نابود کند.",
        en: "Naked option sellers collect steady Theta premiums 85–90% of months, breeding overconfidence — until a single rare fat-tail gap wipes out years of gains and triggers a catastrophic Margin Call overnight.",
      },
      steps: [
        {
          title: { fa: "تبدیل ریسک نامحدود به ریسک تعریف‌شده (Spreads)", en: "Cap tail risk with spreads" },
          detail: {
            fa: "معامله‌گران حرفه‌ای تقریباً همیشه کنار فروش آپشن، یک آپشن ارزان‌تر در فاصلهٔ دورتر می‌خرند (Credit Spread) تا حداکثر زیان قطعی و سقف‌دار شود.",
            en: "Disciplined desks pair short options with protective wings (spreads) so worst-case loss is strictly bounded.",
          },
        },
      ],
      vocab: ["Theta (Time Decay)", "Margin Call", "Value at Risk (VaR)"],
    },
  ],
};
