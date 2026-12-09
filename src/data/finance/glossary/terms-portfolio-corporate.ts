import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Finance Glossary (Part 4/6): Portfolio Theory & Risk (18) & Corporate Finance/VC/M&A (18) = 36 terms.
 * Consumed by: src/data/finance/glossary/index.ts
 */
export const financeTermsPortfolioCorporate: GlossaryTerm[] = [
  /* ───────────────────────── Portfolio Theory, ETFs & Risk (18) ───────────────────────── */
  {
    term: "Diversification",
    fa: "تنوع‌بخشی سبد دارایی",
    category: "portfolio-risk",
    definition: {
      fa: "توزیع سرمایه میان دارایی‌ها، صنایع و جغرافیاهای مختلف با همبستگی پایین (سهام، اوراق، طلا، ملک) تا افت یک شرکت یا بخش خاص، کل ثروت را تهدید نکند — تنها «ناهار رایگان» در علم مالی.",
      en: "Spreading capital across assets, sectors, and regions with imperfect correlation so no single company or shock can derail your portfolio — famously called finance's only free lunch.",
    },
    analogy: {
      fa: "نگذاشتن تمام تخم‌مرغ‌ها در یک سبد — و مهم‌تر از آن، گذاشتن سبدها روی کامیون‌های متفاوت!",
      en: "Not just putting eggs in different baskets, but putting those baskets on different trucks.",
    },
    inConversation: {
      fa: "«خرید ۱۰ سهم مختلف که همگی در صنعت فناوری هستند تنوع‌بخشی واقعی نیست چون همبستگی آن‌ها نزدیک ۱ است.»",
      en: "“True diversification requires combining assets with low or negative correlation, not just owning twenty similar tech stocks.”",
    },
    related: ["Correlation", "Asset Allocation", "Systematic vs Unsystematic Risk"],
  },
  {
    term: "Asset Allocation",
    fa: "تخصیص دارایی",
    category: "portfolio-risk",
    definition: {
      fa: "تصمیم راهبردی دربارهٔ سهم درصدی هر طبقهٔ دارایی در سبد (مثلاً ۶۰٪ سهام، ۳۰٪ اوراق، ۱۰٪ طلا و نقد) بر اساس افق زمانی، سن و تحمل ریسک — مهم‌ترین تعیین‌کنندهٔ نوسان و بازده بلندمدت سبد.",
      en: "Choosing the percentage mix across major asset classes (equities, bonds, cash, real assets) aligned with your time horizon and risk tolerance.",
    },
    analogy: {
      fa: "اگر سبد سرمایه‌گذاری یک تیم فوتبال باشد، تخصیص دارایی چینش تعداد مهاجمان (سهام) در برابر مدافعان (اوراق و نقد) است.",
      en: "Choosing how many strikers (stocks) versus defenders (bonds and cash) you field for your financial time horizon.",
    },
    inConversation: {
      fa: "«پژوهش‌ها نشان می‌دهد Asset Allocation بیش از انتخاب تک‌سهم‌ها بر نوسان کلی سبد اثر می‌گذارد.»",
      en: "“Get your asset allocation right first — it drives far more of portfolio risk than individual stock picks.”",
    },
    related: ["Diversification", "Rebalancing", "Efficient Frontier"],
  },
  {
    term: "Index Fund",
    fa: "صندوق شاخصی (سرمایه‌گذاری غیرفعال)",
    category: "portfolio-risk",
    definition: {
      fa: "صندوق سرمایه‌گذاری کم‌هزینه‌ای که به‌جای تلاش برای پیش‌بینی بازار، دقیقاً ترکیب یک شاخص بزرگ (مثل S&P 500 یا کل بازار جهانی) را کپی می‌کند و مالکیت صدها شرکت را یک‌جا می‌دهد.",
      en: "A low-cost passive fund that automatically tracks a broad market index (like the S&P 500 or FTSE All-World) rather than paying managers to guess winning stocks.",
    },
    analogy: {
      fa: "به‌جای گشتن دنبال سوزن در انبار کاه، کل انبار کاه را با کمترین کارمزد می‌خرید.",
      en: "Instead of searching for the needle in the haystack, you simply buy the whole haystack for pennies.",
    },
    inConversation: {
      fa: "«در افق ۱۵ ساله، بیش از ۸۵ درصد صندوق‌های فعال پس از کسر کارمزد از یک Index Fund ساده عقب می‌مانند.»",
      en: "“Low-cost index funds consistently outperform the vast majority of active funds over 15-year horizons.”",
    },
    related: ["ETF (Exchange-Traded Fund)", "Expense Ratio", "Dollar-Cost Averaging (DCA)"],
  },
  {
    term: "ETF (Exchange-Traded Fund)",
    fa: "صندوق قابل معامله در بورس (ETF)",
    category: "portfolio-risk",
    definition: {
      fa: "سبدی از سهام، اوراق یا طلا که مثل یک سهم عادی به‌صورت لحظه‌ای در طول ساعات بازار روی تابلوی بورس خریدوفروش می‌شود — معمولاً با کارمزد پایین، شفافیت بالا و نقدشوندگی عالی.",
      en: "A pooled basket of securities (stocks, bonds, or commodities) that trades intraday on a stock exchange like a single share, combining diversification with low fees.",
    },
    analogy: {
      fa: "مثل یک سبد میوهٔ آماده با برچسب قیمت زنده در بورس که با یک کلیک در آن شریک می‌شوید.",
      en: "A ready-made diversified fruit basket you can buy or sell in one click during market hours.",
    },
    inConversation: {
      fa: "«صندوق‌های طلا و درآمد ثابت در قالب ETF کار خریدوفروش و نقدشوندگی را بسیار ساده‌تر کرده‌اند.»",
      en: "“ETFs usually offer lower expense ratios and better tax efficiency than traditional mutual funds.”",
    },
    related: ["Index Fund", "Mutual Fund", "Expense Ratio"],
  },
  {
    term: "Mutual Fund",
    fa: "صندوق سرمایه‌گذاری مشترک (صدور و ابطالی)",
    category: "portfolio-risk",
    definition: {
      fa: "صندوقی که سرمایهٔ هزاران سرمایه‌گذار را جمع کرده و توسط مدیر حرفه‌ای اداره می‌شود؛ برعکس ETF، واحدهای آن فقط یک‌بار در پایان روز بر اساس ارزش خالص دارایی (NAV) صادر یا ابطال می‌شوند.",
      en: "A pooled investment fund whose shares are bought or redeemed directly from the fund company once per day at end-of-day Net Asset Value (NAV).",
    },
    analogy: {
      fa: "مثل ثبت‌نام در یک کاروان سرمایه‌گذاری که در پایان هر روز قیمت دقیق سهم هر نفر (NAV) را حساب می‌کند.",
      en: "A shared investment pool priced once after the market closes each day.",
    },
    inConversation: {
      fa: "«قبل از خرید Mutual Fund حتماً کارمزد مدیریت سالانه و جریمهٔ خروج زودهنگامش را با ETF مشابه مقایسه کن.»",
      en: "“Check whether a mutual fund charges front-end loads or high annual expense ratios before investing.”",
    },
    related: ["ETF (Exchange-Traded Fund)", "Expense Ratio", "Alpha"],
  },
  {
    term: "Expense Ratio",
    fa: "نسبت هزینهٔ مدیریت صندوق",
    category: "portfolio-risk",
    definition: {
      fa: "درصد سالانه‌ای که صندوق سرمایه‌گذاری یا ETF بابت مدیریت، حسابرسی و عملیات به‌طور خودکار از دارایی صندوق کسر می‌کند (مثلاً ۰.۰۳٪ برای شاخصی ارزان در برابر ۱.۵٪ برای فعال گران).",
      en: "The annual percentage fee automatically deducted from a fund's assets to cover management and operating costs — compounding against you every single year.",
    },
    analogy: {
      fa: "مثل اصطکاک هوا روی دوچرخه: ۱ درصد کارمزد اضافه در ظاهر کوچک است اما در ۳۰ سال می‌تواند یک‌سوم ثروت نهایی را ببلعد!",
      en: "A tiny leak in your compounding bucket: a 1% higher annual fee can quietly consume 25–30% of your 30-year ending wealth.",
    },
    inConversation: {
      fa: "«در سرمایه‌گذاری، کارمزد یکی از معدود چیزهایی است که با قطعیت ۱۰۰ درصد می‌توانید کنترلش کنید؛ همیشه Expense Ratio را چک کنید.»",
      en: "“You can't control market returns, but you can control your expense ratio.”",
    },
    related: ["Index Fund", "Basis Point (bps)", "Compound Interest"],
  },
  {
    term: "Beta",
    fa: "بتا (حساسیت نوسان نسبت به کل بازار)",
    category: "portfolio-risk",
    definition: {
      fa: "معیار آماری نوسان یک سهم نسبت به کل بازار (بتای بازار = ۱): بتای ۱.۵ یعنی سهم به‌طور تاریخی ۵۰٪ شدیدتر از بازار بالا و پایین می‌رود؛ بتای ۰.۵ یعنی دفاعی و آرام‌تر از بازار است.",
      en: "Measures a stock's historical sensitivity to overall market movements (market = 1.0): a beta of 1.5 tends to swing 50% wider than the index; 0.5 moves half as much.",
    },
    analogy: {
      fa: "اگر کل بازار موج دریا باشد، سهم بتا ۲ قایق موتوری سبک روی موج است و سهم بتا ۰.۴ کشتی سنگین و آرام.",
      en: "How violently your boat rocks relative to the ocean's tide.",
    },
    inConversation: {
      fa: "«سهام شرکت‌های آب‌وبرق و دارویی معمولاً Beta پایین دارند، در حالی که سهام فناوری رشدی Beta بالا دارند.»",
      en: "“Adding low-beta defensive stocks helps dampen overall portfolio swings.”",
    },
    related: ["Alpha", "Systematic vs Unsystematic Risk", "Standard Deviation (Volatility)"],
  },
  {
    term: "Alpha",
    fa: "آلفا (بازده مازاد بر ریسک و بازار)",
    category: "portfolio-risk",
    definition: {
      fa: "بازده اضافه‌ای که یک مدیر سرمایه یا استراتژی پس از تعدیل برای ریسک (بتا) نسبت به شاخص معیار خلق کرده است — آلفای مثبتِ پایدار بسیار کمیاب است.",
      en: "Excess return generated above a risk-adjusted market benchmark — representing genuine manager skill rather than merely taking extra market beta.",
    },
    analogy: {
      fa: "اگر کل بورس ۲۰٪ رشد کرد و سبد پرریسک شما ۲۱٪ شد، شاید فقط سوار موج بازار بودید نه اینکه آلفای واقعی ساخته باشید.",
      en: "Outperforming the market without simply cranking up leverage or risk.",
    },
    inConversation: {
      fa: "«خیلی از صندوق‌هایی که ادعای Alpha دارند در واقع فقط Beta یا اهرم بیشتری به سبد اضافه کرده‌اند.»",
      en: "“Investors refuse to pay hedge-fund fees for plain market beta disguised as alpha.”",
    },
    related: ["Beta", "Sharpe Ratio", "Hedge Fund"],
  },
  {
    term: "Sharpe Ratio",
    fa: "نسبت شارپ (بازده تعدیل‌شده به ریسک)",
    category: "portfolio-risk",
    definition: {
      fa: "معیار طلایی مقایسهٔ سبدها: (بازده سبد − نرخ بدون ریسک) تقسیم بر انحراف معیار نوسان سبد؛ نشان می‌دهد به ازای هر واحد ریسک و استرسی که تحمل کرده‌اید چقدر بازده اضافه گرفته‌اید.",
      en: "Excess return above the risk-free rate divided by portfolio volatility: (Return − Risk-Free) ÷ Standard Deviation — measuring return earned per unit of total risk.",
    },
    analogy: {
      fa: "مثل مقایسهٔ دو راننده که هر دو در ۲ ساعت به مقصد رسیدند: یکی نرم و ایمن راند (شارپ بالا)، دیگری سه بار تا لب دره رفت (شارپ پایین).",
      en: "Return per unit of heart-rate volatility: higher Sharpe means a smoother ride for the same reward.",
    },
    inConversation: {
      fa: "«سبدی با بازده ۱۵٪ و نوسان کم می‌تواند نسبت شارپ بسیار بهتری از سبد ۱۸٪ با افت‌های ۵۰ درصدی داشته باشد.»",
      en: "“A Sharpe ratio above 1.0 over a full market cycle is considered strong risk-adjusted performance.”",
    },
    related: ["Sortino Ratio", "Standard Deviation (Volatility)", "Efficient Frontier"],
  },
  {
    term: "Sortino Ratio",
    fa: "نسبت سورتینو (تمرکز بر نوسان منفی)",
    category: "portfolio-risk",
    spotlight: "niche",
    definition: {
      fa: "نسخهٔ هوشمندتر نسبت شارپ که فقط نوسان‌های «رو به پایین» (Downside Deviation) را به‌عنوان ریسک جریمه می‌کند — چون هیچ سرمایه‌گذاری از جهش ناگهانی رو به بالای سبدش ناراحت نمی‌شود!",
      en: "A refinement of the Sharpe Ratio that penalizes only harmful downside volatility, ignoring welcome upside surges.",
    },
    analogy: {
      fa: "نسبت شارپ هر دو جهت باد را جریمه می‌کند؛ سورتینو فقط بادِ مخالفِ رو به عقب را ریسک می‌شمرد.",
      en: "Sharpe punishes upside fireworks just like crashes; Sortino focuses solely on downside pain.",
    },
    inConversation: {
      fa: "«برای ارزیابی استراتژی‌های نامتقارن (مثل سبدهای دارای آپشن)، Sortino Ratio تصویر منصفانه‌تری از شارپ می‌دهد.»",
      en: "“Use the Sortino ratio when evaluating skewed return profiles or hedged portfolios.”",
    },
    related: ["Sharpe Ratio", "Maximum Drawdown", "Standard Deviation (Volatility)"],
  },
  {
    term: "Standard Deviation (Volatility)",
    fa: "انحراف معیار (نوسان‌پذیری)",
    category: "portfolio-risk",
    definition: {
      fa: "شاخص آماری پراکندگی بازده‌های یک دارایی حول میانگینش؛ هرچه انحراف معیار سالانه بزرگ‌تر باشد، دامنهٔ بالا و پایین رفتن قیمت شدیدتر است.",
      en: "A statistical measure of how widely an asset's returns disperse around its average — finance's standard yardstick for price volatility.",
    },
    analogy: {
      fa: "دو شهر ممکن است دمای میانگین سالانهٔ ۲۰ درجه داشته باشند، اما یکی همیشه بین ۱۸ تا ۲۲ است (نوسان کم) و دیگری از منفی ۱۰ تا مثبت ۵۰ می‌رود (نوسان شدید).",
      en: "Two cities can share a 20°C average while one stays mild all year and the other swings from −10°C to +50°C.",
    },
    inConversation: {
      fa: "«نوسان سالانهٔ سهام عادی حدود ۱۵ تا ۲۰ درصد است، اما در دارایی‌های رمزارزی می‌تواند بالای ۶۰ درصد باشد.»",
      en: "“Higher volatility drags down compound returns — a 50% drop requires a 100% gain just to break even.”",
    },
    related: ["Sharpe Ratio", "Beta", "Maximum Drawdown"],
  },
  {
    term: "Correlation",
    fa: "ضریب همبستگی دارایی‌ها",
    category: "portfolio-risk",
    definition: {
      fa: "عددی بین ۱− تا ۱+ که نشان می‌دهد دو دارایی چقدر هم‌زمان در یک جهت حرکت می‌کنند: ۱+ یعنی هم‌مسیر کامل، ۰ یعنی بی‌ربط، و ۱− یعنی دقیقاً خلاف جهت هم (ایده‌آل برای کاهش ریسک سبد).",
      en: "A number from −1 to +1 measuring how two assets move together: +1 moves in lockstep, 0 is unrelated, and −1 moves oppositely — the mathematical heart of diversification.",
    },
    analogy: {
      fa: "فروشگاه چتر و فروشگاه عینک آفتابی همبستگی منفی دارند: چه باران ببارد چه آفتاب باشد، درآمد ترکیبی ثابت می‌ماند.",
      en: "Owning both an umbrella shop and a sunscreen shop creates negative correlation — steady cash in any weather.",
    },
    inConversation: {
      fa: "«یک قانون تلخ بازار: در لحظهٔ وحشت شدید و بحران نقدینگی، همبستگی بسیاری از دارایی‌های پرریسک ناگهان به سمت ۱ میل می‌کند.»",
      en: "“Combining low-correlation assets lowers portfolio volatility without sacrificing expected return.”",
    },
    related: ["Diversification", "Efficient Frontier", "Hedging"],
  },
  {
    term: "Maximum Drawdown",
    fa: "حداکثر افت از قله تا کف (دراودان)",
    category: "portfolio-risk",
    definition: {
      fa: "بزرگ‌ترین درصد سقوط یک سبد یا سهم از بالاترین قلهٔ قبلی تا عمیق‌ترین کف بعدی پیش از ثبت قلهٔ جدید — واقعی‌ترین آزمون تحمل روانی سرمایه‌گذار.",
      en: "The largest peak-to-trough percentage drop a portfolio suffers before recovering to a new high — the truest test of investor psychology.",
    },
    analogy: {
      fa: "بزرگ‌ترین چاله‌ای که در کل مسیر کوهنوردی باید سقوطش را تاب بیاورید تا دوباره به قله برسید.",
      en: "The deepest valley you had to stomach without panicking and selling at the bottom.",
    },
    inConversation: {
      fa: "«به‌جای اینکه فقط میانگین بازده سالانه را ببینی، حتماً Maximum Drawdown تاریخی سبد را بررسی کن تا ببینی شب‌ها خوابت می‌برد یا نه.»",
      en: "“A 50% drawdown takes a 100% rally just to get back to even — managing drawdowns is critical.”",
    },
    related: ["Standard Deviation (Volatility)", "Sortino Ratio", "Value at Risk (VaR)"],
  },
  {
    term: "Rebalancing",
    fa: "بازتوازن دوره‌ای سبد",
    category: "portfolio-risk",
    definition: {
      fa: "بازگرداندن منظم وزن دارایی‌های سبد به هدف اولیه (مثلاً سالی یک‌بار فروش بخشی از داراییِ رشدکرده و خرید داراییِ عقب‌مانده) تا ریسک سبد ناخواسته بزرگ نشود.",
      en: "Periodically trimming assets that grew above their target weight and adding to lagging ones to restore your intended risk profile — enforcing 'sell high, buy low' mechanically.",
    },
    analogy: {
      fa: "مثل هرس کردن شاخه‌های زیادی رشدکردهٔ باغچه هر بهار تا تعادل نور و رشد حفظ شود.",
      en: "Resetting the steering wheel every year so a booming stock rally doesn't quietly turn a balanced 60/40 portfolio into a risky 85/15 one.",
    },
    inConversation: {
      fa: "«بازتوازن سالانه به‌طور خودکار مجبورتان می‌کند در اوج کمی سود ذخیره کنید و در افت ارزان‌تر بخرید.»",
      en: "“Annual rebalancing enforces disciplined buying during dips when emotions tell you to flee.”",
    },
    related: ["Asset Allocation", "Diversification", "Dollar-Cost Averaging (DCA)"],
  },
  {
    term: "Systematic vs Unsystematic Risk",
    fa: "ریسک سیستماتیک (بازار) در برابر غیرسیستماتیک (شرکت)",
    category: "portfolio-risk",
    definition: {
      fa: "ریسک غیرسیستماتیک مختص یک شرکت یا صنعت است (اعتصاب، مدیریت ضعیف) و با تنوع‌بخشی حذف می‌شود؛ ریسک سیستماتیک کل اقتصاد را می‌لرزاند (تورم، جنگ، نرخ بهره) و با تنوع‌بخشی صرفِ سهام حذف نمی‌شود.",
      en: "Unsystematic risk is company-specific (a product recall or CEO scandal) and can be diversified away; Systematic risk hits the entire market (recessions, rate shocks) and cannot be diversified away within equities alone.",
    },
    analogy: {
      fa: "خراب شدن موتور یک قایق ریسک غیرسیستماتیک است؛ طوفان سراسری اقیانوس ریسک سیستماتیک!",
      en: "One boat springing a leak is unsystematic risk; a hurricane sweeping the whole ocean is systematic risk.",
    },
    inConversation: {
      fa: "«بازار هیچ پاداش اضافه‌ای برای تحمل ریسک غیرسیستماتیک نمی‌دهد چون با خرید یک صندوق شاخصی به‌رایگان قابل حذف است.»",
      en: "“Diversification eliminates unsystematic risk, leaving you compensated mainly for bearing systematic market risk.”",
    },
    related: ["Diversification", "Beta", "Hedging"],
  },
  {
    term: "Efficient Frontier",
    fa: "مرز کارای سبد (نظریهٔ مدرن پورتفولیو)",
    category: "portfolio-risk",
    spotlight: "niche",
    definition: {
      fa: "منحنی برندهٔ نوبل هری مارکوویتز که مجموعه‌ای از بهینه‌ترین ترکیب‌های سبد دارایی را نشان می‌دهد: بالاترین بازده مورد انتظار ممکن به ازای هر سطح مشخص از ریسک.",
      en: "Harry Markowitz's Nobel-winning curve representing optimal portfolios that deliver the highest expected return for each level of risk — any portfolio below the curve is inefficient.",
    },
    analogy: {
      fa: "خط طلایی بهره‌وری: هر سبدی زیر این منحنی یعنی می‌توانستید با همان ریسک، بازده بیشتر — یا با همان بازده، استرس کمتری داشته باشید.",
      en: "The optimal Pareto edge of investing: sitting below the frontier means taking unnecessary risk for zero extra reward.",
    },
    inConversation: {
      fa: "«اضافه کردن ۲۰٪ اوراق دولتی به سبد ۱۰۰٪ سهام، اغلب ریسک را شدیداً کم می‌کند و سبد را به سمت Efficient Frontier هل می‌دهد.»",
      en: "“Combining imperfectly correlated assets bows the portfolio curve leftward toward the Efficient Frontier.”",
    },
    related: ["Asset Allocation", "Sharpe Ratio", "Correlation"],
  },
  {
    term: "Value at Risk (VaR)",
    fa: "ارزش در معرض ریسک (VaR)",
    category: "portfolio-risk",
    spotlight: "niche",
    definition: {
      fa: "معیار استاندارد ریسک در بانک‌ها و صندوق‌ها که تخمین می‌زند در یک بازهٔ زمانی مشخص و با سطح اطمینان معین (مثلاً ۹۵٪ در یک روز)، حداکثر زیان احتمالی چقدر است — اما عمق فاجعه در ۵٪ بحرانی را نمی‌گوید!",
      en: "An institutional risk metric estimating the maximum expected loss over a set time window at a given confidence level (e.g., 95% 1-day VaR) — though it ignores extreme tail severity.",
    },
    analogy: {
      fa: "مثل گفتن اینکه «۹۹ روز از ۱۰۰ روز ارتفاع موج از ۲ متر بیشتر نمی‌شود» — ولی هیچ حرفی دربارهٔ ارتفاع سونامیِ روزِ صدم نمی‌زند.",
      en: "Tells you how high waves reach on 99 normal days, without telling you how tall the 100th-day tsunami will be.",
    },
    inConversation: {
      fa: "«بعد از بحران ۲۰۰۸، بانک‌ها کنار VaR از تست استرس و Expected Shortfall برای اندازه‌گیری ریسک دم‌کلفت (Tail Risk) استفاده می‌کنند.»",
      en: "“Risk desks pair VaR with stress testing because VaR underestimates rare fat-tail crashes.”",
    },
    related: ["Maximum Drawdown", "Monte Carlo Simulation", "Standard Deviation (Volatility)"],
  },
  {
    term: "Hedge Fund",
    fa: "صندوق پوشش ریسک (هج فاند)",
    category: "portfolio-risk",
    spotlight: "niche",
    definition: {
      fa: "صندوق سرمایه‌گذاری خصوصی مخصوص سرمایه‌گذاران نهادی و ثروتمند که آزادی عمل کامل در استفاده از فروش استقراضی، اهرم، مشتقات و استراتژی‌های کوانت دارد (اغلب با ساختار کارمزد ۲٪ مدیریت + ۲۰٪ سود).",
      en: "A private investment partnership for accredited/institutional investors allowed to use short selling, leverage, derivatives, and quant strategies — traditionally charging '2 and 20' fees.",
    },
    analogy: {
      fa: "اگر صندوق‌های عادی اتوبوس‌های مسیر ثابت با قوانین سخت‌اند، هج فاند خودروی مسابقه‌ای آفرود است که هر مسیری (بالا یا پایین) را می‌تواند براند.",
      en: "Unconstrained investment vehicles able to bet on falling prices, macro trends, or arbitrage — not just buying stocks.",
    },
    inConversation: {
      fa: "«نام Hedge Fund در اصل از پوشش ریسک می‌آید، اما امروز بسیاری از آن‌ها استراتژی‌های پرریسک و اهرمی دارند.»",
      en: "“Top multi-manager hedge funds chase low-volatility market-neutral alpha rather than raw market exposure.”",
    },
    related: ["Alpha", "Short Selling", "Arbitrage"],
  },

  /* ────────────────────── Corporate Finance, M&A & VC/PE (18) ────────────────────── */
  {
    term: "WACC (Weighted Average Cost of Capital)",
    fa: "میانگین موزون هزینهٔ سرمایه (WACC)",
    category: "corporate-ma-vc",
    definition: {
      fa: "میانگین نرخ بازده‌ای که یک شرکت باید به تمام تأمین‌کنندگان سرمایه‌اش (هم سهام‌داران و هم وام‌دهندگان، با لحاظ سپر مالیاتی بهره) بپردازد؛ خط‌کش حداقل بازده برای پذیرش پروژه‌ها و نرخ تنزیل در DCF.",
      en: "A firm's blended cost of financing across equity and after-tax debt — acting as both the hurdle rate for new projects and the discount rate in DCF valuation.",
    },
    analogy: {
      fa: "مثل حداقل سرعتی که باید از آن جلو بزنید تا مسابقه را ببرید: هر پروژه‌ای با بازده کمتر از WACC در واقع ثروت شرکت را می‌سوزاند.",
      en: "The company's hurdle bar: any new investment returning less than WACC destroys shareholder value.",
    },
    inConversation: {
      fa: "«با بالا رفتن نرخ بهرهٔ پایه، WACC شرکت‌ها بالا رفت و ارزش فعلی سودهای دورِ استارتاپ‌ها کاهش پیدا کرد.»",
      en: "“Higher interest rates push WACC up, reducing the present value of distant cash flows in a DCF.”",
    },
    related: ["Discounted Cash Flow (DCF)", "ROIC (Return on Invested Capital)", "Capital Structure"],
  },
  {
    term: "Capital Structure",
    fa: "ساختار سرمایه",
    category: "corporate-ma-vc",
    definition: {
      fa: "ترکیب دقیق بدهی (وام بانکی، اوراق قرضه) و حقوق صاحبان سهام (سرمایهٔ مالکان) که یک شرکت برای تأمین مالی دارایی‌ها و رشد خود انتخاب می‌کند.",
      en: "The specific mix of debt (loans, bonds) and equity (common/preferred stock) a business uses to finance its assets and operations.",
    },
    analogy: {
      fa: "نسبت آوردهٔ شخصی به وام بانکی در خرید یک کارخانه: بدهی بیشتر مالیات کمتر و اهرم بیشتر می‌دهد، اما در رکود خطر ورشکستگی را بالا می‌برد.",
      en: "Choosing the balance between your own down payment and a bank mortgage to fund the enterprise.",
    },
    inConversation: {
      fa: "«تیم مالی با جایگزینی بدهی کوتاه‌مدت گران با اوراق بلندمدت، ساختار سرمایهٔ شرکت را ایمن‌تر کرد.»",
      en: "“Optimizing capital structure balances the tax shield of debt against the risk of financial distress.”",
    },
    related: ["WACC (Weighted Average Cost of Capital)", "Debt-to-Equity Ratio", "Senior vs Subordinated Debt"],
  },
  {
    term: "Leverage",
    fa: "اهرم مالی (استفاده از سرمایهٔ قرضی)",
    category: "corporate-ma-vc",
    definition: {
      fa: "بهره‌گیری از پول قرضی (وام، مارجین یا مشتقات) برای کنترل دارایی بزرگ‌تر از سرمایهٔ شخصی — هم سود و هم زیان را با همان ضریب بزرگ‌نمایی می‌کند.",
      en: "Using borrowed capital to amplify potential returns on equity — acting as a double-edged sword that magnifies losses by the exact same multiple.",
    },
    analogy: {
      fa: "مثل خرید خانه با ۲۰٪ پیش‌پرداخت و ۸۰٪ وام (اهرم ۵ برابر): اگر خانه ۲۰٪ گران شود سرمایهٔ شما دو برابر می‌شود، اما اگر ۲۰٪ ارزان شود کل سرمایهٔ شما صفر می‌شود!",
      en: "Buying a house with 20% down (5× leverage): a 20% gain doubles your equity, while a 20% drop wipes it completely out.",
    },
    inConversation: {
      fa: "«اهرم مالی در دوران رونق معجزه می‌کند اما در طوفان نقدینگی همان عاملی است که شرکت‌های سالم را ورشکست می‌کند.»",
      en: "“Leverage speeds up wealth building in calm seas and sinks ships quickly during storms.”",
    },
    related: ["Margin Call", "Debt-to-Equity Ratio", "Leveraged Buyout (LBO)"],
  },
  {
    term: "Debt-to-Equity Ratio",
    fa: "نسبت بدهی به حقوق مالکانه (D/E)",
    category: "corporate-ma-vc",
    definition: {
      fa: "کل بدهی‌های شرکت تقسیم بر حقوق صاحبان سهام؛ نشان می‌دهد کسب‌وکار به ازای هر ۱ واحد سرمایهٔ مالکان، چند واحد از طلبکاران و بانک‌ها قرض گرفته است.",
      en: "Total liabilities (or total debt) divided by shareholders' equity — measuring how heavily a company relies on debt versus owner capital.",
    },
    analogy: {
      fa: "مقایسهٔ پولِ وام‌گرفته با پولِ خودتان در شراکت کسب‌وکار.",
      en: "Measuring how much of the company is funded by lenders compared to its owners.",
    },
    inConversation: {
      fa: "«نسبت D/E را همیشه باید در مقایسه با میانگین همان صنعت سنجید؛ صنایع نیروگاهی طبیعتاً بدهی بالاتری از شرکت‌های نرم‌افزاری دارند.»",
      en: "“Always compare Debt-to-Equity against industry peers — utilities safely carry far more debt than software startups.”",
    },
    related: ["Capital Structure", "Leverage", "Interest Coverage Ratio"],
  },
  {
    term: "Interest Coverage Ratio",
    fa: "نسبت پوشش هزینهٔ بهره",
    category: "corporate-ma-vc",
    definition: {
      fa: "سود عملیاتی (EBIT) تقسیم بر هزینهٔ بهرهٔ سالانهٔ بدهی‌ها؛ نشان می‌دهد سود عادی شرکت چند برابر قبض سود وام‌هایش است (زیر ۲ معمولاً زنگ خطر جدی است).",
      en: "Operating Income (EBIT) divided by annual interest expense — showing how many times over a firm's core profits cover its debt interest bills.",
    },
    analogy: {
      fa: "مثل اینکه چک کنید حقوق ماهانه‌تان چند برابر قسط وام‌هایتان است.",
      en: "Checking how many times your monthly paycheck covers your loan interest bill.",
    },
    inConversation: {
      fa: "«شرکت‌هایی که نسبت پوشش بهرهٔ زیر ۱.۵ دارند در دوره‌های نرخ بهرهٔ بالا به شرکت‌های زامبی تبدیل می‌شوند.»",
      en: "“An interest coverage ratio above 5× signals comfortable breathing room on corporate debt.”",
    },
    related: ["Operating Income (EBIT)", "Default Risk", "Debt-to-Equity Ratio"],
  },
  {
    term: "Venture Capital (VC)",
    fa: "سرمایه‌گذاری جسورانه (ونچر کپیتال)",
    category: "corporate-ma-vc",
    definition: {
      fa: "تأمین مالی استارتاپ‌های نوپا و پرریسک با پتانسیل رشد نمایی در ازای دریافت سهام؛ در منطق VC بسیاری از استارتاپ‌ها شکست می‌خورند اما یک یا دو برندهٔ بزرگ (قانون توان / Power Law) کل سود صندوق را می‌سازند.",
      en: "Institutional equity financing for high-growth, early-stage startups — governed by the Power Law, where one breakout winner pays for an entire portfolio of failures.",
    },
    analogy: {
      fa: "مثل سرمایه‌گذاری روی ۱۰ نهال کمیاب با این آگاهی که ۷ تا خشک می‌شوند اما یکی از آن‌ها تبدیل به درختی می‌شود که کل جنگل را می‌سازد.",
      en: "Backing ten ambitious startups knowing most won't make it, because one 50× outlier returns the entire fund.",
    },
    inConversation: {
      fa: "«پول VC رایگان نیست؛ در مقابلش انتظار رشد سریع و مسیر خروج مشخص (IPO یا خرید توسط شرکت بزرگ‌تر) وجود دارد.»",
      en: "“Venture capital fits startups chasing huge markets, not steady local service businesses.”",
    },
    related: ["Term Sheet", "Pre-Money vs Post-Money Valuation", "Burn Rate & Runway"],
  },
  {
    term: "Private Equity (PE)",
    fa: "سرمایه‌گذاری سهام خصوصی (پرایوت اکوئیتی)",
    category: "corporate-ma-vc",
    definition: {
      fa: "صندوق‌هایی که شرکت‌های بالغ، سودده و غیربورسی (یا شرکت‌های بورسی را برای خصوصی‌کردن) خریداری می‌کنند، عملیات و مالی آن‌ها را بهینه می‌سازند و معمولاً ۳ تا ۷ سال بعد با ارزش بالاتر می‌فروشند.",
      en: "Investment firms that buy mature, cash-generating companies (often taking control stakes), improve operations and capital efficiency, and exit within 3 to 7 years.",
    },
    analogy: {
      fa: "اگر VC روی ایدهٔ نوپا سرمایه‌گذاری می‌کند، Private Equity مثل بازسازی و ارتقای یک هتل قدیمی و سودده و فروش آن به قیمت بالاتر است.",
      en: "Unlike VC betting on young startups, Private Equity buys established businesses to optimize and scale them.",
    },
    inConversation: {
      fa: "«بسیاری از معاملات Private Equity از طریق LBO و با اتکا به جریان نقدی پایدار خود شرکت هدف انجام می‌شود.»",
      en: "“Private equity funds focus on EBITDA expansion, cash conversion, and debt paydown.”",
    },
    related: ["Leveraged Buyout (LBO)", "Venture Capital (VC)", "EV/EBITDA"],
  },
  {
    term: "Leveraged Buyout (LBO)",
    fa: "تملک اهرمی شرکت (LBO)",
    category: "corporate-ma-vc",
    spotlight: "niche",
    definition: {
      fa: "خرید کامل یک شرکت (معمولاً توسط صندوق‌های Private Equity) که در آن بخش عمدهٔ مبلغ خرید (۶۰ تا ۸۰ درصد) از طریق وام با وثیقهٔ دارایی‌ها و جریان نقدی خودِ شرکت خریداری‌شده تأمین می‌شود.",
      en: "Acquiring a company using mostly borrowed money (60–80% debt) secured against the target company's own assets and future cash flows.",
    },
    analogy: {
      fa: "مثل خرید یک مجتمع اجاره‌داری با ۸۰٪ وام بانکی و پرداخت اقساط آن وام از محل اجارهٔ ماهانهٔ همان مستأجرها!",
      en: "Buying a rental apartment building with 80% mortgage debt and letting the building's rent checks pay off the loan.",
    },
    inConversation: {
      fa: "«شرکت ایده‌آل برای LBO باید جریان نقدی پایدار، CapEx پایین و بدهی اولیهٔ اندکی داشته باشد.»",
      en: "“A classic LBO creates high equity returns through debt paydown, operational improvements, and multiple expansion.”",
    },
    related: ["Private Equity (PE)", "Leverage", "Free Cash Flow (FCF)"],
  },
  {
    term: "Mergers & Acquisitions (M&A)",
    fa: "ادغام و تملک شرکت‌ها (M&A)",
    category: "corporate-ma-vc",
    definition: {
      fa: "معاملات راهبردی ترکیب دو شرکت هم‌سطح (ادغام / Merger) یا خرید یک شرکت توسط شرکت بزرگ‌تر (تملک / Acquisition) برای افزایش سهم بازار، دسترسی به فناوری یا کاهش هزینه‌های تکراری.",
      en: "Strategic corporate transactions combining two companies (Merger) or having one company buy another (Acquisition) to grow market share, acquire tech, or cut overlapping costs.",
    },
    analogy: {
      fa: "ازدواج یا خرید کسب‌وکارها در سطح کلان — جایی که بانک‌های سرمایه‌گذاری، ارزش‌گذاران و وکلای شرکتی نقش اصلی را دارند.",
      en: "Corporate marriages and takeovers designed to build scale faster than organic growth allows.",
    },
    inConversation: {
      fa: "«در تملک شرکتی، همیشه بررسی کن معامله برای EPS شرکت خریدار افزاینده (Accretive) است یا کاهنده (Dilutive).»",
      en: "“Most M&A failures happen during messy post-merger cultural integration, not in the spreadsheet.”",
    },
    related: ["Synergy", "Goodwill", "Due Diligence"],
  },
  {
    term: "Synergy",
    fa: "هم‌افزایی در ادغام",
    category: "corporate-ma-vc",
    definition: {
      fa: "ارزش اضافه‌ای که پس از ترکیب دو شرکت خلق می‌شود (۱ + ۱ = ۳) — یا از طریق حذف هزینه‌های تکراری (Cost Synergy) یا فروش متقابل محصولات به مشتریان هم (Revenue Synergy).",
      en: "The extra value unlocked when two companies combine (1 + 1 = 3), achieved via Cost Synergies (cutting duplicate overhead) or Revenue Synergies (cross-selling).",
    },
    analogy: {
      fa: "وقتی دو شرکت پخش ادغام می‌شوند، دیگر لازم نیست دو کامیون نیمه‌خالی هر روز یک خیابان را طی کنند.",
      en: "Merging two delivery networks so one full truck runs the route instead of two half-empty ones.",
    },
    inConversation: {
      fa: "«تحلیلگران حرفه‌ای به Cost Synergy اعتماد بیشتری دارند چون در دسترس‌تر است، اما Revenue Synergy اغلب خوش‌بینانه برآورد می‌شود.»",
      en: "“Buyers often overpay for M&A targets by assuming optimistic revenue synergies that never materialize.”",
    },
    related: ["Mergers & Acquisitions (M&A)", "Goodwill", "Enterprise Value (EV)"],
  },
  {
    term: "Pre-Money vs Post-Money Valuation",
    fa: "ارزش‌گذاری پیش از سرمایه در برابر پس از سرمایه",
    category: "corporate-ma-vc",
    definition: {
      fa: "ارزش شرکت درست پیش از ورود پول سرمایه‌گذار جدید (Pre-Money) در برابر ارزش آن بلافاصله پس از واریز پول تازه (Post-Money = Pre-Money + مبلغ سرمایه‌گذاری)؛ درصد سهم سرمایه‌گذار از تقسیم سرمایه بر Post-Money به دست می‌آید.",
      en: "Pre-Money is a startup's agreed value right before new funding; Post-Money equals Pre-Money plus the new cash — investor ownership equals Investment ÷ Post-Money.",
    },
    analogy: {
      fa: "اگر استارتاپ شما ۸ میلیون دلار ارزش دارد (Pre-Money) و ۲ میلیون دلار جذب می‌کنید، ارزش جدید ۱۰ میلیون (Post-Money) و سهم سرمایه‌گذار ۲۰٪ است، نه ۲۵٪!",
      en: "Raising $2M on an $8M pre-money valuation creates a $10M post-money company, giving the investor 20%.",
    },
    inConversation: {
      fa: "«هنگام خواندن Term Sheet و قرارداد SAFE حتماً چک کن سقف ارزش‌گذاری (Valuation Cap) بر مبنای Post-Money است یا Pre-Money.»",
      en: "“Always clarify whether a term sheet quotes pre-money or post-money valuation — confusing the two shifts ownership meaningfully.”",
    },
    related: ["Term Sheet", "SAFE Note", "Dilution"],
  },
  {
    term: "Term Sheet",
    fa: "برگهٔ شرایط سرمایه‌گذاری (ترم‌شیت)",
    category: "corporate-ma-vc",
    definition: {
      fa: "سند خلاصه و عمدتاً غیرالزام‌آور (معمولاً ۳ تا ۶ صفحه) که شرایط کلیدی اقتصادی و کنترلی یک دور جذب سرمایه را پیش از نگارش قراردادهای حقوقی مفصل مشخص می‌کند.",
      en: "A concise blueprint outlining the economic and governance terms of a venture investment (valuation, liquidation preference, board seats) before lawyers draft final contracts.",
    },
    analogy: {
      fa: "مثل تفاهم‌نامهٔ اصلی پیش از رفتن به محضر: روی دو موضوع اصلی توافق می‌شود — اقتصاد معامله (سهم و پول) و کنترل (کرسی هیئت‌مدیره و حق وتو).",
      en: "The engagement agreement of startup fundraising — splitting every clause into economics and control.",
    },
    inConversation: {
      fa: "«ارزش‌گذاری بالا در Term Sheet ممکن است زیر بندهای سخت‌گیرانهٔ Liquidation Preference و حق وتو پنهان شده باشد.»",
      en: "“A lower valuation with clean standard terms often beats a flashy valuation packed with harsh term-sheet preferences.”",
    },
    related: ["Liquidation Preference", "Pre-Money vs Post-Money Valuation", "Cap Table"],
  },
  {
    term: "Liquidation Preference",
    fa: "اولویت تسویه در خروج (لیکوییدیشن پرفرنس)",
    category: "corporate-ma-vc",
    spotlight: "niche",
    definition: {
      fa: "بندی در سهام ممتاز سرمایه‌گذاران VC که تعیین می‌کند هنگام فروش یا انحلال شرکت، سرمایه‌گذار اول حداقل اصل پولش (مثلاً 1x Non-Participating) را برداشت کند و سپس باقی‌مانده بین سهام‌داران عادی و بنیان‌گذاران تقسیم شود.",
      en: "A preferred-stock clause dictating who gets paid first in an acquisition or wind-down — standard is 1× non-participating, protecting VCs in modest exits.",
    },
    analogy: {
      fa: "مثل نوبت اول در تقسیم پول فروش استارتاپ: اگر شرکت با مبلغی کمتر از سرمایه‌های جذب‌شده فروخته شود، اولویت تسویه تعیین می‌کند آیا چیزی به بنیان‌گذاران و کارکنان می‌رسد یا نه.",
      en: "The payout waterfall at exit: determines whether founders share proceeds or preferred investors recover their stake first.",
    },
    inConversation: {
      fa: "«اولویت تسویهٔ 1x Non-Participating استاندارد منصفانهٔ بازار است؛ اما بند Participating یا 2x می‌تواند سهم بنیان‌گذاران را در خروج‌های متوسط ببلعد.»",
      en: "“Watch out for participating preferred clauses — they let investors double-dip at exit.”",
    },
    related: ["Term Sheet", "Cap Table", "Venture Capital (VC)"],
  },
  {
    term: "Cap Table",
    fa: "جدول سهام‌داری (کپ تیبل)",
    category: "corporate-ma-vc",
    definition: {
      fa: "جدول رسمی ساختار مالکیت یک شرکت که نام تک‌تک سهام‌داران، نوع سهام (عادی/ممتاز)، استخر آپشن کارکنان (ESOP)، اوراق قابل‌تبدیل و درصد دقیق مالکیت هر فرد را نشان می‌دهد.",
      en: "The master ledger detailing every equity owner of a company — common stock, preferred shares, employee option pools, SAFEs, and exact ownership percentages.",
    },
    analogy: {
      fa: "نقشهٔ دقیق برش‌های کیک مالکیت شرکت از روز تأسیس تا پس از هر راند سرمایه‌گذاری.",
      en: "The official blueprint showing exactly who owns which slice of the company.",
    },
    inConversation: {
      fa: "«یک Cap Table شلوغ یا دارای سهام‌داران غیرفعال با درصد بالا (Dead Equity) اغلب باعث عقب‌نشینی سرمایه‌گذاران سری A می‌شود.»",
      en: "“Keeping a clean cap table is essential before institutional Series A due diligence.”",
    },
    related: ["Dilution", "Term Sheet", "SAFE Note"],
  },
  {
    term: "Burn Rate & Runway",
    fa: "نرخ سوخت نقدینگی و طول باند پرواز",
    category: "corporate-ma-vc",
    definition: {
      fa: "Burn Rate میزان خالص پول نقدی است که یک استارتاپ هر ماه بیشتر از درآمدش خرج می‌کند؛ Runway برابر «کل نقدینگی موجود ÷ Burn Rate ماهانه» است و نشان می‌دهد چند ماه تا تمام‌شدن پول فرصت دارد.",
      en: "Net Burn Rate is the monthly cash a startup spends beyond revenue; Runway (Cash ÷ Net Burn) tells you how many months remain before the bank account hits zero.",
    },
    analogy: {
      fa: "سوخت داخل باک هواپیما و تعداد کیلومتری که تا رسیدن به فرودگاه (سودآوری یا جذب سرمایهٔ بعدی) باقی مانده است.",
      en: "Fuel consumption per hour and miles left before the plane must reach profitability or refuel.",
    },
    inConversation: {
      fa: "«استارتاپ‌ها معمولاً باید ۶ ماه پیش از تمام شدن Runway فرآیند جذب سرمایهٔ بعدی را شروع کنند.»",
      en: "“Cutting monthly net burn from $150k to $100k immediately stretched their runway from 10 to 15 months.”",
    },
    related: ["Venture Capital (VC)", "Cash Flow Statement", "Working Capital"],
  },
  {
    term: "SAFE Note",
    fa: "قرارداد سیف (حق مالکیت ساده برای آینده)",
    category: "corporate-ma-vc",
    spotlight: "niche",
    definition: {
      fa: "ابزار استاندارد جذب سرمایهٔ بذری (ابداع Y Combinator) که نه وام است و نه بهره و سررسید دارد؛ سرمایه‌گذار امروز پول می‌دهد و این قرارداد در راند قیمت‌گذاری‌شدهٔ بعدی با سقف ارزش‌گذاری (Cap) یا تخفیف به سهام تبدیل می‌شود.",
      en: "Simple Agreement for Future Equity (created by Y Combinator): a fast, debt-free seed contract with no interest or maturity date that converts into preferred shares at the next priced round.",
    },
    analogy: {
      fa: "مثل پیش‌خرید سریع سهم استارتاپ با توافق روی یک سقف قیمت (Valuation Cap) تا بدون ماه‌ها هزینهٔ وکالت، کار سریع جلو برود.",
      en: "A streamlined voucher for future equity that lets early startups raise money in days instead of months.",
    },
    inConversation: {
      fa: "«بنیان‌گذاران اگر چند SAFE پی‌درپی با سقف‌های مختلف امضا کنند و اثر تجمعی‌شان را محاسبه نکنند، در راند بعدی با Dilution غافلگیر می‌شوند.»",
      en: "“Track every Post-Money SAFE stacked on your cap table so conversion math never surprises you.”",
    },
    related: ["Convertible Note", "Pre-Money vs Post-Money Valuation", "Cap Table"],
  },
  {
    term: "Convertible Note",
    fa: "اوراق بدهی قابل تبدیل به سهام",
    category: "corporate-ma-vc",
    spotlight: "niche",
    definition: {
      fa: "وام کوتاه‌مدت به یک استارتاپ یا شرکت که نرخ بهره و تاریخ سررسید دارد، اما به جای بازپرداخت نقدی قرار است در دور جذب سرمایهٔ بعدی (معمولاً با ۲۰٪ تخفیف یا سقف قیمت) به سهام تبدیل شود.",
      en: "A short-term loan with interest and a maturity date designed to convert into equity (typically at a discount or valuation cap) during the company's next funding round.",
    },
    analogy: {
      fa: "بلیت دوکاره: اگر استارتاپ رشد کرد تبدیل به سهام ارزشمند می‌شود؛ اگر رشد نکرد در سررسید حکم بدهی دارد.",
      en: "A hybrid bridge instrument starting as debt and morphing into shares when the priced round closes.",
    },
    inConversation: {
      fa: "«برخلاف SAFE، در Convertible Note تاریخ سررسید (Maturity Date) و نرخ بهرهٔ سالانه وجود دارد.»",
      en: "“Founders often prefer SAFEs over convertible notes to avoid debt maturity overhangs.”",
    },
    related: ["SAFE Note", "Term Sheet", "Mezzanine Debt"],
  },
  {
    term: "Due Diligence",
    fa: "راستی‌آزمایی و ارزیابی جامع (دیو دیلیجنس)",
    category: "corporate-ma-vc",
    definition: {
      fa: "بررسی دقیق و عمیق مالی، حقوقی، مالیاتی، فنی و تجاری یک شرکت یا دارایی پیش از امضای قرارداد نهایی سرمایه‌گذاری، خرید یا ادغام تا هیچ ریسک پنهانی باقی نماند.",
      en: "The comprehensive financial, legal, tax, commercial, and technical audit performed before closing an investment, acquisition, or major loan.",
    },
    analogy: {
      fa: "مثل بردن خودروی کارکرده به کارشناسی رنگ، موتور، شاسی و استعلام سند پیش از پرداخت پول.",
      en: "Inspecting the roof, foundation, plumbing, and title deed thoroughly before signing the house purchase.",
    },
    inConversation: {
      fa: "«اتاق دادهٔ منظم (Data Room) سرعت Due Diligence را دو برابر می‌کند و اعتماد سرمایه‌گذار را بالا می‌برد.»",
      en: "“Financial due diligence uncovered unrecorded tax liabilities that shaved 15% off the acquisition price.”",
    },
    related: ["Mergers & Acquisitions (M&A)", "Term Sheet", "Balance Sheet"],
  },
];
