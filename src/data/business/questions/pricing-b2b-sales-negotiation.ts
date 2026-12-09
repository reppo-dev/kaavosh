/**
 * Business Real Questions Track 5: Pricing, B2B Sales & Negotiation (15 Qs: 5/5/5)
 * Consumed by: src/data/business/questions/index.ts → /domains/business/questions/pricing-b2b-sales-negotiation
 */

import type { InterviewField } from '../../schema';

export const pricingB2bSalesNegotiationField: InterviewField = {
  slug: 'pricing-b2b-sales-negotiation',
  title: {
    fa: 'قیمت‌گذاری، فروش B2B و مذاکره',
    en: 'Pricing, B2B Sales & Negotiation',
  },
  description: {
    fa: '۱۵ پرسش عملی دربارهٔ قیمت‌گذاری مبتنی بر ارزش، حاشیه سود و اضافه‌بها، MEDDPICC، فروش سازمانی و مذاکره با BATNA و ZOPA.',
    en: '15 practical questions on value-based pricing, margin vs markup, MEDDPICC qualification, enterprise sales, and BATNA/ZOPA negotiation.',
  },
  icon: 'handshake',
  accent: 'amber',
  questions: [
    /* ── Junior (5) ── */
    {
      id: 'biz-sls-01',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت «حاشیهٔ سود» (Margin) با «اضافه‌بها» (Markup) چیست و چرا اشتباه‌گرفتنشان ضرر سنگین می‌زند؟',
        en: 'What is the difference between Margin and Markup, and why is confusing them so expensive?',
      },
      tags: ['Margin vs Markup', 'Value-Based Pricing'],
      quickAnswer: {
        fa: 'Markup سود تقسیم بر «هزینه» است، اما Margin سود تقسیم بر «قیمت فروش» است. اگر کالای ۱۰۰ دلاری را ۱۵۰ دلار بفروشید، اضافه‌بهای شما ۵۰٪ است اما حاشیهٔ سودتان فقط ۳۳٫۳٪ است—پس دادن یک تخفیف ۴۰٪ روی آن شما را وارد زیان می‌کند!',
        en: 'Markup is profit divided by Cost, whereas Margin is profit divided by Selling Price. Buying for $100 and selling for $150 is a 50% markup but only a 33.3% margin—so granting a 40% discount puts you underwater.',
      },
      steps: [
        {
          title: { fa: 'فرمول دقیق هر دو', en: 'Exact formulas' },
          detail: {
            fa: 'Markup = (قیمت − هزینه) ÷ هزینه؛ Margin = (قیمت − هزینه) ÷ قیمت. حاشیهٔ سود همیشه از اضافه‌بها کوچک‌تر و زیر ۱۰۰٪ است.',
            en: 'Markup = (Price − Cost) / Cost; Margin = (Price − Cost) / Price. Margin is always strictly below 100%.',
          },
        },
        {
          title: { fa: 'تلهٔ تخفیف در تیم فروش', en: 'The discounting trap' },
          detail: {
            fa: 'تخفیف‌ها همیشه روی «قیمت فروش» اعمال می‌شوند و مستقیم از Margin کم می‌کنند؛ با حاشیهٔ سود ۳۰٪، یک تخفیف ۱۰٪ یک‌سوم کل سود شما را می‌بلعد.',
            en: 'A 10% discount on a 30%-margin product wipes out one-third of your gross profit.',
          },
        },
        {
          title: { fa: 'قاعدهٔ زبان واحد', en: 'Standardize on Gross Margin' },
          detail: {
            fa: 'همیشه در جلسات قیمت‌گذاری و پورسانت، همهٔ گزارش‌ها و کف‌های تخفیف را بر پایهٔ Margin بیان کنید.',
            en: 'Run all pricing reviews, discount floors, and commission tables strictly on Gross Margin.',
          },
        },
      ],
      vocab: ['Margin vs Markup', 'Discounting Discipline', 'Cost-Plus Pricing'],
    },
    {
      id: 'biz-sls-02',
      difficulty: 'junior',
      question: {
        fa: 'چرا «قیمت‌گذاری مبتنی بر ارزش» (Value-Based Pricing) معمولاً بسیار سودآورتر از «هزینه به‌علاوهٔ سود» (Cost-Plus) است؟',
        en: 'Why is Value-Based Pricing usually far more profitable than Cost-Plus Pricing?',
      },
      tags: ['Value-Based Pricing', 'Cost-Plus Pricing', 'Willingness to Pay (WTP)'],
      quickAnswer: {
        fa: 'مشتری به هزینهٔ ساخت شما هیچ اهمیتی نمی‌دهد؛ او فقط به ارزشی نگاه می‌کند که محصول برایش خلق می‌کند (صرفه‌جویی زمان، افزایش فروش یا حذف ریسک). قیمت‌گذاری Cost-Plus در نرم‌افزار و خدمات تخصصی پول هنگفتی را روی میز جا می‌گذارد.',
        en: 'Customers do not care what it cost you to build—only what value it creates for them (saved hours, extra revenue, avoided risk). Cost-plus systematically underprices high-value software and expertise.',
      },
      steps: [
        {
          title: { fa: 'محاسبهٔ ارزش اقتصادی برای مشتری', en: 'Quantify customer economic value' },
          detail: {
            fa: 'اگر ابزار شما سالانه ۲۰۰ هزار دلار در هزینهٔ خطا صرفه‌جویی می‌کند، قیمت ۳۰ هزار دلاری معامله‌ای عالی است حتی اگر هزینهٔ سرور شما فقط ۵۰۰ دلار باشد.',
            en: 'If your software saves a client $200k/year, charging $30k is a bargain even if hosting costs $500.',
          },
        },
        {
          title: { fa: 'سنجش تمایل به پرداخت (WTP)', en: 'Research Willingness to Pay (WTP)' },
          detail: {
            fa: 'با مصاحبهٔ ساختاریافته و پرسش‌نامهٔ ون وستندورپ (بیش‌ازحد گران / گران / ارزان / مشکوک‌الارزان) بازهٔ ذهنی خریدار را پیدا کنید.',
            en: 'Use structured WTP interviews and Van Westendorp ranges to map where buyers see fair value.',
          },
        },
        {
          title: { fa: 'هزینه به‌عنوان کف، نه مبنای قیمت', en: 'Cost is your floor, not your anchor' },
          detail: {
            fa: 'هزینه فقط می‌گوید «زیر چه قیمتی نباید بفروشیم»؛ ارزش مشتری تعیین می‌کند «چه قیمتی باید بگذاریم».',
            en: 'Use cost solely to verify you are above floor margin; use customer value to set the price.',
          },
        },
      ],
      vocab: ['Value-Based Pricing', 'Cost-Plus Pricing', 'Willingness to Pay (WTP)'],
    },
    {
      id: 'biz-sls-03',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت MQL و SQL و تقسیم کار بین SDR و AE در تیم فروش B2B چیست؟',
        en: 'What is the difference between MQL and SQL, and how do SDRs and AEs split responsibilities?',
      },
      tags: ['Sales Pipeline', 'Marketing Qualified Lead (MQL)', 'Sales Qualified Lead (SQL)'],
      quickAnswer: {
        fa: 'MQL سرنخی است که با محتوا یا سایت شما تعامل کرده و ویژگی‌های پایهٔ مشتری هدف را دارد؛ وقتی SDR با او گفتگو کرد و درد واقعی، نیاز و صلاحیت خریدش را تأیید کرد، به SQL تبدیل می‌شود و به AE تحویل داده می‌شود تا دمو، مذاکره و بستن قرارداد را هدایت کند.',
        en: 'An MQL shows marketing engagement and basic ICP fit; once an SDR validates real pain, intent, and authority on an initial call, it becomes an SQL and hands off to an AE to run deep discovery, demos, and closing.',
      },
      steps: [
        {
          title: { fa: 'تفکیک تخصصی (تخصص‌گرایی قیف)', en: 'Specialization accelerates pipeline' },
          detail: {
            fa: 'جداکردن جست‌وجو و غربالگری (SDR) از مذاکره و بستن قرارداد (AE) باعث می‌شود فروشندگان گران‌قیمت وقت خود را روی سرنخ‌های سرد هدر ندهند.',
            en: 'Separating prospecting (SDR) from closing (AE) keeps senior closers focused on qualified deals.',
          },
        },
        {
          title: { fa: 'توافق SLA میان بازاریابی و فروش', en: 'Shared Marketing-Sales SLA' },
          detail: {
            fa: 'تعریف دقیق MQL و SQL باید مکتوب باشد تا بازاریابی صرفاً سرنخ‌های کم‌کیفیت (دانلود PDF) را به فروش تحمیل نکند.',
            en: 'Document exact MQL and SQL criteria so marketing optimizes for real pipeline, not raw ebook downloads.',
          },
        },
        {
          title: { fa: 'انتقال تمیز به موفقیت مشتری', en: 'Clean handoff to Customer Success' },
          detail: {
            fa: 'پس از امضا، AE تمام اهداف و قول‌های داده‌شده را به تیم CS منتقل می‌کند تا استقرار بدون اصطکاک آغاز شود.',
            en: 'After signing, AEs pass documented buyer goals to CS so onboarding fulfills every sales promise.',
          },
        },
      ],
      vocab: ['Sales Pipeline', 'Marketing Qualified Lead (MQL)', 'Sales Qualified Lead (SQL)', 'Account Executive (AE)', 'Sales Development Rep (SDR)'],
    },
    {
      id: 'biz-sls-04',
      difficulty: 'junior',
      question: {
        fa: 'BATNA و ZOPA در مذاکره دقیقاً به چه معنا هستند؟',
        en: 'What exactly do BATNA and ZOPA mean in negotiation?',
      },
      tags: ['BATNA', 'ZOPA (Zone of Possible Agreement)', 'Principled Negotiation'],
      quickAnswer: {
        fa: 'BATNA بهترین جایگزین عملی شما در صورت شکست مذاکره است (قدرت واقعی شما برای ترک میز). ZOPA بازهٔ هم‌پوشانی میان حداکثر قیمتی است که خریدار حاضر است بپردازد و حداقل قیمتی که فروشنده حاضر است بپذیرد—توافق معقول فقط داخل ZOPA شکل می‌گیرد.',
        en: 'BATNA is your Best Alternative to a Negotiated Agreement (your true walk-away leverage). ZOPA is the Zone of Possible Agreement—the overlap between the buyer’s maximum and the seller’s minimum price where a deal can happen.',
      },
      steps: [
        {
          title: { fa: 'قدرت BATNA پیش از جلسه', en: 'Power is built before the meeting' },
          detail: {
            fa: 'اگر فقط یک مشتری یا یک پیشنهاد شغلی دارید، BATNA شما ضعیف است؛ ساختن گزینه‌های واقعی دیگر بهترین راه افزایش قدرت مذاکره است.',
            en: 'Having a second viable customer or offer strengthens your BATNA more than any tabletop persuasion tactic.',
          },
        },
        {
          title: { fa: 'تشخیص ZOPA مثبت و منفی', en: 'Positive vs negative ZOPA' },
          detail: {
            fa: 'اگر سقف خریدار ۸۰ هزار و کف فروشنده ۶۵ هزار باشد، ZOPA بازهٔ ۶۵ تا ۸۰ هزار است؛ اگر سقف خریدار کمتر از کف فروشنده باشد، ZOPA منفی است و بدون تغییر ساختار معامله نباید توافق کرد.',
            en: 'If buyer max is $80k and seller min is $65k, ZOPA is $65k–$80k; if buyer max < seller min, walk away or change deal terms.',
          },
        },
        {
          title: { fa: 'گسترش کیک در ZOPA منفی', en: 'Expand the pie with non-price terms' },
          detail: {
            fa: 'افزودن شرط پرداخت سریع، قرارداد چندساله، گارانتی یا محدودهٔ کمتر گاهی ZOPA منفی را به مثبت تبدیل می‌کند.',
            en: 'Introducing faster payment, multi-year duration, or phased scope can turn a negative ZOPA positive.',
          },
        },
      ],
      vocab: ['BATNA', 'ZOPA (Zone of Possible Agreement)', 'Principled Negotiation'],
      visual: 'negotiation-zopa-batna',
    },
    {
      id: 'biz-sls-05',
      difficulty: 'junior',
      question: {
        fa: 'هدف اصلی «جلسهٔ کشف فروش» (Discovery Call) چیست و چرا نشان‌دادن فوری دمو اشتباه است؟',
        en: 'What is the true goal of a Sales Discovery Call, and why is jumping straight into a demo a mistake?',
      },
      tags: ['Discovery Call', 'Sales Pipeline'],
      quickAnswer: {
        fa: 'هدف جلسهٔ کشف، تشخیص دقیق درد کسب‌وکار خریدار، اثر مالی آن درد، فرآیند تصمیم‌گیری و فوریت حل آن است. دموی زودهنگام (Show up and throw up) ده‌ها ویژگی بی‌ربط نشان می‌دهد و هیچ ارتباطی بین محصول شما و اولویت‌های واقعی خریدار برقرار نمی‌کند.',
        en: 'Discovery diagnoses the buyer’s business pain, financial stakes, urgency, and buying process. Running a premature feature-dump demo bores prospects and fails to tie your product to their urgent priorities.',
      },
      steps: [
        {
          title: { fa: 'قانون ۷۰/۳۰ گوش‌دادن', en: 'Listen 70%, talk 30%' },
          detail: {
            fa: 'با پرسش‌های باز بپرسید وضعیت فعلی چگونه کار می‌کند، کجا شکست می‌خورد و اگر تا ۶ ماه دیگر حل نشود چه هزینه‌ای دارد.',
            en: 'Ask open questions about current workflow, breakdown points, and the concrete cost of doing nothing.',
          },
        },
        {
          title: { fa: 'صلاحیت‌سنجی دوطرفه (Disqualify Fast)', en: 'Disqualify poor fits quickly' },
          detail: {
            fa: 'جلسهٔ کشف به همان اندازه برای فهمیدن اینکه «نباید زمانمان را روی این معامله بگذاریم» مهم است.',
            en: 'Good discovery disqualifies mismatched prospects early so your pipeline stays clean and honest.',
          },
        },
        {
          title: { fa: 'شخصی‌سازی دمو بر اساس کشف', en: 'Tailor the demo to discovered pain' },
          detail: {
            fa: 'در دمو فقط همان ۲ یا ۳ جریان کاری را نشان دهید که دقیقاً درد بیان‌شدهٔ خریدار را حل می‌کنند.',
            en: 'In the follow-up demo, show only the 2–3 workflows directly tied to pains the buyer just articulated.',
          },
        },
      ],
      vocab: ['Discovery Call', 'Lead Qualification (MEDDPICC)', 'Account Executive (AE)'],
    },

    /* ── Mid (5) ── */
    {
      id: 'biz-sls-06',
      difficulty: 'mid',
      question: {
        fa: 'چارچوب MEDDPICC در فروش سازمانی چیست و چرا تفاوت بین «موافق معمولی» (Coach) و «حامی داخلی» (Champion) حیاتی است؟',
        en: 'What is MEDDPICC in enterprise sales, and why is distinguishing a Coach from a true Champion vital?',
      },
      tags: ['Lead Qualification (MEDDPICC)', 'Champion & Economic Buyer'],
      quickAnswer: {
        fa: 'MEDDPICC چک‌لیست ارزیابی معاملات پیچیده است (معیارها، خریدار اقتصادی، معیار تصمیم، فرآیند تصمیم، فرآیند کاغذبازی، درد مشخص، حامی داخلی، رقابت). یک «موافق» فقط محصول را دوست دارد، اما «حامی واقعی» (Champion) هم قدرت نفوذ دارد، هم نفع شخصی/حرفه‌ای از موفقیت پروژه دارد و هم وقتی شما در اتاق نیستید از معامله دفاع می‌کند.',
        en: 'MEDDPICC audits complex enterprise deals across Metrics, Economic Buyer, Decision Criteria/Process, Paper Process, Identified Pain, Champion, and Competition. A friendly Coach likes you, whereas a real Champion has internal power, vested interest, and actively sells for you behind closed doors.',
      },
      steps: [
        {
          title: { fa: 'آزمون واقعی Champion', en: 'Test your Champion early' },
          detail: {
            fa: 'از او بخواهید شما را به خریدار اقتصادی (مثلاً CFO یا VP) معرفی کند یا سند توجیه اقتصادی را با هم بسازید—حامی واقعی اقدام می‌کند.',
            en: 'Ask them to co-author the business case or arrange an intro to the Economic Buyer—a true champion delivers.',
          },
        },
        {
          title: { fa: 'نادیده‌نگرفتن فرآیند کاغذبازی (Paper Process)', en: 'Map the Paper Process early' },
          detail: {
            fa: 'بسیاری از معاملات پایان‌فصل در بخش امنیت اطلاعات، حقوقی (MSA) و تدارکات قفل می‌شوند اگر از هفتهٔ اول زمان‌بندی نشوند.',
            en: 'Countless quarter-end deals slip in security review, legal redlines, and procurement if not mapped early.',
          },
        },
        {
          title: { fa: 'دسترسی به خریدار اقتصادی', en: 'Reach the Economic Buyer' },
          detail: {
            fa: 'تا وقتی با فردی که اختیار امضا و جابه‌جایی بودجه را دارد مستقیم صحبت نکرده‌اید، معامله در مرحلهٔ پیش‌بینی قطعی نیست.',
            en: 'Never commit a deal to forecast until you have validated value with the person who can actually sign budget.',
          },
        },
      ],
      vocab: ['Lead Qualification (MEDDPICC)', 'Champion & Economic Buyer', 'Enterprise Sales Cycle'],
    },
    {
      id: 'biz-sls-07',
      difficulty: 'mid',
      question: {
        fa: 'قیمت‌گذاری بر اساس «صندلی» (Seat-Based) چه زمانی جواب می‌دهد و چه زمانی باید به «قیمت‌گذاری مصرف‌محور» (Usage-Based) رفت؟',
        en: 'When does Seat-Based pricing work best, and when should you switch to Usage-Based pricing?',
      },
      tags: ['Seat-Based Pricing', 'Usage-Based Pricing', 'Tiered Pricing'],
      quickAnswer: {
        fa: 'وقتی ارزش محصول با تعداد کاربران انسانی رشد می‌کند (مثل CRM یا ابزار طراحی)، قیمت‌گذاری صندلی‌محور ساده و پیش‌بینی‌پذیر است. اما وقتی اتوماسیون یا AI باعث می‌شود با افراد کمتر کار بیشتری انجام شود—یا هزینهٔ زیرساخت با مصرف بالا می‌رود—قیمت‌گذاری مصرف‌محور یا ترکیبی هم‌راستایی بهتری با ارزش دارد.',
        en: 'Seat-based pricing shines when value scales with human collaborators and buyers crave predictable budgets. Usage-based (or hybrid) pricing wins when automation or AI lets fewer seats produce massive output—or when infrastructure COGS scales per call.',
      },
      steps: [
        {
          title: { fa: 'عیب پنهان صندلی‌محور در ابزارهای اتوماسیون', en: 'Seat-based friction in AI & automation' },
          detail: {
            fa: 'اگر نرم‌افزار شما کار ۵ نفر را با ۱ نفر انجام دهد، مدل صندلی‌محور خودتان را جریمه می‌کند و مشتری هم رمز عبور به اشتراک می‌گذارد.',
            en: 'If your AI automates 5 jobs down to 1, charging per seat shrinks your own revenue and encourages login sharing.',
          },
        },
        {
          title: { fa: 'ریسک غیرقابل‌پیش‌بینی‌بودن مصرف خالص', en: 'Pure usage creates bill anxiety' },
          detail: {
            fa: 'خریدار سازمانی از فاکتورهای ناگهانی متنفر است و مصرف خالص، پیش‌بینی ARR را برای فروشنده سخت می‌کند.',
            en: 'Enterprises dislike surprise bills, and pure pay-as-you-go introduces revenue volatility.',
          },
        },
        {
          title: { fa: 'الگوی برندهٔ ترکیبی (Hybrid)', en: 'The hybrid sweet spot' },
          detail: {
            fa: 'ترکیب یک حق پلتفرم ثابتِ قابل‌پیش‌بینی همراه با بسته‌های مصرف (مثل اعتبار API، رکورد یا فاکتور) هر دو مزایا را جمع می‌کند.',
            en: 'A predictable base platform subscription bundled with committed usage tiers satisfies both CFOs and NRR growth.',
          },
        },
      ],
      vocab: ['Seat-Based Pricing', 'Usage-Based Pricing', 'Tiered Pricing'],
    },
    {
      id: 'biz-sls-08',
      difficulty: 'mid',
      question: {
        fa: 'چگونه یک «اثبات مفهوم» (PoC) سازمانی را ساختاردهی کنید که تبدیل به مشاورهٔ رایگان و بی‌پایان نشود؟',
        en: 'How do you structure an enterprise Proof of Concept (PoC) so it never turns into unpaid endless consulting?',
      },
      tags: ['Proof of Concept (PoC)', 'Enterprise Sales Cycle'],
      quickAnswer: {
        fa: 'یک PoC حرفه‌ای همیشه چهار قید مکتوب دارد: ۱) بازهٔ زمانی کوتاه و ثابت (مثلاً ۱۴ تا ۳۰ روز)، ۲) دو یا سه معیار موفقیت عددی مورد توافق قبل از شروع، ۳) تعیین قیمت و پیش‌نویس قرارداد پیشاپیش، و ۴) در صورت امکان دریافت هزینهٔ پولیِ قابل‌کسر از قرارداد سالانه.',
        en: 'A disciplined PoC locks four rules in writing before kickoff: a strict 14–30 day timebox, 2–3 measurable exit criteria, pre-agreed commercial pricing if criteria pass, and ideally a paid pilot fee credited toward the annual deal.',
      },
      steps: [
        {
          title: { fa: 'سند معیار موفقیت مشترک (MAP)', en: 'Written Mutual Action Plan' },
          detail: {
            fa: 'از مشتری بپرسید «اگر در پایان هفتهٔ سوم دقیقاً این ۳ نتیجه را ثابت کنیم، آیا برای امضای قرارداد سالانه آماده هستید؟»',
            en: 'Confirm explicitly: “If we hit these 3 metrics by day 21, are we moving straight to the annual contract?”',
          },
        },
        {
          title: { fa: 'محدودکردن دامنه به یک مورد واقعی', en: 'Scope to one real use case' },
          detail: {
            fa: 'از یکپارچه‌سازی‌های سنگین سفارشی در PoC پرهیز کنید؛ روی کوچک‌ترین دادهٔ واقعی که شک فنی خریدار را رفع می‌کند تمرکز نمایید.',
            en: 'Avoid custom integrations during a pilot; prove the hardest technical question on a minimal real dataset.',
          },
        },
        {
          title: { fa: 'فیلتر جدیت با PoC پولی یا تعهد منابع', en: 'Require buyer skin in the game' },
          detail: {
            fa: 'حتی اگر PoC رایگان است، اختصاص یک مدیر پروژه و مهندس از طرف مشتری شرط لازم برای جدیت معامله است.',
            en: 'Even if unpaid, require a named technical sponsor and weekly check-in from the buyer’s side.',
          },
        },
      ],
      vocab: ['Proof of Concept (PoC)', 'Enterprise Sales Cycle', 'Statement of Work (SOW)'],
    },
    {
      id: 'biz-sls-09',
      difficulty: 'mid',
      question: {
        fa: 'انضباط تخفیف‌دهی (Discounting Discipline) چیست و چرا دادن تخفیف ۳۰٪ بدون شرط به آیندهٔ کسب‌وکار آسیب می‌زند؟',
        en: 'What is Discounting Discipline, and why does unconditional 30% discounting damage a business long-term?',
      },
      tags: ['Discounting Discipline', 'Anchoring (Pricing)', 'Willingness to Pay (WTP)'],
      quickAnswer: {
        fa: 'تخفیف بدون شرط سه آسیب می‌زند: حاشیهٔ سود خالص را مستقیم نابود می‌کند، به خریدار یاد می‌دهد هر سال سر تمدید برای تخفیف بیشتر فشار بیاورد و اعتبار لیست قیمت شما را از بین می‌برد. قانون طلایی «بده-بستان» (Give-Get) می‌گوید هیچ تخفیفی بدون دریافت ارزش متقابل داده نمی‌شود.',
        en: 'Unconditional discounts destroy pure profit, train buyers to squeeze you at every renewal, and erode price credibility. Discounting discipline enforces Give-Get: never concede price without receiving concrete value back.',
      },
      steps: [
        {
          title: { fa: 'فهرست بده-بستان (Give-Get Menu)', en: 'Use a Give-Get menu' },
          detail: {
            fa: 'مثلاً ۱۰٪ تخفیف فقط در ازای پیش‌پرداخت سالانه، ۱۵٪ در ازای قرارداد ۲ یا ۳ ساله، یا دریافت مطالعهٔ موردی و معرفی به ۲ مدیر دیگر.',
            en: 'Trade 10% off for upfront annual payment, 15% for a 2-year lock-in, or a public case study and reference.',
          },
        },
        {
          title: { fa: 'محدودکردن سقف تخفیف هر سطح', en: 'Approval tiers & renewal baselines' },
          detail: {
            fa: 'تخفیف را روی فاکتور به‌صورت «تخفیف یک‌بارهٔ سال اول» درج کنید تا سال دوم قیمت پایه (List Price) ملاک تمدید باشد.',
            en: 'Show full list price on the invoice with an explicit “Year-1 promotional credit” so renewals reset cleanly.',
          },
        },
        {
          title: { fa: 'کاهش محدوده به‌جای کاهش قیمت', en: 'Descope before discounting' },
          detail: {
            fa: 'اگر بودجهٔ مشتری واقعاً کم است، یک ماژول یا تعداد صندلی را کم کنید به‌جای آنکه همان محصول را ارزان‌تر بفروشید.',
            en: 'When budget is genuinely tight, trim seats or modules rather than cutting unit price.',
          },
        },
      ],
      vocab: ['Discounting Discipline', 'Anchoring (Pricing)', 'Margin vs Markup'],
      visual: 'negotiation-zopa-batna',
    },
    {
      id: 'biz-sls-10',
      difficulty: 'mid',
      question: {
        fa: 'تفاوت «نفوذ قیمتی» (Penetration Pricing) با «سرشیرگیری قیمتی» (Price Skimming) چیست؟',
        en: 'What is the difference between Penetration Pricing and Price Skimming?',
      },
      tags: ['Penetration Pricing', 'Price Skimming', 'Price Elasticity'],
      quickAnswer: {
        fa: 'در Penetration Pricing با قیمت پایین وارد می‌شوید تا سریع سهم بازار، اثر شبکه‌ای یا مقیاس تولید بسازید (مناسب بازارهای کشسان و شبکه‌ای)؛ در Price Skimming ابتدا با قیمت بالا از پذیرندگان اولیهٔ مشتاق سود می‌گیرید و تدریجاً قیمت را پایین می‌آورید (مناسب فناوری‌های انحصاری و نوآورانه مثل مدل‌های جدید آیفون یا تسلا).',
        en: 'Penetration pricing enters low to capture rapid market share, scale, or network effects; Price Skimming launches high to harvest eager early adopters with low price sensitivity and steps down over time as competition arrives.',
      },
      steps: [
        {
          title: { fa: 'شرط موفقیت نفوذ قیمتی', en: 'When Penetration Pricing works' },
          detail: {
            fa: 'وقتی محصول هزینهٔ جابه‌جایی بالا یا اثر شبکه‌ای دارد و مقیاس تولید هزینهٔ واحد را پایین می‌آورد—وگرنه پس از افزایش قیمت مشتریان می‌گریزند.',
            en: 'Works when network effects or switching costs lock users in; otherwise low price merely attracts disloyal bargain hunters.',
          },
        },
        {
          title: { fa: 'شرط موفقیت سرشیرگیری', en: 'When Price Skimming works' },
          detail: {
            fa: 'وقتی محصول تمایز فناورانه یا برند قوی دارد، هزینهٔ R&D اولیه بالاست و رقیب مستقیم فوراً نمی‌تواند کپی کند.',
            en: 'Works when IP, brand prestige, or R&D differentiation protects early margins from instant copycats.',
          },
        },
        {
          title: { fa: 'خطر لنگر قیمتی پایین', en: 'Remember price anchoring' },
          detail: {
            fa: 'پایین‌آوردن قیمت در آینده بسیار آسان‌تر از بالابردن قیمت برای بازاری است که به ارزانی شما عادت کرده است.',
            en: 'Lowering a premium price later is far easier than raising a cheap anchor.',
          },
        },
      ],
      vocab: ['Penetration Pricing', 'Price Skimming', 'Price Elasticity', 'Anchoring (Pricing)'],
    },

    /* ── Senior (5) ── */
    {
      id: 'biz-sls-11',
      difficulty: 'senior',
      question: {
        fa: 'چگونه از «تبعیض قیمتی قانونی» (Price Discrimination) و قیمت‌گذاری پلکانی برای جذب حداکثر مازاد بازار استفاده می‌شود؟',
        en: 'How do companies ethically use Price Discrimination and Tiered Pricing to capture more market value?',
      },
      tags: ['Price Discrimination', 'Tiered Pricing', 'Willingness to Pay (WTP)'],
      quickAnswer: {
        fa: 'مشتریان مختلف تمایل به پرداخت (WTP) بسیار متفاوتی دارند؛ یک قیمت واحد یا از مشتریان کوچک محروم می‌شود یا از مشتریان بزرگ پول بسیار کمی می‌گیرد. با «حصارهای قیمتی» هوشمند (پلن دانشجویی، پلن استارتاپی، پلن Enterprise با SSO و SLA)، هر گروه خودانتخابی به پلن متناسب با ارزشش می‌رود.',
        en: 'A single price simultaneously prices out small buyers and undercharges enterprises. Smart “versioning” fences—student tiers, team caps, enterprise SSO/audit logs/SLAs—let each segment self-select into the tier matching its WTP.',
      },
      steps: [
        {
          title: { fa: 'انتخاب حصار قیمتی درست (Value Fence)', en: 'Build clean Value Fences' },
          detail: {
            fa: 'حصار باید روی ویژگی‌هایی باشد که فقط مشتریان بزرگ‌تر واقعاً می‌خواهند (امنیت SOC 2، SSO، مدیر حساب اختصاصی، دسترسی API پیشرفته) نه آزار دادن کاربر کوچک.',
            en: 'Fence on true enterprise needs (SSO, audit logs, compliance, SLAs) rather than crippling core usability.',
          },
        },
        {
          title: { fa: 'معماری سه‌پلنه (Good-Better-Best)', en: 'Good-Better-Best anchoring' },
          detail: {
            fa: 'پلن سومِ کامل‌تر به‌عنوان لنگر ذهنی عمل می‌کند و پلن میانی را بسیار معقول و پرفروش جلوه می‌دهد.',
            en: 'A premium top tier anchors perceived value and steers most buyers naturally toward the middle plan.',
          },
        },
        {
          title: { fa: 'مرز قانونی و اخلاقی', en: 'Legal & trust boundaries' },
          detail: {
            fa: 'تفاوت قیمت باید بر پایهٔ نسخه، زمان، حجم یا گروه شفاف (مثل دانشجو) باشد—تبعیض پنهانی یا غیرمنصفانه برند را تخریب و قوانین رقابت را نقض می‌کند.',
            en: 'Keep fences transparent and objective (tier, volume, timing)—opaque personal price gouging destroys brand trust.',
          },
        },
      ],
      vocab: ['Price Discrimination', 'Tiered Pricing', 'Anchoring (Pricing)', 'Willingness to Pay (WTP)'],
    },
    {
      id: 'biz-sls-12',
      difficulty: 'senior',
      question: {
        fa: 'در مذاکرهٔ اصولی (Principled Negotiation)، وقتی طرف مقابل تاکتیک‌های سختگیرانه یا اولتیماتوم به کار می‌برد چه می‌کنید؟',
        en: 'In Principled Negotiation, how do you respond when the counterparty uses hardball tactics or ultimatums?',
      },
      tags: ['Principled Negotiation', 'BATNA', 'ZOPA (Zone of Possible Agreement)'],
      quickAnswer: {
        fa: 'نه تسلیم می‌شوید و نه وارد جنگ لج‌بازی می‌شوید؛ با «جوجیتسوی مذاکره» موضع سخت او را به پرسش دربارهٔ منفعت پشت آن تبدیل می‌کنید، بحث را به معیارهای عینی (استاندارد بازار، دادهٔ مستقل) برمی‌گردانید و آرام آمادهٔ استفاده از BATNA خود می‌مانید.',
        en: 'Neither cave nor retaliate. Use negotiation jujitsu: treat hard positions as hypotheses, ask “why?” to expose underlying interests, pivot to objective market standards, and calmly test reality against your BATNA.',
      },
      steps: [
        {
          title: { fa: 'جداکردن آدم‌ها از مسئله', en: 'Separate the people from the problem' },
          detail: {
            fa: 'آرام و محترمانه اما قاطع روی مسئله بمانید؛ پاسخ احساسی دقیقاً هدف طرف مقابل برای برهم‌زدن تمرکز شماست.',
            en: 'Stay warm toward the person while remaining firm on principles; emotional escalation plays into hardball tactics.',
          },
        },
        {
          title: { fa: 'پرسیدن «پشت این شرط چیست؟»', en: 'Probe interests behind the ultimatum' },
          detail: {
            fa: 'بپرسید «کمک کنید بفهمم این عدد دقیقاً از چه محدودیتی می‌آید؟» اغلب مشکل واقعی نه قیمت، بلکه زمان پرداخت یا تأیید هیئت‌مدیره است.',
            en: 'Ask “Help me understand what constraint drives that number?” Often cash timing or budget year—not total price—is the real blocker.',
          },
        },
        {
          title: { fa: 'تکیه بر معیارهای عینی و قدرت ترک میز', en: 'Anchor in objective criteria & BATNA' },
          detail: {
            fa: 'به‌جای اراده در برابر اراده، به نرخ استاندارد بازار و هزینهٔ جایگزین ارجاع دهید و اگر معامله بیرون ZOPA ماند محترمانه کنار بکشید.',
            en: 'Cite independent benchmarks and be genuinely willing to walk away if terms fall outside your ZOPA.',
          },
        },
      ],
      vocab: ['Principled Negotiation', 'BATNA', 'ZOPA (Zone of Possible Agreement)'],
      visual: 'negotiation-zopa-batna',
    },
    {
      id: 'biz-sls-13',
      difficulty: 'senior',
      question: {
        fa: 'چگونه سیستم سهمیه و پورسانت فروش (Sales Quota & Commission) طراحی کنیم که رفتارهای سمی (فروش به مشتری بد یا تخفیف آخر فصل) تولید نکند؟',
        en: 'How do you design Sales Quota & Commission plans that avoid toxic behaviors like bad-fit deals and quarter-end discounting?',
      },
      tags: ['Sales Quota & Commission', 'Customer Success (CS)', 'Churn Rate'],
      quickAnswer: {
        fa: 'فروشندگان دقیقاً همان‌طور رفتار می‌کنند که پول می‌گیرند! برای هم‌راستایی با سلامت بلندمدت شرکت، پورسانت را به حاشیهٔ سود یا ACV خالص (پس از تخفیف) گره بزنید، پرداخت بخشی از پورسانت را مشروط به وصول نقد یا ماندگاری ۶ماهه (Clawback) کنید و برای قراردادهای چندساله ضریب تشویقی (Accelerator) بگذارید.',
        en: 'Reps do exactly what comp plans pay them to do. Tie commission to net margin or realized ACV, include a 90–180 day churn clawback or cash-collection gate, penalize excess discounting, and pay accelerators for multi-year or ideal-fit deals.',
      },
      steps: [
        {
          title: { fa: 'بند بازپس‌گیری (Clawback) در ریزش زودهنگام', en: 'Add early-churn clawbacks' },
          detail: {
            fa: 'اگر مشتری در ۹۰ تا ۱۸۰ روز اول به‌دلیل وعده‌های غیرواقعی فروشنده ریزش کرد، پورسانت آن معامله برمی‌گردد.',
            en: 'Clawing back commission on 90–180 day churn immediately stops reps from overselling bad-fit prospects.',
          },
        },
        {
          title: { fa: 'نسبت منطقی سهمیه به دستمزد (Quota-to-OTE)', en: 'Calibrate Quota-to-OTE (~4x–5x)' },
          detail: {
            fa: 'در SaaS معمولاً سهمیهٔ سالانهٔ فروشنده ۴ تا ۵ برابر کل حقوق و پورسانت هدف (OTE) است تا اقتصاد واحد فروش پایدار بماند.',
            en: 'A typical SaaS quota is 4x–5x OTE so fully loaded sales CAC stays healthy.',
          },
        },
        {
          title: { fa: 'شفافیت و سادگی محاسبه', en: 'Keep mechanics simple (max 3 levers)' },
          detail: {
            fa: 'طرح پورسانت پیچیده با ۱۰ متغیر انگیزه نمی‌سازد؛ حداکثر ۲ تا ۳ معیار شفاف (ARR جدید، مدت قرارداد، وصول) کافی است.',
            en: 'Limit comp plans to 2–3 clear levers so every rep can calculate their payout on a napkin.',
          },
        },
      ],
      vocab: ['Sales Quota & Commission', 'Annual Contract Value (ACV)', 'Discounting Discipline'],
    },
    {
      id: 'biz-sls-14',
      difficulty: 'senior',
      question: {
        fa: 'در فروش از طریق کانال شراکتی (Reseller / VAR / White-Label)، چگونه از «تضاد کانال» (Channel Conflict) جلوگیری می‌کنید؟',
        en: 'How do you manage Reseller, VAR, and White-Label partnerships without triggering Channel Conflict with direct sales?',
      },
      tags: ['Channel Partnerships', 'Reseller & VAR', 'White-Labeling'],
      quickAnswer: {
        fa: 'تضاد کانال زمانی رخ می‌دهد که تیم فروش مستقیم و شریک تجاری روی یک مشتری با هم رقابت و زیر قیمت هم می‌زنند. راه‌حل شامل سیستم «ثبت معامله» (Deal Registration)، تفکیک شفاف قلمرو یا اندازهٔ مشتری و پورسانت «خنثی از کانال» برای AEهاست.',
        en: 'Channel conflict erupts when direct reps undercut partners on the same account. Prevent it with strict Deal Registration rules, clear segment/geo swimlanes, and channel-neutral AE compensation so direct reps love co-selling.',
      },
      steps: [
        {
          title: { fa: 'سیستم ثبت معامله (Deal Registration)', en: 'Enforce Deal Registration' },
          detail: {
            fa: 'شریکی که سرنخ جدیدی را کشف و ثبت می‌کند، برای بازهٔ مشخص (مثلاً ۹۰ روز) حاشیهٔ سود محافظت‌شده و حق اولویت دارد.',
            en: 'Partners who source and register a net-new opportunity earn protected margin and exclusivity for 90 days.',
          },
        },
        {
          title: { fa: 'پورسانت خنثی از کانال (Channel-Neutral Comp)', en: 'Pay channel-neutral AE comp' },
          detail: {
            fa: 'اگر AE هنگام بستن معامله از طریق شریک پورسانت کامل سهمیه‌اش را بگیرد، به‌جای جنگیدن با شریک، با او همکاری می‌کند.',
            en: 'Comping AEs equally whether a deal closes direct or via a VAR eliminates internal sabotage.',
          },
        },
        {
          title: { fa: 'تفکیک Resale و White-Label', en: 'Choose Reseller vs White-Label deliberately' },
          detail: {
            fa: 'در White-Label شما برند و رابطهٔ مستقیم با مشتری نهایی را واگذار می‌کنید؛ فقط وقتی این مدل را بپذیرید که شریک توزیع بی‌رقیبی دارد و حداقل تعهد حجمی می‌دهد.',
            en: 'White-labeling trades away your brand visibility—only grant it for large volume minimums and unreachable distribution.',
          },
        },
      ],
      vocab: ['Channel Partnerships', 'Reseller & VAR', 'White-Labeling'],
    },
    {
      id: 'biz-sls-15',
      difficulty: 'senior',
      question: {
        fa: 'وقتی یک سازمان بزرگ یک RFP پنجاه‌صفحه‌ای می‌فرستد که قبلاً هیچ تماسی با شما نداشته‌اند، چرا معمولاً نباید فوراً شروع به نوشتن پاسخ کنید؟',
        en: 'When an enterprise sends an unsolicited 50-page RFP out of the blue, why should you pause before writing a proposal?',
      },
      tags: ['Request for Proposal (RFP)', 'Enterprise Sales Cycle', 'Champion & Economic Buyer'],
      quickAnswer: {
        fa: 'آمار فروش سازمانی نشان می‌دهد بیش از ۷۰٪ RFPهای ناخوانده توسط یکی از رقبای شما با کمک مشتری «مهندسی‌شده» نوشته شده‌اند و شما فقط برای تکمیل حدنصاب «سه پیشنهاد قیمت» تدارکات دعوت شده‌اید! پیش از صرف صد ساعت زمان، باید بفهمید آیا امکان دسترسی به تصمیم‌گیر و تغییر معیارها وجود دارد یا نه.',
        en: 'Most cold enterprise RFPs were quietly shaped by an incumbent rival, and you were invited solely as “column fodder” to satisfy procurement’s three-bid rule. Qualify access to decision-makers before burning 100 hours writing.',
      },
      steps: [
        {
          title: { fa: 'تشخیص نشانه‌های RFP مهندسی‌شده', en: 'Spot wired RFP red flags' },
          detail: {
            fa: 'بندهای بسیار جزئی و غیرعادی که دقیقاً نام ویژگی خاص یک رقیب را توصیف می‌کنند و مهلت پاسخ ۵روزه، نشانهٔ قویِ انتخاب ازپیش‌تعیین‌شده است.',
            en: 'Hyper-specific feature checklists mirroring a rival’s UI plus a 5-day deadline scream wired bid.',
          },
        },
        {
          title: { fa: 'آزمون دسترسی قبل از تصمیم شرکت/عدم شرکت', en: 'Run a Go/No-Go access test' },
          detail: {
            fa: 'درخواست یک جلسهٔ کوتاه ۳۰دقیقه‌ای با مدیر کسب‌وکار پروژه بدهید؛ اگر پاسخ دادند «فقط سوالات مکتوب از طریق پورتال»، احتمال برد بسیار نزدیک به صفر است.',
            en: 'Request a 30-minute discovery call with the business owner; if blocked by strict portal-only rules, pass.',
          },
        },
        {
          title: { fa: 'حفظ تمرکز تیم روی معاملات قابل‌برد', en: 'Protect team bandwidth' },
          detail: {
            fa: 'نه گفتن محترمانه به RFPهای بی‌شانس، وقت تیم فروش و مهندسی را برای معاملاتی آزاد می‌کند که واقعاً در شکل‌دهی نیازش نقش دارید.',
            en: 'Politely declining unwinnable RFPs preserves engineering and sales hours for deals you can shape and win.',
          },
        },
      ],
      vocab: ['Request for Proposal (RFP)', 'Enterprise Sales Cycle', 'Lead Qualification (MEDDPICC)'],
    },
  ],
};
