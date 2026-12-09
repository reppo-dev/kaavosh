import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Finance Questions Track 5/8: Fixed Income, Bonds, Yields & Credit (15 Qs: 5/5/5).
 * Consumed by: src/data/finance/questions/index.ts & /domains/finance/questions/bonds-yield-credit.
 */
export const bondsYieldCreditTrack: InterviewField = {
  slug: "bonds-yield-credit",
  title: {
    fa: "اوراق بدهی، منحنی بازده و ریسک اعتبار",
    en: "Fixed Income, Bonds, Yields & Credit Risk",
  },
  description: {
    fa: "۱۵ پرسش دقیق دربارهٔ رابطهٔ معکوس قیمت و بازده اوراق، دیرش و تحدب، شکاف اعتباری، TIPS و مدیریت سبد اوراق.",
    en: "15 sharp questions on the bond price–yield seesaw, duration, convexity, credit spreads, TIPS, and fixed-income portfolio risk.",
  },
  icon: "percent",
  accent: "cyan",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "fin-bnd-01",
      difficulty: "junior",
      tags: ["Bond Price", "Yield"],
      question: {
        fa: "چرا وقتی نرخ بهرهٔ بازار بالا می‌رود، قیمت اوراق قرضهٔ موجود در بازار «پایین» می‌آید؟",
        en: "Why do existing bond prices FALL when market interest rates RISE?",
      },
      quickAnswer: {
        fa: "فرض کنید دیروز ورقهٔ ۱٬۰۰۰ دلاری با کوپن ۳٪ خریده‌اید؛ امروز دولت اوراق جدید ۵٪ منتشر می‌کند! هیچ‌کس ورقهٔ ۳٪ شما را ۱٬۰۰۰ دلار نمی‌خرد — پس مجبورید آن را با تخفیف (زیر ۱٬۰۰۰ دلار) بفروشید تا بازده کل خریدار (YTM) به ۵٪ برسد.",
        en: "If you hold an older 3% coupon bond and new bonds suddenly pay 5%, nobody will pay full $1,000 par for your 3% bond — its price must drop to a discount until its total Yield to Maturity matches 5%.",
      },
      steps: [
        {
          title: { fa: "قانون الاکلنگ قیمت و بازده", en: "The price–yield seesaw" },
          detail: {
            fa: "نرخ بهره بالا ← قیمت اوراق پایین؛ نرخ بهره پایین ← قیمت اوراق بالا (کوپن ثابت است، قیمت تعدیل می‌شود).",
            en: "Rates up → bond prices down; rates down → bond prices up.",
          },
        },
      ],
      visual: "bond-price-yield",
      vocab: ["Bond", "Coupon Rate", "Yield to Maturity (YTM)"],
    },
    {
      id: "fin-bnd-02",
      difficulty: "junior",
      tags: ["Coupon", "YTM"],
      question: {
        fa: "تفاوت نرخ کوپن (Coupon Rate) با بازده تا سررسید (YTM) چیست و کدام‌یک معیار واقعی مقایسه است؟",
        en: "How does a bond's Coupon Rate differ from its Yield to Maturity (YTM), and which should you compare?",
      },
      quickAnswer: {
        fa: "کوپن صرفاً سود اسمیِ چاپ‌شده روی ورقه است که هرگز عوض نمی‌شود؛ اما YTM بازده واقعی سالانهٔ شما بر اساس «قیمت خرید امروز» به‌علاوهٔ تمام کوپن‌ها و تفاوت قیمت با ارزش اسمی در سررسید است — همیشه دو ورقه را با YTM مقایسه کنید.",
        en: "Coupon Rate is the fixed nominal interest printed on the certificate; YTM is your true annualized return factoring in today's discount or premium purchase price through maturity — always compare bonds by YTM.",
      },
      steps: [
        {
          title: { fa: "مثال اوراق بدون کوپن", en: "Zero-coupon proof" },
          detail: {
            fa: "اسناد خزانه (T-Bill و Zero-Coupon) کوپن ۰٪ دارند اما چون زیر قیمت اسمی خریداری می‌شوند، YTM کاملاً مثبتی می‌سازند.",
            en: "Zero-coupon T-Bills carry a 0% coupon yet deliver positive YTM entirely from buying below par.",
          },
        },
      ],
      vocab: ["Coupon Rate", "Yield to Maturity (YTM)", "Par Value (Face Value)"],
    },
    {
      id: "fin-bnd-03",
      difficulty: "junior",
      tags: ["T-Bill", "Zero-Coupon"],
      question: {
        fa: "اسناد خزانهٔ کوتاه‌مدت (T-Bill) چطور بدون پرداخت سود ماهانه برای سرمایه‌گذار سود تولید می‌کنند؟",
        en: "How do short-term Treasury Bills (T-Bills) generate a return when they pay zero periodic interest?",
      },
      quickAnswer: {
        fa: "به روش تخفیف (Discount): شما ورقهٔ ۱٬۰۰۰ دلاریِ شش‌ماهه را امروز مثلاً ۹۷۵ دلار می‌خرید و در روز سررسید دولت دقیقاً ۱٬۰۰۰ دلار نقد به حساب شما واریز می‌کند — همان ۲۵ دلار مابه‌التفاوت سود شماست.",
        en: "They are sold at a discount below face value: you buy a 6-month $1,000 T-Bill for ~$975 today and collect the full $1,000 at maturity, earning the $25 gap.",
      },
      steps: [
        {
          title: { fa: "تقریباً بدون ریسک دیرش", en: "Minimal interest-rate risk" },
          detail: {
            fa: "به‌دلیل سررسید کوتاه (زیر یک سال)، نوسان نرخ بهره اثر ناچیزی روی قیمت T-Bill دارد و معیار جهانی نرخ بدون ریسک است.",
            en: "Because maturity is under one year, duration risk is minimal, making T-Bills the risk-free cash benchmark.",
          },
        },
      ],
      vocab: ["Treasury Bill (T-Bill)", "Zero-Coupon Bond", "Par Value (Face Value)"],
    },
    {
      id: "fin-bnd-04",
      difficulty: "junior",
      tags: ["Investment Grade", "High-Yield"],
      question: {
        fa: "تفاوت اوراق با درجهٔ سرمایه‌گذاری (Investment Grade) و اوراق پربازده (High-Yield / Junk) چیست؟",
        en: "What separates Investment Grade bonds from High-Yield (Junk) bonds?",
      },
      quickAnswer: {
        fa: "اوراق Investment Grade (رتبهٔ BBB− تا AAA) متعلق به دولت‌ها و شرکت‌های بسیار معتبر با ریسک نکول پایین و سود متعادل‌اند؛ اوراق High-Yield (رتبهٔ BB+ و پایین‌تر) متعلق به شرکت‌های بدهکارتر با احتمال نکول بالاترند که سود بیشتری می‌پردازند اما در رکود شبیه سهام افت می‌کنند.",
        en: "Investment Grade bonds (AAA to BBB−) carry low default risk and steadier pricing; High-Yield bonds (BB+ and below) pay higher coupons for higher default risk and often fall alongside stocks during downturns.",
      },
      steps: [
        {
          title: { fa: "نقش در سبد سرمایه‌گذاری", en: "Different jobs inside a portfolio" },
          detail: {
            fa: "اوراق دولتی و Investment Grade نقش ضربه‌گیر سقوط بورس را دارند؛ High-Yield بیشتر شبیه ابزار درآمدی با ریسک سهامی است.",
            en: "High-grade government bonds cushion equity crashes; high-yield bonds act more like income-oriented equity risk.",
          },
        },
      ],
      vocab: ["Investment Grade", "High-Yield (Junk) Bond", "Rating Agency"],
    },
    {
      id: "fin-bnd-05",
      difficulty: "junior",
      tags: ["Credit Spread", "Default Risk"],
      question: {
        fa: "شکاف اعتباری (Credit Spread) چیست و وقتی ناگهان ۲۰۰ واحد پایه (bps) باز می‌شود چه پیامی برای بازار دارد؟",
        en: "What is a Credit Spread, and what does a sudden 200 bps widening tell investors?",
      },
      quickAnswer: {
        fa: "Credit Spread اختلاف سود اوراق شرکتی نسبت به اوراق دولتی هم‌سررسید است؛ وقتی این شکاف ناگهان ۲۰۰ واحد پایه (۲٪) باز می‌شود یعنی بازارهای نهادی نگران افزایش ورشکستگی و کمبود نقدینگی در اقتصاد هستند — اغلب زودتر از تیترهای خبری!",
        en: "Credit Spread is the extra yield corporate bonds pay over equal-maturity government bonds; a sudden 200 bps (2%) surge signals institutional fear of rising defaults and tighter credit conditions.",
      },
      steps: [
        {
          title: { fa: "فشار دوگانه بر شرکت‌های بدهکار", en: "Higher borrowing costs for firms" },
          detail: {
            fa: "باز شدن اسپرد یعنی شرکت‌ها برای تمدید وام‌هایشان باید سود بسیار سنگین‌تری بپردازند که ممکن است سرمایه‌گذاری و استخدام را کند کند.",
            en: "Wider spreads raise corporate refinancing costs, slowing capex and hiring.",
          },
        },
      ],
      vocab: ["Credit Spread", "Basis Point (bps)", "Default Risk"],
    },

    /* ── Mid (5) ── */
    {
      id: "fin-bnd-06",
      difficulty: "mid",
      tags: ["Duration", "Rate Shock"],
      question: {
        fa: "اگر صندوق اوراق قرضه‌ای «دیرش» (Duration) برابر ۹ سال داشته باشد و نرخ بهرهٔ بازار ناگهان ۱.۵٪ بالا برود، تقریباً چه بلایی سر قیمت آن می‌آید؟",
        en: "If a bond ETF has a Duration of 9 years and market interest rates jump 1.5%, roughly how much does its price fall?",
      },
      quickAnswer: {
        fa: "تقریباً ۱۳.۵٪ افت قیمت (−۹ × ۱.۵٪)! به همین دلیل در سال ۲۰۲۲ صندوق‌های اوراق دولتی بلندمدت با وجود «صفر بودن ریسک نکول»، به دلیل دیرش بلند زیان دو‌رقمی سنگینی دیدند.",
        en: "Roughly −13.5% (−9 × 1.5%)! That is why long-term government bond funds suffered sharp double-digit price drops in 2022 despite having zero credit default risk.",
      },
      steps: [
        {
          title: { fa: "قانون سرانگشتی دیرش تعدیل‌شده", en: "Modified Duration rule of thumb" },
          detail: {
            fa: "درصد تغییر قیمت ≈ −Duration × تغییر نرخ بهره (به درصد).",
            en: "% Price Change ≈ −Duration × ΔYield.",
          },
        },
        {
          title: { fa: "قانون طلایی: افق زمانی ≥ دیرش", en: "Match horizon to duration" },
          detail: {
            fa: "اگر پول را ۲ سال دیگر لازم دارید، خرید اوراق با دیرش ۱۰ ساله یک قمار نرخ بهره است؛ از اوراق ۲ ساله استفاده کنید.",
            en: "If you need cash in 2 years, stay near 2-year duration rather than gambling on 10–30 year bonds.",
          },
        },
      ],
      visual: "bond-price-yield",
      vocab: ["Duration", "Bond", "Policy Interest Rate"],
    },
    {
      id: "fin-bnd-07",
      difficulty: "mid",
      tags: ["TIPS", "Inflation"],
      question: {
        fa: "اوراق مصون در برابر تورم (TIPS) چطور کار می‌کنند و چرا گاهی در سال‌های تورمی باز هم قیمت بازارشان موقتاً افت می‌کند؟",
        en: "How do TIPS protect against inflation, and why can their market price still dip temporarily during an inflation spike?",
      },
      quickAnswer: {
        fa: "اصل ارزش TIPS خودکار با شاخص CPI بالا می‌رود و کوپن روی این اصل بزرگ‌تر پرداخت می‌شود؛ اما چون TIPS هم مثل هر ورقهٔ دیگر «دیرش» دارد، اگر بانک مرکزی برای مهار تورم «نرخ بهرهٔ واقعی» (Real Yield) را شدیداً بالا ببرد، قیمت بازار TIPS بلندمدت موقتاً افت می‌کند — مگر تا سررسید نگه دارید.",
        en: "TIPS automatically scale up principal with CPI inflation — yet long-term TIPS still carry Duration risk, so if central bank hikes push Real Yields sharply higher, their market price dips short-term even though holding to maturity preserves real purchasing power.",
      },
      steps: [
        {
          title: { fa: "محاسبهٔ تورم سر‌به‌سر (Breakeven Inflation)", en: "Reading Breakeven Inflation" },
          detail: {
            fa: "بازده اوراق خزانهٔ ۱۰ سالهٔ عادی منهای بازده TIPS ۱۰ ساله، دقیقاً پیش‌بینی زندهٔ بازار از میانگین تورم ۱۰ سال آینده است.",
            en: "Nominal 10Y Treasury Yield minus 10Y TIPS Real Yield equals the market's 10-year expected inflation.",
          },
        },
      ],
      vocab: ["TIPS (Inflation-Protected Bond)", "CPI (Consumer Price Index)", "Duration"],
    },
    {
      id: "fin-bnd-08",
      difficulty: "mid",
      tags: ["Callable Bond", "Convexity"],
      question: {
        fa: "چرا خریداران اوراق قابل بازخرید (Callable Bond) سود بالاتری طلب می‌کنند و مفهوم «تحدب منفی» (Negative Convexity) در آن چیست؟",
        en: "Why do Callable Bonds pay higher yields, and why do they suffer from Negative Convexity?",
      },
      quickAnswer: {
        fa: "در ورقهٔ عادی اگر نرخ بهره افت کند، قیمت ورقه می‌تواند نامحدود بالا برود (تحدب مثبت)؛ اما در ورقهٔ Callable، به محض افت نرخ بهره ناشر ورقه را به قیمت اسمی بازخرید می‌کند تا وام ارزان‌تر بگیرد — پس سود شما سقف دارد ولی در افزایش نرخ بهره تمام ضررش مال شماست!",
        en: "When rates fall, non-callable bond prices surge freely (positive convexity); on a Callable Bond, the issuer calls it back at par to refinance cheaper — capping your upside while leaving you exposed to full downside if rates jump.",
      },
      steps: [
        {
          title: { fa: "ناشر در واقع یک Call Option خریده است", en: "An embedded call option" },
          detail: {
            fa: "قیمت ورقهٔ Callable برابر است با قیمت ورقهٔ عادی منهای ارزش اختیار بازخرید؛ به همین دلیل برای جبران، نرخ کوپن بالاتری می‌پردازد.",
            en: "Callable Bond = Straight Bond − Embedded Call Option; the extra yield compensates investors for selling that call.",
          },
        },
      ],
      vocab: ["Callable Bond", "Convexity", "Call Option"],
    },
    {
      id: "fin-bnd-09",
      difficulty: "mid",
      tags: ["Senior Debt", "Bankruptcy"],
      question: {
        fa: "در صورت ورشکستگی یک شرکت، صف دریافت پول میان دارندگان بدهی ممتاز (Senior)، بدهی فرعی (Subordinated) و سهام‌داران عادی چطور عمل می‌کند؟",
        en: "In corporate bankruptcy, how does the priority waterfall distribute assets among Senior Debt, Subordinated Debt, and Equity?",
      },
      quickAnswer: {
        fa: "اول طلبکاران بدهی ممتاز با وثیقه (Senior Secured) تا ۱۰۰٪ طلبشان تسویه می‌شوند، سپس بدهی ممتاز بدون وثیقه، بعد بدهی فرعی و مزانین (Subordinated/Mezzanine)، و تنها اگر چیزی باقی بماند سهام‌داران ممتاز و در آخر سهام‌داران عادی.",
        en: "Senior Secured lenders get paid first from pledged assets, then Senior Unsecured, then Subordinated/Mezzanine debt, then Preferred stock, and finally Common Equity — which often recovers zero.",
      },
      steps: [
        {
          title: { fa: "رابطهٔ مستقیم با نرخ بهره", en: "Risk ladder sets coupon rates" },
          detail: {
            fa: "به همین دلیل در یک شرکت واحد، اوراق Senior سود کمتر و اوراق Subordinated سود بالاتری می‌دهند.",
            en: "Lower placement in the waterfall means lower recovery odds and therefore higher required coupons.",
          },
        },
      ],
      vocab: ["Senior vs Subordinated Debt", "Mezzanine Debt", "Default Risk"],
    },
    {
      id: "fin-bnd-10",
      difficulty: "mid",
      tags: ["Municipal Bond", "Tax"],
      question: {
        fa: "چرا یک ورقهٔ مشارکت شهری (Municipal Bond) با سود ۴٪ ممکن است برای فردی در پلهٔ مالیاتی بالا از ورقهٔ شرکتی ۵.۵٪ سودآورتر باشد؟",
        en: "How can a 4% Municipal Bond beat a 5.5% corporate bond for an investor in a high tax bracket?",
      },
      quickAnswer: {
        fa: "چون سود بسیاری از اوراق شهرداری از مالیات فدرال معاف است: در پلهٔ مالیاتی ۳۵٪، سود خالص پس از مالیات ورقهٔ شرکتی ۵.۵٪ برابر ۳.۵۷٪ می‌شود (5.5 × 0.65)، در حالی که ورقهٔ شهری دقیقاً ۴٪ خالص در جیب می‌گذارد — معادل ۶.۱۵٪ بازده پیش از مالیات (Tax-Equivalent Yield)!",
        en: "Because municipal bond interest is typically federally tax-exempt: in a 35% bracket, a 5.5% corporate bond nets just 3.57% after tax, whereas a 4% tax-free muni equals a 6.15% Tax-Equivalent Yield.",
      },
      steps: [
        {
          title: { fa: "فرمول بازده معادل مالیاتی", en: "Tax-Equivalent Yield formula" },
          detail: {
            fa: "TEY = بازده معاف از مالیات ÷ (۱ − نرخ مالیات نهایی).",
            en: "Tax-Equivalent Yield = Tax-Free Yield ÷ (1 − Marginal Tax Rate).",
          },
        },
      ],
      vocab: ["Municipal Bond", "Tax-Advantaged Account", "Yield to Maturity (YTM)"],
    },

    /* ── Senior (5) ── */
    {
      id: "fin-bnd-11",
      difficulty: "senior",
      tags: ["SVB", "Bank Run", "Duration"],
      question: {
        fa: "چطور سقوط بانک سیلیکون ولی (SVB) در ۲۰۲۳ نشان داد که حتی «اوراق دولتی بدون ریسک نکول» هم اگر بدون مدیریت دیرش و سوآپ خریده شوند می‌توانند یک بانک را ورشکست کنند؟",
        en: "How did the 2023 Silicon Valley Bank collapse show that even 'risk-free' government bonds can sink a bank?",
      },
      quickAnswer: {
        fa: "بانک سپرده‌های کوتاه‌مدت و قابل‌برداشتِ آنی استارتاپ‌ها را در اوراق دولتی و رهنی بلندمدت با Duration بالا (و بدون پوشش Interest Rate Swap) قفل کرد؛ وقتی نرخ بهره سریع جهش کرد، زیان دفتری اوراق عظیم شد و با هجوم برداشت سپرده‌گذاران (Bank Run)، بانک مجبور به فروش اوراق با ضرر واقعی و ورشکستگی شد.",
        en: "SVB invested runnable short-term deposits into long-duration Treasury and mortgage bonds without hedging rate risk via Interest Rate Swaps — rapid rate hikes created huge unrealized duration losses that turned fatal when a deposit run forced fire-sale liquidation.",
      },
      steps: [
        {
          title: { fa: "عدم تطابق سررسید (Asset-Liability Mismatch)", en: "Asset–Liability Duration Mismatch" },
          detail: {
            fa: "دارایی ۱۰ ساله با بدهیِ یک‌روزه بدون سوآپ نرخ بهره، یعنی بانک روی ثابت ماندن نرخ بهره شرط‌بندی اهرمی کرده بود.",
            en: "Funding 10-year fixed assets with 1-day deposits unhedged is an uncompensated leveraged bet on rates.",
          },
        },
      ],
      visual: "bond-price-yield",
      vocab: ["Duration", "Interest Rate Swap", "Liquidity"],
    },
    {
      id: "fin-bnd-12",
      difficulty: "senior",
      tags: ["Securitization", "Tranche", "2008"],
      question: {
        fa: "در اوراق بهادارسازی‌شده (Securitization)، «ترانش‌بندی» (Tranching) چطور از یک سبد وام پرریسک یک برش AAA می‌ساخت و چرا این مدل در بحران ۲۰۰۸ شکست خورد؟",
        en: "In Securitization, how did Tranching turn subprime loans into AAA securities, and what mathematical flaw broke in 2008?",
      },
      quickAnswer: {
        fa: "آبشار پرداخت (Waterfall) باعث می‌شد زیان‌های اولیه فقط لایهٔ پایینی (Equity/Mezzanine Tranche) را بسوزاند و لایهٔ بالایی (Senior AAA) تا وقتی مثلاً ۲۵٪ وام‌ها نکول نکرده باشند دست‌نخورده بماند؛ اما مدل‌ها فرض کرده بودند همبستگی (Correlation) نکول مسکن در ایالت‌های مختلف پایین است — وقتی کل بازار مسکن هم‌زمان ریخت، نکول‌ها از لایهٔ پایینی عبور کرده و به لایهٔ AAA رسیدند!",
        en: "Tranching routed early defaults solely to junior/equity tranches to shield senior AAA slices — but pricing models assumed low nationwide housing default correlation; when US home prices fell everywhere at once, losses ripped straight up into senior tranches.",
      },
      steps: [
        {
          title: { fa: "همبستگی در بحران به سمت ۱ جهش می‌کند", en: "Correlation spikes toward 1 in systemic stress" },
          detail: {
            fa: "تنوع‌بخشی داخل یک طبقهٔ دارایی واحد در برابر شوک سیستماتیک سراسری مصون نیست.",
            en: "Pooling thousands of loans exposed to the same national macro shock does not eliminate systematic risk.",
          },
        },
      ],
      vocab: ["Securitization", "Tranche", "Correlation"],
    },
    {
      id: "fin-bnd-13",
      difficulty: "senior",
      tags: ["Bond Ladder", "Barbell"],
      question: {
        fa: "تفاوت استراتژی «نردبان اوراق» (Bond Ladder) با استراتژی «هالتر» (Barbell) در مدیریت سبد درآمد ثابت چیست؟",
        en: "How does a Bond Ladder strategy differ from a Barbell bond strategy when managing interest-rate risk?",
      },
      quickAnswer: {
        fa: "در Bond Ladder سرمایه را به‌طور مساوی میان سررسیدهای پیاپی (۱، ۲، ۳، ۴ و ۵ ساله) تقسیم می‌کنید تا هر سال نقدینگی منظم سررسید و دوباره سرمایه‌گذاری شود؛ در Barbell سرمایه را در دو انتهای منحنی (اوراق بسیار کوتاه T-Bill برای نقدینگی + اوراق بلندمدت برای تحدب و بازده بالا) می‌گذارید و میانه را خالی می‌گذارید.",
        en: "A Bond Ladder spreads capital evenly across consecutive maturities (1–5 years) for steady reinvestment and cash flow; a Barbell concentrates at both ends (short T-Bills for liquidity + long bonds for higher convexity and yield).",
      },
      steps: [
        {
          title: { fa: "مزیت تحدب در Barbell", en: "Higher convexity on a Barbell" },
          detail: {
            fa: "در همان دیرش میانگین یکسان، سبد Barbell تحدب (Convexity) بالاتری نسبت به یک ورقهٔ میان‌مدت واحد (Bullet) دارد و در نوسان شدید منحنی بازده بهتر عمل می‌کند.",
            en: "For identical average duration, a barbell carries higher convexity than a single bullet maturity, benefiting from large yield swings.",
          },
        },
      ],
      vocab: ["Duration", "Convexity", "Treasury Bill (T-Bill)"],
    },
    {
      id: "fin-bnd-14",
      difficulty: "senior",
      tags: ["Eurobond", "FX Risk"],
      question: {
        fa: "چرا یک شرکت آسیایی یا اروپایی ممکن است به‌جای بازار داخلی خودش، «یوروباند» (Eurobond) دلاری در لندن منتشر کند و چه ریسکی را باید مدیریت کند؟",
        en: "Why would a non-US corporation issue a USD-denominated Eurobond in London, and what key risk must it hedge?",
      },
      quickAnswer: {
        fa: "برای دسترسی به استخر عمیق‌تر سرمایه‌گذاران نهادی جهانی، نرخ سود پایین‌تر و سرعت انتشار بالاتر؛ اما اگر درآمد عملیاتی آن شرکت به ارز محلی باشد، با خطر عدم تطابق ارزی (Currency Mismatch) روبه‌روست و معمولاً بدهی را با سوآپ ارزی (Cross-Currency Swap) پوشش می‌دهد.",
        en: "To tap deeper global institutional liquidity and lower spreads outside home regulations — but if its revenues are in local currency, it faces FX mismatch risk and typically hedges via currency forwards or swaps.",
      },
      steps: [
        {
          title: { fa: "پوشش ریسک ارزی بدهی فرامرزی", en: "Hedging cross-border debt" },
          detail: {
            fa: "بدون پوشش ارزی، افت ۲۰٪ پول ملی ناگهان اصل و سود بدهی دلاری شرکت را ۲۰٪ گران‌تر می‌کند.",
            en: "Unhedged local currency depreciation immediately inflates USD coupon and principal obligations.",
          },
        },
      ],
      vocab: ["Eurobond", "Exchange Rate", "Hedging"],
    },
    {
      id: "fin-bnd-15",
      difficulty: "senior",
      tags: ["60/40", "Stock-Bond Correlation"],
      question: {
        fa: "چرا در سال ۲۰۲۲ سبد کلاسیک ۶۰٪ سهام / ۴۰٪ اوراق هم‌زمان از هر دو طرف ضرر دید و همبستگی منفی تاریخی سهام و اوراق چه زمانی می‌شکند؟",
        en: "Why did both stocks and bonds fall together in 2022, breaking the classic 60/40 portfolio's negative correlation?",
      },
      quickAnswer: {
        fa: "وقتی رکود ناشی از «کمبود تقاضا» باشد، بانک مرکزی نرخ بهره را پایین می‌آورد و اوراق دولتی رشد می‌کنند تا ریزش سهام را جبران کنند (همبستگی منفی)؛ اما وقتی شوک ناشی از «تورم بالا و جهش نرخ بهره» باشد، بالا رفتن نرخ تنزیل هم‌زمان هم قیمت اوراق را می‌اندازد و هم ضریب P/E سهام را فشرده می‌کند (همبستگی مثبت)!",
        en: "In growth scares, central banks cut rates so bonds rally while stocks fall (negative correlation); in inflation shocks, rapid rate hikes lift discount rates across the board, hitting both bond prices and stock P/E multiples simultaneously.",
      },
      steps: [
        {
          title: { fa: "نقش مکمل دارایی‌های ضدتورمی در سبد", en: "Adding inflation hedges to 60/40" },
          detail: {
            fa: "ترکیب TIPS، اسناد خزانهٔ کوتاه‌مدت و بخشی از کالاهای پایه در کنار ۶۰/۴۰، سبد را در رژیم‌های تورمی مقاوم‌تر می‌کند.",
            en: "Complementing 60/40 with TIPS, short T-Bills, and real assets improves resilience across inflationary regimes.",
          },
        },
      ],
      visual: "risk-return-frontier",
      vocab: ["Correlation", "Asset Allocation", "TIPS (Inflation-Protected Bond)"],
    },
  ],
};
