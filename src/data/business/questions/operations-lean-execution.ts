/**
 * Business Real Questions Track 6: Operations, Lean & Execution (15 Qs: 5/5/5)
 * Consumed by: src/data/business/questions/index.ts → /domains/business/questions/operations-lean-execution
 */

import type { InterviewField } from '../../schema';

export const operationsLeanExecutionField: InterviewField = {
  slug: 'operations-lean-execution',
  title: {
    fa: 'عملیات، مدیریت ناب و اجرا',
    en: 'Operations, Lean & Execution',
  },
  description: {
    fa: '۱۵ پرسش کاربردی دربارهٔ مدیریت ناب، نظریهٔ محدودیت‌ها، قانون لیتل، اثر شلاقی، اسکرام، کانبان، RACI و OKR.',
    en: '15 operational questions covering Lean management, Theory of Constraints, Little’s Law, Bullwhip Effect, Scrum vs Kanban, RACI, and OKRs.',
  },
  icon: 'truck',
  accent: 'cyan',
  questions: [
    /* ── Junior (5) ── */
    {
      id: 'biz-ops-01',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت «زمان چرخه» (Cycle Time)، «زمان تحویل» (Lead Time) و «توان عملیاتی» (Throughput) چیست؟',
        en: 'What is the difference between Cycle Time, Lead Time, and Throughput?',
      },
      tags: ['Lead Time', 'Cycle Time', 'Throughput'],
      quickAnswer: {
        fa: 'Lead Time کل زمان از لحظهٔ ثبت سفارش مشتری تا تحویل نهایی است (شامل زمان انتظار در صف)؛ Cycle Time فقط زمانی است که تیم واقعاً روی کار مشغول فعالیت است؛ و Throughput تعداد کارهای تکمیل‌شده در هر واحد زمان (مثلاً در هفته) است.',
        en: 'Lead Time is total elapsed time from customer request to delivery (including queue wait); Cycle Time is active hands-on working time; Throughput is completed items per time period (e.g., per week).',
      },
      steps: [
        {
          title: { fa: 'دید مشتری در برابر دید تیم', en: 'Customer view vs team view' },
          detail: {
            fa: 'مشتری فقط Lead Time را حس می‌کند؛ ممکن است کار شما فقط ۲ ساعت زمان ببرد اما ۹ روز در صف بررسی مانده باشد.',
            en: 'Customers experience Lead Time—even a 2-hour task feels slow if it sits in a queue for 9 days.',
          },
        },
        {
          title: { fa: 'نسبت کارایی جریان (Flow Efficiency)', en: 'Flow Efficiency reveals hidden wait' },
          detail: {
            fa: 'نسبت Cycle Time به Lead Time در بسیاری از سازمان‌ها زیر ۱۵٪ است، یعنی بیشترین فرصت بهبود در حذف صف‌هاست نه سریع‌تر کارکردن افراد.',
            en: 'Cycle Time / Lead Time is often under 15%, proving biggest speedups come from shrinking queues, not rushing workers.',
          },
        },
        {
          title: { fa: 'اندازه‌گیری مداوم هر سه', en: 'Track all three together' },
          detail: {
            fa: 'بالابردن Throughput با کوچک‌کردن اندازهٔ کارها و حذف صف، هم Lead Time را کم می‌کند و هم کیفیت را بالا نگه می‌دارد.',
            en: 'Smaller batch sizes and shorter queues boost Throughput while slashing Lead Time simultaneously.',
          },
        },
      ],
      vocab: ['Lead Time', 'Cycle Time', 'Throughput'],
    },
    {
      id: 'biz-ops-02',
      difficulty: 'junior',
      question: {
        fa: 'قانون لیتل (Little’s Law) چگونه توضیح می‌دهد که «انجام کارهای کمتر به‌طور هم‌زمان» سرعت تحویل را بیشتر می‌کند؟',
        en: 'How does Little’s Law prove that doing fewer things at once actually delivers work faster?',
      },
      tags: ["Little's Law", 'Work in Progress (WIP) Limit'],
      quickAnswer: {
        fa: 'طبق قانون لیتل: Lead Time = WIP ÷ Throughput. وقتی ظرفیت خروجی تیم ثابت است، دوبرابرکردن کارهای هم‌زمان (WIP) دقیقاً زمان تحویل هر کار را دو برابر می‌کند—به‌علاوه هزینهٔ جابه‌جایی ذهن (Context Switching) که توان عملیاتی را هم پایین می‌آورد.',
        en: 'Little’s Law states Lead Time = WIP / Throughput. At a given throughput capacity, doubling concurrent Work in Progress literally doubles how long every item takes—and context switching drops throughput even further.',
      },
      steps: [
        {
          title: { fa: 'مثال بزرگراه پرترافیک', en: 'The congested highway analogy' },
          detail: {
            fa: 'بزرگراه با ۱۰۰٪ ظرفیت پر از خودرو به قفل ترافیکی می‌رسد؛ بزرگراه با ۷۵٪ ظرفیت، خودروهای بیشتری را بسیار سریع‌تر به مقصد می‌رساند.',
            en: 'A highway packed to 100% capacity crawls to a standstill; capping entry flow gets everyone home faster.',
          },
        },
        {
          title: { fa: 'اعمال سقف WIP روی تابلوی کار', en: 'Enforce WIP limits on the board' },
          detail: {
            fa: 'به جای شروع کار تازه، وقتی ستون «بررسی» پر است کل تیم کمک می‌کند کارهای نیمه‌تمام به «انجام‌شده» برسند.',
            en: '“Stop starting, start finishing”—when a column hits its WIP cap, teammates swarm to clear the bottleneck.',
          },
        },
        {
          title: { fa: 'نتیجهٔ فوری', en: 'Immediate operational payoff' },
          detail: {
            fa: 'نصف‌کردن WIP بدون استخدام حتی یک نفر جدید، زمان تحویل به مشتری را به نصف کاهش می‌دهد و بازخورد سریع‌تر می‌آورد.',
            en: 'Halving WIP cuts customer wait time roughly in half without adding headcount.',
          },
        },
      ],
      vocab: ["Little's Law", 'Work in Progress (WIP) Limit', 'Kanban'],
    },
    {
      id: 'biz-ops-03',
      difficulty: 'junior',
      question: {
        fa: 'چه زمانی اسکرام (Scrum) بهتر از کانبان (Kanban) است و چه زمانی برعکس؟',
        en: 'When is Scrum a better fit than Kanban, and when does Kanban win?',
      },
      tags: ['Scrum', 'Kanban', 'Sprint Planning'],
      quickAnswer: {
        fa: 'اسکرام برای تیم‌های محصولی با کارهای پیچیده که به ریتم منظم برنامه‌ریزی، دمو و بازنگری دوهفته‌ای نیاز دارند عالی است؛ کانبان برای تیم‌های عملیاتی، پشتیبانی، زیرساخت یا جریان‌های پیوسته‌ای که اولویت‌ها هر روز تغییر می‌کند و نمی‌توان کار را تا اسپرینت بعد نگه داشت بهتر کار می‌کند.',
        en: 'Scrum excels for product teams building complex increments on a steady two-week planning/demo cadence; Kanban excels for continuous-flow teams (support, ops, DevOps, content) where urgent requests arrive unpredictably.',
      },
      steps: [
        {
          title: { fa: 'تفاوت ساختاری اصلی', en: 'Timeboxes vs continuous flow' },
          detail: {
            fa: 'اسکرام محدودیت زمانی (اسپرینت) می‌گذارد و تغییر وسط اسپرینت را محدود می‌کند؛ کانبان محدودیت تعداد (WIP Limit) می‌گذارد و جریان را پیوسته نگه می‌دارد.',
            en: 'Scrum constrains work by fixed-length sprints; Kanban constrains work by WIP limits per stage.',
          },
        },
        {
          title: { fa: 'تلهٔ اسکرام اجباری در تیم‌های عملیاتی', en: 'Don’t force Scrum onto interrupt-driven work' },
          detail: {
            fa: 'اگر نیمی از اسپرینت شما همیشه با تیکت‌های اضطراری خراب می‌شود، اسکرام فقط تشریفات اضافه تولید می‌کند—کانبان انتخاب طبیعی‌تر است.',
            en: 'If unplanned urgent tickets blow up half your sprint every week, switch to Kanban.',
          },
        },
        {
          title: { fa: 'ترکیب هوشمند (Scrumban)', en: 'Hybrid Scrumban' },
          detail: {
            fa: 'بسیاری از تیم‌های بالغ جریان پیوسته و سقف WIP کانبان را با جلسهٔ بازنگری (Retrospective) منظم اسکرام ترکیب می‌کنند.',
            en: 'Many mature teams pair Kanban’s continuous flow and WIP caps with Scrum’s regular retrospectives.',
          },
        },
      ],
      vocab: ['Scrum', 'Kanban', 'Sprint Planning', 'Retrospective'],
    },
    {
      id: 'biz-ops-04',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت OKR با KPI چیست و چرا یکی جایگزین دیگری نمی‌شود؟',
        en: 'What is the difference between OKRs and KPIs, and why do organizations need both?',
      },
      tags: ['OKR (Objectives & Key Results)', 'KPI (Key Performance Indicator)'],
      quickAnswer: {
        fa: 'KPI مثل داشبورد ماشین است (سرعت، بنزین، دمای موتور) که سلامت جاری کسب‌وکار را پیوسته پایش می‌کند؛ OKR مثل مقصد GPS و برنامهٔ مسیر است که مشخص می‌کند این فصل کدام تغییر بزرگ و جاه‌طلبانه را می‌خواهیم رقم بزنیم.',
        en: 'KPIs are your car’s dashboard gauges monitoring ongoing business health (uptime, margin, churn); OKRs are the GPS destination defining the bold directional change you want to achieve this quarter.',
      },
      steps: [
        {
          title: { fa: 'KPI برای حفظ ثبات (Business as Usual)', en: 'KPIs guard ongoing health' },
          detail: {
            fa: 'آپتایم ۹۹٫۹٪ یا زمان پاسخ پشتیبانی زیر ۱۰ دقیقه KPI هستند—وقتی در محدودهٔ سبز هستند نیازی به تبدیل‌شدن به OKR ندارند.',
            en: 'Healthy baseline metrics (uptime, response time) stay on KPI dashboards until one needs a step-change.',
          },
        },
        {
          title: { fa: 'OKR برای جهش و اولویت محدود', en: 'OKRs focus energy on 2–3 shifts' },
          detail: {
            fa: 'وقتی یک KPI افت کرده یا فرصت رشد تازه دارید، آن را تبدیل به یک OKR فصلی با ۳ تا ۵ نتیجهٔ کلیدی عددی می‌کنید.',
            en: 'Promote a lagging KPI or strategic breakthrough into a quarterly OKR with 3–5 measurable Key Results.',
          },
        },
        {
          title: { fa: 'تفکیک از ارزیابی حقوق و پاداش', en: 'Decouple aspirational OKRs from bonuses' },
          detail: {
            fa: 'اگر پاداش مستقیم به ۱۰۰٪ شدن OKR گره بخورد، تیم‌ها هدف‌های ساده و بی‌ریسک می‌نویسند و جاه‌طلبی از بین می‌رود.',
            en: 'Tying bonuses directly to 100% OKR completion causes sandbagging; treat ~70% on stretch OKRs as strong progress.',
          },
        },
      ],
      vocab: ['OKR (Objectives & Key Results)', 'KPI (Key Performance Indicator)', 'Balanced Scorecard'],
      visual: 'okr-cascade-alignment',
    },
    {
      id: 'biz-ops-05',
      difficulty: 'junior',
      question: {
        fa: 'ماتریس RACI چگونه جلوی ابهام مسئولیت در پروژه‌های میان‌تیمی را می‌گیرد؟',
        en: 'How does a RACI Matrix eliminate ownership confusion in cross-functional projects?',
      },
      tags: ['RACI Matrix', 'Cross-Functional Team'],
      quickAnswer: {
        fa: 'RACI برای هر تحویل‌دادنی چهار نقش شفاف تعیین می‌کند: Responsible (انجام‌دهنده)، Accountable (پاسخ‌گوی نهایی تصمیم و کیفیت)، Consulted (مشاور دوطرفه قبل از تصمیم) و Informed (مطلع پس از تصمیم). قانون طلایی این است که هر ردیف باید «دقیقاً یک نفر A» داشته باشد.',
        en: 'RACI maps every deliverable to Responsible (does the work), Accountable (final sign-off owner), Consulted (two-way input before decision), and Informed (one-way updates). The golden rule: every row must have exactly ONE Accountable person.',
      },
      steps: [
        {
          title: { fa: 'قانون یک A (بدون تقسیم پاسخ‌گویی)', en: 'The “Exactly One A” rule' },
          detail: {
            fa: 'وقتی دو نفر هم‌زمان Accountable باشند یا هیچ‌کس نباشد، در بحران هرکس منتظر دیگری می‌ماند و کار زمین می‌ماند.',
            en: 'Two Accountables equals zero Accountables—single ownership ensures crisp decisions.',
          },
        },
        {
          title: { fa: 'تفاوت C و I برای سرعت تصمیم', en: 'Separate Consulted from Informed' },
          detail: {
            fa: 'اگر همه را در گروه C بگذارید پروژه در جلسات اجماع قفل می‌شود؛ بیشتر ذی‌نفعان فقط نیاز دارند در گروه I مطلع شوند.',
            en: 'Over-assigning Consulted creates decision paralysis; keep C lean and inform everyone else asynchronously.',
          },
        },
        {
          title: { fa: 'کشف گلوگاه انسانی در ستون‌ها', en: 'Audit columns for overloaded leaders' },
          detail: {
            fa: 'اگر یک مدیر در ۱۵ ردیف هم‌زمان A و R است، خودش به گلوگاه کل پروژه تبدیل شده و باید بخشی را تفویض کند.',
            en: 'Scan vertically—if one person holds A and R on every row, they have become the org’s bottleneck.',
          },
        },
      ],
      vocab: ['RACI Matrix', 'Delegation & Autonomy', 'Stakeholder Management'],
    },

    /* ── Mid (5) ── */
    {
      id: 'biz-ops-06',
      difficulty: 'mid',
      question: {
        fa: '«اثر شلاقی» (Bullwhip Effect) در زنجیرهٔ تأمین چیست و چگونه نوسان کوچک مصرف‌کننده به بحران کارخانه تبدیل می‌شود؟',
        en: 'What is the Bullwhip Effect in supply chains, and how does a tiny retail wobble trigger a factory crisis?',
      },
      tags: ['Bullwhip Effect', 'Safety Stock', 'Just-in-Time (JIT)'],
      quickAnswer: {
        fa: 'وقتی هر حلقهٔ زنجیره (فروشگاه ← عمده‌فروش ← توزیع‌کننده ← کارخانه) فقط سفارش حلقهٔ قبلی را می‌بیند نه تقاضای واقعی مصرف‌کننده را، به‌دلیل سفارش‌گذاری دسته‌ای، تخفیف‌های دوره‌ای و ترس از کمبود، هر مرحله حاشیهٔ اطمینان اضافه می‌کند و یک تغییر ۵٪ خرده‌فروشی به نوسان ۵۰٪+ در کارخانه تبدیل می‌شود.',
        en: 'When each tier (retail → distributor → factory) reacts only to upstream orders instead of real consumer demand—compounded by batch ordering, price promos, and shortage panic—a 5% retail blip amplifies into 50%+ factory swings.',
      },
      steps: [
        {
          title: { fa: 'چهار عامل اصلی اثر شلاقی', en: 'Four classic bullwhip drivers' },
          detail: {
            fa: 'به‌روزرسانی نادرست پیش‌بینی تقاضا، سفارش‌گذاری در دسته‌های بزرگ (Order Batching)، نوسان قیمت/تخفیف، و سهمیه‌بندی ترس‌آلود (Shortage Gaming).',
            en: 'Demand-forecast distortion, order batching, promotional price swings, and panic over-ordering during shortages.',
          },
        },
        {
          title: { fa: 'درمان اصلی: اشتراک‌گذاری دادهٔ فروش (POS)', en: 'Cure #1: Share real-time POS data' },
          detail: {
            fa: 'اگر کارخانه و توزیع‌کننده فروش واقعی صندوق فروشگاه را لحظه‌ای ببینند، دیگر با سفارش‌های تحریف‌شده فریب نمی‌خورند.',
            en: 'Giving upstream suppliers direct visibility into real retail point-of-sale data strips out signal amplification.',
          },
        },
        {
          title: { fa: 'کوتاه‌کردن Lead Time و قیمت‌گذاری باثبات', en: 'Shrink lead times & steady pricing' },
          detail: {
            fa: 'تحویل‌های کوچک‌تر و مکررتر، سیاست «قیمت منصفانهٔ همیشگی» (EDLP) و مدیریت موجودی توسط تأمین‌کننده (VMI) شلاق را مهار می‌کند.',
            en: 'Frequent small replenishments, everyday low pricing, and Vendor-Managed Inventory (VMI) flatten swings.',
          },
        },
      ],
      vocab: ['Bullwhip Effect', 'Safety Stock', 'Just-in-Time (JIT)', 'Heijunka'],
      visual: 'supply-chain-bullwhip',
    },
    {
      id: 'biz-ops-07',
      difficulty: 'mid',
      question: {
        fa: 'نظریهٔ محدودیت‌ها (Theory of Constraints) چیست و چرا بهبود هر بخشی جز گلوگاه، در واقع اتلاف است؟',
        en: 'What is the Theory of Constraints (TOC), and why is optimizing a non-bottleneck step actually wasteful?',
      },
      tags: ['Theory of Constraints (TOC)', 'Throughput', 'Lean Management'],
      quickAnswer: {
        fa: 'طبق TOC، خروجی کل یک سیستم دقیقاً برابر با ظرفیت کندترین حلقه (گلوگاه) آن است. اگر مراحل قبل از گلوگاه را سریع‌تر کنید، فقط صف و موجودی نیمه‌ساخته پشت گلوگاه انباشته می‌کنید بدون اینکه حتی یک محصول بیشتر به مشتری برسد.',
        en: 'TOC proves a system’s total throughput is governed strictly by its slowest link (the constraint). Speeding up steps ahead of the bottleneck only piles up excess WIP inventory without delivering a single extra unit to customers.',
      },
      steps: [
        {
          title: { fa: 'پنج گام تمرکز TOC', en: 'The Five Focusing Steps' },
          detail: {
            fa: '۱) گلوگاه را پیدا کن، ۲) حداکثر بهره‌برداری از ظرفیت فعلی‌اش، ۳) کل سیستم را تابع ریتم گلوگاه کن، ۴) ظرفیت گلوگاه را ارتقا بده، ۵) دوباره از گام ۱ تکرار کن.',
            en: '1) Identify the constraint, 2) Exploit its existing capacity, 3) Subordinate everything else to it, 4) Elevate it, 5) Repeat.',
          },
        },
        {
          title: { fa: 'ارزش یک ساعت در گلوگاه', en: 'An hour lost at the bottleneck' },
          detail: {
            fa: 'یک ساعت توقف در گلوگاه یعنی یک ساعت ازدست‌رفتن کل کارخانه یا کل تیم نرم‌افزاری؛ یک ساعت صرفه‌جویی در غیرگلوگاه سراب است.',
            en: 'An hour lost at the bottleneck is an hour lost for the entire system; saving an hour at a non-bottleneck is a mirage.',
          },
        },
        {
          title: { fa: 'مثال عملی در تیم نرم‌افزار', en: 'Software team example' },
          detail: {
            fa: 'اگر بازبینی کد (Code Review) یا تست QA گلوگاه است، استخدام برنامه‌نویس بیشتر فقط صف PRهای معطل را بزرگ‌تر می‌کند.',
            en: 'If QA testing or code review is the constraint, adding more coders only bloats the waiting PR queue.',
          },
        },
      ],
      vocab: ['Theory of Constraints (TOC)', 'Throughput', 'Lean Management'],
      visual: 'supply-chain-bullwhip',
    },
    {
      id: 'biz-ops-08',
      difficulty: 'mid',
      question: {
        fa: 'تفاوت Just-in-Time (تولید به‌موقع) و Safety Stock (موجودی اطمینان) چیست و بحران‌های زنجیرهٔ تأمین چه درسی دربارهٔ تعادل این دو داد؟',
        en: 'How do Just-in-Time (JIT) and Safety Stock trade off against each other, and what did recent supply shocks teach us?',
      },
      tags: ['Just-in-Time (JIT)', 'Safety Stock', 'Risk Register'],
      quickAnswer: {
        fa: 'JIT موجودی انبار و سرمایهٔ قفل‌شده را به حداقل می‌رساند و در شرایط پایدار کارایی فوق‌العاده‌ای دارد؛ اما در برابر شوک‌های ناگهانی (همه‌گیری، بسته شدن کانال سوئز، کمبود چیپ) شکننده است. رویکرد مدرن، ترکیب JIT برای قطعات استاندارد با «موجودی اطمینان استراتژیک» (Just-in-Case) و تأمین‌کنندهٔ دوم برای گلوگاه‌هاست.',
        en: 'JIT slashes warehouse costs and exposes defects in stable conditions, but breaks under sudden shocks (pandemics, port closures, chip shortages). Modern resilience keeps JIT on abundant parts while holding strategic Safety Stock and dual-sourcing critical bottlenecks.',
      },
      steps: [
        {
          title: { fa: 'تفکیک کالاهای حیاتی از معمولی', en: 'Segment critical vs commodity items' },
          detail: {
            fa: 'قطعه‌ای ۱ دلاری (مثل یک میکروکنترلر) می‌تواند خط تولید خودروی ۵۰ هزار دلاری را بخواباند؛ برای چنین اقلامی ذخیرهٔ اطمینان بسیار ارزان‌تر از توقف خط است.',
            en: 'A $1 microcontroller can halt a $50,000 car line—buffer stock on single-source critical items pays for itself immediately.',
          },
        },
        {
          title: { fa: 'عوامل محاسبهٔ موجودی اطمینان', en: 'Sizing Safety Stock mathematically' },
          detail: {
            fa: 'میزان ذخیره به سه عامل وابسته است: نوسان تقاضای مشتری، نوسان زمان تحویل تأمین‌کننده و سطح خدمت هدف (مثلاً ۹۸٪ موجودی).',
            en: 'Safety stock depends on demand volatility, supplier lead-time variance, and target service level (e.g., 98% fill rate).',
          },
        },
        {
          title: { fa: 'تنوع جغرافیایی و نزدیک‌سپاری', en: 'Dual-sourcing & nearshoring' },
          detail: {
            fa: 'اضافه‌کردن تأمین‌کنندهٔ دوم در منطقهٔ نزدیک‌تر (Nearshoring) انعطاف را بدون دو برابر کردن انبارداری بالا می‌برد.',
            en: 'Qualifying a secondary regional supplier cuts tail risk far more efficiently than hoarding massive stock.',
          },
        },
      ],
      vocab: ['Just-in-Time (JIT)', 'Safety Stock', 'Outsourcing vs Nearshoring', 'Risk Register'],
    },
    {
      id: 'biz-ops-09',
      difficulty: 'mid',
      question: {
        fa: '«کالبدشکافی بدون سرزنش» (Blameless Postmortem) و تحلیل «پنج چرا» (5 Whys) چگونه باعث می‌شوند خطاهای عملیاتی تکرار نشوند؟',
        en: 'How do Blameless Postmortems and 5 Whys Root Cause Analysis prevent recurring operational failures?',
      },
      tags: ['Incident Postmortem', 'Root Cause Analysis (5 Whys)', 'Poka-Yoke'],
      quickAnswer: {
        fa: 'اگر پس از یک حادثه دنبال مقصر انسانی بگردید، کارکنان از ترس، اشتباهات را پنهان می‌کنند و علت سیستمی دست‌نخورده می‌ماند. کالبدشکافی بدون سرزنش فرض می‌کند افراد با حسن نیت در یک سیستم دارای نقص عمل کرده‌اند و با «۵ چرا» و خطاناپذیرسازی (Poka-Yoke) سیستم را طوری اصلاح می‌کند که تکرار خطا غیرممکن شود.',
        en: 'Blaming individuals drives mistakes underground while leaving broken systems intact. A blameless postmortem assumes well-intentioned people acted inside flawed guardrails, using 5 Whys to install Poka-Yoke safeguards so the error cannot repeat.',
      },
      steps: [
        {
          title: { fa: 'ثبت خط زمانی عینی', en: 'Build an objective timeline' },
          detail: {
            fa: 'دقیقاً چه اتفاقی افتاد، چه زمانی کشف شد، چه اقداماتی انجام گرفت و اثر واقعی روی مشتری (SLA) چه بود.',
            en: 'Document exact timestamps of trigger, detection, mitigation, and customer SLA impact without accusatory language.',
          },
        },
        {
          title: { fa: 'حفر لایه‌های علت با ۵ چرا', en: 'Dig past “human error” with 5 Whys' },
          detail: {
            fa: '«اپراتور دکمهٔ اشتباه زد» هرگز علت ریشه‌ای نیست—بپرسید چرا سیستم اجازه داد یک کلیک بدون تأیید دوم دیتابیس تولید را پاک کند؟',
            en: '“Someone ran the wrong command” is never a root cause—ask why the system lacked a safeguard against it.',
          },
        },
        {
          title: { fa: 'اقدامات اصلاحی با مالک و تاریخ', en: 'Action items with owners and Poka-Yoke' },
          detail: {
            fa: 'خروجی جلسه باید اقدامات فنی و فرآیندی مشخص (چک‌لیست خودکار، محدودیت دسترسی، هشدار زودهنگام) با مسئول مشخص باشد.',
            en: 'Close every postmortem with concrete automated safeguards, assigned owners, and due dates.',
          },
        },
      ],
      vocab: ['Incident Postmortem', 'Root Cause Analysis (5 Whys)', 'Poka-Yoke', 'Psychological Safety'],
    },
    {
      id: 'biz-ops-10',
      difficulty: 'mid',
      question: {
        fa: '«مسیر بحرانی» (Critical Path Method) در مدیریت پروژه چیست و چرا تأخیر در هر کاری پروژه را عقب نمی‌اندازد؟',
        en: 'What is the Critical Path Method (CPM), and why do some task delays not delay the final project date?',
      },
      tags: ['Critical Path Method (CPM)', 'Gantt Chart'],
      quickAnswer: {
        fa: 'مسیر بحرانی طولانی‌ترین زنجیرهٔ کارهای وابسته به هم از شروع تا پایان پروژه است که «شناوری» (Float/Slack) آن صفر است. هر یک روز تأخیر روی مسیر بحرانی، کل پروژه را دقیقاً یک روز عقب می‌اندازد؛ اما کارهای خارج از مسیر بحرانی شناوری دارند و تا سقف شناوری‌شان تأخیرشان پروژه را متوقف نمی‌کند.',
        en: 'The Critical Path is the longest chain of dependent tasks with zero float (slack). Every 1-day slip on the critical path pushes the project finish date by 1 day, whereas off-path tasks have float you can absorb—or borrow resources from.',
      },
      steps: [
        {
          title: { fa: 'ترسیم وابستگی‌ها پیش از تاریخ‌گذاری', en: 'Map task dependencies first' },
          detail: {
            fa: 'مشخص کنید کدام کارها باید پشت سر هم انجام شوند (مثلاً مجوز ← ساخت ← بازرسی) و کدام‌ها موازی اجرا می‌شوند.',
            en: 'Identify hard sequential dependencies versus parallel streams before estimating finish dates.',
          },
        },
        {
          title: { fa: 'شناسایی مسیر با شناوری صفر', en: 'Find the zero-float chain' },
          detail: {
            fa: 'به‌جای فشار روی همهٔ تیم‌ها، مدیر پروژه بیشترین انرژی، ریسک‌پذیری و منابع کمکی را دقیقاً روی کارهای مسیر بحرانی متمرکز می‌کند.',
            en: 'Focus escalation, overtime, or fast-tracking exclusively on critical-path tasks—expediting off-path work yields zero speedup.',
          },
        },
        {
          title: { fa: 'پایش تغییر مسیر بحرانی', en: 'Watch near-critical paths' },
          detail: {
            fa: 'اگر کار خارج از مسیر بحرانی بیش از شناوری‌اش تأخیر کند، خودش به مسیر بحرانی جدید تبدیل می‌شود.',
            en: 'Re-evaluate weekly, because a big delay on a near-critical branch can quietly create a new critical path.',
          },
        },
      ],
      vocab: ['Critical Path Method (CPM)', 'Gantt Chart', 'Waterfall Model'],
    },

    /* ── Senior (5) ── */
    {
      id: 'biz-ops-11',
      difficulty: 'senior',
      question: {
        fa: 'تفاوت «شش سیگما» (Six Sigma) و «مدیریت ناب» (Lean) چیست و چه زمانی هرکدام می‌تواند به سازمان آسیب بزند اگر اشتباه به کار رود؟',
        en: 'How do Six Sigma and Lean differ, and when can either backfire if applied in the wrong context?',
      },
      tags: ['Six Sigma', 'Lean Management', 'Kaizen'],
      quickAnswer: {
        fa: 'Lean بر حذف اتلاف و افزایش سرعت جریان تمرکز دارد؛ Six Sigma بر حذف «واریانس و نوسان» برای رسیدن به کیفیت تقریباً بی‌نقص (۳٫۴ خطا در میلیون) تمرکز می‌کند. اعمال Six Sigma روی کشف محصول یا استارتاپِ پیش از PMF فاجعه‌بار است چون خلاقیت و سرعت آزمایش را با بوروکراسی آماری خفه می‌کند.',
        en: 'Lean eliminates waste to accelerate flow; Six Sigma eliminates variance to reach near-zero defects (3.4 per million). Applying Six Sigma to early product discovery or creative R&D backfires by smothering experimentation in statistical bureaucracy.',
      },
      steps: [
        {
          title: { fa: 'قلمرو ایده‌آل Six Sigma', en: 'Where Six Sigma shines' },
          detail: {
            fa: 'فرآیندهای تکراری با حجم بالا و هزینهٔ خطای سنگین (تولید تجهیزات پزشکی، نیمه‌رسانا، تسویهٔ بانکی، لجستیک فرودگاهی).',
            en: 'High-volume repeatable processes where variance is costly or dangerous (medical devices, semiconductors, payments).',
          },
        },
        {
          title: { fa: 'قلمرو ایده‌آل Lean و Kaizen', en: 'Where Lean shines' },
          detail: {
            fa: 'کوتاه‌کردن زمان انتظار، کوچک‌کردن دسته‌های کاری و حذف کارهای بدون ارزش برای مشتری در تولید، خدمات و نرم‌افزار.',
            en: 'Shrinking queues, batch sizes, and handoff waste across both physical operations and software delivery.',
          },
        },
        {
          title: { fa: 'خطای بریدن «ظرفیت نوآوری» به نام اتلاف', en: 'Don’t confuse slack for learning with waste' },
          detail: {
            fa: 'حذف بیش‌ازحد انعطاف و موجودی ذخیره به نام Lean می‌تواند سازمان را در برابر بحران شکننده و از نوآوری ناتوان کند.',
            en: 'Over-optimizing utilization to 100% leaves zero slack for unexpected spikes or exploratory innovation.',
          },
        },
      ],
      vocab: ['Six Sigma', 'Lean Management', 'Kaizen', 'Value Stream Mapping'],
    },
    {
      id: 'biz-ops-12',
      difficulty: 'senior',
      question: {
        fa: 'چگونه «هم‌راستایی آبشاری OKR» (OKR Cascade) را اجرا کنید که نه دستوری و کند باشد و نه تیم‌ها به سمت‌های متضاد بروند؟',
        en: 'How do you run OKR alignment across a growing company without slow top-down cascading or misaligned silos?',
      },
      tags: ['OKR (Objectives & Key Results)', 'Cross-Functional Team'],
      quickAnswer: {
        fa: 'به‌جای آبشار سخت‌گیرانهٔ از بالا به پایین (که ماه‌ها طول می‌کشد و مالکیت تیم‌ها را می‌کشد)، از هم‌راستایی دوطرفه استفاده کنید: مدیریت ۳ تا ۴ هدف کلان شرکت را اعلام می‌کند، سپس تیم‌ها خودشان OKRهایی پیشنهاد می‌دهند که نشان دهد چطور به اهداف شرکت کمک می‌کنند و وابستگی‌های میان‌تیمی در یک جلسهٔ هم‌ترازی حل می‌شود.',
        en: 'Replace slow rigid top-down cascading with bi-directional alignment: leadership publishes 3–4 company-level Objectives, then teams draft ~60% bottom-up OKRs linking to them, resolving cross-team dependencies in a shared alignment review.',
      },
      steps: [
        {
          title: { fa: 'انتشار زودهنگام جهت‌گیری کلان', en: 'Publish company priorities early' },
          detail: {
            fa: 'دو تا سه هفته پیش از شروع فصل، اهداف سطح شرکت روشن شوند تا تیم‌ها در خلأ برنامه‌ریزی نکنند.',
            en: 'Share company-level objectives 2–3 weeks before quarter start so teams have clear strategic context.',
          },
        },
        {
          title: { fa: 'تألیف تیمی بر پایهٔ پیامد (Outcome)', en: 'Teams author outcome KRs' },
          detail: {
            fa: 'وقتی خود تیم نتایج کلیدی را تدوین می‌کند، هم راه‌حل‌های هوشمندانه‌تر می‌آورد و هم تعهد واقعی به اجرا دارد.',
            en: 'Teams closest to customers spot the highest-leverage KRs and feel genuine ownership over hitting them.',
          },
        },
        {
          title: { fa: 'مرور میانی فصل و شفافیت وابستگی‌ها', en: 'Run mid-quarter check-ins' },
          detail: {
            fa: 'OKR سندِ «بنویس و فراموش کن» نیست؛ بازبینی دوهفته‌ای امتیاز اطمینان (سبز/زرد/قرمز) موانع را خیلی زود آشکار می‌کند.',
            en: 'Review confidence ratings bi-weekly to unblock cross-team dependencies before week 11.',
          },
        },
      ],
      vocab: ['OKR (Objectives & Key Results)', 'Cross-Functional Team', 'Single-Threaded Leader'],
      visual: 'okr-cascade-alignment',
    },
    {
      id: 'biz-ops-13',
      difficulty: 'senior',
      question: {
        fa: 'چرا «ترازسازی تولید» (Heijunka) در عملیات مهم است و چه مشکلی را در تیم‌های فروش و لجستیک حل می‌کند؟',
        en: 'Why does Heijunka (production leveling) matter in operations, and what dysfunction does it fix?',
      },
      tags: ['Heijunka', 'Bullwhip Effect', 'Lean Management'],
      quickAnswer: {
        fa: 'سندرم «هجوم پایان ماه یا پایان فصل» (فروش‌های انبوه روزهای آخر با تخفیف) باعث اضافه‌کاری شدید، افت کیفیت، خطای ارسال و بعد بیکاری هفتهٔ اول ماه بعد می‌شود. Heijunka جریان کار و سفارش را در طول هفته و ماه یکنواخت می‌کند تا بدون فرسودگی، هم بهره‌وری و هم کیفیت بالا بماند.',
        en: 'Quarter-end hockey-stick spikes overload fulfillment, trigger overtime errors, and leave idle capacity the next month. Heijunka levels volume and product mix evenly over time, eliminating Mura (unevenness) and Muri (overburden).',
      },
      steps: [
        {
          title: { fa: 'سه دشمن مدیریت ناب: اتلاف، ناهمواری، فشار بیش‌ازحد', en: 'Muda, Mura, and Muri' },
          detail: {
            fa: 'ناهمواری تقاضا (Mura) مستقیم فشار فرسایشی (Muri) و اتلاف (Muda) تولید می‌کند؛ یکنواخت‌سازی ریشهٔ هر سه را می‌زند.',
            en: 'Unevenness (Mura) drives overburden (Muri) and defects (Muda); smoothing flow fixes all three.',
          },
        },
        {
          title: { fa: 'تولید ترکیبی کوچک به‌جای دسته‌های غول‌پیکر', en: 'Small mixed batches beat giant runs' },
          detail: {
            fa: 'به‌جای تولید هزار عدد مدل A در هفتهٔ اول و هزار عدد مدل B در هفتهٔ دوم، هر روز ترکیب متعادلی از هر دو تولید می‌شود تا به تقاضای واقعی نزدیک بماند.',
            en: 'Producing small daily mixes (A-B-A-C) instead of huge mono-batches slashes inventory and reacts faster to shifts.',
          },
        },
        {
          title: { fa: 'کاربرد در عملیات نرم‌افزار و فروش', en: 'Leveling beyond factories' },
          detail: {
            fa: 'انتشارهای کوچک روزانه (CI/CD) و مشوق‌های فروش ماهانه/هفتگی به‌جای فشار صرفاً آخر فصل، شکل مدرن Heijunka هستند.',
            en: 'Daily small software deploys and steady weekly sales cadence are modern expressions of Heijunka.',
          },
        },
      ],
      vocab: ['Heijunka', 'Lean Management', 'Bullwhip Effect'],
      visual: 'supply-chain-bullwhip',
    },
    {
      id: 'biz-ops-14',
      difficulty: 'senior',
      question: {
        fa: 'تفاوت «تعریف اتمام» (Definition of Done) با «معیارهای پذیرش» (Acceptance Criteria) چیست و چرا نداشتن DoD بدهی پنهان تولید می‌کند؟',
        en: 'What is the difference between Definition of Done (DoD) and Acceptance Criteria, and why does a weak DoD create hidden debt?',
      },
      tags: ['Definition of Done (DoD)', 'Velocity', 'Scrum'],
      quickAnswer: {
        fa: 'معیارهای پذیرش مخصوص یک داستان کاربری مشخص هستند (مثلاً «کاربر بتواند با ایمیل رمز را بازیابی کند»)؛ اما Definition of Done استاندارد کیفیت مشترک کل تیم برای هر کاری است (تست خودکار، بازبینی کد، امنیت، مستندسازی، مانیتورینگ). بدون DoD، کارهای «۹۰٪ تمام‌شده» به اسم Velocity بالا جمع می‌شوند و کل محصول را شکننده می‌کنند.',
        en: 'Acceptance Criteria are unique to a single user story, while Definition of Done is the team’s universal quality bar for every increment (tests, review, telemetry, docs, deployability). Without a strict DoD, “90%-done” work inflates Velocity while piling up hidden rework.',
      },
      steps: [
        {
          title: { fa: 'جلوگیری از توهم سرعت (Velocity)', en: 'Stop Velocity inflation' },
          detail: {
            fa: 'اگر تیم تست و مستندسازی را به اسپرینت بعد موکول کند، سرعت اسمی بالا می‌رود اما زمان واقعی تحویل پایدار سقوط می‌کند.',
            en: 'Deferring testing or observability makes sprint Velocity look high while silently wrecking real release speed.',
          },
        },
        {
          title: { fa: 'تکامل تدریجی DoD', en: 'Strengthen DoD as maturity grows' },
          detail: {
            fa: 'در جلسات بازنگری (Retrospective) هر زمان باگی به تولید درز کرد، چک مرتبط با آن را به DoD اضافه کنید.',
            en: 'Whenever an escaped defect appears in a retrospective, tighten the shared DoD to catch it earlier.',
          },
        },
        {
          title: { fa: 'هم‌راستایی با SLA عملیات', en: 'Connect DoD to production SLAs' },
          detail: {
            fa: 'هیچ ویژگی‌ای بدون هشداردهی (Alerting)، برنامهٔ بازگشت (Rollback) و رعایت SLA واقعاً «تمام‌شده» نیست.',
            en: 'Include rollback readiness, alerts, and SLA compliance directly in the engineering DoD.',
          },
        },
      ],
      vocab: ['Definition of Done (DoD)', 'Velocity', 'Service Level Agreement (SLA)'],
    },
    {
      id: 'biz-ops-15',
      difficulty: 'senior',
      question: {
        fa: 'چگونه «مدیریت تغییر سازمانی» (Change Management) را در یک تحول بزرگ (مثل مهاجرت ERP یا تغییر ساختار فروش) اجرا می‌کنید که تیم‌ها مقاومت و کارشکنی نکنند؟',
        en: 'How do you lead Change Management during a major operational shift (e.g., ERP rollout or sales re-org) so adoption actually sticks?',
      },
      tags: ['Change Management', 'Standard Operating Procedure (SOP)', 'Stakeholder Management'],
      quickAnswer: {
        fa: 'بیشتر پروژه‌های تحول نه به‌خاطر نقص فناوری، بلکه به‌دلیل نادیده‌گرفتن انگیزه و عادت انسان‌ها شکست می‌خورند. اجرای موفق نیازمند بیان شفاف «چرایی»، مشارکت‌دادن کاربران خط مقدم در طراحی، ساخت بردهای سریع (Quick Wins)، بازطراحی انگیزه‌ها و پشتیبانی حین گذار است.',
        en: 'Most transformations fail on human adoption, not software. Durable change requires a clear “why,” frontline co-design, visible early quick wins, realigned incentives, crisp SOPs, and active coaching through the messy transition dip.',
      },
      steps: [
        {
          title: { fa: 'ائتلاف حامیان و پاسخ به «برای من چه سودی دارد؟»', en: 'Build a coalition & answer WIIFM' },
          detail: {
            fa: 'تا وقتی کارمند خط مقدم نداند ابزار جدید کدام کار تکراری آزاردهنده‌اش را کم می‌کند، از روی عادت به اکسل قدیمی برمی‌گردد.',
            en: 'Frontline staff adopt new systems when they feel immediate relief from painful daily friction—not executive mandates.',
          },
        },
        {
          title: { fa: 'اجرای پایلوت و ساخت قهرمانان داخلی', en: 'Pilot with one team and broadcast wins' },
          detail: {
            fa: 'به‌جای تحمیل هم‌زمان به کل سازمان، با یک واحد داوطلب شروع کنید، مشکلات SOP را رفع کنید و موفقیتشان را نمایش دهید.',
            en: 'Start with an eager pilot group, refine SOPs based on real snags, and let peer champions evangelize.',
          },
        },
        {
          title: { fa: 'هم‌راستاسازی شاخص‌ها و بستن راه بازگشت قدیمی', en: 'Realign incentives & retire legacy habits' },
          detail: {
            fa: 'تا وقتی سیستم قدیمی موازی باز است و پاداش بر اساس KPI قدیم داده می‌شود، تغییر هرگز نهادینه نخواهد شد.',
            en: 'Update KPIs and thoughtfully sunset the legacy workflow once the new process proves stable.',
          },
        },
      ],
      vocab: ['Change Management', 'Standard Operating Procedure (SOP)', 'Stakeholder Management'],
    },
  ],
};
