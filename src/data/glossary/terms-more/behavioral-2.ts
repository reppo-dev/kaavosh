import type { GlossaryTerm } from "../../schema";

/** Behavioral & Engineering Culture extension — ADRs, incident command, Conway's Law, OKRs, pairing & engineering craft. Consumed by: src/data/glossary/terms.ts. */
export const behavioralTerms2: GlossaryTerm[] = [
  {
    term: "ADR (Architecture Decision Record)",
    fa: "ثبت تصمیم معماری (ADR)",
    category: "behavioral",
    definition: {
      fa: "فایل کوتاه و نسخه‌بندی‌شده در مخزن کد که چرایی یک تصمیم معماری مهم (بافت مسئله، گزینه‌های بررسی‌شده، تصمیم نهایی و پیامدها) را ثبت می‌کند تا مهندسان آینده دلیل انتخاب‌ها را بفهمند.",
      en: "A short, version-controlled document kept beside the code recording a significant architectural decision — its context, alternatives considered, chosen path, and consequences — for future engineers.",
    },
    analogy: {
      fa: "مثل دفترچهٔ یادداشت کنار جعبهٔ فیوز خانه که توضیح می‌دهد چرا این سیم به این شکل کشیده شده تا برق‌کار سال بعد مجبور به حدس‌زدن نباشد.",
      en: "Like a crisp note taped inside an electrical panel explaining why a circuit was wired that way so the next engineer isn't guessing.",
    },
    related: ["RFC & Design Doc", "Trade-off Analysis", "Clean Architecture"],
  },
  {
    term: "Disagree and Commit",
    fa: "مخالفت سازنده و تعهد به اجرا",
    category: "behavioral",
    definition: {
      fa: "اصل همکاری در تیم‌های مهندسی بالغ: پیش از نهایی شدن تصمیم، دیدگاه‌ها و ریسک‌ها را صریح و مستدل بیان کن، اما پس از اتخاذ تصمیم جمعی، تمام‌قد از اجرای موفق آن حمایت کن بدون سنگ‌اندازی.",
      en: "A mature engineering principle: voice concerns and data candidly while a decision is open, then fully commit to executing the chosen path once the team decides — without passive resistance.",
    },
    analogy: {
      fa: "مثل انتخاب مسیر کوهنوردی: قبل از حرکت دربارهٔ راه بهتر بحث می‌کنید، اما وقتی مسیر انتخاب شد همه با هم و هماهنگ به سمت قله می‌روید.",
      en: "Like debating which trail to hike before setting out, then hiking together at full pace once the group picks one.",
    },
    related: ["Psychological Safety", "Trade-off Analysis", "Ownership & Accountability"],
  },
  {
    term: "Incident Commander",
    fa: "فرماندهٔ حادثه (Incident Commander)",
    category: "behavioral",
    definition: {
      fa: "نقش هماهنگ‌کننده در بحران‌های تولید که به‌جای کد زدن مستقیم، تقسیم کار، ارتباط با ذی‌نفعان، پیگیری گام‌های بازگردانی سرویس و زمان‌بندی به‌روزرسانی‌ها را رهبری می‌کند تا آشفتگی رخ ندهد.",
      en: "The single coordinator during a production outage who avoids hands-on debugging in order to delegate investigation, manage stakeholder updates, and drive calm, orderly mitigation.",
    },
    analogy: {
      fa: "مثل رهبر ارکستر یا فرماندهٔ آتش‌نشانی در صحنه: خودش شلنگ به دست نمی‌گیرد، بلکه کل صحنه را می‌بیند و تیم‌ها را هماهنگ می‌کند.",
      en: "Like a fire chief on scene — staying one step back from the hose to keep every responder coordinated and safe.",
    },
    related: ["On-Call & Incident Response", "Postmortem", "Runbook"],
  },
  {
    term: "Bus Factor",
    fa: "ضریب اتوبوس (Bus Factor)",
    category: "behavioral",
    definition: {
      fa: "حداقل تعداد اعضای تیم که اگر ناگهان در دسترس نباشند (مثلاً مرخصی یا خروج از شرکت)، پیشرفت یک سیستم حیاتی متوقف می‌شود؛ ضریب ۱ نشانهٔ خطرناک انحصار دانش است و با مستندسازی و Code Review افزایش می‌یابد.",
      en: "The minimum number of teammates whose sudden absence would stall a critical system — a bus factor of 1 flags dangerous knowledge silos solved through docs, pairing, and code reviews.",
    },
    analogy: {
      fa: "اگر فقط یک نفر در کل شرکت رمز گاوصندوق و نقشهٔ انبار را بلد باشد، کل کار با یک سرماخوردگی ساده قفل می‌شود.",
      en: "If only one chef knows the secret sauce and oven switches, a single sick day shuts down the entire restaurant.",
    },
    related: ["Code Review", "Pair Programming", "Runbook"],
  },
  {
    term: "Pair Programming",
    fa: "جفت‌برنامه‌نویسی (Pair Programming)",
    category: "behavioral",
    definition: {
      fa: "روش همکاری دو مهندس روی یک مسئلهٔ مشترک: یک نفر (Driver) کد را می‌نویسد و نفر دوم (Navigator) به طراحی، حالت‌های مرزی و گام بعدی فکر می‌کند و جایشان مرتب عوض می‌شود.",
      en: "Two engineers collaborating on one task in real time: the Driver writes code while the Navigator reviews edge cases, architecture, and next steps, swapping roles regularly.",
    },
    analogy: {
      fa: "مثل راننده و کمک‌رانندهٔ رالی: یکی روی جادهٔ روبه‌رو تمرکز دارد و دیگری نقشه و پیچ‌های بعدی را می‌خواند تا سریع‌تر و بی‌خطا برسند.",
      en: "Like a rally driver and co-driver: one steers the immediate turn while the other reads the map ahead.",
    },
    related: ["Mentorship", "Code Review", "Bus Factor"],
  },
  {
    term: "OKR",
    fa: "اهداف و نتایج کلیدی (OKR)",
    category: "behavioral",
    definition: {
      fa: "چارچوب هدف‌گذاری فصلی متشکل از یک هدف کیفی الهام‌بخش (Objective) و ۲ تا ۴ نتیجهٔ عددی قابل اندازه‌گیری (Key Results) که تیم مهندسی را روی اثر واقعی برای کاربر به‌جای صرفاً بستن تیکت متمرکز می‌کند.",
      en: "Objectives and Key Results — a quarterly goal-setting framework pairing an inspiring qualitative Objective with 2–4 measurable Key Results to align engineering work with real outcomes rather than ticket count.",
    },
    analogy: {
      fa: "هدف یعنی «تبدیل شدن به سریع‌ترین فروشگاه»، و نتیجهٔ کلیدی یعنی «کاهش زمان بارگذاری صفحهٔ پرداخت به زیر ۱.۲ ثانیه».",
      en: "The Objective is 'make checkout effortless'; the Key Result is 'cut p95 checkout latency from 2.4s to 0.8s'.",
    },
    related: ["Stakeholder Management", "Cross-Functional Collaboration", "SLA vs SLO vs SLI"],
  },
  {
    term: "Runbook",
    fa: "دفترچهٔ عملیات اضطراری (Runbook)",
    category: "behavioral",
    definition: {
      fa: "راهنمای عملیاتی گام‌به‌گام و به‌روز کنار هر هشدار تولید که دقیقاً می‌گوید در ساعت ۳ بامداد کدام نمودار را چک کنید، چطور اثر را مهار کنید و چه زمانی سرویس را به نسخهٔ قبل برگردانید.",
      en: "A concise, step-by-step operational playbook linked to production alerts explaining what to check at 3 AM, how to mitigate user impact, and when to roll back or escalate.",
    },
    analogy: {
      fa: "مثل چک‌لیست اضطراری کابین خلبان: در لحظهٔ استرس لازم نیست همه‌چیز را از حفظ باشی، فقط قدم‌های آزمایش‌شده را دنبال می‌کنی.",
      en: "Like a cockpit emergency checklist: under 3 AM stress you follow proven steps instead of improvising from memory.",
    },
    related: ["On-Call & Incident Response", "Incident Commander", "Rollback"],
  },
  {
    term: "Blameless Culture",
    fa: "فرهنگ بدون سرزنش (Blameless Culture)",
    category: "behavioral",
    definition: {
      fa: "نگرش مهندسی که خطاهای انسانی را نتیجهٔ کمبود گاردریل‌های سیستمی (تست، اتوماسیون، مجوزها) می‌داند نه بی‌دقتی فردی؛ در نتیجه افراد اشتباهات را پنهان نمی‌کنند و سیستم‌ها ایمن‌تر می‌شوند.",
      en: "An engineering culture treating human mistakes as signals of missing systemic guardrails (tests, automation, checks) rather than individual negligence, encouraging transparency and stronger systems.",
    },
    analogy: {
      fa: "وقتی در کارگاه کارگری سیم اشتباه را وصل می‌کند، به‌جای توبیخ او شکل دو شاخه را متفاوت می‌سازند تا دیگر هیچ‌کس نتواند اشتباه وصل کند.",
      en: "Instead of scolding someone for plugging a cable into the wrong port, you redesign the connectors so the mistake becomes impossible.",
    },
    related: ["Postmortem", "Psychological Safety", "Retrospective"],
  },
  {
    term: "Engineering Ladder",
    fa: "نردبان شغلی مهندسی (Engineering Ladder)",
    category: "behavioral",
    definition: {
      fa: "چارچوب شفاف انتظارات هر سطح شغلی (Junior تا Staff و Principal) بر اساس دامنهٔ اثرگذاری، استقلال، رهبری فنی و منتورشیپ که مسیر رشد را به دو شاخهٔ تخصصی (IC) و مدیریتی (EM) تفکیک می‌کند.",
      en: "A transparent framework defining expectations across career levels (Junior through Staff/Principal) by scope, autonomy, technical leadership, and mentorship, often splitting Individual Contributor (IC) and Management tracks.",
    },
    analogy: {
      fa: "مثل نقشهٔ مسیرهای کوهنوردی که نشان می‌دهد برای رسیدن به هر قله دقیقاً چه مهارت و تجهیزاتی لازم است.",
      en: "Like a trail guide clarifying the exact scope and skills needed to progress from one engineering level to the next.",
    },
    related: ["Mentorship", "Ownership & Accountability", "Cross-Functional Collaboration"],
  },
  {
    term: "Conway's Law",
    fa: "قانون کانوی (Conway's Law)",
    category: "behavioral",
    definition: {
      fa: "مشاهدهٔ مشهور ملوین کانوی که ساختار معماری نرم‌افزار سازمان‌ها ناگزیر بازتاب ساختار ارتباطی تیم‌های آن است؛ مثلاً اگر فرانت‌اند، بک‌اند و داده جدا باشند، معماری هم به همان شکل مرزبندی می‌شود.",
      en: "Melvin Conway's observation that organizations inevitably design software architectures mirroring their own team communication boundaries — motivating intentional team topologies around bounded contexts.",
    },
    analogy: {
      fa: "اگر چهار تیم جداگانه مأمور ساخت یک کامپایلر شوند، نتیجه تقریباً همیشه یک کامپایلر چهارمرحله‌ای خواهد شد.",
      en: "If four separate teams build a compiler, you almost always end up with a four-pass compiler.",
    },
    related: ["Bounded Context", "Microservices", "Cross-Functional Collaboration"],
  },
  {
    term: "Bikeshedding",
    fa: "اتلاف وقت روی جزئیات کم‌اهمیت (Bikeshedding)",
    category: "behavioral",
    definition: {
      fa: "گرایش تیم‌ها به بحث‌های طولانی روی موضوعات سطحی و قابل فهم برای همه (مثل نام یک متغیر یا رنگ دکمه) درحالی‌که تصمیم‌های معماری پیچیده و حیاتی سریع و بدون بررسی عمیق تأیید می‌شوند.",
      en: "The Law of Triviality: teams spending disproportionate time debating easy, low-impact details (naming, formatting) while waving through complex, high-stakes architectural decisions.",
    },
    analogy: {
      fa: "مثل کمیته‌ای که بودجهٔ نیروگاه هسته‌ای را در ۵ دقیقه تصویب می‌کند اما ۲ ساعت سر رنگ پارکینگ دوچرخه بحث می‌کند.",
      en: "Like a committee approving a billion-dollar power plant in five minutes, then arguing for two hours over the paint color of the bike shed.",
    },
    related: ["Code Review", "RFC & Design Doc", "Trade-off Analysis"],
  },
  {
    term: "Yak Shaving",
    fa: "زنجیرهٔ کارهای حاشیه‌ای (Yak Shaving)",
    category: "behavioral",
    definition: {
      fa: "زنجیره‌ای از پیش‌نیازهای ظاهراً بی‌ربط که مهندس را از هدف اصلی دور می‌کند (برای رفع یک باگ، ابزار بیلد را آپدیت می‌کنی، که نسخهٔ Node می‌خواهد، که تنظیمات Docker را می‌شکند...)؛ شناخت آن به کنترل دامنه کمک می‌کند.",
      en: "Getting pulled down a chain of tangential prerequisites far from the original goal (fixing a bug -> upgrading the bundler -> bumping Node -> rewriting CI); spotting it helps you time-box and refocus.",
    },
    analogy: {
      fa: "می‌خواستی فقط ماشین را بشویی، دیدی شلنگ سوراخ است، خواستی از همسایه بگیری، یادت افتاد بالش او را پس نداده‌ای و آخر شب در حال بافتن روبالشی هستی!",
      en: "Starting out to wax the car and somehow ending up six chores deep fixing a broken ladder before touching the car.",
    },
    related: ["Scope Creep", "Technical Debt", "Estimation & Story Points"],
  },
  {
    term: "Rubber Duck Debugging",
    fa: "خطایابی با اردک پلاستیکی",
    category: "behavioral",
    definition: {
      fa: "تکنیک ساده اما فوق‌العاده مؤثر خطایابی که در آن کد و فرض‌هایت را خط‌به‌خط با صدای بلند برای یک همکار یا حتی یک شیء بی‌جان روی میز توضیح می‌دهی و حین بیان، شکاف منطقی فوراً آشکار می‌شود.",
      en: "A classic debugging technique of explaining your code and assumptions line by line out loud to a teammate — or even a rubber duck on your desk — which rapidly exposes hidden logical flaws.",
    },
    analogy: {
      fa: "مثل وقتی وسط نوشتن سوال دقیق برای همکارت ناگهان وسط جمله خودت متوجه باگ می‌شوی و پیام را پاک می‌کنی.",
      en: "Like halfway through writing a crisp help message to a colleague when suddenly the bug clicks in your own head.",
    },
    related: ["Pair Programming", "Code Review", "Mentorship"],
  },
  {
    term: "MVP (Minimum Viable Product)",
    fa: "کمینه محصول پذیرفتنی (MVP)",
    category: "behavioral",
    definition: {
      fa: "کوچک‌ترین نسخهٔ قابل استفاده و باکیفیت از یک محصول یا ویژگی که ارزش اصلی را به کاربر واقعی می‌رساند تا تیم با کمترین هزینه فرضیهٔ محصول را بیازماید و بر اساس بازخورد واقعی ادامه دهد.",
      en: "The smallest usable, reliable version of a product or feature that delivers core user value so the team can validate assumptions quickly and iterate on real feedback rather than guesses.",
    },
    analogy: {
      fa: "به‌جای ساختن یک فروشگاه زنجیره‌ای کامل پیش از تست بازار، اول یک غرفهٔ مرتب با سه محصول پرفروش باز می‌کنی تا ببینی مشتریان واقعاً چه می‌خرند.",
      en: "Like opening a clean pop-up stall with your top three dishes to validate demand before signing a five-year restaurant lease.",
    },
    related: ["Agile & Scrum", "Scope Creep", "A/B Testing"],
  },
  {
    term: "Discovery & Spike",
    fa: "تحقیق زمان‌بندی‌شده (Technical Spike)",
    category: "behavioral",
    definition: {
      fa: "تسک تحقیقاتی کوتاه و زمان‌بندی‌شده (Time-boxed، مثلاً ۱ تا ۲ روز) برای کاهش ابهام فنی، آزمودن یک کتابخانه یا ساخت نمونهٔ اولیه پیش از برآورد و تعهد به پیاده‌سازی نهایی.",
      en: "A short, strictly time-boxed investigation task (typically 1–2 days) used to reduce technical uncertainty, benchmark a library, or prototype an approach before committing to estimates.",
    },
    analogy: {
      fa: "مثل آزمایش خاک زمین پیش از طراحی فونداسیون برج: دو روز بررسی جلوی ماه‌ها هزینهٔ اشتباه را می‌گیرد.",
      en: "Like running a soil test before quoting the foundation of a building — two days of learning avoids months of rework.",
    },
    related: ["Estimation & Story Points", "RFC & Design Doc", "Trade-off Analysis"],
  },
  {
    term: "On-Call Handoff",
    fa: "تحویل شیفت کشیک (On-Call Handoff)",
    category: "behavioral",
    definition: {
      fa: "فرایند منظم انتقال مسئولیت در پایان دورهٔ کشیک که شامل گزارش هشدارهای فعال، حوادث حل‌نشده، استقرارهای پرریسک هفته و ناهنجاری‌های شناخته‌شده برای مهندس شیفت بعدی است.",
      en: "The structured handover at the end of an on-call rotation briefing the incoming engineer on active alerts, ongoing incidents, risky upcoming deploys, and known quirks.",
    },
    analogy: {
      fa: "مثل تحویل شیفت پرستاران در بخش مراقبت ویژه: وضعیت هر بیمار و داروهای در حال تزریق دقیق به نفر بعدی گفته می‌شود.",
      en: "Like an ICU nurse shift change — summarizing active issues and watch-items so nothing drops between shifts.",
    },
    related: ["On-Call & Incident Response", "Runbook", "Incident Commander"],
  },
  {
    term: "Tech Radar",
    fa: "رادار فناوری (Tech Radar)",
    category: "behavioral",
    definition: {
      fa: "نقشهٔ مشترک سازمان برای دسته‌بندی ابزارها و فناوری‌ها در چهار حلقه (Adopt، Trial، Assess، Hold) تا تیم‌ها هم‌راستا تصمیم بگیرند چه فناوری‌هایی استاندارد تولیدند و کدام‌ها در حال کنار گذاشته شدن هستند.",
      en: "A shared organizational guide categorizing technologies into four rings (Adopt, Trial, Assess, Hold) so teams align on battle-tested defaults, safe experiments, and deprecated tools.",
    },
    analogy: {
      fa: "مثل منوی راهنمای ابزارهای تاییدشدهٔ یک کارگاه: همه می‌دانند کدام دستگاه‌ها استاندارد روزمره هستند و کدام‌ها هنوز در مرحلهٔ آزمایش‌اند.",
      en: "Like a shared workshop guide showing which tools are proven standards, which are in pilot trials, and which are being retired.",
    },
    related: ["ADR (Architecture Decision Record)", "Technical Debt", "Trade-off Analysis"],
  },
  {
    term: "Async Communication",
    fa: "ارتباط ناهمگام (Async Communication)",
    category: "behavioral",
    definition: {
      fa: "الگوی ارتباطی تیم‌های مهندسی (به‌ویژه دورکار) مبتنی بر پیام‌های کامل، اسناد شفاف و تردهای ساختاریافته که نیاز به حضور هم‌زمان همه را کم می‌کند و زمان تمرکز عمیق (Deep Work) را حفظ می‌کند.",
      en: "A communication style favoring self-contained written updates, clear docs, and structured threads over constant live meetings — protecting deep focus time, especially across distributed teams.",
    },
    analogy: {
      fa: "مثل ارسال یک نامهٔ دقیق با تمام جزئیات و گزینه‌ها به‌جای زنگ زدن هر ده دقیقه و قطع کردن کار همکار.",
      en: "Like sending one clear, self-contained brief instead of tapping a teammate on the shoulder every ten minutes.",
    },
    related: ["RFC & Design Doc", "Cross-Functional Collaboration", "Code Review"],
  },
];
