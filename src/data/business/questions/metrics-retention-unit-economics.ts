/**
 * Business Real Questions Track 3: Metrics, Retention & Unit Economics (15 Qs: 5/5/5)
 * Consumed by: src/data/business/questions/index.ts → /domains/business/questions/metrics-retention-unit-economics
 */

import type { InterviewField } from '../../schema';

export const metricsRetentionUnitEconomicsField: InterviewField = {
  slug: 'metrics-retention-unit-economics',
  title: {
    fa: 'معیارها، ماندگاری و اقتصاد واحد',
    en: 'Metrics, Retention & Unit Economics',
  },
  description: {
    fa: '۱۵ پرسش دقیق دربارهٔ LTV:CAC، دورهٔ بازگشت سرمایه، تحلیل کوهورت، NRR، قانون ۴۰، Burn Multiple و تله‌های تحلیلی.',
    en: '15 rigorous questions on LTV:CAC, CAC payback, cohort retention curves, NRR, Rule of 40, Burn Multiple, and SaaS metric traps.',
  },
  icon: 'bar-chart-3',
  accent: 'emerald',
  questions: [
    /* ── Junior (5) ── */
    {
      id: 'biz-met-01',
      difficulty: 'junior',
      question: {
        fa: 'چگونه نسبت LTV به CAC را درست محاسبه کنیم و رایج‌ترین اشتباه در محاسبهٔ LTV چیست؟',
        en: 'How do you calculate LTV:CAC properly, and what is the most common mistake in LTV math?',
      },
      tags: ['Unit Economics', 'Lifetime Value (LTV)', 'Customer Acquisition Cost (CAC)'],
      quickAnswer: {
        fa: 'رایج‌ترین اشتباه محاسبهٔ LTV روی درآمد خام است! فرمول درست باید در حاشیهٔ سود ناخالص ضرب شود: LTV = (ARPU × حاشیهٔ سود ناخالص) ÷ نرخ ریزش ماهانه. برای کسب‌وکار سالم SaaS نسبت LTV:CAC معمولاً حداقل ۳ به ۱ است.',
        en: 'The #1 mistake is calculating LTV on raw revenue instead of gross profit. Correct formula: LTV = (ARPU × Gross Margin) / Monthly Churn. Healthy SaaS benchmarks generally target an LTV:CAC of 3:1 or better.',
      },
      steps: [
        {
          title: { fa: 'لحاظ‌کردن حاشیهٔ سود ناخالص', en: 'Always multiply by Gross Margin' },
          detail: {
            fa: 'اگر حاشیهٔ سود شما ۵۰٪ است ولی روی درآمد کل حساب کنید، LTV را دو برابر واقعیت نشان داده‌اید.',
            en: 'Ignoring COGS inflates LTV dramatically—especially in marketplaces or AI apps with heavy compute costs.',
          },
        },
        {
          title: { fa: 'محاسبهٔ CAC تمام‌شده (Fully Loaded)', en: 'Use fully loaded CAC' },
          detail: {
            fa: 'در CAC فقط بودجهٔ تبلیغات را نیاورید؛ حقوق تیم فروش و بازاریابی، ابزارها و کمیسیون‌ها هم باید تقسیم بر مشتریان جدید شود.',
            en: 'Include sales/marketing payroll, tools, agency fees, and commissions—not just ad spend.',
          },
        },
        {
          title: { fa: 'بررسی نسبت و سرعت بازگشت', en: 'Check both ratio and payback' },
          detail: {
            fa: 'نسبت بالای ۳:۱ خوب است به شرط آنکه دورهٔ بازگشت CAC هم منطقی باشد؛ نسبت بیش‌ازحد بالا (مثلاً ۱۰:۱) گاهی نشانهٔ کم‌سرمایه‌گذاری در رشد است.',
            en: 'Aim for ≥3:1 with healthy payback; an extreme 10:1 ratio can actually signal under-investing in growth.',
          },
        },
      ],
      vocab: ['Unit Economics', 'Lifetime Value (LTV)', 'Customer Acquisition Cost (CAC)', 'Gross Margin (SaaS)'],
      visual: 'unit-economics-ltv-cac',
    },
    {
      id: 'biz-met-02',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت MRR و ARR چیست و کدام درآمدها نباید وارد MRR شوند؟',
        en: 'What is the difference between MRR and ARR, and what revenue should be excluded from MRR?',
      },
      tags: ['Monthly Recurring Revenue (MRR)', 'Annual Recurring Revenue (ARR)'],
      quickAnswer: {
        fa: 'MRR درآمد تکرارشوندهٔ ماهانهٔ عادی‌سازی‌شده است و ARR معادل ۱۲ برابر MRR است. درآمدهای یک‌باره مانند هزینهٔ راه‌اندازی، مشاورهٔ پروژه‌ای یا آموزشِ غیرتکرارشونده هرگز نباید وارد MRR شوند چون پیش‌بینی‌پذیری درآمد را مخدوش می‌کنند.',
        en: 'MRR is normalized monthly recurring subscription revenue, and ARR is simply MRR × 12. Exclude one-time setup fees, consulting projects, and hardware sales so recurring predictability stays honest.',
      },
      steps: [
        {
          title: { fa: 'عادی‌سازی قراردادهای سالانه', en: 'Normalize annual contracts' },
          detail: {
            fa: 'یک قرارداد ۱۲٬۰۰۰ دلاری سالانه در ماه امضا به اندازهٔ ۱٬۰۰۰ دلار به MRR اضافه می‌شود، نه ۱۲٬۰۰۰ دلار.',
            en: 'A $12,000 annual plan adds $1,000 to MRR—not a $12,000 spike in the signing month.',
          },
        },
        {
          title: { fa: 'جداسازی درآمدهای یک‌باره', en: 'Keep services separate' },
          detail: {
            fa: 'خدمات استقرار و مشاوره را در ردیف جداگانه ثبت کنید چون حاشیهٔ سود و ضریب ارزش‌گذاری آن‌ها بسیار کمتر از نرم‌افزار است.',
            en: 'Track professional services separately since they carry lower gross margins and do not recur automatically.',
          },
        },
        {
          title: { fa: 'تفکیک چهار مؤلفهٔ MRR', en: 'Track the 4 MRR movements' },
          detail: {
            fa: 'هر ماه تغییر خالص را به MRR جدید + ارتقا (Expansion) − کاهش (Contraction) − ریزش (Churn) بشکنید.',
            en: 'Decompose monthly net movement into New + Expansion − Contraction − Churned MRR.',
          },
        },
      ],
      vocab: ['Monthly Recurring Revenue (MRR)', 'Annual Recurring Revenue (ARR)', 'ARPU / ARPA'],
    },
    {
      id: 'biz-met-03',
      difficulty: 'junior',
      question: {
        fa: 'چرا یک نرخ ریزش ماهانهٔ ظاهراً کوچک مثل ۵٪ برای کسب‌وکار اشتراکی فاجعه‌بار است؟',
        en: 'Why is a seemingly small 5% monthly churn rate devastating for a subscription business?',
      },
      tags: ['Churn Rate', 'Retention Curve'],
      quickAnswer: {
        fa: 'ریزش ۵٪ ماهانه به‌صورت مرکب عمل می‌کند: یعنی ظرف یک سال حدود ۴۶٪ از کل مشتریان شما از دست می‌روند (1 − 0.95^12 ≈ 46%) و تیم فروش باید هر سال نزدیک به نصف کل شرکت را فقط برای ثابت‌ماندن دوباره بفروشد!',
        en: '5% monthly churn compounds to losing ~46% of your customer base every single year (1 − 0.95¹² ≈ 46%). Your growth engine ends up running on a treadmill just to stay flat.',
      },
      steps: [
        {
          title: { fa: 'اثر مرکب ریزش', en: 'Compounding attrition' },
          detail: {
            fa: 'در نرخ ریزش ۵٪ ماهانه، میانگین عمر مشتری فقط ۲۰ ماه است (1 ÷ 0.05) که سقف رشد شرکت را خیلی زود قفل می‌کند.',
            en: 'At 5% monthly churn, average customer lifespan is just 20 months, creating an early growth ceiling.',
          },
        },
        {
          title: { fa: 'تفکیک ریزش ارادی و ناخواسته', en: 'Voluntary vs involuntary churn' },
          detail: {
            fa: 'گاهی ۲۰ تا ۳۰٪ ریزش ناشی از انقضای کارت بانکی و خطای پرداخت است که با یادآور خودکار به‌راحتی کاهش می‌یابد.',
            en: 'Often 20–30% of churn comes from expired cards or failed billing, fixable with smart dunning retries.',
          },
        },
        {
          title: { fa: 'اولویت تثبیت پیش از مقیاس‌دهی', en: 'Fix the leak before scaling ads' },
          detail: {
            fa: 'پیش از افزایش بودجهٔ جذب، باید علت ترک مشتریان در ۳۰ تا ۶۰ روز اول (آنبوردینگ) را ریشه‌یابی و حل کنید.',
            en: 'Diagnose 30–60 day onboarding drop-offs before scaling acquisition spend.',
          },
        },
      ],
      vocab: ['Churn Rate', 'Retention Curve', 'Activation Rate'],
      visual: 'retention-cohort-curve',
    },
    {
      id: 'biz-met-04',
      difficulty: 'junior',
      question: {
        fa: 'تحلیل کوهورت (Cohort Analysis) چه چیزی را نشان می‌دهد که میانگین کلی پنهان می‌کند؟',
        en: 'What does Cohort Analysis reveal that overall averages hide?',
      },
      tags: ['Cohort Analysis', 'Retention Curve'],
      quickAnswer: {
        fa: 'اگر هر ماه تعداد زیادی کاربر جدید جذب کنید، میانگین کلِ ماندگاری ممکن است خوب به نظر برسد در حالی که کاربران قدیمی‌تر یکی‌یکی در حال ترک محصول هستند. کوهورت کاربران را بر اساس ماه ثبت‌نام جدا می‌کند تا روند واقعی ماندگاری و اثر تغییرات محصول روشن شود.',
        en: 'Rapid top-of-funnel growth masks rotting retention in blended averages. Cohort analysis groups users by signup date so you can see whether each batch stabilizes and whether recent product changes actually helped.',
      },
      steps: [
        {
          title: { fa: 'گروه‌بندی بر اساس زمان شروع', en: 'Group by acquisition period' },
          detail: {
            fa: 'کاربران فروردین، اردیبهشت و خرداد هرکدام در یک ردیف جدا قرار می‌گیرند و درصد بازگشتشان در ماه‌های ۱، ۲، ۳ ردیابی می‌شود.',
            en: 'Track January, February, and March signups on separate rows across months 1, 2, 3, and beyond.',
          },
        },
        {
          title: { fa: 'جست‌وجوی خط مسطح (Flattening)', en: 'Look for a flattening asymptote' },
          detail: {
            fa: 'اگر منحنی کوهورت پس از چند ماه روی مثلاً ۳۵٪ صاف شود، هستهٔ وفادار دارید؛ اگر همچنان تا صفر پایین برود، PMF ندارید.',
            en: 'A curve that flattens at 35% proves a loyal core; one sliding smoothly to 0% proves lack of PMF.',
          },
        },
        {
          title: { fa: 'سنجش اثر انتشارهای محصول', en: 'Verify product improvements' },
          detail: {
            fa: 'مقایسهٔ عمودی ردیف‌های جدیدتر با قدیمی‌تر نشان می‌دهد آیا آنبوردینگ جدید واقعاً ماندگاری ماه اول را بالا برده است یا نه.',
            en: 'Reading down a column shows whether newer cohorts retain better after an onboarding redesign.',
          },
        },
      ],
      vocab: ['Cohort Analysis', 'Retention Curve', 'Product-Market Fit (PMF)'],
      visual: 'retention-cohort-curve',
    },
    {
      id: 'biz-met-05',
      difficulty: 'junior',
      question: {
        fa: 'شاخص چسبندگی DAU/MAU چیست و چرا نباید برای هر محصولی دنبال ۵۰٪ بود؟',
        en: 'What is DAU/MAU Stickiness, and why isn’t 50% the right target for every product?',
      },
      tags: ['DAU / MAU Stickiness', 'Retention Curve'],
      quickAnswer: {
        fa: 'DAU/MAU نسبت کاربران فعال روزانه به ماهانه است و نشان می‌دهد کاربر متوسط چند روز در ماه برمی‌گردد (مثلاً ۵۰٪ یعنی حدود ۱۵ روز در ماه). هدف درست به «ریتم طبیعی نیاز» بستگی دارد—برای پیام‌رسان ۵۰٪+ عالی است، اما برای ابزار مالیات یا رزرو سفر، سنجش هفتگی یا سالانه معنا دارد.',
        en: 'DAU/MAU measures what share of monthly users return on an average day (50% ≈ 15 days/month). The right benchmark depends on natural use frequency: daily chat apps want 50%+, while payroll or travel apps should measure monthly or annual retention instead.',
      },
      steps: [
        {
          title: { fa: 'تطبیق معیار با ریتم طبیعی محصول', en: 'Match the cadence to natural frequency' },
          detail: {
            fa: 'اگر کسی فقط ماهی یک بار حقوق پرداخت می‌کند، اجبارش به بازدید روزانه از طریق اعلان‌های مزاحم تجربه را خراب می‌کند.',
            en: 'Forcing daily opens on a monthly workflow with spammy notifications destroys user trust.',
          },
        },
        {
          title: { fa: 'تعریف دقیق «کاربر فعال»', en: 'Define “Active” rigorously' },
          detail: {
            fa: '«بازکردن اپ» فعال‌بودن نیست؛ باید انجام یک اقدام ارزش‌آفرین (ارسال پیام، ثبت سفارش، ایجاد سند) مبنا قرار گیرد.',
            en: 'Count meaningful value actions (creating, transacting, collaborating), never passive app opens.',
          },
        },
        {
          title: { fa: 'استفاده از WAU/MAU برای ابزارهای هفتگی', en: 'Use WAU/MAU for weekly habits' },
          detail: {
            fa: 'در بسیاری از نرم‌افزارهای کاری B2B (مثل ابزار طراحی یا گزارش‌گیری)، نسبت WAU/MAU بسیار گویاتر از DAU/MAU است.',
            en: 'For many B2B workflows, WAU/MAU captures healthy habit formation much more accurately than DAU/MAU.',
          },
        },
      ],
      vocab: ['DAU / MAU Stickiness', 'Activation Rate', 'North Star Metric'],
    },

    /* ── Mid (5) ── */
    {
      id: 'biz-met-06',
      difficulty: 'mid',
      question: {
        fa: 'چرا «دورهٔ بازگشت هزینهٔ جذب» (CAC Payback Period) گاهی از خودِ نسبت LTV:CAC مهم‌تر است؟',
        en: 'Why is CAC Payback Period often more critical for survival than the LTV:CAC ratio?',
      },
      tags: ['CAC Payback Period', 'Unit Economics', 'Runway & Burn Rate'],
      quickAnswer: {
        fa: 'حتی اگر نسبت LTV:CAC عالی باشد (مثلاً ۵:۱)، اگر بازگشت پولِ خرج‌شده برای جذب مشتری ۳۶ ماه طول بکشد، با سرعت‌گرفتن رشد دچار «درهٔ نقدینگی» می‌شوید و پیش از جمع‌شدن LTV پولتان تمام می‌شود. دورهٔ بازگشت زیر ۱۲ ماه رشد را کم‌نیاز به سرمایه می‌کند.',
        en: 'Even with a stellar 5:1 LTV:CAC, a 36-month payback creates a brutal cash trough as you grow—you pay CAC upfront today and wait years to recover it. Sub-12-month payback makes growth far more capital-efficient.',
      },
      steps: [
        {
          title: { fa: 'فرمول دقیق بازگشت CAC', en: 'Exact payback formula' },
          detail: {
            fa: 'CAC Payback (به ماه) = CAC ÷ (ARPU ماهانه × حاشیهٔ سود ناخالص). حتماً حاشیهٔ سود ناخالص در مخرج باشد.',
            en: 'CAC Payback (months) = CAC / (Monthly ARPU × Gross Margin). Never omit gross margin.',
          },
        },
        {
          title: { fa: 'اثر رشد سریع بر نقدینگی', en: 'The SaaS cash trough' },
          detail: {
            fa: 'هر مشتری جدید ابتدا خروج نقد ایجاد می‌کند؛ اگر مشتریان سالانه پیش‌پرداخت کنند، دورهٔ بازگشت نقدی به‌شدت کوتاه‌تر می‌شود.',
            en: 'Fast growth burns cash upfront; encouraging annual upfront billing can make payback cash-positive on day one.',
          },
        },
        {
          title: { fa: 'استاندارد بازار بر اساس بخش', en: 'Benchmarks by segment' },
          detail: {
            fa: 'در SMB هدف ایده‌آل زیر ۶ تا ۱۲ ماه و در Enterprise (به‌شرط ماندگاری بالا) زیر ۱۸ ماه است.',
            en: 'Target <6–12 months in SMB and <18 months in high-retention enterprise segments.',
          },
        },
      ],
      vocab: ['CAC Payback Period', 'Unit Economics', 'Runway & Burn Rate'],
      visual: 'unit-economics-ltv-cac',
    },
    {
      id: 'biz-met-07',
      difficulty: 'mid',
      question: {
        fa: 'تفاوت GRR (ماندگاری ناخالص درآمد) با NRR (ماندگاری خالص درآمد) چیست و چرا هر دو باید کنار هم دیده شوند؟',
        en: 'What is the difference between GRR and NRR, and why must you track both together?',
      },
      tags: ['Net Revenue Retention (NRR)', 'Churn Rate'],
      quickAnswer: {
        fa: 'GRR فقط ریزش و کاهش اشتراک مشتریان موجود را می‌سنجد و سقفش ۱۰۰٪ است؛ NRR درآمد توسعه و ارتقا (Expansion) را هم اضافه می‌کند و می‌تواند از ۱۲۰٪ فراتر برود. دیدن NRR بدون GRR خطرناک است چون ارتقای چند مشتری بزرگ می‌تواند ریزش شدید سایر مشتریان را پنهان کند.',
        en: 'GRR measures only retained base revenue (capped at 100%), while NRR includes upsells and seat expansion (often 110–130%+). Viewing NRR alone is risky because mega-account expansion can disguise severe underlying churn.',
      },
      steps: [
        {
          title: { fa: 'GRR نشانهٔ سلامت هستهٔ محصول', en: 'GRR measures core durability' },
          detail: {
            fa: 'GRR بالای ۹۰٪ در B2B نشان می‌دهد مشتریان به‌ندرت محصول را ترک می‌کنند یا پلن خود را پایین می‌آورند.',
            en: 'GRR above 90% in B2B proves customers almost never leave or downgrade.',
          },
        },
        {
          title: { fa: 'NRR نشانهٔ موتور توسعه (Expansion)', en: 'NRR measures compounding expansion' },
          detail: {
            fa: 'NRR بالای ۱۲۰٪ یعنی همان مشتریان پارسال امسال ۲۰٪ پول بیشتری می‌دهند، پس شرکت حتی بدون جذب مشتری جدید هم رشد می‌کند.',
            en: '120% NRR means last year’s cohort pays 20% more this year—fueling effortless compounding.',
          },
        },
        {
          title: { fa: 'تشخیص ترکیب خطرناک', en: 'Spot the hidden red flag' },
          detail: {
            fa: 'NRR صدوده‌درصدی با GRR هفتاددرصدی یعنی ۴۰٪ ارتقا دارد روی ۳۰٪ ریزش سرپوش می‌گذارد—وقتی ارتقا کند شود رشد سقوط می‌کند.',
            en: '110% NRR paired with 70% GRR means fragile upsells are papering over a 30% annual leak.',
          },
        },
      ],
      vocab: ['Net Revenue Retention (NRR)', 'Churn Rate', 'Land and Expand'],
      visual: 'retention-cohort-curve',
    },
    {
      id: 'biz-met-08',
      difficulty: 'mid',
      question: {
        fa: 'چگونه «نرخ فعال‌سازی» (Activation Rate) و «زمان رسیدن به ارزش» (TTV) را بهبود می‌دهید؟',
        en: 'How do you improve Activation Rate and shorten Time to Value (TTV)?',
      },
      tags: ['Activation Rate', 'Time to Value (TTV)'],
      quickAnswer: {
        fa: 'ابتدا با داده کشف کنید کدام اقدام اولیهٔ کاربر بیشترین همبستگی را با ماندگاری ماه سوم دارد (لحظهٔ Aha!)، سپس همهٔ فرم‌های اضافی و موانع میان ثبت‌نام تا آن لحظه را حذف کنید و با قالب آماده یا دادهٔ نمونه کاربر را فوراً به نتیجه برسانید.',
        en: 'First identify the early action most strongly correlated with long-term retention (the Aha Moment), then strip unnecessary setup friction and use templates or sample data to get users there in minutes.',
      },
      steps: [
        {
          title: { fa: 'یافتن نقطهٔ عطف فعال‌سازی', en: 'Identify the true activation milestone' },
          detail: {
            fa: 'کاربران ماندگار را با کاربران ریزشی مقایسه کنید تا بفهمید چه اقدامی در ۷ روز اول سرنوشت‌ساز بوده است.',
            en: 'Compare retained vs churned cohorts to find the concrete first-week milestone that predicts retention.',
          },
        },
        {
          title: { fa: 'حذف تنگناهای ثبت‌نام', en: 'Defer non-essential friction' },
          detail: {
            fa: 'پروفایل‌سازی طولانی، تأییدهای متعدد یا صفحهٔ خالی (Empty State) را به بعد از تجربهٔ ارزش موکول کنید.',
            en: 'Replace blank states with pre-populated templates and defer non-critical settings until after value is felt.',
          },
        },
        {
          title: { fa: 'اندازه‌گیری میانهٔ TTV', en: 'Track median TTV by cohort' },
          detail: {
            fa: 'زمان میانه از ثبت‌نام تا رسیدن به لحظهٔ Aha را ردیابی کنید؛ کاهش TTV تقریباً همیشه ماندگاری کل منحنی را بالا می‌برد.',
            en: 'Measure median minutes or days from signup to activation; compressing TTV lifts the entire retention curve.',
          },
        },
      ],
      vocab: ['Activation Rate', 'Time to Value (TTV)', 'Retention Curve'],
    },
    {
      id: 'biz-met-09',
      difficulty: 'mid',
      question: {
        fa: '«قانون ۴۰» (Rule of 40) در ارزیابی شرکت‌های SaaS چیست و چه زمانی به کار می‌رود؟',
        en: 'What is the Rule of 40 in SaaS, and when should you apply it?',
      },
      tags: ['Rule of 40', 'Burn Multiple'],
      quickAnswer: {
        fa: 'قانون ۴۰ می‌گوید مجموع «نرخ رشد سالانهٔ درآمد» به‌علاوهٔ «حاشیهٔ سود یا جریان نقد آزاد» در یک شرکت SaaS بالغ باید دست‌کم ۴۰٪ باشد (مثلاً ۶۰٪ رشد و ۲۰٪- حاشیه، یا ۱۵٪ رشد و ۲۵٪ سود). این قاعده برای شرکت‌های در مقیاس (معمولاً بالای ۱۰ تا ۲۰ میلیون دلار ARR) معتبر است نه استارتاپ‌های بذری.',
        en: 'The Rule of 40 states that Annual Revenue Growth % + Free Cash Flow (or EBITDA) Margin % should equal at least 40% (e.g., 50% growth and −10% margin, or 20% growth and 20% margin). It applies at scale, not pre-PMF.',
      },
      steps: [
        {
          title: { fa: 'توازن رشد و سودآوری', en: 'Trading growth against margin' },
          detail: {
            fa: 'بازار سرمایه اجازه می‌دهد در رشد سریع زیان کنترل‌شده بدهید، اما اگر رشد کند شد باید فوراً سودآور شوید.',
            en: 'Investors tolerate burn when growth is rapid, but demand profit margins as growth naturally moderates.',
          },
        },
        {
          title: { fa: 'چرا در استارتاپ خیلی کوچک بی‌معناست؟', en: 'Why it misleads at Seed stage' },
          detail: {
            fa: 'در ARR زیر ۲ میلیون دلار، درصد رشد خیلی بزرگ و پایهٔ هزینهٔ مهندسی ثابت است؛ آنجا Burn Multiple شاخص بسیار بهتری است.',
            en: 'At early ARR, percentages swing wildly; early-stage founders should track Burn Multiple and PMF instead.',
          },
        },
        {
          title: { fa: 'تأثیر مستقیم روی ضریب ارزش‌گذاری', en: 'Direct valuation impact' },
          detail: {
            fa: 'شرکت‌های بالای خط ۴۰ معمولاً ضریب درآمد (EV/ARR) بسیار بالاتری نسبت به رقبای زیر ۴۰ می‌گیرند.',
            en: 'Public and late-stage SaaS firms above 40% consistently command premium EV/ARR valuation multiples.',
          },
        },
      ],
      vocab: ['Rule of 40', 'Burn Multiple', 'Annual Recurring Revenue (ARR)'],
    },
    {
      id: 'biz-met-10',
      difficulty: 'mid',
      question: {
        fa: '«عدد جادویی SaaS» (Magic Number) چگونه کارایی تیم فروش و بازاریابی را می‌سنجد؟',
        en: 'How does the SaaS Magic Number evaluate sales and marketing efficiency?',
      },
      tags: ['Magic Number (SaaS)', 'Customer Acquisition Cost (CAC)'],
      quickAnswer: {
        fa: 'عدد جادویی نشان می‌دهد به‌ازای هر ۱ دلار هزینهٔ فروش و بازاریابی در فصل قبل، چقدر ARR جدید در فصل جاری ایجاد شده است: (تغییر درآمد فصلی × ۴) ÷ هزینهٔ S&M فصل قبل. عدد بالای ۰٫۷۵ نشانهٔ آمادگی برای افزایش بودجه و زیر ۰٫۵ نشانهٔ نیاز به توقف و بازنگری است.',
        en: 'The Magic Number measures how much new annualized revenue each $1 of prior-quarter Sales & Marketing spend generates: (Net New Quarterly Revenue × 4) / Prior Quarter S&M Spend. Above 0.75 signals readiness to scale; below 0.5 signals pause and fix.',
      },
      steps: [
        {
          title: { fa: 'چرا هزینهٔ فصل قبل در مخرج است؟', en: 'Lagging S&M by one quarter' },
          detail: {
            fa: 'در فروش B2B تبلیغ و تماس این فصل معمولاً در فصل بعدی به قرارداد تبدیل می‌شود، پس این تأخیر یک‌فصلی دقیق‌تر است.',
            en: 'B2B pipeline built in Q1 typically closes in Q2, so lagging spend by one quarter avoids timing distortion.',
          },
        },
        {
          title: { fa: 'تفسیر بازه‌ها', en: 'Interpreting the thresholds' },
          detail: {
            fa: 'زیر ۰٫۵: مشکل مدل یا قیف؛ بین ۰٫۵ تا ۰٫۷۵: قابل‌بهبود؛ بالای ۰٫۷۵ تا ۱: ماشین فروش کارآمد؛ بالای ۱: شاید بیش‌ازحد محافظه‌کارید.',
            en: '<0.5 fix GTM; 0.5–0.75 optimize; 0.75–1.0 efficient scaling; >1.0 you may be under-investing in sales.',
          },
        },
        {
          title: { fa: 'تعدیل با حاشیهٔ سود ناخالص', en: 'Adjust for gross margin' },
          detail: {
            fa: 'اگر حاشیهٔ سود ناخالص کمتر از ۷۵٪ است، صورت کسر را در حاشیهٔ سود ضرب کنید تا بازگشت واقعی نقد مشخص شود.',
            en: 'For lower-margin businesses, multiply net new ARR by gross margin so the payback signal remains accurate.',
          },
        },
      ],
      vocab: ['Magic Number (SaaS)', 'Customer Acquisition Cost (CAC)', 'Gross Margin (SaaS)'],
    },

    /* ── Senior (5) ── */
    {
      id: 'biz-met-11',
      difficulty: 'senior',
      question: {
        fa: 'ضریب سوزاندن سرمایه (Burn Multiple) چیست و چرا سرمایه‌گذاران آن را به عدد جادویی ترجیح می‌دهند؟',
        en: 'What is the Burn Multiple, and why do investors often prefer it over the Magic Number?',
      },
      tags: ['Burn Multiple', 'Runway & Burn Rate'],
      quickAnswer: {
        fa: 'Burn Multiple = خالص پول سوزانده‌شده (Net Burn) ÷ خالص ARR جدید اضافه‌شده. برخلاف عدد جادویی که فقط هزینهٔ فروش و بازاریابی را می‌بیند، ضریب سوزاندن کل شرکت (از جمله تیم مهندسی، زیرساخت، اداری و ریزش) را در نظر می‌گیرد و هیچ هزینه‌ای را پنهان نمی‌کند.',
        en: 'Burn Multiple = Net Burn / Net New ARR. Unlike the Magic Number, which only looks at Sales & Marketing, Burn Multiple captures the entire company’s burn—including R&D, G&A, gross margin, and churn—making it impossible to game.',
      },
      steps: [
        {
          title: { fa: 'مقیاس ارزیابی استاندارد', en: 'Benchmark tiers' },
          detail: {
            fa: 'زیر ۱x شگفت‌انگیز، ۱ تا ۱٫۵x عالی، ۱٫۵ تا ۲x خوب، ۲ تا ۳x نگران‌کننده و بالای ۳x (در مرحلهٔ رشد) خطرناک است.',
            en: '<1x is amazing, 1–1.5x great, 1.5–2x good, 2–3x suspect, and >3x signals severe inefficiency.',
          },
        },
        {
          title: { fa: 'چرا قابل‌دستکاری نیست؟', en: 'Why it cannot be gamed' },
          detail: {
            fa: 'برخی شرکت‌ها حقوق مهندسان فروش را از S&M به R&D منتقل می‌کنند تا CAC زیبا شود؛ اما Burn Multiple کل خروج نقد را می‌بیند.',
            en: 'Reclassifying sales engineers into R&D flatters CAC and Magic Number, but leaves Net Burn completely exposed.',
          },
        },
        {
          title: { fa: 'روند بهبود در طول مراحل', en: 'Expected trajectory by stage' },
          detail: {
            fa: 'در مرحلهٔ بذری ممکن است بالای ۲x باشد، اما با رسیدن به Series B باید پیوسته به زیر ۱٫۵x و سپس زیر ۱x نزدیک شود.',
            en: 'A higher multiple is normal at Seed during R&D build-out, but it must compress steadily toward <1x by Series B/C.',
          },
        },
      ],
      vocab: ['Burn Multiple', 'Runway & Burn Rate', 'Magic Number (SaaS)'],
    },
    {
      id: 'biz-met-12',
      difficulty: 'senior',
      question: {
        fa: 'چگونه «پدیدهٔ سیمپسون» (Simpson’s Paradox) می‌تواند تحلیل نرخ تبدیل یا ریزش شما را کاملاً گمراه کند؟',
        en: 'How can Simpson’s Paradox mislead a product or growth team reading conversion or churn metrics?',
      },
      tags: ['Cohort Analysis', 'Customer Segmentation', 'Attribution Modeling'],
      quickAnswer: {
        fa: 'وقتی ترکیب ورودی بخش‌های مختلف تغییر می‌کند، ممکن است نرخ تبدیل در هر بخش جداگانه بهتر شده باشد اما میانگین کل بدتر نشان دهد (یا برعکس). مثلاً اگر سهم ترافیک موبایل با تبدیل پایین‌تر دو برابر شود، میانگین کل افت می‌کند حتی اگر هم موبایل و هم دسکتاپ بهتر شده باشند.',
        en: 'When channel or segment mix shifts, an aggregate metric can move in the opposite direction of every individual segment. Doubling lower-converting mobile traffic can pull blended conversion down even while both mobile and desktop improved.',
      },
      steps: [
        {
          title: { fa: 'مقایسهٔ میانگین کل با بخش‌های تفکیک‌شده', en: 'Always slice blended metrics' },
          detail: {
            fa: 'پیش از نتیجه‌گیری دربارهٔ افت یا رشد یک شاخص، آن را بر اساس کانال جذب، دستگاه، جغرافیا و اندازهٔ مشتری بشکنید.',
            en: 'Never diagnose a blended drop before slicing by channel, device, geography, and customer tier.',
          },
        },
        {
          title: { fa: 'تشخیص اثر تغییر ترکیب (Mix Shift)', en: 'Isolate Mix Shift vs Performance Shift' },
          detail: {
            fa: 'بررسی کنید آیا عملکرد درون هر سگمنت تغییر کرده یا صرفاً وزن سگمنت‌ها در کل ترافیک جابه‌جا شده است.',
            en: 'Separate within-segment performance changes from changes in each segment’s traffic share.',
          },
        },
        {
          title: { fa: 'پیشگیری در آزمایش A/B', en: 'Guard A/B experiments' },
          detail: {
            fa: 'در تست‌های A/B هرگز درصد تقسیم ترافیک را در میانهٔ آزمایش تغییر ندهید چون ترکیب کاربران روزهای مختلف را نامتوازن می‌کند.',
            en: 'Never alter traffic split ratios mid-experiment, or day-of-week mix shifts will corrupt the aggregate winner.',
          },
        },
      ],
      vocab: ['Cohort Analysis', 'Customer Segmentation', 'Conversion Funnel'],
    },
    {
      id: 'biz-met-13',
      difficulty: 'senior',
      question: {
        fa: 'چرا حاشیهٔ سود ناخالص شرکت‌های AI SaaS با SaaS کلاسیک فرق دارد و چگونه روی اقتصاد واحد اثر می‌گذارد؟',
        en: 'Why does Gross Margin in AI SaaS differ from classic SaaS, and how does it reshape unit economics?',
      },
      tags: ['Gross Margin (SaaS)', 'Unit Economics', 'Usage-Based Pricing'],
      quickAnswer: {
        fa: 'در SaaS کلاسیک هزینهٔ حاشیه‌ای هر کاربر نزدیک به صفر است و حاشیهٔ سود به ۷۵–۸۵٪ می‌رسد؛ اما در محصولات AI هر پرس‌وجو هزینهٔ استنتاج GPU/توکن دارد و حاشیهٔ سود ممکن است ۵۰–۶۵٪ باشد، که مستقیم LTV را کم، دورهٔ بازگشت CAC را طولانی و قیمت‌گذاری مصرف‌محور را ضروری می‌کند.',
        en: 'Classic SaaS carries near-zero marginal cost (75–85% gross margin), whereas AI apps pay per-query GPU/token inference costs (often 50–65% margin). Lower margins shrink LTV, stretch CAC payback, and push teams toward hybrid or usage-based pricing.',
      },
      steps: [
        {
          title: { fa: 'ریسک کاربران پرمصرف در پلن ثابت', en: 'Power-user margin inversion' },
          detail: {
            fa: 'در قیمت‌گذاری نامحدود ماهانه، فعال‌ترین مشتریان AI می‌توانند هزینهٔ سرور بیشتری از حق اشتراک خود ایجاد کنند.',
            en: 'Under flat “unlimited” plans, your most engaged AI power users can turn unit-margin negative.',
          },
        },
        {
          title: { fa: 'اهرم‌های مهندسی و قیمت‌گذاری', en: 'Technical & pricing levers' },
          detail: {
            fa: 'مسیریابی هوشمند مدل (مدل کوچک برای کارهای ساده)، کش‌کردن پاسخ‌ها و قیمت‌گذاری ترکیبی (پایه + اعتبار مصرفی) حاشیه را حفظ می‌کند.',
            en: 'Model routing, prompt caching, and base-plus-credit hybrid pricing protect gross margin as usage scales.',
          },
        },
        {
          title: { fa: 'شفافیت در گزارش اقتصاد واحد', en: 'Honest COGS accounting' },
          detail: {
            fa: 'هزینهٔ API مدل‌ها و GPU تولیدی باید در COGS ثبت شود، نه اینکه زیر هزینهٔ تحقیق و توسعه (R&D) پنهان گردد.',
            en: 'Book production inference and API fees inside COGS—never hide them inside R&D to flatter gross margin.',
          },
        },
      ],
      vocab: ['Gross Margin (SaaS)', 'Usage-Based Pricing', 'Unit Economics'],
      visual: 'unit-economics-ltv-cac',
    },
    {
      id: 'biz-met-14',
      difficulty: 'senior',
      question: {
        fa: 'چگونه «منحنی ماندگاری خندان» (Smiling Retention Curve) شکل می‌گیرد و چه نشانه‌ای از قدرت کسب‌وکار است؟',
        en: 'How does a “Smiling” Retention Curve happen, and why is it such a powerful signal?',
      },
      tags: ['Retention Curve', 'Net Revenue Retention (NRR)', 'Cohort Analysis'],
      quickAnswer: {
        fa: 'منحنی خندان زمانی رخ می‌دهد که ماندگاری کوهورت پس از افت اولیه، در ماه‌های بعد نه‌تنها صاف می‌شود بلکه دوباره رو به بالا برمی‌گردد! در ماندگاری کاربری یعنی کاربرانِ ترک‌کرده بازگشته‌اند (Resurrection) و در ماندگاری درآمدی یعنی ارتقای مشتریان باقی‌مانده از ریزش بیشتر بوده است (NRR > 100%).',
        en: 'A smiling curve dips initially, flattens, and then bends upward over time. On user cohorts it signals strong resurrection (dormant users returning); on revenue cohorts it signals expansion overpowering churn (NRR > 100%).',
      },
      steps: [
        {
          title: { fa: 'منحنی خندان در درآمد (Revenue Smile)', en: 'Revenue cohort smile' },
          detail: {
            fa: 'با اضافه‌شدن اعضای جدید یک سازمان یا افزایش مصرف API، درآمد یک کوهورت در ماه ۱۸ از ماه ۱ بیشتر می‌شود.',
            en: 'Seat expansion and higher usage make a cohort’s month-18 revenue exceed its month-1 starting revenue.',
          },
        },
        {
          title: { fa: 'منحنی خندان در کاربران (Resurrection)', en: 'User resurrection smile' },
          detail: {
            fa: 'در محصولاتی مثل Airbnb یا Uber، کاربران با بهبود عرضه و شبکه پس از ماه‌ها دوباره به اپ برمی‌گردند.',
            en: 'As network density or product breadth improves, previously lapsed users naturally reactivate.',
          },
        },
        {
          title: { fa: 'بررسی پایداری خنده', en: 'Verify broad-based durability' },
          detail: {
            fa: 'مطمئن شوید صعود منحنی در چند کوهورت متوالی تکرار می‌شود نه صرفاً به‌خاطر یک قرارداد تصادفی یا یک کمپین تخفیف.',
            en: 'Confirm the smile repeats across consecutive cohorts rather than a one-off enterprise upsell.',
          },
        },
      ],
      vocab: ['Retention Curve', 'Net Revenue Retention (NRR)', 'Cohort Analysis'],
      visual: 'retention-cohort-curve',
    },
    {
      id: 'biz-met-15',
      difficulty: 'senior',
      question: {
        fa: 'در کسب‌وکارهای چندمحصولی یا دوکاناله (ارگانیک + پولی)، چرا تکیه بر «CAC ترکیبی» (Blended CAC) می‌تواند تصمیم بودجه‌بندی را خراب کند؟',
        en: 'Why can relying on Blended CAC distort marketing budget decisions when you have both organic and paid channels?',
      },
      tags: ['Customer Acquisition Cost (CAC)', 'Organic vs Paid Acquisition', 'Attribution Modeling'],
      quickAnswer: {
        fa: 'CAC ترکیبی کل هزینهٔ بازاریابی را تقسیم بر کل مشتریان جدید (پولی + ارگانیک) می‌کند. ترافیک ارگانیک رایگان عدد را زیبا نشان می‌دهد و پنهان می‌کند که هر دلارِ اضافه روی تبلیغات پولی (Marginal Paid CAC) شاید کاملاً زیان‌ده شده باشد.',
        en: 'Blended CAC divides total spend by all new customers (paid + organic). Free organic signups subsidize the average and hide when incremental paid ads (Marginal Paid CAC) have turned unprofitable.',
      },
      steps: [
        {
          title: { fa: 'تفکیک CAC پولی و حاشیه‌ای', en: 'Track Paid and Marginal CAC separately' },
          detail: {
            fa: 'بپرسید «۵۰ هزار دلارِ اضافهٔ بعدی روی تبلیغات دقیقاً چند مشتریِ اضافی آورد؟» نه میانگین کل فصل را.',
            en: 'Measure how many incremental customers the next $50k of ad spend actually buys.',
          },
        },
        {
          title: { fa: 'پدیدهٔ بازده نزولی تبلیغات', en: 'Diminishing marginal returns' },
          detail: {
            fa: 'اولین بودجهٔ تبلیغات بهترین مخاطبان را می‌گیرد؛ با دوبرابرشدن بودجه، CAC حاشیه‌ای معمولاً جهش می‌کند.',
            en: 'Early ad dollars harvest high-intent buyers; scaling spend pushes you into colder, pricier auctions.',
          },
        },
        {
          title: { fa: 'استفاده از هر دو شاخص در جای خود', en: 'Use both views intentionally' },
          detail: {
            fa: 'CAC ترکیبی سلامت کل کسب‌وکار را نشان می‌دهد، اما تصمیم افزایش یا قطع بودجهٔ هر کانال باید فقط با CAC حاشیه‌ای همان کانال گرفته شود.',
            en: 'Use Blended CAC for company-wide P&L health, and Marginal Channel CAC for budget allocation.',
          },
        },
      ],
      vocab: ['Customer Acquisition Cost (CAC)', 'Organic vs Paid Acquisition', 'Attribution Modeling'],
    },
  ],
};
