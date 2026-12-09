import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Design Questions Track 8/8: Architecture, Industrial Design & Vernacular Craft (15 Qs: 5/5/5).
 * Consumed by: src/data/design/questions/index.ts & /domains/design/questions/architecture-industrial-vernacular.
 */
export const architectureIndustrialVernacularTrack: InterviewField = {
  slug: "architecture-industrial-vernacular",
  title: {
    fa: "معماری، طراحی صنعتی و خرد بومی",
    en: "Architecture, Industrial Design & Vernacular Craft",
  },
  description: {
    fa: "۱۵ پرسش واقعی دربارهٔ پلان و مقطع، نورگیری غیرفعال، بادگیر و حیاط ایرانی، ده اصل دیتر رامس، CMF، زاویهٔ خروج قالب، کیگومی و Spatial XR.",
    en: "15 practical questions on sections, passive solar, Persian windcatchers, Dieter Rams, CMF, draft angles, Kigumi, and Spatial XR.",
  },
  icon: "ruler",
  accent: "violet",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "des-arc-01",
      difficulty: "junior",
      tags: ["Plan", "Section", "Architecture"],
      question: {
        fa: "چرا معماران می‌گویند «پلان عملکرد را حل می‌کند، اما کیفیت فضا و نور در مقطع (Section) متولد می‌شود»؟",
        en: "Why do architects say ‘the Plan solves function, while the Section creates light and spatial experience’?",
      },
      quickAnswer: {
        fa: "پلان برش افقی از بالاست و فقط ارتباط اتاق‌ها را نشان می‌دهد؛ اما مقطع (Section) برش عمودی بناست و ارتفاع سقف، زاویهٔ تابش خورشید، نورگیر فوقانی (کلرستوری)، جریان هوای گرم به بالا و تناسب فضا نسبت به قد انسان را آشکار می‌کند.",
        en: "A plan only organizes horizontal adjacency; a vertical Section reveals ceiling volumes, solar angles, clerestory daylighting, upward warm-air stack ventilation, and true human scale.",
      },
      steps: [
        {
          title: { fa: "در مقطع همیشه مسیر خورشید تابستان و زمستان را بکشید", en: "Draw summer and winter sun rays directly on the section" },
          detail: {
            fa: "زاویهٔ بلند آفتاب تابستان و زاویهٔ کوتاه آفتاب زمستان در مقطع، دقیقاً عمق سایه‌بان و پنجره را مشخص می‌کند.",
            en: "Plotting steep summer rays vs low winter rays immediately sizes overhangs and window heights.",
          },
        },
        {
          title: { fa: "فیگور انسانی را برای درک مقیاس فراموش نکنید", en: "Always place human scale figures in sections" },
          detail: {
            fa: "یک خط قد ۱.۷۵ متری کنار دیوار، فوراً تفاوت اتاق صمیمی و تالار یادمانی را ملموس می‌کند.",
            en: "Adding a 1.75m human silhouette instantly communicates intimate vs monumental ceiling scale.",
          },
        },
      ],
      visual: "architectural-section-light",
      vocab: ["Plan, Section & Elevation", "Scale & Proportion", "Daylighting"],
    },
    {
      id: "des-arc-02",
      difficulty: "junior",
      tags: ["Passive Solar", "Daylighting"],
      question: {
        fa: "طراحی خورشیدی غیرفعال (Passive Solar) چگونه بدون برق و کولر هم در تابستان سایه می‌دهد و هم در زمستان اتاق را گرم می‌کند؟",
        en: "How does Passive Solar Design block harsh summer heat while welcoming warm winter sunlight with zero electricity?",
      },
      quickAnswer: {
        fa: "از هندسهٔ سادهٔ آسمان بهره می‌برد: خورشید ظهر تابستان در زاویهٔ بسیار بالا قرار دارد پس یک پیش‌آمدگی سایه‌بان محاسبه‌شده روی جبههٔ جنوبی مانع ورودش می‌شود؛ اما خورشید زمستان در زاویهٔ پایین می‌تابد، از زیر همان سایه‌بان عبور می‌کند و کف سنگی یا آجری (جرم حرارتی) را گرم می‌کند.",
        en: "It exploits solar geometry: a calculated southern roof overhang blocks high-angle summer sun, while low-angle winter sun slips right underneath to warm dense stone or concrete thermal-mass floors.",
      },
      steps: [
        {
          title: { fa: "جهت‌گیری پنجره‌های بزرگ به سمت جنوب (در نیمکرهٔ شمالی)", en: "Orient main glazing toward the equator (South)" },
          detail: {
            fa: "کنترل نور جنوبی با یک سایه‌بان افقی ساده آسان است؛ برعکس، آفتاب کم‌ارتفاع غربی عصرها به سایه‌بان عمودی نیاز دارد.",
            en: "Horizontal overhangs easily tame southern sun; low afternoon western glare demands vertical fins or trees.",
          },
        },
        {
          title: { fa: "جرم حرارتی گرمای روز را برای شب ذخیره می‌کند", en: "Pair winter sun with interior Thermal Mass" },
          detail: {
            fa: "مصالح سنگین مثل سنگ، آجر و بتن گرمای خورشید زمستان را جذب کرده و پس از غروب به‌آرامی در اتاق پخش می‌کنند.",
            en: "Stone, brick, or concrete slabs absorb midday winter solar warmth and radiate it gently after sunset.",
          },
        },
      ],
      visual: "architectural-section-light",
      vocab: ["Passive Solar Design", "Thermal Mass", "Daylighting"],
    },
    {
      id: "des-arc-03",
      difficulty: "junior",
      tags: ["Badgir", "Vernacular", "Cooling"],
      question: {
        fa: "«بادگیر» در معماری بومی ایران (مثل یزد و کرمان) چگونه بدون یک وات برق، فضای داخلی خانه را در چلهٔ تابستان خنک می‌کند؟",
        en: "How does a Persian Badgir (Windcatcher) cool desert homes in Yazd without a single watt of electricity?",
      },
      quickAnswer: {
        fa: "دو مکانیسم فیزیکی را ترکیب می‌کند: وقتی باد می‌وزد، دهانهٔ روبه‌باد نسیم خنک‌تر ارتفاع بالا را شکار کرده و به داخل (اغلب از روی حوض آب زیرزمین برای سرمایش تبخیری) می‌راند و دهانهٔ پشت‌به‌باد هوای گرم را می‌مکد؛ و در شب‌های بی‌باد، دیوارهای گرم‌شدهٔ برج مثل دودکش هوای گرم خانه را به بالا تخلیه می‌کنند (Stack Effect).",
        en: "It combines wind capture and stack physics: windward shafts funnel cooler upper air down—often over a subterranean pool for evaporative cooling—while leeward shafts exhaust warm air; on calm nights, sun-warmed tower walls pull indoor heat upward like a solar chimney.",
      },
      steps: [
        {
          title: { fa: "ترکیب سه‌گانهٔ بادگیر، حیاط مرکزی و دیوار خشتی", en: "It works as a complete ecological system" },
          detail: {
            fa: "بادگیر تنها کار نمی‌کند؛ کنار جرم حرارتی دیوارهای ضخیم خشتی و سایهٔ حیاط مرکزی و حوض آب یک ریزاقلیم کامل می‌سازد.",
            en: "Windcatchers team up with thick adobe thermal mass and shaded central courtyards to drop indoor temps dramatically.",
          },
        },
        {
          title: { fa: "الهام‌بخش ساختمان‌های سبز قرن ۲۱", en: "Inspiring modern zero-carbon eco-architecture" },
          detail: {
            fa: "از استادیوم‌ها و دانشگاه‌های سبز معاصر در خاورمیانه تا برج‌های اداری اروپا، از منطق بادگیر برای کاهش مصرف کولر استفاده می‌شود.",
            en: "Contemporary green campuses and museums worldwide adapt Badgir stack towers to slash HVAC loads.",
          },
        },
      ],
      visual: "architectural-section-light",
      vocab: ["Badgir (Windcatcher)", "Cross Ventilation", "Vernacular Architecture"],
    },
    {
      id: "des-arc-04",
      difficulty: "junior",
      tags: ["Dieter Rams", "Industrial Design"],
      question: {
        fa: "معروف‌ترین اصل از «ده اصل طراحی خوب» دیتر رامس چیست و چگونه در طراحی اشیاء و اپلیکیشن‌ها به کار می‌رود؟",
        en: "What is the most famous takeaway from Dieter Rams' Ten Principles of Good Design?",
      },
      quickAnswer: {
        fa: "اصل دهم: «طراحی خوب یعنی تا حد ممکن طراحی کمتر» (Less, but better)—تمرکز بر جوهرهٔ کارکرد، صداقت مواد، دوام بلندمدت و حذف هر دکمه، خط یا تزئین بی‌دلیل که مزاحم کاربر شود.",
        en: "Principle 10: ‘Good design is as little design as possible’ (Less, but better)—pursuing honesty, utility, longevity, and quiet clarity by stripping away everything non-essential.",
      },
      steps: [
        {
          title: { fa: "طراحی صادق و فهم‌پذیر (Self-Explanatory)", en: "Make products self-explanatory and honest" },
          detail: {
            fa: "یک رادیو یا اپلیکیشن خوب نباید وانمود کند چیزی بیشتر از واقعیت است و نباید کاربر را مجبور به خواندن دفترچهٔ ۲۰۰صفحه‌ای کند.",
            en: "Products shouldn't pretend to be what they aren't or force manuals—controls should explain themselves.",
          },
        },
        {
          title: { fa: "طراحی ماندگار در برابر مد زودگذر", en: "Favor timeless longevity over trendy hype" },
          detail: {
            fa: "طراحی‌ای که دنبال مد شش‌ماهه نباشد، ده سال بعد هم تازه و قابل استفاده می‌ماند و زبالهٔ الکترونیکی کمتر تولید می‌کند.",
            en: "Avoiding fleeting visual gimmicks makes both furniture and software age with dignity.",
          },
        },
      ],
      visual: "visual-hierarchy",
      vocab: ["Ten Principles of Good Design", "Industrial Design", "Form Follows Function"],
    },
    {
      id: "des-arc-05",
      difficulty: "junior",
      tags: ["Ergonomics", "Anthropometry"],
      question: {
        fa: "چرا در ارگونومی و آنتروپومتری می‌گویند «اگر برای انسان میانگین طراحی کنی، برای هیچ‌کس طراحی نکرده‌ای»؟",
        en: "Why do ergonomics experts warn: ‘If you design for the average person, you design for nobody’?",
      },
      quickAnswer: {
        fa: "در دههٔ ۱۹۵۰ نیروی هوایی آمریکا ابعاد ۴۰۰۰ خلبان را اندازه گرفت و دید حتی یک نفر هم در همهٔ ۱۰ معیار (قد، طول بازو، ران...) در بازهٔ «میانگین» نیست! بنابراین طراحی صنعتی حرفه‌ای برای بازهٔ صدک ۵ام تا ۹۵ام و با قابلیت تنظیم‌پذیری (صندلی، ارتفاع، بند) ساخته می‌شود.",
        en: "A classic 1950s study of 4,000 pilots found literally zero individuals were ‘average’ across all 10 body dimensions. Real ergonomics designs for the 5th–95th percentile using clearance for the largest, reach for the smallest, and adjustability.",
      },
      steps: [
        {
          title: { fa: "قانون طلایی: فضا برای بزرگ‌ترین، دسترسی برای کوچک‌ترین", en: "Design clearance for 95th percentile, reach for 5th" },
          detail: {
            fa: "ارتفاع درگاه را برای قدبلندترین‌ها (صدک ۹۵) و دکمهٔ توقف اضطراری را در دسترس کوتاه‌قدترین‌ها (صدک ۵) می‌سازند.",
            en: "Size doorways and legroom for the 95th percentile; place controls and handles within reach of the 5th.",
          },
        },
        {
          title: { fa: "تنظیم‌پذیری کلید راحتی واقعی است", en: "Build adjustability where human variance matters" },
          detail: {
            fa: "صندلی اداری و فرمان خودرو به‌جای یک حالت ثابت، دامنهٔ تنظیم ساده و بدون ابزار ارائه می‌دهند.",
            en: "Adjustable chairs, desks, and font-size controls accommodate real bodies instead of mythical averages.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Anthropometry", "Ergonomics (Human Factors)", "Universal Design"],
    },

    /* ── Mid (5) ── */
    {
      id: "des-arc-06",
      difficulty: "mid",
      tags: ["CMF", "Materials", "Industrial"],
      question: {
        fa: "نقش متخصص «CMF» (رنگ، ماده و پرداخت سطح) در موفقیت یک محصول فیزیکی چیست؟",
        en: "How does a CMF (Color, Material, Finish) specialist transform the perceived quality and durability of a physical product?",
      },
      quickAnswer: {
        fa: "فرم سه‌بعدی فقط نیمی از ماجراست؛ CMF تصمیم می‌گیرد بدنه از آلومینیوم سندبلاست باشد یا پلیمر بازیافتی مات، دکمه چه حس گرما یا خنکی به دست بدهد، چطور در برابر خط‌وخش و اثر انگشت دوام بیاورد و چه جایگاه برندی را در یک لمس منتقل کند.",
        en: "Silhouette is only half the product—CMF chooses the exact alloy, textile, bio-resin, tint, and surface finish (matte bead-blast, satin, textured) governing tactile warmth, fingerprint resistance, aging, and brand tier.",
      },
      steps: [
        {
          title: { fa: "بیندیشید محصول پس از ۳ سال استفاده چه شکلی می‌شود", en: "Design for graceful aging, not just unboxing day" },
          detail: {
            fa: "پلاستیک مشکی براق (Piano Black) در عکس تبلیغاتی می‌درخشد اما بعد از یک هفته پر از اثر انگشت و خط‌وخش زشت می‌شود.",
            en: "Glossy piano black sparkles in renders but scratches immediately; matte anodized metal or leather builds honest patina.",
          },
        },
        {
          title: { fa: "مواد تک‌جنس را برای بازیافت آسان اولویت دهید", en: "Balance tactile beauty with circular recyclability" },
          detail: {
            fa: "رنگ‌آمیزی و پوشش‌های چندلایهٔ غیرقابل جداسازی، بازیافت پلاستیک را ناممکن می‌کنند؛ رنگ در خود رزین (Mold-in color) پایدارتر است.",
            en: "Mold-in color and mono-materials avoid toxic paint coatings and keep hardware recyclable.",
          },
        },
      ],
      visual: "color-contrast-wcag",
      vocab: ["CMF (Color, Material, Finish)", "Tactile Feedback", "Circular Design"],
    },
    {
      id: "des-arc-07",
      difficulty: "mid",
      tags: ["Courtyard", "Engawa", "Biophilic"],
      question: {
        fa: "وجه اشتراک «ایوان و حیاط مرکزی ایرانی» با «انگاوای ژاپنی» (Engawa) در خلق آرامش انسانی چیست؟",
        en: "What deep spatial wisdom do Persian Courtyards/Iwans and the Japanese Engawa share?",
      },
      quickAnswer: {
        fa: "هر دو «فضای میانی و برزخی» (Threshold Space) هستند که مرز خشک و ناگهانی بین درون تاریک و بیرون پرآفتاب را به یک گذار نرم، سایه‌دار و طبیعت‌پیوند (Biophilic) تبدیل می‌کنند—جایی برای نشستن، تنفس هوای تازه، تنظیم تدریجی چشم با نور و تعامل اجتماعی.",
        en: "Both are generous threshold spaces softening the harsh binary between indoors and outdoors—providing shaded microclimates, gradual eye adaptation from bright sun, living contact with gardens, and calm social gathering.",
      },
      steps: [
        {
          title: { fa: "نور را به جای ورود تند، فیلتر و لایه‌لایه کنید", en: "Filter harsh daylight through layered thresholds" },
          detail: {
            fa: "عبور نور از زیر سقف ایوان یا سایهٔ درختان حیاط، خیرگی (Glare) را حذف و آرامش بصری ایجاد می‌کند.",
            en: "Stepping from full sun through a shaded veranda prevents glare and cools adjacent interior walls.",
          },
        },
        {
          title: { fa: "اصول بایوفیلیک را به آپارتمان‌های شهری برگردانید", en: "Translate threshold craft into modern apartments" },
          detail: {
            fa: "حتی یک بالکن عمیق سایه‌دار با گیاهان بومی و پنجرهٔ بازشوی کامل، کیفیت روان و دمای خانه را دگرگون می‌کند.",
            en: "Deep shaded balconies with native planters and operable doors revive that healing biophilic link.",
          },
        },
      ],
      visual: "architectural-section-light",
      vocab: ["Courtyard Architecture", "Engawa", "Biophilic Design"],
    },
    {
      id: "des-arc-08",
      difficulty: "mid",
      tags: ["Draft Angle", "Injection Molding", "CAD"],
      question: {
        fa: "«زاویهٔ خروج قالب» (Draft Angle) در قالب‌گیری تزریقی پلاستیک چیست و چرا بدون آن یک مدل سه‌بعدی زیبا غیرقابل تولید است؟",
        en: "What is a Draft Angle in injection molding, and why will factories reject a sleek 3D enclosure without one?",
      },
      quickAnswer: {
        fa: "وقتی پلاستیک مذاب داخل قالب فولادی سرد می‌شود اندکی منقبض شده و به دیواره می‌چسبد؛ اگر دیواره‌ها کاملاً ۹۰ درجه عمودی باشند، هنگام خروج قطعه خط می‌افتد یا می‌شکند—پس طراح صنعتی ۱ تا ۳ درجه شیب ظریف (Draft Angle) روی دیواره‌ها می‌دهد تا قطعه روان از قالب بیرون بیاید.",
        en: "As molten resin cools in steel molds it shrinks slightly onto cores. Perfectly 90° vertical walls scrape, drag, or snap on ejection—so engineers add a 1–3° taper (draft angle) so parts release cleanly.",
      },
      steps: [
        {
          title: { fa: "بافت سطح زبرتر به زاویهٔ خروج بزرگ‌تر نیاز دارد", en: "Textured matte finishes demand steeper draft" },
          detail: {
            fa: "سطح صیقلی با ۱ درجه آزاد می‌شود، اما بافت سندبلاست یا چرمی معمولاً به ۲ تا ۳ درجه زاویهٔ خروج نیاز دارد.",
            en: "Polished walls may eject at 1°, while heavy bead-blasted CMF textures require 2–3° to avoid drag marks.",
          },
        },
        {
          title: { fa: "ضخامت دیواره را یکنواخت نگه دارید و گوشه‌های داخلی را گرد (Fillet) کنید", en: "Keep walls uniform and fillet sharp internal corners" },
          detail: {
            fa: "تغییر ناگهانی ضخامت باعث فرورفتگی سطح (Sink Mark) می‌شود و گوشه‌های داخلی تیز محل تمرکز تنش و ترک‌خوردگی‌اند.",
            en: "Uniform wall thickness prevents sink marks while internal fillets let molten plastic flow smoothly without stress cracks.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["Draft Angle", "Injection Molding", "Chamfer vs Fillet"],
    },
    {
      id: "des-arc-09",
      difficulty: "mid",
      tags: ["Wayfinding", "Circulation", "Signage"],
      question: {
        fa: "«طراحی راهیابی» (Wayfinding) در فرودگاه، مترو یا بیمارستان چگونه از «نصب چند تابلو» فراتر می‌رود؟",
        en: "How does true environmental Wayfinding in airports or hospitals go far beyond hanging a few arrow signs?",
      },
      quickAnswer: {
        fa: "راهیابی خوب از معماری فضا شروع می‌شود: نورگیر سقفی مسیر اصلی را روشن می‌کند، تغییر رنگ یا بافت کف، مسیر بخش‌های مختلف را تفکیک می‌کند، پیکتوگرام‌های جهانی بدون نیاز به دانستن زبان محلی پیام می‌دهند و تابلوها دقیقاً در نقاط تصمیم (تقاطع‌ها) اطلاعات را با افشای تدریجی ارائه می‌دهند.",
        en: "Great wayfinding integrates architecture, lighting, floor cues, color zones, universal pictograms, and progressive-disclosure signs placed strictly at decision nodes so stressed visitors navigate intuitively without reading walls of text.",
      },
      steps: [
        {
          title: { fa: "در هر تقاطع فقط اطلاعات مورد نیاز همان نقطه را بدهید", en: "Use progressive disclosure at decision nodes" },
          detail: {
            fa: "در ورودی بیمارستان مسافر فقط باید جهت «اورژانس» و «ساختمان B» را ببیند، نه لیست ۴۰ اتاق طبقهٔ چهارم را.",
            en: "Show major zones at the entrance and reveal specific room numbers only once visitors reach the right floor.",
          },
        },
        {
          title: { fa: "تضاد بالا و تایپوگرافی خوانا از فاصلهٔ دور", en: "Optimize type legibility for distance and motion" },
          detail: {
            fa: "فونت‌های با x-Height بلند، فضای باز (مثل Frutiger در فرودگاه شارل دوگل) و کنتراست زرد/مشکی از ۵۰ متری هم خوانده می‌شوند.",
            en: "Open humanist sans-serifs with tall x-heights and strong contrast stay legible even when rushing to a gate.",
          },
        },
      ],
      visual: "visual-hierarchy",
      vocab: ["Wayfinding & Signage", "Circulation (Architecture)", "Progressive Disclosure"],
    },
    {
      id: "des-arc-10",
      difficulty: "mid",
      tags: ["Adaptive Reuse", "Third Place", "Urban"],
      question: {
        fa: "چرا «بازکاربری تطبیقی» (Adaptive Reuse) و خلق «مکان سوم» (Third Place) دو رکن کلیدی معماری شهری پایدار امروزند؟",
        en: "Why are Adaptive Reuse and designing Third Places central pillars of sustainable contemporary cities?",
      },
      quickAnswer: {
        fa: "تخریب و نوسازی یک ساختمان حجم عظیمی کربن نهفته (Embodied Carbon) هدر می‌دهد و حافظهٔ محله را پاک می‌کند؛ تبدیل کارخانه‌ها، انبارها و خانه‌های تاریخی به کتابخانه، پارک فرهنگی یا فضای عمومی رایگان (مکان سوم) هم انرژی را حفظ می‌کند و هم پیوند اجتماعی و امنیت بافت شهری را زنده نگه می‌دارد.",
        en: "Demolishing existing structures wastes massive embodied carbon and erases neighborhood memory. Reimagining historic factories or caravanserais as welcoming public Third Places (libraries, plazas, studios) preserves climate and social fabric together.",
      },
      steps: [
        {
          title: { fa: "اسکلت قدیمی را با مداخلهٔ جدید صادقانه متمایز کنید", en: "Let old heritage and new intervention converse honestly" },
          detail: {
            fa: "آجر صدساله کنار سازهٔ سبک شیشه و فولاد جدید، داستان دو دورهٔ تاریخ شهر را هم‌زمان روایت می‌کند.",
            en: "Pairing historic brick with crisp contemporary glass or steel honors heritage without faking history.",
          },
        },
        {
          title: { fa: "طبقهٔ همکف شفاف و پیاده‌مدار بسازید", en: "Activate the ground plane for pedestrians" },
          detail: {
            fa: "دیوارهای کور و پارکینگ در طبقهٔ همکف خیابان را می‌کشند؛ ورودی باز، سایه، نیمکت و دید زنده خیابان را به مکان سوم تبدیل می‌کند.",
            en: "Active storefronts, shaded benches, and porous plazas transform sterile streets into lively urban fabric.",
          },
        },
      ],
      visual: "architectural-section-light",
      vocab: ["Adaptive Reuse", "Third Place", "Urban Fabric"],
    },

    /* ── Senior (5) ── */
    {
      id: "des-arc-11",
      difficulty: "senior",
      tags: ["Kigumi", "Right to Repair", "Circular"],
      question: {
        fa: "چگونه «اتصال چوب بدون میخ ژاپنی» (Kigumi) و «وابی-سابی» الهام‌بخش «طراحی چرخه‌ای» و «حق تعمیرپذیری» مدرن هستند؟",
        en: "How do Japanese Kigumi wood joinery and Wabi-Sabi inspire modern Circular Design and Right to Repair?",
      },
      quickAnswer: {
        fa: "در اتصالات چفت‌وبست کیگومی (بدون چسب شیمیایی و میخ)، هر تیر آسیب‌دیده را می‌توان صد سال بعد به‌راحتی باز کرد، با چوب تازه جایگزین کرد و کل سازه را حتی به مکان دیگری منتقل کرد؛ این دقیقاً همان اصل «طراحی برای جداسازی» (Design for Disassembly) در اقتصاد چرخه‌ای و سخت‌افزارهای تعمیرپذیر امروز است.",
        en: "Because Kigumi timber joints lock purely through geometry—zero glue, zero welds—a single weathered beam can be unfastened and replaced a century later. Modern circular hardware applies that exact Design for Disassembly logic using standard screws and modular parts.",
      },
      steps: [
        {
          title: { fa: "چسب دائمی دشمن شمارهٔ یک تعمیرپذیری است", en: "Permanent adhesive is the #1 enemy of longevity" },
          detail: {
            fa: "جایگزینی چسب و جوش اولتراسونیک با پیچ استاندارد و قفل‌های مکانیکی، عمر محصول را از ۲ سال به ۱۰ سال می‌رساند.",
            en: "Replacing ultrasonic welds and permanent glue with standard screws multiplies hardware lifespan.",
          },
        },
        {
          title: { fa: "زیبایی در تعمیر صادقانه (روح وابی-سابی و کینتسوگی)", en: "Celebrate repairable, age-friendly surfaces" },
          detail: {
            fa: "وقتی مواد صادقانه کهنه شوند و قطعات فرسوده (مثل باتری و پد هدفون) آسان تعویض شوند، کاربر به محصول دلبسته می‌ماند.",
            en: "User-swappable batteries, ear pads, and materials that age with patina turn disposable gadgets into keepers.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["Japanese Wood Joinery (Kigumi)", "Right to Repair", "Wabi-Sabi"],
    },
    {
      id: "des-arc-12",
      difficulty: "senior",
      tags: ["Muqarnas", "Parametric", "Architecture"],
      question: {
        fa: "چه پیوند ریاضی شگفت‌انگیزی بین «مقرنس‌کاری» معماری ایرانی و «معماری پارامتریک» معاصر وجود دارد؟",
        en: "What astonishing mathematical lineage connects traditional Persian Muqarnas vaults to contemporary Parametric Architecture?",
      },
      quickAnswer: {
        fa: "مقرنس‌ها تزئینات تصادفی نیستند؛ استادکاران کهن از یک نقشهٔ الگوریتمی دو‌بعدی به نام «طومار» (از کاشی‌های هندسی دقیق با زوایای محدود) استفاده می‌کردند که طبق قوانین سلسله‌مراتبی در ارتفاع سه‌بعدی بسط می‌یافت تا مربع را به دایرهٔ گنبد برساند—دقیقاً همان منطق قاعده‌مند ابزارهای پارامتریک امروز مثل Grasshopper!",
        en: "Muqarnas vaults weren't freehand sculptures—master builders encoded them in 2D geometric scrolls (tumar) of modular facets projected vertically via strict algorithmic rules to resolve a square bay into a circular dome, anticipating modern Grasshopper parametric logic by centuries.",
      },
      steps: [
        {
          title: { fa: "هندسه هم‌زمان سازه، آکوستیک و شکست نور را حل می‌کند", en: "Geometry unifies structure, acoustics, and light" },
          detail: {
            fa: "سطوح پلکانی مقرنس هم صدا را در ایوان و گنبد پخش می‌کنند و هم نور مستقیم خورشید را به صدها طیف سایه‌روشن نرم می‌شکنند.",
            en: "Stepped muqarnas cells scatter harsh sunlight into glowing gradients while diffusing interior acoustics.",
          },
        },
        {
          title: { fa: "معماری پارامتریک اصیل در خدمت اقلیم و سازه است نه فرم‌گرایی صرف", en: "Ground modern parametric design in performance" },
          detail: {
            fa: "وقتی الگوریتم پارامتریک برای بهینه‌سازی سایه‌اندازی نما، کاهش مصرف فولاد یا آکوستیک به کار رود، تداوم واقعی همان خرد کهن است.",
            en: "When parametric rules optimize solar shading, structural load, or daylight—not arbitrary blobs—they continue that timeless craft.",
          },
        },
      ],
      visual: "architectural-section-light",
      vocab: ["Muqarnas", "Parametric Architecture", "CAD & Parametric Modeling"],
    },
    {
      id: "des-arc-13",
      difficulty: "senior",
      tags: ["Clerestory", "Stack Effect", "Daylighting"],
      question: {
        fa: "چرا یک «پنجرهٔ فوقانی» (Clerestory Window) در بسیاری از فضاهای کاری و موزه‌ها از پنجره‌های بزرگِ کف-تا-سقف بهتر عمل می‌کند؟",
        en: "Why does a high Clerestory Window often outperform giant floor-to-ceiling glass walls in studios and museums?",
      },
      quickAnswer: {
        fa: "کلرستوری نور طبیعی را به سقف می‌تاباند و تا دو برابر عمق بیشتر به مرکز اتاق می‌فرستد (بدون خیرگی روی مانیتور یا آسیب مستقیم آفتاب به آثار)، دیوارهای پایین را برای قفسه و تابلو آزاد می‌گذارد، حریم خصوصی را حفظ می‌کند و در صورت بازشو بودن، هوای گرم جمع‌شده زیر سقف را با اثر دودکشی تخلیه می‌کند!",
        en: "Clerestory windows bounce diffuse sky light across the ceiling deep into the room without screen glare, free lower walls for furniture or art, protect privacy, and—when operable—exhaust rising hot air via stack ventilation.",
      },
      steps: [
        {
          title: { fa: "عمق نفوذ نور حدود ۲ تا ۲.۵ برابر ارتفاع بالای پنجره است", en: "Daylight reaches ~2× the window head height" },
          detail: {
            fa: "هرچه لبهٔ بالایی پنجره به سقف نزدیک‌تر باشد، نور طبیعی بسیار عمیق‌تر به داخل پلان نفوذ می‌کند.",
            en: "Raising the window head closer to the ceiling dramatically extends glare-free daylight penetration.",
          },
        },
        {
          title: { fa: "از شیشه‌کاری افراطی در اقلیم گرم بپرهیزید", en: "Avoid all-glass curtain walls in hot sunny climates" },
          detail: {
            fa: "دیوارهای تمام‌شیشه مثل گلخانه گرما را حبس می‌کنند؛ ترکیب پنجرهٔ دید متعادل + کلرستوری + سایه‌بان، هم زیباتر و هم کم‌مصرف‌تر است.",
            en: "All-glass boxes turn into energy-hungry greenhouses; strategic fenestration with clerestories beats glass overload.",
          },
        },
      ],
      visual: "architectural-section-light",
      vocab: ["Clerestory Window", "Fenestration", "Cross Ventilation"],
    },
    {
      id: "des-arc-14",
      difficulty: "senior",
      tags: ["PBR", "Subsurface Scattering", "3D"],
      question: {
        fa: "در رندر سه‌بعدی محصولات صنعتی (PBR)، نقش «پراکندگی زیرسطحی» (Subsurface Scattering) و «انسداد محیطی» (Ambient Occlusion) در ایجاد واقع‌گرایی چیست؟",
        en: "In PBR 3D product rendering, how do Subsurface Scattering and Ambient Occlusion bridge the uncanny valley?",
      },
      quickAnswer: {
        fa: "در مواد نیمه‌شفاف (سیلیکون بند ساعت، مرمر، موم، پلاستیک مات روشن، پوست) نور تنها از سطح برنمی‌گردد بلکه کمی به داخل نفوذ و پخش می‌شود—Subsurface Scattering این گرمای زنده را می‌سازد؛ و Ambient Occlusion تیرگی طبیعی در درز دکمه‌ها و زیر پایهٔ محصول می‌اندازد تا شیء مثل جسم واقعی روی میز بنشیند نه معلق در فضا.",
        en: "Translucent materials (silicone straps, marble, frost plastics, skin) let light penetrate and glow softly beneath the surface via Subsurface Scattering, while Ambient Occlusion darkens tight button seams and table contacts so products look physically grounded.",
      },
      steps: [
        {
          title: { fa: "هیچ سطح واقعی صددرصد بی‌نقص و صاف نیست", en: "Break perfection with micro-roughness variation" },
          detail: {
            fa: "اضافه کردن نقشهٔ Micro-Roughness ظریف روی فلز و پلاستیک، رندر سه‌بعدی را از ظاهر پلاستیکی CGI به عکس استودیویی واقعی نزدیک می‌کند.",
            en: "Subtle roughness maps and micro-chamfered edges catch realistic studio highlights that sharp CG edges lack.",
          },
        },
        {
          title: { fa: "لبه‌های تیز صفر-درجه در دنیای واقعی وجود ندارند", en: "Always add micro-fillets/chamfers to 3D edges" },
          detail: {
            fa: "حتی تیغه‌ترین لبهٔ آلومینیومی یک فیلت یا پخ ۰.۲ میلی‌متری دارد که خط نور ظریفی (Specular Highlight) روی لبه می‌اندازد.",
            en: "Adding a 0.2mm bevel lets light kiss every silhouette edge—instantly elevating PBR realism.",
          },
        },
      ],
      visual: "color-contrast-wcag",
      vocab: ["3D Rendering & PBR", "Subsurface Scattering", "Ambient Occlusion"],
    },
    {
      id: "des-arc-15",
      difficulty: "senior",
      tags: ["Spatial UI", "XR", "Ergonomics"],
      question: {
        fa: "چرا نمی‌توان یک صفحهٔ وب یا اپلیکیشن تخت را عیناً در «رابط فضایی XR / VisionOS» کپی کرد و سه قانون ارگونومی Spatial UI کدام‌اند؟",
        en: "Why can't you simply drop a flat web app into Spatial UI (XR / VisionOS), and what are three non-negotiable ergonomics rules?",
      },
      quickAnswer: {
        fa: "در فضای سه‌بعدی واقعی کاربر صفحه‌نمایش را در دست ندارد و با چشم و انگشت تعامل می‌کند؛ سه قانون حیاتی: ۱) پنجره‌ها را در فاصلهٔ راحت ۱.۵ تا ۲ متری و زاویهٔ دید افقی طبیعی (نه بالای سر برای جلوگیری از گردن‌درد) قرار دهید، ۲) پنجره را در اتاق ثابت لنگر بزنید نه قفل به حرکت سر (جلوگیری از سرگیجه)، و ۳) متریال شیشه‌ای تطبیق‌پذیر با نور اتاق و اهداف نگاه ۶۰pt با بازخورد مستقیم روی هاور چشم بسازید.",
        en: "In mixed reality users interact via gaze and pinch in real rooms: (1) anchor windows ~1.5–2m away within natural eye-level field of view (avoiding neck strain), (2) lock UI to world space—never head-locked—to prevent motion sickness, and (3) use ambient-lit glass materials with generous gaze targets and instant hover glow.",
      },
      steps: [
        {
          title: { fa: "به «نبرد چشم و دست» و خستگی بازو (Gorilla Arm) توجه کنید", en: "Design for relaxed hands to avoid Gorilla Arm" },
          detail: {
            fa: "نگه داشتن دست در هوا بیش از ۲ دقیقه طاقت‌فرساست؛ تعامل «نگاه چشم + پینچ انگشت روی زانو» ارگونومی Spatial UI را حل کرده است.",
            en: "Mid-air poking exhausts arms quickly—gaze-to-target plus relaxed lap-level pinch preserves comfort.",
          },
        },
        {
          title: { fa: "کنتراست خوانایی را در برابر هر پس‌زمینهٔ اتاق تضمین کنید", en: "Keep text legible against any messy real-world room" },
          detail: {
            fa: "پشت پنجرهٔ شیشه‌ای ممکن است دیوار سفید پرنور یا قفسهٔ شلوغ کتاب باشد؛ تاری پس‌زمینه و روشنایی پویا متن را همیشه خوانا نگه می‌دارد.",
            en: "Adaptive frosted glass and vibrant dynamic ink keep typography crisp whether floating over sunlit windows or dark bookshelves.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Spatial UI (XR / VisionOS)", "Ergonomics (Human Factors)", "Spatial Continuity"],
    },
  ],
};
