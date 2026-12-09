/**
 * DATA FILE — Business Glossary: Contracts, IP, Compliance, Trade & Negotiation (36 terms).
 * Consumed by: src/data/business/glossary/index.ts
 */
import type { GlossaryTerm } from "../../schema";

export const legalNicheTerms: GlossaryTerm[] = [
  {
    term: "Limited Liability (LLC / Corp)",
    fa: "مسئولیت محدود و شخصیت حقوقی مستقل",
    category: "contracts-law",
    definition: {
      fa: "اصل بنیادین حقوق تجارت که دارایی‌ها و بدهی‌های شرکت را از دارایی‌های شخصی بنیان‌گذاران (خانه، حساب شخصی) جدا می‌کند تا ریسک کارآفرینی صرفاً محدود به سرمایهٔ ثبت‌شده در شرکت بماند.",
      en: "The legal shield separating a company's debts and lawsuits from its owners' personal assets (home, savings), enabling rational business risk-taking.",
    },
    analogy: {
      fa: "مثل دیوارهٔ ضدآب میان اتاق‌های کشتی: اگر شرکت دچار بحران مالی شد، آب وارد زندگی شخصی بنیان‌گذار نمی‌شود.",
      en: "A legal firewall keeping business liabilities contained inside the company entity rather than draining personal savings.",
    },
    inConversation: {
      fa: "«ثبت شرکت با مسئولیت محدود و تفکیک حساب بانکی شخصی از شرکتی، اولین گام حرفه‌ای هر کسب‌وکار است.»",
      en: "“Forming an LLC or corporation protects personal assets—so long as you respect corporate formalities.”",
    },
    related: ["Piercing the Corporate Veil", "Fiduciary Duty", "B-Corp & Cooperative"],
  },
  {
    term: "Piercing the Corporate Veil",
    fa: "کنارزدن حجاب شخصیت حقوقی",
    category: "contracts-law",
    definition: {
      fa: "حکم استثنایی دادگاه که در صورت تقلب یا قاطی‌کردن حساب‌های شخصی و شرکتی (Commingling)، سپر مسئولیت محدود را لغو می‌کند و سهام‌داران را شخصاً مسئول پرداخت بدهی‌ها و خسارت‌های شرکت می‌داند.",
      en: "A court remedy stripping away limited liability and holding owners personally liable when they commit fraud or commingle personal and company funds.",
    },
    spotlight: "niche",
    analogy: {
      fa: "اگر خودت مرز حساب شرکت و جیب شخصیت را رعایت نکنی، دادگاه هم به دیوار محافظ شرکت احترام نمی‌گذارد.",
      en: "Treat the company bank account like your personal wallet, and courts can treat your personal assets as the company's.",
    },
    inConversation: {
      fa: "«پرداخت اجارهٔ خانهٔ شخصی از حساب شرکت، ساده‌ترین راه برای خطر Piercing the Corporate Veil است.»",
      en: "“Never mix personal and business accounts—commingling invites piercing the corporate veil.”",
    },
    related: ["Limited Liability (LLC / Corp)", "Fiduciary Duty", "Limitation of Liability"],
  },
  {
    term: "Non-Disclosure Agreement (NDA)",
    fa: "قرارداد عدم افشا و محرمانگی (NDA)",
    category: "contracts-law",
    definition: {
      fa: "قرارداد یک‌طرفه یا دوطرفه‌ای که طرفین را ملزم می‌کند اطلاعات محرمانه، اسرار تجاری، کد منبع یا داده‌های مشتری ردوبدل‌شده را صرفاً برای هدف مشخص به کار ببرند و افشا نکنند.",
      en: "A unilateral or mutual contract legally prohibiting recipients from disclosing or misusing confidential technical, financial, or customer information.",
    },
    analogy: {
      fa: "قفل قانونی روی اطلاعات حساس پیش از نشان‌دادن فرمول محرمانه به شریک یا پیمانکار.",
      en: "A legal confidentiality seal before sharing proprietary designs, code, or pricing with an outside party.",
    },
    inConversation: {
      fa: "«برای کار با پیمانکار یا شریک تجاری NDA دوطرفه استاندارد است، اما اکثر سرمایه‌گذاران VC در جلسهٔ اول NDA امضا نمی‌کنند.»",
      en: "“Mutual NDAs are standard with vendors and enterprise clients, though early-stage VCs rarely sign them for pitches.”",
    },
    related: ["Trade Secret", "Master Service Agreement (MSA)", "Due Diligence"],
  },
  {
    term: "Master Service Agreement (MSA)",
    fa: "قرارداد چارچوب کلان خدمات (MSA)",
    category: "contracts-law",
    definition: {
      fa: "قرارداد پایه و بلندمدت در همکاری‌های B2B که یک‌بار برای همیشه شرایط حقوقی کلی (محرمانگی، مالکیت فکری، سقف مسئولیت، حل اختلاف و پرداخت) را تثبیت می‌کند تا پروژه‌های بعدی فقط با SOW کوتاه شروع شوند.",
      en: "An umbrella B2B legal agreement settling core terms (IP, liability, payment, dispute resolution) once so future projects kick off fast via short Statements of Work.",
    },
    analogy: {
      fa: "مثل امضای یک‌بارهٔ قوانین کلی همکاری با پیمانکار تا برای هر سفارش جدید، فقط یک صفحهٔ مشخصات و قیمت (SOW) امضا کنید.",
      en: "Negotiating the rulebook once so every new project only needs a two-page scope order.",
    },
    inConversation: {
      fa: "«بیشترین زمان تیم حقوقی سر امضای اولین MSA است؛ پس از آن، تمدید و اضافه کردن خدمات جدید یک‌روزه انجام می‌شود.»",
      en: "“Once the MSA is signed, adding a second department takes a quick SOW instead of six weeks of legal review.”",
    },
    related: ["Statement of Work (SOW)", "Service Level Agreement (SLA)", "Limitation of Liability"],
  },
  {
    term: "Statement of Work (SOW)",
    fa: "شرح دقیق کار و تحویل‌دادنی‌ها (SOW)",
    category: "contracts-law",
    definition: {
      fa: "ضمیمهٔ اجرایی زیرمجموعهٔ MSA که محدودهٔ دقیق پروژه، خروجی‌های قابل‌سنجش (Deliverables)، زمان‌بندی، مبلغ، تعداد دورهای اصلاح و چیزهایی که خارج از تعهد است را روشن می‌کند.",
      en: "A project-specific schedule under an MSA specifying exact deliverables, milestones, acceptance criteria, revision limits, fees, and out-of-scope exclusions.",
    },
    analogy: {
      fa: "اگر MSA قانون اساسی رابطه باشد، SOW چک‌لیست دقیق نقاشی همان سه اتاق مشخص با قیمت و تاریخ تحویل است.",
      en: "The concrete blueprint of what gets delivered, by when, and for how much—stopping scope creep cold.",
    },
    inConversation: {
      fa: "«برای فریلنسرها و آژانس‌ها، شفاف‌بودن SOW روی تعداد اصلاحات (Revisions) تنها راه جلوگیری از کار بی‌پایان رایگان است.»",
      en: "“A crisp SOW capping revision rounds and defining out-of-scope change orders protects agency margins.”",
    },
    related: ["Master Service Agreement (MSA)", "Proof of Concept (PoC)", "Breach of Contract"],
  },
  {
    term: "Non-Compete Clause",
    fa: "بند عدم رقابت",
    category: "contracts-law",
    definition: {
      fa: "بندی که کارمند یا فروشندهٔ شرکت را پس از جدایی برای مدت و جغرافیای محدود از کار در رقیب مستقیم منع می‌کند—که در بسیاری از حوزه‌های قضایی (مثل کالیفرنیا) برای کارکنان باطل یا به‌شدت محدود است.",
      en: "A restrictive covenant barring a departing employee or business seller from competing for a defined time and geography—heavily restricted or void for employees in many jurisdictions (e.g., California).",
    },
    spotlight: "niche",
    analogy: {
      fa: "در فروش یک شرکت، بند عدم رقابت معقول مانع می‌شود فروشنده پول را بگیرد و فردا دقیقاً کنارش همان مغازه را باز کند.",
      en: "Reasonable when buying a business so the seller can't open a clone next door; often unenforceable against rank-and-file workers.",
    },
    inConversation: {
      fa: "«به جای بندهای عدم رقابت سخت و غیرقابل‌اجرا، تمرکز قانونی را روی NDA، مالکیت فکری و بند عدم جذب مشتریان (Non-Solicitation) بگذارید.»",
      en: "“Rely on clean IP assignment and confidentiality rather than overly broad non-competes that courts strike down.”",
    },
    related: ["Non-Disclosure Agreement (NDA)", "Trade Secret", "At-Will vs Fixed-Term Employment"],
  },
  {
    term: "Force Majeure",
    fa: "قوهٔ قهریه (فورس ماژور)",
    category: "contracts-law",
    definition: {
      fa: "بند قراردادی که در صورت وقوع رویدادهای غیرقابل‌پیش‌بینی و خارج از کنترل معقول طرفین (زلزله، جنگ، تعطیلی سراسری یا قطع زیرساخت ملی) تعهد اجرا را موقتاً معلق می‌کند یا جریمهٔ تأخیر را برمی‌دارد.",
      en: "A contract clause excusing or suspending performance without breach penalties when extraordinary unforeseeable events beyond reasonable control (natural disasters, war, regulatory shutdowns) strike.",
    },
    spotlight: "niche",
    analogy: {
      fa: "اگر بندر به‌خاطر طوفان شدید بسته شود، تأمین‌کننده به‌دلیل تأخیر جریمهٔ نقض عمدی قرارداد نمی‌شود—البته گران‌شدن عادی بازار فورس ماژور نیست.",
      en: "Covers a hurricane closing a port—not ordinary market price swings or poor planning.",
    },
    inConversation: {
      fa: "«بند Force Majeure باید دقیقاً فهرست مصادیق و مهلت اطلاع‌رسانی کتبی را روشن کند تا طرف مقابل نتواند از آن سوءاستفاده کند.»",
      en: "“Draft Force Majeure with explicit notice deadlines and a termination right if the disruption drags past 60 days.”",
    },
    related: ["Breach of Contract", "Risk Register", "Incoterms (FOB / CIF / DDP)"],
  },
  {
    term: "Indemnification",
    fa: "بند جبران خسارت و دفاع حقوقی (Indemnity)",
    category: "contracts-law",
    definition: {
      fa: "تعهد یک طرف قرارداد برای پرداخت هزینه‌های دفاع حقوقی و خسارت‌های ناشی از شکایت شخص ثالث (مثلاً اگر کد فروشنده حق ثبت اختراع شرکت سومی را نقض کرده باشد و آن شرکت از مشتری شکایت کند).",
      en: "A contractual promise by one party to defend and reimburse the other against third-party lawsuits and damages—most commonly for IP infringement or gross negligence.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل چتر حمایتی در قرارداد: اگر به‌خاطر خطای من شخص سومی از تو شکایت کرد، من جلو می‌ایستم و خسارت و وکیلش را می‌دهم.",
      en: "A contractual promise saying: if a third party sues you because of my IP mistake, I step in and cover the defense and damages.",
    },
    inConversation: {
      fa: "«تیم حقوقی مشتریان سازمانی تقریباً همیشه روی بند Indemnification برای نقض IP اصرار دارند، اما باید به سقف مسئولیت معقول گره بخورد.»",
      en: "“Enterprise legal teams always demand IP indemnification—just make sure it isn't an uncapped blank check.”",
    },
    related: ["Limitation of Liability", "Master Service Agreement (MSA)", "Patent"],
  },
  {
    term: "Limitation of Liability",
    fa: "سقف مسئولیت قراردادی",
    category: "contracts-law",
    definition: {
      fa: "یکی از حیاتی‌ترین بندهای هر قرارداد B2B که حداکثر خسارت قابل‌مطالبه در صورت خطا را محدود می‌کند (معمولاً معادل کل مبالغ پرداختی ۱۲ ماه اخیر) و خسارت‌های غیرمستقیم و تبعی را حذف می‌کند.",
      en: "A vital risk-cap clause limiting maximum damages recoverable under a contract—commonly capped at fees paid in the trailing 12 months—and excluding indirect consequential damages.",
    },
    spotlight: "niche",
    analogy: {
      fa: "اگر برای یک پروژهٔ ۵ هزار دلاری کار می‌کنی، بدون سقف مسئولیت یک ادعای میلیون‌دلاری می‌تواند کل شرکتت را نابود کند.",
      en: "Ensures a $10k software subscription doesn't expose a startup to a company-ending $50M consequential claim.",
    },
    inConversation: {
      fa: "«بدون بند Limitation of Liability برابر با درآمد ۱۲ ماه اخیر، هیچ قرارداد B2B را امضا نکن.»",
      en: "“Standard SaaS Limitation of Liability caps direct damages at trailing 12-month fees.”",
    },
    related: ["Indemnification", "Master Service Agreement (MSA)", "Liquidated Damages"],
  },
  {
    term: "Liquidated Damages",
    fa: "وجه التزام مقطوع (خسارت توافقی پیشینی)",
    category: "contracts-law",
    definition: {
      fa: "مبلغ مشخص و معقولی که طرفین پیشاپیش در قرارداد برای نقض معین (مثل تأخیر روزانه در تحویل پروژهٔ ساختمانی یا نقض محرمانگی) توافق می‌کنند تا نیازی به اثبات پیچیدهٔ مبلغ خسارت در دادگاه نباشد.",
      en: "A pre-agreed, reasonable estimate of damages written into a contract for specific breaches (like daily construction delays) when actual harm is hard to quantify—enforceable if not punitive.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل تعیین پیشینی «به ازای هر روز تأخیر پس از اول مهر، ۰٫۲ درصد مبلغ قرارداد کسر می‌شود» به‌جای دعوای چندساله بر سر برآورد ضرر.",
      en: "Pre-setting a fair daily delay deduction upfront rather than litigating exact lost profits years later.",
    },
    inConversation: {
      fa: "«در نظام‌های کامن‌لا، اگر وجه التزام به‌وضوح تنبیهی و غیرمتناسب باشد، دادگاه آن را به‌عنوان Penalty باطل می‌کند.»",
      en: "“Courts enforce Liquidated Damages when they reflect a genuine pre-estimate of loss, not an unfair penalty.”",
    },
    related: ["Breach of Contract", "Limitation of Liability", "Service Level Agreement (SLA)"],
  },
  {
    term: "Arbitration vs Litigation",
    fa: "داوری تجاری در برابر دادرسی دادگاهی",
    category: "contracts-law",
    definition: {
      fa: "دو مسیر رسمی حل اختلاف: «دادرسی» در دادگاه عمومی (علنی، زمان‌بر اما با حق تجدیدنظر) در برابر «داوری» نزد داور یا مرکز داوری تخصصی (محرمانه، سریع‌تر و در تجارت بین‌الملل قابل‌اجراتر، اما با امکان اعتراض محدود).",
      en: "Comparing public court Litigation (formal appeals, public record) with private Arbitration (confidential, faster, specialized arbitrators, and globally enforceable under the New York Convention).",
    },
    spotlight: "niche",
    analogy: {
      fa: "داوری مثل سپردن اختلاف به یک کارشناس بی‌طرف و محرمانه با رأی قطعی است به‌جای صف طولانی دادگاه علنی.",
      en: "Private expert dispute resolution behind closed doors versus formal public courtroom proceedings.",
    },
    inConversation: {
      fa: "«در قراردادهای فرامرزی، شرط داوری اتاق بازرگانی بین‌المللی (ICC) معمولاً بسیار قابل‌اجراتر از حکم دادگاه یک کشور است.»",
      en: "“Cross-border contracts rely on ICC or LCIA arbitration because arbitral awards enforce internationally far more easily.”",
    },
    related: ["Jurisdiction & Governing Law", "Breach of Contract", "Master Service Agreement (MSA)"],
  },
  {
    term: "Escrow Agreement",
    fa: "حساب امانی (اسکرو)",
    category: "contracts-law",
    definition: {
      fa: "نگهداری پول، سهام یا حتی کد منبع نرم‌افزار نزد یک شخص ثالث بی‌طرف و معتبر تا زمانی که شرط مشخص قرارداد (تحویل کالا، پاس‌شدن تست یا نبودن بدهی پنهان) محقق شود و سپس آزاد گردد.",
      en: "Placing funds, shares, or software source code with a neutral third-party escrow agent until agreed contractual conditions or milestones are verified.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل تحویل پول خرید خانه به امین بی‌طرف که فقط لحظهٔ امضای سند قطعی، پول را به فروشنده می‌دهد.",
      en: "A trusted neutral middleman holding payment until the delivery is confirmed—protecting both buyer and seller.",
    },
    inConversation: {
      fa: "«در معاملات خرید شرکت (M&A)، معمولاً ۱۰ درصد مبلغ برای ۱۲ ماه در Escrow می‌ماند تا در صورت کشف بدهی پنهان جبران شود.»",
      en: "“M&A deals often hold 10% in escrow for a year to cover potential post-closing warranty claims.”",
    },
    related: ["Due Diligence", "Letter of Credit (L/C)", "Statement of Work (SOW)"],
  },
  {
    term: "Jurisdiction & Governing Law",
    fa: "قانون حاکم و مرجع صلاحیت‌دار حل اختلاف",
    category: "contracts-law",
    definition: {
      fa: "دو بند مهم انتهای قرارداد: «قانون حاکم» (تفسیر قرارداد طبق قوانین کدام کشور/ایالت انجام شود) و «صلاحیت قضایی» (اختلاف دقیقاً در دادگاه یا مرکز داوری کدام شهر رسیدگی شود).",
      en: "Two distinct closing clauses specifying which legal system interprets the contract (Governing Law) and in which city or tribunal disputes must be filed (Jurisdiction/Venue).",
    },
    analogy: {
      fa: "قانون حاکم می‌گوید بازی با قوانین کدام ورزش انجام شود؛ صلاحیت قضایی می‌گوید مسابقه دقیقاً در کدام استادیوم برگزار گردد.",
      en: "Governing Law picks the rulebook; Jurisdiction picks the stadium where any dispute is played.",
    },
    inConversation: {
      fa: "«امضای قرارداد با صلاحیت دادگاه کشوری در آن سر دنیا عملاً یعنی در صورت اختلاف، هزینهٔ پیگیری از خود قرارداد بیشتر می‌شود.»",
      en: "“Never ignore the Jurisdiction clause—litigating across an ocean can cost more than the contract itself.”",
    },
    related: ["Arbitration vs Litigation", "Boilerplate Clauses", "Master Service Agreement (MSA)"],
  },
  {
    term: "Breach of Contract",
    fa: "نقض قرارداد و مهلت اصلاح (Cure Period)",
    category: "contracts-law",
    definition: {
      fa: "عدم اجرای تعهد قراردادی بدون عذر موجه؛ در قراردادهای حرفه‌ای بین «نقض جزئی» و «نقض اساسی (Material Breach)» تفکیک می‌شود و معمولاً مهلت اصلاح (مثلاً ۳۰ روزه) پیش از فسخ داده می‌شود.",
      en: "Failure to fulfill a binding contractual promise without legal excuse—professionally structured with a written notice and 15–30 day 'Cure Period' before termination for material breach.",
    },
    analogy: {
      fa: "مهلت اصلاح (Cure Period) مثل کارت زرد و فرصت رفع ایراد پیش از اخراج فوری از زمین است.",
      en: "A cure period gives a partner thirty days to fix an honest mistake before the nuclear option of termination.",
    },
    inConversation: {
      fa: "«اضافه کردن مهلت اصلاح ۳۰ روزه پیش از فسخ به‌خاطر نقض، جلوی لغو ناگهانی قرارداد روی یک اشتباه سادهٔ فاکتور را می‌گیرد.»",
      en: "“Always include a 30-day cure period for non-payment or minor breaches before termination triggers.”",
    },
    related: ["Liquidated Damages", "Force Majeure", "Statement of Work (SOW)"],
  },
  {
    term: "At-Will vs Fixed-Term Employment",
    fa: "استخدام نامعین (At-Will) در برابر قرارداد مدت‌دار",
    category: "contracts-law",
    definition: {
      fa: "تفاوت دو نظام رایج استخدام: در نظام At-Will (رایج در آمریکا) هر طرف می‌تواند در هر زمان بدون علت خاص (جز تبعیض غیرقانونی) همکاری را پایان دهد؛ در قرارداد مدت‌دار یا نظام‌های حمایتی (اروپا و ایران) پایان همکاری مستلزم مهلت اعلام (Notice)، علت موجه یا سنوات است.",
      en: "Comparing US-style At-Will employment (terminable by either side for any lawful reason) with Fixed-Term or statutory notice-period regimes common across Europe and most global labor laws.",
    },
    analogy: {
      fa: "مثل تفاوت اجارهٔ روزانهٔ انعطاف‌پذیر در برابر اجاره‌نامهٔ یک‌ساله با قواعد مشخص فسخ و مهلت تخلیه.",
      en: "Flexible month-to-month rules versus a fixed-term lease with formal notice periods and severance protections.",
    },
    inConversation: {
      fa: "«هنگام استخدام بین‌المللی، کپی‌کردن قرارداد At-Will آمریکایی برای کارمند اروپایی از نظر قانونی غیرقابل‌اجراست.»",
      en: "“Never copy-paste a US at-will offer letter for a German or French hire—local statutory labor rules override it.”",
    },
    related: ["Independent Contractor vs Employee", "Non-Compete Clause", "Work Made for Hire"],
  },
  {
    term: "Independent Contractor vs Employee",
    fa: "تفکیک پیمانکار مستقل از کارمند رسمی",
    category: "contracts-law",
    definition: {
      fa: "مرز قانونی و مالیاتی میان پیمانکار مستقل (که ابزار، ساعت کار و روش اجرا را خودش تعیین می‌کند و چند کارفرما دارد) و کارمند تمام‌وقت (تحت کنترل مستقیم شرکت با بیمه و مزایا). برچسب اشتباه (Misclassification) جریمه‌های سنگین دارد.",
      en: "The legal tax and labor distinction between an autonomous contractor (controls own hours, tools, and clients) and a statutory employee—misclassifying workers triggers steep back taxes and penalties.",
    },
    analogy: {
      fa: "پیمانکار مثل لوله‌کش مستقلی است که با ابزار خودش می‌آید و خروجی تحویل می‌دهد؛ کارمند عضو رسمی تیم تحت برنامه و نظارت روزمره است.",
      en: "You tell a contractor what outcome you need; you control when, where, and how an employee works.",
    },
    inConversation: {
      fa: "«صرف نوشتن عنوان «پیمانکار» بالای قرارداد کافی نیست؛ اگر ساعت کاری اجباری و انحصار کامل داشته باشد، اداره کار او را کارمند می‌شناسد.»",
      en: "“Labeling a full-time controlled worker a 'contractor' won't survive a labor audit—substance beats title.”",
    },
    related: ["At-Will vs Fixed-Term Employment", "Work Made for Hire", "Outsourcing vs Nearshoring"],
  },
  {
    term: "Letter of Intent (LOI)",
    fa: "تفاهم‌نامه و اظهارنامهٔ قصد معامله (LOI)",
    category: "contracts-law",
    definition: {
      fa: "سند مقدماتی در خرید شرکت‌ها، همکاری‌های کلان یا فروش سازمانی که چارچوب قیمت، زمان‌بندی ارزیابی (Due Diligence) و دورهٔ انحصار (Exclusivity) را پیش از قرارداد قطعی ثبت می‌کند.",
      en: "A preliminary agreement in M&A or major commercial deals outlining headline price, exclusivity window, and due-diligence roadmap before signing definitive contracts.",
    },
    analogy: {
      fa: "مثل قولنامهٔ اولیه با تعهد «تا ۳۰ روز با خریدار دیگری مذاکره نکن» تا بررسی‌های فنی و حقوقی تمام شود.",
      en: "A formal engagement ring before the wedding contract—locking exclusivity while both sides verify details.",
    },
    inConversation: {
      fa: "«در فروش استارتاپ، امضای LOI پایان کار نیست؛ تازه مرحلهٔ حساس Due Diligence و مذاکرهٔ جزئیات شروع می‌شود.»",
      en: "“An acquisition LOI is mostly non-binding—except for the confidentiality and no-shop exclusivity clauses.”",
    },
    related: ["Term Sheet", "Due Diligence", "Non-Disclosure Agreement (NDA)"],
  },
  {
    term: "Boilerplate Clauses",
    fa: "بندهای استاندارد انتهای قرارداد",
    category: "contracts-law",
    definition: {
      fa: "مجموعه بندهای ظاهراً تکراری انتهای قرارداد (مثل تمامیت قرارداد / Entire Agreement، تفکیک‌پذیری / Severability، ممنوعیت واگذاری بدون اجازه / Assignment و نحوهٔ اصلاح کتبی) که در روز اختلاف سرنوشت‌ساز می‌شوند.",
      en: "Standardized closing provisions—Entire Agreement, Severability, Assignment, Notices, and Amendments—that look routine yet decide real outcomes when disputes arise.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل پیچ‌ومهره‌های زیر شاسی ماشین: هیچ‌کس هنگام خرید به آن‌ها نگاه نمی‌کند، اما اگر شل باشند در دست‌انداز اول همه‌چیز باز می‌شود.",
      en: "The structural bolts at the back of a contract—ignored on sunny days, decisive when things go wrong.",
    },
    inConversation: {
      fa: "«بند Entire Agreement یعنی وعده‌های شفاهی فروشنده در جلسه اگر در متن قرارداد نیامده باشد، هیچ اعتباری ندارد.»",
      en: "“An Entire Agreement clause means verbal promises from sales calls vanish unless written into the contract.”",
    },
    related: ["Jurisdiction & Governing Law", "Master Service Agreement (MSA)", "Breach of Contract"],
  },
  {
    term: "Copyright",
    fa: "حق نشر و کپی‌رایت",
    category: "ip-compliance",
    definition: {
      fa: "حمایت قانونی خودکار از «بیان مشخص و ملموس» یک اثر اصیل (کد نرم‌افزار، متن، طراحی گرافیک، موسیقی و ویدیو)—توجه: کپی‌رایت از خودِ اجرای اثر محافظت می‌کند، نه از یک ایدهٔ خام کلی.",
      en: "Automatic legal protection covering the original tangible expression of creative works (code, text, UI art, music, video)—protecting expression, never abstract ideas.",
    },
    analogy: {
      fa: "هرکسی می‌تواند داستان «پسر جادوگر در مدرسه» را بنویسد (ایده)، اما کسی حق کپی‌کردن متن و شخصیت‌های دقیق هری پاتر را ندارد (بیان).",
      en: "Anyone can write a space opera (idea), but nobody can copy Star Wars scripts or characters (expression).",
    },
    inConversation: {
      fa: "«کد نرم‌افزار، مستندات و تصویرسازی‌های سایت همگی به‌طور خودکار مشمول کپی‌رایت هستند.»",
      en: "“Source code is protected under copyright law the moment it's fixed in a repository.”",
    },
    related: ["Work Made for Hire", "Open-Source License (MIT / GPL)", "Trademark"],
  },
  {
    term: "Trademark",
    fa: "علامت تجاری ثبت‌شده (برند)",
    category: "ip-compliance",
    definition: {
      fa: "حمایت قانونی از نام، لوگو، شعار یا هویت بصری متمایزی که منبع کالا یا خدمت شما را در بازار از رقبا جدا می‌کند و جلوی گمراه‌شدن مشتریان توسط مقلدان را می‌گیرد.",
      en: "Legal protection for brand names, logos, slogans, and distinctive trade dress that identify commercial origin and prevent consumer confusion.",
    },
    analogy: {
      fa: "مثل پلاک و امضای انحصاری مغازه در طبقهٔ کاری خودش تا هیچ‌کس نتواند با اسم مشابه مشتریان شما را منحرف کند.",
      en: "Your brand's legal fingerprint in its market class—preventing look-alike rivals from riding on your trust.",
    },
    inConversation: {
      fa: "«قبل از چاپ بسته‌بندی و تبلیغات، حتماً جست‌وجوی Trademark در کلاس کاری خودتان انجام دهید تا مجبور به تغییر نام پرهزینه نشوید.»",
      en: "“Run a trademark clearance search in your exact Nice class before investing in brand identity.”",
    },
    related: ["Brand Equity", "Copyright", "Franchise Model"],
  },
  {
    term: "Patent",
    fa: "ثبت اختراع (پتنت)",
    category: "ip-compliance",
    definition: {
      fa: "حق انحصاری موقت (معمولاً ۲۰ سال از تاریخ ثبت) که دولت در ازای افشای عمومی کامل یک اختراع فنی «نو، غیربدیهی و کاربردی» اعطا می‌کند تا مخترع بتواند جلوی ساخت و فروش بدون اجازه را بگیرد.",
      en: "A time-limited government monopoly (typically 20 years) granted for a novel, non-obvious technical invention in exchange for public disclosure of how it works.",
    },
    analogy: {
      fa: "معامله با جامعه: تو نقشهٔ دقیق اختراعت را عمومی می‌کنی و جامعه ۲۰ سال حق انحصاری تجاری‌سازی به تو می‌دهد.",
      en: "A bargain with society: publish your exact blueprint today in exchange for 20 years of commercial exclusivity.",
    },
    inConversation: {
      fa: "«برای فناوری‌های عمیق و دارو پتنت حیاتی است، اما اگر فرمول را می‌شود محرمانه نگه داشت (مثل کوکاکولا)، Trade Secret عمر نامحدود دارد.»",
      en: "“Patent hardware breakthroughs that can be reverse-engineered; keep hidden backend formulas as trade secrets.”",
    },
    related: ["Trade Secret", "Indemnification", "Competitive Moat"],
  },
  {
    term: "Trade Secret",
    fa: "راز تجاری محرمانه",
    category: "ip-compliance",
    definition: {
      fa: "اطلاعات ارزشمند تجاری یا فنی (فرمول، الگوریتم، فهرست تأمین‌کنندگان یا داده‌های قیمت‌گذاری) که تا زمانی که محرمانه بماند و شرکت اقدامات معقول حفاظتی (مثل NDA و کنترل دسترسی) انجام دهد، بدون محدودیت زمانی حمایت قانونی دارد.",
      en: "Commercially valuable confidential information (recipes, algorithms, supplier pricing) protected indefinitely—so long as the owner takes reasonable steps to keep it secret.",
    },
    analogy: {
      fa: "فرمول نوشابهٔ کوکاکولا یا الگوریتم رتبه‌بندی گوگل: به‌جای پتنت ۲۰ ساله، برای همیشه پشت گاوصندوق و NDA می‌ماند.",
      en: "Coca-Cola's syrup formula or WD-40—unpatented on purpose so competitors never see the blueprint after 20 years.",
    },
    inConversation: {
      fa: "«اگر دسترسی به یک فایل را بدون محدودیت برای همه باز بگذاری، در دادگاه دیگر نمی‌توانی ادعا کنی Trade Secret بوده است.»",
      en: "“Trade secret status evaporates unless you enforce real access controls and NDAs.”",
    },
    related: ["Patent", "Non-Disclosure Agreement (NDA)", "Non-Compete Clause"],
  },
  {
    term: "Work Made for Hire",
    fa: "مالکیت آثار تولیدشده در سفارش کار (IP Assignment)",
    category: "ip-compliance",
    definition: {
      fa: "اصل و بند حیاتی مالکیت فکری که مشخص می‌کند مالکیت کد، لوگو یا محتوای ساخته‌شده توسط کارمند یا فریلنسر به شرکت کارفرما منتقل شود—نکتهٔ طلایی: برای فریلنسرها بدون بند کتبی انتقال مالکیت، قانوناً خود فریلنسر مالک کپی‌رایت می‌ماند!",
      en: "The IP doctrine and assignment clause transferring ownership of created code, art, or copy to the hiring company—crucially, independent contractors keep copyright unless assigned explicitly in writing.",
    },
    spotlight: "niche",
    analogy: {
      fa: "پرداخت پول به یک طراح آزاد بدون بند کتبی انتقال IP، مثل پرداخت پول بلیت سینماست: حق تماشا داری اما مالک فیلم نیستی.",
      en: "Paying a freelancer's invoice doesn't automatically transfer copyright—you need an explicit written IP assignment.",
    },
    inConversation: {
      fa: "«در قرارداد هر پیمانکار حتماً بند Work Made for Hire و انتقال کامل مالکیت فکری پس از تسویه حساب را بیاورید.»",
      en: "“Never hire a contractor to build core code or logos without a written IP Assignment clause.”",
    },
    related: ["Copyright", "Independent Contractor vs Employee", "Due Diligence"],
  },
  {
    term: "Open-Source License (MIT / GPL)",
    fa: "مجوزهای متن‌باز (آسان‌گیر MIT در برابر کپی‌لفت GPL)",
    category: "ip-compliance",
    definition: {
      fa: "قواعد قانونی استفاده از نرم‌افزار متن‌باز: مجوزهای آسان‌گیر (MIT، Apache 2.0) اجازهٔ استفاده در محصولات تجاری بسته را می‌دهند، اما مجوزهای Copyleft (مثل GPL/AGPL) ممکن است شما را ملزم به انتشار کد مشتق‌شده کنند.",
      en: "Legal rules governing open-source reuse: permissive licenses (MIT, Apache 2.0) allow proprietary commercial embedding, whereas strong copyleft (GPL/AGPL) can mandate open-sourcing derivative code.",
    },
    spotlight: "niche",
    analogy: {
      fa: "MIT یعنی «از این آجر هر ساختمانی می‌خواهی بساز، فقط اسم مرا بنویس»؛ GPL یعنی «اگر این آجر را در خانه‌ات گذاشتی، نقشهٔ کل خانه هم باید رایگان و باز بماند.»",
      en: "MIT says 'build whatever you like with credit'; GPL says 'share your improvements under the same open rules.'",
    },
    inConversation: {
      fa: "«در ارزیابی Due Diligence، وجود یک کتابخانهٔ AGPL در هستهٔ محصول بسته می‌تواند معاملهٔ خرید شرکت را متوقف کند.»",
      en: "“Audit your dependency tree before M&A—an accidental AGPL package in proprietary backend code is a major legal blocker.”",
    },
    related: ["Copyright", "Due Diligence", "Terms of Service (ToS)"],
  },
  {
    term: "GDPR & Data Privacy",
    fa: "مقررات حفاظت از داده‌های شخصی (GDPR)",
    category: "ip-compliance",
    definition: {
      fa: "استاندارد طلایی حریم خصوصی اتحادیهٔ اروپا (و الگوی جهانی) بر پایهٔ کمینه‌سازی داده، رضایت شفاف، حق دسترسی و حذف داده توسط کاربر، و اطلاع‌رسانی سریع در صورت نشت اطلاعات.",
      en: "The European Union's global benchmark privacy regulation mandating lawful basis, data minimization, transparent consent, right to erasure, and rapid breach reporting.",
    },
    analogy: {
      fa: "دادهٔ شخصی کاربر مال شرکت نیست؛ امانتی است که کاربر برای یک کار مشخص دست شما سپرده و هر زمان بخواهد می‌تواند پس بگیرد یا پاک کند.",
      en: "Personal data belongs to the user, not your database—collect only what you truly need and delete it on request.",
    },
    inConversation: {
      fa: "«رعایت اصول حریم خصوصی از روز اول (Privacy by Design) بسیار ارزان‌تر از بازنویسی سیستم پس از شکایت است.»",
      en: "“Building data minimization and deletion flows early is far cheaper than retrofitting GDPR later.”",
    },
    related: ["Data Controller vs Processor", "SOC 2 Compliance", "Terms of Service (ToS)"],
  },
  {
    term: "Data Controller vs Processor",
    fa: "کنترل‌کنندهٔ داده در برابر پردازشگر داده",
    category: "ip-compliance",
    definition: {
      fa: "تفکیک حقوقی کلیدی در قراردادهای حریم خصوصی (DPA): «کنترل‌کننده» شرکتی است که تصمیم می‌گیرد چرا و چگونه دادهٔ کاربر جمع‌آوری شود؛ «پردازشگر» ارائه‌دهندهٔ ابزار (مثل سرویس ایمیل یا SaaS شما) است که صرفاً به دستور کنترل‌کننده داده را پردازش می‌کند.",
      en: "The core privacy role split: a Data Controller decides why and how personal data is used (your B2B customer), while a Data Processor handles it strictly on the controller's instructions (your SaaS).",
    },
    spotlight: "niche",
    analogy: {
      fa: "شرکت مشتری صاحب پرونده‌ها و تصمیم‌گیرنده (Controller) است و نرم‌افزار ابری شما مثل شرکت بایگانی امانت‌دار (Processor).",
      en: "Your B2B customer is the physician deciding what records to keep (Controller); your cloud tool is the secure vault (Processor).",
    },
    inConversation: {
      fa: "«هر مشتری اروپایی B2B پیش از خرید، امضای ضمیمهٔ پردازش داده (DPA) را با تعیین نقش Processor می‌خواهد.»",
      en: "“Have a ready-to-sign Data Processing Addendum (DPA) clarifying your role as a Data Processor.”",
    },
    related: ["GDPR & Data Privacy", "SOC 2 Compliance", "Master Service Agreement (MSA)"],
  },
  {
    term: "SOC 2 Compliance",
    fa: "گواهی انطباق امنیتی SOC 2",
    category: "ip-compliance",
    definition: {
      fa: "ممیزی مستقل امنیت و کنترل‌های داخلی سرویس‌های ابری بر پایهٔ پنج اصل اعتماد (امنیت، دسترس‌پذیری، یکپارچگی، محرمانگی و حریم خصوصی). Type I وضعیت یک روز را می‌سنجد و Type II عملکرد مستمر در ۳ تا ۱۲ ماه را.",
      en: "An independent third-party audit verifying a cloud vendor's security controls across Trust Services Criteria—Type I checks design at a point in time, while Type II verifies ongoing operation over months.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل گواهی بهداشت و ایمنی ممیزی‌شده برای رستوران تا مشتریان سازمانی مجبور نباشند خودشان وارد آشپزخانه شوند و تک‌تک یخچال‌ها را چک کنند.",
      en: "An audited security passport proving to enterprise buyers that your controls work continuously, not just on paper.",
    },
    inConversation: {
      fa: "«گرفتن SOC 2 Type II زمان عبور از بررسی امنیتی مشتریان بانکی را از دو ماه به سه روز کاهش داد.»",
      en: "“Earning SOC 2 Type II cut enterprise security questionnaire reviews from two months down to three days.”",
    },
    related: ["Enterprise Sales Cycle", "GDPR & Data Privacy", "Data Controller vs Processor"],
  },
  {
    term: "Terms of Service (ToS)",
    fa: "شرایط استفاده از خدمات (ToS)",
    category: "ip-compliance",
    definition: {
      fa: "قرارداد عمومی میان وب‌سایت/اپلیکیشن و کاربرانش که قواعد استفادهٔ مجاز، قوانین حساب کاربری، شرایط پرداخت/لغو اشتراک، مالکیت محتوا و حدود مسئولیت سرویس را مشخص می‌کند.",
      en: "The binding public user agreement defining acceptable use, subscription billing/cancellation rules, user-content licensing, and platform liability limits.",
    },
    analogy: {
      fa: "مثل تابلو قوانین ورود و استفاده از یک باشگاه یا پارکینگ عمومی که پیش از ثبت‌نام با تیک شفاف (Clickwrap) پذیرفته می‌شود.",
      en: "The house rules of your digital service—enforceable when accepted clearly via active clickwrap rather than hidden footers.",
    },
    inConversation: {
      fa: "«تیک صریح پذیرش Terms of Service هنگام ثبت‌نام (Clickwrap) بسیار معتبرتر از لینک مخفی در فوتر (Browsewrap) است.»",
      en: "“Use an explicit clickwrap checkbox for Terms of Service—courts routinely reject silent browsewrap footers.”",
    },
    related: ["Limitation of Liability", "GDPR & Data Privacy", "Open-Source License (MIT / GPL)"],
  },
  {
    term: "Antitrust & HHI",
    fa: "قوانین ضدانحصار و شاخص تمرکز بازار (HHI)",
    category: "negotiation-niche",
    definition: {
      fa: "قوانین رقابت برای جلوگیری از تبانی قیمتی (Price Fixing) و انحصار مخرب؛ نهادهای رگولاتوری از شاخص هرفیندال-هیرشمن (HHI — مجموع مربع سهم بازار شرکت‌ها) برای سنجش تمرکز پیش از تأیید ادغام‌های بزرگ استفاده می‌کنند.",
      en: "Competition laws prohibiting cartels, price fixing, and abusive monopolies—regulators use the Herfindahl-Hirschman Index (HHI, sum of squared market shares) to scrutinize mergers.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل داوری که اجازه نمی‌دهد دو تیم رقیب پشت پرده روی نتیجه توافق کنند یا یک نفر همهٔ فروشگاه‌های نان شهر را بخرد و قیمت را ده برابر کند.",
      en: "Rules banning rival firms from rigging prices behind closed doors or merging into an unchecked monopoly.",
    },
    inConversation: {
      fa: "«حتی گفت‌وگوی دوستانه با رقیب دربارهٔ «حداقل قیمت یا سقف حقوق نیروها» می‌تواند نقض سنگین قوانین Antitrust محسوب شود.»",
      en: "“Even casual emails with competitors about pricing floors or no-poach pacts trigger severe antitrust liability.”",
    },
    related: ["Porter's Five Forces", "Competitive Moat", "Price Discrimination"],
  },
  {
    term: "Incoterms (FOB / CIF / DDP)",
    fa: "اینکوترمز در تجارت بین‌الملل (FOB، CIF، DDP)",
    category: "negotiation-niche",
    definition: {
      fa: "قواعد استاندارد اتاق بازرگانی بین‌الملل (ICC) که دقیقاً تعیین می‌کند در حمل‌ونقل بین‌المللی کالا، در کدام نقطه جغرافیایی هزینه و ریسک خسارت از فروشنده به خریدار منتقل می‌شود: FOB (روی عرشهٔ کشتی مبدأ)، CIF (هزینه+بیمه+کرایه تا بندر مقصد) و DDP (تحویل ترخیص‌شده در انبار خریدار).",
      en: "ICC's global trade rules defining the exact point where shipping cost, customs, and loss risk transfer from seller to buyer: FOB (on board origin vessel), CIF (cost/insurance/freight to destination port), and DDP (delivered duty paid to buyer's door).",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل تعیین خط دقیق وسط زمین که اگر کانتینر وسط اقیانوس آسیب دید، دقیقاً بیمهٔ فروشنده پاسخگوست یا خریدار.",
      en: "Drawing the exact geographical handoff line so nobody argues over who insures the cargo mid-ocean.",
    },
    inConversation: {
      fa: "«همیشه روی پیش‌فاکتور واردات بپرس قیمت FOB بندر مبدأ است یا CIF—تفاوت کرایه و بیمه می‌تواند ۲۰٪ کل معامله باشد.»",
      en: "“Always check whether a supplier quote is EXW, FOB Shanghai, or DDP—freight and customs duties change landed cost massively.”",
    },
    related: ["Letter of Credit (L/C)", "Force Majeure", "Lead Time"],
  },
  {
    term: "Letter of Credit (L/C)",
    fa: "اعتبار اسنادی بانکی (L/C)",
    category: "negotiation-niche",
    definition: {
      fa: "تعهد کتبی بانک خریدار در تجارت بین‌الملل که تضمین می‌کند به‌محض ارائهٔ اسناد دقیق ارسال و بارنامهٔ سالم توسط فروشنده، مبلغ معامله را پرداخت کند—پل اعتماد میان دو شرکت در دو کشور متفاوت.",
      en: "A bank-backed payment guarantee in international trade promising to pay the exporter strictly upon presenting compliant shipping and inspection documents.",
    },
    spotlight: "niche",
    analogy: {
      fa: "خریدار می‌ترسد پیش‌پرداخت بدهد و جنس نیاید؛ فروشنده می‌ترسد جنس بفرستد و پول نگیرد—بانک با L/C وسط می‌ایستد و هر دو را مطمئن می‌کند.",
      en: "The international trade bridge: the exporter trusts the bank's promise, and the buyer trusts that payment releases only upon verified shipping docs.",
    },
    inConversation: {
      fa: "«در سفارش‌های صادراتی بالای ۱۰۰ هزار دلار، باز کردن اعتبار اسنادی دیداری (Sight L/C) ریسک نکول را نزدیک صفر می‌کند.»",
      en: "“Using an irrevocable Sight L/C protects exporters shipping high-value cargo to first-time overseas buyers.”",
    },
    related: ["Incoterms (FOB / CIF / DDP)", "Escrow Agreement", "Consignment"],
  },
  {
    term: "Transfer Pricing",
    fa: "قیمت‌گذاری انتقالی میان شرکت‌های گروه",
    category: "negotiation-niche",
    definition: {
      fa: "قوانین مالیاتی بین‌المللی برای تعیین قیمت معاملات میان شعبه‌های یک شرکت چندملیتی در کشورهای مختلف بر اساس «اصل رقابت آزاد» (Arm's Length Principle) تا شرکت‌ها نتوانند سود را مصنوعی به کشورهای کم‌مالیات منتقل کنند.",
      en: "International tax rules requiring intercompany sales between subsidiaries in different countries to be priced at fair market 'Arm's Length' rates rather than artificially shifting profits.",
    },
    spotlight: "niche",
    analogy: {
      fa: "اگر شعبهٔ شرکت در کشور الف به شعبهٔ کشور ب نرم‌افزار می‌فروشد، باید همان قیمتی را بزند که به یک غریبهٔ واقعی می‌فروخت.",
      en: "Your Irish and US subsidiaries must bill each other the same fair price two independent strangers would negotiate.",
    },
    inConversation: {
      fa: "«به‌محض تأسیس شعبهٔ دوم در کشور دیگر، مستندسازی Transfer Pricing برای جلوگیری از مالیات مضاعف ضروری است.»",
      en: "“Once a SaaS startup opens an overseas subsidiary, clean transfer-pricing documentation prevents double-tax audits.”",
    },
    related: ["Limited Liability (LLC / Corp)", "Margin vs Markup", "Jurisdiction & Governing Law"],
  },
  {
    term: "Consignment",
    fa: "فروش امانی (کانساینمنت)",
    category: "negotiation-niche",
    definition: {
      fa: "مدل توزیعی که در آن تولیدکننده کالا را در فروشگاه یا گالری قرار می‌دهد اما مالکیت کالا تا لحظهٔ فروش به مشتری نهایی نزد تولیدکننده می‌ماند و فروشگاه فقط پس از فروش، سهم توافق‌شده را تسویه می‌کند.",
      en: "A retail arrangement where a supplier places inventory in a store while retaining legal ownership until the item sells to an end shopper, minimizing retailer upfront risk.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل گذاشتن کتاب یا اثر هنری در گالری: گالری بابت چیدن در ویترین پولی پیش‌پرداخت نمی‌دهد و بعد از فروش ۳۰٪ کمیسیون برمی‌دارد.",
      en: "Like placing artwork in a gallery—you get paid when a collector buys it, and unsold pieces return to you.",
    },
    inConversation: {
      fa: "«فروش امانی ورود برند نوپا به فروشگاه‌های معتبر را آسان می‌کند، اما فشار نقدینگی و ریسک کالای فروش‌نرفته روی تولیدکننده است.»",
      en: "“Consignment gets indie brands onto flagship shelves quickly, though working-capital risk stays on the maker.”",
    },
    related: ["Channel Partnerships", "Reseller & VAR", "Safety Stock"],
  },
  {
    term: "BATNA",
    fa: "بهترین جایگزین در صورت شکست مذاکره (BATNA)",
    category: "negotiation-niche",
    definition: {
      fa: "مفهوم کلیدی راجر فیشر و ویلیام یوری (دانشگاه هاروارد): بهترین گزینهٔ واقعی و قابل‌اجرایی که اگر همین الان میز مذاکره را بدون توافق ترک کنید در دست دارید. قدرت واقعی شما در مذاکره دقیقاً به قوت BATNA شما وابسته است.",
      en: "Harvard Negotiation Project's core concept—Best Alternative to a Negotiated Agreement: your strongest concrete fallback if talks collapse, which sets your true walk-away power.",
    },
    analogy: {
      fa: "اگر دو پیشنهاد شغلی خوب دیگر روی میز داشته باشی، در مذاکرهٔ حقوق با آرامش کامل صحبت می‌کنی چون BATNA قدرتمندی داری.",
      en: "Walking into a salary negotiation with two strong competing offers gives you an unshakable BATNA.",
    },
    inConversation: {
      fa: "«قبل از ورود به جلسهٔ تمدید اجاره یا جذب سرمایه، قوی‌کردن BATNA مهم‌تر از حفظ‌کردن ترفندهای کلامی است.»",
      en: "“Improve your BATNA before entering the room—nothing creates calm leverage like a genuine alternative.”",
    },
    related: ["ZOPA (Zone of Possible Agreement)", "Principled Negotiation", "Anchoring (Pricing)"],
  },
  {
    term: "ZOPA (Zone of Possible Agreement)",
    fa: "ناحیهٔ توافق ممکن (ZOPA)",
    category: "negotiation-niche",
    definition: {
      fa: "بازهٔ هم‌پوشانی میان کمترین قیمتی که فروشنده حاضر به پذیرش آن است (Reservation Price فروشنده) و بیشترین قیمتی که خریدار حاضر به پرداخت آن است. اگر این دو هم‌پوشانی نداشته باشند، هیچ معاملهٔ منطقی ممکن نیست.",
      en: "The bargaining overlap between the seller's minimum walk-away price and the buyer's maximum willingness to pay—where every mutually beneficial deal lives.",
    },
    spotlight: "niche",
    analogy: {
      fa: "اگر فروشنده ماشین کمتر از ۸۰۰ میلیون نمی‌دهد و خریدار تا ۹۰۰ میلیون حاضر است بپردازد، بازهٔ ۸۰۰ تا ۹۰۰ میلیون همان ZOPA است.",
      en: "If a seller won't go below $80k and a buyer can pay up to $95k, the $80k–$95k strip is the ZOPA.",
    },
    inConversation: {
      fa: "«گاهی ZOPA روی قیمت وجود ندارد، اما با اضافه کردن متغیرهای دیگر مثل شرایط پرداخت یا زمان تحویل می‌توان ZOPA جدید ساخت.»",
      en: "“When price alone has a negative ZOPA, expanding the package to payment terms or duration often unlocks a deal.”",
    },
    related: ["BATNA", "Principled Negotiation", "Willingness to Pay (WTP)"],
  },
  {
    term: "Principled Negotiation",
    fa: "مذاکرهٔ اصولی و منافع‌محور (برد-برد)",
    category: "negotiation-niche",
    definition: {
      fa: "رویکرد چهاراصلِ کتاب کلاسیک Getting to Yes: ۱) جدا کردن آدم‌ها از مسئله، ۲) تمرکز بر «منافع واقعی» پشت خواسته‌ها نه موضع‌های خشک، ۳) خلق گزینه‌های برد-برد پیش از تقسیم، و ۴) استفاده از معیارهای عینی و منصفانه.",
      en: "The Harvard 'Getting to Yes' method: separate people from the problem, focus on underlying interests rather than rigid positions, invent mutual-gain options, and anchor on objective criteria.",
    },
    analogy: {
      fa: "داستان معروف دو خواهر بر سر یک پرتقال: به‌جای نصف‌کردن خشک، با پرسیدن «چرا می‌خواهی؟» می‌فهمند یکی پوستش را برای کیک می‌خواهد و دیگری آبش را!",
      en: "Two chefs arguing over one orange—asking 'why' reveals one wants the zest and the other wants the juice.",
    },
    inConversation: {
      fa: "«به‌جای جنگیدن روی درصد تخفیف (موضع)، پرسیدیم منفعت اصلی خریدار چیست؛ معلوم شد جریان نقدی این فصل بود و پرداخت قسطی معامله را بست.»",
      en: "“Focusing on underlying interests rather than price positions uncovered a quarterly billing schedule that closed the deal.”",
    },
    related: ["BATNA", "ZOPA (Zone of Possible Agreement)", "Discounting Discipline"],
  },
];
