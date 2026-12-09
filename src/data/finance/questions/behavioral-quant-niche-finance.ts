import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Finance Questions Track 8/8: Behavioral, Quant, Islamic & Specialized Finance (15 Qs: 5/5/5).
 * Consumed by: src/data/finance/questions/index.ts & /domains/finance/questions/behavioral-quant-niche-finance.
 */
export const behavioralQuantNicheFinanceTrack: InterviewField = {
  slug: "behavioral-quant-niche-finance",
  title: {
    fa: "مالی رفتاری، کوانت، مالی اسلامی و ابزارهای خاص",
    en: "Behavioral, Quant, Islamic & Niche Finance",
  },
  description: {
    fa: "۱۵ پرسش عمیق از دنیای خطاهای شناختی، دفتر سفارش و استخر تاریک، صکوک و مرابحه، REIT، اوراق فاجعه و بازار کربن.",
    en: "15 deep questions spanning behavioral biases, market microstructure & dark pools, Islamic Sukuk & Murabaha, REITs, Cat Bonds, and Carbon markets.",
  },
  icon: "coins",
  accent: "emerald",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "fin-nch-01",
      difficulty: "junior",
      tags: ["Behavioral", "Loss Aversion"],
      question: {
        fa: "چرا بیشتر سرمایه‌گذاران خرد دقیقاً برعکس قانون عقلانی عمل می‌کنند: سهام سودده را زود می‌فروشند و سهام زیان‌ده را سال‌ها نگه می‌دارند؟",
        en: "Why do individual investors routinely sell winning stocks too early while clinging stubbornly to losing stocks?",
      },
      quickAnswer: {
        fa: "به‌دلیل ترکیب «زیان‌گریزی» (Loss Aversion) و «اثر تمایل» (Disposition Effect): فروش سهم در سود حس غرور را فوری قفل می‌کند، اما فروش سهم در زیان به معنای پذیرش قطعی درد شکست و شکستن لنگر ذهنی قیمت خرید است — پس ذهن آن را عقب می‌اندازد.",
        en: "The Disposition Effect driven by Loss Aversion and Anchoring: selling a winner locks in instant pride, while selling a loser makes psychological pain real and forces you to admit your original entry price was wrong.",
      },
      steps: [
        {
          title: { fa: "آزمون ذهنی ساده‌ترین راه‌حل است", en: "The clean-slate test" },
          detail: {
            fa: "هر فصل بپرسید: «اگر امروز فقط پول نقد داشتم آیا دقیقاً همین سهم را می‌خریدم؟» — اگر نه، دلیل ماندنتان فقط هزینهٔ غرق‌شده (Sunk Cost) است.",
            en: "Ask quarterly: 'If I held cash today, would I buy this stock fresh?' If not, you're trapped by sunk costs.",
          },
        },
      ],
      vocab: ["Loss Aversion", "Disposition Effect", "Sunk Cost Fallacy"],
    },
    {
      id: "fin-nch-02",
      difficulty: "junior",
      tags: ["Order Book", "Limit Order"],
      question: {
        fa: "تفاوت سفارش بازار (Market Order) با سفارش محدود (Limit Order) چیست و چه زمانی گذاشتن سفارش بازار می‌تواند به شما ضرر جدی بزند؟",
        en: "What is the difference between a Market Order and a Limit Order, and when can a Market Order burn you?",
      },
      quickAnswer: {
        fa: "سفارش بازار یعنی «همین لحظه با هر قیمتی که در دفتر سفارش هست اجرا کن»؛ در سهام کم‌معامله یا لحظهٔ بازگشایی بازار با Bid-Ask Spread پهن، سفارش بازار ممکن است با لغزش قیمتی (Slippage) شدید و بسیار گران‌تر از عدد روی صفحه پر شود — سفارش Limit حداکثر قیمت خرید یا حداقل قیمت فروش شما را قفل می‌کند.",
        en: "A Market Order executes immediately at whatever prices sit in the Order Book; in thinly traded stocks or at market open with wide Bid-Ask Spreads, it can trigger painful Slippage — whereas a Limit Order strictly enforces your price ceiling or floor.",
      },
      steps: [
        {
          title: { fa: "قانون اجرایی ساده", en: "Simple execution habit" },
          detail: {
            fa: "برای خرید ETF یا سهم‌های متوسط، همیشه یک Limit Order نزدیک بهترین قیمت فروش (Ask) بگذارید تا هم سریع اجرا شود و هم از پرش قیمتی در امان بمانید.",
            en: "Place a Limit Order right at or slightly above the Ask to get fast execution without runaway slippage.",
          },
        },
      ],
      vocab: ["Limit Order vs Market Order", "Order Book", "Slippage"],
    },
    {
      id: "fin-nch-03",
      difficulty: "junior",
      tags: ["Islamic Finance", "Sukuk"],
      question: {
        fa: "تفاوت واقعی «صکوک» (Sukuk) در مالی اسلامی با اوراق قرضهٔ متعارف (Conventional Bond) چیست؟",
        en: "How does an Islamic Sukuk differ structurally from a conventional interest-bearing Bond?",
      },
      quickAnswer: {
        fa: "در اوراق قرضهٔ سنتی صرفاً رابطهٔ «وام‌دهنده و وام‌گیرنده» روی پول نقد با بهرهٔ ثابت (ربا) برقرار است؛ اما در صکوک، دارندهٔ ورقه مالک مشاع بخشی از یک «دارایی واقعی، پروژه یا منفعت اجاره» (مثل ساختمان یا تجهیزات) می‌شود و بازده او از جریان درآمد واقعی همان دارایی تأمین می‌گردد.",
        en: "A conventional bond is a pure cash debt obligation paying interest; a Sukuk represents proportional ownership in an underlying tangible asset, lease, or project, paying investors from that asset's actual generated income.",
      },
      steps: [
        {
          title: { fa: "پیوند مستقیم با اقتصاد واقعی", en: "Anchored to real economic assets" },
          detail: {
            fa: "به همین دلیل ناشر صکوک نمی‌تواند بیش از ارزش دارایی واقعیِ پشتوانه اوراق منتشر کند و ساختار آن با ممنوعیت ربا (Riba) منطبق می‌ماند.",
            en: "Issuance is bounded by real underlying assets, aligning finance with productive economic activity and prohibiting Riba.",
          },
        },
      ],
      vocab: ["Sukuk", "Riba (Prohibition of Interest)", "Bond"],
    },
    {
      id: "fin-nch-04",
      difficulty: "junior",
      tags: ["REIT", "Real Estate"],
      question: {
        fa: "صندوق املاک بورسی (REIT) چیست و چه مزیتی نسبت به خرید مستقیم یک آپارتمان اجاره‌ای دارد؟",
        en: "What is a REIT, and what advantages does it offer over buying a physical rental property directly?",
      },
      quickAnswer: {
        fa: "REIT شرکتی بورسی است که صدها ملک درآمدزا (انبار، دیتاسنتر، برج اداری یا مسکونی) را مدیریت کرده و معمولاً دست‌کم ۹۰٪ سودش را نقداً بین سهام‌داران تقسیم می‌کند؛ برخلاف ملک فیزیکی، با سرمایهٔ کم شروع می‌شود، نقدشوندگی لحظه‌ای دارد، تنوع جغرافیایی می‌دهد و هیچ دردسر مستأجر و تعمیرات ندارد.",
        en: "A REIT lets you own a diversified slice of commercial or residential real estate on the stock exchange, paying out ~90% of taxable income as dividends — offering daily liquidity, tiny minimums, diversification, and zero landlord headaches.",
      },
      steps: [
        {
          title: { fa: "نکتهٔ مهم در مقایسه", en: "Key trade-off to know" },
          detail: {
            fa: "قیمت REIT مثل سهام هر روز روی تابلو نوسان می‌کند و به تغییر نرخ بهره حساس است، اما در بلندمدت بازده آن به Cap Rate و رشد اجاره وابسته است.",
            en: "REITs experience daily stock-market volatility and rate sensitivity, though long-term returns track Cap Rates and rent growth.",
          },
        },
      ],
      vocab: ["REIT (Real Estate Investment Trust)", "Cap Rate", "Liquidity"],
    },
    {
      id: "fin-nch-05",
      difficulty: "junior",
      tags: ["Islamic Finance", "Murabaha", "Musharakah"],
      question: {
        fa: "تفاوت قرارداد «مرابحه» (Murabaha)، «مشارکت» (Musharakah) و «مضاربه» (Mudarabah) در بانکداری اسلامی چیست؟",
        en: "How do Murabaha, Musharakah, and Mudarabah differ in Islamic finance?",
      },
      quickAnswer: {
        fa: "در مرابحه بانک کالا را نقد می‌خرد و با قیمت تمام‌شده + حاشیهٔ سود شفاف قسطی می‌فروشد؛ در مشارکت هر دو طرف سرمایه می‌آورند و در سود و زیان شریک‌اند؛ و در مضاربه یک طرف ۱۰۰٪ سرمایه و طرف دیگر تخصص و مدیریت را می‌آورد و در سود شریک می‌شوند.",
        en: "Murabaha is a transparent cost-plus installment sale; Musharakah is a joint venture where both partners contribute capital and share profit/loss; Mudarabah pairs a capital provider with an entrepreneur who supplies management.",
      },
      steps: [
        {
          title: { fa: "کاربرد هر عقد در زندگی واقعی", en: "Where each contract is used" },
          detail: {
            fa: "مرابحه برای خرید تجهیزات و کالا، مشارکت کاهنده برای خرید مسکن، و مضاربه برای سپرده‌های سرمایه‌گذاری و تجارت.",
            en: "Murabaha fits asset purchases, Diminishing Musharakah fits home financing, and Mudarabah underpins investment deposits.",
          },
        },
      ],
      vocab: ["Murabaha", "Musharakah", "Mudarabah"],
    },

    /* ── Mid (5) ── */
    {
      id: "fin-nch-06",
      difficulty: "mid",
      tags: ["EMH", "Behavioral Finance"],
      question: {
        fa: "مناظرهٔ بزرگ فرضیهٔ بازار کارا (EMH) در برابر مالی رفتاری چیست و سرمایه‌گذار عادی از این دو چه نتیجهٔ عملی باید بگیرد؟",
        en: "What is the debate between the Efficient Market Hypothesis (EMH) and Behavioral Finance, and what practical lesson follows?",
      },
      quickAnswer: {
        fa: "EMH می‌گوید قیمت‌ها به‌سرعت همهٔ اطلاعات عمومی را جذب می‌کنند؛ مالی رفتاری ثابت می‌کند احساسات جمعی (حرص، ترس، رفتار گله‌ای) گاهی حباب‌ها و افت‌های غیرمنطقی می‌سازند — نتیجهٔ عملی شگفت‌انگیز این است که حتی با وجود ناکارایی‌های کوتاه‌مدت، شکست دادن مداوم بازار بسیار سخت است، پس هستهٔ اصلی سبد را صندوق شاخصی کم‌هزینه بگذارید و احساسات خودتان را مهار کنید!",
        en: "EMH argues prices rapidly reflect public data; Behavioral Finance proves human biases create real bubbles and panics — yet because timing irrational crowds is brutally hard, most investors still win best by holding low-fee index funds and controlling their own biases.",
      },
      steps: [
        {
          title: { fa: "بازار می‌تواند اشتباه کند، اما نه به سادگیِ قابل پیش‌بینی", en: "Inefficient ≠ easy to beat" },
          detail: {
            fa: "سخت‌ترین کار در بازار نه تشخیص حباب، بلکه دانستن لحظهٔ دقیق ترکیدن آن بدون از دست دادن سرمایه است.",
            en: "Spotting a bubble is easy; timing its exact pop without getting squeezed is extraordinarily hard.",
          },
        },
      ],
      vocab: ["Efficient Market Hypothesis (EMH)", "Market Bubble", "Index Fund"],
    },
    {
      id: "fin-nch-07",
      difficulty: "mid",
      tags: ["Dark Pool", "Market Structure"],
      question: {
        fa: "«استخر تاریک» (Dark Pool) چیست و چرا با وجود نام ترسناکش کاملاً قانونی است و برای صندوق‌های بازنشستگی ضروری محسوب می‌شود؟",
        en: "What is a Dark Pool, and despite its ominous name, why is it legal and essential for pension funds?",
      },
      quickAnswer: {
        fa: "استخر تاریک بازار معاملاتی خصوصی و تحت نظارت رگولاتور است که حجم سفارش‌های عظیم را پیش از اجرا پنهان نگه می‌دارد: اگر صندوق بازنشستگی معلمان سفارش فروش ۵ میلیون سهم را روی تابلوی عمومی بگذارد، الگوریتم‌های HFT پیش از او قیمت را می‌ریزند؛ Dark Pool اجازه می‌دهد بلوک بزرگ بدون ضربه به قیمت (Market Impact) معامله شود.",
        en: "A Dark Pool is a regulated private exchange hiding order sizes before execution: if a teachers' pension fund displays a 5-million-share sell order publicly, HFT algos front-run it — dark pools let institutions match giant blocks with minimal price impact.",
      },
      steps: [
        {
          title: { fa: "شفافیت پس از معامله (Post-Trade)", en: "Reported publicly after execution" },
          detail: {
            fa: "تک‌تک معاملات Dark Pool بلافاصله پس از اجرا روی نوار رسمی بورس گزارش می‌شوند تا کشف قیمت عمومی حفظ شود.",
            en: "Completed dark-pool prints are reported to the public tape immediately after filling.",
          },
        },
      ],
      vocab: ["Dark Pool", "High-Frequency Trading (HFT)", "Slippage"],
    },
    {
      id: "fin-nch-08",
      difficulty: "mid",
      tags: ["Backtesting", "Survivorship Bias"],
      question: {
        fa: "چرا بسیاری از استراتژی‌های معاملاتی که در Backtesting بازده سالانهٔ ۳۰٪ نشان می‌دهند، به محض اجرا با پول واقعی ضرر می‌کنند؟",
        en: "Why do trading strategies showing 30% annual returns in Backtesting frequently lose money in live trading?",
      },
      quickAnswer: {
        fa: "به‌خاطر چهار خطای مهلک: ۱) برازش افراطی روی نویز گذشته (Overfitting)، ۲) سوگیری بازماندگان (حذف شرکت‌های ورشکسته از دیتابیس تاریخی)، ۳) استفادهٔ تصادفی از اطلاعات آینده (Look-Ahead Bias)، و ۴) نادیده گرفتن کارمزد، Bid-Ask Spread و Slippage واقعی.",
        en: "Four classic traps: Overfitting parameters to historical noise, Survivorship Bias (omitting delisted bankrupt stocks), Look-Ahead Bias, and ignoring real-world Bid-Ask Spreads, Slippage, and borrow costs.",
      },
      steps: [
        {
          title: { fa: "قانون طلایی کوانت‌ها", en: "Quant validation hygiene" },
          detail: {
            fa: "استراتژی باید منطق اقتصادی روشن داشته باشد، روی داده‌های Out-of-Sample آزمون شود و با کارمزد محافظه‌کارانه همچنان مثبت بماند.",
            en: "Require clear economic intuition, survivorship-free point-in-time data, realistic slippage, and out-of-sample validation.",
          },
        },
      ],
      vocab: ["Backtesting", "Survivorship Bias", "Algorithmic Trading"],
    },
    {
      id: "fin-nch-09",
      difficulty: "mid",
      tags: ["Cat Bond", "Uncorrelated"],
      question: {
        fa: "«اوراق فاجعه» (Catastrophe Bond) چیست و چرا صندوق‌های ثروت ملی و بازنشستگی آن را به سبد خود اضافه می‌کنند؟",
        en: "What is a Catastrophe Bond (Cat Bond), and why do large institutional portfolios allocate to them?",
      },
      quickAnswer: {
        fa: "اوراقی است که شرکت‌های بیمه برای انتقال ریسک زلزله یا طوفان بزرگ به بازار سرمایه منتشر می‌کنند و سود بسیار بالایی می‌دهد (مگر فاجعهٔ تعریف‌شده رخ دهد)؛ جذابیت اصلی آن «همبستگی صفر» با بورس و اقتصاد است — سقوط بورس نیویورک هیچ اثری روی احتمال وقوع طوفان در اقیانوس ندارد!",
        en: "Insurance-linked bonds paying high spreads to absorb extreme disaster risk (earthquakes, hurricanes) — prized by institutions because natural disasters have near-zero Correlation with stock crashes, recessions, or central bank hikes.",
      },
      steps: [
        {
          title: { fa: "نقش علم اکچوئری در قیمت‌گذاری", en: "Priced by actuarial catastrophe models" },
          detail: {
            fa: "اکچوئرها و مدل‌های هواشناسی احتمال سالانهٔ رخداد (مثلاً ۱٪ در سال) را حساب کرده و نرخ سود عادلانهٔ Cat Bond را تعیین می‌کنند.",
            en: "Actuaries and geophysical models estimate annual trigger probability to set fair coupon spreads.",
          },
        },
      ],
      vocab: ["Catastrophe Bond (Cat Bond)", "Correlation", "Actuarial Science"],
    },
    {
      id: "fin-nch-10",
      difficulty: "mid",
      tags: ["Cap Rate", "Real Estate"],
      question: {
        fa: "چطور با «کپ ریت» (Cap Rate) بفهمیم یک ملک تجاری یا مسکونی اجاره‌ای گران است یا به‌صرفه — به‌ویژه وقتی قصد گرفتن وام داریم؟",
        en: "How does Cap Rate reveal whether an investment property is attractively priced, especially when using mortgage debt?",
      },
      quickAnswer: {
        fa: "Cap Rate برابر خالص اجارهٔ سالانه (پس از تعمیرات، مالیات و خالی‌ماندن) تقسیم بر قیمت ملک است: اگر Cap Rate ملک ۵٪ باشد اما نرخ بهرهٔ وام بانکی ۷٪، دچار «اهرم منفی» (Negative Leverage) می‌شوید و وام به‌جای کمک، بازده شما را می‌خورد!",
        en: "Cap Rate equals Net Operating Income divided by property value: if a building yields a 5% Cap Rate while your mortgage costs 7%, you face Negative Leverage — debt actively drags down your cash return unless rents or prices jump.",
      },
      steps: [
        {
          title: { fa: "مقایسهٔ Cap Rate با اوراق بدون ریسک", en: "Compare Cap Rate against Treasury yields" },
          detail: {
            fa: "چون ملک نقدشوندگی پایین و دردسر مدیریت دارد، سرمایه‌گذاران حرفه‌ای انتظار دارند Cap Rate به‌طور معناداری بالاتر از سود اوراق دولتی بدون ریسک باشد.",
            en: "Because real estate is illiquid and management-heavy, investors demand a healthy Cap Rate spread above risk-free bonds.",
          },
        },
      ],
      vocab: ["Cap Rate", "Leverage", "REIT (Real Estate Investment Trust)"],
    },

    /* ── Senior (5) ── */
    {
      id: "fin-nch-11",
      difficulty: "senior",
      tags: ["Factor Investing", "Fama-French"],
      question: {
        fa: "«سرمایه‌گذاری عاملی» (Factor Investing) چیست و چرا حتی فکتورهای ثابت‌شدهٔ علمی مثل Value یا Momentum ممکن است ۵ تا ۱۰ سال پیاپی از بازار عقب بمانند؟",
        en: "What is Factor Investing, and why can empirically proven factors like Value or Momentum underperform for 5–10 years?",
      },
      quickAnswer: {
        fa: "فکتور اینوستینگ سبد را به‌طور سیستماتیک روی محرک‌های تاریخی بازده (Value، Size، Momentum، Quality، Low-Vol) وزن‌دهی می‌کند؛ دلیل بقای این صرف‌های بازده دقیقاً همین است که دوره‌های طولانی افت و درد دارند — اگر فکتور Value هر سال بدون ریسک بازار را می‌برد، همه آن را می‌خریدند و آربیتراژ مزیتش را صفر می‌کرد!",
        en: "Factor investing tilts systematically toward academic return drivers (Value, Size, Momentum, Quality); those premiums survive precisely because they endure multi-year droughts — if a factor won every year, arbitrage would instantly erase it.",
      },
      steps: [
        {
          title: { fa: "ترکیب چند فکتور کم‌همبسته", en: "Blend low-correlation factors" },
          detail: {
            fa: "ترکیب فکتور Value و Momentum (که معمولاً همبستگی منفی دارند) نوسان دوره‌های افت هر فکتور را به‌شدت نرم‌تر می‌کند.",
            en: "Pairing negatively correlated factors like Value and Momentum smooths multi-year performance.",
          },
        },
      ],
      vocab: ["Factor Investing", "Alpha", "Arbitrage"],
    },
    {
      id: "fin-nch-12",
      difficulty: "senior",
      tags: ["AMM", "DeFi", "Impermanent Loss"],
      question: {
        fa: "بازارساز خودکار (AMM / Liquidity Pool) چطور بدون دفتر سفارشات قیمت‌گذاری می‌کند و «زیان ناپایدار» (Impermanent Loss) دقیقاً چیست؟",
        en: "How does an Automated Market Maker (AMM) set prices without an Order Book, and what causes Impermanent Loss?",
      },
      quickAnswer: {
        fa: "در AMM کلاسیک، قرارداد هوشمند حاصل‌ضرب موجودی دو دارایی را ثابت نگه می‌دارد (x · y = k) و هرچه یکی خریده شود قیمت نسبی‌اش بالا می‌رود؛ اگر قیمت یک دارایی در بازار بیرون تغییر شدید کند، آربیتراژگران دارایی ارزان‌شده را به استخر می‌دهند و دارایی گران‌شده را بیرون می‌کشند — در نتیجه تأمین‌کنندهٔ نقدینگی در پایان نسبت به «نگهداری سادهٔ همان دو دارایی» ارزش کمتری خواهد داشت (Impermanent Loss).",
        en: "Constant-product AMMs enforce x · y = k so trades automatically shift relative prices; when external prices move sharply, arbitrageurs rebalance the pool by selling the falling asset in and draining the rising asset — leaving liquidity providers with less value than simply holding both assets.",
      },
      steps: [
        {
          title: { fa: "شرط سودآوری تأمین نقدینگی در AMM", en: "When LPs actually profit" },
          detail: {
            fa: "کارمزد معاملات جمع‌شده در استخر باید از میزان Impermanent Loss بزرگ‌تر باشد (برای همین جفت‌های هم‌بسته یا استیبل‌کوین‌ها کمترین زیان ناپایدار را دارند).",
            en: "Trading fee income must exceed Impermanent Loss — which is why tightly correlated pairs carry far lower IL.",
          },
        },
      ],
      vocab: ["Liquidity Pool / AMM", "Market Maker", "Arbitrage"],
    },
    {
      id: "fin-nch-13",
      difficulty: "senior",
      tags: ["PFOF", "Market Microstructure"],
      question: {
        fa: "مدل «پرداخت در ازای جریان سفارشات» (PFOF) چطور باعث شد کارگزاری‌ها کارمزد را صفر کنند و چرا بازارسازها حاضرند برای سفارش‌های کاربران خرد پول بپردازند؟",
        en: "How did Payment for Order Flow (PFOF) enable zero-commission apps, and why do Market Makers gladly pay for retail orders?",
      },
      quickAnswer: {
        fa: "سفارش‌های سرمایه‌گذاران خرد معمولاً «غیرسمی» (Uninformed / تصادفی) هستند و بر پایهٔ خبر محرمانه یا الگوریتم سریع نیستند؛ بنابراین بازارسازها (Wholesalers) با معامله مقابل سفارش‌های خرد ریسک انتخاب نامساعد (Adverse Selection) بسیار کمتری نسبت به بورس عمومی دارند و بخشی از سود اسپرد را بابت حق هدایت سفارش به کارگزار می‌دهند.",
        en: "Retail orders are generally non-toxic (uncorrelated with split-second institutional information), giving wholesale Market Makers far lower adverse-selection risk than trading on public exchanges — so they gladly pay brokers for routing that flow.",
      },
      steps: [
        {
          title: { fa: "مقایسهٔ رویکرد آمریکا و اروپا", en: "Regulatory split: US vs EU" },
          detail: {
            fa: "موافقان می‌گویند PFOF کارمزد را صفر کرده و حتی کمی Price Improvement می‌دهد؛ مخالفان و اتحادیهٔ اروپا (که آن را ممنوع کرد) نگران تضاد منافع و کاهش عمق بورس عمومی‌اند.",
            en: "Supporters cite zero commissions and slight price improvement; EU regulators banned PFOF over conflict-of-interest concerns.",
          },
        },
      ],
      vocab: ["Payment for Order Flow (PFOF)", "Market Maker", "Bid-Ask Spread"],
    },
    {
      id: "fin-nch-14",
      difficulty: "senior",
      tags: ["Carbon Credit", "Compliance vs Voluntary"],
      question: {
        fa: "تفاوت کلیدی «بازار اجباری اعتبار کربن» (Compliance Market مثل EU ETS) با «بازار داوطلبانه» (Voluntary Offsets) چیست؟",
        en: "What is the critical difference between Compliance Carbon Markets (like EU ETS) and Voluntary Carbon Offsets?",
      },
      quickAnswer: {
        fa: "در بازار اجباری (Cap-and-Trade)، دولت هر سال سقف کل انتشار مجاز کارخانه‌ها را قانونی کم می‌کند و مجوزهای استانداردشده با نقدشوندگی بالا و جریمهٔ سنگین عدم رعایت معامله می‌شوند؛ اما در بازار داوطلبانه شرکت‌ها به‌طور اختیاری پروژه‌های درختکاری یا انرژی پاک می‌خرند که کیفیت و راستی‌آزمایی «اثر واقعی اضافی» (Additionality) آن‌ها بسیار ناهمگن است.",
        en: "Compliance markets (like EU ETS) enforce legally declining emission caps with standardized, liquid permits and stiff fines; Voluntary markets sell project-based offsets whose quality and true 'additionality' vary dramatically.",
      },
      steps: [
        {
          title: { fa: "اثر اقتصادی بر صنایع انرژی‌بر", en: "Direct cost line for heavy industry" },
          detail: {
            fa: "در اروپا قیمت کربن (مثلاً ۶۰ تا ۹۰ یورو بر تن) مستقیماً وارد بهای تمام‌شدهٔ فولاد، سیمان و برق شده و سرمایه‌گذاری در فناوری سبز را اقتصادی کرده است.",
            en: "In Europe, carbon permit prices directly enter steel, cement, and power cost curves — making clean upgrades profitable.",
          },
        },
      ],
      vocab: ["Carbon Credit", "Spot Price", "Tariff"],
    },
    {
      id: "fin-nch-15",
      difficulty: "senior",
      tags: ["Takaful", "Actuarial", "Risk Pooling"],
      question: {
        fa: "ساختار «تکافل» (Takaful) چطور ابهام قراردادی (غَرَر) و ربا را از بیمهٔ متعارف جدا می‌کند و چه چالشی در مدیریت کسری صندوق دارد؟",
        en: "How does Takaful remove Riba and Gharar from conventional insurance, and how does it handle a claims deficit?",
      },
      quickAnswer: {
        fa: "در بیمهٔ سنتی، شرکت بیمه حق بیمه را می‌خرد و ریسک را به مالکیت خود منتقل می‌کند (که در فقه به‌خاطر نامعلوم بودن پرداخت خسارت، غَرَر تلقی می‌شود)؛ در تکافل، حق بیمه‌ها به‌صورت هبهٔ تعاونی (تبرع) وارد «صندوق مشترک اعضا» می‌شود، مدیر تکافل فقط کارمزد مدیریت (وکالت/مضاربه) می‌گیرد و سرمایه‌گذاری‌ها بدون رباست — و اگر خسارات سال از صندوق بیشتر شد، مدیر یک وام بدون بهره (قرض‌الحسنه) موقت به صندوق می‌دهد تا از مازاد سال‌های بعد برگردد.",
        en: "Rather than transferring risk to a for-profit insurer for an uncertain payout (Gharar), Takaful pools members' cooperative contributions (Tabarru) in a Shariah-screened fund managed for a fee — if claims exceed the pool, the operator extends an interest-free Qard Hasan loan repaid from future surpluses.",
      },
      steps: [
        {
          title: { fa: "هم‌ترازی ریاضی با علم اکچوئری", en: "Actuarial solvency still rules" },
          detail: {
            fa: "تکافل همچنان به دقیق‌ترین محاسبات اکچوئری برای تعیین حق عضویت عادلانه و حفظ توانگری بلندمدت صندوق نیاز دارد.",
            en: "Sound actuarial pricing remains essential so the cooperative pool stays solvent without chronic deficits.",
          },
        },
      ],
      vocab: ["Takaful", "Riba (Prohibition of Interest)", "Actuarial Science"],
    },
  ],
};
