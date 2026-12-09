import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Finance Questions Track 7/8: Corporate Finance, Startup VC & M&A (15 Qs: 5/5/5).
 * Consumed by: src/data/finance/questions/index.ts & /domains/finance/questions/corporate-vc-ma.
 */
export const corporateVcMaTrack: InterviewField = {
  slug: "corporate-vc-ma",
  title: {
    fa: "مالی شرکتی، سرمایه‌گذاری جسورانه (VC) و ادغام (M&A)",
    en: "Corporate Finance, Startup VC & M&A",
  },
  description: {
    fa: "۱۵ پرسش کاربردی برای بنیان‌گذاران و تحلیلگران دربارهٔ WACC، ساختار سرمایه، SAFE، Term Sheet، LBO و هم‌افزایی در ادغام.",
    en: "15 founder and analyst questions on WACC, leverage, Burn Rate, SAFEs, Term Sheets, Liquidation Preferences, LBOs, and M&A synergies.",
  },
  icon: "building-2",
  accent: "lime",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "fin-cor-01",
      difficulty: "junior",
      tags: ["Pre-Money", "Post-Money"],
      question: {
        fa: "اگر استارتاپی با ارزش‌گذاری Pre-Money برابر ۸ میلیون دلار، ۲ میلیون دلار سرمایه جذب کند، سرمایه‌گذار دقیقاً چند درصد مالک شرکت می‌شود؟",
        en: "If a startup raises $2M at an $8M Pre-Money valuation, what exact percentage does the investor own?",
      },
      quickAnswer: {
        fa: "دقیقاً ۲۰ درصد (نه ۲۵٪!): چون ارزش پس از ورود پول (Post-Money) برابر ۸ + ۲ = ۱۰ میلیون دلار می‌شود و سهم سرمایه‌گذار برابر ۲ ÷ ۱۰ = ۲۰٪ است.",
        en: "Exactly 20% (not 25%): Post-Money valuation equals $8M + $2M = $10M, so the investor's ownership is $2M ÷ $10M = 20%.",
      },
      steps: [
        {
          title: { fa: "قانون طلایی جدول سهام‌داری", en: "Always divide by Post-Money" },
          detail: {
            fa: "درصد مالکیت جدید همیشه از تقسیم مبلغ سرمایه‌گذاری بر Post-Money Valuation به دست می‌آید.",
            en: "New investor ownership is always Investment ÷ Post-Money Valuation.",
          },
        },
      ],
      vocab: ["Pre-Money vs Post-Money Valuation", "Cap Table", "Dilution"],
    },
    {
      id: "fin-cor-02",
      difficulty: "junior",
      tags: ["Burn Rate", "Runway"],
      question: {
        fa: "تفاوت Gross Burn با Net Burn چیست و استارتاپ چه زمانی باید جذب سرمایهٔ بعدی را شروع کند؟",
        en: "What is the difference between Gross Burn and Net Burn, and when should a startup start fundraising?",
      },
      quickAnswer: {
        fa: "Gross Burn کل هزینهٔ نقدی ماهانهٔ استارتاپ (حقوق، سرور، اجاره) است؛ Net Burn برابر «هزینه‌ها منهای درآمد نقدی ماهانه» است — Runway واقعی از تقسیم نقدینگی بر Net Burn به دست می‌آید و جذب سرمایه را باید وقتی حداقل ۶ تا ۹ ماه Runway باقی است شروع کرد.",
        en: "Gross Burn is total monthly cash expenses; Net Burn is cash expenses minus monthly cash revenue — true Runway equals Cash ÷ Net Burn, and founders should begin raising with at least 6–9 months of runway left.",
      },
      steps: [
        {
          title: { fa: "چرا نباید تا ماه آخر صبر کرد؟", en: "Never fundraise on fumes" },
          detail: {
            fa: "فرآیند مذاکره، Term Sheet و Due Diligence معمولاً ۴ تا ۶ ماه زمان می‌برد و اگر سرمایه‌گذار ببیند ۲ ماه پول دارید قدرت چانه‌زنی‌تان صفر می‌شود.",
            en: "Term sheets and due diligence routinely take 4–6 months; low runway destroys negotiating leverage.",
          },
        },
      ],
      vocab: ["Burn Rate & Runway", "Venture Capital (VC)", "Due Diligence"],
    },
    {
      id: "fin-cor-03",
      difficulty: "junior",
      tags: ["Capital Structure", "Debt vs Equity"],
      question: {
        fa: "چرا شرکت‌های بزرگ و سودده (مثل اپل) با وجود میلیاردها دلار پول نقد، باز هم اوراق قرضه منتشر می‌کنند و وام می‌گیرند؟",
        en: "Why do hugely profitable, cash-rich corporations still issue bonds and borrow debt?",
      },
      quickAnswer: {
        fa: "بدهی معمولاً ارزان‌تر از سهام است: اولاً ریسک طلبکار کمتر از سهام‌دار است پس نرخ بازده کمتری می‌خواهد؛ دوماً در اکثر کشورها هزینهٔ بهرهٔ بدهی از سود مشمول مالیات کسر می‌شود (سپر مالیاتی بهره / Tax Shield) که WACC کل شرکت را پایین می‌آورد.",
        en: "Debt is typically cheaper than equity: lenders face lower risk than shareholders, and interest payments are tax-deductible (creating a Tax Shield) — lowering the firm's overall WACC without diluting owners.",
      },
      steps: [
        {
          title: { fa: "حد بهینهٔ بدهی", en: "Optimal leverage balance" },
          detail: {
            fa: "مقدار معقول بدهی WACC را کم و بازده سهام‌دار را بالا می‌برد، اما افراط در آن ریسک ورشکستگی و هزینهٔ وام را منفجر می‌کند.",
            en: "Moderate debt lowers WACC; excessive debt spikes distress risk and interest costs.",
          },
        },
      ],
      vocab: ["Capital Structure", "WACC (Weighted Average Cost of Capital)", "Leverage"],
    },
    {
      id: "fin-cor-04",
      difficulty: "junior",
      tags: ["VC", "Private Equity"],
      question: {
        fa: "تفاوت اصلی صندوق سرمایه‌گذاری جسورانه (VC) با صندوق سهام خصوصی (Private Equity) در چیست؟",
        en: "What are the main differences between Venture Capital (VC) and Private Equity (PE)?",
      },
      quickAnswer: {
        fa: "VC سهام اقلیت (۱۰–۲۵٪) در استارتاپ‌های نوپا و اغلب زیان‌ده با رشد انفجاری می‌خرد و روی یک برندهٔ ۵۰ برابری حساب می‌کند؛ PE معمولاً سهام کنترلی (۵۱–۱۰۰٪) در شرکت‌های بالغ و سودده می‌خرد، اغلب از وام اهرمی (LBO) استفاده می‌کند و با بهبود عملیات و سودآوری خارج می‌شود.",
        en: "VC takes minority stakes in young, high-growth startups relying on Power-Law outliers; PE typically buys controlling stakes in mature, cash-generating companies using LBO debt and operational upgrades.",
      },
      steps: [
        {
          title: { fa: "تفاوت تحمل شکست", en: "Failure rate tolerance" },
          detail: {
            fa: "در صندوق VC شکست ۵۰٪ شرکت‌ها طبیعی است؛ در صندوق PE حتی شکست دو شرکت می‌تواند کل بازده صندوق را خراب کند.",
            en: "VC expects half its portfolio to fail while one giant winner pays for all; PE aims for solid returns across almost every deal.",
          },
        },
      ],
      vocab: ["Venture Capital (VC)", "Private Equity (PE)", "Leveraged Buyout (LBO)"],
    },
    {
      id: "fin-cor-05",
      difficulty: "junior",
      tags: ["SAFE", "Convertible Note"],
      question: {
        fa: "تفاوت قرارداد SAFE با Convertible Note در جذب سرمایهٔ بذری (Seed) چیست؟",
        en: "How does a SAFE Note differ from a Convertible Note in early-stage startup fundraising?",
      },
      quickAnswer: {
        fa: "هر دو سرمایه‌گذاری امروز را به سهام راند آینده تبدیل می‌کنند؛ اما Convertible Note رسماً «بدهی» است، نرخ بهره دارد و تاریخ سررسید (Maturity Date) دارد که در صورت نرسیدن به راند بعدی دردسرساز می‌شود — در حالی که SAFE نه وام است، نه بهره دارد و نه تاریخ سررسید.",
        en: "Both defer pricing until a future equity round, but a Convertible Note is legal debt accruing interest with a maturity deadline, whereas a SAFE has no debt obligation, no interest, and no maturity date.",
      },
      steps: [
        {
          title: { fa: "Valuation Cap و Discount", en: "How investors are rewarded for early risk" },
          detail: {
            fa: "سرمایه‌گذار بذری معمولاً یک سقف ارزش‌گذاری (Valuation Cap) یا ۲۰٪ تخفیف روی قیمت راند بعدی می‌گیرد تا بابت ریسک اولیه پاداش بگیرد.",
            en: "Early backers receive a Valuation Cap or discount so their shares convert cheaper than Series A investors.",
          },
        },
      ],
      vocab: ["SAFE Note", "Convertible Note", "Term Sheet"],
    },

    /* ── Mid (5) ── */
    {
      id: "fin-cor-06",
      difficulty: "mid",
      tags: ["Liquidation Preference", "Term Sheet"],
      question: {
        fa: "در یک Term Sheet، تفاوت اولویت تسویهٔ «1x Non-Participating» با «1x Participating» هنگام فروش استارتاپ چقدر به جیب بنیان‌گذار ضربه می‌زند؟",
        en: "On a VC Term Sheet, how much difference does 1× Non-Participating vs 1× Participating Liquidation Preference make at exit?",
      },
      quickAnswer: {
        fa: "فرض کنید VC مبلغ ۱۰ میلیون برای ۲۰٪ سهام داده و شرکت ۳۰ میلیون فروخته می‌شود: در Non-Participating، سرمایه‌گذار «یا» ۱۰ میلیون اصل پولش را می‌برد «یا» ۲۰٪ کل را (پس ۱۰ میلیون می‌برد و ۲۰ میلیون به بنیان‌گذار می‌رسد)؛ اما در Participating، اول ۱۰ میلیون را برمی‌دارد و از ۲۰ میلیون باقی‌مانده هم دوباره ۲۰٪ (۴ میلیون دیگر = ۱۴ میلیون کل) می‌برد!",
        en: "Suppose a VC invested $10M for 20% and the startup exits for $30M: under 1× Non-Participating, the VC picks the higher of $10M or 20% ($6M) → gets $10M ($20M to founders). Under Participating ('double-dip'), the VC takes $10M FIRST plus 20% of the remaining $20M = $14M!",
      },
      steps: [
        {
          title: { fa: "در خروج‌های غول‌آسا تفاوت کم می‌شود، در خروج متوسط حیاتی است", en: "Critical in modest exits" },
          detail: {
            fa: "در اکثر خروج‌های واقعی استارتاپ‌ها (فروش متوسط)، بندهای Participating یا ضرایب 2x می‌توانند بخش بزرگی از سهم بنیان‌گذاران و کارکنان را پاک کنند.",
            en: "In average M&A exits, participating preferred or 2× multiples can leave founders and employees with far less than expected.",
          },
        },
      ],
      vocab: ["Liquidation Preference", "Term Sheet", "Cap Table"],
    },
    {
      id: "fin-cor-07",
      difficulty: "mid",
      tags: ["M&A", "Synergy"],
      question: {
        fa: "چرا مطالعات تاریخی نشان می‌دهند بیش از نیمی از معاملات بزرگ ادغام و تملک (M&A) برای سهام‌داران شرکت خریدار ارزش خلق نمی‌کنند؟",
        en: "Why do empirical studies find that over half of large M&A deals fail to create value for the acquiring company's shareholders?",
      },
      quickAnswer: {
        fa: "سه دلیل اصلی: ۱) پرداخت صرف خرید (Control Premium) ۳۰ تا ۵۰ درصدی در رقابت مزایده (نفرین برنده)، ۲) خوش‌بینی افراطی روی هم‌افزایی درآمد (Revenue Synergy) که هرگز محقق نمی‌شود، و ۳) شکست در یکپارچه‌سازی فرهنگ، تیم و سیستم‌های فناوری پس از امضا.",
        en: "Three recurring traps: paying hefty 30–50% takeover premiums (winner's curse), overestimating shaky Revenue Synergies, and botching post-merger cultural and operational integration.",
      },
      steps: [
        {
          title: { fa: "Cost Synergy واقعی‌تر از Revenue Synergy است", en: "Trust Cost Synergies more than Revenue Synergies" },
          detail: {
            fa: "حذف دو دفتر مرکزی یا تجمیع قراردادهای خرید زیر کنترل مدیر است، اما قانع کردن مشتریان به خرید محصول دوم بسیار سخت‌تر است.",
            en: "Cutting duplicate overhead is controllable; cross-selling new products to reluctant customers is notoriously harder.",
          },
        },
      ],
      vocab: ["Mergers & Acquisitions (M&A)", "Synergy", "Goodwill"],
    },
    {
      id: "fin-cor-08",
      difficulty: "mid",
      tags: ["LBO", "Private Equity"],
      question: {
        fa: "یک شرکت ایده‌آل برای «تملک اهرمی» (LBO) توسط صندوق Private Equity چه ویژگی‌هایی دارد و سه موتور اصلی سود در LBO کدامند؟",
        en: "What makes a company an ideal LBO candidate, and what are the three main value drivers of an LBO?",
      },
      quickAnswer: {
        fa: "هدف ایده‌آل جریان نقد آزاد (FCF) بسیار پایدار و قابل‌پیش‌بینی، CapEx پایین، بدهی اولیهٔ اندک و خندق اقتصادی دارد تا اقساط سنگین وام را راحت بدهد؛ سه موتور سود LBO عبارت‌اند از: ۱) بازپرداخت تدریجی بدهی با نقد خود شرکت، ۲) رشد EBITDA، و ۳) فروش در ضریب EV/EBITDA بالاتر (Multiple Expansion).",
        en: "Ideal LBO targets have predictable recurring Free Cash Flow, low CapEx, low starting debt, and strong margins; returns come from three engines: debt paydown via target cash flows, EBITDA growth, and exit multiple expansion.",
      },
      steps: [
        {
          title: { fa: "چرا استارتاپ‌های زیان‌ده برای LBO مناسب نیستند؟", en: "Why cash-burning firms can't be LBO'd" },
          detail: {
            fa: "وام سنگین LBO هر فصل قسط سود قطعی می‌خواهد — بدون جریان نقد مثبت و باثبات، شرکت فوری نکول می‌کند.",
            en: "Heavy LBO debt demands steady interest coverage every quarter; volatile or loss-making firms default quickly.",
          },
        },
      ],
      vocab: ["Leveraged Buyout (LBO)", "Free Cash Flow (FCF)", "EV/EBITDA"],
    },
    {
      id: "fin-cor-09",
      difficulty: "mid",
      tags: ["WACC", "Hurdle Rate"],
      question: {
        fa: "چطور یک شرکت با استفاده از WACC تصمیم می‌گیرد آیا ساخت یک کارخانه یا خط محصول جدید ارزشش را دارد یا نه؟",
        en: "How does a CFO use WACC to decide whether a new factory or product expansion is worth funding?",
      },
      quickAnswer: {
        fa: "WACC حداقل نرخ بازده مورد انتظار (Hurdle Rate) شرکت است: تمام جریان‌های نقدی آیندهٔ پروژه را با WACC به ارزش امروز تنزیل می‌کنند (محاسبهٔ NPV) — اگر NPV مثبت (یا بازده داخلی IRR > WACC) باشد پروژه ثروت می‌سازد، در غیر این صورت باید رد شود.",
        en: "WACC acts as the hurdle rate: future project cash flows are discounted at WACC to calculate Net Present Value (NPV) — only projects with positive NPV (or IRR > WACC) create shareholder value.",
      },
      steps: [
        {
          title: { fa: "پروژهٔ پرریسک‌تر، نرخ تنزیل بالاتر", en: "Adjust WACC for project-specific risk" },
          detail: {
            fa: "اگر شرکت باثباتی وارد پروژهٔ فناوری پرریسکی شود، نباید از WACC پایین کسب‌وکار سنتی خود استفاده کند بلکه باید نرخ تنزیل متناسب با ریسک پروژه بگذارد.",
            en: "Riskier ventures deserve a higher project-specific discount rate than the firm's legacy average WACC.",
          },
        },
      ],
      vocab: ["WACC (Weighted Average Cost of Capital)", "Discounted Cash Flow (DCF)", "ROIC (Return on Invested Capital)"],
    },
    {
      id: "fin-cor-10",
      difficulty: "mid",
      tags: ["Mezzanine Debt", "Capital Stack"],
      question: {
        fa: "«بدهی مزانین» (Mezzanine Debt) چه شکافی را در تأمین مالی شرکت‌های در حال رشد پر می‌کند و چرا نرخ سود آن از وام بانکی بالاتر است؟",
        en: "What financing gap does Mezzanine Debt fill for growing companies, and why does it carry higher rates plus warrants?",
      },
      quickAnswer: {
        fa: "وقتی شرکتی سقف وام بانکی امن (Senior Debt) را پر کرده اما بنیان‌گذار نمی‌خواهد با انتشار سهام جدید دچار رقیق‌شدگی (Dilution) سنگین شود، بدهی مزانین به عنوان پل میانی وارد می‌شود؛ چون در صف ورشکستگی پشت بانک قرار می‌گیرد، ریسکش بیشتر است و سود ۱۲–۱۸٪ به‌علاوهٔ حق خرید سهام (Warrant) می‌گیرد.",
        en: "When a company maxes out senior bank loans but wants to avoid heavy equity dilution, Mezzanine Debt bridges the gap — sitting subordinated behind banks, it demands higher interest plus small equity warrants.",
      },
      steps: [
        {
          title: { fa: "پرداخت بهرهٔ غیرنقدی (PIK Interest)", en: "PIK flexibility" },
          detail: {
            fa: "بسیاری از قراردادهای مزانین اجازه می‌دهند بخشی از بهره به جای پرداخت نقدی ماهانه به اصل بدهی اضافه شود (PIK) تا فشار نقدینگی در دوران توسعه کم شود.",
            en: "Payment-in-Kind (PIK) interest options let borrowers preserve operating cash during expansion.",
          },
        },
      ],
      vocab: ["Mezzanine Debt", "Senior vs Subordinated Debt", "Dilution"],
    },

    /* ── Senior (5) ── */
    {
      id: "fin-cor-11",
      difficulty: "senior",
      tags: ["SAFE Stack", "Cap Table"],
      question: {
        fa: "چرا انباشتن چند قرارداد Post-Money SAFE پشت سر هم پیش از راند Series A می‌تواند بنیان‌گذاران را با رقیق‌شدگی (Dilution) غیرمنتظره غافلگیر کند؟",
        en: "Why can stacking multiple Post-Money SAFEs before Series A surprise founders with far heavier Dilution than expected?",
      },
      quickAnswer: {
        fa: "در Post-Money SAFE، درصد مالکیت هر سرمایه‌گذار SAFE دقیقاً قفل می‌شود و تمام اثر رقیق‌شدگیِ SAFEهای بعدی و همچنین افزایش استخر آپشن کارکنان (Option Pool Shuffle) پیش از Series A به‌طور کامل تنها از سهم بنیان‌گذاران کم می‌شود نه از سهم دارندگان SAFE قبلی!",
        en: "Under Post-Money SAFEs, each SAFE locks in its exact ownership slice against all other SAFEs — meaning every additional SAFE plus the pre-round employee Option Pool expansion dilutes founders exclusively before Series A even closes.",
      },
      steps: [
        {
          title: { fa: "همیشه مدل تبدیل کامل (Pro Forma Cap Table) بسازید", en: "Always run a Pro Forma Cap Table" },
          detail: {
            fa: "جمع درصدهای قفل‌شدهٔ همهٔ SAFEها را با هم جمع بزنید (مثلاً ۸٪ + ۷٪ + ۱۰٪ = ۲۵٪ پیش از راند A) تا قبل از امضا سهم واقعی باقی‌ماندهٔ خود را ببینید.",
            en: "Sum every Post-Money SAFE slice plus a 10–15% option pool before signing to see true founder ownership.",
          },
        },
      ],
      vocab: ["SAFE Note", "Cap Table", "Pre-Money vs Post-Money Valuation"],
    },
    {
      id: "fin-cor-12",
      difficulty: "senior",
      tags: ["M&A", "Accretion/Dilution"],
      question: {
        fa: "در یک معاملهٔ M&A تمام‌سهامی (All-Stock Deal)، قاعدهٔ سریع تشخیص «افزاینده» (Accretive) یا «کاهنده» (Dilutive) بودن معامله بر سود هر سهم (EPS) چیست؟",
        en: "In an all-stock M&A acquisition, what is the quick rule of thumb for whether the deal is EPS Accretive or Dilutive?",
      },
      quickAnswer: {
        fa: "اگر نسبت P/E شرکت خریدار «بالاتر» از نسبت P/E قیمت پیشنهادی برای شرکت هدف باشد، معامله بلافاصله EPS-Accretive (افزاینده) است چون خریدار از سهام گران‌تر خود به‌عنوان ارز خرید سود ارزان‌تر استفاده می‌کند — و بالعکس اگر P/E هدف بالاتر باشد معامله Dilutive است.",
        en: "If the acquirer's P/E ratio is HIGHER than the target's offer P/E, the all-stock deal is immediately EPS-accretive (buying cheaper earnings using pricier stock currency); if the target's P/E is higher, it is dilutive.",
      },
      steps: [
        {
          title: { fa: "هشدار حرفه‌ای: Accretive ≠ الزاماً ارزش‌ساز!", en: "Accretive doesn't automatically mean value-creating" },
          detail: {
            fa: "یک معامله ممکن است کوتاه‌مدت EPS را بالا ببرد اما اگر شرکتی با ROIC ضعیف و در حال افول خریده باشید، در بلندمدت ارزش ذاتی را نابود می‌کند.",
            en: "Buying a dying low-P/E business boosts year-one EPS while still destroying long-term intrinsic value.",
          },
        },
      ],
      vocab: ["Mergers & Acquisitions (M&A)", "P/E Ratio", "EPS (Earnings Per Share)"],
    },
    {
      id: "fin-cor-13",
      difficulty: "senior",
      tags: ["M&A", "Cash vs Stock"],
      question: {
        fa: "وقتی یک شرکت بزرگ برای خرید رقیبش پیشنهاد «پرداخت نقدی» می‌دهد در برابر پیشنهاد «پرداخت با سهام خودش»، چه سیگنالی به بازار مخابره می‌کند؟",
        en: "What signal does an acquirer send to the market when offering All-Cash versus All-Stock to buy a target?",
      },
      quickAnswer: {
        fa: "پرداخت نقدی معمولاً سیگنال اعتماد مدیریت به ارزان‌بودن سهام خودش است (نمی‌خواهند سهام ارزشمند خود را واگذار کنند و کل سود هم‌افزایی را برای خود نگه می‌دارند)؛ اما پیشنهاد تمام‌سهامی اغلب این شک را ایجاد می‌کند که مدیرعامل سهام خودش را گران می‌داند و می‌خواهد ریسک معامله را با سهام‌داران هدف شریک شود!",
        en: "All-Cash signals management believes its own shares are undervalued and wants to keep 100% of future synergies; All-Stock often signals management views its own stock as richly valued currency and wants to share integration risk.",
      },
      steps: [
        {
          title: { fa: "تأثیر بر ساختار سرمایه", en: "Balance-sheet impact" },
          detail: {
            fa: "در پرداخت نقدی با وام، نسبت بدهی به حقوق مالکانه بالا می‌رود اما هیچ Dilution در تعداد سهام رخ نمی‌دهد.",
            en: "Debt-financed cash deals raise leverage while avoiding equity dilution.",
          },
        },
      ],
      vocab: ["Mergers & Acquisitions (M&A)", "Dilution", "Synergy"],
    },
    {
      id: "fin-cor-14",
      difficulty: "senior",
      tags: ["Due Diligence", "QoE"],
      question: {
        fa: "در فرآیند Due Diligence مالی برای خرید یک شرکت، گزارش «کیفیت سود» (Quality of Earnings / QoE) چه چیزی را بررسی می‌کند که حسابرسی قانونی عادی (Audit) نمی‌بیند؟",
        en: "In M&A Due Diligence, what does a Quality of Earnings (QoE) report uncover that a standard financial audit misses?",
      },
      quickAnswer: {
        fa: "حسابرسی قانونی فقط مطابقت دفاتر با قوانین حسابداری در گذشته را چک می‌کند؛ اما QoE بررسی می‌کند آیا EBITDA و جریان نقد فعلی واقعاً «تکرارپذیر» هستند یا نه — مثلاً آیا ۴۰٪ فروش وابسته به یک مشتری در حال خروج است، آیا درآمدهای غیرتکراری (One-off) در سود قاطی شده یا سرمایهٔ در گردش عادی چقدر است.",
        en: "A statutory audit checks past accounting compliance; a QoE assesses whether reported EBITDA and cash flow are truly sustainable — stripping out one-off windfalls, flagging single-customer concentration, and calculating normalized Working Capital.",
      },
      steps: [
        {
          title: { fa: "تعدیل قیمت نهایی با Peg سرمایه در گردش", en: "Working Capital Peg adjustment" },
          detail: {
            fa: "توافق روی سطح عادی Working Capital در روز تحویل مانع می‌شود فروشنده درست قبل از معامله تمام نقد را بیرون بکشد و حساب‌های پرداختنی را روی دست خریدار بگذارد.",
            en: "A Working Capital Peg prevents the seller from draining cash and delaying vendor bills right before closing.",
          },
        },
      ],
      vocab: ["Due Diligence", "EBITDA", "Working Capital"],
    },
    {
      id: "fin-cor-15",
      difficulty: "senior",
      tags: ["Capital Structure", "Modigliani-Miller"],
      question: {
        fa: "قضیهٔ مودیلیانی-میلر (Modigliani-Miller) دربارهٔ ساختار سرمایه چه می‌گوید و کدام دو واقعیت دنیای واقعی باعث می‌شوند ترکیب بدهی و سهام واقعاً مهم باشد؟",
        en: "What does the Nobel-winning Modigliani-Miller theorem say about Capital Structure, and what two real-world frictions make it matter?",
      },
      quickAnswer: {
        fa: "در دنیای آرمانی بدون مالیات و بدون هزینهٔ ورشکستگی، ارزش یک شرکت مستقل از نحوهٔ تقسیم کیک بین بدهی و سهام است (فقط جریان نقد عملیات مهم است)؛ اما در دنیای واقعی دو اصطکاک حیاتی وجود دارد: ۱) «سپر مالیاتی بهره» که بدهی را جذاب می‌کند، و ۲) «هزینه‌های سنگین ورشکستگی و تضاد منافع» که جلوی بدهی ۱۰۰٪ را می‌گیرد.",
        en: "In a frictionless world with zero taxes or bankruptcy costs, Capital Structure doesn't affect total firm value; in reality, two competing forces create an optimal debt balance: the interest Tax Shield (favoring debt) vs financial-distress/bankruptcy costs (limiting debt).",
      },
      steps: [
        {
          title: { fa: "نظریهٔ موازنه (Trade-Off Theory)", en: "Trade-Off Theory of Capital Structure" },
          detail: {
            fa: "مدیران مالی نقطهٔ تعادل را جایی می‌گذارند که منفعت مالیاتی یک واحد بدهی بیشتر، دقیقاً با هزینهٔ ریسک ورشکستگی آن برابر شود.",
            en: "CFOs target the leverage zone where marginal tax-shield gains balance marginal financial-distress risk.",
          },
        },
      ],
      vocab: ["Capital Structure", "WACC (Weighted Average Cost of Capital)", "Debt-to-Equity Ratio"],
    },
  ],
};
