import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Finance Glossary (Part 5/6): Behavioral Finance (16) & FX, Commodities & Trade (16) = 32 terms.
 * Consumed by: src/data/finance/glossary/index.ts
 */
export const financeTermsBehavioralFx: GlossaryTerm[] = [
  /* ───────────────────────── Behavioral Finance & Biases (16) ───────────────────────── */
  {
    term: "Loss Aversion",
    fa: "زیان‌گریزی (نظریهٔ چشم‌انداز)",
    category: "behavioral-finance",
    spotlight: "niche",
    definition: {
      fa: "یافتهٔ برندهٔ نوبل دنیل کانمن و آموس تورسکی: درد روانی از دست دادن یک مبلغ مشخص (مثلاً ۱۰ میلیون تومان) برای مغز انسان تقریباً ۲ برابر لذتِ به دست آوردن دقیقاً همان مبلغ است.",
      en: "Kahneman & Tversky's Nobel-winning finding that the psychological pain of losing $1,000 feels roughly twice as intense as the pleasure of gaining $1,000.",
    },
    analogy: {
      fa: "اگر ۱۰۰ دلار پیدا کنید لبخند می‌زنید؛ اگر ۱۰۰ دلار گم کنید تا شب اعصابتان خراب است — همین باعث می‌شود در بازار افت‌کرده دست به فروش هیجانی بزنیم.",
      en: "Finding $100 makes your afternoon; losing $100 ruins your whole week — driving panic selling at market bottoms.",
    },
    inConversation: {
      fa: "«زیان‌گریزی توضیح می‌دهد چرا خیلی از افراد از سرمایه‌گذاری بلندمدت می‌ترسند و پولشان را در تورم نگه می‌دارند.»",
      en: "“Loss aversion causes investors to check portfolios too frequently and abandon sound long-term plans.”",
    },
    related: ["Disposition Effect", "Sunk Cost Fallacy", "Nudge Theory"],
  },
  {
    term: "Confirmation Bias",
    fa: "سوگیری تأیید",
    category: "behavioral-finance",
    definition: {
      fa: "تمایل ناخودآگاه ذهن به جست‌وجو، باور و به خاطر سپردن تحلیل‌ها و خبرهایی که خرید فعلی ما را تأیید می‌کنند و نادیده گرفتن تمام شواهد هشداردهندهٔ مخالف.",
      en: "The subconscious habit of seeking out news and opinions that validate an investment you already own while dismissing warning signs.",
    },
    analogy: {
      fa: "مثل کسی که بعد از خرید یک سهم فقط کانال‌های خوش‌بین همان سهم را دنبال می‌کند و گزارش مالی ضعیفش را نمی‌خواند.",
      en: "Following only bullish fan clubs for a stock you bought and muting every skeptical analyst.",
    },
    inConversation: {
      fa: "«بهترین پادزهر Confirmation Bias نوشتن بخش «چه چیزی ممکن است اشتباه پیش برود؟» (Bear Case) پیش از خرید است.»",
      en: "“Force yourself to write the strongest bear thesis before buying to defeat confirmation bias.”",
    },
    related: ["Overconfidence Bias", "Anchoring Bias", "Due Diligence"],
  },
  {
    term: "Anchoring Bias",
    fa: "سوگیری لنگر انداختن",
    category: "behavioral-finance",
    definition: {
      fa: "وابستگی بیش‌ازحد ذهن به نخستین عددی که دیده است (مثل قیمت خرید خودتان یا سقف تاریخی سال قبل یک سهم) به‌جای ارزیابی ارزش واقعی امروز کسب‌وکار.",
      en: "Fixating irrationally on an irrelevant reference number — such as your original purchase price or a stock's old all-time high — instead of today's fundamentals.",
    },
    analogy: {
      fa: "بازار اصلاً نمی‌داند شما سهم را چه قیمتی خریده‌اید! منتظر ماندن برای «سر‌به‌سر شدن» یک سهم ضعیف کلاسیک‌ترین دام لنگر ذهنی است.",
      en: "The market doesn't know or care what price you paid — waiting to 'get back to even' is classic anchoring.",
    },
    inConversation: {
      fa: "«اینکه سهمی از ۱۰۰ به ۳۰ آمده لزوماً ارزانش نمی‌کند؛ شاید ارزش واقعی‌اش ۲۰ بوده و تو روی عدد ۱۰۰ لنگر انداخته‌ای.»",
      en: "“A stock down 70% from its peak isn't automatically a bargain — avoid anchoring to old highs.”",
    },
    related: ["Sunk Cost Fallacy", "Intrinsic Value", "Disposition Effect"],
  },
  {
    term: "Herd Mentality",
    fa: "رفتار گله‌ای",
    category: "behavioral-finance",
    definition: {
      fa: "پیروی از تصمیم جمعی اکثریت بازار (خرید در اوج شوق و فروش در اوج وحشت) صرفاً به این دلیل که همه در حال انجام آن کار هستند — موتور اصلی شکل‌گیری حباب‌ها و سقوط‌های شدید.",
      en: "Following the crowd's buying euphoria or selling panic out of social comfort rather than independent analysis — fueling both market bubbles and crashes.",
    },
    analogy: {
      fa: "مثل ایستادن در یک صف طولانی فقط چون بقیه ایستاده‌اند، بی‌آنکه بدانید آخر صف چه می‌فروشند.",
      en: "Joining a crowded queue simply because everyone else is rushing in.",
    },
    inConversation: {
      fa: "«در اوج رفتار گله‌ای، حتی سرمایه‌گذاران حرفه‌ای از ترس عقب‌ماندن از رقبا (Career Risk) حباب را می‌خرند.»",
      en: "“Herd mentality amplifies volatility because buyers rush in together at tops and flee together at bottoms.”",
    },
    related: ["FOMO (Fear of Missing Out)", "Market Bubble", "Greater Fool Theory"],
  },
  {
    term: "FOMO (Fear of Missing Out)",
    fa: "ترس از جاماندن (فومو)",
    category: "behavioral-finance",
    definition: {
      fa: "اضطراب شدید از دیدن سود سریع اطرافیان یا جهش یک دارایی که سرمایه‌گذار را وادار می‌کند بدون تحلیل و درست نزدیک قلهٔ قیمت وارد معامله شود.",
      en: "The emotional panic of watching others profit during a rally, pushing investors to abandon discipline and buy recklessly near the top.",
    },
    analogy: {
      fa: "پریدن روی قطاری که با سرعت بالا در حال عبور است فقط چون صدای خوشحالی مسافرانش را می‌شنوید.",
      en: "Chasing a train that has already left the station at full speed.",
    },
    inConversation: {
      fa: "«هیچ‌چیز به اندازهٔ دیدن ثروتمند شدن همسایه با یک دارایی پرحباب، قدرت تفکر منطقی را مختل نمی‌کند — این همان FOMO است.»",
      en: "“Having a written investment policy statement is the best shield against FOMO.”",
    },
    related: ["Herd Mentality", "Market Bubble", "Recency Bias"],
  },
  {
    term: "Sunk Cost Fallacy",
    fa: "مغالطهٔ هزینهٔ غرق‌شده",
    category: "behavioral-finance",
    definition: {
      fa: "ادامه دادن به یک سرمایه‌گذاری یا پروژهٔ شکست‌خورده صرفاً به‌خاطر پول و زمانی که قبلاً خرجش کرده‌اید و دیگر قابل برگشت نیست، به‌جای نگاه به آینده.",
      en: "Continuing to pour money or time into a failing investment simply because of past costs that cannot be recovered, rather than evaluating future prospects.",
    },
    analogy: {
      fa: "مثل ماندن تا آخر یک فیلم بسیار بد در سینما فقط چون پول بلیتش را داده‌اید — پول بلیت که رفته، حداقل دو ساعت وقتتان را نجات دهید!",
      en: "Sitting through a miserable movie just because you already paid for the ticket.",
    },
    inConversation: {
      fa: "«از خودت بپرس: اگر امروز همین مقدار پول نقد دستم بود، آیا این سهم را می‌خریدم؟ اگر نه، دچار Sunk Cost Fallacy شده‌ای.»",
      en: "“Ask whether you would buy this position fresh with cash today — if not, don't let sunk costs trap you.”",
    },
    related: ["Anchoring Bias", "Loss Aversion", "Opportunity Cost"],
  },
  {
    term: "Overconfidence Bias",
    fa: "سوگیری بیش‌اطمینانی",
    category: "behavioral-finance",
    definition: {
      fa: "دست‌بالا گرفتن دانش، دقت پیش‌بینی و مهارت زمان‌بندی بازار خود؛ پژوهش‌های تجربی (باربر و اودین) نشان داده‌اند معامله‌گران بیش‌اطمینان که زیاد خریدوفروش می‌کنند، پایین‌ترین بازده خالص را دارند.",
      en: "Overestimating one's ability to predict markets or pick winners — empirical studies show overconfident investors trade too frequently and underperform passive benchmarks.",
    },
    analogy: {
      fa: "مثل نظرسنجی رانندگی که در آن ۸۰ درصد رانندگان معتقدند از میانگین بهتر رانندگی می‌کنند!",
      en: "Like surveys where 80% of drivers rate themselves above average — leading to excessive trading and under-diversification.",
    },
    inConversation: {
      fa: "«دو سود شانسی در بازار صعودی اغلب باعث Overconfidence Bias و گرفتن اهرم خطرناک در معاملهٔ سوم می‌شود.»",
      en: "“Never confuse a roaring bull market with personal investing genius.”",
    },
    related: ["Confirmation Bias", "Survivorship Bias", "Index Fund"],
  },
  {
    term: "Disposition Effect",
    fa: "اثر تمایل (فروش زودهنگام برنده‌ها و نگهداشتن بازنده‌ها)",
    category: "behavioral-finance",
    spotlight: "niche",
    definition: {
      fa: "الگوی رفتاری مستند در بازار که سرمایه‌گذاران سهامِ در سود را خیلی زود می‌فروشند تا حس برنده بودن را قفل کنند، اما سهامِ در زیان را سال‌ها نگه می‌دارند تا مجبور به پذیرش شکست نشوند.",
      en: "The documented tendency to sell winning stocks too early (to lock in pride) while stubbornly clinging to losing stocks too long (to avoid realizing regret).",
    },
    analogy: {
      fa: "پیتر لینچ آن را «چیدن گل‌ها و آب دادن به علف‌های هرز باغچه» می‌نامید!",
      en: "Peter Lynch famously called it 'pulling out the flowers and watering the weeds.'",
    },
    inConversation: {
      fa: "«اثر Disposition دقیقاً برعکس قانون طلایی مدیریت سبد (اجازه به رشد برنده‌ها و قطع به‌موقع خطاها) عمل می‌کند.»",
      en: "“The disposition effect hurts both pre-tax returns and tax-loss harvesting efficiency.”",
    },
    related: ["Loss Aversion", "Anchoring Bias", "Sunk Cost Fallacy"],
  },
  {
    term: "Recency Bias",
    fa: "سوگیری تازگی (تعمیم گذشتهٔ نزدیک به ابد)",
    category: "behavioral-finance",
    definition: {
      fa: "وزن دادن افراطی به اتفاقات چند ماه یا چند سال اخیر و تصور اینکه روند فعلی (رشد بی‌پایان یا رکود دائمی) تا ابد ادامه خواهد داشت.",
      en: "Overweighting recent market events and extrapolating the latest trend (boom or bust) indefinitely into the future.",
    },
    analogy: {
      fa: "مثل اینکه بعد از سه روز آفتابی در بهار تمام چترها و لباس‌های گرمتان را بفروشید.",
      en: "Throwing away your winter coat after one warm week in March.",
    },
    inConversation: {
      fa: "«سوگیری تازگی باعث می‌شود پس از ۵ سال رشد یک بخش خاص، همه فکر کنند آن بخش هرگز افت نمی‌کند.»",
      en: "“Recency bias tempts investors to pile into last decade's top-performing asset class right as cycles rotate.”",
    },
    related: ["FOMO (Fear of Missing Out)", "Market Bubble", "Rebalancing"],
  },
  {
    term: "Mental Accounting",
    fa: "حسابداری ذهنی",
    category: "behavioral-finance",
    spotlight: "niche",
    definition: {
      fa: "مفهوم برندهٔ نوبل ریچارد تیلر: تفکیک غیرمنطقی پول در ذهن بر اساس منبع یا برچسبش (مثلاً بی‌محابا خرج کردن «پاداش» یا «سود بازار» در حالی که پول کاملاً تعویض‌پذیر / Fungible است).",
      en: "Richard Thaler's Nobel concept: treating identical dollars differently depending on where they came from (e.g., gambling recklessly with 'house money' or a tax refund while hoarding salary).",
    },
    analogy: {
      fa: "یک میلیون تومانِ جایزه دقیقاً همان ارزش یک میلیون تومانِ حقوق ماهانه را دارد، اما ذهن آن‌ها را در دو کشوی جدا با قوانین متفاوت می‌گذارد.",
      en: "A dollar won in the market spends identically to a dollar earned from wages — yet people gamble with 'profit' far more loosely.",
    },
    inConversation: {
      fa: "«حسابداری ذهنی اگر آگاهانه و مثبت استفاده شود (مثل جدا کردن حساب صندوق اضطراری) حتی می‌تواند به پس‌انداز کمک کند.»",
      en: "“Beware the house-money effect — mental accounting makes traders risk hard-won profits recklessly.”",
    },
    related: ["Nudge Theory", "Sinking Fund", "Loss Aversion"],
  },
  {
    term: "Survivorship Bias",
    fa: "سوگیری بازماندگان",
    category: "behavioral-finance",
    spotlight: "niche",
    definition: {
      fa: "خطای منطقی تمرکز صرف روی صندوق‌ها، سهام‌ها یا معامله‌گران «موفقِ باقی‌مانده» و ندیدن صدها صندوق شکست‌خورده و بسته‌شده که از آمارها حذف شده‌اند.",
      en: "Distorting conclusions by looking only at winning funds, stocks, or founders that survived while ignoring the graveyard of failed ones erased from databases.",
    },
    analogy: {
      fa: "مثل قضاوت دربارهٔ ایمنی پرواز فقط با دیدن هواپیماهایی که سالم به فرودگاه برگشته‌اند.",
      en: "Judging stock-picking odds solely by interviewing lottery winners while ignoring millions of losing tickets.",
    },
    inConversation: {
      fa: "«میانگین بازده صندوق‌های فعالِ باقی‌مانده همیشه به‌خاطر Survivorship Bias بهتر از واقعیت تاریخی دیده می‌شود.»",
      en: "“Always use survivorship-bias-free datasets when backtesting quantitative equity strategies.”",
    },
    related: ["Backtesting", "Overconfidence Bias", "Mutual Fund"],
  },
  {
    term: "Home Country Bias",
    fa: "سوگیری بازار داخلی",
    category: "behavioral-finance",
    spotlight: "niche",
    definition: {
      fa: "تمایل سرمایه‌گذاران سراسر جهان به نگهداری سهم نامتناسبی از دارایی در بازار کشور خودشان به‌خاطر حس آشنایی، در حالی که شغل و خانهٔ آن‌ها هم به همان اقتصاد وابسته است.",
      en: "The tendency to overweight domestic stocks out of familiarity even when your country is a small slice of global markets — doubling your exposure to local economic shocks.",
    },
    analogy: {
      fa: "وقتی حقوق، خانه و کل سبد سهام شما به یک کشور وابسته باشد، یک رکود محلی هم‌زمان به هر سه ضربه می‌زند.",
      en: "Holding 100% domestic stocks when your job and house already depend on the same domestic economy.",
    },
    inConversation: {
      fa: "«یک ETF سهام جهانی (Global Index) ساده‌ترین راه برای اصلاح Home Country Bias است.»",
      en: "“Global diversification helps cure home country bias without requiring complex stock picking.”",
    },
    related: ["Diversification", "Asset Allocation", "Exchange Rate"],
  },
  {
    term: "Greater Fool Theory",
    fa: "نظریهٔ احمق بزرگ‌تر",
    category: "behavioral-finance",
    definition: {
      fa: "خرید یک دارایی بی‌ارزش یا به‌شدت گران‌تر از ارزش ذاتی نه به امید سودآوری آن، بلکه صرفاً با این امید که فردا خریدار هیجانی دیگری حاضر شود آن را گران‌تر بخرد.",
      en: "Buying an wildly overpriced asset with no regard for intrinsic value solely hoping someone even more euphoric will pay more for it tomorrow.",
    },
    analogy: {
      fa: "مثل بازی صندلی داغ: تا وقتی موسیقی پخش می‌شود همه سود می‌کنند، اما به محض قطع موسیقی نفر آخر دستش روی دارایی بی‌ارزش می‌ماند.",
      en: "Financial musical chairs — fun until the music stops and no next buyer shows up.",
    },
    inConversation: {
      fa: "«وقتی تنها استدلال خرید یک دارایی این باشد که قیمتش دیروز دو برابر شده، وارد قلمرو Greater Fool Theory شده‌اید.»",
      en: "“Speculative manias from tulip bulbs to meme bubbles all run on the Greater Fool Theory.”",
    },
    related: ["Market Bubble", "Intrinsic Value", "Herd Mentality"],
  },
  {
    term: "Market Bubble",
    fa: "حباب قیمتی بازار",
    category: "behavioral-finance",
    definition: {
      fa: "چرخه‌ای که در آن قیمت یک طبقهٔ دارایی (سهام، ملک، کالا) بر پایهٔ اعتبار ارزان، داستان‌سرایی و رفتار گله‌ای به‌طور شدید و ناپایدار از ارزش ذاتی جدا می‌شود و در نهایت با افت تند تخلیه می‌گردد.",
      en: "A rapid, unsustainable surge in asset prices far beyond fundamental value driven by cheap credit, hype, and speculation — inevitably ending in a sharp bust.",
    },
    analogy: {
      fa: "مثل بادکنکی که هرچه بزرگ‌تر می‌شود زیبا و هیجان‌انگیزتر دیده می‌شود، اما به نقطهٔ ترکیدن نزدیک‌تر شده است.",
      en: "A balloon stretched far past elasticity: exciting while inflating, violent when a single pin hits.",
    },
    inConversation: {
      fa: "«جملهٔ خطرناک‌ترین حباب‌های تاریخ همیشه یکی بوده است: این بار فرق دارد (This time is different)!»",
      en: "“The Dot-Com boom of 2000 and the 2008 housing crash are textbook studies in credit-fueled market bubbles.”",
    },
    related: ["Greater Fool Theory", "Herd Mentality", "Intrinsic Value"],
  },
  {
    term: "Efficient Market Hypothesis (EMH)",
    fa: "فرضیهٔ بازار کارا (EMH)",
    category: "behavioral-finance",
    spotlight: "niche",
    definition: {
      fa: "نظریهٔ برندهٔ نوبل یوجین فاما که بیان می‌کند قیمت‌های بازار به‌سرعت تمام اطلاعات عمومی موجود را منعکس می‌کنند — به همین دلیل شکست دادن مداوم بازار با تحلیل اخبار عمومی بسیار دشوار است.",
      en: "Eugene Fama's Nobel theory arguing that market prices rapidly incorporate all publicly available information, making consistent outperformance via public news extraordinarily hard.",
    },
    analogy: {
      fa: "اگر اسکناس ۱۰۰ دلاری واقعی وسط پیاده‌رو افتاده بود، هزاران الگوریتم و معامله‌گر در میلی‌ثانیه آن را برداشته بودند.",
      en: "If a free $100 bill truly lay on the sidewalk, someone would have grabbed it milliseconds ago.",
    },
    inConversation: {
      fa: "«مالی رفتاری نشان می‌دهد بازار در کوتاه‌مدت می‌تواند تحت احساسات ناکارا شود، اما همچنان EMH بهترین دلیل برای محبوبیت صندوق‌های شاخصی است.»",
      en: "“Markets aren't perfectly efficient every minute, yet they are efficient enough that low-cost index funds beat most stock pickers.”",
    },
    related: ["Index Fund", "Arbitrage", "Alpha"],
  },
  {
    term: "Nudge Theory",
    fa: "نظریهٔ تلنگُر (معماری انتخاب مالی)",
    category: "behavioral-finance",
    spotlight: "niche",
    definition: {
      fa: "طراحی هوشمندانهٔ گزینه‌های پیش‌فرض بدون اجبار (مثل ثبت‌نام خودکار در صندوق بازنشستگی یا کسر خودکار ۱۰٪ حقوق در روز واریز) تا افراد به‌طور طبیعی تصمیم مالی سالم‌تری بگیرند.",
      en: "Designing smart defaults (like auto-enrolling employees in retirement savings or automatic monthly transfers) that guide better financial habits without restricting freedom of choice.",
    },
    analogy: {
      fa: "مثل گذاشتن میوه در ردیف جلوی یخچال و شیرینی در طبقهٔ آخر: کسی مانعت نمی‌شود، اما مسیر آسان‌ترین انتخاب دقیقاً سالم‌ترین انتخاب است.",
      en: "Making the healthy financial choice the effortless default instead of relying on daily willpower.",
    },
    inConversation: {
      fa: "«خودکارسازی خرید ماهانهٔ صندوق در روز واریز حقوق، یک Nudge شخصی بی‌نقص برای غلبه بر تنبلی و احساسات است.»",
      en: "“Auto-enrollment nudges boosted workplace retirement participation rates from under 50% to over 90%.”",
    },
    related: ["Mental Accounting", "Dollar-Cost Averaging (DCA)", "Loss Aversion"],
  },

  /* ────────────────────── FX, Commodities & Global Trade (16) ────────────────────── */
  {
    term: "Exchange Rate",
    fa: "نرخ ارز (برابری دو واحد پول)",
    category: "fx-commodities-trade",
    definition: {
      fa: "قیمت یک واحد پول بر حسب واحد پول دیگر (مثلاً EUR/USD = 1.10) که تحت تأثیر تفاوت نرخ بهره، تورم نسبی، تراز تجاری و جریان سرمایه میان کشورها مدام در حال تغییر است.",
      en: "The price of one currency expressed in another (e.g., EUR/USD = 1.10), driven by interest-rate differentials, relative inflation, trade flows, and capital movements.",
    },
    analogy: {
      fa: "مثل ترازوی زنده میان قدرت اقتصادی، تورم و نرخ بهرهٔ دو کشور.",
      en: "A live scoreboard comparing relative inflation, interest rates, and capital demand between two economies.",
    },
    inConversation: {
      fa: "«تقویت شدید دلار آمریکا معمولاً درآمد ارزی شرکت‌های چندملیتی آمریکایی را هنگام تبدیل به دلار کاهش می‌دهد.»",
      en: "“A rising domestic exchange rate makes imports cheaper but hurts export competitiveness.”",
    },
    related: ["Purchasing Power Parity (PPP)", "Carry Trade", "Bid-Ask Spread"],
  },
  {
    term: "Bid-Ask Spread",
    fa: "شکاف قیمت خرید و فروش (اسپرد)",
    category: "fx-commodities-trade",
    definition: {
      fa: "تفاوت میان بالاترین قیمتی که خریدار حاضر است بپردازد (Bid) و پایین‌ترین قیمتی که فروشنده حاضر است بفروشد (Ask) — هزینهٔ پنهان ورود و خروج فوری و بهترین معیار سنجش نقدشوندگی.",
      en: "The gap between the highest price buyers will pay (Bid) and the lowest price sellers will accept (Ask) — the hidden transaction cost of instant execution.",
    },
    analogy: {
      fa: "مثل تابلوی صرافی که قیمت خرید و فروش ارز را با کمی فاصله می‌نویسد: هرچه بازار عمیق‌تر و شلوغ‌تر باشد، این شکاف باریک‌تر است.",
      en: "The currency-exchange booth markup: razor-thin on major ETFs, wide and costly on illiquid small-caps.",
    },
    inConversation: {
      fa: "«در سهام کم‌معامله به‌جای سفارش بازار (Market Order) همیشه Limit Order بگذار تا در دام Bid-Ask Spread پهن نیفتی.»",
      en: "“Tight bid-ask spreads signal deep liquidity and active market makers.”",
    },
    related: ["Liquidity", "Order Book", "Market Maker"],
  },
  {
    term: "Carry Trade",
    fa: "معاملهٔ اختلاف نرخ بهره (کری ترید)",
    category: "fx-commodities-trade",
    spotlight: "niche",
    definition: {
      fa: "استراتژی ارزی نهادی که در آن معامله‌گر به ارز کشوری با نرخ بهرهٔ بسیار پایین (مثل ین ژاپن) وام می‌گیرد و آن را در اوراق یا دارایی‌های کشوری با نرخ بهرهٔ بالا (مثل دلار یا پزو) سرمایه‌گذاری می‌کند.",
      en: "Borrowing in a low-interest-rate funding currency (historically the Japanese yen) and investing in higher-yielding currencies or assets to pocket the interest spread.",
    },
    analogy: {
      fa: "مثل جمع کردن سکه جلوی بولدوزر: سال‌ها سود آرام و منظم می‌دهد، اما اگر ارزِ کم‌بهره ناگهان تقویت شود، بازشدن ناگهانی معاملات (Unwind) بازار جهانی را تکان می‌دهد.",
      en: "Picking up steady yield pennies until a sudden currency surge forces leveraged traders to unwind all at once.",
    },
    inConversation: {
      fa: "«افزایش غیرمنتظرهٔ نرخ بهرهٔ بانک مرکزی ژاپن باعث بازشدن سریع Yen Carry Trade و نوسان شدید بورس‌های جهان شد.»",
      en: "“When funding-currency rates jump, carry-trade unwinds trigger sharp global volatility.”",
    },
    related: ["Exchange Rate", "Policy Interest Rate", "Leverage"],
  },
  {
    term: "Currency Peg",
    fa: "میخ‌کوب ارزی (نرخ ارز ثابت)",
    category: "fx-commodities-trade",
    spotlight: "niche",
    definition: {
      fa: "سیاستی که در آن بانک مرکزی یک کشور نرخ پول ملی خود را روی عدد ثابتی نسبت به ارز مرجع (مثل دلار آمریکا در امارات و هنگ‌کنگ) قفل می‌کند و با ذخایر ارزی از آن دفاع می‌نماید.",
      en: "A monetary regime fixing a nation's currency at a set exchange rate against a major anchor currency (like the Hong Kong dollar or UAE dirham pegged to the USD).",
    },
    analogy: {
      fa: "بستن قایق خود به کشتی بزرگ‌تر برای ثبات در تجارت — اما به قیمت از دست دادن استقلال تعیین نرخ بهرهٔ داخلی!",
      en: "Tying your boat to a giant ship for calm trade, at the cost of importing that ship's monetary policy.",
    },
    inConversation: {
      fa: "«نگه‌داشتن Currency Peg در کشوری با تورم بالا بدون ذخایر ارزی عظیم در نهایت به شکست ناگهانی و جهش ارزی منجر می‌شود.»",
      en: "“Defending an overvalued currency peg drains central bank foreign reserves rapidly.”",
    },
    related: ["Devaluation", "Reserve Currency", "Central Bank"],
  },
  {
    term: "Devaluation",
    fa: "کاهش عمدی ارزش پول ملی",
    category: "fx-commodities-trade",
    definition: {
      fa: "کاهش رسمی نرخ برابری پول ملی در نظام نرخ ارز ثابت توسط دولت یا بانک مرکزی (در نظام شناور به آن Depreciation می‌گویند) تا صادرات ارزان‌تر و واردات گران‌تر شود.",
      en: "A deliberate downward adjustment of a country's fixed exchange rate by authorities (whereas Depreciation happens in floating markets) to boost exports and curb import deficits.",
    },
    analogy: {
      fa: "حراج کردن قیمت کالاهای کشور برای مشتریان خارجی — که البته هم‌زمان کالاهای وارداتی را برای مردم داخل گران‌تر می‌کند.",
      en: "Putting a nation's exports on sale for foreign buyers while making foreign imports pricier at home.",
    },
    inConversation: {
      fa: "«کاهش ارزش پول ملی کوتاه‌مدت به نفع صادرکنندگان است اما اگر جایگزین داخلی نباشد به تورم وارداتی دامن می‌زند.»",
      en: "“Competitive devaluations can spark trade friction and domestic inflation.”",
    },
    related: ["Currency Peg", "Exchange Rate", "Current Account"],
  },
  {
    term: "Reserve Currency",
    fa: "ارز ذخیرهٔ جهانی",
    category: "fx-commodities-trade",
    definition: {
      fa: "ارزهای معتبر و با نقدشوندگی بالا (در رأس آن‌ها دلار آمریکا، سپس یورو، ین و پوند) که بانک‌های مرکزی جهان به‌عنوان پشتوانهٔ ارزی نگه می‌دارند و تجارت نفت و کالاها با آن‌ها قیمت‌گذاری می‌شود.",
      en: "A widely trusted, liquid currency (led by the US Dollar, followed by the Euro, Yen, and Pound) held by global central banks in foreign reserves and used to invoice world trade.",
    },
    analogy: {
      fa: "مثل «زبان انگلیسی» در دنیای تجارت و بانکداری بین‌المللی که تقریباً همه آن را می‌پذیرند.",
      en: "The shared international trade language of central banks and commodity markets.",
    },
    inConversation: {
      fa: "«جایگاه دلار به‌عنوان Reserve Currency اصلی جهان، تقاضای مداوم جهانی برای اوراق خزانهٔ آمریکا ایجاد می‌کند.»",
      en: "“Deep, open bond markets and rule of law are prerequisites for achieving reserve-currency status.”",
    },
    related: ["Special Drawing Rights (SDR)", "Petrodollar", "Gold Standard"],
  },
  {
    term: "Spot Price",
    fa: "قیمت نقدی (اسپات)",
    category: "fx-commodities-trade",
    definition: {
      fa: "قیمت لحظه‌ای بازار برای خریدوفروش و تحویل فوری یک کالا، ارز یا طلا در همین لحظه — در برابر قیمت قرارداد آتی (Futures Price) برای تحویل در ماه‌های آینده.",
      en: "The current market price for immediate purchase and delivery of a commodity, currency, or asset today — contrasted with forward or futures prices.",
    },
    analogy: {
      fa: "قیمت تحویل فوری طلا روی پیشخوان امروز، نه قیمت تحویل سه‌ماهه در بورس کالا.",
      en: "The 'pay now, take it home today' price.",
    },
    inConversation: {
      fa: "«تفاوت میان Spot Price و قیمت قرارداد آتی، ساختار بازار را به Contango یا Backwardation تقسیم می‌کند.»",
      en: "“Spot prices and futures prices always converge on the contract's delivery date.”",
    },
    related: ["Contango", "Backwardation", "Futures Contract"],
  },
  {
    term: "Contango",
    fa: "کونتانگو (گرانی قرارداد آتی نسبت به نقدی)",
    category: "fx-commodities-trade",
    spotlight: "niche",
    definition: {
      fa: "وضعیت رایج در بازار کالاها که قیمت قراردادهای آتیِ ماه‌های آینده بالاتر از قیمت نقدی امروز (Spot) است (به‌خاطر هزینهٔ انبارداری، بیمه و نرخ بهره)؛ برای ETFهای کالایی که قرارداد تمدید می‌کنند هزینهٔ پنهان (Roll Drag) می‌سازد.",
      en: "A commodity market state where futures prices trade above the current spot price (reflecting storage, insurance, and financing costs) — creating a hidden roll-cost drag on futures-based ETFs.",
    },
    analogy: {
      fa: "نگهداری نفت در تانکر برای ۶ ماه آینده خرج دارد، پس نفتِ تحویل ۶ ماه بعد گران‌تر از امروز است.",
      en: "Paying extra for future oil delivery to cover storage tanks and financing.",
    },
    inConversation: {
      fa: "«به‌خاطر Contango شدید، گاهی قیمت نفت بالا می‌رود اما ETFهای مبتنی بر قرارداد آتی نفت عقب می‌مانند.»",
      en: "“Steep contango erodes returns when commodity funds repeatedly sell cheaper expiring contracts to buy pricier next-month ones.”",
    },
    related: ["Backwardation", "Spot Price", "Futures Contract"],
  },
  {
    term: "Backwardation",
    fa: "بکواردیشن (گرانی تحویل فوری نسبت به آتی)",
    category: "fx-commodities-trade",
    spotlight: "niche",
    definition: {
      fa: "حالت معکوس کونتانگو که در آن به‌دلیل کمبود شدید عرضهٔ فوری (مثلاً نفت، مس یا غلات)، قیمت نقدی امروز بالاتر از قیمت قراردادهای آتیِ ماه‌های آینده معامله می‌شود.",
      en: "When tight immediate supply pushes the current spot price above future-dated futures prices — signaling urgent physical shortage and generating positive roll yield.",
    },
    analogy: {
      fa: "وقتی وسط زمستان انبار گاز خالی است، پالایشگاه حاضر است برای تحویل همین امروز پول بیشتری بدهد تا برای تحویل تابستان آینده.",
      en: "Paying a premium for immediate delivery during a supply squeeze because you need the raw material today, not next season.",
    },
    inConversation: {
      fa: "«عمیق شدن Backwardation در بازار نفت نشانهٔ قطعی کمبود فیزیکی در کوتاه‌مدت است.»",
      en: "“Commodity traders love backwardation because rolling futures contracts forward generates positive carry.”",
    },
    related: ["Contango", "Spot Price", "Brent vs WTI Crude"],
  },
  {
    term: "Brent vs WTI Crude",
    fa: "نفت برنت در برابر نفت وست تگزاس (WTI)",
    category: "fx-commodities-trade",
    definition: {
      fa: "دو شاخص اصلی قیمت‌گذاری نفت خام جهان: برنت (استخراجی دریای شمال و قابل حمل دریایی — معیار دوسوم تجارت جهانی نفت) و WTI (نفت سبک داخلی آمریکا با تحویل در اوکلاهما).",
      en: "The two global crude-oil benchmarks: Brent (North Sea seaborne crude pricing ~two-thirds of global oil) and WTI (light sweet US inland crude delivered at Cushing, Oklahoma).",
    },
    analogy: {
      fa: "برنت مثل قیمت جهانی بنادر روی آب است و WTI قیمت داخلی بازار آمریکای شمالی.",
      en: "Brent is the global seaborne benchmark; WTI reflects North American pipeline supply and demand.",
    },
    inConversation: {
      fa: "«در آوریل ۲۰۲۰ چون مخازن داخلی اوکلاهما پر شد، قیمت قرارداد WTI لحظه‌ای منفی شد اما برنت دریایی مثبت ماند.»",
      en: "“Seaborne transport flexibility explains why Brent and WTI spreads widen when US pipelines congest.”",
    },
    related: ["Spot Price", "Backwardation", "Petrodollar"],
  },
  {
    term: "Gold Standard",
    fa: "استاندارد طلا (پشتوانهٔ طلای پول)",
    category: "fx-commodities-trade",
    definition: {
      fa: "نظام پولی تاریخی (تا پایان برتون وودز در ۱۹۷۱) که در آن ارزش پول ملی مستقیماً به مقدار ثابتی طلا گره خورده بود و دولت‌ها نمی‌توانستند بی‌حدوحصر پول بدون پشتوانه چاپ کنند.",
      en: "A historical monetary system (ended with Bretton Woods in 1971) tying currency value directly to a fixed weight of gold — curbing inflation but limiting crisis stimulus.",
    },
    analogy: {
      fa: "مثل رسید امانت طلا در بانک: ثبات قیمت بلندمدت عالی داشت، اما در رکودهای بزرگ دست بانک مرکزی را برای نجات اقتصاد می‌بست.",
      en: "An iron discipline against money printing that also prevented central banks from cushioning severe depressions.",
    },
    inConversation: {
      fa: "«پس از ۱۹۷۱ دنیای اقتصاد کاملاً وارد عصر پول بی‌پشتوانهٔ اعتباری (Fiat Money) شد که اعتبارش بر پایهٔ قدرت اقتصاد و اعتماد به بانک مرکزی است.»",
      en: "“Moving off the gold standard gave central banks crisis flexibility at the cost of persistent long-run inflation.”",
    },
    related: ["Reserve Currency", "Money Supply (M2)", "Central Bank"],
  },
  {
    term: "Tariff",
    fa: "تعرفهٔ گمرکی",
    category: "fx-commodities-trade",
    definition: {
      fa: "مالیاتی که دولت روی کالاهای وارداتی وضع می‌کند تا از تولیدکنندگان داخلی حمایت کند یا درآمد گمرکی بسازد؛ اما معمولاً بخش بزرگی از هزینهٔ آن به مصرف‌کنندهٔ داخلی منتقل می‌شود و ممکن است به جنگ تجاری بینجامد.",
      en: "A tax imposed by a government on imported goods to shield domestic industries or raise revenue — often raising consumer prices and provoking retaliatory trade barriers.",
    },
    analogy: {
      fa: "مثل عوارض ورودی روی کالاهای رقیب خارجی در مرز کشور.",
      en: "A border toll paid by importers that frequently flows through into retail prices.",
    },
    inConversation: {
      fa: "«افزایش ناگهانی تعرفه‌ها می‌تواند زنجیرهٔ تأمین جهانی را مختل کرده و به تورم کالاها دامن بزند.»",
      en: "“Higher tariffs on intermediate parts raise production costs for domestic manufacturers too.”",
    },
    related: ["Terms of Trade", "Current Account", "CPI (Consumer Price Index)"],
  },
  {
    term: "Current Account",
    fa: "حساب جاری تراز پرداخت‌ها",
    category: "fx-commodities-trade",
    definition: {
      fa: "بخشی از تراز پرداخت‌های یک کشور که خالص صادرات منهای واردات کالاها و خدمات، به‌علاوهٔ درآمدهای سرمایه‌گذاری خارجی و حواله‌ها را ثبت می‌کند — مازاد یعنی کشور بیش از مصرفش صادر می‌کند.",
      en: "Tracks a nation's net trade in goods and services plus net cross-border investment income and transfers — a surplus means the country is a net lender to the world.",
    },
    analogy: {
      fa: "مثل تراز دخل‌وخرج روزمرهٔ یک کشور در دادوستد با دنیا (جدا از وام‌گرفتن و فروش دارایی).",
      en: "A country's international income-and-spending tally before borrowing or selling assets.",
    },
    inConversation: {
      fa: "«آلمان، ژاپن و سنگاپور سال‌ها مازاد حساب جاری داشته‌اند، در حالی که آمریکا به‌دلیل مصرف بالا کسری حساب جاری دارد.»",
      en: "“Persistent twin deficits — both fiscal and current account — often put pressure on a nation's currency.”",
    },
    related: ["Balance of Payments", "Terms of Trade", "Exchange Rate"],
  },
  {
    term: "Terms of Trade",
    fa: "رابطهٔ مبادلهٔ تجاری",
    category: "fx-commodities-trade",
    spotlight: "niche",
    definition: {
      fa: "نسبت میانگین قیمت کالاهای صادراتی یک کشور به میانگین قیمت کالاهای وارداتی آن؛ بهبود رابطهٔ مبادله یعنی کشور با همان حجم صادرات می‌تواند کالاهای وارداتی بیشتری بخرد.",
      en: "The ratio of a country's average export prices to its average import prices — improving terms of trade raise national purchasing power automatically.",
    },
    analogy: {
      fa: "اگر باغداری سیب می‌فروشد و نان می‌خرد، وقتی قیمت سیب دو برابر و قیمت نان ثابت بماند، رابطهٔ مبادله به سود او چرخیده است.",
      en: "How many imported goods one unit of your country's exports can buy on world markets.",
    },
    inConversation: {
      fa: "«جهش قیمت مس و سنگ‌آهن، رابطهٔ مبادلهٔ استرالیا و شیلی را به‌شدت تقویت می‌کند.»",
      en: "“Commodity-exporting currencies track swings in their national terms of trade closely.”",
    },
    related: ["Current Account", "Dutch Disease", "Tariff"],
  },
  {
    term: "Dutch Disease",
    fa: "بیماری هلندی",
    category: "fx-commodities-trade",
    spotlight: "niche",
    definition: {
      fa: "پدیدهٔ اقتصادی (نام‌گذاری‌شده پس از کشف گاز هلند در ۱۹۵۹) که در آن درآمدهای ناگهانی صادرات یک منبع طبیعی (نفت/گاز) پول ملی را بیش‌ازحد قوی می‌کند و باعث ورشکستگی بخش صنعت و کشاورزی صادراتی می‌شود.",
      en: "An economic paradox where a sudden natural-resource export boom (oil/gas) strengthens the domestic currency so sharply that traditional manufacturing and agriculture become uncompetitive.",
    },
    analogy: {
      fa: "مثل خانواده‌ای که ناگهان ارثی موقت می‌برد، همه کار و مهارتشان را رها می‌کنند و وقتی ارث تمام می‌شود دیگر شغلی نمانده است.",
      en: "A resource windfall that unintentionally starves the rest of the economy's productive industries.",
    },
    inConversation: {
      fa: "«نروژ با هدایت تمام درآمدهای نفتی به صندوق ثروت ملی (SWF) خارج از کشور، هوشمندانه جلوی بیماری هلندی را گرفت.»",
      en: "“Norway beat Dutch Disease by parking oil revenues abroad inside its Sovereign Wealth Fund.”",
    },
    related: ["Sovereign Wealth Fund (SWF)", "Terms of Trade", "Exchange Rate"],
  },
  {
    term: "Petrodollar",
    fa: "پترودلار (دلارهای نفتی)",
    category: "fx-commodities-trade",
    spotlight: "niche",
    definition: {
      fa: "دلارهای آمریکایی حاصل از فروش نفت خام در بازارهای جهانی که کشورهای صادرکنندهٔ نفت دریافت کرده و بخش بزرگی از آن را دوباره در اوراق خزانه و دارایی‌های دلاری سرمایه‌گذاری می‌کنند (Petrodollar Recycling).",
      en: "US dollars earned by oil-exporting nations from global crude sales — historically recycled back into US Treasuries and international dollar markets.",
    },
    analogy: {
      fa: "چرخه‌ای که باعث می‌شود معاملهٔ جهانی نفت به‌طور مداوم تقاضای جهانی برای دلار را زنده نگه دارد.",
      en: "The global recycling loop connecting oil exports directly to demand for dollar assets.",
    },
    inConversation: {
      fa: "«ارز پترودلار در دههٔ ۱۹۷۰ پس از پایان استاندارد طلا نقش کلیدی در تثبیت جایگاه جهانی دلار داشت.»",
      en: "“Petrodollar recycling helped anchor global dollar demand throughout the late 20th century.”",
    },
    related: ["Reserve Currency", "Brent vs WTI Crude", "Sovereign Wealth Fund (SWF)"],
  },
];
