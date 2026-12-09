import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Finance Glossary (Part 3/6): Fixed Income & Bonds (18) & Derivatives & Hedging (18) = 36 terms.
 * Consumed by: src/data/finance/glossary/index.ts
 */
export const financeTermsBondsDerivatives: GlossaryTerm[] = [
  /* ───────────────────────── Fixed Income, Bonds & Credit (18) ───────────────────────── */
  {
    term: "Bond",
    fa: "اوراق قرضه (اوراق بدهی)",
    category: "fixed-income-bonds",
    definition: {
      fa: "سند بدهی قابل‌معامله‌ای که دولت یا شرکت منتشر می‌کند: شما پول قرض می‌دهید و ناشر متعهد می‌شود در بازه‌های منظم سود ثابت (کوپن) بدهد و در سررسید اصل مبلغ را برگرداند.",
      en: "A tradable loan contract issued by a government or corporation: investors lend cash in exchange for regular coupon payments and full principal repayment at maturity.",
    },
    analogy: {
      fa: "در سهام شما «شریک» کارخانه می‌شوید؛ در اوراق قرضه شما «بانکِ وام‌دهنده» به کارخانه هستید.",
      en: "Stocks make you a part-owner of a business; bonds make you its lender.",
    },
    inConversation: {
      fa: "«وقتی نرخ بهرهٔ بازار بالا می‌رود، قیمت اوراق قرضهٔ قدیمی که کوپن پایین‌تری دارند افت می‌کند.»",
      en: "“Bond prices and interest rates move in opposite directions like two ends of a seesaw.”",
    },
    related: ["Coupon Rate", "Yield to Maturity (YTM)", "Duration"],
  },
  {
    term: "Coupon Rate",
    fa: "نرخ کوپن (سود اسمی اوراق)",
    category: "fixed-income-bonds",
    definition: {
      fa: "درصد سود سالانهٔ ثابتی که روی ارزش اسمی (Par Value) یک ورقهٔ قرضه نوشته شده و تا سررسید به دارنده پرداخت می‌شود — حتی اگر قیمت معاملهٔ ورقه در بازار تغییر کند.",
      en: "The fixed annual interest percentage paid on a bond's face (par) value until maturity, regardless of how the bond's market price fluctuates.",
    },
    analogy: {
      fa: "مثل اجارهٔ ثابت درج‌شده در قرارداد: اگر قیمت خود ملک در بازار عوض شود، نرخ بازده واقعی عوض می‌شود اما مبلغ کوپن ثابت می‌ماند.",
      en: "A fixed rent check printed on the contract — while the market price of the bond rises or falls around it.",
    },
    inConversation: {
      fa: "«کوپن ورقه ۵ درصد است اما چون با تخفیف ۹۲۰ دلاری معامله می‌شود، بازده تا سررسید (YTM) آن بالاتر است.»",
      en: "“The coupon rate stays 5%, but buying the bond below par lifts your Yield to Maturity above 5%.”",
    },
    related: ["Bond", "Par Value (Face Value)", "Yield to Maturity (YTM)"],
  },
  {
    term: "Yield to Maturity (YTM)",
    fa: "بازده تا سررسید (YTM)",
    category: "fixed-income-bonds",
    definition: {
      fa: "بازده سالانهٔ واقعی یک ورقهٔ قرضه در صورتی که آن را با قیمت امروز بخرید و تا روز سررسید نگه دارید — ترکیبی از تمام کوپن‌ها به‌علاوهٔ سود یا زیانِ تفاوت قیمت خرید با ارزش اسمی.",
      en: "The true annualized return an investor earns by buying a bond at today's market price and holding it to maturity, factoring in all coupons plus any discount or premium to par.",
    },
    analogy: {
      fa: "نمرهٔ نهایی واقعی اوراق: اجازه می‌دهد یک ورقهٔ با کوپن کم و قیمت ارزان را منصفانه با یک ورقهٔ با کوپن بالا و قیمت گران مقایسه کنید.",
      en: "The universal equalizer letting you compare low-coupon discount bonds directly against high-coupon bonds.",
    },
    inConversation: {
      fa: "«در اوراق خزانهٔ اسلامی (اخزا) که کوپن ندارند، تمام بازده سرمایه‌گذار از همین YTM و خرید زیر قیمت اسمی می‌آید.»",
      en: "“Always compare bonds by YTM rather than coupon rate alone.”",
    },
    related: ["Bond", "Coupon Rate", "Zero-Coupon Bond"],
  },
  {
    term: "Duration",
    fa: "دیرش (حساسیت قیمت اوراق به نرخ بهره)",
    category: "fixed-income-bonds",
    definition: {
      fa: "شاخصی بر حسب سال که نشان می‌دهد به ازای هر ۱ درصد افزایش در نرخ بهرهٔ بازار، قیمت یک ورقه یا صندوق اوراق تقریباً چند درصد افت می‌کند (مثلاً دیرش ۸ یعنی حدود ۸٪ افت قیمت).",
      en: "A measure of a bond's sensitivity to interest-rate changes: a duration of 7 means a 1% jump in rates pushes the bond's price down roughly 7%.",
    },
    analogy: {
      fa: "مثل طول اهرم الاکلنگ نرخ بهره: هرچه سررسید اوراق طولانی‌تر و کوپنش کمتر باشد، دیرش بزرگ‌تر و نوسان قیمتش شدیدتر است.",
      en: "The length of the interest-rate seesaw arm — longer maturity means bigger price swings when yields move.",
    },
    inConversation: {
      fa: "«در سال ۲۰۲۲ بانک‌هایی که اوراق دولتی با Duration ده ساله خریده بودند با افزایش سریع نرخ بهره ضرر دفتری سنگینی دیدند.»",
      en: "“Shortening portfolio duration protects bondholders when the central bank is actively hiking rates.”",
    },
    related: ["Convexity", "Bond", "Policy Interest Rate"],
  },
  {
    term: "Convexity",
    fa: "تحدب اوراق (انحنای رابطهٔ قیمت و بازده)",
    category: "fixed-income-bonds",
    spotlight: "niche",
    definition: {
      fa: "مشتق دوم رابطهٔ قیمت اوراق و نرخ بهره: در اوراق عادی، تحدب مثبت باعث می‌شود وقتی نرخ بهره افت می‌کند قیمت بیشتر رشد کند تا زمانی که نرخ بهره به همان اندازه بالا می‌رود.",
      en: "The curvature in the bond price–yield relationship: positive convexity is a built-in bonus where bond prices gain more when yields fall than they lose when yields rise equally.",
    },
    analogy: {
      fa: "دیرش خط راستِ تقریبی است؛ تحدب انحنای واقعی مسیر است که در تغییرات بزرگ نرخ بهره به نفع دارندهٔ اوراق عمل می‌کند.",
      en: "Duration is a straight tangent line; convexity is the helpful upward curve that cushions rate spikes.",
    },
    inConversation: {
      fa: "«اوراق قابل بازخرید (Callable) به‌خاطر سقف قیمت، تحدب منفی دارند و همین باعث می‌شود بازده بالاتری بطلبند.»",
      en: "“Callable mortgage bonds exhibit negative convexity because homeowners refinance when rates drop.”",
    },
    related: ["Duration", "Callable Bond", "Bond"],
  },
  {
    term: "Credit Spread",
    fa: "شکاف اعتباری (صرف ریسک نکول)",
    category: "fixed-income-bonds",
    definition: {
      fa: "تفاوت بازده (معمولاً بر حسب واحد پایه bps) میان یک ورقهٔ قرضهٔ شرکتی و یک ورقهٔ دولتی بدون ریسک با سررسید یکسان؛ هرچه بازار نگران‌تر باشد، این شکاف بازتر می‌شود.",
      en: "The extra yield (in basis points) a corporate bond pays over an equal-maturity government treasury to compensate lenders for default risk.",
    },
    analogy: {
      fa: "پاداش اضافه‌ای که برای قرض دادن پول به یک شرکت خصوصی نسبت به قرض دادن به دولت مطالبه می‌کنید.",
      en: "The extra interest toll charged to a corporate borrower above risk-free government rates.",
    },
    inConversation: {
      fa: "«باز شدن ناگهانی Credit Spread در اوراق پرریسک اغلب زودتر از بازار سهام خبر از تنش اعتباری می‌دهد.»",
      en: "“Widening high-yield credit spreads are an early barometer of tightening financial conditions.”",
    },
    related: ["Basis Point (bps)", "High-Yield (Junk) Bond", "Default Risk"],
  },
  {
    term: "Investment Grade",
    fa: "اوراق با درجهٔ سرمایه‌گذاری (کم‌ریسک)",
    category: "fixed-income-bonds",
    definition: {
      fa: "اوراق بدهی دولت‌ها یا شرکت‌های معتبر با رتبهٔ اعتباری BBB- / Baa3 و بالاتر (تا AAA) که احتمال نکول پایینی دارند و صندوق‌های بازنشستگی مجاز به خرید آن‌ها هستند.",
      en: "Bonds rated BBB− / Baa3 or higher by major rating agencies, indicating strong repayment capacity and low historical default rates.",
    },
    analogy: {
      fa: "مثل مشتریان خوش‌حسابِ درجه‌یک که بانک با کمترین نرخ سود به آن‌ها وام می‌دهد.",
      en: "The blue-chip borrowers of the debt market that pension funds and insurers rely on.",
    },
    inConversation: {
      fa: "«اگر رتبهٔ شرکتی از Investment Grade به Junk سقوط کند (Fallen Angel)، بسیاری از صندوق‌ها طبق اساسنامه مجبور به فروش اوراقش می‌شوند.»",
      en: "“Losing investment-grade status triggers forced selling by institutional mandates.”",
    },
    related: ["High-Yield (Junk) Bond", "Rating Agency", "Credit Spread"],
  },
  {
    term: "High-Yield (Junk) Bond",
    fa: "اوراق پربازده (پُرریسک / جانک باند)",
    category: "fixed-income-bonds",
    definition: {
      fa: "اوراق بدهی شرکت‌هایی با رتبهٔ اعتباری پایین‌تر از Investment Grade (BB+ و پایین‌تر) که برای جذب سرمایه‌گذار ناچار به پرداخت نرخ سود به‌مراتب بالاتر از اوراق دولتی هستند.",
      en: "Corporate bonds rated below investment grade (BB+ / Ba1 or lower) offering higher coupons to compensate investors for elevated default risk.",
    },
    analogy: {
      fa: "مثل وام دادن به یک کسب‌وکارِ بدهکار در قبال سود خیلی بالا: سودش جذاب است اما در رکود رفتارش شبیه سهام پرنوسان می‌شود.",
      en: "Debt that behaves halfway like stocks during downturns — paying juicy coupons when times are good, taking hits in recessions.",
    },
    inConversation: {
      fa: "«در رکود اقتصادی، اوراق High-Yield هم‌زمان با سهام افت می‌کنند و مثل اوراق خزانه نقش پناهگاه امن ندارند.»",
      en: "“High-yield bonds correlate closely with equities during stress, unlike government treasuries.”",
    },
    related: ["Investment Grade", "Credit Spread", "Default Risk"],
  },
  {
    term: "Treasury Bill (T-Bill)",
    fa: "اسناد خزانهٔ کوتاه‌مدت (تی‌بیل)",
    category: "fixed-income-bonds",
    definition: {
      fa: "اوراق بدهی دولتی کوتاه‌مدت (سررسید ۴ هفته تا یک سال) که بدون کوپن و زیر قیمت اسمی فروخته می‌شوند و در سررسید به قیمت کامل تسویه می‌شوند — معیار جهانی «نرخ بدون ریسک».",
      en: "Short-term sovereign debt maturing in one year or less, sold at a discount to face value — serving as the global benchmark for the risk-free rate.",
    },
    analogy: {
      fa: "خرید یک چک ۱٬۰۰۰ دلاریِ تضمینی دولت به قیمت ۹۵۰ دلار که یک سال بعد دقیقاً ۱٬۰۰۰ دلار نقد می‌شود.",
      en: "Buying a government-guaranteed $1,000 voucher today for $950 that pays $1,000 in 12 months.",
    },
    inConversation: {
      fa: "«اسناد خزانهٔ کوتاه‌مدت تقریباً هیچ ریسک دیرشی ندارند و بهترین پارکینگ نقدینگی کوتاه‌مدت‌اند.»",
      en: "“3-month T-Bills carry near-zero duration risk and anchor money-market yields.”",
    },
    related: ["Zero-Coupon Bond", "Yield Curve", "Sovereign Debt"],
  },
  {
    term: "Zero-Coupon Bond",
    fa: "اوراق بدون کوپن (با تخفیف)",
    category: "fixed-income-bonds",
    definition: {
      fa: "ورقهٔ قرضه‌ای که در طول دوره هیچ سود دوره‌ای پرداخت نمی‌کند، بلکه با تخفیف عمیق نسبت به ارزش اسمی فروخته می‌شود و کل سود در روز سررسید تحقق می‌یابد (مثل اسناد خزانه اسلامی).",
      en: "A bond that pays zero periodic interest coupons and instead trades at a deep discount to par, delivering its entire return at maturity.",
    },
    analogy: {
      fa: "مثل خرید کارت هدیهٔ ۱۰ میلیون تومانی به قیمت ۷ میلیون که دو سال دیگر قابل خرج است.",
      en: "Buying a $1,000 certificate for $700 today and collecting the full $1,000 years later.",
    },
    inConversation: {
      fa: "«اوراق Zero-Coupon بلندمدت بالاترین Duration و حساسیت ممکن را نسبت به تغییر نرخ بهره دارند.»",
      en: "“Because all cash arrives on the final day, a zero-coupon bond's duration equals its full maturity.”",
    },
    related: ["Treasury Bill (T-Bill)", "Yield to Maturity (YTM)", "Duration"],
  },
  {
    term: "Callable Bond",
    fa: "اوراق قابل بازخرید پیش از موعد",
    category: "fixed-income-bonds",
    spotlight: "niche",
    definition: {
      fa: "ورقهٔ قرضه‌ای که به ناشر حق می‌دهد پیش از سررسید اصل آن را تسویه کند و جمع‌آوری نماید — معمولاً زمانی که نرخ‌های بهره افت کرده و ناشر می‌تواند وام ارزان‌تر بگیرد.",
      en: "A bond giving the issuer the right to redeem and retire the debt before maturity — typically exercised when interest rates fall so the issuer can refinance cheaper.",
    },
    analogy: {
      fa: "مثل وام مسکنی که وام‌گیرنده هر وقت نرخ بهره کم شد آن را زودتر می‌بندد و وام ارزان‌تر می‌گیرد — پس وام‌دهنده اول کار نرخ بالاتری می‌خواهد.",
      en: "Like a borrower refinancing a mortgage the moment rates drop — great for the issuer, capping upside for the bondholder.",
    },
    inConversation: {
      fa: "«در ارزیابی اوراق Callable به‌جای YTM باید شاخص Yield to Worst (بدترین بازده ممکن) را بررسی کرد.»",
      en: "“Always quote Yield to Worst (YTW) on callable corporate bonds.”",
    },
    related: ["Convexity", "Bond", "Yield to Maturity (YTM)"],
  },
  {
    term: "Municipal Bond",
    fa: "اوراق مشارکت شهری (شهرداری)",
    category: "fixed-income-bonds",
    spotlight: "niche",
    definition: {
      fa: "اوراق بدهی منتشرشده توسط شهرداری‌ها یا ایالت‌ها برای ساخت مترو، مدرسه، پل و زیرساخت شهری که در بسیاری از کشورها (مثل آمریکا) سود آن از مالیات فدرال معاف است.",
      en: "Debt issued by states, cities, or local authorities to fund schools, transit, and infrastructure — often paying interest exempt from federal income tax.",
    },
    analogy: {
      fa: "قرض دادن به شهر خودتان برای ساخت خط مترو در ازای سود ثابت و معافیت مالیاتی.",
      en: "Financing your city's bridges and hospitals in return for tax-free coupon income.",
    },
    inConversation: {
      fa: "«برای افراد در بالاترین پلهٔ مالیاتی، بازده معادل مالیاتی اوراق Municipal از اوراق شرکتی بهتر می‌شود.»",
      en: "“High-bracket investors compare munis against corporates using Tax-Equivalent Yield.”",
    },
    related: ["Bond", "Tax-Advantaged Account", "Sovereign Debt"],
  },
  {
    term: "TIPS (Inflation-Protected Bond)",
    fa: "اوراق مصون در برابر تورم (TIPS)",
    category: "fixed-income-bonds",
    spotlight: "niche",
    definition: {
      fa: "اوراق دولتی ویژه‌ای که اصل مبلغ (Par Value) آن‌ها به‌طور مستقیم با شاخص تورم (CPI) تعدیل می‌شود تا قدرت خرید واقعی سرمایه‌گذار در تورم‌های غافلگیرکننده حفظ شود.",
      en: "Treasury Inflation-Protected Securities whose principal automatically adjusts upward with CPI inflation, shielding investors' real purchasing power.",
    },
    analogy: {
      fa: "ورقهٔ قرضه‌ای که هر بار تورم بالا می‌رود، اصل بدهی‌اش خودکار همراه با قیمت‌ها رشد می‌کند.",
      en: "A bond with an inflation thermostat welded to its principal balance.",
    },
    inConversation: {
      fa: "«تفاوت بازده اوراق خزانهٔ عادی و TIPS دقیقاً تورم مورد انتظار بازار (Breakeven Inflation) را نشان می‌دهد.»",
      en: "“The spread between nominal 10-year Treasuries and TIPS gives the market's breakeven inflation forecast.”",
    },
    related: ["CPI (Consumer Price Index)", "Inflation Erosion", "Bond"],
  },
  {
    term: "Default Risk",
    fa: "ریسک نکول (عدم بازپرداخت)",
    category: "fixed-income-bonds",
    definition: {
      fa: "احتمال آنکه وام‌گیرنده (دولت، شرکت یا فرد) نتواند سود دوره‌ای یا اصل بدهی خود را در سررسید پرداخت کند.",
      en: "The probability that a borrower fails to make scheduled interest or principal payments on time.",
    },
    analogy: {
      fa: "ریسک اینکه کسی که به او پول قرض داده‌اید در روز موعد بگوید دستم خالی است.",
      en: "The risk that the borrower simply runs out of cash when the bill comes due.",
    },
    inConversation: {
      fa: "«نسبت پوشش بهره (Interest Coverage) یکی از سریع‌ترین راه‌ها برای سنجش ریسک نکول یک شرکت است.»",
      en: "“High leverage paired with shrinking cash flow is the classic precursor to default risk.”",
    },
    related: ["Credit Spread", "Credit Default Swap (CDS)", "Interest Coverage Ratio"],
  },
  {
    term: "Rating Agency",
    fa: "مؤسسهٔ رتبه‌بندی اعتباری",
    category: "fixed-income-bonds",
    definition: {
      fa: "نهادهای تخصصی ارزیابی اعتبار (مثل S&P، Moody's و Fitch) که توان مالی دولت‌ها و شرکت‌ها را بررسی کرده و با حروفی از AAA (مطمئن‌ترین) تا D (نکول) درجه‌بندی می‌کنند.",
      en: "Independent agencies (such as S&P, Moody's, and Fitch) that evaluate issuers' creditworthiness on letter scales from AAA (highest quality) down to D (default).",
    },
    analogy: {
      fa: "مثل کارشناسان بازرسی فنی خودرو که قبل از خرید، سلامت موتور مالی وام‌گیرنده را نمره‌گذاری می‌کنند.",
      en: "Credit inspectors grading borrowers from AAA down to junk before institutions lend them billions.",
    },
    inConversation: {
      fa: "«کاهش رتبهٔ اعتباری یک کشور توسط مؤسسات رتبه‌بندی، هزینهٔ استقراض خارجی آن را بلافاصله افزایش می‌دهد.»",
      en: "“A downgrade by a major rating agency immediately widens a borrower's bond yields.”",
    },
    related: ["Investment Grade", "High-Yield (Junk) Bond", "Default Risk"],
  },
  {
    term: "Par Value (Face Value)",
    fa: "ارزش اسمی اوراق",
    category: "fixed-income-bonds",
    definition: {
      fa: "مبلغ اصلی درج‌شده روی ورقهٔ قرضه (معمولاً ۱٬۰۰۰ دلار یا ۱۰۰ هزار تومان) که ناشر متعهد است دقیقاً آن را در تاریخ سررسید به دارنده برگرداند.",
      en: "The stated principal amount printed on a bond (typically $1,000) that the issuer promises to repay at maturity.",
    },
    analogy: {
      fa: "عدد چاپ‌شده روی خود چکِ سررسید، صرف‌نظر از اینکه امروز آن چک در بازار ارزان‌تر یا گران‌تر دست‌به‌دست شود.",
      en: "The number printed on the bond certificate — bonds trade at a discount below par or a premium above par.",
    },
    inConversation: {
      fa: "«هرچه به تاریخ سررسید نزدیک‌تر می‌شویم، قیمت بازار اوراق مثل آهن‌ربا به سمت Par Value حرکت می‌کند.»",
      en: "“Known as pull-to-par, a solvent bond's market price converges to face value as maturity approaches.”",
    },
    related: ["Bond", "Coupon Rate", "Yield to Maturity (YTM)"],
  },
  {
    term: "Senior vs Subordinated Debt",
    fa: "بدهی ممتاز در برابر بدهی فرعی (اولویت تسویه)",
    category: "fixed-income-bonds",
    spotlight: "niche",
    definition: {
      fa: "ترتیب صف دریافت پول در صورت ورشکستگی شرکت: طلبکاران بدهی ممتاز (Senior) اولین نفر پولشان را می‌گیرند، سپس بدهی فرعی (Subordinated) و در آخر — اگر چیزی باقی ماند — سهام‌داران عادی.",
      en: "The repayment priority ladder in bankruptcy: Senior debt holders get paid first from company assets, Subordinated (junior) debt next, and common equity shareholders last.",
    },
    analogy: {
      fa: "مثل صف تخلیهٔ یک کشتی: صندلی‌های ردیف اول (Senior) اول نجات پیدا می‌کنند، پس نرخ سود کمتری می‌گیرند؛ ردیف عقب‌تر (Subordinated) سود بالاتری طلب می‌کند.",
      en: "First in line at liquidation takes less risk and earns lower yield; junior debt waits behind them for higher interest.",
    },
    inConversation: {
      fa: "«نرخ بازیابی (Recovery Rate) در بدهی ممتاز با وثیقه بسیار بالاتر از بدهی فرعی بدون وثیقه است.»",
      en: "“Mezzanine financing sits in the subordinated tier between senior bank loans and common equity.”",
    },
    related: ["Mezzanine Debt", "Capital Structure", "Tranche"],
  },
  {
    term: "Eurobond",
    fa: "یوروباند (اوراق قرضهٔ فرامرزی)",
    category: "fixed-income-bonds",
    spotlight: "niche",
    definition: {
      fa: "ورقهٔ قرضه‌ای که به ارزی غیر از ارز رسمی کشورِ محل انتشار صادر می‌شود (مثلاً اوراق دلاری منتشرشده توسط یک شرکت ژاپنی در بازار لندن) — نامش ربطی به واحد پول یورو ندارد!",
      en: "An international bond denominated in a currency other than the home currency of the country where it is issued (e.g., a US-dollar bond issued in London by a Japanese firm) — unrelated to the euro currency.",
    },
    analogy: {
      fa: "مثل قرض گرفتن به دلار در بازار بین‌المللی لندن برای جذب سرمایه‌گذاران سراسر جهان با مقررات منعطف‌تر.",
      en: "Issuing global bonds outside your domestic currency's home jurisdiction to tap international pools of capital.",
    },
    inConversation: {
      fa: "«بسیاری از دولت‌های بازارهای نوظهور برای جذب سرمایهٔ بین‌المللی Eurobond دلاری در بورس لندن یا لوکزامبورگ منتشر می‌کنند.»",
      en: "“Don't let the name fool you — a dollar-denominated bond sold in Singapore is still technically a Eurobond.”",
    },
    related: ["Bond", "Sovereign Debt", "Reserve Currency"],
  },

  /* ────────────────────── Derivatives, Options & Hedging (18) ────────────────────── */
  {
    term: "Derivative",
    fa: "ابزار مشتقه",
    category: "derivatives-hedging",
    definition: {
      fa: "قرارداد مالی که ارزش خود را از قیمت یک دارایی پایهٔ دیگر (سهام، طلا، نفت، ارز یا نرخ بهره) «مشتق» می‌کند — شامل آپشن، آتی (Futures)، فوروارد و سوآپ.",
      en: "A financial contract whose value is derived from an underlying asset, index, or interest rate — encompassing options, futures, forwards, and swaps.",
    },
    analogy: {
      fa: "خودت گندم یا طلا را در انبار نگه نمی‌داری، اما قراردادی روی قیمت آیندهٔ آن می‌بندی تا ریسک را پوشش دهی یا روی جهتش معامله کنی.",
      en: "A side contract tied to an asset's price — used either like insurance to lock in costs or like leverage to speculate.",
    },
    inConversation: {
      fa: "«خطوط هوایی با ابزارهای مشتقه روی نفت، هزینهٔ سوخت سال آینده‌شان را از قبل قفل می‌کنند.»",
      en: "“Airlines and farmers rely on derivatives to stabilize input costs rather than gamble on spot prices.”",
    },
    related: ["Call Option", "Futures Contract", "Hedging"],
  },
  {
    term: "Call Option",
    fa: "اختیار خرید (Call Option)",
    category: "derivatives-hedging",
    definition: {
      fa: "قراردادی که به خریدار «حق» (و نه اجبار) می‌دهد یک دارایی را با قیمتی مشخص (Strike) تا پیش از سررسید بخرد؛ اگر قیمت بازار بالاتر برود، خریدار سود می‌کند و حداکثر زیانش همان حق بیمهٔ اولیه (Premium) است.",
      en: "A contract granting the buyer the right — not the obligation — to purchase an asset at a fixed strike price before expiration, profiting when prices rise above strike plus premium.",
    },
    analogy: {
      fa: "مثل پرداخت یک بیعانهٔ غیرقابل‌برگشت ۱۰ میلیونی برای رزرو حق خرید یک زمین به قیمت ۵۰۰ میلیون تا ۳ ماه دیگر: اگر زمین ۷۰۰ میلیون شد می‌خرید و سود می‌کنید؛ اگر ۴۰۰ میلیون شد معامله را رها می‌کنید!",
      en: "Paying a small non-refundable deposit to lock in the right to buy a house at $500k: exercise if it jumps to $700k, walk away if it drops.",
    },
    inConversation: {
      fa: "«خرید Call Option سود بالقوهٔ نامحدود دارد اما به دلیل افت ارزش زمانی (Theta)، زمان همیشه علیه خریدار است.»",
      en: "“Buying a call caps your downside to the premium paid, but you must be right on both direction and timing.”",
    },
    related: ["Put Option", "Strike Price", "Option Premium"],
  },
  {
    term: "Put Option",
    fa: "اختیار فروش (Put Option)",
    category: "derivatives-hedging",
    definition: {
      fa: "قراردادی که به خریدار «حق» (و نه اجبار) می‌دهد دارایی پایه را با قیمت مشخص (Strike) تا سررسید بفروشد؛ دقیقاً مثل بیمه‌نامهٔ ریزش بازار برای محافظت از سبد سهام.",
      en: "A contract granting the buyer the right — not the obligation — to sell an asset at a set strike price before expiry — acting as crash insurance for a portfolio.",
    },
    analogy: {
      fa: "مثل بیمهٔ بدنهٔ سبد سهام: حق بیمهٔ کوچکی می‌دهید تا اگر بازار ۳۰٪ سقوط کرد، همچنان بتوانید سهمتان را به قیمت تضمین‌شده بفروشید.",
      en: "A floor-price insurance policy on a stock: if the price crashes below your strike, the put pays out the difference.",
    },
    inConversation: {
      fa: "«بسیاری از صندوق‌ها برای بیمهٔ سبدشان در برابر سقوط ناگهانی، Put Option خارج از پول (OTM) می‌خرند.»",
      en: "“A protective put sets a hard floor under your stock losses while keeping upside open.”",
    },
    related: ["Call Option", "Hedging", "Implied Volatility (IV)"],
  },
  {
    term: "Strike Price",
    fa: "قیمت اعمال (استرایک)",
    category: "derivatives-hedging",
    definition: {
      fa: "قیمت ازپیش‌تعیین‌شده‌ای که در قرارداد اختیار خرید یا فروش ثبت شده و دارندهٔ آپشن می‌تواند دارایی پایه را در صورت تمایل به آن قیمت معامله کند.",
      en: "The fixed, pre-agreed exercise price written into an option contract at which the holder may buy (call) or sell (put) the underlying asset.",
    },
    analogy: {
      fa: "خط مرزی مسابقه: اگر قیمت بازار از آن عبور کند قرارداد در سود (In-the-Money) قرار می‌گیرد.",
      en: "The trigger line on the contract separating In-the-Money payoffs from worthless expirations.",
    },
    inConversation: {
      fa: "«آپشن با Strike نزدیک به قیمت فعلی بازار (At-the-Money) بیشترین حساسیت را به نوسان دارد.»",
      en: "“Choosing a lower strike call costs more upfront premium, while a higher strike acts like a cheaper lottery ticket.”",
    },
    related: ["Call Option", "Put Option", "Option Premium"],
  },
  {
    term: "Option Premium",
    fa: "پرمیوم (قیمت خرید اختیار معامله)",
    category: "derivatives-hedging",
    definition: {
      fa: "مبلغی که خریدار آپشن در لحظهٔ معامله به فروشنده می‌پردازد تا آن حق را به دست آورد؛ شامل دو جزء است: ارزش ذاتی (سود فعلی) + ارزش زمانی و نوسان (Extrinsic Value).",
      en: "The upfront price paid by the option buyer to the seller — equal to Intrinsic Value plus Time/Volatility Value.",
    },
    analogy: {
      fa: "مثل حق بیمه‌ای که به شرکت بیمه می‌دهید: هرچه مدت پوشش طولانی‌تر و احتمال طوفان (نوسان) بیشتر باشد، پرمیوم گران‌تر است.",
      en: "The insurance fee: longer coverage and stormier markets make the option premium pricier.",
    },
    inConversation: {
      fa: "«در استراتژی Covered Call، سهام‌دار با فروش اختیار خرید، Option Premium را به‌عنوان درآمد اضافه جمع می‌کند.»",
      en: "“Option sellers collect the premium upfront in exchange for taking on the contract obligation.”",
    },
    related: ["Implied Volatility (IV)", "Theta (Time Decay)", "Covered Call"],
  },
  {
    term: "Implied Volatility (IV)",
    fa: "نوسان ضمنی (IV)",
    category: "derivatives-hedging",
    spotlight: "niche",
    definition: {
      fa: "میزان نوسان آینده‌ای که بازار از روی قیمت فعلی آپشن‌ها پیش‌بینی می‌کند؛ هرچه عدم‌قطعیت بیشتر باشد (مثل شب انتشار گزارش سود شرکت)، IV و قیمت آپشن‌ها جهش می‌کند.",
      en: "The market's forward-looking forecast of an asset's price swings, backed out directly from current option prices — surging ahead of earnings or macro events.",
    },
    analogy: {
      fa: "مثل قیمت بیمهٔ سیل درست یک روز قبل از طوفان: حتی اگر هنوز باران نباریده، قیمت بیمه (IV) به‌شدت گران می‌شود و فردای طوفان ناگهان می‌ریزد (IV Crush).",
      en: "Storm-insurance pricing: premiums inflate before earnings announcements and collapse the morning after (IV crush).",
    },
    inConversation: {
      fa: "«شاخص ترس بازار (VIX) در واقع نوسان ضمنی ۳۰ روزهٔ آپشن‌های شاخص S&P 500 است.»",
      en: "“Even if the stock moves your way after earnings, IV crush can still drain an expensive option's value.”",
    },
    related: ["Vega (Volatility Sensitivity)", "Black-Scholes Model", "Standard Deviation (Volatility)"],
  },
  {
    term: "Delta (Options)",
    fa: "دلتا (حساسیت آپشن به قیمت پایه)",
    category: "derivatives-hedging",
    spotlight: "niche",
    definition: {
      fa: "یکی از یونانی‌های آپشن (Greeks): نشان می‌دهد به ازای هر ۱ واحد تغییر در قیمت سهم پایه، قیمت آپشن چقدر تغییر می‌کند (بین ۰ تا ۱ برای Call و ۰ تا ۱- برای Put)؛ به‌طور تقریبی احتمال رسیدن به سود در سررسید هم هست.",
      en: "Measures how much an option's price moves for a $1 change in the underlying stock (0 to 1 for calls, 0 to −1 for puts) — also a rough proxy for expiring in-the-money.",
    },
    analogy: {
      fa: "دلتای ۰.۵۰ یعنی آپشن فعلاً با نصف سرعت خودِ سهم حرکت می‌کند.",
      en: "Speedometer ratio: a 0.50 delta call moves roughly 50 cents for every $1 move in the stock.",
    },
    inConversation: {
      fa: "«بازارسازها پوزیشن خود را Delta-Neutral نگه می‌دارند تا از جهت بالا یا پایین رفتن بازار سود یا زیان نگیرند.»",
      en: "“Market makers continuously rebalance shares to stay delta-neutral.”",
    },
    related: ["Gamma (Options)", "Theta (Time Decay)", "Market Maker"],
  },
  {
    term: "Gamma (Options)",
    fa: "گاما (شتاب تغییر دلتا)",
    category: "derivatives-hedging",
    spotlight: "niche",
    definition: {
      fa: "نرخ تغییر دلتا به ازای هر ۱ واحد حرکت در قیمت سهم پایه؛ درست نزدیک تاریخ سررسید برای آپشن‌های نزدیک قیمت بازار به اوج می‌رسد و می‌تواند باعث حرکت‌های شدید (Gamma Squeeze) شود.",
      en: "The rate of change of Delta for a $1 move in the underlying asset — peaking near expiration for at-the-money options.",
    },
    analogy: {
      fa: "اگر دلتا سرعت آپشن باشد، گاما شتاب آن است.",
      en: "If Delta is velocity, Gamma is acceleration.",
    },
    inConversation: {
      fa: "«فروش آپشن‌های کوتاه‌مدت ریسک گامای بسیار بالایی دارد چون یک خبر ناگهانی می‌تواند دلتا را ظرف دقیقه از ۰.۱ به ۰.۹ پرتاب کند.»",
      en: "“Heavy call buying forced dealers to buy shares rapidly, triggering a textbook gamma squeeze.”",
    },
    related: ["Delta (Options)", "Theta (Time Decay)", "Black-Scholes Model"],
  },
  {
    term: "Theta (Time Decay)",
    fa: "تتا (فرسایش زمانی آپشن)",
    category: "derivatives-hedging",
    spotlight: "niche",
    definition: {
      fa: "مقدار ارزشی که یک آپشن هر روز صرفاً به‌خاطر نزدیک‌تر شدن به تاریخ سررسید از دست می‌دهد (با فرض ثابت ماندن قیمت سهم)؛ این فرسایش در ۳۰ روز آخر به‌شدت تندتر می‌شود.",
      en: "The daily dollar erosion of an option's value solely from the passage of time — accelerating steeply in the final 30 days before expiration.",
    },
    analogy: {
      fa: "مثل مکعب یخ یا بلیت کنسرتی که هر روز به شب اجرا نزدیک‌تر می‌شویم و سریع‌تر آب می‌شود.",
      en: "An ice cube melting faster and faster as expiration day approaches.",
    },
    inConversation: {
      fa: "«فروشندگان آپشن به نفع تتا معامله می‌کنند؛ حتی اگر بازار تکان نخورد، گذر زمان به سود آن‌هاست.»",
      en: "“Option buyers fight negative theta every day; option sellers harvest positive theta.”",
    },
    related: ["Option Premium", "Delta (Options)", "Covered Call"],
  },
  {
    term: "Vega (Volatility Sensitivity)",
    fa: "وگا (حساسیت آپشن به نوسان)",
    category: "derivatives-hedging",
    spotlight: "niche",
    definition: {
      fa: "مقدار تغییر قیمت یک قرارداد آپشن به ازای هر ۱ درصد تغییر در نوسان ضمنی (IV)؛ آپشن‌های با سررسید طولانی‌تر وگای بالاتری دارند.",
      en: "Measures how much an option's price rises or falls for each 1 percentage-point shift in Implied Volatility (IV).",
    },
    analogy: {
      fa: "دماسنج حساسیت قیمت بیمه به تشدید یا آرام‌شدن طوفان بازار.",
      en: "Measures how sensitive your contract is to fear spikes or calm spells in the market.",
    },
    inConversation: {
      fa: "«وقتی بازار آرام است و IV در کف تاریخی قرار دارد، خریدار آپشن می‌تواند از رشد وگا هم سود ببرد.»",
      en: "“Long-dated LEAPS options carry much higher vega than weekly contracts.”",
    },
    related: ["Implied Volatility (IV)", "Delta (Options)", "Black-Scholes Model"],
  },
  {
    term: "Futures Contract",
    fa: "قرارداد آتی (فیوچرز)",
    category: "derivatives-hedging",
    definition: {
      fa: "قرارداد استاندارد و معامله‌شده در بورس که دو طرف را «متعهد» می‌کند مقدار مشخصی کالا یا دارایی (طلا، نفت، زعفران، شاخص بورس) را در تاریخ آینده با قیمت توافق‌شده امروز معامله کنند.",
      en: "A standardized, exchange-traded contract obligating both buyer and seller to transact a specific asset at a predetermined price on a future date, with daily mark-to-market settlement.",
    },
    analogy: {
      fa: "تفاوتش با آپشن در کلمهٔ «تعهد» است: در آپشن حق انصراف دارید، اما در قرارداد آتی هر دو طرف ملزم به اجرا یا بستن معامله‌اند و هر روز سودوزیان تسویه می‌شود.",
      en: "Unlike an option's one-way choice, a futures contract is a binding two-way lock-in backed by a clearinghouse.",
    },
    inConversation: {
      fa: "«کشاورزان و معادن از قرارداد آتی برای قفل کردن قیمت فروش محصول چند ماه آینده استفاده می‌کنند.»",
      en: "“Clearinghouses eliminate counterparty risk in futures via daily margin settlement.”",
    },
    related: ["Forward Contract", "Margin Call", "Contango"],
  },
  {
    term: "Forward Contract",
    fa: "قرارداد سلف / فوروارد (فرابورسی)",
    category: "derivatives-hedging",
    spotlight: "niche",
    definition: {
      fa: "قرارداد آتی سفارشی و خصوصی (OTC) میان دو طرف (مثلاً یک صادرکننده و یک بانک) برای تثبیت نرخ ارز یا قیمت کالا در تاریخ آینده — انعطاف‌پذیرتر از فیوچرز اما دارای ریسک نکول طرف مقابل.",
      en: "A private, customized over-the-counter (OTC) agreement between two parties to buy or sell an asset at a set future price — flexible, but carrying counterparty credit risk.",
    },
    analogy: {
      fa: "فیوچرز مثل لباس آمادهٔ استاندارد در فروشگاه بزرگ (بورس) است؛ فوروارد مثل کت‌وشلوارِ دوخته‌شده دقیقاً به اندازهٔ یک شرکت خاص در خیاطی بانک.",
      en: "Futures are off-the-rack exchange contracts; forwards are custom-tailored private agreements.",
    },
    inConversation: {
      fa: "«شرکت واردکننده با بستن یک FX Forward شش‌ماهه با بانک، ریسک نوسان یورو را کامل خنثی کرد.»",
      en: "“Exporters lock in exact euro-to-dollar cash flows using tailored bank FX forwards.”",
    },
    related: ["Futures Contract", "Hedging", "Exchange Rate"],
  },
  {
    term: "Interest Rate Swap",
    fa: "سوآپ نرخ بهره (معاوضهٔ جریان سود)",
    category: "derivatives-hedging",
    spotlight: "niche",
    definition: {
      fa: "قراردادی میان دو نهاد (بزرگ‌ترین بازار مشتقهٔ جهان!) برای معاوضهٔ جریان پرداخت سود ثابت با سود شناور روی یک مبلغ اسمی — بدون آنکه اصل وام جابه‌جا شود.",
      en: "An agreement between two parties to exchange fixed interest payments for floating-rate payments on a notional principal — the world's largest derivatives market.",
    },
    analogy: {
      fa: "شرکتی که وام با بهرهٔ شناور دارد و نگران بالا رفتن نرخ بهره است، پرداخت سودش را با بانکی که نرخ ثابت می‌پذیرد طاق می‌زند.",
      en: "Trading your unpredictable variable mortgage rate for someone else's steady fixed rate.",
    },
    inConversation: {
      fa: "«بانک‌ها از Interest Rate Swap برای تطبیق سررسید سپرده‌های کوتاه‌مدت با وام‌های بلندمدت استفاده می‌کنند.»",
      en: "“Corporates routinely use interest rate swaps to convert floating-rate bank debt into predictable fixed costs.”",
    },
    related: ["Derivative", "Hedging", "Policy Interest Rate"],
  },
  {
    term: "Credit Default Swap (CDS)",
    fa: "سوآپ نکول اعتباری (بیمهٔ ورشکستگی)",
    category: "derivatives-hedging",
    spotlight: "niche",
    definition: {
      fa: "قرارداد مشتقه‌ای که دقیقاً مثل بیمه‌نامهٔ نکول یک دولت یا شرکت عمل می‌کند: خریدار حق بیمهٔ سالانه می‌پردازد و اگر ناشر ورشکست یا نکول کند، فروشنده خسارت اوراق را جبران می‌کند.",
      en: "A derivative acting as default insurance on a corporation or sovereign government: the buyer pays periodic premiums and receives a payout if the borrower defaults.",
    },
    analogy: {
      fa: "مثل خرید بیمهٔ آتش‌سوزی برای اوراق قرضهٔ یک شرکت — در بحران ۲۰۰۸ مشکل وقتی بود که حتی کسانی که مالک خانه نبودند می‌توانستند روی آتش‌گرفتنش بیمه بخرند!",
      en: "Fire insurance on corporate or sovereign debt — whose pricing doubles as a real-time default stress gauge.",
    },
    inConversation: {
      fa: "«جهش قیمت CDS پنج‌سالهٔ یک بانک نشان می‌دهد بازارهای نهادی نگران سلامت ترازنامهٔ آن هستند.»",
      en: "“Watching 5-year sovereign CDS spreads reveals how worried institutions are about default risk.”",
    },
    related: ["Default Risk", "Credit Spread", "Securitization"],
  },
  {
    term: "Hedging",
    fa: "پوشش ریسک (هجینگ)",
    category: "derivatives-hedging",
    definition: {
      fa: "اتخاذ یک موقعیت مالی جبرانی (از طریق مشتقات، تنوع ارزی یا دارایی‌های با همبستگی منفی) برای کاهش زیان احتمالی در یک دارایی یا فعالیت تجاری اصلی — هدف آن حذف ریسک ناخواسته است نه سوداگری.",
      en: "Taking an offsetting financial position to reduce potential losses in a core asset or business cash flow — aiming for protection rather than profit.",
    },
    analogy: {
      fa: "مثل همراه بردن چتر در سفر: بابت حمل چتر کمی هزینه (زحمت) می‌دهید تا اگر باران آمد برنامه‌تان خراب نشود.",
      en: "Paying a small insurance cost so an unexpected storm doesn't wreck your primary business.",
    },
    inConversation: {
      fa: "«پوشش ریسک کامل رایگان نیست؛ باید بین هزینهٔ هج و بزرگی ریسکی که تحمل نمی‌کنی تعادل برقرار کنی.»",
      en: "“Good hedging removes risks you aren't paid to take — like currency swings for a manufacturing exporter.”",
    },
    related: ["Put Option", "Forward Contract", "Correlation"],
  },
  {
    term: "Margin Call",
    fa: "کال مارجین (اخطار تکمیل وجه تضمین)",
    category: "derivatives-hedging",
    definition: {
      fa: "هشدار فوری کارگزار به معامله‌گرِ دارای اهرم زمانی که ضرر معامله موجودی حساب را زیر حداقل وجه تضمین می‌برد: یا باید سریع پول تازه واریز کند، یا کارگزار پوزیشن را با ضرر اجباری می‌بندد.",
      en: "A broker's urgent demand for extra cash or collateral when leveraged losses push an account below maintenance margin — failing to meet it triggers forced liquidation.",
    },
    analogy: {
      fa: "وقتی با پول قرضی معامله می‌کنید و بازار خلاف جهت شما می‌رود، کارگزار برای اینکه خودش ضرر نکند وسط سقوط دارایی‌تان را می‌فروشد.",
      en: "The broker pulling the emergency brake on a leveraged trade at the worst possible market price.",
    },
    inConversation: {
      fa: "«بزرگ‌ترین خطر اهرم بالا این است که حتی اگر تحلیلت در بلندمدت درست باشد، یک Margin Call در میان‌راه از بازی حذفت می‌کند.»",
      en: "“Forced margin calls cascade into flash crashes when over-leveraged funds liquidate simultaneously.”",
    },
    related: ["Leverage", "Futures Contract", "Short Selling"],
  },
  {
    term: "Covered Call",
    fa: "اختیار خرید پوشش‌دار (کاورد کال)",
    category: "derivatives-hedging",
    spotlight: "niche",
    definition: {
      fa: "استراتژی درآمدزایی محافظه‌کارانه که در آن مالک سهام، هم‌زمان روی سهامِ خودش Call Option می‌فروشد: حق بیمه (Premium) را می‌گیرد اما در مقابل، سقف سودش در صورت جهش شدید سهم محدود می‌شود.",
      en: "An income strategy where an investor owns a stock and sells call options against it — collecting upfront premium in exchange for capping upside above the strike price.",
    },
    analogy: {
      fa: "مثل اجاره دادن حق خرید خانه‌تان با قیمت مشخص به مدت یک ماه: اگر قیمت خانه آرام بماند اجاره (پرمیوم) سود خالص شماست.",
      en: "Renting out the upside above a target price on shares you already own to harvest steady option income.",
    },
    inConversation: {
      fa: "«استراتژی Covered Call در بازارهای خنثی و کم‌رشد عالی عمل می‌کند، اما در رالی‌های صعودی شدید از خود سهم عقب می‌ماند.»",
      en: "“Covered-call ETFs shine in sideways markets but lag during sharp bull rallies.”",
    },
    related: ["Call Option", "Option Premium", "Theta (Time Decay)"],
  },
  {
    term: "Black-Scholes Model",
    fa: "مدل قیمت‌گذاری بلک-شولز",
    category: "derivatives-hedging",
    spotlight: "niche",
    definition: {
      fa: "فرمول ریاضی برندهٔ نوبل اقتصاد (۱۹۷۳) که قیمت منصفانهٔ تئوریک آپشن‌های اروپایی را بر پایهٔ ۵ ورودی محاسبه می‌کند: قیمت فعلی سهم، قیمت اعمال، زمان تا سررسید، نرخ بدون ریسک و نوسان (Volatility).",
      en: "The Nobel Prize-winning mathematical formula (1973) that prices European options from five inputs: spot price, strike, time to expiry, risk-free rate, and volatility.",
    },
    analogy: {
      fa: "موتور محاسبه‌گر استاندارد صنعت مشتقات که رابطهٔ دقیق میان نوسان، زمان و قیمت آپشن را به یک معادلهٔ واحد تبدیل کرد.",
      en: "The foundational pricing engine of modern options markets — connecting probability, time, and volatility.",
    },
    inConversation: {
      fa: "«با اینکه مدل Black-Scholes فرض می‌کند نوسان ثابت و توزیع نرمال است (که در بحران‌ها نقض می‌شود)، هنوز زبان مشترک همهٔ معامله‌گران آپشن است.»",
      en: "“Traders know Black-Scholes's constant-volatility assumption is idealized, so they adjust for the volatility smile.”",
    },
    related: ["Implied Volatility (IV)", "Delta (Options)", "Brownian Motion (Finance)"],
  },
];
