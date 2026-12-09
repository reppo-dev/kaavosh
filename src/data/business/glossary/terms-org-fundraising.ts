/**
 * DATA FILE — Business Glossary: Organization, Leadership, Fundraising & Equity (36 terms).
 * Consumed by: src/data/business/glossary/index.ts
 */
import type { GlossaryTerm } from "../../schema";

export const orgFundraisingTerms: GlossaryTerm[] = [
  {
    term: "Psychological Safety",
    fa: "امنیت روانی در تیم",
    category: "org-leadership",
    definition: {
      fa: "باور مشترک اعضای تیم (تعریف‌شده توسط امی ادموندسون) که می‌توانند بدون ترس از تمسخر، تحقیر یا تنبیه، سوال بپرسند، ایدهٔ نامتعارف بدهند، مخالفت سازنده کنند یا اشتباه را زود اعتراف کنند.",
      en: "Amy Edmondson's concept of a shared team climate where members feel safe to ask questions, challenge ideas, admit errors early, and take interpersonal risks without punishment.",
    },
    analogy: {
      fa: "امنیت روانی یعنی پایین بودن استاندارد کار نیست؛ یعنی بتوانی در اتاق عمل فوری بگویی «فکر کنم این ابزار اشتباه است» قبل از آنکه فاجعه شود.",
      en: "Psychological safety isn't lowering standards—it's speaking up immediately in an operating room when something looks off.",
    },
    inConversation: {
      fa: "«در پروژهٔ ارسطوی گوگل، امنیت روانی مهم‌ترین پیش‌بینی‌کنندهٔ عملکرد تیم‌های برتر بود.»",
      en: "“Google's Project Aristotle found psychological safety to be the #1 predictor of high-performing teams.”",
    },
    related: ["Radical Candor", "Incident Postmortem", "Retrospective"],
  },
  {
    term: "Radical Candor",
    fa: "صراحت دلسوزانه",
    category: "org-leadership",
    definition: {
      fa: "چارچوب بازخورد کیم اسکات که دو محور را هم‌زمان ترکیب می‌کند: «اهمیت دادن شخصی و واقعی به رشد همکار» + «به چالش کشیدن مستقیم و شفاف کار»—دور از تملق بی‌اثر و خشونت بی‌ادبانه.",
      en: "Kim Scott's feedback model combining genuine personal care with direct, honest challenge—avoiding both ruinous empathy and obnoxious aggression.",
    },
    analogy: {
      fa: "اگر روی صورت دوستت لکه باشد و به‌خاطر خجالت نگویی، به او ظلم کرده‌ای؛ صراحت دلسوزانه یعنی آرام و صمیمی بگویی.",
      en: "Quietly telling a friend they have spinach in their teeth before a speech—caring enough to be direct.",
    },
    inConversation: {
      fa: "«در فرهنگ صراحت دلسوزانه، بازخورد اصلاحی خصوصی و دقیق داده می‌شود و تحسین در جمع.»",
      en: "“Radical candor means giving specific constructive feedback privately while praising publicly.”",
    },
    related: ["Psychological Safety", "Performance Calibration", "Delegation & Autonomy"],
  },
  {
    term: "Span of Control",
    fa: "حیطهٔ نظارت مدیر",
    category: "org-leadership",
    definition: {
      fa: "تعداد افرادی که به‌طور مستقیم به یک مدیر گزارش می‌دهند (معمولاً ۵ تا ۸ نفر در کارهای تخصصی). اگر خیلی کم باشد سازمان لایه‌لایه و بوروکراتیک می‌شود و اگر خیلی زیاد باشد کوچینگ و حمایت از بین می‌رود.",
      en: "The number of direct reports managed by one leader (typically 5–8 in knowledge work)—too narrow breeds bureaucracy; too wide starves coaching.",
    },
    analogy: {
      fa: "مثل تعداد شاگردان یک کلاس کارگاهی: ۲ نفر کلاس را گران می‌کند و ۳۰ نفر فرصت راهنمایی فردی را می‌کشد.",
      en: "Like coaching a workshop: two students wastes layers; twenty-five makes individual mentorship impossible.",
    },
    inConversation: {
      fa: "«وقتی حیطهٔ نظارت مدیر فنی به ۱۴ نفر رسید، دو تیم مستقل با لید جداگانه تشکیل دادیم.»",
      en: "“Once the engineering manager's span of control hit fourteen, we split into two focused squads.”",
    },
    related: ["Matrix Organization", "Delegation & Autonomy", "Single-Threaded Leader"],
  },
  {
    term: "Matrix Organization",
    fa: "سازمان ماتریسی",
    category: "org-leadership",
    definition: {
      fa: "ساختار سازمانی که در آن افراد به‌طور هم‌زمان به دو خط متصل‌اند: یک خط تخصصی/عملکردی (مثلاً مدیر طراحی برای کیفیت حرفه‌ای) و یک خط محصولی/پروژه‌ای (مثلاً تیم پرداخت برای خروجی روزمره).",
      en: "An organizational design with dual reporting—functional chapters (e.g., Design Craft) intersecting with cross-functional product or regional teams.",
    },
    analogy: {
      fa: "مثل بازیکن ملی که هم در باشگاهش تمرین روزمره می‌کند و هم زیر نظر مربی تیم ملی برای تورنمنت آماده می‌شود.",
      en: "Like a doctor affiliated with both a Cardiology specialty department and a specific hospital wing.",
    },
    inConversation: {
      fa: "«در سازمان ماتریسی اگر اولویت‌بندی شفاف نباشد، کارمند بین دستور دو مدیر گیر می‌افتد.»",
      en: "“Matrix organizations work well only when decision rights between functional and product leads are crystal clear.”",
    },
    related: ["Cross-Functional Team", "RACI Matrix", "Conway's Law"],
  },
  {
    term: "Cross-Functional Team",
    fa: "تیم چندتخصصی مستقل",
    category: "org-leadership",
    definition: {
      fa: "تیم کوچکی شامل تمام مهارت‌های لازم برای حل یک مسئله از ابتدا تا انتها (محصول، طراحی، مهندسی، داده) که بدون صف‌کشی بین دپارتمان‌های جداگانه تصمیم می‌گیرد و تحویل می‌دهد.",
      en: "An autonomous squad combining product, design, engineering, and analytics around one customer mission—eliminating slow departmental handoffs.",
    },
    analogy: {
      fa: "مثل تیم نجات کوهستان که پزشک، راهنما و فنی کنار هم در یک تیم‌اند، نه در سه ادارهٔ جدا با نامه‌نگاری.",
      en: "Like a pit crew where every specialist stands together around one car instead of filing tickets across buildings.",
    },
    inConversation: {
      fa: "«تبدیل دپارتمان‌های جزیره‌ای به تیم‌های Cross-Functional زمان تحویل قابلیت‌ها را نصف کرد.»",
      en: "“Reorganizing silos into cross-functional product squads cut release lead times in half.”",
    },
    related: ["Matrix Organization", "Conway's Law", "Single-Threaded Leader"],
  },
  {
    term: "Conway's Law",
    fa: "قانون کانوی (بازتاب ساختار سازمان در محصول)",
    category: "org-leadership",
    definition: {
      fa: "اصل ملوین کانوی: سازمان‌ها ناگزیر محصول‌ها و سیستم‌هایی طراحی می‌کنند که آینهٔ دقیق ساختار ارتباطی داخلی خودشان است (اگر سه تیم جدا دارید که با هم حرف نمی‌زنند، محصولتان سه‌تکه و ناهماهنگ می‌شود).",
      en: "Melvin Conway's observation that organizations inevitably ship products and architectures mirroring their own internal team communication boundaries.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مشتری نباید بتواند با نگاه‌کردن به اپلیکیشن شما حدس بزند چارت سازمانی شرکتتان چند دپارتمان جداگانه دارد!",
      en: "Don't ship your org chart—customers shouldn't feel the seams between your Billing and Support departments.",
    },
    inConversation: {
      fa: "«به‌خاطر قانون کانوی، وقتی می‌خواستیم تجربهٔ پرداخت یکپارچه شود ابتدا دو تیم جداگانهٔ کیف‌پول و فاکتور را ادغام کردیم.»",
      en: "“Respecting Conway's Law, we merged the Checkout and Billing teams before rebuilding the unified flow.”",
    },
    related: ["Cross-Functional Team", "Matrix Organization", "Single-Threaded Leader"],
  },
  {
    term: "Single-Threaded Leader",
    fa: "رهبر تک‌مسئولیتی متمرکز",
    category: "org-leadership",
    definition: {
      fa: "الگوی سازمانی معروف آمازون: اختصاص یک رهبر تمام‌وقت که هیچ پروژهٔ رقیب دیگری ندارد و ۱۰۰ درصد تمرکز و اختیاراتش صرف موفقیت یک هدف مهم (مثلاً ورود به بازار جدید) می‌شود.",
      en: "Amazon's execution pattern assigning one dedicated leader with full authority and zero competing priorities to drive a critical initiative end-to-end.",
    },
    spotlight: "niche",
    analogy: {
      fa: "کسی که تمام روز فقط مراقب یک دیگ حساس روی اجاق است، به‌جای مدیری که ۱۵ درصد وقتش را به پنج پروژه می‌پاشَد.",
      en: "One dedicated captain steering one ship rather than an executive giving 15% attention to five side projects.",
    },
    inConversation: {
      fa: "«تا وقتی برای محصول موبایل یک Single-Threaded Leader نگذاشتیم، همیشه زیر سایهٔ تیم وب عقب می‌افتاد.»",
      en: "“Our mobile app languished as a side project until we appointed a Single-Threaded Leader.”",
    },
    related: ["RACI Matrix", "Cross-Functional Team", "Delegation & Autonomy"],
  },
  {
    term: "Delegation & Autonomy",
    fa: "تفویض اختیار و خودمختاری هدفمند",
    category: "org-leadership",
    definition: {
      fa: "واگذاری واقعی «مسئله، چارچوب تصمیم و اختیارات» به همکاران به‌جای ریزمدیریت (Micromanagement) یا رهاکردن بدون راهنما؛ یعنی هم‌راستایی روی «چیستی و چرایی» و آزادی عمل روی «چگونگی».",
      en: "Handing over genuine ownership, context, and decision guardrails—aligning on the 'why' and 'what' while empowering teammates to own the 'how'.",
    },
    analogy: {
      fa: "مثل گفتن مقصد، بودجه و خط قرمزها به راننده به‌جای اینکه هر ثانیه دستت را روی فرمانش بگذاری.",
      en: "Aligning on destination and safety guardrails instead of grabbing the steering wheel at every turn.",
    },
    inConversation: {
      fa: "«تفویض اختیار واقعی یعنی بپذیری همکارت کار را کمی متفاوت با سبک تو، اما به همان خوبی انجام دهد.»",
      en: "“Real delegation means giving context and guardrails, then letting owners execute without micromanagement.”",
    },
    related: ["Span of Control", "Psychological Safety", "OKR (Objectives & Key Results)"],
  },
  {
    term: "Stakeholder Management",
    fa: "مدیریت ذی‌نفعان",
    category: "org-leadership",
    definition: {
      fa: "شناسایی تمام افراد و واحدهایی که بر یک پروژه اثر می‌گذارند یا از آن متأثر می‌شوند (مدیریت، فروش، حقوقی، پشتیبانی، مشتری) و هم‌راستا نگهداشتن آن‌ها با اطلاع‌رسانی به‌موقع و بی‌غافلگیری.",
      en: "Mapping everyone affected by or influencing an initiative (executives, sales, legal, support) and maintaining alignment through proactive, no-surprise communication.",
    },
    analogy: {
      fa: "مثل هماهنگی پیشاپیش با همسایه‌ها قبل از شروع بازسازی خانه تا شکایت و توقف وسط کار پیش نیاید.",
      en: "Looping in legal and support before launch week so nobody gets blindsided at the finish line.",
    },
    inConversation: {
      fa: "«نصف هنر مدیریت محصول، Stakeholder Management است: هیچ مدیر ارشدی نباید نتیجهٔ مهم را اول در جلسهٔ عمومی بشنود.»",
      en: "“Golden rule of stakeholder management: no key decision-maker should ever be surprised in a group review.”",
    },
    related: ["RACI Matrix", "Change Management", "Executive Presence"],
  },
  {
    term: "Executive Presence",
    fa: "حضور مدیریتی و انتقال پیام شفاف",
    category: "org-leadership",
    definition: {
      fa: "توانایی بیان شفاف مسئله و تصمیم پیشنهادی در کمترین زمان (شروع با جمع‌بندی یا Pyramid Principle)، حفظ خونسردی در بحران و پاسخ دقیق به چالش‌ها بدون حاشیه‌روی.",
      en: "Communicating with clarity and composure—leading with the bottom-line recommendation (BLUF / Pyramid Principle) and answering tough questions crisply.",
    },
    analogy: {
      fa: "مثل ارائهٔ خبر اول روزنامه: اول تیتر و نتیجه را بگو، بعد اگر پرسیدند وارد جزئیات و داده‌ها شو.",
      en: "Start with the headline recommendation first, then unpack supporting evidence only as deep as needed.",
    },
    inConversation: {
      fa: "«در جلسهٔ هیئت‌مدیره، به‌جای تعریف ۲۰ دقیقه تاریخچه، با جمع‌بندی دوخطی و گزینه‌های تصمیم شروع کن.»",
      en: "“Board updates shine when you lead with the headline decision and key risks in the first 60 seconds.”",
    },
    related: ["Stakeholder Management", "Board of Directors", "Principled Negotiation"],
  },
  {
    term: "Async-First Culture",
    fa: "فرهنگ ارتباط غیرهمزمان (Async-First)",
    category: "org-leadership",
    definition: {
      fa: "سبک کار تیم‌های مدرن و توزیع‌شده که در آن مستندسازی روشن، پیام‌های کامل و ویدیوهای کوتاه جایگزین جلسات پراکنده می‌شود تا زمان کار عمیق (Deep Work) حفظ شود.",
      en: "A working norm prioritizing crisp written docs, recorded updates, and thoughtful async threads over interrupt-driven meetings—protecting uninterrupted deep work.",
    },
    analogy: {
      fa: "مثل ارسال یک یادداشت منظم و کامل به‌جای اینکه ده بار درِ اتاق همکار را بزنی و تمرکزش را بشکنی.",
      en: "Leaving a clear written memo with options instead of pulling six teammates out of flow for a status meeting.",
    },
    inConversation: {
      fa: "«در فرهنگ Async-First، جلسهٔ هم‌زمان فقط برای بحث‌های پیچیده، تعارض یا تصمیم‌های حساس برگزار می‌شود.»",
      en: "“Async-first doesn't ban calls—it reserves live meetings for high-bandwidth debate and alignment.”",
    },
    related: ["Standard Operating Procedure (SOP)", "Product Requirements Document (PRD)", "Delegation & Autonomy"],
  },
  {
    term: "Performance Calibration",
    fa: "کالیبراسیون ارزیابی عملکرد",
    category: "org-leadership",
    definition: {
      fa: "جلسهٔ هم‌ترازسازی میان مدیران هم‌سطح پیش از اعلام نتایج ارزیابی، تا استاندارد «عملکرد عالی» یا «ارتقا» در همهٔ تیم‌ها منصفانه و یکسان باشد و سخت‌گیری یا آسان‌گیری شخصی حذف شود.",
      en: "Cross-manager review sessions before finalizing performance ratings so promotion bars and expectations stay fair and consistent across departments.",
    },
    analogy: {
      fa: "مثل هم‌تراز کردن داوران مسابقات المپیک قبل از نمره‌دهی تا نمرهٔ ۹ در دو گروه معنای یکسانی داشته باشد.",
      en: "Like Olympic judges aligning scoring criteria before finals so a '9' means the exact same standard everywhere.",
    },
    inConversation: {
      fa: "«بدون Performance Calibration، اعضای تیم یک مدیر سخت‌گیر به‌ناحق از ارتقا جا می‌مانند.»",
      en: "“Calibration protects fairness so harsh vs lenient managers don't distort raises or promotions.”",
    },
    related: ["Radical Candor", "Succession Planning", "Employee Net Promoter Score (eNPS)"],
  },
  {
    term: "Succession Planning",
    fa: "جانشین‌پروری سازمانی",
    category: "org-leadership",
    definition: {
      fa: "شناسایی و پرورش پیشاپیش افراد مستعد برای نقش‌های کلیدی شرکت تا با جدایی ناگهانی، مرخصی طولانی یا رشد سریع سازمان، هیچ بخش حیاتی فلج نشود.",
      en: "Proactively identifying and mentoring future leaders for mission-critical roles so departures or rapid scaling never leave the organization vulnerable.",
    },
    analogy: {
      fa: "مثل مربی باشگاهی که قبل از بازنشستگی کاپیتان، بازیکن جوان را کم‌کم در بازی‌های مهم آماده می‌کند.",
      en: "Preparing your deputy before a key role opens—lowering organizational 'bus factor' risk.",
    },
    inConversation: {
      fa: "«قانون طلایی ارتقا این است: مدیری آمادهٔ نقش بالاتر است که جانشین خودش را پرورش داده باشد.»",
      en: "“Strong succession planning turns leadership transitions from crises into growth opportunities.”",
    },
    related: ["Performance Calibration", "Delegation & Autonomy", "Onboarding Ramp Time"],
  },
  {
    term: "Employee Net Promoter Score (eNPS)",
    fa: "شاخص خالص ترویج کارکنان (eNPS)",
    category: "org-leadership",
    definition: {
      fa: "معیار ساده و سریع سنجش رضایت و وفاداری تیم با یک سوال ۰ تا ۱۰ («چقدر احتمال دارد این شرکت را به‌عنوان محل کار به دوستتان معرفی کنید؟»): درصد مروجین (۹-۱۰) منهای منتقدان (۰-۶).",
      en: "A pulse metric of workforce advocacy calculated as % Promoters (9–10) minus % Detractors (0–6) on how likely staff are to recommend working at the company.",
    },
    analogy: {
      fa: "مثل دماسنج سلامت فرهنگ داخلی شرکت: افت ناگهانی آن ماه‌ها پیش از موج استعفاها هشدار می‌دهد.",
      en: "An early-warning thermometer for internal morale—dropping months before voluntary turnover spikes.",
    },
    inConversation: {
      fa: "«عدد eNPS به‌تنهایی کافی نیست؛ خواندن پاسخ متنی چراییِ نمره، مشکل واقعی تیم‌ها را نشان می‌دهد.»",
      en: "“Track eNPS quarterly alongside open-ended comments so you act on root causes before attrition hits.”",
    },
    related: ["Psychological Safety", "Balanced Scorecard", "Onboarding Ramp Time"],
  },
  {
    term: "Onboarding Ramp Time",
    fa: "زمان رسیدن نیروی جدید به بهره‌وری کامل",
    category: "org-leadership",
    definition: {
      fa: "مدت‌زمانی که از روز نخست ورود یک همکار جدید (مهندس، فروشنده یا طراح) تا رسیدن به عملکرد مستقل و استاندارد طول می‌کشد—معمولاً با برنامهٔ شفاف ۳۰-۶۰-۹۰ روزه کوتاه می‌شود.",
      en: "The time required for a new hire to reach full independent productivity—dramatically shortened by clear 30-60-90 day plans, buddies, and up-to-date SOPs.",
    },
    analogy: {
      fa: "مثل طول باند فرودگاه برای بلندشدن هواپیما: هرچه آموزش و مستندات شفاف‌تر باشد، اوج‌گیری سریع‌تر و ایمن‌تر است.",
      en: "A structured 30-60-90 runway gets new reps closing deals in 6 weeks instead of 6 months.",
    },
    inConversation: {
      fa: "«مستندسازی معماری و برنامهٔ ۳۰-۶۰-۹۰ روزه، Onboarding Ramp Time برنامه‌نویسان جدید را از ۳ ماه به ۵ هفته رساند.»",
      en: "“Clear 30-60-90 onboarding checklists cut new-hire ramp time nearly in half.”",
    },
    related: ["Standard Operating Procedure (SOP)", "Time to Value (TTV)", "Succession Planning"],
  },
  {
    term: "B-Corp & Cooperative",
    fa: "شرکت B-Corp و تعاونی کارکنان/اعضا",
    category: "org-leadership",
    definition: {
      fa: "مدل‌های جایگزین حاکمیت کسب‌وکار فراتر از صرفاً بیشینه‌سازی سود سهام‌دار: شرکت‌های B-Corp تعهد قانونی به اثر اجتماعی و زیست‌محیطی دارند، و تعاونی‌ها (Cooperatives) در مالکیت و ادارهٔ دموکراتیک اعضا یا کارکنان‌اند.",
      en: "Alternative corporate governance models balancing profit with purpose: Certified B-Corps legally weigh stakeholder/environmental impact, while Cooperatives are democratically owned by workers or members.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل تفاوت مالکیت یک ساختمان توسط یک سرمایه‌گذار غایب در برابر مالکیت مشترک خود ساکنان (تعاونی).",
      en: "Comparing an investor-owned corporation to a worker-owned cooperative like Mondragon or REI's member co-op.",
    },
    inConversation: {
      fa: "«پاتاگونیا و بسیاری از برندهای پایدار با استاندارد B-Corp مسئولیت‌پذیری اجتماعی را وارد اساسنامهٔ خود کرده‌اند.»",
      en: "“B-Corp certification writes environmental and worker accountability directly into corporate bylaws.”",
    },
    related: ["Fiduciary Duty", "Limited Liability (LLC / Corp)", "Board of Directors"],
  },
  {
    term: "Franchise Model",
    fa: "مدل فرانچایز (اعطای امتیاز برند)",
    category: "org-leadership",
    definition: {
      fa: "مدل گسترش سریع کسب‌وکار که در آن صاحب برند (Franchisor) حق استفاده از نام، دستورالعمل‌های دقیق (SOP) و زنجیرهٔ تأمین را در ازای حق امتیاز اولیه و درصدی از فروش (Royalty) به سرمایه‌گذاران محلی (Franchisee) واگذار می‌کند.",
      en: "Scaling a proven operating system by licensing brand identity, SOPs, and supply chains to independent local operators in exchange for an upfront fee and ongoing royalties.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مک‌دونالد همهٔ رستوران‌ها را با پول خودش نمی‌سازد؛ یک کتابچهٔ دقیق کارکردن و برند معتبر را به هزاران شریک محلی می‌دهد.",
      en: "Licensing a turnkey business blueprint and brand name so local owners fund and run each branch.",
    },
    inConversation: {
      fa: "«فرانچایز بدون SOP دقیق و کنترل کیفیت سخت‌گیرانه، ظرف دو سال اعتبار برند اصلی را نابود می‌کند.»",
      en: "“Franchising only scales safely when your SOPs and quality audits are airtight.”",
    },
    related: ["Standard Operating Procedure (SOP)", "Channel Partnerships", "Trademark"],
  },
  {
    term: "Outsourcing vs Nearshoring",
    fa: "برون‌سپاری و برون‌سپاری هم‌زمان‌منطقه‌ای (Nearshoring)",
    category: "org-leadership",
    definition: {
      fa: "واگذاری بخشی از فرایندهای غیرمحوری (مثل حسابداری، لجستیک یا تولید) به شرکت‌های خارجی؛ در «Nearshoring» شریک در کشورهای همسایه یا هم‌منطقهٔ زمانی انتخاب می‌شود تا همکاری سریع‌تر و هزینهٔ حمل کمتر شود.",
      en: "Delegating non-core operations to external specialists—with Nearshoring favoring nearby countries in overlapping time zones for smoother collaboration and resilient logistics.",
    },
    analogy: {
      fa: "به‌جای ساختن کارخانهٔ بسته‌بندی شخصی، کار را به متخصص همان شهر می‌سپاری تا سریع، کم‌ریسک و قابل‌نظارت باشد.",
      en: "Partnering with a specialist factory two hours away rather than across twelve time zones.",
    },
    inConversation: {
      fa: "«بسیاری از شرکت‌های تولیدی برای کاهش ریسک حمل دریایی، از Offshoring دور به Nearshoring روی آورده‌اند.»",
      en: "“Rising shipping delays pushed manufacturers toward nearshoring for shorter lead times.”",
    },
    related: ["Core Competency", "Lead Time", "Master Service Agreement (MSA)"],
  },
  {
    term: "Cap Table",
    fa: "جدول سهام‌داران (Cap Table)",
    category: "fundraising-equity",
    definition: {
      fa: "سند رسمی و دقیق درصد مالکیت شرکت که نشان می‌دهد هر بنیان‌گذار، سرمایه‌گذار، دارندهٔ SAFE و استخر سهام کارکنان (Option Pool) دقیقاً چه تعداد و چه نوع سهامی در اختیار دارند.",
      en: "The authoritative ledger detailing who owns every share, option, warrant, and convertible instrument in a company—plus exact fully diluted percentages.",
    },
    analogy: {
      fa: "مثل نقشهٔ دقیق برش‌های یک کیک که بعد از هر دور جذب سرمایه نشان می‌دهد سهم هر نفر چند درصد از کیک بزرگ‌تر شده است.",
      en: "The official pie-slice ledger tracking ownership percentages across every funding round.",
    },
    inConversation: {
      fa: "«قبل از امضای SAFE دوم حتماً مدل رقیق‌شدن Cap Table را شبیه‌سازی کن تا بنیان‌گذاران ناگهان زیر ۵۰٪ نیایند.»",
      en: "“Always model post-money SAFE conversions on your Cap Table before signing multiple notes.”",
    },
    related: ["Equity Dilution", "Option Pool", "SAFE (Simple Agreement for Future Equity)"],
  },
  {
    term: "Vesting & Cliff",
    fa: "آزادسازی تدریجی سهام و دورهٔ انتظار (Cliff)",
    category: "fundraising-equity",
    definition: {
      fa: "مکانیسم استاندارد تملک تدریجی سهام بنیان‌گذاران و کارکنان (معمولاً ۴ ساله): تا پایان سال اول (Cliff) هیچ سهمی قطعی نمی‌شود، در ماه دوازدهم ۲۵٪ آزاد می‌شود و بقیه ماه‌به‌ماه در ۳ سال بعد آزاد می‌گردد.",
      en: "Earned equity schedules (typically 4-year vesting with a 1-year cliff): 0% vests before Month 12, 25% unlocks at the cliff, and the remaining 75% vests monthly over 36 months.",
    },
    analogy: {
      fa: "قفل ایمنی روی مالکیت شرکت: اگر هم‌بنیان‌گذار بعد از چهار ماه جدا شود، ۲۵ درصد شرکت را با خود نمی‌برد.",
      en: "A fairness lock ensuring nobody walks away with 30% of the company after quitting in Month 3.",
    },
    inConversation: {
      fa: "«حتی دو دوست صمیمی که شرکت تأسیس می‌کنند باید روز اول Vesting چهارساله و Cliff یک‌ساله روی سهام خودشان بگذارند.»",
      en: "“Co-founder vesting with a 1-year cliff is the #1 safeguard against dead equity.”",
    },
    related: ["Cap Table", "Option Pool", "409A Valuation"],
  },
  {
    term: "Equity Dilution",
    fa: "رقیق‌شدن درصد سهام",
    category: "fundraising-equity",
    definition: {
      fa: "کاهش درصد مالکیت سهام‌داران قبلی هنگام صدور سهام جدید برای سرمایه‌گذاران یا استخر کارکنان—که در راند موفق خبر خوبی است چون درصد کمتر از یک کیک بسیار ارزشمندتر، پول بیشتری می‌ارزد.",
      en: "The reduction in existing shareholders' ownership percentage when new shares are issued in fundraising—healthy when the total company pie grows far faster than dilution.",
    },
    analogy: {
      fa: "داشتن ۵۰ درصد از یک شرکت ۱۰ میلیون دلاری بسیار ارزشمندتر از داشتن ۱۰۰ درصد از یک شرکت ۱ میلیون دلاری است.",
      en: "Owning 50% of a $20M company beats owning 100% of a $1M company every time.",
    },
    inConversation: {
      fa: "«در راند بذری معمولاً ۱۵ تا ۲۰ درصد Equity Dilution استاندارد است؛ بالای ۳۵ درصد زنگ خطر جدی است.»",
      en: "“Standard seed dilution sits around 15–20%; selling 40% too early breaks future cap-table math.”",
    },
    related: ["Cap Table", "Pre-Money vs Post-Money Valuation", "Anti-Dilution Protection"],
  },
  {
    term: "SAFE (Simple Agreement for Future Equity)",
    fa: "قرارداد سادهٔ سهام آینده (SAFE)",
    category: "fundraising-equity",
    definition: {
      fa: "سند کوتاه و استاندارد ابداعی Y Combinator برای جذب سرمایهٔ مراحل اولیه که بدهی یا سود بانکی ندارد و در راند ارزش‌گذاری بعدی (معمولاً با سقف Valuation Cap یا تخفیف) به سهام تبدیل می‌شود.",
      en: "Y Combinator's streamlined early-stage financing contract—carrying no debt interest or maturity date—that converts into equity at the next priced round under a valuation cap or discount.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل بلیت پیش‌خرید سهام با قیمت سقفی مشخص تا استارتاپ در مرحلهٔ اولیه درگیر هزینه‌های سنگین حقوقی نشود.",
      en: "A fast, debt-free reservation ticket for future shares capped at an agreed valuation ceiling.",
    },
    inConversation: {
      fa: "«حواستان باشد Post-Money SAFE دقیقاً درصد مالکیت سرمایه‌گذار را پیش از سری A قفل می‌کند.»",
      en: "“Remember that Post-Money SAFEs lock in each investor's exact slice—so stack them carefully.”",
    },
    related: ["Convertible Note", "Cap Table", "Pre-Money vs Post-Money Valuation"],
  },
  {
    term: "Convertible Note",
    fa: "اوراق قرضهٔ قابل‌تبدیل به سهام",
    category: "fundraising-equity",
    definition: {
      fa: "وام کوتاه‌مدت استارتاپی با نرخ بهره و تاریخ سررسید مشخص که هدف اصلی آن بازپرداخت نقدی نیست، بلکه تبدیل شدن به سهام ممتاز در راند سرمایه‌گذاری بعدی با تخفیف یا سقف ارزش‌گذاری است.",
      en: "A short-term debt instrument with interest and a maturity date designed to convert into preferred equity at a discount or valuation cap during the next priced round.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل SAFE با این تفاوت که روی کاغذ «وام با سررسید» محسوب می‌شود و اگر راند بعدی نرسد باید تمدید یا تسویه شود.",
      en: "Similar to a SAFE, except it legally carries debt interest and a ticking maturity date.",
    },
    inConversation: {
      fa: "«در بسیاری از کشورهایی که قالب SAFE هنوز جا نیفتاده، Convertible Note ابزار رایج سرمایه‌گذاری بذری است.»",
      en: "“Where local corporate law doesn't recognize SAFEs, founders use convertible notes instead.”",
    },
    related: ["SAFE (Simple Agreement for Future Equity)", "Term Sheet", "Pre-Money vs Post-Money Valuation"],
  },
  {
    term: "Pre-Money vs Post-Money Valuation",
    fa: "ارزش‌گذاری پیش از پول در برابر پس از پول",
    category: "fundraising-equity",
    definition: {
      fa: "Pre-Money ارزش توافق‌شدهٔ شرکت پیش از واریز سرمایهٔ جدید است و `Post-Money = Pre-Money + سرمایهٔ جدید`. درصد مالکیت سرمایه‌گذار همیشه برابر `سرمایه ÷ Post-Money` است.",
      en: "Pre-Money is company value before new cash arrives; Post-Money equals Pre-Money plus the new investment—and investor ownership always equals Investment ÷ Post-Money.",
    },
    analogy: {
      fa: "اگر خانه‌ای ۸ میلیارد بیارزد و شریک ۲ میلیارد برای بازسازی بیاورد، ارزش کل پس از پول ۱۰ میلیارد و سهم شریک ۲۰٪ است (نه ۲۵٪).",
      en: "Invest $2M into an $8M Pre-Money startup: Post-Money is $10M, so the investor owns 20% ($2M / $10M).",
    },
    inConversation: {
      fa: "«وقتی سرمایه‌گذار می‌گوید «۲ میلیون روی ۱۰ میلیون»، حتماً بپرس منظورش Pre-Money است یا Post-Money—۴ درصد سهام فرق می‌کند!»",
      en: "“Always clarify whether '$2M on $10M' is pre-money (16.7%) or post-money (20%)—it's a huge difference.”",
    },
    related: ["Equity Dilution", "Cap Table", "Term Sheet"],
  },
  {
    term: "Option Pool",
    fa: "استخر سهام تشویقی کارکنان (ESOP)",
    category: "fundraising-equity",
    definition: {
      fa: "درصدی مشخص از سهام شرکت (معمولاً ۱۰ تا ۱۵ درصد) که کنار گذاشته می‌شود تا به کارکنان کلیدی، مدیران و مشاوران به‌صورت اختیار خرید سهام با برنامهٔ Vesting اعطا شود.",
      en: "A reserved block of shares (commonly 10–15%) set aside to grant stock options to key employees, executives, and advisors on a vesting schedule.",
    },
    analogy: {
      fa: "مثل بودجهٔ سهم شراکت که از قبل کنار گذاشته‌ای تا استعدادهای برتر را در موفقیت بلندمدت شرکت شریک کنی.",
      en: "A dedicated equity reserve allowing startups to attract top talent who share in long-term upside.",
    },
    inConversation: {
      fa: "«در مذاکرهٔ Term Sheet حواستان به «Option Pool Shuffle» باشد: سرمایه‌گذار معمولاً می‌خواهد استخر جدید از سهم بنیان‌گذاران در Pre-Money کم شود.»",
      en: "“Watch the Option Pool Shuffle in Term Sheets—sizing the pool realistically avoids unnecessary founder dilution.”",
    },
    related: ["Vesting & Cliff", "409A Valuation", "Cap Table"],
  },
  {
    term: "409A Valuation",
    fa: "ارزش‌گذاری مالیاتی سهام عادی (409A)",
    category: "fundraising-equity",
    definition: {
      fa: "ارزیابی مستقل ارزش منصفانهٔ بازار سهام عادی (Common Stock) یک شرکت خصوصی برای تعیین قیمت اعمال (Strike Price) اختیار سهام کارکنان بدون جریمهٔ مالیاتی—که معمولاً بسیار کمتر از قیمت سهام ممتاز سرمایه‌گذاران است.",
      en: "An independent third-party appraisal of a private company's common stock fair market value used to legally set employee option strike prices—usually well below preferred share prices.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل کارشناسی رسمی قیمت پایهٔ ملک برای ثبت سند قانونی تا کارکنان هنگام دریافت اختیار سهام گرفتار جریمهٔ مالیاتی نشوند.",
      en: "An official independent appraisal setting a tax-safe exercise price for employee stock options.",
    },
    inConversation: {
      fa: "«پس از هر راند جذب سرمایه یا هر ۱۲ ماه یک‌بار باید 409A Valuation به‌روز شود تا اعطای سهام به تیم قانونی بماند.»",
      en: "“Refresh your 409A valuation after every priced round or annually before issuing new option grants.”",
    },
    related: ["Option Pool", "Vesting & Cliff", "Liquidation Preference"],
  },
  {
    term: "Liquidation Preference",
    fa: "اولویت تسویهٔ سهام ممتاز",
    category: "fundraising-equity",
    definition: {
      fa: "بندی در قرارداد سرمایه‌گذاری که تعیین می‌کند هنگام فروش یا انحلال شرکت، سرمایه‌گذاران ممتاز قبل از سهام‌داران عادی (بنیان‌گذاران و کارکنان) حداقل اصل پول خود (`1x Non-Participating` استاندارد) را پس بگیرند.",
      en: "A preferred-stock term granting investors priority payout at an exit before common shareholders receive proceeds—standard founder-friendly terms are 1x non-participating.",
    },
    spotlight: "niche",
    analogy: {
      fa: "صف اول برداشت هنگام فروش شرکت: در حالت «1x غیرمشارکتی» منصفانه است، اما حالت‌های «2x» یا «مشارکتی (Double Dip)» سهم بنیان‌گذار را می‌بلعد.",
      en: "Standing first in the exit payout line: 1x non-participating is fair protection; 2x participating 'double-dip' terms hurt founders.",
    },
    inConversation: {
      fa: "«ارزش‌گذاری بالا با Liquidation Preference دو برابری مشارکتی اغلب بدتر از ارزش‌گذاری منطقی با شرایط تمیز 1x است.»",
      en: "“Never trade clean 1x non-participating terms for a vanity valuation headline.”",
    },
    related: ["Term Sheet", "Anti-Dilution Protection", "Cap Table"],
  },
  {
    term: "Anti-Dilution Protection",
    fa: "بند محافظت در برابر رقیق‌شدن (Down Round)",
    category: "fundraising-equity",
    definition: {
      fa: "سازوکاری که اگر شرکت در آینده مجبور شود با ارزش‌گذاری پایین‌تر از راند قبل سرمایه جذب کند (Down Round)، قیمت تبدیل سهام سرمایه‌گذاران قبلی را تعدیل می‌کند (نوع میانگین موزون متعادل‌تر از Full Ratchet است).",
      en: "A provision adjusting earlier investors' conversion price if a future 'down round' sells shares cheaper—Broad-Based Weighted Average is standard, while Full Ratchet is punitive.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل ضمانت تطبیق قیمت فروشگاه: اگر کالا هفتهٔ بعد ارزان‌تر فروخته شد، به خریدار قبلی سهم اضافه می‌دهند تا ضررش جبران شود.",
      en: "Like a price-match guarantee for early investors if future shares sell at a lower valuation.",
    },
    inConversation: {
      fa: "«در Term Sheet فقط Broad-Based Weighted Average را بپذیر و هرگز زیر بار Full Ratchet نرو.»",
      en: "“Push back hard against Full Ratchet anti-dilution—insist on broad-based weighted average.”",
    },
    related: ["Equity Dilution", "Liquidation Preference", "Term Sheet"],
  },
  {
    term: "Drag-Along & Tag-Along Rights",
    fa: "حق همراهی اجباری و اختیاری سهام‌داران",
    category: "fundraising-equity",
    definition: {
      fa: "دو حق مکمل در توافق‌نامهٔ سهام‌داران: Drag-Along به اکثریت اجازه می‌دهد هنگام فروش کل شرکت، سهام‌دار اقلیت را هم با همان شرایط همراه کند؛ Tag-Along به اقلیت حق می‌دهد اگر اکثریت سهمش را فروخت، با همان قیمت بفروشد و جا نماند.",
      en: "Complementary shareholder rights: Drag-Along lets a majority compel minority holders to join a company sale on equal terms, while Tag-Along lets minority holders sell alongside a departing majority.",
    },
    spotlight: "niche",
    analogy: {
      fa: "Drag-Along جلوی قفل‌شدن فروش کل ساختمان توسط صاحب یک واحد کوچک را می‌گیرد؛ Tag-Along مانع می‌شود شریک بزرگ تنهایی بفروشد و شریک کوچک را با غریبه رها کند.",
      en: "Drag-Along stops a 1% holder from blocking an acquisition; Tag-Along stops founders from cashing out without minority partners.",
    },
    inConversation: {
      fa: "«داشتن هر دو بند Drag-Along و Tag-Along در توافق‌نامهٔ سهام‌داران تعادل منصفانه‌ای میان اکثریت و اقلیت می‌سازد.»",
      en: "“Balanced Drag-Along and Tag-Along rights protect both future M&A buyers and minority founders.”",
    },
    related: ["Term Sheet", "Fiduciary Duty", "Board of Directors"],
  },
  {
    term: "Pro-Rata Rights",
    fa: "حق تقدم حفظ درصد مالکیت (Pro-Rata)",
    category: "fundraising-equity",
    definition: {
      fa: "حق (و نه الزام) سرمایه‌گذار فعلی برای مشارکت در راندهای بعدی جذب سرمایه دقیقاً به اندازه‌ای که درصد مالکیت فعلی‌اش در شرکت حفظ شود و رقیق نگردد.",
      en: "An existing investor's option—not obligation—to invest enough in future funding rounds to maintain their exact current ownership percentage.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل حق اولویت خرید سهمیهٔ جدید برای شرکای قدیمی قبل از اینکه تمام سهم به مهمانان تازه برسد.",
      en: "First dibs on buying enough new slices as the pie grows so your percentage stays constant.",
    },
    inConversation: {
      fa: "«صندوق بذری در سری A حق Pro-Rata خود را کامل اعمال کرد که سیگنال اعتماد قدرتمندی به سرمایه‌گذار جدید داد.»",
      en: "“Our seed fund exercising full pro-rata rights in Series A sent a strong conviction signal.”",
    },
    related: ["Equity Dilution", "Term Sheet", "Cap Table"],
  },
  {
    term: "Board of Directors",
    fa: "هیئت‌مدیره و حکمرانی شرکت",
    category: "fundraising-equity",
    definition: {
      fa: "نهاد عالی نظارتی منتخب سهام‌داران (ترکیبی از بنیان‌گذاران، نمایندگان سرمایه‌گذاران و عضو مستقل) که وظیفه‌اش استخدام/نظارت بر مدیرعامل، تصویب بودجهٔ کلان، راندهای سرمایه و حفظ منافع کل شرکت است.",
      en: "The governing body elected by shareholders (founders, investor directors, and independents) overseeing the CEO, major budgets, financing, and strategic governance.",
    },
    analogy: {
      fa: "مدیرعامل کاپیتان کشتی در عملیات روزمره است و هیئت‌مدیره شورای ناظران استراتژیک که مسیر بلندمدت و ایمنی کشتی را پایش می‌کند.",
      en: "The CEO captains daily operations; the Board guards long-term strategy, governance, and fiduciary duty.",
    },
    inConversation: {
      fa: "«در راند بذری، ترکیب هیئت‌مدیره ۳ نفره (۲ بنیان‌گذار + ۱ سرمایه‌گذار) یا اضافه کردن یک عضو مستقل متخصص تعادل خوبی می‌سازد.»",
      en: "“Keep early boards lean—two founders and one lead investor or an experienced independent director.”",
    },
    related: ["Fiduciary Duty", "Term Sheet", "Executive Presence"],
  },
  {
    term: "Fiduciary Duty",
    fa: "تکلیف امانت‌داری قانونی",
    category: "fundraising-equity",
    definition: {
      fa: "تعهد قانونی سخت‌گیرانهٔ مدیران و اعضای هیئت‌مدیره برای اقدام صرفاً در جهت منافع کل شرکت و همهٔ سهام‌داران (تکلیف مراقبت و تکلیف وفاداری)، مقدم بر منافع شخصی یا تعارض منافع.",
      en: "The strict legal obligation of corporate directors and officers to act with care, loyalty, and good faith solely in the best interest of the company and all shareholders.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل وکیل یا قیم اموال که حق ندارد از اموال تحت امانت به نفع معاملهٔ شخصی خودش سوءاستفاده کند.",
      en: "Like a trustee legally bound to put the beneficiaries' interests ahead of personal gain.",
    },
    inConversation: {
      fa: "«عضو هیئت‌مدیره هنگام رأی‌گیری باید تکلیف امانت‌داری به کل شرکت را حتی بر منافع کوتاه‌مدت صندوق خودش مقدم بداند.»",
      en: "“Even investor directors owe their legal fiduciary duty to the company as a whole, not just their own fund.”",
    },
    related: ["Board of Directors", "Limited Liability (LLC / Corp)", "Piercing the Corporate Veil"],
  },
  {
    term: "Term Sheet",
    fa: "برگهٔ شرایط توافق (Term Sheet)",
    category: "fundraising-equity",
    definition: {
      fa: "خلاصهٔ ۳ تا ۶ صفحه‌ای و عمدتاً غیرالزام‌آور (جز بند محرمانگی و انحصار مذاکره) که شرایط اصلی مالی و کنترلی سرمایه‌گذاری را پیش از نوشتن قراردادهای مفصل نهایی تثبیت می‌کند.",
      en: "A concise, mostly non-binding summary of core economic and control terms (valuation, liquidation preference, board seats) agreed before drafting final legal docs.",
    },
    analogy: {
      fa: "مثل مبایعه‌نامهٔ کوتاه توافق اصلی قبل از حضور در دفترخانه برای تنظیم سند رسمی.",
      en: "The handshake blueprint locking down headline deal terms before lawyers draft 100 pages of closing documents.",
    },
    inConversation: {
      fa: "«در خواندن Term Sheet به دو ستون یکسان دقت کن: شرایط اقتصادی (ارزش‌گذاری و اولویت تسویه) و شرایط کنترلی (هیئت‌مدیره و حق وتو).»",
      en: "“Read every Term Sheet along two axes: economics (valuation, preference) and control (board, protective provisions).”",
    },
    related: ["Pre-Money vs Post-Money Valuation", "Liquidation Preference", "Due Diligence"],
  },
  {
    term: "Due Diligence",
    fa: "ارزیابی موشکافانه (Due Diligence)",
    category: "fundraising-equity",
    definition: {
      fa: "بررسی جامع اسناد مالی، حقوقی، مالکیت فکری (IP)، قراردادهای مشتریان، کد نرم‌افزار و جدول سهام توسط سرمایه‌گذار یا خریدار پیش از واریز نهایی پول.",
      en: "The comprehensive audit of financials, cap table, IP ownership, customer contracts, and legal compliance conducted by investors or acquirers before closing.",
    },
    analogy: {
      fa: "مثل کارشناسی کامل رنگ، موتور، شاسی و سند قانونی خودرو پیش از انتقال پول در معامله.",
      en: "Like hiring a certified home inspector and title lawyer before wiring funds on a house purchase.",
    },
    inConversation: {
      fa: "«نبودن قرارداد انتقال مالکیت فکری (IP Assignment) از فریلنسر اولیه، رایج‌ترین مانع در Due Diligence استارتاپ‌هاست.»",
      en: "“Missing IP assignment agreements from early contractors is the most common red flag in due diligence.”",
    },
    related: ["Term Sheet", "Work Made for Hire", "Cap Table"],
  },
  {
    term: "Bootstrapping",
    fa: "رشد خوداتکا بدون سرمایه‌گذار (Bootstrapping)",
    category: "fundraising-equity",
    definition: {
      fa: "ساختن و رشد دادن کسب‌وکار صرفاً با سرمایهٔ شخصی و درآمد مستقیم مشتریان بدون جذب سرمایهٔ خطرپذیر (VC)، که کنترل ۱۰۰ درصدی و تمرکز شدید بر سودآوری را حفظ می‌کند.",
      en: "Building and scaling a company strictly through personal savings and customer revenue without external VC funding—preserving full ownership and profitability discipline.",
    },
    analogy: {
      fa: "مثل رشد آرام اما ریشه‌دار یک کسب‌وکار خانوادگی سودده به‌جای گرفتن وام سنگین با فشار رشد ده برابری.",
      en: "Fueling the engine from paying customers (like Mailchimp or Basecamp) instead of racing on VC runway.",
    },
    inConversation: {
      fa: "«همهٔ کسب‌وکارهای عالی مناسب VC نیستند؛ بسیاری از SaaSهای تخصصی با Bootstrapping سودآورتر و آزادترند.»",
      en: "“Bootstrapping lets founders optimize for durable profit and autonomy rather than forced hypergrowth.”",
    },
    related: ["Runway & Burn Rate", "Unit Economics", "Equity Dilution"],
  },
  {
    term: "Runway & Burn Rate",
    fa: "باند فرود نقدینگی و نرخ نقدسوزی",
    category: "fundraising-equity",
    definition: {
      fa: "Burn Rate میزان خالص پول نقدی است که شرکت هر ماه بیش از درآمدش خرج می‌کند، و `Runway = موجودی نقد ÷ Net Burn Rate` یعنی شرکت با وضع فعلی چند ماه تا خالی‌شدن حساب بانکی فرصت دارد.",
      en: "Net Burn Rate is monthly cash lost (expenses minus revenue); Runway equals Cash Balance ÷ Net Burn—the exact months remaining before cash hits zero.",
    },
    analogy: {
      fa: "مثل نشانگر باقی‌ماندهٔ سوخت هواپیما: باید ۶ ماه قبل از اتمام باند (Runway) یا به سودآوری برسی یا سوخت‌گیری کنی.",
      en: "Your startup's fuel gauge in months—founders start fundraising or cut burn with at least 6–9 months of runway left.",
    },
    inConversation: {
      fa: "«با کاهش هزینه‌های غیرضروری و گرفتن پیش‌پرداخت سالانه از مشتریان، Runway ما از ۸ ماه به ۱۹ ماه رسید.»",
      en: "“Collecting annual upfront contracts extended our runway from 8 months to 19 months.”",
    },
    related: ["Burn Multiple", "CAC Payback Period", "Bootstrapping"],
  },
];
