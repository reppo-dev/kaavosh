import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Finance Questions Track 1/8: Personal Finance, Inflation & Long-Term Investing (15 Qs: 5/5/5).
 * Consumed by: src/data/finance/questions/index.ts & /domains/finance/questions/personal-finance-investing.
 */
export const personalFinanceInvestingTrack: InterviewField = {
  slug: "personal-finance-investing",
  title: {
    fa: "مالی شخصی، تورم و سرمایه‌گذاری بلندمدت",
    en: "Personal Finance, Inflation & Long-Term Investing",
  },
  description: {
    fa: "۱۵ پرسش واقعی دربارهٔ بهرهٔ مرکب، تورم، صندوق اضطراری، ETF، کارمزدها و برنامه‌ریزی استقلال مالی.",
    en: "15 real-world questions on compounding, inflation, emergency funds, index ETFs, fees, and financial independence.",
  },
  icon: "piggy-bank",
  accent: "emerald",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "fin-pf-01",
      difficulty: "junior",
      tags: ["Compounding", "Rule of 72"],
      question: {
        fa: "چرا «زود شروع کردن» با مبلغ کوچک در سرمایه‌گذاری اغلب از شروع ۱۰ سال دیرتر با مبلغ دو برابر جلو می‌زند؟",
        en: "Why does starting small in your 20s often beat investing twice as much a decade later?",
      },
      quickAnswer: {
        fa: "به‌خاطر ماهیت نمایی بهرهٔ مرکب: بیشترین بخش رشد ثروت در آخرین دوره‌های دوبرابرشدن اتفاق می‌افتد، و یک دهه زودتر یعنی یک دور دوبرابرشدن کاملِ اضافه روی کل سرمایه!",
        en: "Because compound interest is exponential: the largest dollar gains happen in the final doubling cycles, and starting ten years earlier adds an entire extra doubling on top of your whole balance.",
      },
      steps: [
        {
          title: { fa: "قانون ۷۲ را حساب کنید", en: "Apply the Rule of 72" },
          detail: {
            fa: "با بازده سالانهٔ ۸٪، پول تقریباً هر ۹ سال دو برابر می‌شود؛ پس شروع ۱۰ سال زودتر یعنی دو برابر شدن نهایی کل ثروت بدون واریز اضافه.",
            en: "At 8% annual return, money doubles roughly every 9 years — one extra decade effectively doubles the ending balance.",
          },
        },
        {
          title: { fa: "سود روی سود موتور اصلی است", en: "Returns eventually dwarf contributions" },
          detail: {
            fa: "بعد از سال پانزدهم، سود سالانهٔ خود سبد معمولاً از کل مبلغی که شما از حقوقتان واریز می‌کنید بزرگ‌تر می‌شود.",
            en: "Past year 15, annual investment growth typically exceeds what you contribute from salary.",
          },
        },
      ],
      visual: "compound-interest",
      vocab: ["Compound Interest", "Rule of 72", "Opportunity Cost"],
    },
    {
      id: "fin-pf-02",
      difficulty: "junior",
      tags: ["Emergency Fund", "Liquidity"],
      question: {
        fa: "چرا قبل از خرید سهام یا طلا باید اول صندوق اضطراری نقد داشته باشیم؟",
        en: "Why should you build a liquid emergency fund before investing in stocks or volatile assets?",
      },
      quickAnswer: {
        fa: "صندوق اضطراری بیمه‌ای در برابر «فروش اجباری در کف بازار» است: وقتی شغل یا هزینهٔ غیرمنتظره‌ای پیش می‌آید، به‌جای فروختن سهام با ۴۰٪ ضرر، از نقدینگی ایمن خرج می‌کنید.",
        en: "An emergency fund protects you from forced selling at the worst moment: when a layoff or medical bill hits during a recession, cash prevents you from liquidating stocks at a 40% loss.",
      },
      steps: [
        {
          title: { fa: "هم‌زمانی بحران شخصی و بازار", en: "Personal and market shocks cluster together" },
          detail: {
            fa: "تعدیل نیرو معمولاً دقیقاً در رکود اقتصادی و هم‌زمان با سقوط بورس اتفاق می‌افتد.",
            en: "Job losses peak during recessions — the exact moments stock markets are down sharply.",
          },
        },
        {
          title: { fa: "نقدشوندگی بالاتر از بازده", en: "Liquidity beats yield here" },
          detail: {
            fa: "هدف ۳ تا ۶ ماه هزینهٔ ضروری در صندوق اضطراری کسب سود بالا نیست، بلکه دسترسی فوری بدون نوسان است.",
            en: "The job of 3–6 months of cash is instant availability, not chasing high returns.",
          },
        },
      ],
      vocab: ["Emergency Fund", "Liquidity", "Sinking Fund"],
    },
    {
      id: "fin-pf-03",
      difficulty: "junior",
      tags: ["Inflation", "Purchasing Power"],
      question: {
        fa: "اگر سپردهٔ بانکی ۱۸٪ سود بدهد ولی تورم ۲۴٪ باشد، آیا واقعاً سود کرده‌ایم؟",
        en: "If a savings account pays 4% while inflation is 6%, are you actually growing wealthier?",
      },
      quickAnswer: {
        fa: "خیر — عدد اسمی پول شما بیشتر شده، اما «بازده واقعی» (Real Return) منفی است و قدرت خرید واقعی شما نسبت به پارسال کوچک‌تر شده است.",
        en: "No — your nominal balance grew, but your real return is negative (~−2%), meaning your actual purchasing power shrank.",
      },
      steps: [
        {
          title: { fa: "تفکیک بازده اسمی و واقعی", en: "Separate nominal from real return" },
          detail: {
            fa: "بازده واقعی تقریباً برابر «بازده اسمی منهای نرخ تورم» است (دقیق‌تر: (1+r)/(1+i) − 1).",
            en: "Real return is roughly nominal yield minus inflation (exact Fisher formula: (1+r)/(1+i) − 1).",
          },
        },
        {
          title: { fa: "توهم پولی را بشناسید", en: "Beware money illusion" },
          detail: {
            fa: "دارایی‌های مولد (سهام متنوع، اوراق مصون از تورم یا دارایی‌های واقعی) در بلندمدت قدرت خرید را حفظ می‌کنند نه پول نقد راکد.",
            en: "Productive assets and inflation-linked bonds protect real purchasing power over decades; idle cash erodes.",
          },
        },
      ],
      vocab: ["Inflation Erosion", "Purchasing Power", "CPI (Consumer Price Index)"],
    },
    {
      id: "fin-pf-04",
      difficulty: "junior",
      tags: ["APR", "APY", "Loans"],
      question: {
        fa: "تفاوت APR و APY چیست و بانک‌ها کدام‌یک را روی وام و کدام را روی سپرده تبلیغ می‌کنند؟",
        en: "What is the difference between APR and APY, and why do banks highlight one on loans and the other on deposits?",
      },
      quickAnswer: {
        fa: "APR نرخ سادهٔ سالانه بدون اثر سود روی سود است، اما APY نرخ مؤثر واقعی با لحاظ مرکب‌شدن ماهانه یا روزانه است؛ بانک‌ها روی وام عدد کوچک‌تر (APR) و روی سپرده عدد بزرگ‌تر (APY) را درشت می‌نویسند!",
        en: "APR states simple annual interest without compounding, while APY includes compounding — so lenders highlight the lower-looking APR on loans and the higher-looking APY on savings.",
      },
      steps: [
        {
          title: { fa: "دفعات مرکب‌شدن را ببینید", en: "Check compounding frequency" },
          detail: {
            fa: "وقتی سود هر ماه یا هر روز روی مانده اضافه می‌شود، نرخ واقعی پرداختی (APY) از نرخ اسمی (APR) بالاتر می‌رود.",
            en: "Monthly or daily compounding pushes true effective APY noticeably above nominal APR.",
          },
        },
        {
          title: { fa: "مقایسه روی یک خط‌کش واحد", en: "Compare on one ruler" },
          detail: {
            fa: "همیشه دو پیشنهاد بانکی یا دو وام را به نرخ مؤثر سالانه (APY / EAR) تبدیل کنید و بعد مقایسه کنید.",
            en: "Convert both offers to effective annual yield before deciding.",
          },
        },
      ],
      vocab: ["APR vs APY", "Compound Interest", "Amortization"],
    },
    {
      id: "fin-pf-05",
      difficulty: "junior",
      tags: ["Net Worth", "Cash Flow"],
      question: {
        fa: "چطور ممکن است فردی با درآمد ماهانهٔ بسیار بالا، «خالص دارایی» منفی یا نزدیک به صفر داشته باشد؟",
        en: "How can someone earn a very high salary yet have a near-zero or negative net worth?",
      },
      quickAnswer: {
        fa: "چون حقوق بالا فقط «جریان ورودی» است؛ اگر تمام آن صرف هزینه‌های مصرفی (تورم سبک زندگی) و قسط بدهی‌های مصرفی شود، چیزی به «دارایی مولد» تبدیل نمی‌شود و خالص دارایی (دارایی − بدهی) بالا نمی‌رود.",
        en: "Because income is only inflow: if lifestyle inflation and consumer-debt payments consume every paycheck, nothing accumulates into productive assets, leaving Net Worth (Assets − Liabilities) flat or negative.",
      },
      steps: [
        {
          title: { fa: "فرق درآمد با ثروت", en: "Income is a flow; wealth is a stock" },
          detail: {
            fa: "ثروت مقدار پولی است که «نمی‌بینید» — یعنی بخشی از درآمد که خرج نشده و در دارایی مولد سرمایه‌گذاری شده است.",
            en: "Wealth is what remains unspent and invested in productive assets.",
          },
        },
        {
          title: { fa: "نرخ پس‌انداز کلیدی است", en: "Savings rate drives velocity" },
          detail: {
            fa: "ردیابی سه‌ماههٔ Net Worth در کنار جریان نقد ماهانه، سرعت واقعی حرکت به سوی استقلال مالی را نشان می‌دهد.",
            en: "Tracking Net Worth quarterly reveals real progress far better than salary alone.",
          },
        },
      ],
      vocab: ["Net Worth", "Cash Flow (Personal)", "Asset vs Liability"],
    },

    /* ── Mid (5) ── */
    {
      id: "fin-pf-06",
      difficulty: "mid",
      tags: ["Index Fund", "Expense Ratio"],
      question: {
        fa: "چرا یک تفاوت به‌ظاهر کوچک ۱ درصدی در Expense Ratio (کارمزد سالانهٔ صندوق) در افق ۳۰ ساله فاجعه‌بار است؟",
        en: "Why does a seemingly tiny 1% difference in annual Expense Ratio devastate a 30-year portfolio?",
      },
      quickAnswer: {
        fa: "چون کارمزد هم مثل سود به‌صورت «مرکب» هر سال از کل اصل و سود سبد کسر می‌شود: ۱٪ کارمزد اضافه روی بازده ۸٪ در طول ۳۰ سال می‌تواند بیش از ۲۵٪ از ثروت نهایی شما را بدون هیچ ریسکی از طرف مدیر صندوق ببلعد.",
        en: "Because fees compound against you every year on both principal and past gains: paying 1.05% instead of 0.05% on an 8% portfolio quietly drains over 25% of your 30-year ending wealth.",
      },
      steps: [
        {
          title: { fa: "محاسبهٔ تفاوت ۸٪ در برابر ۷٪", en: "Compare 8% vs 7% over 30 years" },
          detail: {
            fa: "۱۰۰ میلیون تومان با نرخ ۸٪ در ۳۰ سال حدود ۱ میلیارد تومان می‌شود، اما با نرخ ۷٪ (فقط ۱٪ کارمزد بیشتر) به حدود ۷۶۰ میلیون می‌رسد — ۲۴۰ میلیون تفاوت!",
            en: "$100k compounded at 8% reaches ~$1.01M in 30 years, whereas 7% reaches ~$761k — a $245k fee drag.",
          },
        },
        {
          title: { fa: "کارمزد قطعی است، بازده اضافه نامطمئن", en: "Fees are certain; outperformance isn't" },
          detail: {
            fa: "صندوق‌های شاخصی (Index ETF) با کارمزد چند واحد پایه (۰.۰۳٪ تا ۰.۱٪) این نشتی دائمی را حذف می‌کنند.",
            en: "Broad index ETFs charging 3–10 basis points eliminate this guaranteed compounding leak.",
          },
        },
      ],
      visual: "compound-interest",
      vocab: ["Expense Ratio", "Index Fund", "Basis Point (bps)"],
    },
    {
      id: "fin-pf-07",
      difficulty: "mid",
      tags: ["DCA", "Lump Sum"],
      question: {
        fa: "خرید پله‌ای منظم (DCA) بهتر است یا سرمایه‌گذاری یک‌جای پول (Lump Sum)؟",
        en: "Is Dollar-Cost Averaging (DCA) mathematically better than Lump-Sum investing?",
      },
      quickAnswer: {
        fa: "از نظر ریاضی و تاریخی، چون بازار در بیشتر سال‌ها صعودی است، سرمایه‌گذاری یک‌جا در حدود دوسوم مواقع بازده بیشتری دارد؛ اما DCA از نظر روانی برای کسانی که از سقوط فردای خرید می‌ترسند و برای سرمایه‌گذاری ماهانه از حقوق بی‌نظیر است.",
        en: "Mathematically, Lump Sum wins roughly two-thirds of the time because markets trend upward over time — yet DCA is psychologically superior for avoiding regret and is the natural way to invest monthly paychecks.",
      },
      steps: [
        {
          title: { fa: "منطق ریاضی Lump Sum", en: "Why Lump Sum wins on average" },
          detail: {
            fa: "نگه‌داشتن پول نقد در انتظار پله‌های بعدی یعنی از دست دادن روزهای رشد و سود نقدی (Opportunity Cost).",
            en: "Waiting in cash exposes part of your money to opportunity cost during upward markets.",
          },
        },
        {
          title: { fa: "قدرت رفتاری DCA", en: "Why DCA prevents paralysis" },
          detail: {
            fa: "اگر ترس از افت ناگهانی باعث می‌شود اصلاً وارد نشوید، تقسیم مبلغ به ۳ تا ۶ پلهٔ منظم (DCA) بهترین مصالحهٔ عملی است.",
            en: "If fear of an immediate drop would keep you paralyzed in cash, spreading entry over 3–6 scheduled chunks gets you invested calmly.",
          },
        },
      ],
      vocab: ["Dollar-Cost Averaging (DCA)", "Opportunity Cost", "Loss Aversion"],
    },
    {
      id: "fin-pf-08",
      difficulty: "mid",
      tags: ["ETF", "Mutual Fund"],
      question: {
        fa: "تفاوت واقعی ETF با صندوق مشترک سنتی (Mutual Fund) در چیست؟",
        en: "What is the practical difference between an ETF and a traditional Mutual Fund?",
      },
      quickAnswer: {
        fa: "هر دو سبدی متنوع از دارایی‌ها هستند، اما ETF مثل سهم در طول روز روی تابلوی بورس با قیمت لحظه‌ای معامله می‌شود و معمولاً کارمزد پایین‌تر و بهره‌وری مالیاتی بهتری دارد، در حالی که Mutual Fund یک‌بار در پایان روز به قیمت NAV صادر یا ابطال می‌شود.",
        en: "Both pool investors into a diversified basket, but ETFs trade live intraday on exchanges with typically lower expense ratios and higher tax efficiency, whereas mutual funds price once daily at closing NAV.",
      },
      steps: [
        {
          title: { fa: "نحوهٔ قیمت‌گذاری و معامله", en: "Intraday vs end-of-day pricing" },
          detail: {
            fa: "در ETF می‌توانید سفارش محدود (Limit Order) بگذارید و از اسپرد لحظه‌ای مطلع شوید.",
            en: "ETFs allow limit orders during market hours, though you should check bid-ask spreads on niche funds.",
          },
        },
        {
          title: { fa: "کارمزد و مالیات", en: "Cost and tax efficiency" },
          detail: {
            fa: "سازوکار ایجاد و ابطال غیرنقدی (In-kind) در ETFها باعث می‌شود کمتر سود سرمایه‌ای مشمول مالیات ناخواسته تولید کنند.",
            en: "In-kind creation/redemption lets ETFs avoid triggering unwanted capital-gains distributions.",
          },
        },
      ],
      vocab: ["ETF (Exchange-Traded Fund)", "Mutual Fund", "Bid-Ask Spread"],
    },
    {
      id: "fin-pf-09",
      difficulty: "mid",
      tags: ["Amortization", "Mortgage"],
      question: {
        fa: "چرا در سال‌های اول یک وام مسکن ۳۰ ساله، بخش عمدهٔ قسط شما فقط صرف «سود» می‌شود و اصل بدهی به‌سختی کم می‌شود؟",
        en: "Why do early payments on a 30-year mortgage go almost entirely toward interest while principal barely drops?",
      },
      quickAnswer: {
        fa: "چون در هر ماه، سود دقیقاً روی «ماندهٔ کل اصل بدهی» محاسبه می‌شود: در ماه اول اصل بدهی در بالاترین مقدار است، پس بیشترین سهم قسط ثابت صرف سود می‌شود و تنها مقدار کوچکی از اصل کم می‌شود.",
        en: "Because monthly interest is computed on the remaining principal balance: in year one that balance is at its peak, absorbing most of your fixed monthly payment.",
      },
      steps: [
        {
          title: { fa: "اثر دومینویی پرداخت اضافه در سال‌های اول", en: "Early extra principal works hardest" },
          detail: {
            fa: "پرداخت یک مبلغ اضافه روی اصل بدهی در سال دوم، سود ۲۸ سال آیندهٔ آن مبلغ را حذف می‌کند؛ اما همان مبلغ در سال بیست‌وهشتم صرفه‌جویی بسیار کمتری دارد.",
            en: "An extra principal payment in year two erases 28 years of future interest on that slice.",
          },
        },
        {
          title: { fa: "مقایسهٔ نرخ وام با بازده جایگزین", en: "Compare mortgage rate to opportunity cost" },
          detail: {
            fa: "اگر نرخ وام از نرخ بازده ایمن یا تورم پایین‌تر باشد، عجله در تسویهٔ زودهنگام همیشه بهینه نیست.",
            en: "If your fixed mortgage rate is very low compared to safe yields, accelerating payoff carries an opportunity cost.",
          },
        },
      ],
      vocab: ["Amortization", "APR vs APY", "Opportunity Cost"],
    },
    {
      id: "fin-pf-10",
      difficulty: "mid",
      tags: ["Rebalancing", "Asset Allocation"],
      question: {
        fa: "چرا بازتوازن سالانه (Rebalancing) در یک سبد ۶۰/۴۰ هم ریسک را مهار می‌کند و هم انضباط روانی می‌سازد؟",
        en: "How does annual Rebalancing in a 60/40 portfolio both control risk and enforce emotional discipline?",
      },
      quickAnswer: {
        fa: "اگر سهام چند سال پیاپی رشد کند، سبد ۶۰/۴۰ شما ناخواسته به ۸۰/۲۰ تبدیل شده و خیلی پرریسک می‌شود؛ بازتوازن شما را وادار می‌کند به‌طور مکانیکی بخشی از دارایی گران‌شده را بفروشید و دارایی ارزان‌مانده را بخرید.",
        en: "After a multi-year stock boom, a 60/40 portfolio quietly drifts into a far riskier 80/20 mix; rebalancing mechanically trims appreciated assets and buys lagging ones to restore your risk budget.",
      },
      steps: [
        {
          title: { fa: "جلوگیری از انحراف ریسک (Risk Drift)", en: "Prevent silent risk drift" },
          detail: {
            fa: "بدون بازتوازن، درست در اوج حباب بازار، بیشترین وزن سهام را در اختیار دارید و در سقوط بعدی بیشترین آسیب را می‌بینید.",
            en: "Without rebalancing, you enter every market peak with your highest-ever equity risk.",
          },
        },
        {
          title: { fa: "قانون‌مند کردن خرید در کف", en: "Automate buying low" },
          detail: {
            fa: "در ریزش بازار که احساسات می‌گوید فرار کن، جدول بازتوازن نشان می‌دهد سهم سهام به ۴۵٪ افتاده و وقت خرید با تخفیف است.",
            en: "During crashes, your target allocation mathematically tells you to shift bond gains into discounted equities.",
          },
        },
      ],
      visual: "risk-return-frontier",
      vocab: ["Rebalancing", "Asset Allocation", "Diversification"],
    },

    /* ── Senior (5) ── */
    {
      id: "fin-pf-11",
      difficulty: "senior",
      tags: ["FIRE", "Sequence Risk"],
      question: {
        fa: "بزرگ‌ترین نقطهٔ ضعف قانون ۴ درصد (4% Rule) در سال‌های اول بازنشستگی چیست (Sequence of Returns Risk)؟",
        en: "What is Sequence of Returns Risk, and why is it the biggest hidden threat to the 4% Rule?",
      },
      quickAnswer: {
        fa: "حتی اگر میانگین بازده ۳۰ سالهٔ سبد عالی باشد، اگر سقوط شدید بازار درست در ۳ تا ۵ سال اولِ برداشت رخ دهد، فروش سهام در کف برای تأمین هزینهٔ زندگی سبد را آن‌قدر کوچک می‌کند که دیگر در رالی بعدی جبران نمی‌شود.",
        en: "Even with a great 30-year average return, suffering a severe crash in the first 3–5 years of retirement forces you to sell shares at rock-bottom prices to pay bills, permanently depleting capital before recovery arrives.",
      },
      steps: [
        {
          title: { fa: "ترتیب بازده‌ها هنگام برداشت مهم است", en: "Return order matters once withdrawals start" },
          detail: {
            fa: "در دوران پس‌انداز ترتیب سال‌های خوب و بد تفاوتی در میانگین ندارد، اما در دوران برداشت، دو سال اولِ بد می‌تواند سبد را ۱۰ سال زودتر خالی کند.",
            en: "Order doesn't affect compounding without cash flows, but early crashes during withdrawals are asymmetric and destructive.",
          },
        },
        {
          title: { fa: "راه‌حل: سپر نقدی، مونت‌کارلو و برداشت منعطف", en: "Mitigate with cash buckets, Monte Carlo & flexible spending" },
          detail: {
            fa: "نگهداری ۱ تا ۲ سال هزینه در اوراق کوتاه‌مدت (T-Bill) و شبیه‌سازی مونت‌کارلو با گاردریل کاهش جزئی برداشت در سال‌های ریزش، این ریسک را شدیداً کاهش می‌دهد.",
            en: "Holding a 1–2 year T-Bill buffer and running Monte Carlo simulations with flexible withdrawal guardrails dramatically improves survival odds.",
          },
        },
      ],
      vocab: ["4% Rule (FIRE)", "Monte Carlo Simulation", "Maximum Drawdown"],
    },
    {
      id: "fin-pf-12",
      difficulty: "senior",
      tags: ["Volatility Drag", "Drawdown"],
      question: {
        fa: "چرا میانگین حسابی بازده (Arithmetic Return) فریبنده است و نوسان شدید (Volatility Drag) چگونه بازده مرکب واقعی را می‌خورد؟",
        en: "How does Volatility Drag cause a portfolio's true compound return to lag its simple arithmetic average?",
      },
      quickAnswer: {
        fa: "اگر سبدی سال اول ۵۰٪ رشد کند و سال دوم ۵۰٪ بیفتد، میانگین حسابی‌اش ۰٪ است اما پول واقعی شما ۲۵٪ ضرر کرده است (۱۰۰ → ۱۵۰ → ۷۵)؛ هرچه واریانس نوسان بیشتر باشد، بازده مرکب (CAGR) بیشتر از میانگین فاصله می‌گیرد.",
        en: "A +50% year followed by a −50% year averages 0% arithmetically, yet leaves you down 25% in real money ($100 → $150 → $75) — volatility mathematically drags compound growth by roughly half the variance (σ²/2).",
      },
      steps: [
        {
          title: { fa: "تقارن دروغین درصدها", en: "Percentages are asymmetric" },
          detail: {
            fa: "برای جبران افت ۵۰٪ به رشد ۱۰۰٪ نیاز دارید؛ برای جبران افت ۸۰٪ به رشد ۴۰۰٪!",
            en: "Recovering from a 50% loss requires +100%; recovering from −80% requires +400%.",
          },
        },
        {
          title: { fa: "چرا کنترل نوسان ثروت می‌سازد", en: "Cutting variance boosts compounding" },
          detail: {
            fa: "کاهش نوسان از طریق تنوع‌بخشی واقعی (Correlation پایین) مستقیماً نرخ رشد مرکب (Geometric Return) را بالاتر می‌برد.",
            en: "Reducing variance via true low-correlation diversification directly lifts long-term compound wealth.",
          },
        },
      ],
      vocab: ["Standard Deviation (Volatility)", "Maximum Drawdown", "Compound Interest"],
    },
    {
      id: "fin-pf-13",
      difficulty: "senior",
      tags: ["Tax Efficiency", "Asset Location"],
      question: {
        fa: "تفاوت «تخصیص دارایی» (Asset Allocation) با «جانمایی مالیاتی دارایی» (Asset Location) چیست؟",
        en: "What is the difference between Asset Allocation and Asset Location in wealth planning?",
      },
      quickAnswer: {
        fa: "Asset Allocation تعیین می‌کند «چه درصدی» سهام و اوراق داشته باشید؛ Asset Location تعیین می‌کند «کدام دارایی» را در حساب معاف از مالیات (مثل IRA/بازنشستگی) و کدام را در حساب عادی مشمول مالیات بگذارید تا مالیات سالانه کمینه شود.",
        en: "Asset Allocation picks your mix of stocks and bonds; Asset Location places tax-inefficient high-income assets (bonds, REITs) inside tax-advantaged accounts while keeping tax-efficient index ETFs in taxable brokerage accounts.",
      },
      steps: [
        {
          title: { fa: "قرار دادن دارایی‌های پرمالیات در پناهگاه", en: "Shelter high-yield taxable assets" },
          detail: {
            fa: "اوراق قرضه و REITها هر سال سود نقدی مشمول مالیات درآمد توزیع می‌کنند، پس بهترین جای آن‌ها حساب‌های Tax-Advantaged است.",
            en: "Bonds and REITs throw off regular ordinary-income distributions best shielded inside tax-advantaged accounts.",
          },
        },
        {
          title: { fa: "ETFهای شاخصی در حساب عادی", en: "Broad index ETFs in taxable accounts" },
          detail: {
            fa: "ETFهای سهام شاخصی گردش مالی بسیار کمی دارند و مالیات سود سرمایه‌شان تا زمان فروش واقعی به تعویق می‌افتد.",
            en: "Broad equity ETFs have minimal turnover and defer capital gains until you choose to sell.",
          },
        },
      ],
      vocab: ["Tax-Advantaged Account", "Asset Allocation", "REIT (Real Estate Investment Trust)"],
    },
    {
      id: "fin-pf-14",
      difficulty: "senior",
      tags: ["Inflation", "TIPS", "Real Assets"],
      question: {
        fa: "در یک شوک تورمی غیرمنتظره (مثل جهش ناگهانی قیمت انرژی و کالا)، کدام طبقات دارایی بهترین سپر هستند و کدام‌ها آسیب می‌بینند؟",
        en: "During an unexpected inflation shock, which asset classes actually protect wealth and which suffer most?",
      },
      quickAnswer: {
        fa: "اوراق قرضهٔ با نرخ ثابت و دیرش بلند بدترین آسیب را می‌بینند؛ در مقابل اسناد خزانهٔ کوتاه‌مدت (T-Bill)، اوراق مصون از تورم (TIPS)، کالاهای پایه و سهام شرکت‌های دارای خندق و قدرت قیمت‌گذاری (Pricing Power) بهترین مقاومت را دارند.",
        en: "Long-duration fixed-rate bonds take the sharpest hit; short-term T-Bills, TIPS, commodities, and high-moat equities with strong pricing power offer the strongest defense.",
      },
      steps: [
        {
          title: { fa: "تفاوت تورم پیش‌بینی‌شده و غافلگیرکننده", en: "Expected vs surprise inflation" },
          detail: {
            fa: "تورمِ ازقبل‌پیش‌بینی‌شده در نرخ بهرهٔ اوراق لحاظ شده، اما شوک غیرمنتظره باعث جهش نرخ بهره و ریزش قیمت اوراق بلندمدت و سهام رشدی بی‌سود می‌شود.",
            en: "Markets price expected inflation in advance; it's unexpected inflation spikes that crush long-duration bonds and profitless growth stocks.",
          },
        },
        {
          title: { fa: "قدرت قیمت‌گذاری شرکت‌ها در بلندمدت", en: "Pricing power wins over decades" },
          detail: {
            fa: "شرکت‌هایی با حاشیهٔ سود ناخالص بالا و CapEx پایین می‌توانند افزایش هزینه‌ها را بدون از دست دادن مشتری به قیمت فروش منتقل کنند.",
            en: "Asset-light firms with high gross margins pass higher input costs straight through to prices.",
          },
        },
      ],
      vocab: ["TIPS (Inflation-Protected Bond)", "Treasury Bill (T-Bill)", "Economic Moat"],
    },
    {
      id: "fin-pf-15",
      difficulty: "senior",
      tags: ["Insurance", "Human Capital"],
      question: {
        fa: "مفهوم «سرمایهٔ انسانی» (Human Capital) چطور باید روی نسبت سهام به اوراق و بیمهٔ شما اثر بگذارد؟",
        en: "How should your career's 'Human Capital' shape your portfolio's Asset Allocation and insurance choices?",
      },
      quickAnswer: {
        fa: "در ۲۵ سالگی بزرگ‌ترین دارایی شما ارزش فعلی حقوق‌های ۳۰ سال آینده‌تان است: اگر شغلتان بسیار باثبات و شبیه اوراق قرضه است (مثلاً استاد دانشگاه یا پزشک)، سبدتان می‌تواند سهام بیشتری بپذیرد؛ اما اگر درآمدتان به چرخهٔ بورس یا استارتاپ وابسته است (شبیه سهام)، باید سبد مالی محافظه‌کارتر و بدون Home Country Bias داشته باشید.",
        en: "In your 20s and 30s, your future lifetime earnings (Human Capital) dwarf your portfolio: bond-like stable careers allow heavier equity allocation, while stock-like cyclical careers (finance, tech startups) call for more defensive diversification.",
      },
      steps: [
        {
          title: { fa: "بررسی همبستگی شغل با سبد سرمایه", en: "Check career–portfolio correlation" },
          detail: {
            fa: "نگه‌داشتن ۱۰۰٪ سهام شرکتِ کارفرمای خودتان یا صنعت خودتان، ریسک ازدست‌دادن هم‌زمان شغل و پس‌انداز را دو برابر می‌کند.",
            en: "Holding heavy stock in your own employer or sector doubles the risk of losing job and wealth together.",
          },
        },
        {
          title: { fa: "بیمهٔ ریسک‌های فاجعه‌بار با فرانشیز هوشمند", en: "Insure catastrophic tail risks" },
          detail: {
            fa: "بیمهٔ ازکارافتادگی و عمر برای محافظت از سرمایهٔ انسانی حیاتی است، در حالی که با افزایش فرانشیز (Deductible) در خسارت‌های کوچک می‌توان حق بیمه را بهینه کرد.",
            en: "Protect human capital against catastrophic disability while using higher deductibles on minor risks.",
          },
        },
      ],
      vocab: ["Asset Allocation", "Home Country Bias", "Deductible"],
    },
  ],
};
