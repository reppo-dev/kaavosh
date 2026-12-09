/**
 * Business Real Questions Track 8: Contracts, IP, Compliance & Trade (15 Qs: 5/5/5)
 * Consumed by: src/data/business/questions/index.ts → /domains/business/questions/contracts-ip-compliance-trade
 */

import type { InterviewField } from '../../schema';

export const contractsIpComplianceTradeField: InterviewField = {
  slug: 'contracts-ip-compliance-trade',
  title: {
    fa: 'قراردادها، مالکیت فکری، انطباق و تجارت بین‌الملل',
    en: 'Contracts, IP, Compliance & International Trade',
  },
  description: {
    fa: '۱۵ پرسش حقوقی-تجاری کاربردی دربارهٔ مسئولیت محدود، NDA/MSA، سقف مسئولیت، مالکیت فکری، لایسنس متن‌باز، GDPR و اینکوترمز.',
    en: '15 practical legal and trade questions covering limited liability, NDA/MSA/SOW, liability caps, IP, open-source licenses, GDPR/SOC 2, and Incoterms.',
  },
  icon: 'gavel',
  accent: 'lime',
  questions: [
    /* ── Junior (5) ── */
    {
      id: 'biz-law-01',
      difficulty: 'junior',
      question: {
        fa: '«مسئولیت محدود» (Limited Liability) چگونه از دارایی شخصی بنیان‌گذار محافظت می‌کند و چه خطایی باعث ازدست‌رفتن آن می‌شود؟',
        en: 'How does Limited Liability protect a founder’s personal assets, and what mistake destroys that protection?',
      },
      tags: ['Limited Liability (LLC / Corp)', 'Piercing the Corporate Veil'],
      quickAnswer: {
        fa: 'ثبت شرکت (LLC یا سهامی) شخصیت حقوقی مستقلی می‌سازد تا در صورت بدهی یا شکایت علیه شرکت، طلبکاران معمولاً نتوانند سراغ خانه و حساب شخصی بنیان‌گذار بروند. اما درهم‌آمیختن حساب شخصی و شرکتی یا تقلب باعث «برداشتن حجاب شرکتی» (Piercing the Corporate Veil) و نابودی این سپر می‌شود.',
        en: 'Forming an LLC or corporation creates a separate legal person so business debts or lawsuits generally cannot reach your personal home or savings. Commingling personal and company funds or fraud can let courts “Pierce the Corporate Veil” and remove that shield.',
      },
      steps: [
        {
          title: { fa: 'جداسازی مطلق حساب‌های بانکی', en: 'Keep finances strictly separate' },
          detail: {
            fa: 'همیشه حساب بانکی جداگانه برای شرکت باز کنید و هزینه‌های شخصی را از حساب شرکت پرداخت نکنید.',
            en: 'Maintain a dedicated business bank account and never pay personal groceries or rent directly from company accounts.',
          },
        },
        {
          title: { fa: 'رعایت تشریفات شرکتی و امضا به نام شرکت', en: 'Sign in the company’s name' },
          detail: {
            fa: 'قراردادها را با نام کامل شخصیت حقوقی و سمت خود امضا کنید و صورت‌جلسات رسمی را نگه دارید.',
            en: 'Execute contracts in the legal entity’s name with your officer title and keep clean corporate minutes.',
          },
        },
        {
          title: { fa: 'استثنای ضمانت شخصی و مالیات', en: 'Watch out for personal guarantees' },
          detail: {
            fa: 'امضای ضمانت شخصی (مثلاً برای اجارهٔ دفتر یا وام) یا نپرداختن مالیات حقوق، داوطلبانه سپر مسئولیت محدود را کنار می‌زند.',
            en: 'Signing a personal guarantee on a lease/loan or failing to remit payroll taxes bypasses limited liability.',
          },
        },
      ],
      vocab: ['Limited Liability (LLC / Corp)', 'Piercing the Corporate Veil', 'Fiduciary Duty'],
    },
    {
      id: 'biz-law-02',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت MSA (توافق‌نامهٔ جامع خدمات) و SOW (شرح کار) چیست و چرا جدا کردنشان مذاکرات B2B را سریع‌تر می‌کند؟',
        en: 'What is the difference between an MSA and an SOW, and why does separating them speed up B2B deals?',
      },
      tags: ['Master Service Agreement (MSA)', 'Statement of Work (SOW)'],
      quickAnswer: {
        fa: 'MSA شروط حقوقی ثابت رابطهٔ بلندمدت دو شرکت را یک‌بار برای همیشه تعیین می‌کند (محرمانگی، مالکیت فکری، سقف مسئولیت، قانون حاکم)؛ SOW فقط جزئیات هر پروژهٔ خاص (تحویل‌دادنی‌ها، زمان‌بندی و قیمت) را بیان می‌کند تا برای پروژه‌های دوم و سوم دیگر نیازی به هفته‌ها مذاکرهٔ وکلا نباشد.',
        en: 'An MSA establishes the reusable legal baseline once (IP, confidentiality, liability cap, governing law), while each SOW specifies a single project’s scope, milestones, and fees—so follow-on projects close in days without fresh legal redlines.',
      },
      steps: [
        {
          title: { fa: 'نقش MSA به‌عنوان قانون اساسی رابطه', en: 'MSA = the relationship constitution' },
          detail: {
            fa: 'تیم‌های حقوقی یک بار روی MSA به توافق می‌رسند و دیگر با هر پروژهٔ جدید وارد جزئیات جبران خسارت و داوری نمی‌شوند.',
            en: 'Legal teams negotiate the MSA once, establishing durable rules for all future engagements.',
          },
        },
        {
          title: { fa: 'نقش SOW به‌عنوان نقشهٔ عملیاتی', en: 'SOW = operational scope & price' },
          detail: {
            fa: 'مدیران کسب‌وکار می‌توانند ظرف چند روز SOW جدید با محدودهٔ شفاف و معیار پذیرش روشن امضا کنند.',
            en: 'Business leads sign crisp SOWs detailing deliverables, acceptance criteria, and payment schedules.',
          },
        },
        {
          title: { fa: 'تعیین تقدم در صورت تعارض', en: 'Clarify order of precedence' },
          detail: {
            fa: 'در قرارداد مشخص کنید اگر بندی در SOW با MSA تعارض داشت، کدام‌یک مقدم است (معمولاً MSA مگر تصریح صریح در SOW).',
            en: 'State clearly whether the MSA overrides conflicting SOW terms unless explicitly called out.',
          },
        },
      ],
      vocab: ['Master Service Agreement (MSA)', 'Statement of Work (SOW)', 'Non-Disclosure Agreement (NDA)'],
    },
    {
      id: 'biz-law-03',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت چهار نوع اصلی مالکیت فکری—کپی‌رایت، علامت تجاری، ثبت اختراع و راز تجاری—چیست؟',
        en: 'What is the difference between Copyright, Trademark, Patent, and Trade Secret?',
      },
      tags: ['Copyright', 'Trademark', 'Patent', 'Trade Secret'],
      quickAnswer: {
        fa: 'کپی‌رایت از بیان خلاقانه (کد، متن، تصویر، موسیقی) محافظت می‌کند؛ علامت تجاری از نام و لوگوی برند؛ ثبت اختراع از اختراع فنی جدید برای مدت محدود (معمولاً ۲۰ سال) در ازای افشای عمومی؛ و راز تجاری (مثل فرمول کوکاکولا) از اطلاعات محرمانه‌ای که تا وقتی مخفی بمانند تاریخ انقضا ندارند.',
        en: 'Copyright protects original expression (code, writing, art); Trademark protects brand identifiers (name, logo); Patents protect novel technical inventions for ~20 years in exchange for public disclosure; Trade Secrets protect confidential know-how indefinitely while kept secret.',
      },
      steps: [
        {
          title: { fa: 'بیان در برابر ایده', en: 'Expression vs underlying idea' },
          detail: {
            fa: 'کپی‌رایت از خودِ کد یا کتاب شما محافظت می‌کند، نه از «ایدهٔ کلی» کسب‌وکار شما.',
            en: 'Copyright protects your exact code or prose—never an abstract business idea.',
          },
        },
        {
          title: { fa: 'انتخاب بین ثبت اختراع و راز تجاری', en: 'Patent vs Trade Secret trade-off' },
          detail: {
            fa: 'اگر رقیب می‌تواند محصول را مهندسی معکوس کند، ثبت اختراع بهتر است؛ اگر الگوریتم پشت سرور مخفی است، راز تجاری اغلب امن‌تر و ارزان‌تر است.',
            en: 'Patent things easily reverse-engineered; keep server-side formulas or scoring models as trade secrets.',
          },
        },
        {
          title: { fa: 'حفظ علامت تجاری با استفادهٔ مستمر', en: 'Defend your Trademark actively' },
          detail: {
            fa: 'علامت تجاری تا زمانی که از آن در تجارت استفاده و در برابر سوءاستفاده دفاع کنید، قابل‌تمدید دائمی است.',
            en: 'Unlike patents, trademarks can last forever if continuously used in commerce and enforced.',
          },
        },
      ],
      vocab: ['Copyright', 'Trademark', 'Patent', 'Trade Secret'],
    },
    {
      id: 'biz-law-04',
      difficulty: 'junior',
      question: {
        fa: 'پیش از امضای یک قرارداد محرمانگی (NDA)، چهار نکتهٔ کلیدی که باید بررسی کنید چیست؟',
        en: 'What four key items should you check before signing a Non-Disclosure Agreement (NDA)?',
      },
      tags: ['Non-Disclosure Agreement (NDA)', 'Boilerplate Clauses'],
      quickAnswer: {
        fa: '۱) آیا دوطرفه (Mutual) است یا یک‌طرفه؟ ۲) آیا تعریف «اطلاعات محرمانه» معقول است و استثناهای استاندارد (اطلاعات عمومی، کشف مستقل) را دارد؟ ۳) آیا مدت اعتبار مشخص دارد (معمولاً ۲ تا ۵ سال)؟ ۴) آیا بندهای پنهانِ غیررقابت یا انتقال مالکیت فکری داخل آن قایم نشده است؟',
        en: '1) Mutual vs one-way; 2) reasonable definition of confidential info with standard exclusions (public info, prior knowledge, independent development); 3) clear expiration term (typically 2–5 years); and 4) no hidden non-compete or IP assignment clauses.',
      },
      steps: [
        {
          title: { fa: 'درخواست NDA دوطرفه در مذاکرات برابر', en: 'Prefer Mutual NDAs' },
          detail: {
            fa: 'اگر هر دو طرف اطلاعات فنی یا تجاری ردوبدل می‌کنند، NDA دوطرفه تعادل و انصاف ایجاد می‌کند.',
            en: 'When both sides share pricing, roadmaps, or architecture, use a balanced mutual NDA.',
          },
        },
        {
          title: { fa: 'وجود استثناهای استاندارد', en: 'Verify standard carve-outs' },
          detail: {
            fa: 'اطلاعاتی که قبلاً عمومی بوده یا خودتان مستقل توسعه داده‌اید نباید زیر محدودیت NDA برود.',
            en: 'Ensure publicly available data and independently developed work are explicitly excluded.',
          },
        },
        {
          title: { fa: 'چرا VCها معمولاً NDA امضا نمی‌کنند؟', en: 'Why VCs rarely sign pitch NDAs' },
          detail: {
            fa: 'سرمایه‌گذاران هر هفته ده‌ها ایدهٔ مشابه می‌بینند و نمی‌توانند ریسک شکایت بابت دیدن طرح‌های موازی را بپذیرند؛ رازهای فنی عمیق را فقط در مرحلهٔ Due Diligence به اشتراک بگذارید.',
            en: 'VCs review dozens of overlapping pitches weekly; share high-level metrics first and reserve deep secrets for late diligence.',
          },
        },
      ],
      vocab: ['Non-Disclosure Agreement (NDA)', 'Due Diligence', 'Trade Secret'],
    },
    {
      id: 'biz-law-05',
      difficulty: 'junior',
      question: {
        fa: 'اینکوترمز (Incoterms) چیست و تفاوت عملی FOB، CIF و DDP در حمل‌ونقل بین‌المللی چیست؟',
        en: 'What are Incoterms, and what is the practical difference between FOB, CIF, and DDP?',
      },
      tags: ['Incoterms (FOB / CIF / DDP)', 'Letter of Credit (L/C)'],
      quickAnswer: {
        fa: 'اینکوترمز قواعد استاندارد اتاق بازرگانی بین‌المللی است که دقیقاً مشخص می‌کند در هر نقطه از مسیر صادرات و واردات، «هزینهٔ حمل و گمرک» و «ریسک آسیب یا گم‌شدن کالا» بر عهدهٔ فروشنده است یا خریدار. در FOB مسئولیت با بارگیری روی کشتی به خریدار منتقل می‌شود؛ در CIF فروشنده کرایه و بیمه را هم تا بندر مقصد می‌پردازد (ولی ریسک همچنان روی کشتی منتقل شده!)؛ و در DDP فروشنده حداکثر تعهد از جمله ترخیص و عوارض گمرک مقصد را بر عهده دارد.',
        en: 'Incoterms are ICC trade rules defining the exact point where shipping cost, customs duties, and risk of loss pass from seller to buyer. Under FOB, risk transfers once loaded on the vessel; under CIF, seller also pays ocean freight and basic insurance to destination port (though risk STILL transfers at origin loading); under DDP, seller bears maximum obligation including destination import customs.',
      },
      steps: [
        {
          title: { fa: 'نکتهٔ ظریف و حیاتی CIF', en: 'The famous CIF trap' },
          detail: {
            fa: 'بسیاری از تازه‌کاران فکر می‌کنند در CIF فروشنده تا رسیدن کشتی به بندر مقصد ضامن سلامت کالاست—خیر! ریسک همان لحظهٔ بارگیری در بندر مبدأ به خریدار منتقل می‌شود و فروشنده فقط هزینهٔ حمل و حداقل بیمه را پرداخته است.',
            en: 'Many newcomers assume seller bears transit risk under CIF—wrong! Risk passes at the origin ship rail; seller only prepays freight and minimum insurance.',
          },
        },
        {
          title: { fa: 'توازن کنترل در FOB و DDP', en: 'Control trade-offs in FOB vs DDP' },
          detail: {
            fa: 'خریداران حرفه‌ای اغلب FOB را ترجیح می‌دهند تا خودشان شرکت حمل و بیمهٔ بهتر انتخاب کنند؛ DDP برای خریدار راحت‌ترین ولی برای فروشنده پرریسک‌ترین قاعده است.',
            en: 'Experienced importers favor FOB to control freight rates and insurance; DDP offers buyer convenience but heavy customs liability for sellers.',
          },
        },
        {
          title: { fa: 'ذکر نام مکان و نسخهٔ سال', en: 'Always name the place and year' },
          detail: {
            fa: 'در قرارداد همیشه بنویسید مثلاً «FOB Shanghai Port, Incoterms 2020» نه صرفاً کلمهٔ «FOB».',
            en: 'Always write the exact port/address plus “Incoterms 2020” to avoid costly ambiguity.',
          },
        },
      ],
      vocab: ['Incoterms (FOB / CIF / DDP)', 'Letter of Credit (L/C)', 'Consignment'],
    },

    /* ── Mid (5) ── */
    {
      id: 'biz-law-06',
      difficulty: 'mid',
      question: {
        fa: 'بندهای «سقف مسئولیت» (Limitation of Liability) و «جبران خسارت» (Indemnification) چیستند و چرا امضای قرارداد بدون سقف مسئولیت خطرناک است؟',
        en: 'What are Limitation of Liability and Indemnification clauses, and why is uncapped liability dangerous?',
      },
      tags: ['Limitation of Liability', 'Indemnification', 'Master Service Agreement (MSA)'],
      quickAnswer: {
        fa: 'سقف مسئولیت حداکثر غرامتی را که یک طرف بابت نقض قرارداد می‌پردازد محدود می‌کند (معمولاً معادل ۱۲ ماه حق اشتراک پرداخت‌شده) و خسارات غیرمستقیم را مستثنی می‌سازد. جبران خسارت (Indemnity) تعهد دفاع و پرداخت در برابر شکایات شخص ثالث (مثلاً نقض کپی‌رایت یا نشت داده) است. بدون سقف مسئولیت، یک قرارداد ۵ هزار دلاری می‌تواند شرکت شما را درگیر شکایت ۵ میلیون دلاری کند.',
        en: 'Limitation of Liability caps total contract damages (commonly 12 months of fees) and excludes consequential damages. Indemnification obligates one side to defend and pay third-party claims (e.g., IP infringement). Without a cap, a $5k SaaS deal can trigger a $5M company-ending claim.',
      },
      steps: [
        {
          title: { fa: 'بررسی «سقف فوق‌العاده» (Super-Cap)', en: 'Negotiate Super-Caps, not unlimited liability' },
          detail: {
            fa: 'مشتریان سازمانی گاهی برای نشت داده یا محرمانگی سقف بالاتری می‌خواهند—به‌جای مسئولیت نامحدود، یک Super-Cap مشخص (مثلاً ۲x یا ۳x هزینهٔ قرارداد) پیشنهاد دهید که با بیمه‌نامهٔ سایبری شما پوشش داده شود.',
            en: 'When enterprises push for uncapped data-breach carve-outs, counter with a defined 2x–3x Super-Cap aligned with your cyber insurance.',
          },
        },
        {
          title: { fa: 'حذف خسارات تبعی و غیرمستقیم', en: 'Waive consequential damages' },
          detail: {
            fa: 'بند استاندارد دوطرفه، خسارات غیرمستقیم (مثل عدم‌النفع ازدست‌رفتهٔ مشتری) را از شمول غرامت خارج می‌کند.',
            en: 'Mutual waivers of indirect and lost-profit consequential damages protect both parties from runaway claims.',
          },
        },
        {
          title: { fa: 'دوطرفه‌کردن جبران خسارت در حد منطقی', en: 'Keep indemnity tight and specific' },
          detail: {
            fa: 'جبران خسارت فروشنده باید محدود به ادعای نقض IP شخص ثالث و سهل‌انگاری فاحش باشد، نه هرگونه خطای کوچک نرم‌افزاری.',
            en: 'Narrow vendor indemnification to third-party IP infringement and gross negligence—never routine bugs.',
          },
        },
      ],
      vocab: ['Limitation of Liability', 'Indemnification', 'Breach of Contract'],
      visual: 'negotiation-zopa-batna',
    },
    {
      id: 'biz-law-07',
      difficulty: 'mid',
      question: {
        fa: 'چرا «انتقال مالکیت فکری پیمانکاران» (Work Made for Hire / IP Assignment) یکی از رایج‌ترین بمب‌های ساعتی در استارتاپ‌هاست؟',
        en: 'Why is missing contractor IP Assignment (Work Made for Hire) one of the most common startup time bombs?',
      },
      tags: ['Work Made for Hire', 'Independent Contractor vs Employee', 'Due Diligence'],
      quickAnswer: {
        fa: 'برخلاف تصور عموم، پرداخت پول به یک برنامه‌نویس یا طراح فریلنسر به‌خودی‌خود مالکیت کپی‌رایت کد یا لوگو را به شرکت شما منتقل نمی‌کند! بدون بند صریح و مکتوب انتقال مالکیت فکری (IP Assignment)، پیمانکار قانوناً مالک اثر می‌ماند و می‌تواند سال‌ها بعد هنگام جذب سرمایه یا فروش شرکت، کل معامله را گروگان بگیرد.',
        en: 'Paying a freelance developer or designer does NOT automatically transfer copyright to your company. Without an explicit written IP Assignment clause, the contractor legally owns the code or logo and can derail fundraising or an acquisition years later.',
      },
      steps: [
        {
          title: { fa: 'تفاوت کارمند با پیمانکار در مالکیت اثر', en: 'Employee vs Contractor default rules' },
          detail: {
            fa: 'در بسیاری از نظام‌های حقوقی، اثر کارمند در حیطهٔ وظیفه‌اش خودکار متعلق به کارفرماست، اما اثر پیمانکار مستقل (به‌ویژه نرم‌افزار) بدون قرارداد مکتوب متعلق به خود پیمانکار است.',
            en: 'Employee work within scope typically belongs to the employer; contractor work (especially software) defaults to the contractor unless assigned in writing.',
          },
        },
        {
          title: { fa: 'دو لایهٔ حفاظتی در قرارداد', en: 'Use both Work Made for Hire + Present Assignment' },
          detail: {
            fa: 'وکلا هم عبارت Work Made for Hire و هم عبارت پشتیبان «بدین‌وسیله کلیه حقوق را منتقل می‌کند» را کنار هم می‌آورند تا هیچ شکافی نماند.',
            en: 'Include both Work Made for Hire language and a backup “hereby assigns all right, title, and interest” clause.',
          },
        },
        {
          title: { fa: 'ممیزی پیش از جذب سرمایه', en: 'Audit every early contributor' },
          detail: {
            fa: 'قبل از راند Seed مطمئن شوید همهٔ بنیان‌گذاران، کارکنان و پیمانکاران سند انتقال IP امضا کرده‌اند (PIIA / CIIA).',
            en: 'Verify signed PIIAs/IP assignments from every founder and early freelancer before opening a diligence data room.',
          },
        },
      ],
      vocab: ['Work Made for Hire', 'Independent Contractor vs Employee', 'Copyright', 'Due Diligence'],
    },
    {
      id: 'biz-law-08',
      difficulty: 'mid',
      question: {
        fa: 'تفاوت لایسنس‌های متن‌باز سهل‌گیر (MIT / Apache 2.0) با Copyleft (GPL / AGPL) برای یک محصول تجاری چیست؟',
        en: 'What is the business difference between permissive open-source licenses (MIT/Apache 2.0) and copyleft licenses (GPL/AGPL)?',
      },
      tags: ['Open-Source License (MIT / GPL)', 'Copyright', 'Due Diligence'],
      quickAnswer: {
        fa: 'لایسنس‌های سهل‌گیر مانند MIT و Apache 2.0 به شما اجازه می‌دهند کد متن‌باز را در محصول تجاری و کدبستهٔ خود استفاده کنید و فقط متن کپی‌رایت را نگه دارید. اما لایسنس‌های Copyleft قوی (مثل GPL و به‌ویژه AGPL برای SaaS تحت شبکه) در صورت ترکیب عمیق شما را ملزم می‌کنند کد محصول خودتان را هم تحت همان لایسنس متن‌باز منتشر کنید!',
        en: 'Permissive licenses (MIT, BSD, Apache 2.0) let you embed code inside proprietary commercial products with simple attribution. Strong copyleft licenses (GPL, and AGPL even for cloud SaaS) can require you to open-source your own derivative code.',
      },
      steps: [
        {
          title: { fa: 'مزیت اضافهٔ Apache 2.0', en: 'Apache 2.0’s explicit patent grant' },
          detail: {
            fa: 'Apache 2.0 علاوه بر آزادی استفادهٔ تجاری، مجوز صریح ثبت اختراع هم می‌دهد که برای شرکت‌های سازمانی اطمینان‌بخش‌تر است.',
            en: 'Apache 2.0 includes an express patent license grant alongside permissive commercial rights.',
          },
        },
        {
          title: { fa: 'تلهٔ AGPL در نرم‌افزارهای ابری (SaaS)', en: 'Watch out for AGPL in SaaS' },
          detail: {
            fa: 'در GPL کلاسیک الزام انتشار معمولاً هنگام توزیع فایل اجرایی فعال می‌شود، اما AGPL حتی ارائهٔ سرویس از طریق شبکه (SaaS) را هم مشمول الزام انتشار کد می‌کند.',
            en: 'While GPL triggers mainly on distribution, AGPL closes the SaaS loophole and triggers on network interaction.',
          },
        },
        {
          title: { fa: 'اسکن خودکار لایسنس در CI', en: 'Automate license compliance' },
          detail: {
            fa: 'تیم‌های حرفه‌ای یک اسکنر خودکار وابستگی‌ها (SBOM) در خط لولهٔ ساخت می‌گذارند تا ناخواسته بستهٔ AGPL وارد پروژه نشود و در Due Diligence مشکل نسازد.',
            en: 'Run automated SBOM/license checks in CI so no copyleft dependency sneaks in and blindsides M&A diligence.',
          },
        },
      ],
      vocab: ['Open-Source License (MIT / GPL)', 'Copyright', 'Due Diligence'],
    },
    {
      id: 'biz-law-09',
      difficulty: 'mid',
      question: {
        fa: 'در GDPR تفاوت «کنترل‌کنندهٔ داده» (Data Controller) با «پردازشگر داده» (Data Processor) چیست و چرا برای شرکت‌های SaaS حیاتی است؟',
        en: 'Under GDPR, what is the difference between a Data Controller and a Data Processor, and why does it matter for SaaS?',
      },
      tags: ['GDPR & Data Privacy', 'Data Controller vs Processor', 'SOC 2 Compliance'],
      quickAnswer: {
        fa: 'کنترل‌کننده (معمولاً مشتری B2B شما) تصمیم می‌گیرد «چرا و چگونه» داده‌های شخصی جمع‌آوری و پردازش شوند؛ پردازشگر (معمولاً شما به‌عنوان شرکت SaaS) فقط طبق دستورالعمل مکتوب کنترل‌کننده آن داده‌ها را پردازش و نگهداری می‌کند—و همین تفکیک است که امضای الحاقیهٔ پردازش داده (DPA) را ضروری می‌سازد.',
        en: 'The Data Controller (typically your B2B customer) decides the purpose and means of processing personal data; the Data Processor (typically your SaaS platform) processes data strictly on the controller’s documented instructions under a Data Processing Addendum (DPA).',
      },
      steps: [
        {
          title: { fa: 'نقش دوگانهٔ یک شرکت SaaS', en: 'SaaS vendors wear both hats' },
          detail: {
            fa: 'شما برای داده‌های بازاریابی و کارکنان خودتان «کنترل‌کننده» هستید، اما برای داده‌هایی که مشتریان درون نرم‌افزار شما بارگذاری می‌کنند «پردازشگر» محسوب می‌شوید.',
            en: 'You are a Controller for your own staff and marketing leads, and a Processor for customer workspace data.',
          },
        },
        {
          title: { fa: 'الزامات عملی پردازشگر', en: 'Processor duties in practice' },
          detail: {
            fa: 'امضای DPA، افشای فهرست زیرپردازشگرها (Sub-processors مثل AWS)، گزارش سریع نقض امنیتی (معمولاً زیر ۷۲ ساعت) و پشتیبانی از حذف دادهٔ کاربر.',
            en: 'Maintain a DPA, publish sub-processors, support deletion/export requests, and commit to rapid breach notification.',
          },
        },
        {
          title: { fa: 'نقش SOC 2 در فروش سازمانی', en: 'SOC 2 unlocks enterprise procurement' },
          detail: {
            fa: 'گواهی SOC 2 Type II به‌طور مستقل ثابت می‌کند کنترل‌های امنیتی و محرمانگی شما در طول زمان واقعاً عمل می‌کنند نه فقط روی کاغذ.',
            en: 'SOC 2 Type II proves to enterprise security teams that your controls operate effectively over months, not just on paper.',
          },
        },
      ],
      vocab: ['GDPR & Data Privacy', 'Data Controller vs Processor', 'SOC 2 Compliance'],
    },
    {
      id: 'biz-law-10',
      difficulty: 'mid',
      question: {
        fa: 'چگونه «اعتبار اسنادی» (Letter of Credit - L/C) ریسک بی‌اعتمادی میان صادرکننده و واردکننده در دو کشور مختلف را حل می‌کند؟',
        en: 'How does a Letter of Credit (L/C) solve the trust dilemma between an exporter and importer in different countries?',
      },
      tags: ['Letter of Credit (L/C)', 'Incoterms (FOB / CIF / DDP)'],
      quickAnswer: {
        fa: 'صادرکننده می‌ترسد کالا را بفرستد و پول نگیرد؛ واردکننده می‌ترسد پیش‌پرداخت بدهد و کالا نرسد. در L/C، بانک خریدار کتباً تعهد می‌دهد که به‌محض ارائهٔ اسناد دقیقِ حمل (بارنامه، فاکتور، بیمه، گواهی بازرسی) مطابق شرایط L/C، وجه را به فروشنده پرداخت کند—پس اعتبار بانک جایگزین ریسک خریدار می‌شود.',
        en: 'Exporters fear shipping without getting paid; importers fear paying without receiving goods. Under an L/C, the buyer’s bank irrevocably guarantees payment to the seller the moment compliant shipping documents (bill of lading, invoice, inspection cert) are presented.',
      },
      steps: [
        {
          title: { fa: 'معامله بر پایهٔ اسناد، نه خودِ کالا', en: 'Banks deal in documents, not goods' },
          detail: {
            fa: 'بانک انبار کالا را باز نمی‌کند؛ فقط انطباق مو‌به‌موی اسناد با متن L/C را بررسی می‌کند، پس حتی یک غلط املایی در بارنامه می‌تواند پرداخت را متوقف کند.',
            en: 'Banks verify strict documentary compliance—even a minor typo or late shipment date causes a discrepancy hold.',
          },
        },
        {
          title: { fa: 'تأیید بانک دوم (Confirmed L/C)', en: 'Confirmed L/C for country risk' },
          detail: {
            fa: 'اگر فروشنده به بانک کشور خریدار یا ثبات اقتصادی آن کشور اطمینان ندارد، یک بانک معتبر در کشور خودش L/C را تأیید (Confirm) و تضمین مضاعف می‌کند.',
            en: 'Adding confirmation from a bank in the exporter’s home country eliminates foreign bank and sovereign payment risk.',
          },
        },
        {
          title: { fa: 'هزینه در برابر امنیت', en: 'Weighing bank fees vs risk' },
          detail: {
            fa: 'L/C کارمزد بانکی دارد و برای معاملات بزرگ یا شرکای جدید ایده‌آل است؛ برای سفارش‌های کوچک تکراری معمولاً حساب باز یا Escrow ارزان‌تر است.',
            en: 'L/Cs carry bank fees ideal for large or first-time deals; smaller repeat orders often use open account or escrow.',
          },
        },
      ],
      vocab: ['Letter of Credit (L/C)', 'Incoterms (FOB / CIF / DDP)', 'Escrow Agreement'],
    },

    /* ── Senior (5) ── */
    {
      id: 'biz-law-11',
      difficulty: 'senior',
      question: {
        fa: 'چه زمانی انتخاب «داوری» (Arbitration) بهتر از «دادگاه عمومی» (Litigation) است و چه زمانی داوری می‌تواند به ضرر یک کسب‌وکار کوچک تمام شود؟',
        en: 'When is Arbitration superior to Litigation, and when can an arbitration clause actually hurt a smaller business?',
      },
      tags: ['Arbitration vs Litigation', 'Jurisdiction & Governing Law'],
      quickAnswer: {
        fa: 'داوری خصوصی، محرمانه، سریع‌تر و به‌ویژه در قراردادهای بین‌المللی بسیار مهم است چون رأی داوری به موجب کنوانسیون نیویورک در بیش از ۱۷۰ کشور قابل‌اجراست (برخلاف حکم دادگاه داخلی). اما هزینهٔ اولیهٔ داوری‌های بین‌المللی (ICC/LCIA) بسیار بالاست و حق تجدیدنظر تقریباً وجود ندارد—که برای اختلافات کوچک می‌تواند بازدارنده باشد.',
        en: 'Arbitration offers privacy, specialist arbitrators, and global enforceability across 170+ countries under the New York Convention—huge for cross-border deals. Yet high upfront institutional fees and almost no right of appeal can punish smaller firms in modest disputes.',
      },
      steps: [
        {
          title: { fa: 'مزیت بی‌رقیب در تجارت بین‌الملل', en: 'Cross-border enforceability' },
          detail: {
            fa: 'حکم دادگاه یک کشور به‌راحتی در کشور دیگر اجرا نمی‌شود، اما رأی داوری بین‌المللی تقریباً در سراسر دنیا شناسایی و اجرا می‌گردد.',
            en: 'Domestic court judgments rarely cross borders easily; international arbitral awards do under the New York Convention.',
          },
        },
        {
          title: { fa: 'هزینهٔ پنهان و نبود تجدیدنظر', en: 'Upfront fees & finality' },
          detail: {
            fa: 'در داوری طرفین خودشان باید دستمزد داور و نهاد داوری را بپردازند؛ اگر داور حکم اشتباه بدهد، ابطال آن بسیار دشوار است.',
            en: 'Parties pay arbitrator and tribunal fees directly, and bad awards are nearly impossible to appeal.',
          },
        },
        {
          title: { fa: 'استثنای دستور موقت برای IP و محرمانگی', en: 'Carve out injunctive relief' },
          detail: {
            fa: 'حتی در بند داوری، معمولاً حق مراجعهٔ فوری به دادگاه برای «دستور موقت» (جلوگیری فوری از افشای راز تجاری یا نقض IP) را مستثنی می‌کنند.',
            en: 'Always carve out court injunctive relief so you can urgently halt IP theft or confidential leaks.',
          },
        },
      ],
      vocab: ['Arbitration vs Litigation', 'Jurisdiction & Governing Law', 'Boilerplate Clauses'],
    },
    {
      id: 'biz-law-12',
      difficulty: 'senior',
      question: {
        fa: 'چگونه بند «قوهٔ قاهره» (Force Majeure) و «وجه التزام» (Liquidated Damages) در بحران‌ها تفسیر می‌شوند و چه اشتباهاتی آن‌ها را بی‌اثر می‌کند؟',
        en: 'How do Force Majeure and Liquidated Damages hold up in real disputes, and what drafting errors void them?',
      },
      tags: ['Force Majeure', 'Liquidated Damages', 'Breach of Contract'],
      quickAnswer: {
        fa: 'قوهٔ قاهره فقط وقتی تعهد را معلق می‌کند که رویدادِ پیش‌بینی‌ناپذیر و خارج از کنترل (جنگ، زلزله، همه‌گیری) اجرای قرارداد را واقعاً ناممکن کند—نه صرفاً «گران‌تر یا کم‌سودتر»! همچنین وجه التزام (خسارت مقطوع) فقط زمانی معتبر است که برآورد معقولی از خسارت واقعی باشد؛ اگر جنبهٔ «جریمهٔ تنبیهی گزاف» داشته باشد دادگاه‌ها اغلب آن را باطل می‌کنند.',
        en: 'Force Majeure excuses non-performance only when an unforeseeable external event makes performance genuinely impossible—not merely more expensive. Liquidated Damages are enforceable only as a reasonable pre-estimate of hard-to-measure loss; punitive penalties get struck down by courts.',
      },
      steps: [
        {
          title: { fa: 'فهرست دقیق در قوهٔ قاهره', en: 'Specify covered events & notice' },
          detail: {
            fa: 'دادگاه‌ها قوهٔ قاهره را مضیّق تفسیر می‌کنند؛ پس رویدادهای مهم (اپیدمی، تحریم، قطعی گسترده، اعتصاب) و مهلت اطلاع‌رسانی و حق فسخ پس از مثلاً ۶۰ روز را صریح ذکر کنید.',
            en: 'Name specific triggers (pandemics, embargoes, natural disasters), require prompt notice, and add a termination right if delay exceeds 60 days.',
          },
        },
        {
          title: { fa: 'معقول‌بودن وجه التزام', en: 'Ground Liquidated Damages in reality' },
          detail: {
            fa: 'در پروژه‌های ساخت‌وساز یا SLA، مبلغ خسارت روزانهٔ تأخیر باید با ضرر واقعی متناسب و مستند باشد تا برچسب جریمهٔ تنبیهی نخورد.',
            en: 'Tie daily delay liquidated damages to a realistic forecast of actual business loss so courts uphold it.',
          },
        },
        {
          title: { fa: 'تکلیف کاهش خسارت (Duty to Mitigate)', en: 'Duty to mitigate losses' },
          detail: {
            fa: 'طرف متضرر نیز موظف است اقدامات منطقی برای محدودکردن زیان انجام دهد نه اینکه دست روی دست بگذارد تا خسارت بزرگ شود.',
            en: 'Even after a breach, the injured party generally must take reasonable steps to limit avoidable damage.',
          },
        },
      ],
      vocab: ['Force Majeure', 'Liquidated Damages', 'Breach of Contract'],
    },
    {
      id: 'biz-law-13',
      difficulty: 'senior',
      question: {
        fa: 'چرا «تفاهم‌نامه» (Letter of Intent - LOI) در خرید شرکت یا قراردادهای بزرگ می‌تواند به‌طور ناخواسته الزام‌آور شود و کدام بخش‌های آن باید الزام‌آور باشند؟',
        en: 'How can a “non-binding” Letter of Intent (LOI) accidentally become legally binding, and which clauses SHOULD be binding?',
      },
      tags: ['Letter of Intent (LOI)', 'Non-Disclosure Agreement (NDA)', 'Due Diligence'],
      quickAnswer: {
        fa: 'اگر در LOI صریحاً تفکیک نشود که شرایط تجاری (قیمت، ساختار معامله) غیرالزام‌آور هستند و منوط به امضای قرارداد نهایی‌اند، دادگاه ممکن است بر اساس جزئیات زیاد آن را قرارداد قطعی تلقی کند. در عین حال، چند بند مشخص در LOI باید صریحاً الزام‌آور باشند: محرمانگی، انحصار مذاکره (No-Shop)، تقسیم هزینه‌ها و قانون حاکم.',
        en: 'If an LOI omits explicit non-binding language for deal price and structure, courts may enforce it as a binding contract. Conversely, four clauses inside an LOI SHOULD be explicitly binding: Confidentiality, Exclusivity (No-Shop), Expenses, and Governing Law.',
      },
      steps: [
        {
          title: { fa: 'تفکیک شفاف دو بخش سند', en: 'Split binding vs non-binding sections' },
          detail: {
            fa: 'یک بند صریح بنویسید که تنها بندهای شماره‌گذاری‌شدهٔ خاص الزام‌آورند و سایر بندها صرفاً بیانگر نیت اولیه برای مذاکره هستند.',
            en: 'Include an unmistakable header listing the exact numbered clauses that bind and stating all others are non-binding.',
          },
        },
        {
          title: { fa: 'خطر بند انحصار (No-Shop) طولانی', en: 'Keep Exclusivity (No-Shop) short' },
          detail: {
            fa: 'در فروش شرکت، خریدار می‌خواهد ۶۰ تا ۹۰ روز با رقیبی مذاکره نکنید؛ هرچه این دوره طولانی‌تر باشد، BATNA شما در پایان دوره ضعیف‌تر و خطر «تغییر قیمت لحظهٔ آخر» (Re-trading) بیشتر می‌شود.',
            en: 'Cap exclusivity at 30–45 days with diligence milestones—long no-shop periods kill your BATNA and invite last-minute price cuts.',
          },
        },
        {
          title: { fa: 'حسن نیت در مذاکره', en: 'Watch “good faith” obligations' },
          detail: {
            fa: 'در برخی نظام‌های حقوقی، تعهد به «مذاکره با حسن نیت» حتی روی LOI غیرالزام‌آور می‌تواند در صورت ترک بی‌دلیل میز مسئولیت خسارت ایجاد کند.',
            en: 'In several jurisdictions, promising to negotiate “in good faith” can still create liability if breached opportunistically.',
          },
        },
      ],
      vocab: ['Letter of Intent (LOI)', 'BATNA', 'Due Diligence'],
    },
    {
      id: 'biz-law-14',
      difficulty: 'senior',
      question: {
        fa: '«قیمت‌گذاری انتقالی» (Transfer Pricing) در شرکت‌های چندملیتی چیست و اصل «بهای مستقل» (Arm’s Length Principle) چه الزامی ایجاد می‌کند؟',
        en: 'What is Transfer Pricing in multinational groups, and what does the Arm’s Length Principle require?',
      },
      tags: ['Transfer Pricing', 'Jurisdiction & Governing Law'],
      quickAnswer: {
        fa: 'وقتی دو شرکت زیرمجموعهٔ یک گروه در دو کشور مختلف به هم کالا، نرم‌افزار یا خدمات IP می‌فروشند، قیمت معاملات داخلیشان را Transfer Pricing می‌گویند. برای جلوگیری از انتقال مصنوعی سود به کشورهای کم‌مالیات، سازمان‌های مالیاتی طبق اصل «بهای مستقل» (Arm’s Length) الزام می‌کنند این قیمت دقیقاً برابر قیمتی باشد که دو شرکت مستقل در بازار آزاد توافق می‌کردند.',
        en: 'Transfer Pricing governs the prices charged between related entities of the same corporate group across borders (goods, R&D, IP royalties). Under the OECD Arm’s Length Principle, intercompany prices must match what unrelated parties would agree on in an open market to prevent artificial profit shifting.',
      },
      steps: [
        {
          title: { fa: 'چرا استارتاپ‌های بین‌المللی هم درگیرش می‌شوند؟', en: 'Applies even to growing startups' },
          detail: {
            fa: 'حتی یک استارتاپ با شرکت مادر در آمریکا و تیم مهندسی در کشوری دیگر، باید قرارداد خدمات بین‌شرکتی با حاشیهٔ سود مستند (مثلاً Cost + 5–10%) داشته باشد.',
            en: 'A U.S. parent with an overseas engineering subsidiary needs a documented intercompany cost-plus agreement from the start.',
          },
        },
        {
          title: { fa: 'مستندسازی و مطالعهٔ تطبیقی', en: 'Maintain benchmark documentation' },
          detail: {
            fa: 'نداشتن گزارش توجیهی قیمت انتقالی می‌تواند به مالیات مضاعف (Double Taxation) و جرایم سنگین در هر دو کشور منجر شود.',
            en: 'Lacking arm’s-length benchmarking studies exposes the group to double taxation and steep audit penalties.',
          },
        },
        {
          title: { fa: 'محل مالکیت IP', en: 'Align IP ownership with real substance' },
          detail: {
            fa: 'ثبت مالکیت فکری در یک کشور صوری بدون تیم تصمیم‌گیر واقعی دیگر توسط ممیزان مالیاتی مدرن (قواعد BEPS) پذیرفته نمی‌شود.',
            en: 'Modern BEPS rules require real executive and R&D substance wherever valuable IP profits are booked.',
          },
        },
      ],
      vocab: ['Transfer Pricing', 'Jurisdiction & Governing Law', 'Outsourcing vs Nearshoring'],
    },
    {
      id: 'biz-law-15',
      difficulty: 'senior',
      question: {
        fa: 'قوانین ضد‌انحصار (Antitrust) چگونه تمرکز بازار را با شاخص HHI می‌سنجند و چه رفتارهایی حتی برای شرکت‌های متوسط غیرقانونی است؟',
        en: 'How do Antitrust regulators measure market concentration with HHI, and what everyday behaviors are illegal even for mid-sized firms?',
      },
      tags: ['Antitrust & HHI', 'Price Discrimination'],
      quickAnswer: {
        fa: 'شاخص هرفیندال-هیرشمن (HHI) مجموع مجذور سهم بازار (برحسب درصد) شرکت‌های صنعت است (از نزدیک ۰ تا ۱۰٬۰۰۰ در انحصار کامل) و برای ارزیابی ادغام‌ها به کار می‌رود. اما حتی شرکت‌های کوچک نیز اگر با رقیب دربارهٔ «تثبیت قیمت»، «تقسیم جغرافیایی بازار» یا «توافق عدم جذب کارکنان یکدیگر» (No-Poach) تبانی کنند، مرتکب نقض شدید ضد‌انحصار شده‌اند.',
        en: 'The Herfindahl-Hirschman Index (HHI) sums squared market-share percentages (up to 10,000 for monopoly) to scrutinize mergers. Yet even small firms commit serious per se antitrust violations if they collude with rivals on price fixing, market allocation, bid rigging, or no-poach hiring pacts.',
      },
      steps: [
        {
          title: { fa: 'تفسیر سادهٔ HHI', en: 'Reading HHI scores' },
          detail: {
            fa: 'مثلاً در بازاری با چهار شرکت ۲۵ درصدی، HHI = 4 × 25² = 2,500 (بازار متمرکز). ادغامی که HHI را به‌شدت بالا ببرد زیر ذره‌بین رگولاتور می‌رود.',
            en: 'Four firms at 25% each yield HHI = 2,500 (highly concentrated); mergers causing large HHI jumps face regulatory blocks.',
          },
        },
        {
          title: { fa: 'خط قرمزهای مطلق (Per Se Illegal)', en: 'Hardcore per se violations' },
          detail: {
            fa: 'توافق با رقیب روی قیمت، تخفیف، تقسیم مشتریان یا قول «کارمند هم را استخدام نکنیم» حتی به‌صورت یک پیام کوتاه غیررسمی، جرم جدی است.',
            en: 'Price-fixing, bid-rigging, customer splitting, and rival no-poach agreements are strictly illegal regardless of market share.',
          },
        },
        {
          title: { fa: 'محدودیت بندهای غیررقابت (Non-Compete)', en: 'Scrutiny of Non-Compete clauses' },
          detail: {
            fa: 'بسیاری از حوزه‌های قضایی بندهای غیررقابت کارمندان را محدود یا ممنوع کرده‌اند و حفظ اسرار تجاری و بند عدم جذب مشتری (Non-Solicitation) جایگزین قانونی و مؤثرتری است.',
            en: 'Because broad employee non-competes are restricted or void in many regions, rely on NDAs, IP protection, and narrow non-solicitation.',
          },
        },
      ],
      vocab: ['Antitrust & HHI', 'Non-Compete Clause', 'Trade Secret'],
    },
  ],
};
