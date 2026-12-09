/**
 * Business Real Questions Track 2: Product Discovery & Prioritization (15 Qs: 5/5/5)
 * Consumed by: src/data/business/questions/index.ts → /domains/business/questions/product-discovery-prioritization
 */

import type { InterviewField } from '../../schema';

export const productDiscoveryPrioritizationField: InterviewField = {
  slug: 'product-discovery-prioritization',
  title: {
    fa: 'کشف محصول و اولویت‌بندی',
    en: 'Product Discovery & Prioritization',
  },
  description: {
    fa: '۱۵ پرسش واقعی مدیریت محصول دربارهٔ MVP، JTBD، اولویت‌بندی RICE، نوشتن PRD، مدل کانو و خروج از کارخانهٔ ویژگی.',
    en: '15 practical product management questions on MVPs, JTBD, RICE prioritization, PRDs, Kano model, North Star Metrics, and escaping feature factories.',
  },
  icon: 'lightbulb',
  accent: 'violet',
  questions: [
    /* ── Junior (5) ── */
    {
      id: 'biz-pm-01',
      difficulty: 'junior',
      question: {
        fa: 'چرا MVP به‌معنای «نسخهٔ ارزان و پر از باگِ محصول نهایی» نیست؟',
        en: 'Why is an MVP not simply a buggy, stripped-down version of the final product?',
      },
      tags: ['Minimum Viable Product (MVP)', 'Product Discovery'],
      quickAnswer: {
        fa: 'هدف MVP صرفه‌جویی در هزینهٔ ساخت نیست، بلکه بیشینه‌کردن «یادگیری معتبر» با کمترین تلاش است. یک MVP واقعی باید هستهٔ ارزش را آن‌قدر تمیز و قابل‌اعتماد ارائه دهد که اگر مشتری استفاده نکرد، مطمئن شوید مشکل از فرضیهٔ ارزش است نه از خرابی نرم‌افزار.',
        en: 'An MVP maximizes validated learning per unit of effort—not sloppy shipping. It must deliver one core value slice cleanly enough that if users bounce, you know the hypothesis failed rather than a broken UI.',
      },
      steps: [
        {
          title: { fa: 'تعریف فرضیهٔ پرریسک', en: 'Name the riskiest assumption' },
          detail: {
            fa: 'مشخص کنید کدام فرضیه اگر غلط باشد کل پروژه می‌میرد؛ MVP دقیقاً برای آزمودن همان ساخته می‌شود.',
            en: 'Identify the single assumption whose failure kills the idea, and build only to test it.',
          },
        },
        {
          title: { fa: 'برش عمودی به‌جای افقی', en: 'Vertical slice over horizontal layers' },
          detail: {
            fa: 'به‌جای ساخت ۱۰ ویژگی نصفه‌ونیمه، یک جریان کامل بسازید که یک کار واقعی مشتری را از ابتدا تا انتها حل کند.',
            en: 'Ship one complete end-to-end flow that truly solves a job rather than ten half-baked features.',
          },
        },
        {
          title: { fa: 'معیار موفقیت پیشینی', en: 'Pre-commit to a pass/fail bar' },
          detail: {
            fa: 'پیش از انتشار تعیین کنید چه رفتاری از کاربر (خرید، بازگشت هفتهٔ دوم) موفقیت آزمایش را ثابت می‌کند.',
            en: 'Define the behavioral threshold (payment, week-2 return) before launching to prevent hindsight bias.',
          },
        },
      ],
      vocab: ['Minimum Viable Product (MVP)', 'Product Discovery', 'Product-Market Fit (PMF)'],
    },
    {
      id: 'biz-pm-02',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت «خروجی» (Output) با «پیامد» (Outcome) در مدیریت محصول چیست؟',
        en: 'What is the difference between Output and Outcome in product management?',
      },
      tags: ['Feature Factory', 'OKR (Objectives & Key Results)'],
      quickAnswer: {
        fa: 'خروجی یعنی چیزی که تیم تحویل داده است (مثلاً انتشار دکمهٔ جست‌وجوی جدید یا ۱۲ ویژگی در فصل)؛ پیامد یعنی تغییری که در رفتار کاربر و کسب‌وکار رخ داده است (مثلاً کاهش ۳۰٪ زمان یافتن کالا و افزایش نرخ خرید).',
        en: 'Output is what the team shipped (e.g., a new search bar or 12 features this quarter); outcome is the measurable change in user behavior or business value (e.g., 30% faster discovery and higher conversion).',
      },
      steps: [
        {
          title: { fa: 'دام کارخانهٔ ویژگی', en: 'The feature factory trap' },
          detail: {
            fa: 'تیمی که فقط بر اساس تعداد ویژگی‌های منتشرشده ارزیابی می‌شود، محصول را پیچیده و شلوغ می‌کند بدون اینکه مشکل مشتری حل شود.',
            en: 'Teams rewarded purely for shipping tickets bloat the product without moving retention or revenue.',
          },
        },
        {
          title: { fa: 'بازنویسی هدف به پیامد', en: 'Reframe goals as behavior shifts' },
          detail: {
            fa: 'به‌جای «ساخت صفحهٔ آنبوردینگ جدید»، هدف را «رساندن نرخ تکمیل تنظیم اولیه از ۴۰٪ به ۶۵٪» بگذارید.',
            en: 'Replace “build new onboarding wizard” with “raise first-session setup completion from 40% to 65%.”',
          },
        },
        {
          title: { fa: 'سنجش پس از انتشار', en: 'Measure after launch' },
          detail: {
            fa: 'کار مدیر محصول با انتشار تمام نمی‌شود؛ باید بررسی کند آیا پیامد واقعی رخ داد یا نیاز به تکرار یا حذف ویژگی هست.',
            en: 'Shipping is the starting gun—verify whether the outcome moved and iterate or remove if not.',
          },
        },
      ],
      vocab: ['Feature Factory', 'OKR (Objectives & Key Results)', 'North Star Metric'],
      visual: 'okr-cascade-alignment',
    },
    {
      id: 'biz-pm-03',
      difficulty: 'junior',
      question: {
        fa: 'چارچوب Jobs-to-Be-Done (JTBD) چگونه نگاه تیم محصول به مشتری را عوض می‌کند؟',
        en: 'How does the Jobs-to-Be-Done (JTBD) framework reshape product thinking?',
      },
      tags: ['Jobs-to-Be-Done (JTBD)', 'Product Discovery'],
      quickAnswer: {
        fa: 'JTBD می‌گوید مشتری محصول شما را به‌خاطر ویژگی‌های جمعیت‌شناختی‌اش نمی‌خرد، بلکه محصول را «استخدام» می‌کند تا در یک موقعیت خاص پیشرفتی به دست آورد. این نگاه رقبای واقعی و نامرئی را آشکار می‌کند.',
        en: 'JTBD reframes customers as “hiring” a product to make progress in a specific situation rather than buying based on demographics—revealing hidden non-obvious competitors.',
      },
      steps: [
        {
          title: { fa: 'تمرکز بر موقعیت نه سن و جنس', en: 'Situations over personas' },
          detail: {
            fa: 'دو فرد با سن و درآمد یکسان ممکن است در موقعیت‌های متفاوت نیازهای کاملاً متفاوتی داشته باشند.',
            en: 'Two people with identical demographics behave differently depending on the struggling moment they face.',
          },
        },
        {
          title: { fa: 'سه بُعد کار مشتری', en: 'Functional, emotional & social jobs' },
          detail: {
            fa: 'هر «کار» علاوه بر بُعد عملی (انجام سریع‌تر گزارش)، بُعد احساسی (آرامش خاطر) و اجتماعی (حرفه‌ای دیده‌شدن) دارد.',
            en: 'Every job carries functional (finish faster), emotional (feel confident), and social (look credible) dimensions.',
          },
        },
        {
          title: { fa: 'کشف رقیب واقعی', en: 'Uncover true competitors' },
          detail: {
            fa: 'رقیب واقعی یک نرم‌افزار مدیریت پروژه اغلب نرم‌افزار رقیب نیست، بلکه «گروه واتساپ و یک فایل اکسل» است.',
            en: 'A project tool’s real competitor is rarely another SaaS app—it is a messy spreadsheet and group chat.',
          },
        },
      ],
      vocab: ['Jobs-to-Be-Done (JTBD)', 'Product Discovery', 'Value Proposition'],
    },
    {
      id: 'biz-pm-04',
      difficulty: 'junior',
      question: {
        fa: 'یک سند نیازمندی‌های محصول (PRD) خوب شامل چه بخش‌هایی است؟',
        en: 'What belongs in a crisp, effective Product Requirements Document (PRD)?',
      },
      tags: ['Product Requirements Document (PRD)', 'Product Roadmap'],
      quickAnswer: {
        fa: 'یک PRD کارآمد کوتاه و شفاف است: تعریف دقیق مسئله و شواهد آن، کاربر هدف، معیارهای موفقیت، داستان‌های کاربری و حالات مرزی، بخش صریح «خارج از محدوده» (Non-Goals) و ریسک‌های شناخته‌شده.',
        en: 'A great PRD is concise and decision-oriented: problem statement with evidence, target user, measurable success metrics, core flows and edge cases, explicit non-goals, and key risks.',
      },
      steps: [
        {
          title: { fa: 'چرایی پیش از چگونگی', en: 'Lead with Why, not UI micromanagement' },
          detail: {
            fa: 'با شواهد مصاحبه و داده توضیح دهید چرا این مسئله اکنون مهم است تا طراح و مهندس بهترین راه‌حل را پیشنهاد دهند.',
            en: 'Ground the doc in customer evidence and business impact so designers and engineers co-own the solution.',
          },
        },
        {
          title: { fa: 'تعریف صریح غیرهدف‌ها (Non-Goals)', en: 'State explicit Non-Goals' },
          detail: {
            fa: 'نوشتن چیزهایی که در این نسخه نمی‌سازیم، از گسترش خزندهٔ محدوده (Scope Creep) در میانهٔ اسپرینت جلوگیری می‌کند.',
            en: 'Listing what is intentionally excluded prevents mid-sprint scope creep and stakeholder surprises.',
          },
        },
        {
          title: { fa: 'معیار موفقیت و برنامهٔ انتشار', en: 'Metrics and rollout plan' },
          detail: {
            fa: 'دقیقاً بنویسید کدام رویدادها باید ردیابی شوند و انتشار تدریجی (Beta/Rollout) چگونه انجام می‌گیرد.',
            en: 'Specify tracking events, guardrail metrics, and phased rollout steps before engineering starts.',
          },
        },
      ],
      vocab: ['Product Requirements Document (PRD)', 'Beta Launch & Rollout', 'User Story Mapping'],
    },
    {
      id: 'biz-pm-05',
      difficulty: 'junior',
      question: {
        fa: 'اولویت‌بندی RICE چگونه کار می‌کند و هر حرف آن نشانهٔ چیست؟',
        en: 'How does RICE prioritization work, and what does each letter stand for?',
      },
      tags: ['RICE Prioritization', 'Product Roadmap'],
      quickAnswer: {
        fa: 'RICE چهار عامل را در یک فرمول شفاف ترکیب می‌کند: (دسترسی Reach × اثر Impact × اطمینان Confidence) تقسیم بر تلاش Effort. این روش باعث می‌شود ایده‌های کم‌هزینه و پراطمینان در برابر پروژه‌های پرزرق‌وبرق ولی سنگین به‌درستی سنجیده شوند.',
        en: 'RICE scores initiatives as (Reach × Impact × Confidence) / Effort. It forces teams to weigh how many users benefit and how sure we actually are against the true engineering cost.',
      },
      steps: [
        {
          title: { fa: 'دسترسی (Reach) و اثر (Impact)', en: 'Reach & Impact' },
          detail: {
            fa: 'Reach تعداد کاربران واقعی در یک بازهٔ مشخص (مثلاً فصل) و Impact میزان اثر بر هر کاربر (از ۰٫۲۵ تا ۳) است.',
            en: 'Reach counts real users affected in a period; Impact estimates per-user lift on a 0.25–3 scale.',
          },
        },
        {
          title: { fa: 'اطمینان (Confidence) به‌عنوان ترمز حدس', en: 'Confidence as an honesty check' },
          detail: {
            fa: 'اگر ایده‌ای صرفاً حدس است و پشتوانهٔ داده یا مصاحبه ندارد، ضریب اطمینان ۵۰٪ امتیاز آن را به‌حق نصف می‌کند.',
            en: 'Pure hunches without data take a 50% confidence haircut, exposing speculative bets.',
          },
        },
        {
          title: { fa: 'تلاش (Effort) در مخرج کسر', en: 'Effort in the denominator' },
          detail: {
            fa: 'تقسیم بر نفر-ماه باعث می‌شود بردهای سریع (Quick Wins) با اثر بالا و هزینهٔ پایین به صدر فهرست بیایند.',
            en: 'Dividing by person-months surfaces high-leverage quick wins over massive multi-quarter gambles.',
          },
        },
      ],
      vocab: ['RICE Prioritization', 'MoSCoW Method', 'Product Roadmap'],
      visual: 'rice-prioritization',
    },

    /* ── Mid (5) ── */
    {
      id: 'biz-pm-06',
      difficulty: 'mid',
      question: {
        fa: 'چگونه از «مدل کانو» (Kano Model) برای ترکیب هوشمندانهٔ ویژگی‌های نقشهٔ راه استفاده می‌کنید؟',
        en: 'How do you use the Kano Model to balance a product roadmap?',
      },
      tags: ['Kano Model', 'Product Roadmap'],
      quickAnswer: {
        fa: 'مدل کانو ویژگی‌ها را به سه دستهٔ اصلی تقسیم می‌کند: نیازهای پایه (نبودشان خشم می‌آورد ولی بیش‌ازحدشان امتیاز نمی‌دهد)، نیازهای عملکردی (هرچه بیشتر بهتر) و شگفتی‌سازها (نبودشان حس نمی‌شود اما حضورشان عشق و تبلیغ دهان‌به‌دهان می‌سازد).',
        en: 'The Kano Model separates Basic expectations (absence causes anger, excess adds little), Performance features (more is linearly better), and Delighters (unexpected touches that spark word-of-mouth).',
      },
      steps: [
        {
          title: { fa: 'تضمین نیازهای پایه (Must-Be)', en: 'Nail Basic hygiene first' },
          detail: {
            fa: 'امنیت، سرعت قابل‌قبول و کارکرد بی‌خطا نیاز پایه‌اند؛ هیچ شگفتی‌سازی نبودِ پایه را جبران نمی‌کند.',
            en: 'Reliability and basic usability are table stakes—delighters cannot rescue a broken core.',
          },
        },
        {
          title: { fa: 'رقابت در بُعد عملکردی و انتخاب شگفتی‌ساز', en: 'Compete on Performance, spike on Delight' },
          detail: {
            fa: 'یک یا دو محور عملکردی را برنده شوید و هر فصل یک ویژگی شگفتی‌ساز کوچک برای تمایز احساسی اضافه کنید.',
            en: 'Win on key performance axes while sprinkling targeted delighters that differentiate your brand.',
          },
        },
        {
          title: { fa: 'پدیدهٔ سقوط در طول زمان', en: 'Delighters decay into basics' },
          detail: {
            fa: 'ویژگی‌ای که امروز شگفتی‌ساز است (مثل جست‌وجوی فوری)، دو سال بعد تبدیل به انتظار پایهٔ کل بازار می‌شود.',
            en: 'Yesterday’s delighter (like instant autosave) inevitably becomes tomorrow’s baseline expectation.',
          },
        },
      ],
      vocab: ['Kano Model', 'RICE Prioritization', 'Value Proposition'],
    },
    {
      id: 'biz-pm-07',
      difficulty: 'mid',
      question: {
        fa: 'درخت فرصت-راه‌حل (Opportunity Solution Tree) چیست و چه مشکلی را در تیم‌های محصول حل می‌کند؟',
        en: 'What is an Opportunity Solution Tree (OST), and what problem does it solve?',
      },
      tags: ['Opportunity Solution Tree', 'Continuous Discovery'],
      quickAnswer: {
        fa: 'OST یک نقشهٔ تصویری چهارلایه است که هدف کسب‌وکار (Outcome) را به نیازهای کشف‌شدهٔ کاربر (Opportunities)، چند راه‌حل جایگزین (Solutions) و آزمایش‌های فرضیه‌سنج متصل می‌کند—تا تیم از پریدن مستقیم به «اولین ایدهٔ ذهن» جلوگیری کند.',
        en: 'An OST visually connects a desired Outcome to user Opportunities, multiple competing Solutions, and assumption tests—stopping teams from falling in love with the very first feature idea.',
      },
      steps: [
        {
          title: { fa: 'شروع از یک پیامد روشن', en: 'Anchor at one clear Outcome' },
          detail: {
            fa: 'ریشهٔ درخت یک هدف محصولی قابل‌اندازه‌گیری است (مثلاً افزایش ماندگاری هفتهٔ چهارم).',
            en: 'The tree root is a measurable product outcome rather than a pre-baked feature request.',
          },
        },
        {
          title: { fa: 'نقشه‌کشی فضای فرصت از مصاحبه‌ها', en: 'Map opportunities from interviews' },
          detail: {
            fa: 'دردها، موانع و آرزوهای واقعی کاربران در مصاحبه‌های هفتگی کشف مستمر به شاخه‌های فرصت تبدیل می‌شوند.',
            en: 'Recurring pains and friction from weekly discovery interviews form the opportunity branches.',
          },
        },
        {
          title: { fa: 'مقایسه و انتخاب به‌جای بله/خیر', en: 'Compare-and-contrast decisions' },
          detail: {
            fa: 'برای یک فرصت مهم حداقل سه راه‌حل متفاوت طراحی کنید و ارزان‌ترین فرضیهٔ هرکدام را سریع بیازمایید.',
            en: 'Generate at least three candidate solutions per priority opportunity and test their riskiest assumptions cheaply.',
          },
        },
      ],
      vocab: ['Opportunity Solution Tree', 'Continuous Discovery', 'Product Discovery'],
    },
    {
      id: 'biz-pm-08',
      difficulty: 'mid',
      question: {
        fa: 'چگونه یک معیار ستارهٔ قطبی (North Star Metric) واقعی انتخاب کنیم که «شاخص نمایشی» نباشد؟',
        en: 'How do you choose a genuine North Star Metric instead of a vanity metric?',
      },
      tags: ['North Star Metric', 'Retention Curve'],
      quickAnswer: {
        fa: 'معیار ستارهٔ قطبی باید سه آزمون را پاس کند: لحظهٔ دریافت ارزش واقعی توسط مشتری را نشان دهد، شاخص پیش‌نگرِ درآمد بلندمدت باشد (نه خودِ درآمد که شاخص پس‌نگر است)، و کل تیم محصول بتواند با کار روزانه‌اش روی آن اثر بگذارد.',
        en: 'A true North Star Metric reflects the moment customers capture core value, serves as a leading indicator of long-term revenue (unlike revenue itself, which lags), and is directly actionable by product teams.',
      },
      steps: [
        {
          title: { fa: 'پرهیز از شاخص‌های نمایشی', en: 'Reject vanity counters' },
          detail: {
            fa: '«تعداد ثبت‌نام کل» یا «تعداد نصب» همیشه رو به بالاست و هیچ چیزی دربارهٔ رضایت واقعی کاربر نمی‌گوید.',
            en: 'Cumulative signups or downloads only go up and hide whether anyone actually gets value.',
          },
        },
        {
          title: { fa: 'ساخت مثال‌های استاندارد', en: 'Anchor in core value exchange' },
          detail: {
            fa: 'برای Airbnb «شب‌های رزروشده»، برای Spotify «زمان گوش‌دادن» و برای Slack «تیم‌های ارسال‌کنندهٔ ۲۰۰۰+ پیام» ستارهٔ قطبی است.',
            en: 'Think nights booked (Airbnb), time spent listening (Spotify), or weekly active collaborating teams.',
          },
        },
        {
          title: { fa: 'تعیین شاخص‌های محافظ (Guardrails)', en: 'Pair with guardrail metrics' },
          detail: {
            fa: 'برای جلوگیری از بازی با عدد (مثلاً افزایش پیام با اسپم)، شاخص‌های محافظی مثل نرخ رضایت یا ماندگاری کنارش بگذارید.',
            en: 'Pair the North Star with quality guardrails (retention, support tickets, gross margin) to prevent gaming.',
          },
        },
      ],
      vocab: ['North Star Metric', 'Activation Rate', 'Retention Curve'],
    },
    {
      id: 'biz-pm-09',
      difficulty: 'mid',
      question: {
        fa: 'چابک دومسیره (Dual-Track Agile) چگونه کار می‌کند و چرا از مدل سنتی مؤثرتر است؟',
        en: 'How does Dual-Track Agile work, and why does it outperform single-track delivery?',
      },
      tags: ['Dual-Track Agile', 'Product Discovery'],
      quickAnswer: {
        fa: 'در چابک دومسیره، تیم واحد به‌طور موازی دو مسیر را پیش می‌برد: مسیر کشف (Discovery) برای آزمودن سریع ایده‌ها با پروتوتایپ و مصاحبه، و مسیر تحویل (Delivery) برای ساخت تمیز و پایدار ایده‌هایی که قبلاً اعتبارسنجی شده‌اند.',
        en: 'In Dual-Track Agile, one cross-functional team runs two parallel tracks continuously: Discovery validates what is worth building via fast prototypes, while Delivery engineers only proven ideas to production quality.',
      },
      steps: [
        {
          title: { fa: 'یک تیم، نه دو جزیرهٔ جدا', en: 'One empowered team, not handoff silos' },
          detail: {
            fa: 'مهندس ارشد هم در جلسات کشف حضور دارد تا امکان‌سنجی فنی را زود ببیند و ایده‌های خلاقانه‌تر بدهد.',
            en: 'Tech leads join discovery alongside PMs and designers so feasibility and clever shortcuts emerge early.',
          },
        },
        {
          title: { fa: 'ردکردن ارزانِ ایده‌های ضعیف', en: 'Kill bad ideas cheaply' },
          detail: {
            fa: 'بیشتر ایده‌های محصولی در دنیای واقعی جواب نمی‌دهند؛ کشف ارزان باعث می‌شود هفتهٔ مهندسی روی ایده‌های ضعیف هدر نرود.',
            en: 'Most product ideas fail to move metrics; cheap prototypes weed them out before burning sprint capacity.',
          },
        },
        {
          title: { fa: 'جریان پیوسته به بک‌لاگ', en: 'Continuous validated feed' },
          detail: {
            fa: 'فقط ایده‌هایی وارد اسپرینت تحویل می‌شوند که چهار ریسک ارزش، کاربردپذیری، امکان‌پذیری و توجیه کسب‌وکار را گذرانده باشند.',
            en: 'Only bets that clear value, usability, feasibility, and viability risks enter the delivery backlog.',
          },
        },
      ],
      vocab: ['Dual-Track Agile', 'Continuous Discovery', 'Cross-Functional Team'],
    },
    {
      id: 'biz-pm-10',
      difficulty: 'mid',
      question: {
        fa: 'نقشه‌کشی داستان کاربر (User Story Mapping) چگونه از بک‌لاگ خطیِ بی‌معنا جلوگیری می‌کند؟',
        en: 'How does User Story Mapping fix the blind spots of a flat backlog?',
      },
      tags: ['User Story Mapping', 'Backlog Grooming'],
      quickAnswer: {
        fa: 'بک‌لاگ خطی فقط فهرستی از تکه‌های پراکنده است و تصویر کل تجربهٔ کاربر را گم می‌کند. Story Mapping ستون فقرات سفر کاربر را افقی می‌چیند و جزئیات را عمودی زیر هر گام می‌آورد تا بتوان برش‌های افقیِ قابل‌انتشار (Release 1، 2، 3) تعریف کرد.',
        en: 'A flat backlog hides the big picture. Story Mapping lays the user’s end-to-end journey horizontally across the top and stacks details vertically below, allowing teams to slice coherent horizontal releases.',
      },
      steps: [
        {
          title: { fa: 'ستون فقرات سفر کاربر', en: 'Build the horizontal backbone' },
          detail: {
            fa: 'گام‌های کلان کاربر را از چپ به راست (مثلاً جست‌وجو ← مقایسه ← پرداخت ← پیگیری) روی تخته بچینید.',
            en: 'Lay out major user activities chronologically from start to finish so everyone shares one mental model.',
          },
        },
        {
          title: { fa: 'اولویت‌بندی عمودی زیر هر گام', en: 'Stack details vertically by priority' },
          detail: {
            fa: 'ضروری‌ترین کارکردها در بالا و ویژگی‌های پیشرفته و دلخواه در ردیف‌های پایین قرار می‌گیرند.',
            en: 'Place essential capabilities at the top of each column and nice-to-have refinements lower down.',
          },
        },
        {
          title: { fa: 'برش افقی برای اولین انتشار', en: 'Draw horizontal release slices' },
          detail: {
            fa: 'یک خط افقی بکشید تا نسخهٔ اول باریک‌ترین مسیرِ کامل از ابتدا تا انتهای سفر کاربر را پوشش دهد.',
            en: 'Draw a horizontal line so Release 1 delivers the thinnest complete journey end-to-end.',
          },
        },
      ],
      vocab: ['User Story Mapping', 'Minimum Viable Product (MVP)', 'Backlog Grooming'],
    },

    /* ── Senior (5) ── */
    {
      id: 'biz-pm-11',
      difficulty: 'senior',
      question: {
        fa: 'وقتی بزرگ‌ترین مشتری سازمانی تهدید به لغو قرارداد می‌کند مگر اینکه ویژگی اختصاصی او را بسازید، چه تصمیمی می‌گیرید؟',
        en: 'How do you handle an enterprise customer threatening to churn unless you build a bespoke feature?',
      },
      tags: ['Product Roadmap', 'Stakeholder Management', 'Value Proposition'],
      quickAnswer: {
        fa: 'به‌جای «بلهِ فوری» یا «نهِ تند»، ابتدا زیرِ درخواست ویژگی را حفر کنید تا مشکل ریشه‌ای را بیابید؛ سپس بسنجید آیا این نیاز به بخش بزرگی از بازار تعمیم‌پذیر است، آیا با راه‌حل عمومی یا API حل می‌شود، یا واقعاً یک استثنای مخرب برای نقشهٔ راه است.',
        en: 'Never jump straight to yes or no. Dig beneath the requested feature to uncover the root problem, test whether it generalizes to your ICP via a configurable primitive or API, and quantify the opportunity cost before deciding.',
      },
      steps: [
        {
          title: { fa: 'کشف مسئلهٔ پشتِ راه‌حل پیشنهادی', en: 'Diagnose the problem behind the request' },
          detail: {
            fa: 'مشتریان معمولاً راه‌حل دیکته می‌کنند؛ در جلسهٔ کشف مستقیم با کاربر نهایی او، اغلب راه‌حل ساده‌تر و عمومی‌تری پیدا می‌شود.',
            en: 'Buyers prescribe features; talking directly to their end users often reveals a simpler, generalizable fix.',
          },
        },
        {
          title: { fa: 'طراحی پریمیتیو عمومی به‌جای سفارشی‌سازی', en: 'Build reusable primitives, not one-offs' },
          detail: {
            fa: 'اگر نیاز معتبر است، آن را به‌شکل وب‌هوک، فیلد سفارشی یا مجوز عمومی بسازید که به ده‌ها مشتری دیگر هم خدمت کند.',
            en: 'Convert bespoke requests into general platform capabilities—webhooks, custom fields, or permissions.',
          },
        },
        {
          title: { fa: 'شفاف‌سازی هزینهٔ فرصت با مدیران', en: 'Surface the trade-off transparently' },
          detail: {
            fa: 'اگر صرفاً برای حفظ درآمد کوتاه‌مدت باید ساخته شود، هزینهٔ نگهداری دائمی و تأخیر نقشهٔ راه را شفاف به مدیریت و فروش نشان دهید و از مشتری تعهد چندساله یا هزینهٔ اجرا بگیرید.',
            en: 'If revenue dictates building a temporary bridge, quantify roadmap delay and ongoing maintenance, and trade it for multi-year commitment or services fees.',
          },
        },
      ],
      vocab: ['Product Roadmap', 'Stakeholder Management', 'RICE Prioritization'],
      visual: 'rice-prioritization',
    },
    {
      id: 'biz-pm-12',
      difficulty: 'senior',
      question: {
        fa: 'چگونه یک ویژگی پرمصرفِ کم‌بازده یا قدیمی را بدون شورش کاربران بازنشسته (Sunset) می‌کنید؟',
        en: 'How do you sunset a legacy feature without triggering a customer revolt?',
      },
      tags: ['Product Sunset', 'Change Management'],
      quickAnswer: {
        fa: 'بازنشستگی موفق بر چهار ستون استوار است: اثبات دقیق هزینهٔ نگهداری و سهم واقعی استفاده، ارائهٔ مسیر جایگزین یا خروجی داده برای کاربران وفادار، اطلاع‌رسانی زودهنگام و مرحله‌ای، و پشتیبانی مستقیم از مشتریان کلیدی در دوران گذار.',
        en: 'A clean sunset rests on four pillars: verifying real usage vs maintenance drag, offering a clear migration path or data export, giving generous phased notice, and providing white-glove help to high-impact accounts.',
      },
      steps: [
        {
          title: { fa: 'بررسی دقیق داده‌ها و مشتریان وابسته', en: 'Audit usage and revenue impact' },
          detail: {
            fa: 'ممکن است فقط ۲٪ کاربران از ویژگی استفاده کنند اما همان‌ها ۲۰٪ درآمد سالانه باشند—پیش از اعلام، لیست کامل را ببینید.',
            en: 'Verify whether the 2% of users on a legacy feature represent 20% of ARR before announcing anything.',
          },
        },
        {
          title: { fa: 'ساخت پل مهاجرت و توضیح «چرا»', en: 'Offer a migration bridge and explain why' },
          detail: {
            fa: 'کاربران وقتی می‌بینند حذف ابزار قدیمی به سرعت، امنیت یا ابزار جدید بهتر منجر می‌شود، بسیار منطقی‌تر برخورد می‌کنند.',
            en: 'Pair clear migration guides or exports with honest rationale showing how simplification improves the core product.',
          },
        },
        {
          title: { fa: 'اجرای مرحله‌ای (Soft → Hard)', en: 'Phase the deprecation' },
          detail: {
            fa: 'ابتدا برای کاربران جدید مخفی کنید، سپس بنر هشدار با تاریخ دقیق بگذارید، بعد فقط-خواندنی کنید و در پایان خاموش نمایید.',
            en: 'Hide for new users first, display dated in-app notices, transition to read-only, and finally remove.',
          },
        },
      ],
      vocab: ['Product Sunset', 'Change Management', 'Customer Success (CS)'],
    },
    {
      id: 'biz-pm-13',
      difficulty: 'senior',
      question: {
        fa: 'چرا معیارهای RICE به‌تنهایی برای نقشهٔ راه سالانه کافی نیستند و چه خطایی ایجاد می‌کنند؟',
        en: 'Why is RICE scoring alone insufficient for strategic roadmapping, and what bias does it introduce?',
      },
      tags: ['RICE Prioritization', 'Product Roadmap', 'Strategy'],
      quickAnswer: {
        fa: 'RICE به‌طور طبیعی به بهینه‌سازی‌های کوتاه‌مدت و کم‌ریسک امتیاز بالا می‌دهد و سرمایه‌گذاری‌های استراتژیک بلندمدت (مثل معماری جدید یا ورود به بازار دوم) را که Effort بالا و Confidence پایین دارند، همیشه ته صف می‌اندازد.',
        en: 'RICE systematically favors safe, incremental tweaks while penalizing transformative multi-quarter bets that carry higher effort and lower initial confidence—trapping teams in a local maximum.',
      },
      steps: [
        {
          title: { fa: 'تلهٔ بیشینهٔ محلی', en: 'The local maximum trap' },
          detail: {
            fa: 'فقط بهینه‌سازی دکمه‌ها و جریان‌های موجود، منحنی رشد را بالا نمی‌برد وقتی کل بازار در حال تغییر پارادایم است.',
            en: 'Optimizing existing flows yields diminishing returns when the market shifts beneath you.',
          },
        },
        {
          title: { fa: 'سبدبندی ظرفیت (Portfolio Allocation)', en: 'Allocate capacity in buckets' },
          detail: {
            fa: 'پیش از امتیازدهی، ظرفیت مهندسی را تقسیم کنید: مثلاً ۶۰٪ بهینه‌سازی هسته، ۲۰٪ شرط‌بندی‌های بزرگ استراتژیک، ۲۰٪ بدهی فنی و کیفیت.',
            en: 'Split capacity across horizons first—e.g., 60% core improvements, 20% big strategic bets, 20% platform health—then apply RICE inside each bucket.',
          },
        },
        {
          title: { fa: 'کاهش ریسک شرط‌های بزرگ پیش از ساخت', en: 'De-risk big bets in discovery' },
          detail: {
            fa: 'با آزمایش‌های کوچک کشف، ضریب اطمینان پروژه‌های بزرگ را بالا ببرید و آن‌ها را به مراحل قابل‌اندازه‌گیری بشکنید.',
            en: 'Run rapid discovery experiments to raise Confidence and slice big bets into staged milestones.',
          },
        },
      ],
      vocab: ['RICE Prioritization', 'Product Roadmap', 'Opportunity Solution Tree'],
      visual: 'rice-prioritization',
    },
    {
      id: 'biz-pm-14',
      difficulty: 'senior',
      question: {
        fa: 'چگونه یک محصول B2B سنتیِ فروش‌محور را به مدل رشد محصول‌محور (PLG) تبدیل می‌کنید بدون اینکه تیم فروش را از کار بیندازید؟',
        en: 'How do you transition a traditional sales-led B2B product to Product-Led Growth (PLG) without alienating the sales team?',
      },
      tags: ['Product-Led Growth (PLG)', 'Sales Pipeline', 'Change Management'],
      quickAnswer: {
        fa: 'گذار موفق با «جایگزینی» فروش شروع نمی‌شود، بلکه با «تغذیهٔ» آن از طریق سرنخ‌های واجدشرایط محصول (PQL) آغاز می‌شود: ابتدا یک تجربهٔ رایگان یا سندباکس کم‌اصطکاک بسازید، زمان رسیدن به ارزش را کوتاه کنید و پورسانت تیم فروش را روی ارتقای همین تیم‌های فعال هم‌راستا نمایید.',
        en: 'Don’t replace sales—supercharge them with Product-Qualified Leads (PQLs). Launch a frictionless self-serve entry wedge, compress Time to Value, and align AE compensation so reps welcome product-sourced expansion deals.',
      },
      steps: [
        {
          title: { fa: 'انتخاب یک گرهٔ ورود خودخدمت', en: 'Pick one self-serve entry wedge' },
          detail: {
            fa: 'لازم نیست کل پلتفرم سازمانی رایگان شود؛ یک ابزار یا حالت آزمون سریع بسازید که کاربر فردی در ۵ دقیقه ارزش آن را ببیند.',
            en: 'Expose one high-utility workflow or sandbox that delivers an Aha Moment in under 5 minutes without a sales call.',
          },
        },
        {
          title: { fa: 'تعریف سرنخ واجدشرایط محصول (PQL)', en: 'Define Product-Qualified Leads (PQLs)' },
          detail: {
            fa: 'سیگنال‌های رفتاری (مثلاً دعوت ۵ همکار یا رسیدن به سقف مصرف) را مستقیم به CRM فروش بفرستید.',
            en: 'Route behavioral signals—like 5 invited teammates or hitting usage limits—straight to AEs as warm pipeline.',
          },
        },
        {
          title: { fa: 'هم‌راستایی پورسانت و تفکیک نقش', en: 'Align incentives cleanly' },
          detail: {
            fa: 'تا زمانی که فروشنده بابت تبدیل کاربران رایگان پورسانت نگیرد، با PLG مخالفت خواهد کرد.',
            en: 'Credit AEs for converting self-serve workspaces into enterprise contracts so sales champions PLG instead of fighting it.',
          },
        },
      ],
      vocab: ['Product-Led Growth (PLG)', 'Time to Value (TTV)', 'Land and Expand'],
      visual: 'funnel-vs-growth-loop',
    },
    {
      id: 'biz-pm-15',
      difficulty: 'senior',
      question: {
        fa: 'آزمون «استفادهٔ داخلی» (Dogfooding) چه مزایا و چه نقاط کوری دارد؟',
        en: 'What are the benefits—and hidden blind spots—of Dogfooding your own product?',
      },
      tags: ['Dogfooding', 'Product Discovery'],
      quickAnswer: {
        fa: 'استفادهٔ روزمرهٔ تیم از محصول خودش باگ‌ها، کندی‌ها و اصطکاک‌های UX را خیلی سریع آشکار و همدلی عمیق ایجاد می‌کند؛ اما نقطهٔ کور بزرگش این است که اعضای تیم «کاربر حرفه‌ایِ آشنا به محصول» هستند و دردهای کاربران تازه‌کار یا غیرفنی را نمی‌بینند.',
        en: 'Dogfooding rapidly exposes bugs, performance lag, and workflow friction while building team pride. Its dangerous blind spot is expert bias: employees already know the jargon and shortcuts, missing where real newcomers get stuck.',
      },
      steps: [
        {
          title: { fa: 'جایی که Dogfooding می‌درخشد', en: 'Where dogfooding shines' },
          detail: {
            fa: 'برای ابزارهای عمومی و تیمی (ایمیل، پیام‌رسان، ابزار مدیریت کار)، استفادهٔ داخلی کیفیت روزمره را به‌شدت بالا می‌برد.',
            en: 'For horizontal productivity and developer tools, internal daily use catches rough edges before customers do.',
          },
        },
        {
          title: { fa: 'خطر سوگیری تخصصی (Expert Bias)', en: 'The expert-bias blind spot' },
          detail: {
            fa: 'تیم داخلی به پیچیدگی آنبوردینگ و اصطلاحات تخصصی عادت کرده و متوجه گم‌شدن کاربر روز اول نمی‌شود.',
            en: 'Insiders breeze past confusing onboarding copy and mental models that trip up first-time buyers.',
          },
        },
        {
          title: { fa: 'جبران نقطهٔ کور', en: 'Pair with external discovery' },
          detail: {
            fa: 'همیشه Dogfooding را کنار تست کاربردپذیری با کاربران واقعیِ تازه‌وارد و مصاحبه‌های کشف مستمر اجرا کنید.',
            en: 'Balance internal use with fresh external user tests and continuous discovery interviews with your true ICP.',
          },
        },
      ],
      vocab: ['Dogfooding', 'Continuous Discovery', 'Beta Launch & Rollout'],
    },
  ],
};
