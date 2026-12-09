/**
 * DATA FILE — Business Glossary: Operations, Lean Supply Chain & Agile Execution (36 terms).
 * Consumed by: src/data/business/glossary/index.ts
 */
import type { GlossaryTerm } from "../../schema";

export const opsAgileTerms: GlossaryTerm[] = [
  {
    term: "Lean Management",
    fa: "مدیریت ناب (Lean)",
    category: "operations-supply",
    definition: {
      fa: "فلسفهٔ عملیاتی برگرفته از سیستم تولید تویوتا که بر دو ستون استوار است: حذف مستمر هرگونه اتلاف (Muda — انتظار، انبار اضافی، دوباره-کاری) و احترام به یادگیری افراد خط مقدم.",
      en: "The Toyota-born operational philosophy focused on maximizing customer value by systematically eliminating waste (waiting, defects, excess inventory) while empowering frontline teams.",
    },
    analogy: {
      fa: "مثل آشپزخانهٔ فوق‌منظم که نه مواد اولیه در آن فاسد می‌شود و نه آشپز بیست قدم اضافه برای برداشتن نمک راه می‌رود.",
      en: "Like a spotless workshop where every tool sits within arm's reach and zero raw material spoils in storage.",
    },
    inConversation: {
      fa: "«مدیریت ناب به معنی صرفاً تعدیل نیرو نیست؛ یعنی حذف گلوگاه‌ها و کارهای بی‌ارزشی که وقت تیم را می‌بلعند.»",
      en: "“Lean isn't blind cost-cutting—it's stripping away friction and rework so value flows smoothly.”",
    },
    related: ["Kaizen", "Value Stream Mapping", "Just-in-Time (JIT)"],
  },
  {
    term: "Kaizen",
    fa: "کایزن (بهبود مستمر روزانه)",
    category: "operations-supply",
    definition: {
      fa: "واژهٔ ژاپنی به معنای «تغییر برای بهتر شدن»: فرهنگ اعمال اصلاحات کوچک، کم‌هزینه و مداوم توسط همهٔ اعضای سازمان در هر هفته، به‌جای انتظار برای انقلاب‌های پرریسک چندساله.",
      en: "Japanese for 'change for the better'—a culture where everyone makes small, low-risk daily process improvements that compound dramatically over time.",
    },
    analogy: {
      fa: "بهتر کردن فقط ۱ درصد از یک فرایند در هر هفته، در پایان سال تحولی شگرف بدون شوک به تیم ایجاد می‌کند.",
      en: "Fixing one tiny pebble in your shoe every day beats waiting five years for a total overhaul.",
    },
    inConversation: {
      fa: "«در جلسات کایزن هفتگی، خودِ اپراتورهای انبار راهکاری دادند که خطای بسته‌بندی را ۶۰ درصد کم کرد.»",
      en: "“Weekly Kaizen huddles let warehouse staff redesign bin labels and slash packing errors by 60%.”",
    },
    related: ["Lean Management", "Poka-Yoke", "Retrospective"],
  },
  {
    term: "Theory of Constraints (TOC)",
    fa: "تئوری محدودیت‌ها (گلوگاه)",
    category: "operations-supply",
    definition: {
      fa: "اصل الی گلدرات: خروجی کل هر سیستم پیچیده صرفاً توسط یک نقطهٔ تنگ‌ترین مسیر (گلوگاه / Bottleneck) محدود می‌شود؛ بهبود هر بخش غیرگلوگاهی یک توهم است و خروجی کل را زیاد نمی‌کند.",
      en: "Eliyahu Goldratt's principle that every complex system's throughput is governed by its single tightest bottleneck—optimizing non-bottlenecks only piles up inventory.",
    },
    spotlight: "niche",
    analogy: {
      fa: "در یک کاروان کوهنوردی، سرعت کل گروه برابر سرعت کندترین نفر است؛ سریع‌تر دویدن نفر اول فقط فاصله و آشوب ایجاد می‌کند.",
      en: "A hiking troop moves only as fast as its slowest hiker—speeding up the front just stretches the line.",
    },
    inConversation: {
      fa: "«بر اساس تئوری محدودیت‌ها، استخدام سه برنامه‌نویس جدید بی‌فایده بود چون گلوگاه واقعی ما صف تایید QA بود.»",
      en: "“Under Theory of Constraints, hiring more coders didn't raise output because QA review was the bottleneck.”",
    },
    related: ["Throughput", "Work in Progress (WIP) Limit", "Value Stream Mapping"],
  },
  {
    term: "Bullwhip Effect",
    fa: "اثر شلاق چرمی در زنجیرهٔ تأمین",
    category: "operations-supply",
    definition: {
      fa: "پدیده‌ای که در آن یک نوسان کوچک ۵ درصدی در تقاضای مصرف‌کنندهٔ نهایی، به‌دلیل تأخیر اطلاعات و سفارش‌گذاری دسته‌ای، در سطح عمده‌فروش، کارخانه و تأمین‌کنندهٔ مواد اولیه به بحران ۵۰ درصدی کمبود یا انباشت انبار تبدیل می‌شود.",
      en: "The supply-chain amplification phenomenon where a tiny 5% retail demand wobble snowballs into 50%+ swings in factory orders and warehouse overstock upstream.",
    },
    spotlight: "niche",
    analogy: {
      fa: "تکان کوچک مچ دست در دستهٔ شلاق، در نوک شلاق به موجی عظیم و غیرقابل‌کنترل تبدیل می‌شود.",
      en: "A tiny flick of the wrist at the handle whips into a violent crack at the far tip.",
    },
    inConversation: {
      fa: "«اشتراک‌گذاری لحظه‌ای دادهٔ فروش فروشگاه‌ها با کارخانه، اثر شلاق چرمی و خواب سرمایه در انبار را نصف کرد.»",
      en: "“Sharing live point-of-sale data directly with suppliers tamed our bullwhip inventory swings.”",
    },
    related: ["Safety Stock", "Lead Time", "Heijunka"],
  },
  {
    term: "Just-in-Time (JIT)",
    fa: "تولید به‌هنگام (Just-in-Time)",
    category: "operations-supply",
    definition: {
      fa: "رویکردی که قطعات و کالاها دقیقاً زمانی و به مقداری تولید یا تحویل می‌شوند که در مرحلهٔ بعدی نیاز است تا هزینهٔ انبارداری و ضایعات به حداقل برسد—هرچند در شوک‌های جهانی نیازمند توازن با ذخیرهٔ احتیاطی است.",
      en: "Producing or delivering materials exactly when needed in the exact quantity required to minimize warehouse bloat—requiring careful resilience buffers against global disruptions.",
    },
    analogy: {
      fa: "مثل نانوایی که آرد را هر صبح تازه به اندازهٔ پخت همان روز می‌گیرد به‌جای انبارکردن ۱۰ تن آرد در زیرزمین.",
      en: "Receiving fresh produce every morning rather than paying to refrigerate a month's supply.",
    },
    inConversation: {
      fa: "«بحران تراشه نشان داد Just-in-Time خالص بدون Safety Stock در قطعات حیاتی بسیار آسیب‌پذیر است.»",
      en: "“The chip shortage taught factories to pair JIT with strategic safety stock on single-source parts.”",
    },
    related: ["Safety Stock", "Lean Management", "Bullwhip Effect"],
  },
  {
    term: "Safety Stock",
    fa: "موجودی اطمینان (ذخیرهٔ احتیاطی)",
    category: "operations-supply",
    definition: {
      fa: "مقدار مشخصی کالای اضافی که در انبار نگهداری می‌شود تا در صورت جهش غیرمنتظرهٔ فروش یا تأخیر تأمین‌کننده، خط تولید متوقف نشود و مشتری با «ناموجود» مواجه نگردد.",
      en: "Buffer inventory held above expected demand to prevent stockouts when customer orders spike or supplier shipments arrive late.",
    },
    analogy: {
      fa: "مثل لاستیک زاپاس در صندوق خودرو: در روز عادی اضافی به نظر می‌رسد اما روز پنچری سفر را نجات می‌دهد.",
      en: "Like a spare tire in the trunk—dead weight on smooth roads, priceless the moment a tire blows.",
    },
    inConversation: {
      fa: "«مقدار Safety Stock را بر اساس انحراف معیار فروش و تغییرات Lead Time تأمین‌کننده محاسبه می‌کنیم.»",
      en: "“We size safety stock dynamically from demand volatility and supplier lead-time variance.”",
    },
    related: ["Just-in-Time (JIT)", "Lead Time", "Bullwhip Effect"],
  },
  {
    term: "Lead Time",
    fa: "زمان تدارک / تحویل کل (Lead Time)",
    category: "operations-supply",
    definition: {
      fa: "کل مدت‌زمانی که از لحظهٔ ثبت سفارش مشتری (یا درخواست ویژگی) تا تحویل نهایی به دست مشتری طول می‌کشد—شامل زمان انتظار در صف به علاوهٔ زمان اجرای واقعی.",
      en: "Total elapsed clock time from the moment a customer order or request enters the queue until final delivery—including all waiting time.",
    },
    analogy: {
      fa: "در رستوران، کل زمان از ثبت سفارش تا آمدن غذا روی میز Lead Time است (مثلاً ۴۰ دقیقه) حتی اگر پخت واقعی فقط ۱۰ دقیقه باشد.",
      en: "From placing your restaurant order to food hitting the table (40 min)—even if actual cooking took 8 minutes.",
    },
    inConversation: {
      fa: "«مشتری Lead Time را حس می‌کند نه فقط Cycle Time را؛ بیشتر تأخیر ما در صف انتظار بین واحدهاست.»",
      en: "“Customers experience total lead time, and 80% of ours was pure queue wait between handoffs.”",
    },
    related: ["Cycle Time", "Little's Law", "Value Stream Mapping"],
  },
  {
    term: "Cycle Time",
    fa: "زمان چرخهٔ ساخت (Cycle Time)",
    category: "operations-supply",
    definition: {
      fa: "مدت‌زمانی که تیم به‌طور فعال روی یک کار یا کالا از لحظهٔ شروع ساخت تا تکمیل آن کار می‌کند (بدون احتساب زمان خوابیدن در صف قبل از شروع).",
      en: "The active elapsed time from when work genuinely begins on an item until it is finished—excluding pre-start backlog wait.",
    },
    analogy: {
      fa: "زمان واقعی پختن پیتزا در تنور و جعبه‌گذاری آن، پس از اینکه نوبت سفارش شما رسید.",
      en: "Active kitchen time from stretching the dough to boxing the pizza once the ticket is pulled.",
    },
    inConversation: {
      fa: "«محدودکردن کارهای هم‌زمان (WIP) زمان چرخهٔ هر تیکت مهندسی را از ۹ روز به ۳ روز رساند.»",
      en: "“Capping WIP cut our average engineering cycle time from nine days down to three.”",
    },
    related: ["Lead Time", "Throughput", "Work in Progress (WIP) Limit"],
  },
  {
    term: "Throughput",
    fa: "نرخ خروجی (توان عملیاتی)",
    category: "operations-supply",
    definition: {
      fa: "تعداد کارها، سفارش‌ها یا واحدهای کامل‌شده‌ای که در یک بازهٔ زمانی مشخص (مثلاً هر هفته) با موفقیت از سیستم خارج و تحویل مشتری می‌شوند.",
      en: "The count of completed units, orders, or features delivered out of a system per unit of time (e.g., orders/hour or stories/week).",
    },
    analogy: {
      fa: "تعداد خودروهایی که در یک ساعت از عوارضی عبور می‌کنند، نه تعداد خودروهایی که در صف گیر کرده‌اند.",
      en: "Cars exiting a toll plaza per hour—not how many are jammed bumper-to-bumper waiting.",
    },
    inConversation: {
      fa: "«با تمرکز روی Throughput واقعی به‌جای درصد اشغال نیروها، تحویل هفتگی ما ۴۰ درصد بیشتر شد.»",
      en: "“Optimizing for completed throughput instead of 100% individual busyness raised weekly delivery by 40%.”",
    },
    related: ["Little's Law", "Theory of Constraints (TOC)", "Cycle Time"],
  },
  {
    term: "Work in Progress (WIP) Limit",
    fa: "سقف کارهای در جریان (WIP Limit)",
    category: "operations-supply",
    definition: {
      fa: "تعیین حداکثر تعداد مجاز کارهای هم‌زمان در هر ستون کانبان تا تیم پیش از شروع کار جدید، کارهای نیمه‌کاره را تمام کند و هزینهٔ جابه‌جایی ذهن (Context Switching) حذف شود.",
      en: "Capping the maximum number of concurrent active tasks per workflow stage so teams 'stop starting and start finishing' and eliminate multitasking thrash.",
    },
    analogy: {
      fa: "بزرگراهی که با چراغ ورودی تعداد ماشین‌ها را کنترل می‌کند تا ترافیک روان بماند و تبدیل به پارکینگ قفل‌شده نشود.",
      en: "Highway ramp meters limiting how many cars enter at once so traffic flows at 60 mph instead of gridlock.",
    },
    inConversation: {
      fa: "«قانون طلایی WIP Limit ساده است: شروع را متوقف کن و تمام‌کردن را شروع کن.»",
      en: "“Adding a WIP limit of 3 per column forced us to unblock code reviews before grabbing new tickets.”",
    },
    related: ["Kanban", "Little's Law", "Cycle Time"],
  },
  {
    term: "Little's Law",
    fa: "قانون لیتل (رابطهٔ صف، زمان و خروجی)",
    category: "operations-supply",
    definition: {
      fa: "قانون ریاضی بنیادین صف‌ها و عملیات: `میانگین زمان تحویل = تعداد کارهای در جریان (WIP) ÷ نرخ خروجی (Throughput)`. یعنی بدون افزایش ظرفیت، هرچه کار هم‌زمان بیشتر باز کنی، تحویل همهٔ کارها کندتر می‌شود.",
      en: "The universal queueing law: Cycle Time = Work in Progress ÷ Throughput—proving mathematically that overloading WIP slows every single delivery.",
    },
    spotlight: "niche",
    analogy: {
      fa: "اگر قهوه‌فروشی دقیقاً ۱۰ فنجان در ساعت آماده می‌کند و ۲۰ نفر در صف باشند، نفر آخر دقیقاً ۲ ساعت منتظر می‌ماند.",
      en: "If a barista serves 10 cups/hour and 20 orders are in flight, your cup takes 2 hours—math doesn't negotiate.",
    },
    inConversation: {
      fa: "«قانون لیتل توضیح می‌دهد چرا وقتی مدیر هم‌زمان ۱۰ پروژهٔ فوری تعریف می‌کند، هیچ‌کدام به‌موقع تمام نمی‌شود.»",
      en: "“Little's Law proves mathematically why marking ten projects 'P0' slows every single one down.”",
    },
    related: ["Work in Progress (WIP) Limit", "Cycle Time", "Throughput"],
  },
  {
    term: "Six Sigma",
    fa: "شش سیگما (کنترل خطای آماری)",
    category: "operations-supply",
    definition: {
      fa: "روش‌شناسی داده‌محور (با چرخهٔ DMAIC: تعریف، اندازه‌گیری، تحلیل، بهبود، کنترل) برای کاهش نوسان و رساندن خطای فرایند به کمتر از ۳٫۴ نقص در هر یک میلیون فرصت.",
      en: "A statistical quality discipline (DMAIC: Define, Measure, Analyze, Improve, Control) aiming to eliminate variance down to fewer than 3.4 defects per million opportunities.",
    },
    spotlight: "niche",
    analogy: {
      fa: "در هوانوردی یا تولید دارو، ۹۹ درصد دقت فاجعه است؛ شش سیگما یعنی ۹۹٫۹۹۹۶۶ درصد اطمینان تکرارپذیر.",
      en: "In aviation or medical manufacturing, 99% accuracy fails constantly; Six Sigma targets 99.99966% reliability.",
    },
    inConversation: {
      fa: "«ترکیب Lean (سرعت جریان) با Six Sigma (کاهش خطا) پایهٔ عملیات شرکت‌های تولیدی کلاس جهانی است.»",
      en: "“Lean removes waste for speed while Six Sigma shrinks variance for repeatable quality.”",
    },
    related: ["Lean Management", "Poka-Yoke", "Root Cause Analysis (5 Whys)"],
  },
  {
    term: "Poka-Yoke",
    fa: "پوکا-یوکه (طراحی خطاناپذیر)",
    category: "operations-supply",
    definition: {
      fa: "اصطلاح ژاپنی در مدیریت ناب به معنای طراحی فیزیکی یا نرم‌افزاری سیستم طوری که اشتباه انسانی از اساس غیرممکن شود یا بلافاصله قبل از آسیب متوقف گردد.",
      en: "Japanese 'mistake-proofing'—designing physical or digital constraints so human errors become impossible or immediately caught before causing harm.",
    },
    spotlight: "niche",
    analogy: {
      fa: "پریز USB-C که برعکس جا نمی‌رود، یا خودرویی که تا پدال ترمز را فشار ندهی استارت نمی‌خورد.",
      en: "A SIM card with one notched corner so it physically cannot be inserted upside down.",
    },
    inConversation: {
      fa: "«به‌جای توبیخ کارمند برای تایپ اشتباه مبلغ، چک‌کردن خودکار سقف عدد را به‌عنوان Poka-Yoke در فرم گذاشتیم.»",
      en: "“Instead of blaming people for typos, build Poka-Yoke guardrails directly into the workflow.”",
    },
    related: ["Lean Management", "Kaizen", "Incident Postmortem"],
  },
  {
    term: "Heijunka",
    fa: "هیجونکا (هموارسازی بار تولید)",
    category: "operations-supply",
    definition: {
      fa: "تکنیک ناب برای یکنواخت کردن ریتم تولید و حجم کار در طول هفته یا ماه، به‌جای نوسان شدید بین روزهای بیکاری و شب‌های اضافه‌کاری فرساینده (Mura).",
      en: "Lean production leveling—smoothing workload volume and mix evenly across time instead of swinging between idle days and chaotic crunch spikes.",
    },
    spotlight: "niche",
    analogy: {
      fa: "به‌جای دویدن با سرعت دیوانه‌وار در کیلومتر اول و از نفس افتادن در کیلومتر دوم، حفظ ریتم ثابت و پایدار ماراتن.",
      en: "Holding a steady marathon pace instead of sprinting frantically and collapsing from exhaustion.",
    },
    inConversation: {
      fa: "«با اجرای Heijunka روی کمپین‌های تخفیف، فشار ناگهانی روی انبار و پیک‌ها از بین رفت.»",
      en: "“Applying Heijunka smoothed our weekly order flow and cut overtime warehouse errors in half.”",
    },
    related: ["Lean Management", "Bullwhip Effect", "Work in Progress (WIP) Limit"],
  },
  {
    term: "Value Stream Mapping",
    fa: "نگاشت جریان ارزش (VSM)",
    category: "operations-supply",
    definition: {
      fa: "ترسیم کامل تمام گام‌های انتقال یک سفارش یا محصول از ورود تا تحویل، همراه با تفکیک دقیق «زمان خلق ارزش واقعی» در برابر «زمان انتظار و اتلاف».",
      en: "Visualizing every step from customer request to delivery while separating active value-adding time from hidden waiting, handoffs, and rework.",
    },
    analogy: {
      fa: "مثل عکس اشعهٔ ایکس از کل فرایند شرکت که نشان می‌دهد ۹۰ درصد زمان یک سفارش در انتظار امضا خوابیده است.",
      en: "An X-ray of your process exposing that a 10-day approval really only takes 25 minutes of actual work.",
    },
    inConversation: {
      fa: "«در کارگاه Value Stream Mapping دیدیم تحویل قرارداد ۴ مرحلهٔ کپی‌کردن دستی بین دو نرم‌افزار داشت.»",
      en: "“Value Stream Mapping uncovered four redundant manual handoffs adding six days to customer onboarding.”",
    },
    related: ["Lean Management", "Lead Time", "Theory of Constraints (TOC)"],
  },
  {
    term: "Standard Operating Procedure (SOP)",
    fa: "دستورالعمل اجرایی استاندارد (SOP)",
    category: "operations-supply",
    definition: {
      fa: "راهنمای مکتوب، شفاف و گام‌به‌گام برای اجرای یک فرایند تکرارشونده تا کیفیت کار به حافظهٔ یک فرد خاص وابسته نباشد و آموزش نیروهای جدید سریع انجام شود.",
      en: "Clear step-by-step written instructions for recurring operations so quality stays consistent and new hires ramp reliably without tribal knowledge.",
    },
    analogy: {
      fa: "چک‌لیست پیش از پرواز خلبانان: حتی خلبان با ۳۰ سال سابقه بدون چک‌لیست پرواز نمی‌کند.",
      en: "An aviation pre-flight checklist—even veteran pilots rely on it to prevent simple oversights.",
    },
    inConversation: {
      fa: "«هر کاری را که بیش از سه‌بار در ماه تکرار می‌کنیم باید به یک SOP ساده و به‌روز تبدیل کنیم.»",
      en: "“Turn every recurring monthly workflow into a concise SOP so scaling doesn't break quality.”",
    },
    related: ["Service Level Agreement (SLA)", "Onboarding Ramp Time", "Franchise Model"],
  },
  {
    term: "Service Level Agreement (SLA)",
    fa: "توافق‌نامهٔ سطح خدمت (SLA)",
    category: "operations-supply",
    definition: {
      fa: "تعهد قراردادی و قابل‌اندازه‌گیری دربارهٔ کیفیت سرویس—مثل زمان پاسخگویی پشتیبانی (مثلاً زیر ۲ ساعت) یا درصد پایداری سرور (۹۹٫۹٪)—همراه با جبران خسارت در صورت نقض.",
      en: "A formal contractual commitment defining measurable service targets (uptime %, response time) and credits or remedies if breached.",
    },
    analogy: {
      fa: "وعدهٔ مکتوب «تحویل زیر ۳۰ دقیقه وگرنه رایگان» در مقیاس سرویس‌های سازمانی.",
      en: "The B2B contractual version of 'delivered in 30 minutes or you receive a service credit.'",
    },
    inConversation: {
      fa: "«مشتریان بانکی پیش از امضا، SLA آپتایم ۹۹٫۹۵ درصد و پاسخ بحران زیر ۳۰ دقیقه می‌خواهند.»",
      en: "“Enterprise clients require a 99.95% uptime SLA with 30-minute critical incident response.”",
    },
    related: ["Master Service Agreement (MSA)", "Standard Operating Procedure (SOP)", "Incident Postmortem"],
  },
  {
    term: "Root Cause Analysis (5 Whys)",
    fa: "ریشه‌یابی خطا (تکنیک ۵ چرا)",
    category: "operations-supply",
    definition: {
      fa: "روش ساختاریافتهٔ تویوتا برای رسیدن به علت بنیادی یک مشکل از طریق پرسیدن پی‌درپی «چرا این اتفاق افتاد؟» (معمولاً پنج بار) به‌جای وصله‌زدن سطحی روی علائم.",
      en: "Toyota's diagnostic habit of asking 'Why?' sequentially until uncovering the systemic root cause behind a failure rather than patching surface symptoms.",
    },
    analogy: {
      fa: "وقتی فیوز می‌پرد، فقط عوض‌کردن فیوز مشکل را حل نمی‌کند؛ با پرسیدن چرا، به اتصال کوتاه سیم اصلی می‌رسی.",
      en: "Swapping a blown fuse hides the symptom; asking 'why' five times finds the faulty bearing causing overload.",
    },
    inConversation: {
      fa: "«در ۵ چرا فهمیدیم ریشهٔ قطعی سایت اشتباه کارآموز نبود، نبودن تست خودکار قبل از انتشار بود.»",
      en: "“Running 5 Whys showed the outage wasn't human error—it was a missing pre-deploy check.”",
    },
    related: ["Incident Postmortem", "Poka-Yoke", "Six Sigma"],
  },
  {
    term: "Scrum",
    fa: "چارچوب اسکرام (Scrum)",
    category: "agile-execution",
    definition: {
      fa: "محبوب‌ترین چارچوب چابک که کار را در بازه‌های زمانی کوتاه و ثابت (اسپرینت‌های ۱ تا ۲ هفته‌ای) با نقش‌های مالک محصول، اسکرام‌مستر و تیم، و چرخهٔ بازبینی مستمر پیش می‌برد.",
      en: "An iterative agile framework organizing work into fixed 1–2 week sprints with clear roles, daily syncs, sprint reviews, and continuous retrospectives.",
    },
    analogy: {
      fa: "مثل تیم راگبی که در گام‌های کوتاه و هماهنگ توپ را جلو می‌برد و هر چند متر آرایش را با وضعیت زمین تطبیق می‌دهد.",
      en: "Short synchronized sprints where a cross-functional squad ships working increments and adapts quickly.",
    },
    inConversation: {
      fa: "«اسکرام برای توسعهٔ محصول جدید عالی است، اما برای تیم پشتیبانی با تیکت‌های پیش‌بینی‌ناپذیر کانبان مناسب‌تر است.»",
      en: "“Scrum fits feature teams well, whereas ops and support teams usually flow better with Kanban.”",
    },
    related: ["Kanban", "Sprint Planning", "Retrospective"],
  },
  {
    term: "Kanban",
    fa: "کانبان (مدیریت جریان بصری)",
    category: "agile-execution",
    definition: {
      fa: "روش بصری مدیریت کار روی تختهٔ ستونی (در انتظار ← در حال انجام ← بازبینی ← تکمیل) با جریان پیوسته بدون اسپرینت اجباری و تمرکز شدید بر سقف WIP و سرعت چرخه.",
      en: "A continuous-flow visual workflow board (To Do → Doing → Review → Done) anchored on strict WIP limits and minimizing cycle time without fixed sprint boundaries.",
    },
    analogy: {
      fa: "مثل تابلو سفارش‌های یک کافه که باریستا کارت بعدی را فقط وقتی می‌کشد که فنجان قبلی تحویل داده شود.",
      en: "Like a café order board where the barista pulls the next ticket only as a finished cup leaves the counter.",
    },
    inConversation: {
      fa: "«تیم محتوا و پشتیبانی ما با کانبان و سقف WIP دو تیکت برای هر نفر، زمان پاسخ را نصف کرد.»",
      en: "“Switching our ops squad to Kanban with tight WIP limits cut turnaround time in half.”",
    },
    related: ["Scrum", "Work in Progress (WIP) Limit", "Cycle Time"],
  },
  {
    term: "Sprint Planning",
    fa: "جلسهٔ برنامه‌ریزی اسپرینت",
    category: "agile-execution",
    definition: {
      fa: "جلسهٔ آغازین هر اسپرینت که در آن تیم با توجه به ظرفیت واقعی و اولویت‌های بک‌لاگ، هدف روشن اسپرینت (Sprint Goal) و کارهای قابل‌تحویل آن را توافق می‌کند.",
      en: "The kickoff session of each sprint where the team aligns on one clear Sprint Goal and commits to a realistic slice of groomed backlog items.",
    },
    analogy: {
      fa: "توافق آشپزها اول صبح دربارهٔ منوی امروز با توجه به مواد موجود و تعداد نفرات حاضر در آشپزخانه.",
      en: "Agreeing on the exact menu for the shift based on real kitchen staffing and prepped ingredients.",
    },
    inConversation: {
      fa: "«اگر بک‌لاگ قبل از جلسه شفاف نباشد، Sprint Planning تبدیل به سه ساعت حدس‌زدن خسته‌کننده می‌شود.»",
      en: "“Healthy Sprint Planning takes 45 minutes when backlog grooming happened beforehand.”",
    },
    related: ["Scrum", "Backlog Grooming", "Velocity"],
  },
  {
    term: "Backlog Grooming",
    fa: "پالایش و شفاف‌سازی بک‌لاگ",
    category: "agile-execution",
    definition: {
      fa: "مرور منظم فهرست کارهای آینده برای شکستن کارهای بزرگ به تیکت‌های کوچک، نوشتن معیار پذیرش روشن، حذف موارد منسوخ و آماده‌کردن آن‌ها برای اسپرینت‌های بعدی.",
      en: "Ongoing refinement of upcoming work—splitting oversized items, clarifying acceptance criteria, pruning stale ideas, and sizing tasks before planning.",
    },
    analogy: {
      fa: "مثل شستن و خردکردن سبزیجات شب قبل تا فردا پخت‌وپز بدون معطلی پیش برود.",
      en: "Like prepping ingredients ahead of time so the cooking shift never stalls searching for missing info.",
    },
    inConversation: {
      fa: "«هفته‌ای یک جلسهٔ ۴۵ دقیقه‌ای Backlog Grooming جلوی ۹۰ درصد ابهام‌های وسط اسپرینت را می‌گیرد.»",
      en: "“A weekly 45-minute refinement huddle keeps engineers from hitting ambiguous specs mid-sprint.”",
    },
    related: ["Sprint Planning", "User Story Mapping", "Definition of Done (DoD)"],
  },
  {
    term: "Velocity",
    fa: "سرعت تحویل تیم (ولاسیتی)",
    category: "agile-execution",
    definition: {
      fa: "میانگین امتیاز کارهای واقعاً تکمیل‌شده توسط یک تیم در چند اسپرینت اخیر که صرفاً برای پیش‌بینی ظرفیت داخلی خود آن تیم کاربرد دارد—نه برای مقایسه یا تنبیه تیم‌ها.",
      en: "A team's rolling average of completed story points per sprint, used purely for internal capacity forecasting—never as an individual KPI or cross-team leaderboard.",
    },
    analogy: {
      fa: "مثل میانگین سرعت پیاده‌روی یک خانواده در کوهستان برای تخمین ساعت رسیدن به پناهگاه، نه مسابقهٔ دو سرعت.",
      en: "Your hiking group's average pace for estimating arrival time—gaming it just inflates fake numbers.",
    },
    inConversation: {
      fa: "«لحظه‌ای که مدیریت Velocity را هدف پاداش کند، تیم‌ها به‌طور ناخودآگاه امتیاز تیکت‌ها را باد می‌کنند (قانون گودهارت).»",
      en: "“The moment Velocity becomes a management target, story points inflate and lose forecasting value.”",
    },
    related: ["Scrum", "Burndown Chart", "Sprint Planning"],
  },
  {
    term: "Burndown Chart",
    fa: "نمودار سوخت کار (Burndown)",
    category: "agile-execution",
    definition: {
      fa: "نمودار ساده‌ای که کار باقی‌ماندهٔ اسپرینت یا پروژه را در محور عمودی در برابر روزهای باقی‌مانده در محور افقی نشان می‌دهد تا عقب‌ماندگی یا اضافه شدن کار وسط مسیر زود دیده شود.",
      en: "A simple chart plotting remaining work against days left in a sprint or milestone so scope creep or hidden blockers surface immediately.",
    },
    analogy: {
      fa: "مثل نشانگر کیلومتر باقی‌مانده تا مقصد روی نقشه که فوری می‌گوید آیا به پرواز می‌رسید یا باید سرعت تصمیم‌گیری را عوض کنید.",
      en: "Like remaining miles to destination versus time left before boarding.",
    },
    inConversation: {
      fa: "«خط صاف نمودار Burndown تا روز ششم نشان داد تیکت‌ها زیادی بزرگ شکسته‌شده‌اند و در حال قفل‌شدن هستند.»",
      en: "“A flat burndown through Day 6 warned us our tickets were oversized and stuck in review.”",
    },
    related: ["Velocity", "Scrum", "Critical Path Method (CPM)"],
  },
  {
    term: "Critical Path Method (CPM)",
    fa: "روش مسیر بحرانی (CPM)",
    category: "agile-execution",
    definition: {
      fa: "طولانی‌ترین زنجیرهٔ کارهای وابسته به هم در یک پروژه که هیچ زمان شناوری (Float) ندارد؛ هر یک روز تأخیر روی مسیر بحرانی، تاریخ پایان کل پروژه را دقیقاً یک روز عقب می‌اندازد.",
      en: "The longest sequence of dependent tasks in a project with zero slack—any delay on the critical path pushes the entire launch date back day-for-day.",
    },
    spotlight: "niche",
    analogy: {
      fa: "در پخت شام، اگر پختن خورشت ۳ ساعت و خردکردن سالاد ۱۵ دقیقه طول بکشد، خورشت روی مسیر بحرانی است.",
      en: "When cooking dinner, roasting the main dish (3 hours) is on the critical path; setting napkins (5 min) isn't.",
    },
    inConversation: {
      fa: "«تأییدیهٔ مجوز پرداخت روی مسیر بحرانی راه‌اندازی ماست؛ اگر امروز اقدام نکنیم کل لانچ دو هفته عقب می‌افتد.»",
      en: "“Payment gateway compliance sits on our critical path—everything else has float.”",
    },
    related: ["Gantt Chart", "Waterfall Model", "Risk Register"],
  },
  {
    term: "Gantt Chart",
    fa: "نمودار گانت (زمان‌بندی میله‌ای)",
    category: "agile-execution",
    definition: {
      fa: "نمودار افقی میله‌ای که زمان شروع، پایان، هم‌پوشانی و وابستگی میان کارهای یک پروژه را در بستر تقویم نشان می‌دهد—بسیار کارآمد برای ساخت‌وساز، رویدادها و پروژه‌های با وابستگی سخت.",
      en: "A horizontal bar timeline displaying task start/end dates, overlaps, milestones, and dependencies—ideal for construction, hardware, and event launches.",
    },
    analogy: {
      fa: "مثل جدول زمان‌بندی پارتیتور ارکستر که نشان می‌دهد هر ساز دقیقاً از کدام میزان شروع می‌کند و کی تمام می‌شود.",
      en: "Like a musical score showing exactly when each instrument enters, overlaps, and finishes.",
    },
    inConversation: {
      fa: "«برای هماهنگی تیم ساخت سخت‌افزار، بسته‌بندی و نمایشگاه، نمودار گانت وابستگی‌ها را شفاف کرد.»",
      en: "“A Gantt chart kept our hardware tooling, packaging print run, and trade-show booth synchronized.”",
    },
    related: ["Critical Path Method (CPM)", "Waterfall Model", "Product Roadmap"],
  },
  {
    term: "Waterfall Model",
    fa: "مدل آبشاری",
    category: "agile-execution",
    definition: {
      fa: "رویکرد خطی و مرحله‌به‌مرحله در مدیریت پروژه (نیازمندی ← طراحی ← ساخت ← آزمون ← تحویل) که در پروژه‌هایی با الزامات ثابت و هزینهٔ تغییر بالا (مثل ساخت پل) ضروری است اما در نرم‌افزار پرریسک.",
      en: "A sequential stage-gate project model (Requirements → Design → Build → Test → Deploy) suited to fixed-spec engineering like bridges, yet brittle under market uncertainty.",
    },
    analogy: {
      fa: "مثل آبشار یک‌طرفه: وقتی پی ساختمان ریخته شد، دیگر نمی‌شود به‌سادگی تعداد طبقات را عوض کرد.",
      en: "Like pouring a bridge foundation—you lock the blueprint upfront because mid-build pivots are prohibitively expensive.",
    },
    inConversation: {
      fa: "«چابک برای کشف محصول در ابهام بهتر است، اما ساخت قالب فلزی کارخانه ذاتاً نیازمند انضباط آبشاری است.»",
      en: "“Use Agile for uncertain software discovery and Waterfall gates for irreversible hardware tooling.”",
    },
    related: ["Scrum", "Gantt Chart", "Critical Path Method (CPM)"],
  },
  {
    term: "Definition of Done (DoD)",
    fa: "تعریف مشترک «تمام‌شده» (DoD)",
    category: "agile-execution",
    definition: {
      fa: "چک‌لیست توافق‌شدهٔ تیم که مشخص می‌کند یک کار دقیقاً چه زمانی واقعاً تمام است (کدنویسی + بازبینی + تست + ترجمه + مستندسازی + انتشار)، تا از پدیدهٔ «۹۰ درصد آماده» جلوگیری شود.",
      en: "An explicit team quality checklist defining what 'finished' actually means (reviewed, tested, accessible, documented, deployed) so half-baked work never piles up.",
    },
    analogy: {
      fa: "در نقاشی خانه، «تمام‌شده» یعنی نه‌تنها دیوار رنگ خورده، بلکه چسب‌ها کنده شده و کف تمیز تحویل داده شده است.",
      en: "Painting a room isn't 'Done' until tape is pulled, switch plates are back on, and the floor is clean.",
    },
    inConversation: {
      fa: "«چون بررسی RTL و موبایل را وارد Definition of Done کردیم، باگ‌های ظاهری بعد از انتشار به صفر رسید.»",
      en: "“Adding mobile QA and RTL checks to our Definition of Done eliminated post-release layout bugs.”",
    },
    related: ["Product Requirements Document (PRD)", "Backlog Grooming", "Scrum"],
  },
  {
    term: "Retrospective",
    fa: "جلسهٔ بازنگری فرایند (رترو)",
    category: "agile-execution",
    definition: {
      fa: "جلسهٔ کوتاه و بدون سرزنش در پایان هر اسپرینت یا پروژه برای بررسی سه سوال: چه چیزی خوب پیش رفت، چه چیزی اصطکاک ایجاد کرد، و ۱ تا ۲ اقدام مشخص برای دورهٔ بعد چیست.",
      en: "A blameless end-of-cycle reflection examining what went well, what created friction, and 1–2 concrete process experiments for the next cycle.",
    },
    analogy: {
      fa: "مثل جلسهٔ بازبینی ویدیوی مسابقه توسط تیم ورزشی برای بهبود بازی هفتهٔ آینده، نه مقصرجویی.",
      en: "Like a sports team reviewing game film together to sharpen next week's execution.",
    },
    inConversation: {
      fa: "«رترو بدون تعیین مسئول و اقدام مشخص برای ۲ هفتهٔ آینده، فقط تبدیل به جلسهٔ گله‌گذاری تکراری می‌شود.»",
      en: "“A retrospective only works when it ends with one or two owned action items—not a wish list.”",
    },
    related: ["Kaizen", "Psychological Safety", "Incident Postmortem"],
  },
  {
    term: "RACI Matrix",
    fa: "ماتریس مسئولیت RACI",
    category: "agile-execution",
    definition: {
      fa: "جدول شفاف‌سازی نقش‌ها در پروژه‌های چندتیمی: مجری (Responsible)، پاسخگوی نهایی (Accountable — حتماً فقط یک نفر)، طرف مشورت (Consulted) و در جریان (Informed).",
      en: "A role-clarity matrix mapping who is Responsible (does the work), Accountable (sole final owner), Consulted (gives input), and Informed (kept updated).",
    },
    analogy: {
      fa: "در فوتبال وقتی دو مدافع فکر کنند دیگری توپ را می‌زند، گل می‌خورند؛ RACI دقیقاً می‌گوید «یک نفر» مسئول نهایی توپ است.",
      en: "Prevents the 'I thought you owned it' fumbles by naming exactly one Accountable owner per deliverable.",
    },
    inConversation: {
      fa: "«مهم‌ترین قانون RACI این است که در هر ردیف دقیقاً یک A (پاسخگوی نهایی) باشد؛ وقتی دو نفر A باشند هیچ‌کس مسئول نیست.»",
      en: "“Every row in a RACI needs strictly one Accountable person—shared ownership usually means zero ownership.”",
    },
    related: ["Single-Threaded Leader", "Stakeholder Management", "Change Management"],
  },
  {
    term: "Risk Register",
    fa: "فهرست ثبت و مدیریت ریسک",
    category: "agile-execution",
    definition: {
      fa: "جدول زنده‌ای که ریسک‌های احتمالی پروژه (فنی، حقوقی، تأمین‌کننده، مالی) را همراه با احتمال وقوع، شدت اثر، راهکار پیشگیری و مالک پیگیری مستند می‌کند.",
      en: "A living log cataloging potential project threats alongside likelihood, impact severity, mitigation plan, fallback trigger, and owner.",
    },
    analogy: {
      fa: "مثل نقشهٔ خروجی‌های اضطراری و کپسول آتش‌نشانی که پیش از بروز حادثه آماده شده است.",
      en: "Preparing umbrellas, backup power, and exit routes before the storm actually arrives.",
    },
    inConversation: {
      fa: "«وابستگی به یک درگاه پرداخت تنها، بالاترین امتیاز را در Risk Register داشت؛ بنابراین درگاه پشتیبان را زودتر وصل کردیم.»",
      en: "“Single-gateway outage topped our Risk Register, prompting us to wire a failover processor before peak season.”",
    },
    related: ["Critical Path Method (CPM)", "Incident Postmortem", "Force Majeure"],
  },
  {
    term: "Change Management",
    fa: "مدیریت تغییر سازمانی",
    category: "agile-execution",
    definition: {
      fa: "فرایند ساختاریافتهٔ همراه‌کردن انسان‌ها (ارتباط شفاف، آموزش، گوش‌دادن به نگرانی‌ها و حمایت مدیران میانی) هنگام تغییر ابزار، ساختار یا فرایند کار در سازمان.",
      en: "The human-centered discipline of guiding teams through structural, tool, or process transitions via clear rationale, training, champions, and feedback loops.",
    },
    analogy: {
      fa: "خرید نرم‌افزار جدید فقط ۲۰ درصد کار است؛ ۸۰ درصد موفقیت، کمک به تغییر عادت‌های روزمرهٔ کارکنان است.",
      en: "Installing new software is the easy 20%; helping 200 people comfortably change daily habits is the real 80%.",
    },
    inConversation: {
      fa: "«بیشتر پروژه‌های ERP نه به‌خاطر باگ نرم‌افزار، بلکه به‌خاطر ضعف Change Management شکست می‌خورند.»",
      en: "“Most enterprise tool rollouts fail from neglected change management, not missing software features.”",
    },
    related: ["Stakeholder Management", "Standard Operating Procedure (SOP)", "Product Sunset"],
  },
  {
    term: "Incident Postmortem",
    fa: "کالبدشکافی بدون سرزنش حادثه",
    category: "agile-execution",
    definition: {
      fa: "گزارش شفاف پس از یک قطعی، خطای مالی یا بحران عملیاتی که خط زمانی دقیق، علت ریشه‌ای و اقدامات پیشگیرانه را بدون مقصرانگاری فردی ثبت می‌کند تا سیستم هوشمندتر شود.",
      en: "A blameless post-incident review documenting timeline, customer impact, root causes, and systemic safeguards so organizations learn instead of hiding mistakes.",
    },
    analogy: {
      fa: "مثل گزارش جعبهٔ سیاه در هوانوردی که ایمنی کل صنعت را بالا می‌برد چون خلبان‌ها از گزارش خطا نمی‌ترسند.",
      en: "Like aviation black-box investigations that made flying extraordinarily safe by fixing systems rather than scapegoating pilots.",
    },
    inConversation: {
      fa: "«پست‌مورتم بدون سرزنش یعنی از «چه کسی اشتباه کرد» عبور کنیم و بپرسیم «چرا سیستم اجازهٔ این اشتباه را داد؟»»",
      en: "“A blameless postmortem asks why our system made the error possible rather than who clicked the button.”",
    },
    related: ["Root Cause Analysis (5 Whys)", "Psychological Safety", "Poka-Yoke"],
  },
  {
    term: "OKR (Objectives & Key Results)",
    fa: "اهداف و نتایج کلیدی (OKR)",
    category: "agile-execution",
    definition: {
      fa: "چارچوب هم‌راستایی استراتژیک (مشهور شده توسط اینتل و گوگل) شامل یک «هدف کیفی الهام‌بخش» (Objective) و ۲ تا ۴ «نتیجهٔ کلیدی عددی و قابل‌سنجش» (Key Results) که بر نتیجه (Outcome) تمرکز دارند نه لیست کار.",
      en: "The strategic alignment system pairing an inspiring qualitative Objective with 2–4 measurable Key Results focused on customer outcomes rather than task checklists.",
    },
    analogy: {
      fa: "Objective مقصد سفر است («تجربهٔ تحویل بی‌رقیب») و Key Results کیلومترشمارهای واقعی رسیدن به آن («کاهش زمان تحویل از ۴۸ به ۱۲ ساعت»).",
      en: "The Objective is the mountain summit; Key Results are altimeter readings proving you actually climbed—not steps walked.",
    },
    inConversation: {
      fa: "«نوشتن «راه‌اندازی صفحهٔ جدید» جزو Key Result نیست، یک تسک است؛ KR واقعی «افزایش تبدیل از ۲٪ به ۴٪» است.»",
      en: "“‘Launch redesign’ is an output task; ‘lift checkout conversion from 2% to 4%’ is a real Key Result.”",
    },
    related: ["KPI (Key Performance Indicator)", "North Star Metric", "Feature Factory"],
  },
  {
    term: "KPI (Key Performance Indicator)",
    fa: "شاخص کلیدی عملکرد (KPI)",
    category: "agile-execution",
    definition: {
      fa: "شاخص عددی پایدار و همیشگی برای رصد سلامت جاری کسب‌وکار یا یک واحد (مثل نرخ آپتایم، حاشیهٔ سود یا Churn)، در حالی که OKR برای ایجاد جهش و تغییر جهت در یک فصل به کار می‌رود.",
      en: "A steady ongoing health metric tracking operational performance (uptime, gross margin, churn), whereas OKRs focus energy on specific quarterly step-changes.",
    },
    analogy: {
      fa: "KPIها داشبورد دائمی خودرو هستند (بنزین، دما، سرعت)؛ OKR مقصد ویژهٔ سفر این فصل شماست.",
      en: "KPIs are your car's dashboard gauges (oil, fuel, speed); OKRs are the bold destination you pick this quarter.",
    },
    inConversation: {
      fa: "«هر عدد داشبورد را KPI ننامید؛ هر تیم فقط باید ۳ تا ۵ شاخص حیاتی سلامت داشته باشد.»",
      en: "“Don't call fifty vanity charts KPIs—keep 3–5 vital health indicators per team.”",
    },
    related: ["OKR (Objectives & Key Results)", "Balanced Scorecard", "North Star Metric"],
  },
  {
    term: "Balanced Scorecard",
    fa: "کارت امتیازی متوازن",
    category: "agile-execution",
    definition: {
      fa: "چارچوب مدیریتی کاپلان و نورتون که عملکرد شرکت را به‌جای نگاه تک‌بعدی به سود مالی این فصل، هم‌زمان از چهار منظر می‌سنجد: مالی، مشتری، فرایندهای داخلی، و یادگیری و رشد تیم.",
      en: "Kaplan & Norton's strategic scorecard balancing short-term Financial metrics with Customer satisfaction, Internal process quality, and Learning & Growth.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل معاینهٔ کامل بدن که هم‌زمان قلب، خواب، تغذیه و عضله را می‌بیند تا یک شاخص خوب، افت دیگری را پنهان نکند.",
      en: "Prevents hitting short-term profit targets by secretly starving customer trust or burning out employees.",
    },
    inConversation: {
      fa: "«کارت امتیازی متوازن مانع می‌شود مدیر فروش برای سود این فصل کیفیت پشتیبانی و رضایت مشتری را قربانی کند.»",
      en: "“A Balanced Scorecard stops quarterly cost cuts from silently destroying customer retention and morale.”",
    },
    related: ["KPI (Key Performance Indicator)", "OKR (Objectives & Key Results)", "Employee Net Promoter Score (eNPS)"],
  },
];
