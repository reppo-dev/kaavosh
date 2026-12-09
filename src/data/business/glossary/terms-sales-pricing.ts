/**
 * DATA FILE — Business Glossary: B2B Sales & Pricing Strategy (36 terms).
 * Consumed by: src/data/business/glossary/index.ts
 */
import type { GlossaryTerm } from "../../schema";

export const salesPricingTerms: GlossaryTerm[] = [
  {
    term: "Sales Pipeline",
    fa: "خط لولهٔ فروش (پایپ‌لاین)",
    category: "sales-b2b",
    definition: {
      fa: "نمای ساختاریافتهٔ تمام فرصت‌های فروش فعال در مراحل مشخص (سرنخ ← جلسهٔ کشف ← دمو ← پیشنهاد ← مذاکره ← بسته) که پیش‌بینی درآمد آینده را ممکن می‌کند.",
      en: "A structured visual tracker of every active deal across defined stages (Discovery → Demo → Proposal → Negotiation → Closed) used to forecast revenue.",
    },
    analogy: {
      fa: "مثل نقشهٔ رصد پروازها در برج مراقبت تا دقیقاً بدانی کدام قراردادها این ماه فرود می‌آیند و کدام‌ها در ترافیک گیر کرده‌اند.",
      en: "Like an air-traffic radar showing which deals will land this quarter and which ones are stalled in holding patterns.",
    },
    inConversation: {
      fa: "«برای رسیدن به هدف فروش فصل، ارزش کل پایپ‌لاین فعال معمولاً باید ۳ برابر سهمیهٔ هدف باشد.»",
      en: "“To hit quarterly targets reliably, we maintain 3x qualified pipeline coverage.”",
    },
    related: ["Sales Qualified Lead (SQL)", "Enterprise Sales Cycle", "Sales Quota & Commission"],
  },
  {
    term: "Lead Qualification (MEDDPICC)",
    fa: "ارزیابی صلاحیت سرنخ (MEDDPICC)",
    category: "sales-b2b",
    definition: {
      fa: "چارچوب حرفه‌ای فروش سازمانی برای سنجش واقعی بودن یک فرصت فروش بر اساس ۸ معیار: شاخص اثر (Metrics)، تصمیم‌گیرندهٔ بودجه (Economic Buyer)، معیار و فرایند تصمیم، درد شناسایی‌شده، حامی داخلی (Champion) و رقبا.",
      en: "An enterprise B2B qualification rubric auditing Metrics, Economic Buyer, Decision Criteria/Process, Paper Process, Identified Pain, Champion, and Competition.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل چک‌لیست پزشک قبل از جراحی: جلوی هدررفتن سه ماه وقت تیم روی مشتری‌ای که اصلاً بودجه ندارد را می‌گیرد.",
      en: "Like a pre-flight checklist that stops reps from burning three months chasing deals with no real budget or buyer.",
    },
    inConversation: {
      fa: "«در مرور MEDDPICC متوجه شدیم با کاربر فنی حرف زده‌ایم اما هنوز به Economic Buyer وصل نشده‌ایم.»",
      en: "“Our MEDDPICC review flagged that we still haven't met the Economic Buyer.”",
    },
    related: ["Champion & Economic Buyer", "Discovery Call", "Enterprise Sales Cycle"],
  },
  {
    term: "Discovery Call",
    fa: "جلسهٔ کشف نیاز مشتری",
    category: "sales-b2b",
    definition: {
      fa: "نخستین گفت‌وگوی عمیق فروشنده با مشتری احتمالی که هدف آن ارائهٔ اسلاید نیست، بلکه پرسیدن سوالات دقیق برای فهم درد، هزینهٔ بی‌عملی، بودجه و اولویت خرید است.",
      en: "The initial consultative sales conversation focused on listening and diagnosing the buyer's pain, urgency, and stakes—not pitching slides.",
    },
    analogy: {
      fa: "پزشک پیش از نوشتن نسخه ابتدا معاینه می‌کند و می‌پرسد کجا درد می‌کند؛ جلسهٔ کشف دقیقاً همان معاینه است.",
      en: "A doctor never prescribes before diagnosing; a discovery call diagnoses before any demo begins.",
    },
    inConversation: {
      fa: "«بهترین فروشنده‌ها در Discovery Call کمتر از ۳۰ درصد زمان را حرف می‌زنند و ۷۰ درصد گوش می‌دهند.»",
      en: "“Top reps talk under 30% of the time on a discovery call and let the buyer articulate the pain.”",
    },
    related: ["Lead Qualification (MEDDPICC)", "Sales Qualified Lead (SQL)", "Proof of Concept (PoC)"],
  },
  {
    term: "Sales Qualified Lead (SQL)",
    fa: "سرنخ واجدشرایط فروش (SQL)",
    category: "sales-b2b",
    definition: {
      fa: "مشتری محتملی که توسط تیم فروش ارزیابی شده و مشخص شده درد واقعی، تناسب با محصول، اختیار تصمیم‌گیری و جدول زمانی مشخصی برای خرید دارد.",
      en: "A vetted prospect confirmed by sales to have genuine need, ICP fit, buying authority, and active purchase intent.",
    },
    analogy: {
      fa: "تفاوت کسی که فقط از ویترین بنگاه املاک رد می‌شود با خریداری که وامش تأیید شده و دنبال بازدید خانه است.",
      en: "The difference between a browser strolling past a dealership and a pre-approved buyer ready to test-drive.",
    },
    inConversation: {
      fa: "«نرخ تبدیل MQL به SQL افت کرده؛ باید تعریف مشترک تیم بازاریابی و فروش را دوباره تنظیم کنیم.»",
      en: "“MQL-to-SQL conversion dropped—marketing and sales need to realign on qualification criteria.”",
    },
    related: ["Marketing Qualified Lead (MQL)", "Sales Pipeline", "Sales Development Rep (SDR)"],
  },
  {
    term: "Marketing Qualified Lead (MQL)",
    fa: "سرنخ واجدشرایط بازاریابی (MQL)",
    category: "sales-b2b",
    definition: {
      fa: "مخاطبی که از طریق تعامل با بازاریابی (دانلود راهنما، حضور در وبینار یا درخواست دمو) علاقهٔ اولیه نشان داده و با پروفایل مشتری هدف (ICP) هم‌خوانی دارد.",
      en: "A prospect who showed engagement through marketing touchpoints (webinar, pricing page, demo request) and fits the target buyer profile.",
    },
    analogy: {
      fa: "کسی که در نمایشگاه کتاب سراغ غرفهٔ شما آمده و شمارهٔ تماس گذاشته تا فهرست کتاب‌ها را بگیرد.",
      en: "A visitor who stops by your booth, asks specific questions, and leaves their business card.",
    },
    inConversation: {
      fa: "«تولید هزار MQL بی‌کیفیت از کتابچهٔ رایگان وقت SDRها را می‌گیرد؛ روی درخواست‌های دموی با قصد بالا تمرکز کنیم.»",
      en: "“Chasing raw e-book MQLs clogs SDR queues—prioritize high-intent demo requests instead.”",
    },
    related: ["Sales Qualified Lead (SQL)", "Ideal Customer Profile (ICP)", "Conversion Funnel"],
  },
  {
    term: "Account Executive (AE)",
    fa: "مدیر اجرای فروش (AE)",
    category: "sales-b2b",
    definition: {
      fa: "فروشندهٔ اصلی در تیم‌های B2B که مسئول هدایت فرصت‌های واجدشرایط از جلسهٔ کشف و دمو تا مذاکرهٔ قیمت، قرارداد و بستن نهایی فروش است.",
      en: "The closing B2B sales role responsible for leading qualified deals through discovery, demos, business cases, negotiation, and signed contracts.",
    },
    analogy: {
      fa: "مثل مهاجم تمام‌کننده در تیم فوتبال که پاس‌های ساخته‌شده توسط خط میانی را به گل تبدیل می‌کند.",
      en: "The closer who carries a qualified opportunity across the finish line from demo to signed contract.",
    },
    inConversation: {
      fa: "«وقتی ACV از ۱۰ هزار دلار بالاتر می‌رود، استخدام Account Executive تمام‌وقت توجیه اقتصادی پیدا می‌کند.»",
      en: "“Once ACV clears $10k, dedicated Account Executives become economically viable.”",
    },
    related: ["Sales Development Rep (SDR)", "Customer Success (CS)", "Sales Quota & Commission"],
  },
  {
    term: "Sales Development Rep (SDR)",
    fa: "کارشناس توسعهٔ فروش (SDR)",
    category: "sales-b2b",
    definition: {
      fa: "نقش تخصصی پیش‌فروش که وظیفه‌اش یافتن مشتریان هدف (Outbound)، پیگیری سریع درخواست‌های ورودی (Inbound) و تنظیم جلسات واجدشرایط برای مدیر فروش (AE) است.",
      en: "A specialized top-of-funnel sales role focused on prospecting outbound accounts, qualifying inbound leads, and booking vetted meetings for AEs.",
    },
    analogy: {
      fa: "مثل هافبک بازی‌ساز که توپ را می‌گیرد و موقعیت تک‌به‌تک تمیز برای مهاجم (AE) می‌سازد.",
      en: "The playmaker who finds the right prospects and tees up qualified discovery meetings for AEs.",
    },
    inConversation: {
      fa: "«پاسخگویی SDR زیر ۵ دقیقه پس از پرشدن فرم سایت، نرخ برگزاری جلسه را چندبرابر می‌کند.»",
      en: "“Having an SDR respond within five minutes of a demo request multiplies meeting show-up rates.”",
    },
    related: ["Account Executive (AE)", "Sales Qualified Lead (SQL)", "Sales Pipeline"],
  },
  {
    term: "Enterprise Sales Cycle",
    fa: "چرخهٔ فروش سازمانی",
    category: "sales-b2b",
    definition: {
      fa: "فرایند چندماهه و چندنفرهٔ فروش به شرکت‌های بزرگ که شامل ارزیابی امنیت اطلاعات (SOC 2)، بررسی حقوقی قرارداد (MSA)، تست آزمایشی (PoC) و تأیید تدارکات است.",
      en: "A multi-month, multi-stakeholder B2B buying process involving security reviews, legal redlines, procurement approvals, and pilot evaluations.",
    },
    analogy: {
      fa: "خرید بستنی ۵ ثانیه طول می‌کشد، اما خرید ناوگان اتوبوس شهری مستلزم مناقصه، تست ایمنی و امضای پنج مدیر است.",
      en: "Buying a coffee takes ten seconds; buying enterprise software resembles bidding on a municipal fleet.",
    },
    inConversation: {
      fa: "«در چرخهٔ فروش سازمانی، بررسی امنیتی و حقوقی گاهی به‌اندازهٔ خودِ مذاکرهٔ فنی زمان می‌برد.»",
      en: "“Never forget procurement and InfoSec—they can add six weeks to an enterprise sales cycle.”",
    },
    related: ["Proof of Concept (PoC)", "Request for Proposal (RFP)", "SOC 2 Compliance"],
  },
  {
    term: "Champion & Economic Buyer",
    fa: "حامی داخلی و تصمیم‌گیرندهٔ بودجه",
    category: "sales-b2b",
    definition: {
      fa: "دو نقش کلیدی در فروش سازمانی: «حامی داخلی» (Champion) کسی است که مشتاق محصول شماست و در جلسات غیابی از شما دفاع می‌کند؛ «تصمیم‌گیرندهٔ بودجه» (Economic Buyer) مدیر ارشدی است که قدرت امضای نهایی و تخصیص پول را دارد.",
      en: "Two distinct enterprise personas: the Champion advocates for your product internally when you aren't in the room, while the Economic Buyer holds final budget sign-off.",
    },
    analogy: {
      fa: "حامی داخلی راهنمای محلی شما درون قلعه است و Economic Buyer کلیددار خزانه.",
      en: "Your Champion opens doors inside the building; the Economic Buyer holds the pen that signs the check.",
    },
    inConversation: {
      fa: "«بدون Champion واقعی در سمت مشتری، قرارداد سازمانی در اولین مانع حقوقی می‌خوابد.»",
      en: "“Deals stall whenever you mistake a friendly coach for a true Champion with access to the Economic Buyer.”",
    },
    related: ["Lead Qualification (MEDDPICC)", "Enterprise Sales Cycle", "Stakeholder Management"],
  },
  {
    term: "Proof of Concept (PoC)",
    fa: "اثبات مفهوم (تست آزمایشی پایلوت)",
    category: "sales-b2b",
    definition: {
      fa: "آزمون کوتاه، زمان‌بندی‌شده و با معیارهای موفقیت از پیش مکتوب برای آنکه مشتری سازمانی پیش از امضای قرارداد سالانه، کارکرد واقعی محصول را روی داده‌های خودش ببیند.",
      en: "A time-boxed pilot with pre-agreed technical success criteria allowing an enterprise buyer to validate product fit before committing to a full contract.",
    },
    analogy: {
      fa: "مثل تست‌درایو مشخص خودرو روی جادهٔ واقعی پیش از امضای قرارداد خرید ناوگان.",
      en: "Like a structured test drive with clear pass/fail metrics before buying ten trucks.",
    },
    inConversation: {
      fa: "«هیچ‌وقت PoC رایگان بدون تاریخ پایان و معیار موفقیت کتبی شروع نکن؛ وگرنه تبدیل به مشاورهٔ رایگان بی‌پایان می‌شود.»",
      en: "“Never run an open-ended PoC—lock a 30-day timeline and mutual success criteria upfront.”",
    },
    related: ["Enterprise Sales Cycle", "Account Executive (AE)", "Statement of Work (SOW)"],
  },
  {
    term: "Request for Proposal (RFP)",
    fa: "درخواست ارائهٔ پیشنهاد (مناقصهٔ فنی-مالی)",
    category: "sales-b2b",
    definition: {
      fa: "سند رسمی سازمان‌ها و نهادهای بزرگ که نیازمندی‌های فنی، امنیتی و قیمتی را برای چند فروشنده ارسال می‌کنند تا پیشنهادهای مکتوب را مقایسه و برنده را انتخاب کنند.",
      en: "A formal procurement document issued by enterprises or governments inviting competing vendors to submit structured technical and pricing bids.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل فرم یکسان مناقصه که چند پیمانکار هم‌زمان در پاکت بسته قیمت و نقشهٔ کارشان را ارائه می‌دهند.",
      en: "A standardized bidding questionnaire used by large institutions to compare vendors apples-to-apples.",
    },
    inConversation: {
      fa: "«اگر در نوشتن نیازمندی‌های یک RFP نقشی نداشته‌ای، اغلب یعنی رقیبت از قبل زمین را چیده است.»",
      en: "“Blind RFPs have low win rates because an incumbent usually helped shape the checklist.”",
    },
    related: ["Enterprise Sales Cycle", "Master Service Agreement (MSA)", "Proof of Concept (PoC)"],
  },
  {
    term: "Customer Success (CS)",
    fa: "تیم موفقیت مشتری",
    category: "sales-b2b",
    definition: {
      fa: "واحدی فعال و پیش‌نگر (متفاوت از پشتیبانی واکنشی) که وظیفه‌اش اطمینان از رسیدن مشتری پولی به اهداف تجاری واقعی با محصول است تا تمدید (Renewal) و ارتقا (Expansion) تضمین شود.",
      en: "A proactive post-sale team focused on driving measurable customer outcomes—fueling renewals and expansion rather than merely closing reactive support tickets.",
    },
    analogy: {
      fa: "پشتیبانی مثل امداد خودرو بعد از پنچری است؛ موفقیت مشتری مثل مربی رانندگی و سرویس دوره‌ای است تا اصلاً پنچر نشوی.",
      en: "Support fixes flat tires; Customer Success ensures the customer actually reaches their destination.",
    },
    inConversation: {
      fa: "«تیم Customer Success از ۹۰ روز قبل از تمدید قرارداد، شاخص‌های استفادهٔ مشتری را رصد می‌کند.»",
      en: "“Customer Success flags declining product adoption 90 days before renewal so we can intervene early.”",
    },
    related: ["Net Revenue Retention (NRR)", "Churn Rate", "Land and Expand"],
  },
  {
    term: "Land and Expand",
    fa: "استراتژی فرود و گسترش",
    category: "sales-b2b",
    definition: {
      fa: "ورود سریع و کم‌اصطکاک به یک تیم کوچک درون یک سازمان بزرگ (Land) و سپس پس از اثبات ارزش، گسترش قرارداد به دپارتمان‌های دیگر و کل شرکت (Expand).",
      en: "Entering an enterprise via a low-friction initial team deal ('Land') and systematically growing seats, departments, and tiers over time ('Expand').",
    },
    analogy: {
      fa: "به‌جای انتظار دو ساله برای امضای مدیرعامل، ابتدا تیم ۱۰ نفرهٔ طراحی عاشق ابزار می‌شود و شش ماه بعد کل شرکت ۵۰۰ نفره قرارداد می‌بندد.",
      en: "Winning one 10-person engineering team first, then expanding across the 500-person organization six months later.",
    },
    inConversation: {
      fa: "«مدل Land and Expand همزمان سرعت فروش را بالا می‌برد و NRR را به بالای ۱۲۵ درصد می‌رساند.»",
      en: "“Our Land-and-Expand motion shortens initial sales cycles while powering 125% NRR.”",
    },
    related: ["Net Revenue Retention (NRR)", "Product-Led Growth (PLG)", "Customer Success (CS)"],
  },
  {
    term: "Annual Contract Value (ACV)",
    fa: "ارزش سالانهٔ قرارداد (ACV)",
    category: "sales-b2b",
    definition: {
      fa: "میانگین درآمد سالانه‌ای که از یک قرارداد مشتری (بدون احتساب هزینه‌های راه‌اندازی یک‌باره) به دست می‌آید—مثلاً قرارداد ۳ ساله به مبلغ ۹۰ هزار دلار یعنی ACV برابر ۳۰ هزار دلار.",
      en: "The average annualized subscription revenue per customer contract—a 3-year $90k contract equals $30k ACV.",
    },
    analogy: {
      fa: "مثل اجارهٔ سالانهٔ یک واحد اداری که اندازهٔ واقعی هر معامله را استاندارد و قابل‌مقایسه می‌کند.",
      en: "Normalizing multi-year leases into one annual figure so every deal size compares cleanly.",
    },
    inConversation: {
      fa: "«با ACV سالانه ۲ هزار دلار نمی‌توانی تیم فروش حضوری گران‌قیمت بگذاری؛ باید سلف‌سرویس یا Inside Sales بفروشی.»",
      en: "“A $2k ACV can't support field enterprise reps—your sales motion must match your ACV.”",
    },
    related: ["Annual Recurring Revenue (ARR)", "ARPU / ARPA", "Enterprise Sales Cycle"],
  },
  {
    term: "Sales Quota & Commission",
    fa: "سهمیهٔ فروش و ساختار پورسانت (OTE)",
    category: "sales-b2b",
    definition: {
      fa: "هدف درآمدی مشخص هر فروشنده در ماه یا فصل (Quota) همراه با حقوق ثابت و پورسانت متغیر (مجموعاً OTE: On-Target Earnings) که معمولاً با شتاب‌دهنده (Accelerator) برای عبور از ۱۰۰٪ همراه است.",
      en: "The assigned revenue target per rep (Quota) paired with base salary plus variable commission (On-Target Earnings / OTE) and over-achievement accelerators.",
    },
    analogy: {
      fa: "سهمیه خط پایان استاندارد است و شتاب‌دهندهٔ پورسانت پاداش دویدن فراتر از رکورد است.",
      en: "Base salary covers living costs; accelerators reward reps who sprint well past 100% of quota.",
    },
    inConversation: {
      fa: "«پورسانت بدون درنظرگرفتن ریزش مشتری باعث می‌شود فروشنده به مشتری نامناسب بفروشد؛ به همین دلیل بند Clawback می‌گذارند.»",
      en: "“Align sales commissions with annual upfront payments and retention so reps don't close bad-fit churn risks.”",
    },
    related: ["Account Executive (AE)", "Sales Pipeline", "Discounting Discipline"],
  },
  {
    term: "Channel Partnerships",
    fa: "فروش از طریق شرکای کانال",
    category: "sales-b2b",
    definition: {
      fa: "توزیع و فروش محصول از طریق شرکت‌های واسط، مشاوران، آژانس‌ها یا شبکه‌های توزیع مستقل که از قبل اعتماد مشتریان هدف را دارند و درصدی سهم درآمد می‌گیرند.",
      en: "Selling and distributing your product through external partners—agencies, system integrators, or distributors—who already hold customer trust.",
    },
    analogy: {
      fa: "به‌جای افتتاح ۱۰۰ شعبهٔ شخصی در سراسر کشور، محصولت را در قفسهٔ داروخانه‌ها یا فروشگاه‌های معتبر موجود می‌گذاری.",
      en: "Placing your brand onto established retail shelves instead of opening 100 standalone stores yourself.",
    },
    inConversation: {
      fa: "«فروش از طریق شرکای کانال فقط وقتی جواب می‌دهد که فروش مستقیم را قبلاً خودمان یاد گرفته و مستند کرده باشیم.»",
      en: "“Don't launch channel partnerships until your direct playbook works—partners won't invent your sales pitch.”",
    },
    related: ["Reseller & VAR", "Go-to-Market (GTM)", "White-Labeling"],
  },
  {
    term: "Reseller & VAR",
    fa: "فروشندهٔ مجدد و شریک ارزش‌افزوده (VAR)",
    category: "sales-b2b",
    definition: {
      fa: "شرکت مستقلی که محصول شما را با تخفیف عمده می‌خرد و به مشتری نهایی می‌فروشد؛ نوع VAR (Value-Added Reseller) خدمات نصب، سفارشی‌سازی، آموزش یا یکپارچه‌سازی هم روی آن اضافه می‌کند.",
      en: "An authorized third party purchasing products at wholesale discount to resell—with Value-Added Resellers (VARs) bundling setup, integration, or consulting.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل نمایندگی که نه‌تنها دوربین مداربسته می‌فروشد، بلکه سیم‌کشی، نصب و پشتیبانی سالانه‌اش را هم انجام می‌دهد.",
      en: "Like a regional IT integrator selling cloud software bundled with migration and local compliance setup.",
    },
    inConversation: {
      fa: "«برای ورود به بازار کشورهای همسایه، همکاری با VARهای محلی خیلی سریع‌تر از تأسیس دفتر جدید بود.»",
      en: "“Partnering with regional VARs let us enter three European markets without opening local offices.”",
    },
    related: ["Channel Partnerships", "White-Labeling", "Franchise Model"],
  },
  {
    term: "White-Labeling",
    fa: "تولید برچسب سفید (وایت‌لیبل)",
    category: "sales-b2b",
    definition: {
      fa: "ساخت محصول یا نرم‌افزاری که یک شرکت دیگر می‌تواند آن را با لوگو، دامنه و نام تجاری اختصاصی خودش به مشتریانش عرضه کند.",
      en: "Producing a finished product or software platform that another company rebrands and sells under its own logo and identity.",
    },
    spotlight: "niche",
    analogy: {
      fa: "کارخانه‌ای که بطری آب یا کرم باکیفیت تولید می‌کند اما هر فروشگاه زنجیره‌ای برچسب نام خودش را رویش می‌چسباند.",
      en: "Like a roaster producing beans packaged under a boutique hotel's private label.",
    },
    inConversation: {
      fa: "«نسخهٔ White-Label داشبورد ما به آژانس‌های بازاریابی اجازه می‌دهد گزارش را با لوگوی خودشان به کارفرما بدهند.»",
      en: "“Our white-label portal lets marketing agencies deliver analytics under their own brand.”",
    },
    related: ["Channel Partnerships", "Reseller & VAR", "Brand Equity"],
  },
  {
    term: "Value-Based Pricing",
    fa: "قیمت‌گذاری مبتنی بر ارزش",
    category: "sales-b2b",
    definition: {
      fa: "تعیین قیمت بر اساس ارزش اقتصادی یا صرفه‌جویی واقعی که محصول برای مشتری می‌سازد، نه بر اساس هزینهٔ تمام‌شدهٔ ساخت آن.",
      en: "Setting prices according to the measurable economic or emotional value delivered to the customer rather than production cost.",
    },
    analogy: {
      fa: "اگر نرم‌افزاری سالی ۲۰۰ هزار دلار خطای مالی شرکت را حذف کند، قیمت ۲۰ هزار دلاری‌اش فوق‌العاده ارزان است—حتی اگر هزینهٔ سرورش ۵۰ دلار باشد.",
      en: "If software saves a hospital $200,000 a year, charging $20,000 is a bargain regardless of $50 server cost.",
    },
    inConversation: {
      fa: "«وقتی از قیمت‌گذاری هزینه‌محور به Value-Based Pricing رفتیم، حاشیهٔ سود بدون افت فروش ۴۰٪ بالا رفت.»",
      en: "“Switching from cost-plus to value-based pricing lifted gross margin by 40% without hurting conversion.”",
    },
    related: ["Cost-Plus Pricing", "Willingness to Pay (WTP)", "Anchoring (Pricing)"],
  },
  {
    term: "Cost-Plus Pricing",
    fa: "قیمت‌گذاری هزینه به علاوهٔ سود",
    category: "sales-b2b",
    definition: {
      fa: "ساده‌ترین روش قیمت‌گذاری که در آن درصد ثابتی سود (Markup) روی هزینهٔ تمام‌شدهٔ تولید کالا یا خدمات اضافه می‌شود؛ در کالاهای استاندارد رایج اما در نرم‌افزار اغلب ناکارآمد است.",
      en: "Calculating selling price by adding a fixed percentage markup onto unit production cost—simple for commodities, yet often leaves huge value on the table in software.",
    },
    analogy: {
      fa: "خرید پارچه به قیمت ۱۰۰ هزار تومان و افزودن ۳۰ درصد سود ثابت برای فروش به ۱۳۰ هزار تومان.",
      en: "Paying $10 for parts and tacking on a flat 30% markup to sell at $13.",
    },
    inConversation: {
      fa: "«در نرم‌افزار هزینهٔ ساخت نسخهٔ هزارم نزدیک صفر است، پس Cost-Plus Pricing عملاً بی‌معنا می‌شود.»",
      en: "“Cost-plus pricing fails in software because marginal replication cost is almost zero.”",
    },
    related: ["Value-Based Pricing", "Margin vs Markup", "Gross Margin (SaaS)"],
  },
  {
    term: "Penetration Pricing",
    fa: "قیمت‌گذاری نفوذی",
    category: "sales-b2b",
    definition: {
      fa: "ورود اولیه با قیمت بسیار پایین برای تصاحب سریع سهم بازار، فعال‌کردن اثر شبکه‌ای یا ایجاد عادت، با برنامهٔ افزایش تدریجی قیمت یا فروش خدمات جانبی در آینده.",
      en: "Launching at an intentionally low introductory price to capture rapid market share, build habit, or ignite network effects before raising prices later.",
    },
    analogy: {
      fa: "مثل افتتاح یک تاکسی اینترنتی با کرایه‌های تشویقی ارزان تا همه اپلیکیشن را نصب کنند و راننده‌ها پرکار شوند.",
      en: "Like introductory streaming prices that pack households in before tiers step up years later.",
    },
    inConversation: {
      fa: "«ریسک قیمت‌گذاری نفوذی این است که ذهن مشتری روی عدد ارزان قفل شود و هنگام گران‌شدن ریزش کند.»",
      en: "“The danger of penetration pricing is anchoring customers to a bargain price that triggers backlash later.”",
    },
    related: ["Price Skimming", "Loss Leader", "Network Effects"],
  },
  {
    term: "Price Skimming",
    fa: "قیمت‌گذاری سرشیرگیری",
    category: "sales-b2b",
    definition: {
      fa: "عرضهٔ اولیهٔ یک محصول نوآورانه با قیمت بالا برای پذیرندگان اولیهٔ کم‌حساسیت به قیمت (Early Adopters) و سپس کاهش تدریجی قیمت یا عرضهٔ مدل اقتصادی‌تر برای بازار انبوه.",
      en: "Launching an innovative product at a high initial price to capture early adopters with high willingness to pay, then stepping prices down to reach broader segments.",
    },
    analogy: {
      fa: "گوشی پرچم‌دار یا کنسول جدید روز اول با حداکثر قیمت فروخته می‌شود و یک سال بعد مدل اقتصادی‌اش برای عموم می‌آید.",
      en: "Hardcover books launching at $30 for eager readers before the $14 paperback arrives a year later.",
    },
    inConversation: {
      fa: "«تسلا با مدل رودستر لوکس و سپس مدل ۳ اقتصادی، نمونهٔ کتاب‌درسی Price Skimming را اجرا کرد.»",
      en: "“Tesla executed classic price skimming: high-margin Roadster first to fund the mass-market Model 3.”",
    },
    related: ["Penetration Pricing", "Willingness to Pay (WTP)", "Price Discrimination"],
  },
  {
    term: "Tiered Pricing",
    fa: "قیمت‌گذاری پلکانی (بسته‌ای)",
    category: "sales-b2b",
    definition: {
      fa: "ارائهٔ چند بستهٔ شفاف (معمولاً ۳ بسته: پایه، حرفه‌ای، سازمانی) که هرکدام متناسب با نیاز و توان پرداخت یک بخش مشخص از مشتریان طراحی شده‌اند.",
      en: "Packaging offerings into distinct tiers (e.g., Starter, Pro, Enterprise) tailored to different customer segments and willingness to pay.",
    },
    analogy: {
      fa: "مثل صندلی اکونومی، بیزینس و فرست‌کلاس در یک هواپیما: همه به یک مقصد می‌روند اما با سطح خدمات و قیمت متناسب با نیازشان.",
      en: "Economy, Business, and First Class on the same flight—matching comfort and price to each traveler.",
    },
    inConversation: {
      fa: "«در قیمت‌گذاری پلکانی، هر پله باید یک تفاوت ارزشی واضح داشته باشد نه ۲۰ ردیف تیک‌مارک گیج‌کننده.»",
      en: "“Good tiered pricing maps each tier cleanly to a buyer persona instead of a confusing 40-row matrix.”",
    },
    related: ["Value-Based Pricing", "Anchoring (Pricing)", "Usage-Based Pricing"],
  },
  {
    term: "Usage-Based Pricing",
    fa: "قیمت‌گذاری مبتنی بر مصرف (Pay-as-You-Go)",
    category: "sales-b2b",
    definition: {
      fa: "مدلی که در آن مشتری دقیقاً به‌اندازهٔ مصرف واقعی‌اش (تعداد تماس API، گیگابایت ذخیره، توکن AI یا فاکتور صادرشده) پول می‌پردازد؛ اغلب همراه با یک اشتراک پایهٔ ترکیبی (Hybrid).",
      en: "Charging customers proportionally to actual consumption (API calls, tokens, gigabytes, emails sent)—frequently blended with a predictable base subscription.",
    },
    analogy: {
      fa: "مثل قبض برق و آب: اگر مصرف کم باشد هزینه ناچیز است و هم‌زمان با بزرگ‌شدن مشتری، درآمد شما خودکار رشد می‌کند.",
      en: "Like a utility meter: tiny bills for startups, automatically expanding revenue as customers scale.",
    },
    inConversation: {
      fa: "«قیمت‌گذاری مبتنی بر مصرف مانع ورود را صفر می‌کند و NRR را به‌شدت بالا می‌برد، اما پیش‌بینی بودجه برای مشتری سخت‌تر است.»",
      en: "“Usage-based pricing powers natural expansion, though enterprises often ask for annual commit caps for budget predictability.”",
    },
    related: ["Seat-Based Pricing", "Net Revenue Retention (NRR)", "Tiered Pricing"],
  },
  {
    term: "Price Elasticity",
    fa: "کشش قیمتی تقاضا",
    category: "sales-b2b",
    definition: {
      fa: "میزان حساسیت تقاضای مشتری به تغییر قیمت: اگر ۱۰٪ افزایش قیمت باعث ریزش ۳۰٪ خریداران شود کالا «باکشش» است، اما اگر تقاضا تقریباً ثابت بماند (مثل داروی حیاتی یا نرم‌افزار کلیدی) «بی‌کشش» است.",
      en: "How sharply customer demand reacts to a price change: elastic goods lose buyers quickly when prices rise, while inelastic essentials hold steady.",
    },
    analogy: {
      fa: "اگر قیمت یک برند نوشابه بالا برود فوری سراغ برند بغلی می‌روی (باکشش)، اما قیمت انسولین یا برق خانه تقریباً بی‌کشش است.",
      en: "Raising prices on a generic cola sends shoppers next door (elastic); raising prices on life-saving medicine barely moves volume (inelastic).",
    },
    inConversation: {
      fa: "«قبل از گران‌کردن پلن پایه، کشش قیمتی تقاضا را روی گروه کوچکی از کاربران جدید آزمایش کردیم.»",
      en: "“Testing price elasticity on new signups revealed our Pro tier was far less price-sensitive than we feared.”",
    },
    related: ["Willingness to Pay (WTP)", "Value-Based Pricing", "Switching Costs"],
  },
  {
    term: "Willingness to Pay (WTP)",
    fa: "تمایل و سقف پرداخت مشتری (WTP)",
    category: "sales-b2b",
    definition: {
      fa: "حداکثر مبلغی که یک مشتری مشخص حاضر است برای دریافت ارزش یک محصول یا خدمت بپردازد—که از طریق روش‌هایی مثل نظرسنجی Van Westendorp و آزمون واقعی کشف می‌شود.",
      en: "The maximum price a customer segment is genuinely willing to pay for a product's value—measured via pricing research (e.g., Van Westendorp) and live tests.",
    },
    analogy: {
      fa: "یک بطری آب در سوپرمارکت ۱۰ هزار تومان می‌ارزد، اما همان بطری وسط کویر یا استادیوم داغ تمایل پرداخت چندبرابری دارد.",
      en: "A bottle of cold water commands a totally different WTP at a supermarket versus a hot airport terminal.",
    },
    inConversation: {
      fa: "«اکثر استارتاپ‌های فنی محصولشان را زیر WTP واقعی می‌فروشند و درآمد رایگان روی میز می‌گذارند.»",
      en: "“Most early technical founders underprice dramatically compared to real buyer WTP.”",
    },
    related: ["Value-Based Pricing", "Price Elasticity", "Price Discrimination"],
  },
  {
    term: "Anchoring (Pricing)",
    fa: "لنگراندازی ذهنی در قیمت‌گذاری",
    category: "sales-b2b",
    definition: {
      fa: "سوگیری شناختی که در آن نخستین عدد دیده‌شده (مثلاً بستهٔ گران سازمانی یا قیمت قبل از تخفیف) تبدیل به معیار مقایسهٔ مغز می‌شود و گزینهٔ میانی را بسیار به‌صرفه جلوه می‌دهد.",
      en: "The cognitive bias where the first price seen (like a premium Enterprise tier) serves as a mental reference point, making the middle option feel like great value.",
    },
    analogy: {
      fa: "وقتی در منوی رستوران یک استیک گران‌قیمت اول فهرست می‌بینی، غذای دومی که نصف آن قیمت است ناخودآگاه منطقی به نظر می‌رسد.",
      en: "Seeing a $199/mo Enterprise card first makes the $49/mo Pro plan feel immediately reasonable.",
    },
    inConversation: {
      fa: "«قرار دادن بستهٔ سالانه کنار ماهانه با لنگراندازی درست، سهم خریدهای سالانه را به ۵۵ درصد رساند.»",
      en: "“Anchoring the Enterprise tier next to Pro shifted over half of upgrades onto our middle plan.”",
    },
    related: ["Tiered Pricing", "Value-Based Pricing", "Principled Negotiation"],
  },
  {
    term: "Loss Leader",
    fa: "کالای طعمه (فروش زیان‌ده برای جذب)",
    category: "sales-b2b",
    definition: {
      fa: "عرضهٔ یک محصول بسیار محبوب با قیمت زیر هزینهٔ تمام‌شده صرفاً برای کشاندن مشتری به فروشگاه یا اکوسیستم، با هدف کسب سود اصلی از کالاهای مکملی که هم‌زمان می‌خرد.",
      en: "Pricing a high-demand product below cost to attract customers into your store or ecosystem so you profit on higher-margin complementary purchases.",
    },
    analogy: {
      fa: "مرغ بریان ارزان در انتهای فروشگاه کاستکو یا دستهٔ تیغ ارزان کنار تیغ‌های یدک سودآور (مدل تیغ و دسته).",
      en: "Costco's $4.99 rotisserie chicken or cheap inkjet printers paired with high-margin ink cartridges.",
    },
    inConversation: {
      fa: "«پلی‌استیشن روی سخت‌افزار کنسول به‌عنوان Loss Leader سود نمی‌گیرد و سود اصلی را از فروش بازی و اشتراک برمی‌دارد.»",
      en: "“Game consoles often launch as loss leaders to lock players into high-margin software ecosystems.”",
    },
    related: ["Penetration Pricing", "Bundling & Unbundling", "Lifetime Value (LTV)"],
  },
  {
    term: "Bundling & Unbundling",
    fa: "بسته‌بندی ترکیبی و تفکیک خدمات",
    category: "sales-b2b",
    definition: {
      fa: "دو چرخهٔ کلاسیک کسب‌وکار: «بسته‌بندی» (فروش چند محصول با هم در یک اشتراک مثل مایکروسافت ۳۶۵ برای افزایش ارزش کل) و «تفکیک» (جدا کردن یک جزء پرکاربرد و ارائهٔ عالی آن به‌تنهایی).",
      en: "The twin strategic cycles of packaging multiple offerings into one higher-value bundle (e.g., Microsoft 365) or unbundling one bloated piece into a focused standalone tool.",
    },
    analogy: {
      fa: "تلویزیون کابلی همهٔ کانال‌ها را یکجا می‌فروخت (Bundle)، استریمینگ تفکیکش کرد، و دوباره اشتراک‌های ترکیبی برگشتند.",
      en: "Cable bundled 200 channels; streaming unbundled them; now platforms bundle streaming, music, and delivery again.",
    },
    inConversation: {
      fa: "«بسته‌بندی هوشمند، مشتریان را از لغو اشتراک منصرف می‌کند چون دست‌کم از یکی از ابزارهای بسته هر هفته استفاده می‌کنند.»",
      en: "“Smart bundling slashes churn because every member gets weekly value from at least one included app.”",
    },
    related: ["Tiered Pricing", "Switching Costs", "Loss Leader"],
  },
  {
    term: "Dynamic Pricing",
    fa: "قیمت‌گذاری پویا",
    category: "sales-b2b",
    definition: {
      fa: "تنظیم خودکار و لحظه‌ای قیمت بر اساس توازن عرضه و تقاضا، زمان باقی‌مانده یا ظرفیت موجود (مثل بلیت هواپیما، هتل و تاکسی اینترنتی در ساعات بارانی).",
      en: "Continuously adjusting prices in real time based on live supply, demand spikes, seasonality, or remaining capacity—standard in airlines, hotels, and ride-hailing.",
    },
    analogy: {
      fa: "کرایهٔ تاکسی در ساعت اوج باران بالا می‌رود تا رانندگان بیشتری بیرون بیایند و صف انتظار قفل نشود.",
      en: "Surge pricing during a rainstorm nudges extra drivers onto the road so riders can actually get a car.",
    },
    inConversation: {
      fa: "«قیمت‌گذاری پویا اگر بدون شفافیت باشد حس بی‌انصافی ایجاد می‌کند و به اعتماد برند آسیب می‌زند.»",
      en: "“Dynamic pricing boosts utilization, but opaque spikes quickly trigger customer backlash.”",
    },
    related: ["Price Elasticity", "Price Discrimination", "Two-Sided Marketplace"],
  },
  {
    term: "Freemium vs Free Trial",
    fa: "مدل رایگان همیشگی در برابر دورهٔ آزمایشی",
    category: "sales-b2b",
    definition: {
      fa: "تفاوت میان ارائهٔ نسخهٔ محدود اما همیشه رایگان (Freemium — عالی برای بازارهای بزرگ و اثر شبکه‌ای) و ارائهٔ نسخهٔ کامل برای مدت محدود مثلاً ۱۴ روزه (Free Trial — عالی برای محصولات تخصصی و B2B).",
      en: "Choosing between a perpetual limited free tier (Freemium, best for huge TAM and viral sharing) versus full-featured time-limited access (Free Trial, best for higher-ACV B2B).",
    },
    analogy: {
      fa: "Freemium مثل پارک عمومی با زمین تنیس پولی است؛ Free Trial مثل کارت مهمان ۱۴ روزهٔ یک باشگاه کامل.",
      en: "Freemium is a free public park with paid courts; a Free Trial is a 14-day all-access gym pass.",
    },
    inConversation: {
      fa: "«وقتی هزینهٔ پشتیبانی کاربران رایگان زیاد است، Free Trial چهارده‌روزه بدون کارت بانکی بسیار سالم‌تر از Freemium است.»",
      en: "“With high support overhead per user, a 14-day reverse trial outperforms perpetual freemium.”",
    },
    related: ["Freemium Conversion", "Product-Led Growth (PLG)", "Time to Value (TTV)"],
  },
  {
    term: "Seat-Based Pricing",
    fa: "قیمت‌گذاری به ازای هر کاربر (صندلی)",
    category: "sales-b2b",
    definition: {
      fa: "شارژ اشتراک بر اساس تعداد اعضای تیم که به نرم‌افزار دسترسی دارند؛ پیش‌بینی‌پذیر و ساده، اما در عصر اتوماسیون و AI ممکن است مانع اشتراک‌گذاری تیمی شود.",
      en: "Billing subscriptions per named user seat—simple and predictable for budgets, though sometimes discouraging broad adoption or needing hybrid AI usage tiers.",
    },
    analogy: {
      fa: "مثل اجارهٔ فضای کار اشتراکی به ازای تعداد صندلی‌های تیم شما در هر ماه.",
      en: "Like paying coworking rent per desk occupied by your team each month.",
    },
    inConversation: {
      fa: "«برای جلوگیری از به‌اشتراک‌گذاری رمز عبور بین همکاران، صندلی‌های مشاهده‌گر (Viewer) را رایگان گذاشتیم.»",
      en: "“Making viewer seats free removes password-sharing friction while monetizing active editors.”",
    },
    related: ["Usage-Based Pricing", "Tiered Pricing", "Land and Expand"],
  },
  {
    term: "Price Discrimination",
    fa: "تبعیض قیمتی اقتصادی (تطبیق قیمت با بخش‌ها)",
    category: "sales-b2b",
    definition: {
      fa: "در علم اقتصاد، فروش یک محصول یا نسخهٔ نزدیک به آن با قیمت‌های متفاوت به گروه‌های مختلف بر اساس توان پرداخت (مثل تخفیف دانشجویی، قیمت منطقه‌ای PPP یا بلیت زودهنگام).",
      en: "The economic strategy of charging different prices to distinct buyer groups based on willingness to pay—such as student discounts, regional PPP pricing, or early-bird tickets.",
    },
    spotlight: "niche",
    analogy: {
      fa: "تخفیف بلیت سینما برای دانشجویان و سالمندان در سانس صبح: هم صندلی خالی پر می‌شود و هم بودجهٔ هر گروه رعایت می‌گردد.",
      en: "Matinee and student cinema tickets fill empty seats while keeping evening prime-time full price.",
    },
    inConversation: {
      fa: "«قیمت‌گذاری منطقه‌ای (PPP) نوعی تبعیض قیمتی منصفانه است که بازارهای نوظهور را از دزدی نرم‌افزاری به خریدار واقعی تبدیل می‌کند.»",
      en: "“Purchasing-power-parity pricing expands global access without cannibalizing high-WTP markets.”",
    },
    related: ["Willingness to Pay (WTP)", "Customer Segmentation", "Price Skimming"],
  },
  {
    term: "Margin vs Markup",
    fa: "تفاوت حاشیهٔ سود (Margin) و سود افزوده (Markup)",
    category: "sales-b2b",
    definition: {
      fa: "دو نسبت کاملاً متفاوت که اغلب اشتباه گرفته می‌شوند: Markup درصد سود نسبت به «هزینه» است، اما Margin درصد سود نسبت به «قیمت فروش». کالای ۱۰۰ تومانی که ۱۵۰ فروخته شود ۵۰٪ Markup دارد اما ۳۳٫۳٪ Margin.",
      en: "Two distinct profit ratios: Markup is profit divided by Cost, whereas Margin is profit divided by Selling Price ($100 cost sold at $150 is 50% markup, 33.3% margin).",
    },
    analogy: {
      fa: "Markup از کف هزینه به بالا نگاه می‌کند و می‌تواند بالای ۱۰۰٪ باشد؛ Margin سهم شما از کل قیمت فروش است و هرگز از ۱۰۰٪ بیشتر نمی‌شود.",
      en: "Markup climbs upward from cost (can exceed 100%); Margin is your slice of the sale price (never reaches 100%).",
    },
    inConversation: {
      fa: "«اشتباه گرفتن Margin با Markup در جدول تخفیف‌ها می‌تواند کل سود یک فصل فروشگاه را صفر کند.»",
      en: "“Confusing a 30% markup with a 30% gross margin is one of the costliest pricing mistakes in retail.”",
    },
    related: ["Cost-Plus Pricing", "Gross Margin (SaaS)", "Discounting Discipline"],
  },
  {
    term: "Discounting Discipline",
    fa: "انضباط تخفیف‌دهی",
    category: "sales-b2b",
    definition: {
      fa: "قانون طلایی فروش حرفه‌ای: هرگز بدون گرفتن ارزش متقابل (Give-Get — مثل پرداخت سالانهٔ پیش‌پرداخت، قرارداد ۲ ساله یا معرفی کیس‌استادی) تخفیف ندهید، وگرنه مشتری یاد می‌گیرد تا روز آخر فصل صبر کند.",
      en: "The commercial rule of never granting arbitrary price cuts without a reciprocal 'give-get' trade—such as annual upfront billing, multi-year commit, or a public case study.",
    },
    analogy: {
      fa: "تخفیف بی‌دلیل مثل اعتراف به این است که قیمت اولیه واقعی نبوده؛ مبادلهٔ ارزش اعتماد و سود را هم‌زمان حفظ می‌کند.",
      en: "Unconditional discounts teach buyers your list price is fake; give-get trades preserve both trust and margin.",
    },
    inConversation: {
      fa: "«تخفیف ۱۵ درصدی فقط در ازای پرداخت یک‌جای سالانه و امضا پیش از پایان ماه مجاز است.»",
      en: "“Reps can offer a 15% discount only in exchange for annual upfront payment and a two-year term.”",
    },
    related: ["Brand Equity", "Margin vs Markup", "Principled Negotiation"],
  },
  {
    term: "Subscription Fatigue",
    fa: "خستگی از اشتراک‌های ماهانه",
    category: "sales-b2b",
    definition: {
      fa: "مقاومت روزافزون مشتریان و شرکت‌ها در برابر اضافه کردن یک قبض اشتراک تکراری دیگر، زمانی که ارزش مستمر محصول با پرداخت ماهانه هم‌خوانی نداشته باشد.",
      en: "Growing consumer and enterprise resistance to adding yet another recurring monthly bill—especially for tools whose value feels occasional rather than continuous.",
    },
    analogy: {
      fa: "مثل وقتی صورت‌حساب کارتت پر از ۱۰ اشتراک ریز است و ناگهان نیمی از آن‌ها را با عصبانیت لغو می‌کنی.",
      en: "Opening your monthly statement to twelve recurring charges and ruthlessly canceling half of them.",
    },
    inConversation: {
      fa: "«برای عبور از Subscription Fatigue، یا ارزش مستمر بسازید یا گزینهٔ خرید اعتبار مصرفی بدون تعهد ماهانه بگذارید.»",
      en: "“To beat subscription fatigue on occasional tools, offer pay-as-you-go credit packs alongside plans.”",
    },
    related: ["Churn Rate", "Usage-Based Pricing", "Bundling & Unbundling"],
  },
];
