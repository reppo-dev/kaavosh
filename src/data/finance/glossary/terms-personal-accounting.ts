import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Finance Glossary (Part 1/6): Personal Finance (18) & Accounting/Statements (20) = 38 terms.
 * Consumed by: src/data/finance/glossary/index.ts
 */
export const financeTermsPersonalAccounting: GlossaryTerm[] = [
  /* ───────────────────────── Personal Finance & Wealth (18) ───────────────────────── */
  {
    term: "Compound Interest",
    fa: "بهرهٔ مرکب (سود روی سود)",
    category: "personal-wealth",
    definition: {
      fa: "فرآیندی که در آن سودِ به‌دست‌آمده در هر دوره به اصل سرمایه اضافه می‌شود و در دوره‌های بعدی روی مجموع جدید دوباره سود محاسبه می‌گردد؛ به همین دلیل رشد ثروت در بلندمدت نمایی می‌شود.",
      en: "Earning returns not only on your initial principal, but also on all previously accumulated returns — creating exponential growth over long horizons.",
    },
    analogy: {
      fa: "مثل گلولهٔ برفی که از بالای تپه قل می‌خورد: در مترهای اول کوچک است، اما هرچه بیشتر می‌چرخد برف بیشتری به سطح بزرگ‌ترش می‌چسبد.",
      en: "Like a snowball rolling down a long hill: tiny at first, then picking up dramatically more snow with every turn.",
    },
    inConversation: {
      fa: "«شروع سرمایه‌گذاری در ۲۲ سالگی با مبلغ کم، به‌خاطر بهرهٔ مرکب اغلب از شروع دیرتر با مبلغ دو برابر جلو می‌زند.»",
      en: "“Starting small at 22 often beats investing twice as much at 35 purely because of compound interest.”",
    },
    related: ["Rule of 72", "APR vs APY", "Dollar-Cost Averaging (DCA)"],
  },
  {
    term: "Rule of 72",
    fa: "قانون ۷۲",
    category: "personal-wealth",
    definition: {
      fa: "فرمول ذهنی سریع برای تخمین مدت‌زمان دو برابر شدن سرمایه (یا نصف شدن قدرت خرید در برابر تورم): کافی است عدد ۷۲ را بر نرخ رشد یا تورم سالانه تقسیم کنید.",
      en: "A mental math shortcut estimating how many years it takes an investment to double (or purchasing power to halve under inflation): divide 72 by the annual percentage rate.",
    },
    analogy: {
      fa: "مثل خط‌کش جیبی مالی: با نرخ بازده ۸٪، سرمایه حدود ۹ سال بعد (۷۲÷۸) دو برابر می‌شود.",
      en: "A pocket ruler for compounding: at 8% annual return, money roughly doubles in 9 years (72 ÷ 8).",
    },
    inConversation: {
      fa: "«با تورم سالانهٔ ۲۴ درصد، طبق قانون ۷۲ قدرت خرید پول نقد هر ۳ سال یک‌بار نصف می‌شود.»",
      en: "“At 6% annual inflation, the Rule of 72 tells you purchasing power halves roughly every 12 years.”",
    },
    related: ["Compound Interest", "Inflation Erosion", "Purchasing Power"],
  },
  {
    term: "Emergency Fund",
    fa: "صندوق اضطراری",
    category: "personal-wealth",
    definition: {
      fa: "پس‌انداز نقد و کم‌ریسک معادل ۳ تا ۶ ماه هزینه‌های ضروری زندگی که فقط برای بحران‌های غیرمنتظره (ازدست‌دادن شغل، درمان فوری یا تعمیر حیاتی) کنار گذاشته می‌شود.",
      en: "A dedicated, liquid, low-risk reserve covering 3 to 6 months of essential living expenses, held solely for unexpected shocks such as job loss or medical bills.",
    },
    analogy: {
      fa: "مثل چرخ زاپاس خودرو: باعث نمی‌شود سریع‌تر برانید، اما مانع می‌شود با یک پنچری وسط جاده مجبور به فروش دارایی‌هایتان در بدترین قیمت شوید.",
      en: "Like a spare tire: it doesn't make you drive faster, but prevents a flat tire from forcing you to sell long-term investments at the bottom.",
    },
    inConversation: {
      fa: "«قبل از ورود به سهام پرنوسان، اول صندوق اضطراری ۶ ماهه‌ات را در یک ابزار با نقدشوندگی بالا کامل کن.»",
      en: "“Before buying volatile equities, build a 6-month emergency fund in a liquid money-market account.”",
    },
    related: ["Liquidity", "Sinking Fund", "Cash Flow (Personal)"],
  },
  {
    term: "Net Worth",
    fa: "خالص دارایی",
    category: "personal-wealth",
    definition: {
      fa: "مجموع ارزش تمام دارایی‌های فرد یا خانوار (نقد، سهام، ملک، طلا) منهای مجموع تمام بدهی‌ها (وام مسکن، کارت اعتباری، قسط‌های باقی‌مانده).",
      en: "Total assets owned (cash, investments, real estate) minus total liabilities owed (mortgages, credit card balances, loans) — the single snapshot of personal financial health.",
    },
    analogy: {
      fa: "اگر همین امروز همه‌چیز را بفروشید و تمام بدهی‌هایتان را تسویه کنید، دقیقاً چقدر در جیبتان باقی می‌ماند.",
      en: "What would remain in your pocket if you sold everything you own today and paid off every debt.",
    },
    inConversation: {
      fa: "«حقوق بالا لزوماً به معنی خالص دارایی بالا نیست؛ مهم این است که چه مقدار از آن به دارایی مولد تبدیل می‌شود.»",
      en: "“High income doesn't guarantee high net worth if lifestyle inflation consumes every raise.”",
    },
    related: ["Asset vs Liability", "Balance Sheet", "Cash Flow (Personal)"],
  },
  {
    term: "Cash Flow (Personal)",
    fa: "جریان نقدی شخصی",
    category: "personal-wealth",
    definition: {
      fa: "تفاوت میان کل پول ورودی ماهانه (حقوق، سود سرمایه‌گذاری، درآمد جانبی) و کل پول خروجی (اجاره، خوراک، اقساط)؛ جریان نقد مثبت موتور اصلی پس‌انداز و سرمایه‌گذاری است.",
      en: "The net movement of money entering (salary, dividends, side income) minus money leaving (rent, groceries, debt payments) each month.",
    },
    analogy: {
      fa: "اگر خالص دارایی مثل ارتفاع آب داخل مخزن است، جریان نقدی مثل اختلاف دبی شیر ورودی و خروجی آن است.",
      en: "If net worth is the water level in a tank, cash flow is the gap between the inflow faucet and the drain.",
    },
    inConversation: {
      fa: "«پیش از گرفتن وام جدید، ببین جریان نقدی ماهانه‌ات با این قسط چقدر حاشیهٔ امن دارد.»",
      en: "“Check your monthly cash flow cushion before taking on another fixed loan payment.”",
    },
    related: ["Net Worth", "Emergency Fund", "Cash Flow Statement"],
  },
  {
    term: "Inflation Erosion",
    fa: "فرسایش تورمی",
    category: "personal-wealth",
    definition: {
      fa: "کاهش تدریجی و نامرئی ارزش واقعی پول نقد راکد در اثر افزایش مداوم سطح عمومی قیمت‌ها؛ حتی اگر عدد موجودی حساب ثابت بماند، سبد کالایی که می‌خرد کوچک‌تر می‌شود.",
      en: "The silent loss of real value in idle cash over time as general prices rise — the nominal number stays identical while what it buys shrinks.",
    },
    analogy: {
      fa: "مثل یخی که روی میز مانده است: کسی به آن دست نمی‌زند اما ساعت‌به‌ساعت کوچک‌تر می‌شود.",
      en: "Like an ice cube sitting on a warm counter: nobody steals from it, yet it shrinks every hour.",
    },
    inConversation: {
      fa: "«نگه‌داشتن کل پس‌انداز در حساب بدون سود یعنی پذیرش قطعی فرسایش تورمی هر سال.»",
      en: "“Holding all long-term savings in 0% cash locks in guaranteed inflation erosion.”",
    },
    related: ["Purchasing Power", "CPI (Consumer Price Index)", "Rule of 72"],
  },
  {
    term: "Opportunity Cost",
    fa: "هزینهٔ فرصت",
    category: "personal-wealth",
    definition: {
      fa: "ارزش بهترین گزینهٔ جایگزینی که با انتخاب یک مسیر مالی، ناچار به صرف‌نظر کردن از آن می‌شوید — هزینه‌ای که در رسید خرید نوشته نمی‌شود اما واقعی است.",
      en: "The value of the next-best alternative forgone whenever you allocate money, capital, or time to one choice instead of another.",
    },
    analogy: {
      fa: "اگر ۵۰۰ میلیون تومان را بگذارید در خودروی لوکس بدون درآمد، هزینهٔ فرصتش بازده سالانه‌ای است که می‌توانست در یک سبد دارایی مولد بسازد.",
      en: "Spending $50,000 on a depreciating luxury car carries the opportunity cost of decades of compounded returns.",
    },
    inConversation: {
      fa: "«بله، این سپرده ضرر اسمی ندارد، اما هزینهٔ فرصتش در مقایسه با تورم و سبد شاخصی بسیار سنگین است.»",
      en: "“Sure, idle cash won't drop nominally, but its opportunity cost over 15 years is enormous.”",
    },
    related: ["Compound Interest", "Inflation Erosion", "Asset Allocation"],
  },
  {
    term: "APR vs APY",
    fa: "نرخ سالانهٔ ساده (APR) در برابر مؤثر مرکب (APY)",
    category: "personal-wealth",
    definition: {
      fa: "APR نرخ بهرهٔ سالانهٔ ساده بدون احتساب اثر مرکب شدن ماهانه/روزانه است، اما APY بازده واقعی یک‌ساله با لحاظ کردن دفعات مرکب شدن سود را نشان می‌دهد.",
      en: "APR (Annual Percentage Rate) states simple annual interest without compounding; APY (Annual Percentage Yield) reflects the true yearly rate including intra-year compounding.",
    },
    analogy: {
      fa: "بانک‌ها روی وام معمولاً عدد کوچک‌تر (APR) را تبلیغ می‌کنند و روی سپرده عدد بزرگ‌تر (APY) را — همیشه با یک معیار واحد مقایسه کنید.",
      en: "Lenders advertise the lower APR on loans while banks advertise the higher APY on savings — always compare apples to apples.",
    },
    inConversation: {
      fa: "«نرخ اسمی ۲۴ درصد با مرکب ماهانه یعنی نرخ مؤثر APY حدود ۲۶.۸ درصد است.»",
      en: "“A 12% APR compounded monthly actually works out to a 12.68% APY.”",
    },
    related: ["Compound Interest", "Amortization", "Yield to Maturity (YTM)"],
  },
  {
    term: "Amortization",
    fa: "استهلاک تدریجی وام (اقساط‌بندی)",
    category: "personal-wealth",
    definition: {
      fa: "برنامهٔ بازپرداخت تدریجی یک وام در اقساط ثابت که در سال‌های اول بخش بزرگ‌تری از قسط صرف سود می‌شود و به‌مرور سهم پرداخت اصل بدهی افزایش می‌یابد.",
      en: "Paying down a loan through scheduled fixed installments where early payments cover mostly interest and later payments increasingly pay down principal.",
    },
    analogy: {
      fa: "مثل پله‌برقی برعکس در سال‌های اول وام مسکن: قسط می‌دهی اما اصل بدهی آرام کم می‌شود تا نیمهٔ دوم که سرعت کاهش بدهی بالا می‌رود.",
      en: "Front-loaded interest means early mortgage payments barely dent principal until the second half of the schedule.",
    },
    inConversation: {
      fa: "«جدول Amortization وام مسکن نشان می‌دهد پرداخت اضافه در سال‌های اول بیشترین صرفه‌جویی سود را ایجاد می‌کند.»",
      en: "“Looking at the amortization schedule shows why extra principal payments in year two save far more interest than in year twenty.”",
    },
    related: ["APR vs APY", "Depreciation & Amortization", "Credit Score"],
  },
  {
    term: "Credit Score",
    fa: "امتیاز اعتباری",
    category: "personal-wealth",
    definition: {
      fa: "نمره‌ای عددی بر اساس سابقهٔ خوش‌حسابی، میزان استفاده از سقف اعتبار، طول تاریخچهٔ بانکی و تنوع وام‌ها که ریسک نکول شما را برای بانک‌ها و وام‌دهندگان خلاصه می‌کند.",
      en: "A numerical rating of a borrower's creditworthiness based on payment history, credit utilization, account age, and credit mix.",
    },
    analogy: {
      fa: "مثل کارنامهٔ خوش‌قولی مالی شما: هرچه نمره‌اش بهتر باشد، بانک‌ها با نرخ سود پایین‌تر و شرایط آسان‌تر به شما اعتماد می‌کنند.",
      en: "A financial trust report card — higher scores unlock lower borrowing rates and better loan terms.",
    },
    inConversation: {
      fa: "«حتی یک تأخیر ۳۰ روزه در قسط می‌تواند امتیاز اعتباری را به‌شدت افت دهد و هزینهٔ وام بعدی را بالا ببرد.»",
      en: "“Keeping credit utilization below 30% and paying on time are the two biggest drivers of a strong credit score.”",
    },
    related: ["Default Risk", "Amortization", "Rating Agency"],
  },
  {
    term: "Dollar-Cost Averaging (DCA)",
    fa: "میانگین‌کم‌کردن دوره‌ای (خرید پله‌ای منظم)",
    category: "personal-wealth",
    definition: {
      fa: "استراتژی سرمایه‌گذاری مبلغی ثابت در بازه‌های زمانی منظم (مثلاً هر ماه) صرف‌نظر از قیمت بازار؛ در نتیجه وقتی بازار ارزان است واحدهای بیشتری می‌خرید و احساسات از تصمیم حذف می‌شود.",
      en: "Investing a fixed amount at regular intervals regardless of market price — buying more shares when prices dip and fewer when prices surge, removing timing anxiety.",
    },
    analogy: {
      fa: "مثل خرید ماهانهٔ یک مبلغ ثابت برنج بدون اینکه هر روز استرس داشته باشید امروز ارزان‌ترین روز سال هست یا نه.",
      en: "Like setting a calendar subscription for investing so market headlines never trick you into buying only at peaks.",
    },
    inConversation: {
      fa: "«به‌جای اینکه منتظر کف دقیق بازار بمانی، هر ماه با روش DCA روی صندوق شاخصی سرمایه‌گذاری کن.»",
      en: "“Instead of trying to time the exact bottom, automate monthly DCA into a broad index ETF.”",
    },
    related: ["Index Fund", "Compound Interest", "Rebalancing"],
  },
  {
    term: "Tax-Advantaged Account",
    fa: "حساب با معافیت یا مزیت مالیاتی",
    category: "personal-wealth",
    definition: {
      fa: "حساب‌های سرمایه‌گذاری یا بازنشستگی قانون‌گذاری‌شده (مثل 401(k)، IRA یا صندوق‌های معاف از مالیات) که سود سرمایه یا اصل واریزی را مشمول معافیت یا تعویق مالیاتی می‌کنند.",
      en: "A government-recognized savings or retirement vehicle (such as a 401(k), IRA, or ISA) that defers or eliminates taxes on contributions, dividends, or capital gains.",
    },
    analogy: {
      fa: "مثل گلخانه‌ای برای بهرهٔ مرکب که اجازه نمی‌دهد هر سال بخشی از محصولتان بابت مالیات چیده شود.",
      en: "A tax-sheltered greenhouse where compounding grows uninterrupted without yearly tax drag.",
    },
    inConversation: {
      fa: "«اول سقف حساب‌های با مزیت مالیاتی و سهم کارفرما را پر کن، بعد برو سراغ حساب کارگزاری عادی.»",
      en: "“Max out your tax-advantaged retirement accounts before funding a standard taxable brokerage.”",
    },
    related: ["Compound Interest", "4% Rule (FIRE)", "Index Fund"],
  },
  {
    term: "4% Rule (FIRE)",
    fa: "قانون ۴ درصد (استقلال مالی)",
    category: "personal-wealth",
    definition: {
      fa: "قاعدهٔ تجربی (برآمده از مطالعهٔ ترینیتی) که می‌گوید اگر سالانه ۴٪ از یک سبد متنوع سهام و اوراق را (با تعدیل تورم) برداشت کنید، احتمال دوام سبد تا ۳۰ سال بسیار بالاست — یعنی سرمایهٔ هدف برابر ۲۵ برابر هزینهٔ سالانه است.",
      en: "A retirement guideline from the Trinity Study suggesting withdrawing 4% of a diversified portfolio in year one (adjusted for inflation thereafter) historically sustained 30 years — implying a target nest egg of 25× annual expenses.",
    },
    analogy: {
      fa: "مثل باغ میوه‌ای که فقط سالی ۴ درصد محصولش را می‌چینی تا خود درخت‌ها هرگز خشک نشوند.",
      en: "Like harvesting only the fruit from an orchard without ever chopping down the trees.",
    },
    inConversation: {
      fa: "«طبق قانون ۴ درصد، هر ۱۰۰ دلار کاهش در هزینهٔ ثابت ماهانه، سرمایهٔ مورد نیاز استقلال مالی را ۳۰ هزار دلار کمتر می‌کند.»",
      en: "“Under the 4% rule, cutting $1,000 in annual expenses reduces your required retirement portfolio by $25,000.”",
    },
    related: ["Net Worth", "Asset Allocation", "Inflation Erosion"],
  },
  {
    term: "Asset vs Liability",
    fa: "دارایی در برابر بدهی",
    category: "personal-wealth",
    definition: {
      fa: "در حسابداری، دارایی هر منبعی با ارزش اقتصادی است و بدهی تعهد مالی به دیگران؛ در مالی شخصی، تمرکز روی «دارایی مولد» است که در گذر زمان پول یا ارزش می‌سازد نه هزینهٔ جاری.",
      en: "In accounting, assets are resources with economic value and liabilities are obligations owed; in personal finance, wealth grows by acquiring productive assets that generate cash flow or appreciate.",
    },
    analogy: {
      fa: "خانهٔ اجاره‌داده یا سهام سودده پول به جیبت می‌آورد (دارایی مولد)؛ بدهی کارت اعتباری هر ماه پول از جیبت بیرون می‌کشد.",
      en: "A dividend ETF puts money into your pocket; high-interest consumer debt pulls it out every month.",
    },
    inConversation: {
      fa: "«وقتی ترازنامهٔ شخصی می‌نویسی، بین دارایی مصرفی که مستهلک می‌شود و دارایی سرمایه‌ای تفکیک بگذار.»",
      en: "“Distinguish between appreciating productive assets and depreciating lifestyle items on your personal balance sheet.”",
    },
    related: ["Net Worth", "Balance Sheet", "Cash Flow (Personal)"],
  },
  {
    term: "Purchasing Power",
    fa: "قدرت خرید",
    category: "personal-wealth",
    definition: {
      fa: "تعداد واقعی کالاها و خدماتی که یک واحد پول در یک زمان مشخص می‌تواند بخرد؛ هدف واقعی سرمایه‌گذاری حفظ و رشد قدرت خرید است، نه صرفاً بزرگ‌تر شدن عدد اسمی پول.",
      en: "The actual basket of goods and services one unit of currency can buy — preserving and growing real purchasing power is the true goal of investing.",
    },
    analogy: {
      fa: "مهم نیست چند اسکناس در جیبت هست؛ مهم این است که با آن چند سبد خرید کامل می‌توانی تهیه کنی.",
      en: "The number printed on a banknote matters far less than how many groceries it actually buys.",
    },
    inConversation: {
      fa: "«اگر بازده سپرده‌ات ۲۰٪ باشد اما تورم ۳۰٪، قدرت خرید واقعی تو در عمل کاهش یافته است.»",
      en: "“A 4% savings yield during 6% inflation still loses real purchasing power.”",
    },
    related: ["Inflation Erosion", "CPI (Consumer Price Index)", "Purchasing Power Parity (PPP)"],
  },
  {
    term: "Liquidity",
    fa: "نقدشوندگی",
    category: "personal-wealth",
    definition: {
      fa: "سرعت و سهولت تبدیل یک دارایی به پول نقد با قیمت منصفانهٔ بازار بدون آنکه مجبور به دادن تخفیف سنگین یا پرداخت هزینهٔ معاملاتی بالا شوید.",
      en: "How quickly and cleanly an asset can be converted into cash at fair market value without taking a steep price discount.",
    },
    analogy: {
      fa: "پول نقد و ETF بزرگ مثل آبِ جاری هستند که فوری خرج می‌شوند؛ یک ملک تجاری خاص مثل یخِ بزرگ است که زمان می‌برد تا نقد شود.",
      en: "Cash and major ETFs sell in seconds; an uncommon commercial property can take months to convert to cash.",
    },
    inConversation: {
      fa: "«این پروژه بازده خوبی روی کاغذ دارد اما نقدشوندگی‌اش پایین است و سه سال پول قفل می‌شود.»",
      en: "“Private investments can offer higher yields, but you sacrifice daily liquidity.”",
    },
    related: ["Emergency Fund", "Bid-Ask Spread", "Working Capital"],
  },
  {
    term: "Deductible",
    fa: "فرانشیز بیمه (سهم اولیهٔ بیمه‌گذار)",
    category: "personal-wealth",
    definition: {
      fa: "مبلغی از خسارت که در بیمه‌نامه‌های درمان، خودرو یا منزل ابتدا خود فرد می‌پردازد و پس از عبور از آن سقف، شرکت بیمه بقیهٔ هزینه را پوشش می‌دهد.",
      en: "The out-of-pocket amount a policyholder must pay on a covered claim before the insurance company begins paying the remainder.",
    },
    analogy: {
      fa: "مثل فیلتر خسارت‌های کوچک: فرانشیز بالاتر حق بیمهٔ ماهانه را پایین می‌آورد و بیمه را برای بحران‌های سنگین نگه می‌دارد.",
      en: "A filter for minor bumps: choosing a higher deductible lowers monthly premiums while keeping catastrophic protection intact.",
    },
    inConversation: {
      fa: "«چون صندوق اضطراری قوی دارم، بیمه با فرانشیز بالاتر و حق بیمهٔ سالانهٔ کمتر انتخاب کردم.»",
      en: "“Pairing a solid emergency fund with a higher deductible significantly reduced our annual insurance premium.”",
    },
    related: ["Emergency Fund", "Takaful", "Actuarial Science"],
  },
  {
    term: "Sinking Fund",
    fa: "صندوق هزینهٔ پیش‌بینی‌شده",
    category: "personal-wealth",
    definition: {
      fa: "پس‌انداز تدریجی و هدفمند ماهانه برای یک هزینهٔ بزرگ اما قابل‌پیش‌بینی در آینده (مثل بیمهٔ سالانه، سفر، تعویض لپ‌تاپ یا مالیات) تا به صندوق اضطراری فشار نیاید.",
      en: "Setting aside small, regular monthly amounts for a known upcoming irregular expense (annual insurance, travel, car maintenance) so it never derails your budget.",
    },
    analogy: {
      fa: "مثل تقسیم یک قبض سنگین سالانه به ۱۲ قسط کوچک بی‌دردسر پیش از سررسید.",
      en: "Turning a predictable yearly shock into twelve tiny, stress-free monthly transfers.",
    },
    inConversation: {
      fa: "«تعمیر سالانهٔ ماشین اضطراری نیست؛ باید از قبل برایش Sinking Fund ماهانه کنار گذاشت.»",
      en: "“Holiday gifts and car tires aren't emergencies — fund them steadily in a sinking fund.”",
    },
    related: ["Emergency Fund", "Cash Flow (Personal)", "Liquidity"],
  },

  /* ────────────────────── Accounting & Financial Statements (20) ──────────────────── */
  {
    term: "Balance Sheet",
    fa: "ترازنامه",
    category: "accounting-statements",
    definition: {
      fa: "یکی از سه صورت مالی اصلی که در یک تاریخ مشخص (مثل پایان سال) وضعیت دارایی‌ها، بدهی‌ها و حقوق صاحبان سهام شرکت را با معادلهٔ بنیادین «دارایی = بدهی + حقوق مالکانه» نمایش می‌دهد.",
      en: "A point-in-time financial snapshot listing a company's Assets, Liabilities, and Shareholders' Equity under the fundamental equation: Assets = Liabilities + Equity.",
    },
    analogy: {
      fa: "مثل یک عکس فوری (اسنپ‌شات) از کل ثروت و بدهی شرکت در شبِ آخر سال — نه فیلم کل سال.",
      en: "A single still photograph of what a company owns and owes on one specific date.",
    },
    inConversation: {
      fa: "«ترازنامهٔ این شرکت فوق‌العاده سالم است: نقدینگی زیاد دارد و بدهی بلندمدتش تقریباً صفر است.»",
      en: "“They have a fortress balance sheet with more cash on hand than total long-term debt.”",
    },
    related: ["Income Statement", "Cash Flow Statement", "Working Capital"],
  },
  {
    term: "Income Statement",
    fa: "صورت سود و زیان (P&L)",
    category: "accounting-statements",
    definition: {
      fa: "گزارش عملکرد مالی شرکت در یک بازهٔ زمانی (فصل یا سال) که از کل درآمد فروش (خط اول) شروع می‌شود و با کسر بهای تمام‌شده، هزینه‌های عملیاتی، بهره و مالیات به سود خالص (خط آخر) می‌رسد.",
      en: "A period financial report (quarter or year) tracking Revenue at the top line, subtracting cost of goods, operating costs, interest, and taxes to arrive at Net Income at the bottom line.",
    },
    analogy: {
      fa: "مثل فیلم خلاصهٔ یک فصل فروش مغازه: چقدر فروختیم، چقدر خرج کردیم و روی کاغذ چقدر سود ماند.",
      en: "A highlight reel of one quarter or year showing sales earned, expenses incurred, and accounting profit left over.",
    },
    inConversation: {
      fa: "«در صورت سودوزیان فروش ۳۰٪ رشد کرده، اما به‌خاطر جهش هزینهٔ بازاریابی سود عملیاتی کاهش یافته است.»",
      en: "“Top-line revenue grew 30% on the income statement, but operating margins compressed due to ad spend.”",
    },
    related: ["Balance Sheet", "Cash Flow Statement", "Gross Margin"],
  },
  {
    term: "Cash Flow Statement",
    fa: "صورت جریان وجوه نقد",
    category: "accounting-statements",
    definition: {
      fa: "گزارش دقیق ورود و خروج پول نقد واقعی شرکت در سه بخش: عملیات اصلی (Operating)، سرمایه‌گذاری (Investing) و تأمین مالی (Financing) — معیار طلایی برای تفکیک سود کاغذی از نقد واقعی.",
      en: "Tracks actual cash entering and leaving a business across Operating, Investing, and Financing activities — reconciling accounting profit to real cash.",
    },
    analogy: {
      fa: "صورت سودوزیان می‌گوید چقدر فاکتور صادر کردی؛ صورت جریان نقد نشان می‌دهد چقدر پول واقعاً به حساب بانکی نشست.",
      en: "The income statement is opinion shaped by accounting rules; the cash flow statement is the cold fact of your bank account.",
    },
    inConversation: {
      fa: "«همیشه صورت جریان نقد عملیاتی را کنار سود خالص بگذار تا مطمئن شوی سود شرکت فقط روی کاغذ نیست.»",
      en: "“Always compare operating cash flow against net income to confirm earnings are turning into real cash.”",
    },
    related: ["Free Cash Flow (FCF)", "Balance Sheet", "Accrual Accounting"],
  },
  {
    term: "Accrual Accounting",
    fa: "حسابداری تعهدی",
    category: "accounting-statements",
    definition: {
      fa: "استاندارد بین‌المللی حسابداری (IFRS/GAAP) که درآمد و هزینه را در زمان تحقق واقعی (ارائهٔ کالا یا خدمت) ثبت می‌کند، نه زمانی که پول نقد ردوبدل می‌شود.",
      en: "The standard accounting method (IFRS/GAAP) that records revenue when earned and expenses when incurred — regardless of when cash actually changes hands.",
    },
    analogy: {
      fa: "وقتی امروز به مشتری خدمات می‌دهید و فاکتور ۳۰ روزه صادر می‌کنید، در حسابداری تعهدی درآمد همین ماه ثبت می‌شود نه ماه آینده.",
      en: "Delivering a project in December on 30-day invoice terms counts as December revenue, even though cash arrives in January.",
    },
    inConversation: {
      fa: "«به‌خاطر حسابداری تعهدی، شرکت ممکن است سود بالایی ثبت کند ولی در وصول مطالباتش کمبود نقد داشته باشد.»",
      en: "“Under accrual accounting, rapid sales growth on credit can temporarily mask a cash crunch.”",
    },
    related: ["Accounts Receivable", "Deferred Revenue", "Cash Flow Statement"],
  },
  {
    term: "Revenue vs Profit",
    fa: "درآمد فروش (خط اول) در برابر سود (خط آخر)",
    category: "accounting-statements",
    definition: {
      fa: "درآمد (Top Line) کل مبلغ حاصل از فروش کالا و خدمات پیش از کسر هرگونه هزینه است؛ سود (Bottom Line) مقداری است که پس از پرداخت تمام هزینه‌ها، بهره و مالیات باقی می‌ماند.",
      en: "Revenue (top line) is total money earned from selling goods or services before any costs; Profit (bottom line) is what remains after every expense, interest charge, and tax is paid.",
    },
    analogy: {
      fa: "فروش ۱۰۰ میلیون تومانی آبمیوه که ۹۸ میلیون هزینهٔ میوه و اجاره داشته یعنی درآمد بزرگ اما سود بسیار کوچک!",
      en: "Selling $100,000 of lemonade that cost $98,000 in lemons and rent is big revenue, tiny profit.",
    },
    inConversation: {
      fa: "«خیلی از تیترها فقط عدد Revenue را بزرگ می‌کنند؛ برای ارزیابی سلامت کسب‌وکار باید حاشیهٔ سود را هم دید.»",
      en: "“Headlines love big revenue numbers, but sustainable companies depend on durable profit margins.”",
    },
    related: ["Income Statement", "Gross Margin", "Net Income"],
  },
  {
    term: "Gross Margin",
    fa: "حاشیهٔ سود ناخالص",
    category: "accounting-statements",
    definition: {
      fa: "درصدی از درآمد فروش که پس از کسر هزینه‌های مستقیم تولید کالا یا ارائهٔ خدمت (COGS) باقی می‌ماند: (درآمد − بهای تمام‌شده) ÷ درآمد.",
      en: "The percentage of revenue retained after subtracting direct Cost of Goods Sold (COGS): (Revenue − COGS) ÷ Revenue — showing core product pricing power.",
    },
    analogy: {
      fa: "اگر قهوه‌ای را ۱۰۰ هزار تومان می‌فروشید و دانه، شیر و لیوانش ۳۰ هزار تومان تمام می‌شود، حاشیهٔ سود ناخالص شما ۷۰٪ است.",
      en: "Selling a $5 coffee whose beans, milk, and cup cost $1.50 gives you a 70% gross margin before rent and salaries.",
    },
    inConversation: {
      fa: "«شرکت‌های نرم‌افزاری (SaaS) معمولاً حاشیهٔ سود ناخالص ۷۵ تا ۸۵ درصد دارند، اما فروشگاه‌های زنجیره‌ای حدود ۲۵ درصد.»",
      en: "“Software businesses often run 80% gross margins, whereas grocery chains operate closer to 25%.”",
    },
    related: ["Revenue vs Profit", "Operating Income (EBIT)", "Economic Moat"],
  },
  {
    term: "Operating Income (EBIT)",
    fa: "سود عملیاتی (پیش از بهره و مالیات)",
    category: "accounting-statements",
    definition: {
      fa: "سود حاصل از عملیات اصلی شرکت پس از کسر بهای تمام‌شده و تمام هزینه‌های عملیاتی (حقوق، اجاره، بازاریابی، استهلاک)، پیش از لحاظ کردن هزینهٔ بهرهٔ وام و مالیات.",
      en: "Profit generated purely from core business operations after deducting COGS and operating expenses (SG&A, R&D, depreciation), before interest and taxes.",
    },
    analogy: {
      fa: "عملکرد واقعی خودِ موتور کسب‌وکار بدون آنکه نحوهٔ وام‌گرفتن یا نرخ مالیات کشور تصویر را مخدوش کند.",
      en: "Pure engine performance of the business itself, stripped of how it chose to finance debt or its local tax rate.",
    },
    inConversation: {
      fa: "«برای مقایسهٔ دو رقیب در دو کشور با مالیات متفاوت، سود عملیاتی (EBIT) بسیار دقیق‌تر از سود خالص است.»",
      en: "“EBIT lets us compare core operational profitability across two competitors with very different debt loads.”",
    },
    related: ["EBITDA", "Gross Margin", "Interest Coverage Ratio"],
  },
  {
    term: "EBITDA",
    fa: "سود پیش از بهره، مالیات و استهلاک",
    category: "accounting-statements",
    definition: {
      fa: "سود عملیاتی به‌علاوهٔ هزینه‌های غیرنقدی استهلاک دارایی‌های مشهود و نامشهود؛ شاخصی محبوب برای تخمین توان نقدسازی عملیاتی و مقایسهٔ شرکت‌ها در ارزش‌گذاری (EV/EBITDA).",
      en: "Earnings Before Interest, Taxes, Depreciation, and Amortization — a widely used proxy for operating cash generation and cross-company valuation comparisons.",
    },
    analogy: {
      fa: "مثل سنجش جریان درآمد عملیاتی کارخانه پیش از آنکه قبض وام، مالیات و فرسودگی دفتری ماشین‌آلات را حساب کنید (البته جایگزین کامل جریان نقد آزاد نیست!).",
      en: "A rough gauge of operating cash horsepower before financing, taxes, and non-cash depreciation — though it ignores real CapEx bills.",
    },
    inConversation: {
      fa: "«مراقب باش؛ در صنایع سنگین مثل خطوط هوایی که CapEx بالایی دارند، EBITDA واقعیت نقدی را خوش‌بینانه‌تر نشان می‌دهد.»",
      en: "“EBITDA is handy for multiples, but in capital-intensive industries you must still subtract real CapEx.”",
    },
    related: ["Operating Income (EBIT)", "EV/EBITDA", "Depreciation & Amortization"],
  },
  {
    term: "Net Income",
    fa: "سود خالص",
    category: "accounting-statements",
    definition: {
      fa: "خط آخر صورت سودوزیان: مبلغ باقی‌مانده برای سهام‌داران پس از کسر تمام هزینه‌های تولید، عملیاتی، استهلاک، بهرهٔ بدهی و مالیات — مبنای محاسبهٔ EPS و سود انباشته.",
      en: "The bottom line of the income statement: total profit belonging to shareholders after every operating cost, interest payment, and tax is deducted.",
    },
    analogy: {
      fa: "ماندهٔ نهایی سفرهٔ کسب‌وکار پس از پرداخت حق همه (تأمین‌کننده، کارمند، بانک و دولت) که یا بین سهام‌داران تقسیم می‌شود یا در شرکت می‌ماند.",
      en: "What's genuinely left for owners after suppliers, staff, lenders, and tax authorities have all been paid.",
    },
    inConversation: {
      fa: "«تقسیم سود خالص بر تعداد سهام، سود هر سهم (EPS) را می‌دهد.»",
      en: "“Net income flows straight into Retained Earnings on the balance sheet minus any dividends paid.”",
    },
    related: ["Income Statement", "EPS (Earnings Per Share)", "Retained Earnings"],
  },
  {
    term: "Free Cash Flow (FCF)",
    fa: "جریان نقد آزاد",
    category: "accounting-statements",
    definition: {
      fa: "پول نقدی که شرکت پس از تأمین تمام هزینه‌های عملیاتی و مخارج سرمایه‌ای لازم برای حفظ و توسعهٔ کسب‌وکار (CapEx) واقعاً در اختیار دارد تا سود نقدی بدهد، بدهی کم کند یا سهام بازخرید کند.",
      en: "Operating Cash Flow minus Capital Expenditures (CapEx) — the true discretionary cash a business generates that can fund dividends, buybacks, acquisitions, or debt reduction.",
    },
    analogy: {
      fa: "درآمد واقعیِ قابل برداشت از یک باغ پس از پرداخت هزینهٔ آب، کارگر و خرید نهال‌های جدید.",
      en: "The genuine spendable cash left from a business after paying every bill and keeping its machinery maintained.",
    },
    inConversation: {
      fa: "«سرمایه‌گذاران ارزشی عاشق جریان نقد آزاد هستند چون دستکاری آن نسبت به سود حسابداری بسیار سخت‌تر است.»",
      en: "“Value investors focus on Free Cash Flow because cash flow is far harder to window-dress than accounting earnings.”",
    },
    related: ["Cash Flow Statement", "CapEx (Capital Expenditure)", "Discounted Cash Flow (DCF)"],
  },
  {
    term: "Working Capital",
    fa: "سرمایهٔ در گردش",
    category: "accounting-statements",
    definition: {
      fa: "تفاوت دارایی‌های جاری (نقد، حساب‌های دریافتنی، موجودی کالا) منهای بدهی‌های جاری (حساب‌های پرداختنی و بدهی زیر یک سال)؛ نشان‌دهندهٔ توان تنفس کوتاه‌مدت شرکت.",
      en: "Current Assets minus Current Liabilities — measuring a company's short-term liquidity buffer to cover payroll, suppliers, and bills over the next 12 months.",
    },
    analogy: {
      fa: "مثل اکسیژن روزمرهٔ کسب‌وکار: حتی شرکت بزرگ با ساختمان‌های گران‌قیمت، اگر سرمایهٔ در گردش کم بیاورد در پرداخت حقوق آخر ماه قفل می‌شود.",
      en: "The everyday oxygen of operations: even asset-rich firms stall if working capital dries up before payroll.",
    },
    inConversation: {
      fa: "«آمازون سرمایهٔ در گردش منفی هوشمندانه دارد چون پول مشتری را روز اول می‌گیرد اما پول تأمین‌کننده را ۶۰ روز بعد می‌دهد.»",
      en: "“Supermarkets often run negative working capital because customers pay cash today while suppliers wait 45 days.”",
    },
    related: ["Balance Sheet", "Accounts Receivable", "Accounts Payable"],
  },
  {
    term: "Depreciation & Amortization",
    fa: "استهلاک دارایی‌های مشهود و نامشهود (D&A)",
    category: "accounting-statements",
    definition: {
      fa: "تقسیم تدریجی هزینهٔ خرید یک دارایی بلندمدت در طول عمر مفید آن در صورت سودوزیان: Depreciation برای دارایی فیزیکی (ماشین‌آلات) و Amortization برای دارایی نامشهود (پتنت و نرم‌افزار).",
      en: "Spreading the upfront cost of a long-lived asset across its useful life on the income statement — Depreciation for physical assets (machinery), Amortization for intangibles (patents).",
    },
    analogy: {
      fa: "اگر یک دستگاه ۱ میلیارد تومانی می‌خرید که ۱۰ سال کار می‌کند، به‌جای ثبت کل ۱ میلیارد به‌عنوان ضرر سال اول، هر سال ۱۰۰ میلیون استهلاک ثبت می‌کنید.",
      en: "Buying a $100,000 delivery van that lasts 5 years is expensed at $20,000/year rather than distorting year-one profit.",
    },
    inConversation: {
      fa: "«استهلاک هزینهٔ غیرنقدی است؛ به همین دلیل در محاسبهٔ جریان نقد عملیاتی دوباره به سود خالص اضافه می‌شود.»",
      en: "“Because D&A is a non-cash accounting charge, we add it back when deriving operating cash flow.”",
    },
    related: ["EBITDA", "CapEx (Capital Expenditure)", "Amortization"],
  },
  {
    term: "CapEx (Capital Expenditure)",
    fa: "مخارج سرمایه‌ای",
    category: "accounting-statements",
    definition: {
      fa: "پول نقدی که شرکت برای خرید، ساخت یا ارتقای دارایی‌های بلندمدت (کارخانه، دیتاسنتر، تجهیزات، ساختمان) خرج می‌کند و در صورت جریان نقد بخش سرمایه‌گذاری ثبت می‌شود.",
      en: "Cash spent to buy, build, or upgrade long-term physical assets (factories, servers, fleets, stores) that yield value across multiple years.",
    },
    analogy: {
      fa: "خرید فرِ پیتزا برای رستوران CapEx است؛ خرید آرد و پنیرِ این هفته OpEx!",
      en: "Buying the pizza oven is CapEx; buying this week's flour and cheese is OpEx.",
    },
    inConversation: {
      fa: "«جهش CapEx شرکت‌های فناوری برای ساخت دیتاسنترهای هوش مصنوعی موقتاً جریان نقد آزاد را فشرده کرده است.»",
      en: "“Heavy AI data-center CapEx temporarily reduced Free Cash Flow while expanding long-term capacity.”",
    },
    related: ["OpEx (Operating Expense)", "Free Cash Flow (FCF)", "Depreciation & Amortization"],
  },
  {
    term: "OpEx (Operating Expense)",
    fa: "هزینه‌های عملیاتی جاری",
    category: "accounting-statements",
    definition: {
      fa: "هزینه‌های روزمره و تکرارشوندهٔ ادارهٔ کسب‌وکار مثل حقوق پرسنل، اجاره، تبلیغات، برق و اشتراک نرم‌افزار که در همان دوره به کامل در صورت سودوزیان ثبت می‌شوند.",
      en: "Day-to-day recurring expenses required to run a business — salaries, rent, marketing, cloud bills, and R&D — expensed immediately in the period incurred.",
    },
    analogy: {
      fa: "بنزین و بیمهٔ ماهانهٔ خودرو OpEx هستند، در حالی که خرید خود خودرو CapEx است.",
      en: "Fuel and monthly insurance are OpEx; purchasing the delivery truck itself is CapEx.",
    },
    inConversation: {
      fa: "«مهاجرت از سرور اختصاصی به ابر، هزینه را از CapEx سنگین اولیه به OpEx ماهانهٔ منعطف تبدیل کرد.»",
      en: "“Moving from on-premise hardware to cloud computing shifted spending from upfront CapEx to flexible OpEx.”",
    },
    related: ["CapEx (Capital Expenditure)", "Operating Income (EBIT)", "Income Statement"],
  },
  {
    term: "Accounts Receivable",
    fa: "حساب‌های دریافتنی (مطالبات از مشتریان)",
    category: "accounting-statements",
    definition: {
      fa: "مبالغی که مشتریان بابت کالا یا خدمات تحویل‌گرفته به شرکت بدهکارند و هنوز نقداً پرداخت نکرده‌اند؛ به‌عنوان دارایی جاری در ترازنامه ثبت می‌شود.",
      en: "Money owed to a company by customers for goods or services already delivered on credit — recorded as a current asset on the balance sheet.",
    },
    analogy: {
      fa: "مثل دفترچهٔ نسیهٔ مغازه: فروش انجام شده، اما تا وقتی پول واقعاً پرداخت نشود هنوز نقد در صندوق نیست.",
      en: "An IOU tab from customers: you made the sale, but the cash hasn't landed in your bank yet.",
    },
    inConversation: {
      fa: "«رشد ناگهانی حساب‌های دریافتنی سریع‌تر از رشد فروش می‌تواند نشانهٔ سخت‌شدن وصول مطالبات باشد.»",
      en: "“If accounts receivable grow much faster than revenue, customers may be struggling to pay on time.”",
    },
    related: ["Accrual Accounting", "Working Capital", "Factoring"],
  },
  {
    term: "Accounts Payable",
    fa: "حساب‌های پرداختنی (بدهی به تأمین‌کنندگان)",
    category: "accounting-statements",
    definition: {
      fa: "مبالغ کوتاه‌مدتی که شرکت بابت خرید مواد اولیه یا خدمات از تأمین‌کنندگان دریافت کرده اما هنوز تسویه نکرده است؛ در بخش بدهی‌های جاری ترازنامه می‌آید.",
      en: "Short-term bills a company owes to suppliers and vendors for goods or services already received — recorded as a current liability.",
    },
    analogy: {
      fa: "فاکتورهای بازِ تأمین‌کنندگان روی میز حسابداری که ظرف ۳۰ تا ۶۰ روز باید پرداخت شوند.",
      en: "Unpaid vendor invoices sitting in the outbox due within 30 to 60 days.",
    },
    inConversation: {
      fa: "«تمدید مهلت پرداخت Accounts Payable از ۳۰ به ۶۰ روز، جریان نقدی کوتاه‌مدت شرکت را بهبود داد.»",
      en: "“Negotiating 60-day terms on accounts payable freed up millions in short-term cash.”",
    },
    related: ["Working Capital", "Accounts Receivable", "Balance Sheet"],
  },
  {
    term: "Deferred Revenue",
    fa: "درآمد پیش‌دریافت (تحقق‌نیافته)",
    category: "accounting-statements",
    definition: {
      fa: "پول نقدی که شرکت پیشاپیش از مشتری گرفته (مثل اشتراک سالانهٔ نرم‌افزار یا بلیت هواپیما) اما هنوز تعهد ارائهٔ خدمتش را انجام نداده؛ تا زمان ارائهٔ خدمت در ترازنامه «بدهی» ثبت می‌شود!",
      en: "Cash collected upfront for goods or services not yet delivered (like an annual software subscription or airline ticket) — recorded as a liability until earned month by month.",
    },
    analogy: {
      fa: "اگر پول اشتراک ۱۲ ماههٔ باشگاه را روز اول گرفتید، تا ۱۱ ماه دیگر هنوز به عضو باشگاه «خدمت» بدهکارید.",
      en: "Collecting a 12-month gym membership upfront gives you cash today, plus an obligation to provide 12 months of access.",
    },
    inConversation: {
      fa: "«در شرکت‌های اشتراکی، رشد Deferred Revenue یک نشانهٔ فوق‌العاده مثبت از تقاضای قطعی آینده است.»",
      en: "“Rising deferred revenue in a SaaS company is actually a bullish sign of locked-in future sales.”",
    },
    related: ["Accrual Accounting", "Balance Sheet", "Cash Flow Statement"],
  },
  {
    term: "Goodwill",
    fa: "سرقفلی (ارزش نامشهود ادغام)",
    category: "accounting-statements",
    definition: {
      fa: "دارایی نامشهودی در ترازنامه که هنگام خرید یک شرکت دیگر با قیمتی بالاتر از ارزش خالص دارایی‌های قابل‌شناسایی آن (بابت برند، مشتریان و تیم) ثبت می‌شود.",
      en: "An intangible balance-sheet asset created when a company acquires another business for more than the fair value of its net identifiable assets (paying for brand, customer loyalty, and talent).",
    },
    analogy: {
      fa: "اگر کافه‌ای با ۵۰۰ میلیون تجهیزات را ۱.۲ میلیارد بخرید، آن ۷۰۰ میلیون اضافه بابت شهرت و مشتریانش در ترازنامه Goodwill ثبت می‌شود.",
      en: "Paying $1.2M for a café with $500k of equipment records the extra $700k paid for brand and clientele as Goodwill.",
    },
    inConversation: {
      fa: "«اگر شرکت خریداری‌شده عملکرد ضعیفی داشته باشد، ممکن است مجبور به ثبت کاهش ارزش (Impairment) روی Goodwill شوند.»",
      en: "“When an acquisition underperforms, the buyer must take a non-cash Goodwill impairment write-down.”",
    },
    related: ["Mergers & Acquisitions (M&A)", "Balance Sheet", "P/B Ratio"],
  },
  {
    term: "Retained Earnings",
    fa: "سود انباشته",
    category: "accounting-statements",
    definition: {
      fa: "مجموع سودهای خالص تاریخی شرکت که به‌جای تقسیم به‌عنوان سود نقدی میان سهام‌داران، داخل شرکت نگه داشته شده تا صرف رشد، تحقیق‌وتوسعه یا کاهش بدهی شود.",
      en: "Cumulative historical net profits a company has kept inside the business rather than paying out as dividends — reinvesting into growth or debt payoff.",
    },
    analogy: {
      fa: "سودهایی که هر سال دوباره داخل کسب‌وکار برگردانده‌اید تا شعبهٔ دوم و سوم را بدون وام بسازید.",
      en: "All the profits plowed back into expanding the shop instead of distributed to owners.",
    },
    inConversation: {
      fa: "«سود خالص از صورت سودوزیان دقیقاً از طریق خط Retained Earnings به ترازنامه متصل می‌شود.»",
      en: "“Retained earnings is the bridge connecting the bottom of the income statement to shareholders' equity on the balance sheet.”",
    },
    related: ["Net Income", "Balance Sheet", "Payout Ratio"],
  },
  {
    term: "Double-Entry Bookkeeping",
    fa: "حسابداری دوطرفه",
    category: "accounting-statements",
    definition: {
      fa: "نظام پایهٔ حسابداری مدرن (مدون‌شده توسط لوکا پاچولی در ۱۴۹۴) که هر تراکنش مالی را هم‌زمان در دو حساب متوازن (بدهکار و بستانکار) ثبت می‌کند تا ترازنامه همیشه دقیقاً متعادل بماند.",
      en: "The 500-year-old foundation of modern accounting where every transaction updates at least two accounts (a debit and an equal credit) so Assets = Liabilities + Equity always stays in balance.",
    },
    analogy: {
      fa: "مثل قانون بقای انرژی برای پول: هر ریال که جایی اضافه می‌شود، حتماً باید مشخص باشد از کجا آمده است (وام، فروش یا آوردهٔ مالک).",
      en: "Conservation of energy for money: every dollar entering cash must show exactly where it came from.",
    },
    inConversation: {
      fa: "«به‌لطف حسابداری دوطرفه، خطاهای ثبت به‌سرعت خودشان را در عدم توازن ترازنامه لو می‌دهند.»",
      en: "“Double-entry bookkeeping turns the balance sheet into a built-in checksum against accounting errors.”",
    },
    related: ["Balance Sheet", "Accrual Accounting", "Retained Earnings"],
  },
];
