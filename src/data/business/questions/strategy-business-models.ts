/**
 * Business Real Questions Track 1: Strategy & Business Models (15 Qs: 5/5/5)
 * Consumed by: src/data/business/questions/index.ts → /domains/business/questions/strategy-business-models
 */

import type { InterviewField } from '../../schema';

export const strategyBusinessModelsField: InterviewField = {
  slug: 'strategy-business-models',
  title: {
    fa: 'استراتژی و مدل‌های کسب‌وکار',
    en: 'Strategy & Business Models',
  },
  description: {
    fa: '۱۵ پرسش کلیدی دربارهٔ خندق رقابتی، اندازهٔ بازار، اثرات شبکه‌ای، بازارگاه‌ها، اقیانوس آبی و زمان‌بندی Pivot.',
    en: '15 core questions covering competitive moats, market sizing, network effects, marketplaces, Blue Ocean strategy, and disciplined pivots.',
  },
  icon: 'compass',
  accent: 'indigo',
  questions: [
    /* ── Junior (5) ── */
    {
      id: 'biz-strat-01',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت «ایدهٔ خوب» با «مدل کسب‌وکار پایدار» چیست؟',
        en: 'What is the difference between a good idea and a sustainable business model?',
      },
      tags: ['Business Model Canvas', 'Value Proposition', 'Strategy'],
      quickAnswer: {
        fa: 'ایده فقط توضیح می‌دهد چه چیزی می‌سازید؛ مدل کسب‌وکار مشخص می‌کند دقیقاً چه کسی بابت آن پول می‌دهد، چگونه به دست او می‌رسد و آیا درآمد هر مشتری از هزینهٔ ساخت و جذبش بیشتر است یا نه.',
        en: 'An idea only describes what you build; a business model specifies who pays for it, how you reach them, and whether revenue per customer exceeds the cost of delivery and acquisition.',
      },
      steps: [
        {
          title: { fa: 'خلق ارزش واقعی', en: 'Real value creation' },
          detail: {
            fa: 'مشتری بابت حل یک درد مشخص یا کسب یک سود ملموس هزینه می‌کند، نه صرفاً بابت زیبایی فناوری.',
            en: 'Customers pay to relieve a clear pain or achieve a concrete gain, not merely for clever technology.',
          },
        },
        {
          title: { fa: 'کانال تحویل و جذب', en: 'Delivery & distribution' },
          detail: {
            fa: 'اگر نتوانید با هزینهٔ منطقی به خریدار برسید، حتی بهترین محصول هم کسب‌وکار نمی‌شود.',
            en: 'Even a brilliant product fails as a business if reaching buyers costs more than they pay.',
          },
        },
        {
          title: { fa: 'مکانیزم جذب ارزش', en: 'Value capture' },
          detail: {
            fa: 'در بوم مدل کسب‌وکار باید جریان درآمدی و ساختار هزینه در نهایت سودآوری پایدار بسازند.',
            en: 'Revenue streams and cost structure on the Business Model Canvas must net out to durable profit.',
          },
        },
      ],
      vocab: ['Business Model Canvas', 'Value Proposition', 'Unit Economics'],
      visual: 'unit-economics-ltv-cac',
    },
    {
      id: 'biz-strat-02',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت TAM، SAM و SOM در برآورد اندازهٔ بازار چیست؟',
        en: 'What is the difference between TAM, SAM, and SOM in market sizing?',
      },
      tags: ['TAM / SAM / SOM', 'Market Sizing'],
      quickAnswer: {
        fa: 'TAM کل بازار جهانی یک نیاز است، SAM بخشی از آن است که با محصول، زبان و جغرافیای شما قابل‌خدمت‌دهی است و SOM سهم واقع‌بینانه‌ای است که طی ۲ تا ۵ سال اول می‌توانید به دست آورید.',
        en: 'TAM is total global demand for a category, SAM is the slice reachable with your product and geography, and SOM is the realistic share you can capture in the next 2–5 years.',
      },
      steps: [
        {
          title: { fa: 'TAM — بازار کل قابل‌دسترس', en: 'TAM — Total Addressable Market' },
          detail: {
            fa: 'اگر ۱۰۰٪ مشتریان بالقوهٔ دنیا فقط از شما خرید کنند کل درآمد چقدر می‌شود؛ نشان‌دهندهٔ سقف نهایی صنعت است.',
            en: 'Revenue if you owned 100% of every potential buyer globally; signals the industry ceiling.',
          },
        },
        {
          title: { fa: 'SAM — بازار قابل‌خدمت‌دهی', en: 'SAM — Serviceable Available Market' },
          detail: {
            fa: 'فیلترشده بر اساس کانال توزیع، محدودیت قانونی، زبان و بخش مشتری هدف شما.',
            en: 'Filtered by your actual distribution channels, regulation, language, and target segment.',
          },
        },
        {
          title: { fa: 'SOM — بازار واقع‌بینانهٔ قابل‌کسب', en: 'SOM — Serviceable Obtainable Market' },
          detail: {
            fa: 'همیشه باید از پایین به بالا (تعداد مشتری قابل‌جذب × میانگین قیمت سالانه) محاسبه شود، نه «۱٪ از بازار چین»!',
            en: 'Always calculate bottom-up (reachable accounts × annual price), never “1% of a trillion-dollar market.”',
          },
        },
      ],
      vocab: ['TAM / SAM / SOM', 'Ideal Customer Profile (ICP)', 'Go-to-Market (GTM)'],
    },
    {
      id: 'biz-strat-03',
      difficulty: 'junior',
      question: {
        fa: 'خندق رقابتی (Competitive Moat) چیست و چرا صرفاً «اولین بودن» خندق نیست؟',
        en: 'What is a competitive moat, and why isn’t being first automatically a moat?',
      },
      tags: ['Competitive Moat', 'First-Mover Advantage'],
      quickAnswer: {
        fa: 'خندق رقابتی مزیتی ساختاری است که کپی‌کردنش توسط رقیب پرهزینه یا کند است (مثل اثر شبکه‌ای یا هزینهٔ جابه‌جایی). اولین بودن فقط زمانی مزیت می‌شود که به ساخت چنین خندقی منجر شود؛ وگرنه نفر دوم از اشتباهات شما یاد می‌گیرد و ارزان‌تر پیروز می‌شود.',
        en: 'A moat is a structural advantage that rivals cannot cheaply copy—like network effects or switching costs. Being first only helps if you turn your head start into a moat; otherwise fast followers copy your wins without paying your tuition.',
      },
      steps: [
        {
          title: { fa: 'تلهٔ پیشگام بی‌خندق', en: 'The undefended pioneer trap' },
          detail: {
            fa: 'بسیاری از پیشگامان (مثل MySpace یا موتورهای جست‌وجوی اولیه) هزینهٔ آموزش بازار را پرداختند اما بدون خندق کنار رفتند.',
            en: 'Many pioneers paid to educate the market only to lose to better-executing fast followers.',
          },
        },
        {
          title: { fa: 'چهار خندق کلاسیک', en: 'Four classic moats' },
          detail: {
            fa: 'اثرات شبکه‌ای، هزینهٔ جابه‌جایی بالا، صرفه‌جویی مقیاس و دارایی‌های انحصاری (برند، پتنت یا دادهٔ اختصاصی).',
            en: 'Network effects, high switching costs, economies of scale, and proprietary assets (brand, patents, unique data).',
          },
        },
        {
          title: { fa: 'آزمون واقعی خندق', en: 'The moat acid test' },
          detail: {
            fa: 'بپرسید اگر رقیبی با سرمایهٔ برابر فردا همین محصول را بسازد، چرا مشتریان همچنان پیش شما می‌مانند؟',
            en: 'Ask: if a well-funded rival clones our features tomorrow, why would customers still stay with us?',
          },
        },
      ],
      vocab: ['Competitive Moat', 'First-Mover Advantage', 'Switching Costs'],
    },
    {
      id: 'biz-strat-04',
      difficulty: 'junior',
      question: {
        fa: 'هزینهٔ جابه‌جایی (Switching Cost) چگونه از درآمد یک شرکت محافظت می‌کند؟',
        en: 'How do switching costs protect a company’s revenue?',
      },
      tags: ['Switching Costs', 'Retention'],
      quickAnswer: {
        fa: 'هزینهٔ جابه‌جایی مجموع زمان، پول، ریسک انتقال داده و آموزش مجددی است که مشتری برای رفتن به رقیب باید بپردازد. هرچه محصول عمیق‌تر در گردش کار روزمرهٔ مشتری گره بخورد، نرخ ریزش پایین‌تر و قدرت قیمت‌گذاری بالاتر می‌رود.',
        en: 'Switching cost is the combined time, money, migration risk, and retraining a buyer faces to leave. The deeper a product embeds into daily workflows and data, the lower the churn and the stronger the pricing power.',
      },
      steps: [
        {
          title: { fa: 'جابه‌جایی فنی و داده‌ای', en: 'Data and integration lock-in' },
          detail: {
            fa: 'وقتی سال‌ها سوابق مالی یا یکپارچه‌سازی‌های API در یک سیستم ذخیره شده، مهاجرت پرریسک و زمان‌بر است.',
            en: 'Years of historical records and custom API integrations make ripping out a core system risky.',
          },
        },
        {
          title: { fa: 'جابه‌جایی رفتاری و آموزشی', en: 'Workflow and habit costs' },
          detail: {
            fa: 'تیم‌ها باید عادت‌ها، میان‌برها و رویه‌های کاری خود را دوباره یاد بگیرند که بهره‌وری کوتاه‌مدت را کم می‌کند.',
            en: 'Teams must relearn habits and SOPs, causing a painful temporary productivity dip.',
          },
        },
        {
          title: { fa: 'مرز اخلاقی و پایدار', en: 'Earned vs hostile lock-in' },
          detail: {
            fa: 'بهترین هزینهٔ جابه‌جایی از ارزش و یکپارچگی عمیق می‌آید، نه از گروگان‌گرفتن دادهٔ مشتری با قراردادهای بدنام.',
            en: 'Durable switching costs come from deep workflow value, not holding customer data hostage.',
          },
        },
      ],
      vocab: ['Switching Costs', 'Churn Rate', 'Competitive Moat'],
    },
    {
      id: 'biz-strat-05',
      difficulty: 'junior',
      question: {
        fa: 'استراتژی اقیانوس آبی (Blue Ocean) چه تفاوتی با رقابت در اقیانوس قرمز دارد؟',
        en: 'How does Blue Ocean Strategy differ from competing in a Red Ocean?',
      },
      tags: ['Blue Ocean Strategy', 'Differentiation'],
      quickAnswer: {
        fa: 'در اقیانوس قرمز شرکت‌ها روی ویژگی‌های مشابه می‌جنگند و سود در جنگ قیمتی خونین کم می‌شود؛ در اقیانوس آبی با حذف عوامل کم‌ارزش صنعت و خلق ارزش کاملاً تازه، فضای بازاری بدون رقیب مستقیم ساخته می‌شود.',
        en: 'In a Red Ocean, rivals fight over the same dimensions and compress margins; in a Blue Ocean, you eliminate over-served industry norms and unlock uncontested demand through simultaneous differentiation and lower cost.',
      },
      steps: [
        {
          title: { fa: 'شکستن بده‌بستان سنتی', en: 'Breaking the value-cost trade-off' },
          detail: {
            fa: 'به‌جای انتخاب میان «ارزانِ ساده» یا «گرانِ لوکس»، عوامل پرهزینه‌ای را که مشتری واقعاً نمی‌خواهد حذف می‌کنید.',
            en: 'Instead of choosing cheap-or-premium, strip away costly conventions customers barely care about.',
          },
        },
        {
          title: { fa: 'جدول چهار اقدام', en: 'The Four Actions Framework' },
          detail: {
            fa: 'عوامل صنعت را در چهار سطل می‌ریزید: حذف، کاهش زیر استاندارد، افزایش فراتر از استاندارد و خلق از صفر.',
            en: 'Sort industry factors into Eliminate, Reduce, Raise, and Create to reshape the value curve.',
          },
        },
        {
          title: { fa: 'مثال ملموس', en: 'Concrete example' },
          detail: {
            fa: 'سیرک دو سولی حیوانات پرهزینه را حذف کرد و نمایش تئاتری و موسیقی را اضافه کرد تا مخاطبان غیرسیرک‌رو را جذب کند.',
            en: 'Cirque du Soleil eliminated expensive animal acts and added theatrical artistry to attract non-circusgoers.',
          },
        },
      ],
      vocab: ['Blue Ocean Strategy', 'Value Proposition', 'Category Design'],
    },

    /* ── Mid (5) ── */
    {
      id: 'biz-strat-06',
      difficulty: 'mid',
      question: {
        fa: 'پنج نیروی پورتر چگونه توضیح می‌دهد که چرا یک صنعت به‌طور ساختاری کم‌سود است؟',
        en: 'How does Porter’s Five Forces explain why an industry is structurally unprofitable?',
      },
      tags: ["Porter's Five Forces", 'Industry Analysis'],
      quickAnswer: {
        fa: 'سودآوری یک صنعت فقط به رقابت مستقیم بستگی ندارد؛ قدرت خریداران، قدرت تأمین‌کنندگان، آسانی ورود تازه‌واردها و وجود جایگزین‌ها هرکدام بخشی از حاشیهٔ سود را می‌بلعند.',
        en: 'Industry profitability depends on five forces—direct rivalry, buyer power, supplier power, threat of new entrants, and substitutes. When several forces are strong, even well-run firms struggle to keep margin.',
      },
      steps: [
        {
          title: { fa: 'رقابت داخلی و موانع ورود', en: 'Rivalry & barriers to entry' },
          detail: {
            fa: 'اگر ورود رقیب جدید آسان باشد (مثل کافی‌شاپ محلی)، هر زمان سود بالا برود رقبای تازه قیمت را پایین می‌آورند.',
            en: 'When entry barriers are low, excess profit instantly invites new entrants who bid prices down.',
          },
        },
        {
          title: { fa: 'قدرت چانه‌زنی طرفین', en: 'Buyer and supplier power' },
          detail: {
            fa: 'وقتی تأمین‌کننده انحصاری است (مثل سازندگان موتور هواپیما) یا مشتری به‌راحتی قیمت مقایسه می‌کند، سود به بیرون صنعت نشت می‌کند.',
            en: 'Concentrated suppliers or price-sensitive buyers capture the economic surplus for themselves.',
          },
        },
        {
          title: { fa: 'تهدید کالاهای جایگزین', en: 'Threat of substitutes' },
          detail: {
            fa: 'تماس ویدیویی جایگزین سفر کاری است؛ جایگزین‌ها سقف قیمت قابل‌پذیرش کل صنعت را محدود می‌کنند.',
            en: 'Video calls substitute for business flights, capping how much airlines can charge.',
          },
        },
      ],
      vocab: ["Porter's Five Forces", 'Economies of Scale', 'Competitive Moat'],
    },
    {
      id: 'biz-strat-07',
      difficulty: 'mid',
      question: {
        fa: 'تفاوت اثر شبکه‌ای مستقیم و غیرمستقیم چیست و «نقدینگی» بازارگاه دوطرفه چگونه ساخته می‌شود؟',
        en: 'What is the difference between direct and cross-side network effects, and how do you seed marketplace liquidity?',
      },
      tags: ['Network Effects', 'Two-Sided Marketplace'],
      quickAnswer: {
        fa: 'در اثر مستقیم، هر کاربر جدید ارزش شبکه را برای هم‌نوعانش زیاد می‌کند (پیام‌رسان)؛ در اثر غیرمستقیم، رشد یک سمت (راننده) ارزش را برای سمت دیگر (مسافر) بالا می‌برد. برای حل معمای مرغ و تخم‌مرغ، بازارگاه باید ابتدا محدودهٔ جغرافیایی یا موضوعی را بسیار کوچک کند.',
        en: 'Direct network effects boost value for the same user group (messaging), while cross-side effects connect two groups (drivers and riders). Seed liquidity by hyper-constraining geography or category and subsidizing the harder side first.',
      },
      steps: [
        {
          title: { fa: 'تشخیص سمت کمیاب‌تر', en: 'Identify the scarcer side' },
          detail: {
            fa: 'ابتدا روی جذب سمتی سرمایه‌گذاری کنید که حضورش به‌طور خودکار سمت مقابل را می‌آورد (معمولاً عرضهٔ باکیفیت).',
            en: 'Subsidize or manually recruit the constrained side—usually high-quality supply—that pulls demand in.',
          },
        },
        {
          title: { fa: 'کوچک‌کردن بازار اولیه', en: 'Constrain scope for dense liquidity' },
          detail: {
            fa: 'به‌جای کل کشور، یک محله یا یک دانشگاه را انتخاب کنید تا نرخ تطابق جست‌وجو به معامله بالای استاندارد برود.',
            en: 'Dominate one neighborhood or campus first so match rates feel instant instead of empty.',
          },
        },
        {
          title: { fa: 'ابزار تک‌نفره (Single-Player Mode)', en: 'Come for the tool, stay for the network' },
          detail: {
            fa: 'ارائهٔ یک ابزار مفیدِ مستقل (مثل سیستم نوبت‌دهی رایگان برای رستوران) پیش از شکل‌گیری شبکه، عرضه را بی‌دردسر جمع می‌کند.',
            en: 'Offer standalone utility (like booking software for restaurants) before buyers even arrive.',
          },
        },
      ],
      vocab: ['Network Effects', 'Two-Sided Marketplace', 'Platform Business Model'],
      visual: 'funnel-vs-growth-loop',
    },
    {
      id: 'biz-strat-08',
      difficulty: 'mid',
      question: {
        fa: 'یکپارچه‌سازی عمودی (Vertical Integration) چه زمانی مزیت است و چه زمانی شرکت را کند می‌کند؟',
        en: 'When does vertical integration create an edge, and when does it slow a company down?',
      },
      tags: ['Vertical Integration', 'Core Competency'],
      quickAnswer: {
        fa: 'وقتی بخش‌های زنجیرهٔ ارزش با هم پیوند فنی تنگاتنگ دارند (مثل سخت‌افزار و نرم‌افزار اپل) یا تأمین‌کننده گلوگاه است، یکپارچه‌سازی عمودی کیفیت و سرعت را بالا می‌برد؛ اما در بخش‌های کالایی و غیرتخصصی، تمرکز را پخش و هزینهٔ ثابت را سنگین می‌کند.',
        en: 'Vertical integration wins when tight cross-layer coordination unlocks superior experience or removes supplier bottlenecks (e.g., Apple silicon + OS), but backfires when it bloats fixed costs in commoditized steps.',
      },
      steps: [
        {
          title: { fa: 'آزمون شایستگی محوری', en: 'The core competency test' },
          detail: {
            fa: 'بپرسید آیا کنترل مستقیم این مرحله تجربهٔ مشتری را به‌شکل ملموسی متمایز می‌کند یا خیر.',
            en: 'Ask whether owning this step creates a noticeable difference customers will pay for.',
          },
        },
        {
          title: { fa: 'خطر هزینهٔ ثابت و کندی', en: 'Fixed-cost rigidity' },
          detail: {
            fa: 'ساخت کارخانه یا ناوگان اختصاصی سرمایهٔ زیادی قفل می‌کند و هنگام تغییر فناوری انعطاف را کم می‌کند.',
            en: 'Owning factories or fleets ties up capital and slows adaptation when industry standards shift.',
          },
        },
        {
          title: { fa: 'یکپارچه‌سازی انتخابی', en: 'Selective integration' },
          detail: {
            fa: 'شرکت‌های هوشمند فقط لایهٔ تمایزآفرین را درون‌سازمانی نگه می‌دارند و مراحل استاندارد را برون‌سپاری می‌کنند.',
            en: 'Top operators vertically integrate the bottleneck differentiator and outsource commodity layers.',
          },
        },
      ],
      vocab: ['Vertical Integration', 'Core Competency', 'Outsourcing vs Nearshoring'],
    },
    {
      id: 'biz-strat-09',
      difficulty: 'mid',
      question: {
        fa: 'چگونه تشخیص دهیم یک استارتاپ نیاز به چرخش استراتژیک (Pivot) دارد نه فقط «تلاش بیشتر»؟',
        en: 'How can founders tell when a startup needs a strategic pivot rather than simply trying harder?',
      },
      tags: ['Pivot', 'Product-Market Fit (PMF)'],
      quickAnswer: {
        fa: 'وقتی پس از چند چرخهٔ تکرار سریع، نرخ ماندگاری همچنان به صفر میل می‌کند، مشتریان بدون تخفیف یا فشار تمدید نمی‌کنند و یادگیری تازه‌ای از همان مسیر به دست نمی‌آید، وقت چرخش هدفمند روی یک بُعد مشخص (مشتری، کانال یا مسئله) است.',
        en: 'When several disciplined iterations still yield retention decaying toward zero, deals require heavy pushing, and learning stalls, it is time for a targeted pivot on one clear dimension—segment, problem, or channel.',
      },
      steps: [
        {
          title: { fa: 'بررسی سیگنال ماندگاری', en: 'Check the retention curve' },
          detail: {
            fa: 'اگر هیچ گروهی از کاربران پس از ماه سوم برنمی‌گردد، افزایش بودجهٔ تبلیغات فقط سطل سوراخ را پر می‌کند.',
            en: 'If no cohort flattens above zero, spending more on acquisition only pours water into a leaky bucket.',
          },
        },
        {
          title: { fa: 'حفظ دارایی یادگیری‌شده', en: 'Keep one foot planted' },
          detail: {
            fa: 'چرخش حرفه‌ای همه‌چیز را هم‌زمان عوض نمی‌کند؛ مثلاً فناوری همان می‌ماند اما بخش مشتری عوض می‌شود (یا برعکس).',
            en: 'Good pivots keep one anchor—either keep the customer and solve a sharper pain, or take the tech to a new buyer.',
          },
        },
        {
          title: { fa: 'آزمایش سریع فرضیهٔ جدید', en: 'Validate the new thesis fast' },
          detail: {
            fa: 'پیش از بازنویسی کامل محصول، مسیر جدید را با مصاحبه و پیش‌فروش در ۲ تا ۴ هفته محک بزنید.',
            en: 'Test the pivoted thesis via customer interviews and pre-sales within 2–4 weeks before rebuilding.',
          },
        },
      ],
      vocab: ['Pivot', 'Product-Market Fit (PMF)', 'Retention Curve'],
      visual: 'retention-cohort-curve',
    },
    {
      id: 'biz-strat-10',
      difficulty: 'mid',
      question: {
        fa: 'چرخهٔ خودتقویت‌شونده (Flywheel Effect) چگونه طراحی می‌شود؟',
        en: 'How do you design a genuine business Flywheel?',
      },
      tags: ['Flywheel Effect', 'Economies of Scale'],
      quickAnswer: {
        fa: 'چرخ‌دنده زنجیره‌ای بسته از ۴ تا ۶ حلقهٔ علّی است که هر گام به‌طور مکانیکی گام بعدی را تغذیه می‌کند و هزینهٔ رشد را در طول زمان کاهش می‌دهد—مانند انتخاب بیشتر ← تجربهٔ بهتر ← ترافیک بیشتر ← فروشندگان بیشتر در آمازون.',
        en: 'A flywheel is a closed causal chain of 4–6 steps where each stage mechanically feeds the next, lowering growth friction over time—like Amazon’s selection → experience → traffic → more sellers → lower prices loop.',
      },
      steps: [
        {
          title: { fa: 'کشف علت واقعی تکرار', en: 'Find real causal momentum' },
          detail: {
            fa: 'فهرست آرزوها چرخ‌دنده نیست؛ باید شواهد واقعی نشان دهد خروجی گام الف واقعاً ورودی گام ب را بیشتر می‌کند.',
            en: 'A wish list is not a flywheel; real data must confirm step A drives measurable gains in step B.',
          },
        },
        {
          title: { fa: 'شناسایی گام اصطکاک‌زا', en: 'Remove the friction point' },
          detail: {
            fa: 'سرعت کل چرخ‌دنده به ضعیف‌ترین پیوند وابسته است؛ سرمایه‌گذاری روی رفع آن گلوگاه بیشترین بازده مرکب را دارد.',
            en: 'Flywheel speed is capped by its weakest link; unclogging that single step accelerates the whole loop.',
          },
        },
        {
          title: { fa: 'هم‌راستایی تیم‌ها با گره‌ها', en: 'Align teams to flywheel nodes' },
          detail: {
            fa: 'هر تیم محصولی یا عملیاتی باید بداند دقیقاً کدام پیوند چرخ‌دنده را می‌چرخاند.',
            en: 'Give each team explicit ownership over one flywheel link and its leading metric.',
          },
        },
      ],
      vocab: ['Flywheel Effect', 'Economies of Scale', 'Growth Loop'],
      visual: 'funnel-vs-growth-loop',
    },

    /* ── Senior (5) ── */
    {
      id: 'biz-strat-11',
      difficulty: 'senior',
      question: {
        fa: 'چرا شرکت‌های موفق و بزرگ اغلب از «نوآوری تحول‌آفرین» (Disruptive Innovation) شکست می‌خورند؟',
        en: 'Why do well-managed market leaders routinely fail to respond to Disruptive Innovation?',
      },
      tags: ['Disruptive Innovation', 'Strategy'],
      quickAnswer: {
        fa: 'نه به‌خاطر نادانی، بلکه به‌خاطر «معمای نوآور»: بهترین مشتریان فعلی، حاشیهٔ سود بالاتر و فرآیندهای داخلی شرکت بزرگ، او را مجبور می‌کنند روی ارتقای گران‌تر سرمایه‌گذاری کند، در حالی که رقیب تازه‌وارد از بخش ساده و کم‌سود پایین بازار بالا می‌آید.',
        en: 'Not from incompetence, but the Innovator’s Dilemma: best customers, higher margins, and internal capital allocation rationally push incumbents upmarket, leaving low-end or non-consumption footholds open until entrants climb up and overtake them.',
      },
      steps: [
        {
          title: { fa: 'شروع از پایین بازار یا غیرمصرف‌کنندگان', en: 'Low-end or non-consumption entry' },
          detail: {
            fa: 'محصول تحول‌آفرین در ابتدا «ضعیف‌تر» از استاندارد مشتریان ارشد است، پس شرکت بزرگ آن را بی‌خطر می‌پندارد.',
            en: 'Disruptive entrants initially underperform on traditional metrics, so incumbents dismiss them.',
          },
        },
        {
          title: { fa: 'عدم تقارن انگیزهٔ سود', en: 'Asymmetric profit motivation' },
          detail: {
            fa: 'سود کوچک بخش جدید در ترازنامهٔ شرکت میلیاردی ناچیز است، اما برای استارتاپ حیاتی و جذاب است.',
            en: 'A small low-margin niche looks unattractive to a billion-dollar incumbent but excites an agile entrant.',
          },
        },
        {
          title: { fa: 'پاسخ ساختاری رهبران', en: 'Structural defense' },
          detail: {
            fa: 'تنها راه دفاع پایدار، ساخت واحد مستقل با ساختار هزینه، معیار موفقیت و بودجهٔ جداگانه برای بلعیدن خود (Self-Cannibalization) است.',
            en: 'Incumbents only survive by spinning up autonomous units with separate cost structures and metrics willing to cannibalize legacy lines.',
          },
        },
      ],
      vocab: ['Disruptive Innovation', 'Competitive Moat', 'Blue Ocean Strategy'],
    },
    {
      id: 'biz-strat-12',
      difficulty: 'senior',
      question: {
        fa: 'نظریهٔ تجمیع‌کننده‌ها (Aggregation Theory) چگونه قدرت پلتفرم‌های دیجیتال مدرن را توضیح می‌دهد؟',
        en: 'How does Aggregation Theory explain the power of modern digital platforms?',
      },
      tags: ['Aggregators & Stratechery', 'Platform Business Model'],
      quickAnswer: {
        fa: 'در عصر پیش از اینترنت، قدرت دست کسی بود که توزیع محدود (چاپخانه، شبکهٔ تلویزیون) را کنترل می‌کرد؛ در اینترنت هزینهٔ توزیع صفر است، پس تجمیع‌کنندگان (گوگل، نتفلیکس، آمازون) رابطهٔ مستقیم با کاربر و تقاضا را تصاحب می‌کنند و عرضه‌کنندگان را کالایی (Commoditize) می‌سازند.',
        en: 'Pre-internet giants owned scarce distribution; online distribution costs zero, so Aggregators capture direct user relationships and demand, commoditizing modular suppliers who must play by the aggregator’s rules.',
      },
      steps: [
        {
          title: { fa: 'سه شرط تجمیع‌کننده', en: 'Three defining traits' },
          detail: {
            fa: 'رابطهٔ مستقیم با کاربر، هزینهٔ حاشیه‌ای صفر برای خدمت به کاربر جدید، و جذب عرضه از طریق تقاضای متمرکز.',
            en: 'Direct user relationship, zero marginal distribution cost, and demand-driven multi-sided supply acquisition.',
          },
        },
        {
          title: { fa: 'تفاوت با پلتفرم صرف', en: 'Aggregator vs classic platform' },
          detail: {
            fa: 'پلتفرم به توسعه‌دهندگان قدرت می‌بخشد (مثل iOS یا Shopify)، اما تجمیع‌کننده جایگزین برند تأمین‌کننده می‌شود و کاربر را مال خود می‌کند.',
            en: 'Platforms empower third parties to build their own brands (Shopify), whereas aggregators own the customer interface and commoditize supply.',
          },
        },
        {
          title: { fa: 'راهبرد بقا در برابر تجمیع‌کننده', en: 'Surviving an aggregator' },
          detail: {
            fa: 'عرضه‌کننده فقط با برند منحصربه‌فرد، جامعهٔ مستقیم یا محتوای کاملاً غیرقابل‌جایگزین می‌تواند از کالایی‌شدن بگریزد.',
            en: 'Suppliers only escape commoditization through differentiated brand pull, direct communities, or truly unique inventory.',
          },
        },
      ],
      vocab: ['Aggregators & Stratechery', 'Platform Business Model', 'Network Effects'],
    },
    {
      id: 'biz-strat-13',
      difficulty: 'senior',
      question: {
        fa: 'در یک بازارگاه دوطرفه، چگونه نرخ کمیسیون (Take Rate) بهینه را بدون تحریک دورزدن پلتفرم (Disintermediation) تعیین می‌کنید؟',
        en: 'How do you set an optimal marketplace Take Rate without triggering disintermediation?',
      },
      tags: ['Two-Sided Marketplace', 'Pricing', 'Strategy'],
      quickAnswer: {
        fa: 'نرخ کمیسیون باید کمتر از ارزشی باشد که پلتفرم در هر تراکنش تکراری خلق می‌کند (کشف مشتری، اعتماد، پرداخت، بیمه یا ابزار کار). اگر کمیسیون بالا باشد ولی ارزش پس از آشنایی اول کم باشد، خریدار و فروشنده معاملهٔ دوم را خارج از پلتفرم انجام می‌دهند.',
        en: 'Your take rate must stay below the ongoing value delivered on repeat transactions—trust, payments, insurance, workflow tooling, or fresh demand. High fees without repeat value push buyers and sellers off-platform.',
      },
      steps: [
        {
          title: { fa: 'تفکیک معاملات تکراری از تک‌باره', en: 'Repeat vs one-off transactions' },
          detail: {
            fa: 'در بازارگاه‌های تک‌باره (سفر با Airbnb) ریسک دورزدن کم است، اما در خدمات تکراری (معلم خصوصی یا نظافت) بسیار بالاست.',
            en: 'Low-frequency discovery marketplaces resist leakage far better than high-frequency local services.',
          },
        },
        {
          title: { fa: 'افزودن ارزش درون‌جریانی', en: 'Embed ongoing transaction value' },
          detail: {
            fa: 'بیمهٔ خسارت، ضمانت پرداخت (Escrow)، مدیریت فاکتور و امتیاز اعتبار عمومی، انگیزهٔ ماندن روی پلتفرم را بالا می‌برد.',
            en: 'Escrow protection, liability insurance, automated invoicing, and reputation scores reward staying on-platform.',
          },
        },
        {
          title: { fa: 'تغییر مدل درآمدی در صورت نیاز', en: 'Adapt the monetization model' },
          detail: {
            fa: 'گاهی گرفتن حق اشتراک SaaS از عرضه‌کننده یا کارمزد فقط روی مشتری اول، از کارمزد سنگین روی هر سفارش مؤثرتر است.',
            en: 'Sometimes a flat SaaS subscription or first-booking finder’s fee outperforms taxing every repeat order.',
          },
        },
      ],
      vocab: ['Two-Sided Marketplace', 'Escrow Agreement', 'Switching Costs'],
    },
    {
      id: 'biz-strat-14',
      difficulty: 'senior',
      question: {
        fa: 'طراحی استراتژی ورود به بازار (GTM) چگونه بر اساس میانگین ارزش قرارداد (ACV) تغییر می‌کند؟',
        en: 'How should Go-to-Market (GTM) motion change across different Annual Contract Values (ACV)?',
      },
      tags: ['Go-to-Market (GTM)', 'Annual Contract Value (ACV)', 'PLG'],
      quickAnswer: {
        fa: 'هزینهٔ کانال فروش باید با قیمت محصول هم‌خوان باشد: محصولات زیر ۱٬۰۰۰ دلار سالانه نیازمند رشد محصول‌محور (PLG) و خودخدمت هستند؛ میانهٔ بازار (۱۰ تا ۵۰ هزار دلار) به فروش داخلی (Inside Sales) نیاز دارد؛ و قراردادهای بالای ۱۰۰ هزار دلار فروش سازمانی حضوری و PoC را توجیه می‌کنند.',
        en: 'Distribution cost must match price point: sub-$1k ACV requires self-serve PLG; $10k–$50k mid-market fits hybrid inside sales; and $100k+ enterprise deals justify dedicated AEs, field sales, and custom PoCs.',
      },
      steps: [
        {
          title: { fa: 'منطق اقتصاد واحد در توزیع', en: 'Channel economics constraint' },
          detail: {
            fa: 'نمی‌توانید فروشندهٔ تمام‌وقت برای فروش اشتراک ماهانه ۲۰ دلاری استخدام کنید چون دورهٔ بازگشت CAC چندساله و غیرممکن می‌شود.',
            en: 'You cannot pay full-time AEs to sell a $20/month tool without blowing up CAC payback.',
          },
        },
        {
          title: { fa: 'منطقهٔ مرگ میانی (Dead Zone)', en: 'Avoiding the ACV dead zone' },
          detail: {
            fa: 'قیمت‌های حدود ۲ تا ۵ هزار دلار اغلب برای خودخدمت بیش‌ازحد گران و برای تیم فروش اختصاصی بیش‌ازحد ارزانند—یا قیمت را بالا ببرید یا خرید را تماماً خودخدمت کنید.',
            en: 'The $2k–$5k band is often too pricey for credit-card self-serve yet too small for human sales—either move upmarket or automate onboarding.',
          },
        },
        {
          title: { fa: 'ترکیب PLG با فروش (PLS)', en: 'Product-Led Sales (PLS)' },
          detail: {
            fa: 'شرکت‌های مدرن با نسخهٔ رایگان تیم‌ها را جذب می‌کنند و وقتی مصرف یک سازمان بالا رفت، تیم فروش برای قرارداد جامع وارد می‌شود.',
            en: 'Modern leaders land teams via self-serve PLG and trigger enterprise sales only when multi-team usage signals readiness.',
          },
        },
      ],
      vocab: ['Go-to-Market (GTM)', 'Annual Contract Value (ACV)', 'Product-Led Growth (PLG)'],
      visual: 'unit-economics-ltv-cac',
    },
    {
      id: 'biz-strat-15',
      difficulty: 'senior',
      question: {
        fa: 'تفاوت «بسته‌بندی» (Bundling) و «جداسازی» (Unbundling) در استراتژی رقابتی چیست و هرکدام چه زمانی برنده می‌شوند؟',
        en: 'When does Bundling win versus Unbundling in competitive strategy?',
      },
      tags: ['Bundling & Unbundling', 'Strategy'],
      quickAnswer: {
        fa: 'طبق گفتهٔ معروف جیم بارکسدیل، «فقط دو راه پول‌درآوردن در کسب‌وکار وجود دارد: بسته‌بندی و جداسازی». جداسازی وقتی برنده است که یک ابزار تخصصی تجربهٔ ۱۰ برابر بهتری از مجموعهٔ شلوغ قدیمی بدهد؛ بسته‌بندی وقتی برنده می‌شود که شرکت بزرگ با قیمت کمتر و یکپارچگی، ابزارهای پراکنده را ببلعد.',
        en: 'Unbundling wins when focused startups build a 10x better experience for one neglected slice of a bloated suite; bundling wins when platforms reduce buyer fatigue, integration friction, and total cost under one roof.',
      },
      steps: [
        {
          title: { fa: 'چرا جداسازی آغاز می‌شود؟', en: 'Why unbundling starts' },
          detail: {
            fa: 'پلتفرم‌های جامع (مثل Craigslist یا مجموعهٔ آفیس) برخی کاربردها را سرسری نگه می‌دارند؛ استارتاپ‌ها همان یک بخش را با عمق و UX عالی جدا می‌کنند (مثل Airbnb).',
            en: 'Broad incumbents under-serve specific verticals, letting focused startups peel off high-value niches with bespoke UX.',
          },
        },
        {
          title: { fa: 'چرا بسته‌بندی برمی‌گردد؟', en: 'Why re-bundling returns' },
          detail: {
            fa: 'خستگی اشتراک (Subscription Fatigue)، چندفاکتوره‌شدن و نبود یکپارچگی داده باعث می‌شود خریداران دوباره به یک سوئیت یکپارچه با قیمت کمتر رو بیاورند.',
            en: 'Subscription fatigue, fragmented data, and procurement overhead push buyers back toward consolidated suites.',
          },
        },
        {
          title: { fa: 'تشخیص فاز فعلی بازار', en: 'Timing the cycle' },
          detail: {
            fa: 'بنیان‌گذار باید بسنجد در بخش خود آیا خریداران از «کیفیت پایین ابزار جامع» شاکی‌اند (فرصت Unbundle) یا از «تعداد زیاد اشتراک‌ها» (فرصت Bundle).',
            en: 'Read buyer pain: frustration with mediocre all-in-ones invites unbundling; frustration with tool sprawl invites bundling.',
          },
        },
      ],
      vocab: ['Bundling & Unbundling', 'Subscription Fatigue', 'Competitive Moat'],
    },
  ],
};
