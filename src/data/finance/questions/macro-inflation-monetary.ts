import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Finance Questions Track 4/8: Macroeconomics, Inflation & Central Banks (15 Qs: 5/5/5).
 * Consumed by: src/data/finance/questions/index.ts & /domains/finance/questions/macro-inflation-monetary.
 */
export const macroInflationMonetaryTrack: InterviewField = {
  slug: "macro-inflation-monetary",
  title: {
    fa: "اقتصاد کلان، تورم، نرخ بهره و بانک مرکزی",
    en: "Macroeconomics, Inflation & Central Banks",
  },
  description: {
    fa: "۱۵ پرسش روشنگر دربارهٔ سازوکار افزایش نرخ بهره، CPI و تورم هسته، رکود تورمی، QE/QT، نرخ ارز و بدهی حاکمیتی.",
    en: "15 illuminating questions on rate hikes, CPI vs Core Inflation, deflation, stagflation, QE/QT, FX regimes, and sovereign debt.",
  },
  icon: "landmark",
  accent: "sky",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "fin-mac-01",
      difficulty: "junior",
      tags: ["Central Bank", "Policy Rate"],
      question: {
        fa: "وقتی بانک مرکزی نرخ بهره را بالا می‌برد، دقیقاً چطور باعث مهار تورم می‌شود؟",
        en: "When a Central Bank raises interest rates, how does that actually cool down inflation?",
      },
      quickAnswer: {
        fa: "بالا رفتن نرخ پایه مثل گران‌کردن قیمت پول است: سود سپرده جذاب‌تر و اقساط وام مسکن، خودرو و وام شرکت‌ها گران‌تر می‌شود؛ در نتیجه خانوارها و شرکت‌ها کمتر خرج و سرمایه‌گذاری می‌کنند، تقاضای کل آرام می‌گیرد و فشار افزایش قیمت‌ها فروکش می‌کند.",
        en: "Higher policy rates raise the cost of borrowing and boost the reward for saving: mortgages, business loans, and credit tighten, cooling total spending and easing upward pressure on prices.",
      },
      steps: [
        {
          title: { fa: "کانال انتقال سیاست پولی", en: "Monetary transmission chain" },
          detail: {
            fa: "نرخ پایه ← نرخ بین‌بانکی و وام‌ها ← کاهش تقاضای مصرفی و سرمایه‌گذاری ← کاهش فشار تورمی (معمولاً با تأخیر ۹ تا ۱۸ ماه).",
            en: "Policy rate → bank credit & mortgages → slower spending & hiring → cooler inflation (with a 9–18 month lag).",
          },
        },
      ],
      visual: "central-bank-transmission",
      vocab: ["Central Bank", "Policy Interest Rate", "Monetary Policy"],
    },
    {
      id: "fin-mac-02",
      difficulty: "junior",
      tags: ["Monetary", "Fiscal"],
      question: {
        fa: "تفاوت «سیاست پولی» (Monetary Policy) با «سیاست مالی» (Fiscal Policy) چیست و چه کسی هر کدام را کنترل می‌کند؟",
        en: "What is the difference between Monetary Policy and Fiscal Policy, and who controls each?",
      },
      quickAnswer: {
        fa: "سیاست پولی ابزار «بانک مرکزی» است (نرخ بهره، عرضهٔ پول و QE/QT)؛ سیاست مالی ابزار «دولت و مجلس» است (بودجهٔ عمومی، مخارج زیرساختی، یارانه‌ها و مالیات‌ها).",
        en: "Monetary Policy is run by the Central Bank (interest rates, money supply, QE/QT); Fiscal Policy is set by the government and legislature (taxation, public spending, and budget deficits).",
      },
      steps: [
        {
          title: { fa: "وقتی این دو در خلاف جهت هم کار کنند", en: "When they pull in opposite directions" },
          detail: {
            fa: "اگر دولت هم‌زمان با افزایش نرخ بهرهٔ بانک مرکزی کسری بودجهٔ عظیم بسازد، مهار تورم بسیار سخت‌تر و نرخ بهره برای مدت طولانی‌تری بالا می‌ماند.",
            en: "Heavy fiscal stimulus during central bank rate hikes forces interest rates higher for longer.",
          },
        },
      ],
      vocab: ["Monetary Policy", "Fiscal Policy", "Central Bank"],
    },
    {
      id: "fin-mac-03",
      difficulty: "junior",
      tags: ["CPI", "Core Inflation"],
      question: {
        fa: "چرا بانک‌های مرکزی به «تورم هسته» (Core Inflation) بیشتر از تورم کل (Headline CPI) توجه می‌کنند؟",
        en: "Why do central banks focus more closely on Core Inflation than Headline CPI?",
      },
      quickAnswer: {
        fa: "چون تورم هسته قیمت‌های پرنوسان «غذا و انرژی» (که تحت تأثیر آب‌وهوا یا تنش‌های کوتاه‌مدت نفتی بالا و پایین می‌روند) را حذف می‌کند تا بانک مرکزی بفهمد آیا تورم در دستمزدها، اجاره و خدمات واقعاً ریشه دوانده است یا نه.",
        en: "Core Inflation strips out volatile food and energy swings caused by weather or oil shocks, revealing whether underlying inflation is becoming entrenched in wages, rent, and services.",
      },
      steps: [
        {
          title: { fa: "بانک مرکزی نمی‌تواند با نرخ بهره نفت استخراج کند", en: "Rates cannot drill oil or grow wheat" },
          detail: {
            fa: "سیاست پولی روی تقاضای کل و خدمات اثر می‌گذارد نه روی خشکسالی فصلی؛ به همین دلیل Core CPI قطب‌نمای اصلی آن‌هاست.",
            en: "Interest rates steer aggregate demand and services prices, not temporary harvest shocks.",
          },
        },
      ],
      vocab: ["CPI (Consumer Price Index)", "Core Inflation", "Policy Interest Rate"],
    },
    {
      id: "fin-mac-04",
      difficulty: "junior",
      tags: ["Deflation", "Inflation"],
      question: {
        fa: "اگر گرانی بد است، پس چرا اقتصاددان‌ها از «تورم منفی» (Deflation / ارزان‌شدن عمومی قیمت‌ها) این‌قدر می‌ترسند؟",
        en: "If rising prices hurt households, why are economists so terrified of Deflation (falling general prices)?",
      },
      quickAnswer: {
        fa: "چون اگر مردم باور کنند کالاها و خانه‌ها ماه بعد ارزان‌تر می‌شوند، خرید را عقب می‌اندازند؛ فروش شرکت‌ها قفل می‌شود، کارخانه‌ها نیرو تعدیل می‌کنند، درآمدها کم می‌شود اما مبلغ اسمی وام‌ها ثابت می‌ماند — چرخه‌ای مخرب به نام «مارپیچ ضدتورمی».",
        en: "When people expect cheaper prices tomorrow, they postpone spending; corporate revenues collapse, layoffs spike, and the real burden of fixed debts grows heavier — creating a self-reinforcing deflationary spiral.",
      },
      steps: [
        {
          title: { fa: "چرا هدف جهانی حدود ۲٪ تورم است؟", en: "Why the ~2% inflation target exists" },
          detail: {
            fa: "تورم ملایم ۲ درصدی مثل روغن موتور اقتصاد است: به اندازهٔ کافی کوچک است که ثبات بماند و به اندازهٔ کافی حاشیهٔ امن دارد که اقتصاد در رکود به دام Deflation نیفتد.",
            en: "A steady ~2% target keeps prices predictable while maintaining a safety buffer away from deflation.",
          },
        },
      ],
      vocab: ["Deflation", "Recession", "CPI (Consumer Price Index)"],
    },
    {
      id: "fin-mac-05",
      difficulty: "junior",
      tags: ["GDP", "PPP"],
      question: {
        fa: "تفاوت GDP اسمی (Nominal) با GDP واقعی (Real) و GDP بر حسب برابری قدرت خرید (PPP) چیست؟",
        en: "What is the difference between Nominal GDP, Real GDP, and PPP-adjusted GDP?",
      },
      quickAnswer: {
        fa: "GDP اسمی ارزش تولید به قیمت‌های جاری است (که با تورم باد می‌کند)؛ GDP واقعی اثر تورم را حذف می‌کند تا رشد واقعی مقدار کالا و خدمات دیده شود؛ و PPP تفاوت هزینهٔ زندگی کشورها را تعدیل می‌کند تا سطح رفاه واقعی قابل مقایسه شود.",
        en: "Nominal GDP uses current prices (inflated by price rises); Real GDP removes inflation to track true volume growth; PPP adjusts for local living costs so countries' real output can be compared fairly.",
      },
      steps: [
        {
          title: { fa: "کدام‌یک برای کدام مقایسه؟", en: "Match the right metric to the question" },
          detail: {
            fa: "برای سنجش رشد سالانهٔ یک کشور از Real GDP، برای وزن تجاری بین‌المللی از Nominal، و برای مقایسهٔ قدرت خرید شهروندان از PPP استفاده کنید.",
            en: "Use Real GDP for domestic growth, Nominal for global trade weight, and PPP for living standards.",
          },
        },
      ],
      vocab: ["GDP (Gross Domestic Product)", "Purchasing Power Parity (PPP)", "Purchasing Power"],
    },

    /* ── Mid (5) ── */
    {
      id: "fin-mac-06",
      difficulty: "mid",
      tags: ["Yield Curve", "Recession"],
      question: {
        fa: "چرا «معکوس شدن منحنی بازده» (Inverted Yield Curve) یکی از معروف‌ترین هشدارهای رکود اقتصادی است؟",
        en: "Why is an Inverted Yield Curve one of the most closely watched recession warning signals?",
      },
      quickAnswer: {
        fa: "معکوس شدن یعنی سود اوراق ۲ ساله بالاتر از ۱۰ ساله رفته است: این اتفاق هم نشان می‌دهد بازار اوراق انتظار کندشدن اقتصاد و کاهش نرخ بهره در آینده را دارد، و هم خودش حاشیهٔ سود بانک‌ها (که کوتاه‌مدت قرض می‌گیرند و بلندمدت وام می‌دهند) را فشرده کرده و وام‌دهی را قفل می‌کند.",
        en: "When 2-year yields exceed 10-year yields, bond investors are pricing in future slowdown and rate cuts — and the inversion itself squeezes bank profitability (borrowing short, lending long), restricting credit.",
      },
      steps: [
        {
          title: { fa: "تأخیر زمانی سیگنال", en: "It is an early signal, not an instant switch" },
          detail: {
            fa: "به‌طور تاریخی رکود معمولاً نه در لحظهٔ معکوس شدن، بلکه ۶ تا ۱۸ ماه بعد و اغلب زمانی رخ می‌دهد که منحنی دوباره در حال عادی شدن (Un-inverting) است.",
            en: "Historically recessions begin 6–18 months after inversion, often just as the curve un-inverts ahead of rate cuts.",
          },
        },
      ],
      visual: "yield-curve",
      vocab: ["Inverted Yield Curve", "Yield Curve", "Recession"],
    },
    {
      id: "fin-mac-07",
      difficulty: "mid",
      tags: ["QE", "QT"],
      question: {
        fa: "تسهیل مقداری (QE) دقیقاً چه تفاوتی با «چاپ پول ساده برای خرج دولت» دارد و انقباض مقداری (QT) چگونه آن را برمی‌گرداند؟",
        en: "How does Quantitative Easing (QE) differ from simple government money printing, and how does QT unwind it?",
      },
      quickAnswer: {
        fa: "در QE بانک مرکزی به مردم پول نقد نمی‌دهد، بلکه با خلق ذخایر بانکی، اوراق قرضهٔ بلندمدت را از بانک‌ها می‌خرد (مبادلهٔ دارایی) تا نرخ بهرهٔ بلندمدت پایین بیاید و نقدینگی در سیستم مالی جریان پیدا کند؛ در QT بانک مرکزی اجازه می‌دهد اوراق سررسیدشده بدون جایگزینی خارج شوند تا نقدینگی مازاد جمع شود.",
        en: "QE swaps bank-held long-term bonds for central-bank reserves (lowering long-term yields and easing financial conditions rather than directly mailing cash), while QT lets maturing bonds roll off to drain reserves.",
      },
      steps: [
        {
          title: { fa: "اثر QE روی قیمت دارایی‌ها در برابر تورم کالاها", en: "Asset-price inflation vs consumer CPI" },
          detail: {
            fa: "اگر ذخایر بانکی در سیستم مالی بماند بیشتر قیمت سهام، اوراق و ملک را بالا می‌برد؛ اما وقتی همراه با سیاست مالی انبساطی (پرداخت مستقیم دولت) شود، به تورم مصرف‌کننده (CPI) نیز منتقل می‌شود.",
            en: "QE primarily boosts financial assets unless paired with heavy fiscal spending that puts cash directly into consumer hands.",
          },
        },
      ],
      vocab: ["Quantitative Easing (QE)", "Quantitative Tightening (QT)", "Money Supply (M2)"],
    },
    {
      id: "fin-mac-08",
      difficulty: "mid",
      tags: ["Stagflation", "Policy Dilemma"],
      question: {
        fa: "چرا رکود تورمی (Stagflation) سخت‌ترین کابوس برای هر بانک مرکزی است؟",
        en: "Why is Stagflation the single hardest dilemma a central bank can face?",
      },
      quickAnswer: {
        fa: "چون هر دو ابزار استاندارد بانک مرکزی با هم در تضادند: اگر نرخ بهره را برای مهار تورم بالا ببرد، رکود و بیکاری عمیق‌تر می‌شود؛ اگر نرخ بهره را برای نجات اشتغال پایین بیاورد، تورم از کنترل خارج می‌شود.",
        en: "Because the central bank's single rate lever pulls opposite ways: hiking rates to crush inflation deepens unemployment, while cutting rates to stimulate growth fuels runaway inflation.",
      },
      steps: [
        {
          title: { fa: "ریشهٔ رایج: شوک سمت عرضه (Supply Shock)", en: "Usually triggered by supply shocks" },
          detail: {
            fa: "جهش ناگهانی قیمت انرژی، تحریم، جنگ یا اختلال زنجیرهٔ تأمین هم‌زمان هزینه‌ها را بالا می‌برد و تولید را کم می‌کند — بنابراین راه‌حل پایدار علاوه بر انضباط پولی، رفع گلوگاه‌های عرضه است.",
            en: "Energy shocks and supply bottlenecks raise costs while shrinking output — demanding supply-side fixes alongside credible monetary policy.",
          },
        },
      ],
      vocab: ["Stagflation", "CPI (Consumer Price Index)", "Unemployment Rate"],
    },
    {
      id: "fin-mac-09",
      difficulty: "mid",
      tags: ["Currency Peg", "Impossible Trinity"],
      question: {
        fa: "چرا کشورها نمی‌توانند هم‌زمان نرخ ارز ثابت (Currency Peg)، جریان آزاد سرمایه و سیاست پولی مستقل داشته باشند؟",
        en: "Why can't a country simultaneously maintain a fixed Currency Peg, free capital flows, and independent interest rates?",
      },
      quickAnswer: {
        fa: "طبق اصل «سه‌گانهٔ ناممکن» (Mundell-Fleming Trilemma) در اقتصاد بین‌الملل، حداکثر دو مورد از این سه امکان‌پذیر است: اگر ارز را به دلار قفل کرده‌اید و سرمایه آزاد است، به محض اینکه نرخ بهره‌تان را پایین‌تر از فدرال رزرو بیاورید سرمایه خارج شده و ذخایر ارزی تخلیه می‌شود و میخ‌کوب می‌شکند.",
        en: "Under the Monetary Trilemma, you can pick at most two of three: with a USD peg and open capital markets, lowering domestic rates below US rates triggers immediate capital flight that breaks the peg.",
      },
      steps: [
        {
          title: { fa: "مثال واقعی: هنگ‌کنگ و امارات", en: "Real examples: Hong Kong & UAE" },
          detail: {
            fa: "بانک مرکزی امارات و هنگ‌کنگ هر بار فدرال رزرو نرخ بهره را تغییر می‌دهد، ظرف چند ساعت دقیقاً همان تغییر را اعمال می‌کنند تا میخ‌کوب ارزی حفظ شود.",
            en: "Both Hong Kong and the UAE mirror every Fed rate hike immediately to keep their USD pegs intact.",
          },
        },
      ],
      vocab: ["Currency Peg", "Devaluation", "Exchange Rate"],
    },
    {
      id: "fin-mac-10",
      difficulty: "mid",
      tags: ["Dutch Disease", "SWF"],
      question: {
        fa: "«بیماری هلندی» (Dutch Disease) چطور به اقتصادهای نفتی و معدنی ضربه می‌زند و نروژ چگونه آن را درمان کرد؟",
        en: "How does Dutch Disease harm resource-rich economies, and how did Norway successfully prevent it?",
      },
      quickAnswer: {
        fa: "ورود ناگهانی دلارهای نفتی یا گازی نرخ ارز داخلی را بیش‌ازحد قوی (ارزان‌شدن واردات) می‌کند، در نتیجه کارخانه‌ها و کشاورزی داخلی توان رقابت صادراتی را از دست می‌دهند و اقتصاد تک‌محصولی می‌شود؛ نروژ با ریختن درآمدهای نفتی به صندوق ثروت ملی (SWF) و سرمایه‌گذاری آن در خارج از کشور، جلوی تزریق مخربش به اقتصاد داخلی را گرفت.",
        en: "Sudden oil/gas export windfalls overvalue the local currency, crushing domestic manufacturing and agriculture; Norway prevented this by funneling oil revenues abroad into its Sovereign Wealth Fund and spending only ~3% of its returns yearly.",
      },
      steps: [
        {
          title: { fa: "انضباط مالی در کنار صندوق ثروت ملی", en: "Fiscal rule + global diversification" },
          detail: {
            fa: "قانون بودجهٔ نروژ اجازه می‌دهد دولت فقط حدود ۳٪ از بازده واقعی صندوق را سالانه خرج کند تا ثروت برای نسل‌های پس از نفت حفظ شود.",
            en: "Norway's fiscal rule caps annual budget withdrawals near the fund's ~3% real return.",
          },
        },
      ],
      vocab: ["Dutch Disease", "Sovereign Wealth Fund (SWF)", "Terms of Trade"],
    },

    /* ── Senior (5) ── */
    {
      id: "fin-mac-11",
      difficulty: "senior",
      tags: ["Sovereign Debt", "Original Sin"],
      question: {
        fa: "چرا یک کشور توسعه‌یافته با بدهی ۱۲۰٪ GDP به پول ملی ممکن است نکول نکند، اما یک اقتصاد نوظهور با بدهی ۵۰٪ GDP به دلار آمریکا دچار بحران ورشکستگی شود؟",
        en: "Why can a country with 120% Debt-to-GDP in its own currency avoid default, while an emerging economy with 50% Debt-to-GDP in USD falls into crisis?",
      },
      quickAnswer: {
        fa: "بدهی به ارز ملی را کشور همیشه از نظر فنی می‌تواند با مالیات یا کمک بانک مرکزی تسویه کند (هرچند ریسک تورم و افت ارز دارد)؛ اما برای بازپرداخت بدهی ارزی (پدیدهٔ «گناه نخستین» / Original Sin)، کشور باید ارز خارجی (دلار) از صادرات یا ذخایر بیاورد و با تقویت دلار بار بدهی ناگهان منفجر می‌شود.",
        en: "A sovereign borrowing in its own floating currency cannot be forced into technical insolvency (its risk is inflation/depreciation), whereas foreign-currency debt cannot be printed — a sudden currency drop immediately swells the real debt burden.",
      },
      steps: [
        {
          title: { fa: "بررسی نسبت ذخایر ارزی به بدهی کوتاه‌مدت خارجی", en: "Watch FX reserves vs short-term external debt" },
          detail: {
            fa: "تحلیلگران بدهی حاکمیتی همیشه سررسید بدهی دلاریِ ۱۲ ماه آینده را با ذخایر بانک مرکزی و تراز حساب جاری مقایسه می‌کنند.",
            en: "Sovereign analysts compare upcoming 12-month FX maturities against central bank reserves and the Current Account.",
          },
        },
      ],
      vocab: ["Sovereign Debt", "Balance of Payments", "Reserve Currency"],
    },
    {
      id: "fin-mac-12",
      difficulty: "senior",
      tags: ["Repo Rate", "Liquidity Plumbing"],
      question: {
        fa: "بازار «ریپو» (Repo Market) چیست و چرا اختلال یک‌روزه در آن می‌تواند کل سیستم بانکی جهان را یخ بزند؟",
        en: "What is the Repo Market, and why can even a one-day spike in overnight Repo Rates threaten global financial stability?",
      },
      quickAnswer: {
        fa: "ریپو لوله‌کشی تریلیون‌دلاری نقدینگی یک‌شبه است که در آن بانک‌ها و صندوق‌ها با وثیقه‌گذاشتن اوراق خزانه برای ۲۴ ساعت پول نقد قرض می‌گیرند؛ اگر اعتماد یا نقدینگی در ریپو قطع شود (مثل سپتامبر ۲۰۱۹ یا ۲۰۰۸)، بانک‌ها نمی‌توانند تعهدات صبح فردا را تسویه کنند و مجبور به فروش اضطراری دارایی‌ها می‌شوند.",
        en: "Repo is the multi-trillion-dollar overnight plumbing where banks pledge Treasuries as collateral for 24-hour cash funding; if repo freezes, institutions cannot roll daily obligations, forcing fire sales unless the central bank injects liquidity immediately.",
      },
      steps: [
        {
          title: { fa: "نقش بانک مرکزی در تنظیم نرخ ریپو", en: "Central bank standing repo facilities" },
          detail: {
            fa: "بانک‌های مرکزی مدرن با نرخ Reverse Repo و Standing Repo کریدور دقیق نرخ بهرهٔ کوتاه‌مدت را کنترل می‌کنند.",
            en: "Central banks use overnight repo and reverse-repo corridors to keep short-term rates anchored to policy targets.",
          },
        },
      ],
      vocab: ["Repo Rate", "Central Bank", "Liquidity"],
    },
    {
      id: "fin-mac-13",
      difficulty: "senior",
      tags: ["Carry Trade", "FX Unwind"],
      question: {
        fa: "«کری ترید» (Carry Trade) چگونه کار می‌کند و چرا باز شدن ناگهانی آن (Carry Unwind) حتی بازار سهام کشورهای دیگر را می‌ریزد؟",
        en: "How does a global FX Carry Trade operate, and why does a sudden Carry Unwind rattle stock markets worldwide?",
      },
      quickAnswer: {
        fa: "صندوق‌های اهرمی به ارزی با بهرهٔ نزدیک صفر (مثل ین ژاپن) وام می‌گیرند و آن را به دلار تبدیل کرده در سهام فناوری یا اوراق پربازده می‌گذارند؛ وقتی بانک مرکزی کشور ارزان‌بهره نرخ را بالا می‌برد و ارز آن ناگهان ۵٪ تقویت می‌شود، Margin Call معامله‌گران را مجبور می‌کند هم‌زمان سهام‌ها را بفروشند تا وام ین را پس بدهند.",
        en: "Leveraged funds borrow cheaply in low-rate currencies (like JPY) to invest in higher-yielding global equities or bonds; when the funding currency rallies sharply, margin calls force simultaneous liquidation of risk assets worldwide.",
      },
      steps: [
        {
          title: { fa: "اثر اهرم و همبستگی در لحظهٔ استرس", en: "Leverage spikes cross-asset correlation" },
          detail: {
            fa: "بازشدن کری ترید نشان می‌دهد چرا در اقتصاد متصل امروز، تصمیم بانک مرکزی توکیو می‌تواند ظرف چند ساعت بورس نیویورک و اروپا را تکان دهد.",
            en: "Carry unwinds demonstrate why a policy surprise in Tokyo can swiftly drive global equity sell-offs.",
          },
        },
      ],
      vocab: ["Carry Trade", "Exchange Rate", "Margin Call"],
    },
    {
      id: "fin-mac-14",
      difficulty: "senior",
      tags: ["Fiscal Dominance", "Inflation"],
      question: {
        fa: "مفهوم «سلطهٔ مالی» (Fiscal Dominance) چیست و چرا بزرگ‌ترین تهدید علیه استقلال بانک مرکزی محسوب می‌شود؟",
        en: "What is Fiscal Dominance, and why is it the ultimate threat to a central bank's inflation-fighting credibility?",
      },
      quickAnswer: {
        fa: "زمانی که بدهی و کسری بودجهٔ دولت آن‌قدر عظیم شود که بالا بردن نرخ بهره توسط بانک مرکزی هزینهٔ سود بدهی دولت را غیرقابل‌پرداخت کند، بانک مرکزی عملاً ناچار می‌شود برای جلوگیری از ورشکستگی دولت نرخ بهره را مصنوعی پایین نگه دارد یا بدهی دولت را بخرد — که به تورم مزمن منجر می‌شود.",
        en: "When public debt and deficits grow so large that hiking rates makes government interest payments unsustainable, the central bank feels forced to suppress rates or monetize deficits — sacrificing inflation control to keep the treasury solvent.",
      },
      steps: [
        {
          title: { fa: "علائم اولیه در بازار اوراق", en: "How bond markets signal Fiscal Dominance" },
          detail: {
            fa: "افزایش بازده اوراق بلندمدت هم‌زمان با کاهش ارزش پول ملی و رشد طلا، واکنش کلاسیک بازار به نگرانی از سلطهٔ مالی است.",
            en: "Steepening long-term bond yields alongside currency weakness and rising inflation breakevens signal fiscal-dominance worries.",
          },
        },
      ],
      vocab: ["Fiscal Policy", "Monetary Policy", "Sovereign Debt"],
    },
    {
      id: "fin-mac-15",
      difficulty: "senior",
      tags: ["Current Account", "Tariffs", "Global Trade"],
      question: {
        fa: "چرا وضع تعرفه‌های گمرکی (Tariffs) به‌تنهایی معمولاً نمی‌تواند کسری حساب جاری (Current Account Deficit) یک کشور را از بین ببرد؟",
        en: "Why do import Tariffs alone rarely eliminate a nation's Current Account Deficit?",
      },
      quickAnswer: {
        fa: "طبق اتحاد کلان حسابداری ملی، کسری حساب جاری دقیقاً برابر شکاف میان «پس‌انداز ملی و سرمایه‌گذاری داخلی» است: وقتی تعرفه واردات را کم می‌کند، معمولاً نرخ ارز کشور تقویت می‌شود که صادرات را هم گران و ضعیف می‌کند — مگر اینکه کسری بودجهٔ دولت یا الگوی پس‌انداز داخلی هم اصلاح شود.",
        en: "By national accounting identity, the Current Account equals National Savings minus Investment: tariffs reduce imports, which tends to strengthen the domestic currency and hurt exports in tandem unless domestic savings or fiscal deficits change.",
      },
      steps: [
        {
          title: { fa: "اثر زنجیرهٔ تأمین و تورم کالا", en: "Supply-chain cost pass-through" },
          detail: {
            fa: "تعرفه روی قطعات واسطه‌ای (مثل فولاد و تراشه) هزینهٔ تولید کارخانه‌های صادرکنندهٔ داخلی را هم بالا می‌برد و توان رقابتی آن‌ها را کاهش می‌دهد.",
            en: "Tariffs on intermediate inputs raise costs for domestic exporters as well as retail consumers.",
          },
        },
      ],
      vocab: ["Tariff", "Current Account", "Balance of Payments"],
    },
  ],
};
