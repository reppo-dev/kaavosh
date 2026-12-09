import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Design Glossary Shard 6/6: Industrial, 3D & Materials (18) + Movements, Vernacular & Niche Craft (18) = 36 terms.
 * Consumed by: src/data/design/glossary/index.ts
 */
export const termsIndustrialCraft: GlossaryTerm[] = [
  /* ── Industrial, 3D & Materials (18) ── */
  {
    term: "Industrial Design",
    fa: "طراحی صنعتی",
    category: "industrial-3d-materials",
    definition: {
      fa: "تخصص طراحی اشیاء و محصولات فیزیکی تولیدانبوه (از مسواک و صندلی تا هدفون، خودرو و تجهیزات پزشکی) در نقطهٔ تلاقی ارگونومی، زیبایی‌شناسی، مهندسی مواد و فرآیند ساخت.",
      en: "The discipline of designing mass-produced physical objects—from chairs and headphones to medical devices—balancing ergonomics, aesthetics, materials, and manufacturing.",
    },
    analogy: {
      fa: "همان کاری که طراحی محصول دیجیتال برای صفحه‌نمایش می‌کند، طراحی صنعتی برای دنیایی می‌کند که می‌توانی در دست بگیری.",
      en: "What UX/UI is to screens, industrial design is to every physical object you hold, sit on, or operate.",
    },
    inConversation: {
      fa: "«طراح صنعتی فقط شکل بیرونی را نمی‌کشد؛ نحوهٔ مونتاژ، ضخامت بدنه و حس دکمه زیر انگشت را هم طراحی می‌کند.»",
      en: "“Great industrial design unifies external form, internal assembly, tactile feel, and manufacturability.”",
    },
    related: ["Ergonomics (Human Factors)", "Ten Principles of Good Design", "CMF (Color, Material, Finish)"],
  },
  {
    term: "Ergonomics (Human Factors)",
    fa: "ارگونومی (عوامل انسانی)",
    category: "industrial-3d-materials",
    definition: {
      fa: "علم تطبیق ابزار، صندلی، محیط کار و رابط کاربری با آناتومی، بیومکانیک و محدودیت‌های ادراکی انسان برای به حداکثر رساندن راحتی، ایمنی و کاهش آسیب‌های تکراری.",
      en: "The science of fitting tools, furniture, workspaces, and interfaces to human anatomy, biomechanics, and cognition to maximize comfort and prevent strain.",
    },
    analogy: {
      fa: "کفش را اندازهٔ پای انسان می‌سازند نه اینکه پا را مجبور کنند شکل کفش شود.",
      en: "Fit the tool to the human body, never force the human body to contort around a poorly designed tool.",
    },
    inConversation: {
      fa: "«زاویهٔ ۱۵ درجه‌ای دستهٔ این ابزار بر پایهٔ ارگونومی مچ طراحی شده تا در کار طولانی فشار تاندون ایجاد نکند.»",
      en: "“Angling the handle 15 degrees keeps the wrist neutral—pure ergonomics reducing repetitive strain.”",
    },
    related: ["Anthropometry", "Industrial Design", "Tactile Feedback"],
  },
  {
    term: "Anthropometry",
    fa: "آنتروپومتری (اندازه‌سنجی بدن انسان)",
    category: "industrial-3d-materials",
    definition: {
      fa: "اندازه‌گیری آماری ابعاد و نسبت‌های بدن انسان در جمعیت‌ها (معمولاً طراحی برای بازهٔ صدک ۵ام تا ۹۵ام) برای تعیین دقیق ارتفاع میز، عمق صندلی، عرض درگاه و دسترسی شست روی گوشی.",
      en: "Statistical measurement of human body dimensions (typically designing for the 5th to 95th percentile) guiding desk heights, seating, doorways, and thumb reach.",
    },
    analogy: {
      fa: "مثل جدول سایزبندی علمی بشریت تا صندلی هواپیما یا دستگیرهٔ اتوبوس هم برای فرد کوتاه‌قد و هم بلندقد قابل استفاده باشد.",
      en: "Humanity's statistical sizing chart ensuring doorways fit tall people and controls remain reachable for shorter hands.",
    },
    inConversation: {
      fa: "«در طراحی ارگونومیک، اصل طلایی آنتروپومتری این است: «برای فرد میانگین طراحی نکن»؛ بلکه تنظیم‌پذیری برای صدک ۵ تا ۹۵ بگذار.»",
      en: "“Never design for the mythical ‘average person’—use 5th-to-95th percentile anthropometry and adjustability.”",
    },
    related: ["Ergonomics (Human Factors)", "Scale & Proportion", "Universal Design"],
  },
  {
    term: "Form Follows Function",
    fa: "فرم از عملکرد پیروی می‌کند",
    category: "industrial-3d-materials",
    definition: {
      fa: "اصل مشهور لوئیس سالیوان و مکتب مدرنیسم که می‌گوید شکل یک ساختمان یا محصول باید به‌طور صادقانه از هدف، سازه و کاربرد آن سرچشمه بگیرد نه از تزئینات الحاقی بی‌دلیل.",
      en: "Louis Sullivan's modernist axiom stating that an object's or building's shape should emerge honestly from its intended purpose and structure rather than applied ornament.",
    },
    analogy: {
      fa: "مثل شکل آیرودینامیک بال پرنده یا بدنهٔ قطار سریع‌السیر: زیباست دقیقاً چون برای شکافتن هوا ساخته شده.",
      en: "Like a falcon's wing or a bullet train nose—its beauty comes directly from how cleanly it solves physics.",
    },
    inConversation: {
      fa: "«فرم از عملکرد پیروی می‌کند یعنی اول مسئلهٔ کاربر را حل کن؛ اما به یاد داشته باش که حس خوب و لذت بصری هم بخشی از عملکرد است.»",
      en: "“Form follows function keeps designs honest—while remembering emotional clarity is part of function too.”",
    },
    related: ["Bauhaus", "Ten Principles of Good Design", "Industrial Design"],
  },
  {
    term: "Ten Principles of Good Design",
    fa: "ده اصل طراحی خوب (دیتر رامس)",
    category: "industrial-3d-materials",
    definition: {
      fa: "بیانیهٔ ماندگار دیتر رامس (طراح افسانه‌ای براون و ویتسو): طراحی خوب نوآور، مفید، زیبا، فهم‌پذیر، بی‌مزاحمت، صادق، ماندگار، دقیق تا آخرین جزئیات، دوستدار محیط‌زیست و «تا حد ممکن طراحی کمتر» است.",
      en: "Dieter Rams' timeless manifesto: good design is innovative, useful, aesthetic, understandable, unobtrusive, honest, long-lasting, thorough, environmentally friendly, and 'as little design as possible'.",
    },
    analogy: {
      fa: "مثل قانون اساسی طراحی صنعتی و دیجیتال مدرن؛ از رادیوهای براون دههٔ ۶۰ تا محصولات اپل امروز از آن الهام گرفته‌اند.",
      en: "The unofficial constitution of modern design—from 1960s Braun radios to today's iconic consumer hardware.",
    },
    inConversation: {
      fa: "«اصل دهم دیتر رامس «طراحی کمتر اما بهتر» (Less, but better) بهترین فیلتر برای حذف ویژگی‌های اضافی رابط است.»",
      en: "“Dieter Rams' tenth principle—‘Less, but better’—is still the sharpest test for trimming UI bloat.”",
    },
    related: ["Industrial Design", "Minimalism", "Form Follows Function"],
  },
  {
    term: "CMF (Color, Material, Finish)",
    fa: "رنگ، ماده و پرداخت سطح (CMF)",
    category: "industrial-3d-materials",
    spotlight: "niche",
    definition: {
      fa: "شاخهٔ تخصصی طراحی صنعتی که انتخاب پالت رنگ، جنس ماده (آلومینیوم آنادایز، چوب، پلی‌کربنات بازیافتی) و پرداخت سطح (مات، سندبلاست، براق، بافت‌دار) را برای خلق حس لمسی، دوام و ارزش برند مدیریت می‌کند.",
      en: "A specialized industrial design discipline defining Color, Material (anodized aluminum, linen, recycled resin), and surface Finish (bead-blasted, matte, satin) to shape tactile perception and durability.",
    },
    analogy: {
      fa: "دو هدفون با فرم کاملاً یکسان: یکی با پلاستیک براق ارزان و دیگری با آلومینیوم سندبلاست و چرم مات—این معجزهٔ CMF است.",
      en: "Two identical silhouettes feel night-and-day different in glossy cheap plastic versus bead-blasted aluminum—that's CMF.",
    },
    inConversation: {
      fa: "«تیم CMF بافت میکرو-مات را انتخاب کرد تا اثر انگشت روی بدنه نماند و پس از سه سال استفاده همچنان نو به نظر برسد.»",
      en: "“The CMF team chose micro-textured matte anodizing to resist fingerprints and age gracefully.”",
    },
    related: ["Industrial Design", "Tactile Feedback", "3D Rendering & PBR"],
  },
  {
    term: "Injection Molding",
    fa: "قالب‌گیری تزریقی پلاستیک",
    category: "industrial-3d-materials",
    definition: {
      fa: "رایج‌ترین روش تولید انبوه قطعات پلاستیکی که در آن پلیمر مذاب با فشار بالا به داخل قالب فولادی دقیق تزریق می‌شود؛ هزینهٔ ساخت قالب بالاست اما قیمت هر قطعه در تیراژ بالا بسیار ناچیز می‌شود.",
      en: "The primary mass-manufacturing process injecting molten polymer at high pressure into precision steel molds—high upfront tooling cost, pennies per part at scale.",
    },
    analogy: {
      fa: "مثل قالب شکلات‌سازی صنعتی با دقت میکرونی که هر ۳۰ ثانیه یک قطعهٔ کاملاً یکسان مثل آجر لگو بیرون می‌دهد.",
      en: "Like a micron-accurate waffle iron churning out identical LEGO bricks every few seconds.",
    },
    inConversation: {
      fa: "«ضخامت دیواره در قطعات تزریق پلاستیک باید یکنواخت باشد تا هنگام سرد شدن فرورفتگی (Sink Mark) روی سطح نیفتد.»",
      en: "“Keep wall thickness uniform for injection molding to avoid sink marks and warping as the resin cools.”",
    },
    related: ["Draft Angle", "Tolerances (Manufacturing)", "Industrial Design"],
  },
  {
    term: "Draft Angle",
    fa: "زاویهٔ خروج قالب (Draft Angle)",
    category: "industrial-3d-materials",
    spotlight: "niche",
    definition: {
      fa: "شیب بسیار ظریف (معمولاً ۱ تا ۳ درجه) روی دیواره‌های عمودی قطعات تولیدی در قالب‌گیری تزریقی یا ریخته‌گری تا قطعه بدون گیر کردن و خط‌افتادن به‌راحتی از قالب بیرون بیاید.",
      en: "A subtle 1–3° taper added to vertical walls of molded or cast parts so they eject smoothly from steel tooling without scraping or sticking.",
    },
    analogy: {
      fa: "مثل شیب ملایم دیوارهٔ قالب یخ یا سطل پلاستیکی؛ اگر دقیقاً ۹۰ درجه عمودی بود، یخ هرگز بیرون نمی‌آمد.",
      en: "Like the slight taper on an ice-cube tray—perfectly vertical 90° walls would trap the cube inside.",
    },
    inConversation: {
      fa: "«مدل CAD روی رندر عالی بود اما چون زاویهٔ خروج قالب نداشت، کارخانه برای اصلاح و تولید برش گرداند.»",
      en: "“Always bake 2° draft angles into CAD enclosures early so factory tooling doesn't force an ugly redesign.”",
    },
    related: ["Injection Molding", "CAD & Parametric Modeling", "Tolerances (Manufacturing)"],
  },
  {
    term: "Tactile Feedback",
    fa: "بازخورد لمسی (تکتایل)",
    category: "industrial-3d-materials",
    definition: {
      fa: "حس فیزیکی که محصول در پاسخ به عمل کاربر به انگشتان می‌دهد—مثل کلیک قاطع کلید مکانیکی، چرخش پله‌ای ولوم (Detent) یا لرزش ظریف هپتیک در گوشی—تا کاربر بدون نگاه کردن از انجام کار مطمئن شود.",
      en: "Physical sensation confirming user input—a crisp mechanical click, rotary detent, or subtle haptic tap—enabling eyes-free confidence.",
    },
    analogy: {
      fa: "مثل دکمه‌های چرخان کولر ماشین که بدون برداشتن چشم از جاده با لمس می‌فهمی چند پله چرخاندی.",
      en: "Like physical climate dials in a car—your fingers confirm every step without taking your eyes off the road.",
    },
    inConversation: {
      fa: "«حذف دکمه‌های فیزیکی داشبورد و جایگزینی با صفحه‌لمسی بدون بازخورد لمسی، ایمنی رانندگی را کاهش می‌دهد.»",
      en: "“Replacing tactile knobs with flat touchscreens forces drivers to look away from the road.”",
    },
    related: ["Ergonomics (Human Factors)", "Feedback & System Status", "CMF (Color, Material, Finish)"],
  },
  {
    term: "CAD & Parametric Modeling",
    fa: "طراحی مهندسی به کمک رایانه و مدل‌سازی پارامتریک",
    category: "industrial-3d-materials",
    definition: {
      fa: "ساخت مدل سه‌بعدی دقیق بر پایهٔ قیدها و متغیرهای ریاضی (در ابزارهایی مثل SolidWorks، Rhino/Grasshopper یا Fusion) که تغییر یک پارامتر (مثلاً ضخامت دیواره) کل قطعه را هوشمندانه به‌روز می‌کند.",
      en: "Precision 3D modeling driven by mathematical constraints and variables (SolidWorks, Fusion, Rhino/Grasshopper) so changing one dimension automatically updates the entire assembly.",
    },
    analogy: {
      fa: "مثل فرمول اکسل برای اشکال سه‌بعدی: اگر قطر پیچ را عوض کنی، اندازهٔ سوراخ و مهره خودکار تغییر می‌کند.",
      en: "Like a spreadsheet for 3D geometry—change one screw radius and every mating hole updates automatically.",
    },
    inConversation: {
      fa: "«چون بدنه را با مدل‌سازی پارامتریک ساختیم، تغییر ابعاد باتری فقط پنج دقیقه وقت برد نه طراحی از صفر.»",
      en: "“Because we built the enclosure parametrically, swapping to a thicker battery took five minutes instead of a rebuild.”",
    },
    related: ["Draft Angle", "Chamfer vs Fillet", "Parametric Architecture"],
  },
  {
    term: "3D Rendering & PBR",
    fa: "رندر سه‌بعدی و متریال فیزیکی (PBR)",
    category: "industrial-3d-materials",
    definition: {
      fa: "تولید تصویر واقع‌گرایانه از مدل سه‌بعدی با رندر مبتنی بر فیزیک (Physically Based Rendering) که رفتار واقعی نور را با نقشه‌های زبری (Roughness)، فلزی‌بودن (Metallic) و بافت سطح شبیه‌سازی می‌کند.",
      en: "Generating photorealistic imagery using Physically Based Rendering—simulating real-world light physics via calibrated albedo, roughness, metallic, and normal maps.",
    },
    analogy: {
      fa: "مثل عکاسی استودیویی در یک دنیای مجازی که در آن نور دقیقاً طبق قوانین فیزیک از فلز، شیشه و چرم بازتاب می‌شود.",
      en: "Like a virtual photo studio where light obeys real physics across brushed metal, glass, and matte rubber.",
    },
    inConversation: {
      fa: "«با متریال PBR و نورپردازی HDRI می‌توانیم شش نسخهٔ CMF محصول را قبل از ساخت حتی یک نمونهٔ فیزیکی مقایسه کنیم.»",
      en: "“PBR materials let us evaluate six CMF finishes photorealistically before cutting a single physical prototype.”",
    },
    related: ["CMF (Color, Material, Finish)", "Subsurface Scattering", "Ambient Occlusion"],
  },
  {
    term: "Subsurface Scattering",
    fa: "پراکندگی زیرسطحی نور (SSS)",
    category: "industrial-3d-materials",
    spotlight: "niche",
    definition: {
      fa: "پدیدهٔ نوری در مواد نیمه‌شفاف مثل پوست انسان، موم، مرمر، یشم و سیلیکون که در آن نور به زیر سطح نفوذ می‌کند، در داخل پراکنده می‌شود و با گرمای نرم از نقطهٔ دیگری بیرون می‌آید.",
      en: "An optical effect in translucent materials—skin, wax, marble, silicone, leaves—where light penetrates the surface, scatters internally, and exits with a soft glow.",
    },
    analogy: {
      fa: "مثل گرفتن چراغ‌قوه پشت کف دست در تاریکی که نور سرخ گرمی از میان انگشتان می‌تابد.",
      en: "Like shining a flashlight behind your fingers in the dark and seeing a warm reddish glow through the skin.",
    },
    inConversation: {
      fa: "«بدون فعال کردن Subsurface Scattering در رندر، مجسمهٔ مرمر و بند سیلیکونی ساعت مصنوعی و پلاستیکی به نظر می‌رسند.»",
      en: "“Without subsurface scattering, rendered marble, wax, and human skin look dead and chalky.”",
    },
    related: ["3D Rendering & PBR", "Ambient Occlusion", "CMF (Color, Material, Finish)"],
  },
  {
    term: "Ambient Occlusion",
    fa: "انسداد نور محیطی (AO)",
    category: "industrial-3d-materials",
    definition: {
      fa: "تیرگی ظریف و طبیعی در گوشه‌ها، شکاف‌ها و محل تماس دو سطح جایی که نور محیطی کمتر می‌تواند نفوذ کند؛ در رندر سه‌بعدی و حتی طراحی رابط کاربری به اشیاء وزن و زمین‌گیر بودن می‌دهد.",
      en: "Subtle natural darkening inside creases, corners, and contact points where ambient light is blocked—anchoring objects with believable depth in 3D and UI shadows.",
    },
    analogy: {
      fa: "مثل سایهٔ نرم و تیرهٔ درست زیر محل تماس فنجان با میز، حتی در یک روز ابری بدون آفتاب مستقیم.",
      en: "Like the soft dark crease right where a coffee mug meets the table, even on an overcast day.",
    },
    inConversation: {
      fa: "«ترکیب یک سایهٔ کوچک Ambient Occlusion کنار سایهٔ کلیدی نرم، کارت‌های UI را به‌جای معلق بودن، طبیعی نشان می‌دهد.»",
      en: "“Layering a tight ambient-occlusion contact shadow with a soft key shadow makes elevated cards feel grounded.”",
    },
    related: ["3D Rendering & PBR", "Elevation & Shadow", "Subsurface Scattering"],
  },
  {
    term: "Chamfer vs Fillet",
    fa: "پخ‌زدن (Chamfer) در برابر گردکردن (Fillet)",
    category: "industrial-3d-materials",
    definition: {
      fa: "دو روش پرداخت لبه‌های تیز در طراحی صنعتی و CAD: پخ (Chamfer) یک برش مورب تخت و تیز با بازتاب نور کریستالی است و فیلت (Fillet) یک قوس نرم و گرد که ارگونومی لمس و استحکام تنش را بالا می‌برد.",
      en: "Two ways to finish sharp edges in CAD and industrial design: a chamfer cuts a crisp angled bevel catching bright highlights, while a fillet rounds the edge smoothly for grip and strength.",
    },
    analogy: {
      fa: "پخ مثل تراش الماس روی لبهٔ آلومینیومی گوشی است و فیلت مثل سنگ رودخانه‌ای صیقل‌خورده در کف دست.",
      en: "A chamfer is a crisp diamond-cut glint; a fillet is a pebble smoothed gently to fit your palm.",
    },
    inConversation: {
      fa: "«در نقاط تحمل فشار داخل قطعه همیشه از Fillet استفاده کن چون گوشهٔ تیز نقطهٔ شروع ترک است.»",
      en: "“Use internal fillets at structural joints to disperse mechanical stress, and subtle exterior chamfers to catch light.”",
    },
    related: ["CAD & Parametric Modeling", "Nested Border Radius", "Industrial Design"],
  },
  {
    term: "Tolerances (Manufacturing)",
    fa: "تلرانس ساخت (رواداری ابعادی)",
    category: "industrial-3d-materials",
    definition: {
      fa: "بازهٔ مجاز انحراف ابعادی در تولید واقعی (مثلاً ±۰.۱ میلی‌متر)؛ چون هیچ ماشینی اندازهٔ دقیق مطلق نمی‌سازد، طراحی تلرانس درست تعیین می‌کند که دو قطعه محکم چفت شوند یا لق بزنند.",
      en: "The permissible dimensional variation (±0.1mm) in real manufacturing; smart tolerance stack-up ensures mating parts snap cleanly without jamming or rattling.",
    },
    analogy: {
      fa: "مثل کلید و قفل یا درِ جعبهٔ گوشی که باید نه آن‌قدر سفت باشد که باز نشود و نه آن‌قدر شل که بیفتد.",
      en: "Like a smartphone box lid that slides open with satisfying velvet resistance—zero wobble, zero jam.",
    },
    inConversation: {
      fa: "«سخت‌تر گرفتن بی‌دلیل تلرانس از ±۰.۱ به ±۰.۰۱ میلی‌متر می‌تواند هزینهٔ تولید را پنج برابر کند.»",
      en: "“Over-specifying tight tolerances where they aren't needed can quintuple machining costs overnight.”",
    },
    related: ["Injection Molding", "Draft Angle", "CAD & Parametric Modeling"],
  },
  {
    term: "Modular Design",
    fa: "طراحی ماژولار (پیمانه‌ای)",
    category: "industrial-3d-materials",
    definition: {
      fa: "تقسیم یک محصول، ساختمان یا سیستم نرم‌افزاری به واحدهای استاندارد و مستقل با رابط اتصال مشخص تا بتوان قطعات را به‌سادگی ترکیب، ارتقا یا تعویض کرد.",
      en: "Breaking a product, building, or system into standardized interchangeable modules with clean interfaces for easy customization, upgrades, and repair.",
    },
    analogy: {
      fa: "مثل آجرهای لگو یا لپ‌تاپ Framework که با یک پیچ‌گوشتی می‌توانی پورت یا باتری را در یک دقیقه عوض کنی.",
      en: "Like LEGO bricks or a Framework laptop—swap a single worn module instead of trashing the entire device.",
    },
    inConversation: {
      fa: "«طراحی ماژولار در مبلمان اداری اجازه می‌دهد با رشد تیم، میزها بدون خرید مجدد بازچینش شوند.»",
      en: "“Modular design lets a system scale and repair piece by piece instead of forcing full replacement.”",
    },
    related: ["Right to Repair", "Circular Design", "Design System"],
  },
  {
    term: "Right to Repair",
    fa: "حق تعمیرپذیری در طراحی",
    category: "industrial-3d-materials",
    definition: {
      fa: "رویکرد و جنبش طراحی که محصولات را با پیچ‌های استاندارد به جای چسب دائمی، باتری قابل تعویض، دفترچهٔ راهنمای تعمیر و قطعات یدکی در دسترس می‌سازد تا عمر کالا افزایش یابد.",
      en: "Designing hardware for longevity using standard fasteners instead of permanent glue, replaceable batteries, accessible schematics, and available spare parts.",
    },
    analogy: {
      fa: "مثل کتی که دکمه‌اش با نخ دوخته شده و قابل دوخت دوباره است، نه جلیقه‌ای که با افتادن یک دکمه دور انداخته شود.",
      en: "Like sewing buttons so they can be replaced instead of welding a coat shut so one snag ruins it.",
    },
    inConversation: {
      fa: "«جایگزینی چسب زیر باتری با دو زبانهٔ کشیدنی و پیچ استاندارد، امتیاز تعمیرپذیری محصول را از ۳ به ۹ رساند.»",
      en: "“Swapping glued batteries for pull-tabs and standard screws jumped our repairability score from 3 to 9.”",
    },
    related: ["Circular Design", "Modular Design", "Ten Principles of Good Design"],
  },
  {
    term: "Circular Design",
    fa: "طراحی چرخه‌ای (اقتصاد دایره‌ای)",
    category: "industrial-3d-materials",
    definition: {
      fa: "طراحی محصولات و بسته‌بندی‌ها برای پایان عمر پیش از ساخت: حذف ضایعات، استفاده از مواد تک‌جنس قابل بازیافت (Mono-material)، امکان بازسازی (Refurbish) و بازگشت ایمن مواد به چرخهٔ تولید یا طبیعت.",
      en: "Designing out waste from day one by prioritizing durability, mono-materials, easy disassembly, refurbishment, and closed-loop recycling instead of linear ‘take-make-waste’.",
    },
    analogy: {
      fa: "مثل چرخهٔ جنگل که در آن هیچ چیز «زباله» نیست و برگ افتاده غذای درخت بعدی می‌شود.",
      en: "Like a forest ecosystem where waste doesn't exist—every spent component becomes feedstock for the next cycle.",
    },
    inConversation: {
      fa: "«وقتی بطری و درپوش هر دو از یک نوع پلیمر تک‌جنس ساخته شوند، طراحی چرخه‌ای بازیافت واقعی را ممکن می‌کند.»",
      en: "“Designing a mono-material package lets the entire unit recycle cleanly without complex separation.”",
    },
    related: ["Right to Repair", "Adaptive Reuse", "Modular Design"],
  },

  /* ── Movements, Vernacular & Niche Craft (18) ── */
  {
    term: "Bauhaus",
    fa: "مکتب باهاوس",
    category: "movements-niche-craft",
    definition: {
      fa: "مدرسهٔ انقلابی هنر، معماری و طراحی در آلمان (۱۹۱۹–۱۹۳۳، بنیان‌گذار والتر گروپیوس) که پیوند هنر، صنعت و کارکرد را پایه گذاشت و پایه‌گذار اشکال هندسی ساده، تایپوگرافی مدرن و طراحی صنعتی شد.",
      en: "The revolutionary German design school (1919–1933) uniting fine art, craft, and industrial production—pioneering geometric clarity, functional furniture, and modern typography.",
    },
    analogy: {
      fa: "مادربزرگ طراحی مدرن: از صندلی‌های لوله‌استیل تا رابط‌های مینیمال گوشی امروز، رد پای باهاوس دیده می‌شود.",
      en: "The grandparent of modern design—its DNA lives in tubular steel chairs, sans-serif type, and clean UI grids.",
    },
    inConversation: {
      fa: "«آموزش پایهٔ باهاوس (Vorkurs) هنرجویان را وادار می‌کرد قبل از سبک‌پردازی، ذات ماده، رنگ و فرم را تجربه کنند.»",
      en: "“The Bauhaus foundation course stripped away ornament to teach color, material honesty, and geometric structure.”",
    },
    related: ["Form Follows Function", "Swiss Style (International Typographic)", "Minimalism"],
  },
  {
    term: "Swiss Style (International Typographic)",
    fa: "سبک سوئیسی (سبک بین‌المللی تایپوگرافی)",
    category: "movements-niche-craft",
    definition: {
      fa: "جنبش گرافیک دههٔ ۱۹۵۰ سوئیس (یوزف مولر-بروکمان، آرمین هافمن) بر پایهٔ شبکه‌های ریاضی دقیق، چیدمان نامتقارن، فضای خالی سخاوتمندانه، عکاسی مستند و فونت‌های سنس‌سریف مثل Helvetica و Univers.",
      en: "1950s Swiss graphic movement championing strict mathematical grids, asymmetrical balance, objective photography, generous whitespace, and crisp sans-serifs like Helvetica and Univers.",
    },
    analogy: {
      fa: "مثل ساعت سوئیسی در گرافیک: هیچ عنصر بی‌دلیلی وجود ندارد و نظم ریاضی جایگزین شلوغی می‌شود.",
      en: "Like Swiss watchmaking applied to page layout—objective clarity governed by an invisible mathematical grid.",
    },
    inConversation: {
      fa: "«طراحی وب مدرن و سیستم‌های دیزاین امروز تقریباً به‌طور مستقیم فرزندان سبک سوئیسی و شبکه‌های مولر-بروکمان هستند.»",
      en: "“Modern web grids and clean SaaS dashboards are direct descendants of 1950s Swiss International Style.”",
    },
    related: ["Grid System", "Grid-Based Editorial Design", "Serif vs Sans-Serif"],
  },
  {
    term: "Brutalism (Architecture & Web)",
    fa: "بروتالیسم (معماری و وب)",
    category: "movements-niche-craft",
    definition: {
      fa: "از واژهٔ فرانسوی Béton Brut (بتن خام): در معماری به معنای نمایش عریان و صادقانهٔ سازه و بتن بدون روکش؛ و در طراحی وب به معنای چیدمان خام، کادرهای پرکنتراست و شکستن عمدی صیقل‌های کلیشه‌ای.",
      en: "From French béton brut (raw concrete): in architecture, monumental honesty of exposed structure; on the web, raw high-contrast grids rejecting overly polished templates.",
    },
    analogy: {
      fa: "مثل پخش صدای گیتار زنده بدون فیلتر و افکت؛ صریح، پرانرژی و بی‌تعارف.",
      en: "Like an unpolished live punk recording—honest, structural, unapologetically raw.",
    },
    inConversation: {
      fa: "«در نئوبروتالیسم وب باید مراقب بود خطوط ضخیم و رنگ‌های تند به خوانایی و دسترس‌پذیری کاربر لطمه نزند.»",
      en: "“Neo-brutalist web design brings bold character, provided stark borders never undermine readability or WCAG contrast.”",
    },
    related: ["Minimalism", "Cantilever", "Visual Language"],
  },
  {
    term: "Minimalism",
    fa: "مینیمالیسم (کمینه‌گرایی)",
    category: "movements-niche-craft",
    definition: {
      fa: "حذف هر عنصر زائد تا تنها ضروری‌ترین و پرمعناترین اجزا باقی بمانند؛ مینیمالیسم واقعی «خالی و بی‌اطلاعات کردن» صفحه نیست بلکه اوج وضوح، تناسبات و کیفیت جزئیات باقی‌مانده است.",
      en: "Stripping away non-essential noise so every remaining element works harder—true minimalism isn't barren emptiness, it's elevated clarity and proportion.",
    },
    analogy: {
      fa: "مثل هایکوی ژاپنی: با هفده هجا تصویری می‌سازد که یک رمان پانصدصفحه‌ای نمی‌سازد.",
      en: "Like a haiku—carrying maximum emotional weight with zero wasted syllables.",
    },
    inConversation: {
      fa: "«وقتی برچسب‌های حیاتی را حذف می‌کنی تا صفحه شیک شود، این مینیمالیسم نیست؛ پنهان‌کاری و آسیب به UX است.»",
      en: "“Deleting helpful labels just to look sparse isn't minimalism—real minimalism removes noise, never meaning.”",
    },
    related: ["Whitespace (Negative Space)", "Ten Principles of Good Design", "Wabi-Sabi"],
  },
  {
    term: "Wabi-Sabi",
    fa: "وابی-سابی (زیبایی در نقص و گذر زمان)",
    category: "movements-niche-craft",
    spotlight: "niche",
    definition: {
      fa: "زیبایی‌شناسی ژاپنی که زیبایی را در سادگی، ناپایداری، عدم تقارن طبیعی، بافت‌های اصیل و اثر گذر زمان (پتینهٔ چوب، سرامیک دست‌ساز، بندکشی طلایی کینتسوگی) می‌یابد، نه در بی‌نقصی ماشینی و براق.",
      en: "A Japanese aesthetic finding deep beauty in imperfection, impermanence, organic asymmetry, honest natural textures, and the patina of time.",
    },
    analogy: {
      fa: "مثل کاسهٔ سفالی دست‌ساز یا میز چوبی قدیمی که هر خط و رگهٔ آن داستانی واقعی دارد، برخلاف پلاستیک بی‌روح کارخانه‌ای.",
      en: "Like a hand-thrown stoneware mug or aged leather journal—warmed by authentic texture rather than sterile perfection.",
    },
    inConversation: {
      fa: "«برای کافهٔ تخصصی، به‌جای سنگ براق مصنوعی، از گچ دست‌مال و چوب طبیعی با روح وابی-سابی استفاده کردیم.»",
      en: "“Raw lime plaster and unvarnished cedar give the café a calm wabi-sabi warmth that ages gracefully.”",
    },
    related: ["Minimalism", "Engawa", "Japanese Wood Joinery (Kigumi)"],
  },
  {
    term: "Skeuomorphism vs Flat Design",
    fa: "اسکیومورفیسم در برابر طراحی تخت",
    category: "movements-niche-craft",
    definition: {
      fa: "اسکیومورفیسم بافت‌ها و اشیاء دنیای فیزیکی (چرم، کاغذ، دکمهٔ برجسته) را در UI شبیه‌سازی می‌کند تا یادگیری اولیه آسان شود؛ طراحی تخت (Flat) تزئینات سه‌بعدی را حذف کرد و امروز طراحی مدرن (Flat 2.0) از سایه‌ها و عمق ظریف برای حفظ نشانگر کلیک استفاده می‌کند.",
      en: "Skeuomorphism mimics real-world textures (leather, stitched paper, beveled switches) for instant familiarity; flat design stripped ornament; modern UI balances clarity with subtle depth.",
    },
    analogy: {
      fa: "مثل آیکون دفترچه یادداشت چرمی در گوشی‌های اولیه در برابر رابط تمیز امروزی که تنها با سایه و کنتراست نشان می‌دهد چه چیزی قابل کلیک است.",
      en: "From stitched-leather notepad apps to crisp cards with subtle shadows that preserve clickable signifiers.",
    },
    inConversation: {
      fa: "«طراحی کاملاً تخت افراطی نشانگر دکمه‌ها را از بین برد؛ امروز عمق ملایم و کنتراست واضح بهترین تعادل را می‌سازد.»",
      en: "“Ultra-flat design hurt button signifiers—modern interfaces bring back subtle elevation and tactile states.”",
    },
    related: ["Signifier", "Elevation & Shadow", "Spatial UI (XR / VisionOS)"],
  },
  {
    term: "Biophilic Design",
    fa: "طراحی بایوفیلیک (طبیعت‌پیوند)",
    category: "movements-niche-craft",
    spotlight: "niche",
    definition: {
      fa: "ادغام آگاهانهٔ طبیعت در فضاهای معماری و محیط کار—نور طبیعی پویا، گیاهان زنده، جریان آب، مصالح ارگانیک و چشم‌انداز سبز—که طبق پژوهش‌ها استرس را کاهش و تمرکز و بهبود بیماران را تسریع می‌کند.",
      en: "Integrating living nature—daylight rhythms, indoor plants, water, organic materials, and natural views—into architecture to measurably reduce stress and boost wellbeing.",
    },
    analogy: {
      fa: "انسان صدها هزار سال در طبیعت زیسته نه در جعبهٔ بدون پنجرهٔ فلورسنت؛ طراحی بایوفیلیک آن پیوند گمشده را برمی‌گرداند.",
      en: "Bringing the calming rhythms of daylight, wood, and living greenery back into the rooms where we spend 90% of our lives.",
    },
    inConversation: {
      fa: "«در طراحی بیمارستان، اتاق‌هایی با دید درختان و نور بایوفیلیک دورهٔ نقاهت بیماران را به‌طور محسوسی کوتاه‌تر کرده‌اند.»",
      en: "“Hospital rooms with biophilic daylight and garden views consistently show faster patient recovery.”",
    },
    related: ["Daylighting", "Courtyard Architecture", "Engawa"],
  },
  {
    term: "Parametric Architecture",
    fa: "معماری پارامتریک",
    category: "movements-niche-craft",
    spotlight: "niche",
    definition: {
      fa: "روش طراحی معماری الگوریتمی (مشهور با آثار زاها حدید و ابزار Grasshopper) که در آن هندسهٔ پوسته، سایه‌بان یا سازه نه با دستِ صرف، بلکه با روابط ریاضی پاسخ‌گو به زاویهٔ آفتاب، باد و بار سازه‌ای شکل می‌گیرد.",
      en: "Algorithmic architecture where surfaces, shading louvers, and structures are generated from mathematical rules responding to sun angles, wind, and structural loads.",
    },
    analogy: {
      fa: "مثل رشد صدف یا لانهٔ زنبور در طبیعت که بر پایهٔ قوانین هندسی و بهینه‌سازی انرژی شکل می‌گیرد.",
      en: "Like seashells or bone structures growing from mathematical optimization rather than arbitrary hand curves.",
    },
    inConversation: {
      fa: "«پوستهٔ پارامتریک این برج زاویهٔ هر پنل آفتاب‌شکن را بر اساس تابش واقعی خورشید در همان نقطه محاسبه می‌کند.»",
      en: "“Our parametric facade tunes every louver angle individually to match solar incidence across the tower.”",
    },
    related: ["CAD & Parametric Modeling", "Facade", "Passive Solar Design"],
  },
  {
    term: "Vernacular Architecture",
    fa: "معماری بومی (اقلیمی)",
    category: "movements-niche-craft",
    spotlight: "niche",
    definition: {
      fa: "ساخت‌وساز سنتی و تجربی هر سرزمین با مصالح در دسترس محلی و خرد نسل‌ها برای سازگاری بی‌نقص با اقلیم و فرهنگ؛ از خانه‌های خشتی یزد و بام‌های شیب‌دار گیلان تا ایگلو و خانه‌های چوبی ژاپن.",
      en: "Place-rooted architecture evolved over generations using local materials and deep climate wisdom—from Yazd adobe courtyard homes to timber houses in northern Iran and Japan.",
    },
    analogy: {
      fa: "هزار سال آزمون و خطای رایگانِ طبیعت؛ معماری‌ای که بدون برق و کولر، کویر را قابل زیست می‌کرد.",
      en: "Centuries of field-tested climate engineering built from earth, stone, and timber before air conditioning existed.",
    },
    inConversation: {
      fa: "«پیش از طراحی ساختمان سبز جدید، مطالعهٔ معماری بومی منطقه ارزشمندترین درس‌های اقلیمی را به ما می‌دهد.»",
      en: "“Modern sustainable architects constantly mine vernacular architecture for zero-energy cooling and daylighting lessons.”",
    },
    related: ["Badgir (Windcatcher)", "Courtyard Architecture", "Thermal Mass"],
  },
  {
    term: "Badgir (Windcatcher)",
    fa: "بادگیر (معماری اقلیمی ایرانی)",
    category: "movements-niche-craft",
    spotlight: "niche",
    definition: {
      fa: "برج خنک‌کنندهٔ بدون برق در معماری ایرانی (یزد، کرمان، خلیج فارس) که نسیم خنک ارتفاع بالا را شکار کرده، به درون خانه و اغلب روی حوض آب زیرزمین هدایت می‌کند و هوای گرم را از جبههٔ مکش بیرون می‌راند.",
      en: "An ingenious zero-energy Persian architectural tower (Yazd, Kerman, Persian Gulf) that catches cooler upper breezes, channels them indoors—often over subterranean water—and vents hot air.",
    },
    analogy: {
      fa: "یک سیستم تهویهٔ مطبوع طبیعی و بی‌صدا که صدها سال پیش از اختراع برق، دمای زیرزمین را در چلهٔ تابستان خنک نگه می‌داشت.",
      en: "A silent, zero-electricity air conditioner perfected centuries before the electric grid.",
    },
    inConversation: {
      fa: "«بادگیرهای یزد ترکیبی هوشمندانه از فشار باد و اثر دودکشی (Stack Effect) هستند که هنوز الهام‌بخش برج‌های سبز مدرن‌اند.»",
      en: "“Yazd's windcatchers combine wind pressure and stack effect, directly inspiring today's passive-cooled eco-towers.”",
    },
    related: ["Vernacular Architecture", "Cross Ventilation", "Courtyard Architecture"],
  },
  {
    term: "Muqarnas",
    fa: "مقرنس‌کاری",
    category: "movements-niche-craft",
    spotlight: "niche",
    definition: {
      fa: "سازهٔ هندسی سه‌بعدی پلکانی و لانه‌زنبوری در معماری ایرانی-اسلامی که گذار سازه‌ای و بصری از پایهٔ مربع اتاق به دایرهٔ گنبد یا تاق ایوان را با شکست نور خیره‌کننده و هندسهٔ دقیق حل می‌کند.",
      en: "A geometric honeycomb vaulting system in Persian-Islamic architecture that resolves the transition from a square bay to a circular dome while sculpting mesmerizing cascades of light and shadow.",
    },
    analogy: {
      fa: "مثل الگوریتم پارامتریک قرن دهم میلادی از گچ و کاشی که نور را به صدها زاویهٔ زنده می‌شکند.",
      en: "Centuries-old algorithmic geometry turning structural transitions into glowing crystalline cascades of light.",
    },
    inConversation: {
      fa: "«مقرنس فقط تزئین نیست؛ یک نقشهٔ هندسی دو‌بعدی (طومار) دارد که به‌صورت سه‌بعدی در ارتفاع بسط می‌یابد.»",
      en: "“Far from mere ornament, muqarnas grows from precise 2D geometric scrolls (tumar) projected into 3D vaults.”",
    },
    related: ["Parametric Architecture", "Vernacular Architecture", "Scale & Proportion"],
  },
  {
    term: "Engawa",
    fa: "انگاوا (ایوان میانی ژاپنی)",
    category: "movements-niche-craft",
    spotlight: "niche",
    definition: {
      fa: "راهرو و ایوان چوبی نیمه‌باز در حاشیهٔ خانهٔ سنتی ژاپنی میان فضای درونی و باغ؛ فضای برزخی انعطاف‌پذیری که مثل ایوان ایرانی، مرز خشک درون و بیرون را نرم می‌کند و سایه، تهویه و گفت‌وگوی همسایگی می‌سازد.",
      en: "A sheltered wooden veranda skirting traditional Japanese homes between interior rooms and garden—a soft threshold space offering shade, breeze, and neighborly pause.",
    },
    analogy: {
      fa: "مثل ایوان خانه‌های سنتی ایران: نه کاملاً داخل اتاق است و نه کاملاً در حیاط؛ جایی برای چای خوردن و تماشای باران.",
      en: "Neither fully indoors nor outdoors—a peaceful threshold for tea, rain watching, and welcoming neighbors.",
    },
    inConversation: {
      fa: "«فضاهای میانی مثل انگاوا یا ایوان، انتقال نوری چشم از آفتاب تند بیرون به فضای آرام داخل را بسیار دلپذیر می‌کنند.»",
      en: "“Threshold spaces like the engawa soften both sunlight glare and the social transition from street to home.”",
    },
    related: ["Biophilic Design", "Wabi-Sabi", "Courtyard Architecture"],
  },
  {
    term: "Japanese Wood Joinery (Kigumi)",
    fa: "اتصال چوب ژاپنی بدون میخ (کیگومی)",
    category: "movements-niche-craft",
    spotlight: "niche",
    definition: {
      fa: "هنر و مهندسی کهن درودگری ژاپنی (هم‌خانواده با گره‌چینی و چفت‌وبست سنتی ایرانی) که قطعات چوب را با زبانه و فاق‌های هندسی دقیق بدون حتی یک میخ یا پیچ، قفل و مقاوم در برابر زلزله می‌کند.",
      en: "Centuries-old Japanese woodworking craft interlocking timber beams via precision geometric mortise-and-tenon joints without a single nail or screw, delivering seismic resilience and easy disassembly.",
    },
    analogy: {
      fa: "مثل پازل سه‌بعدی مهندسی که زیر بار سنگین‌تر، حتی محکم‌تر در هم قفل می‌شود و صد سال بعد هم قابل بازکردن و تعمیر است.",
      en: "Like a structural 3D puzzle that locks tighter under load and can be disassembled cleanly a century later.",
    },
    inConversation: {
      fa: "«اتصالات کیگومی الهام‌بخش طراحی چرخه‌ای امروزند چون بدون چسب و میخ می‌توان سازه را باز و دوباره استفاده کرد.»",
      en: "“Kigumi joinery inspires circular timber architecture today because entire structures can be unbolted and reused.”",
    },
    related: ["Wabi-Sabi", "Circular Design", "Modular Design"],
  },
  {
    term: "Wayfinding & Signage",
    fa: "راهیابی و تابلوهای هدایت فضا (Wayfinding)",
    category: "movements-niche-craft",
    spotlight: "niche",
    definition: {
      fa: "طراحی سیستماتیک علائم، پیکتوگرام‌ها، تایپوگرافی، کدگذاری رنگی و نشانه‌های معماری در فرودگاه‌ها، متروها، بیمارستان‌ها و موزه‌ها تا افراد در محیط‌های پیچیده بدون اضطراب مسیر خود را پیدا کنند.",
      en: "Environmental graphic systems—signage, pictograms, color zones, and architectural cues—helping people navigate airports, subways, hospitals, and campuses effortlessly.",
    },
    analogy: {
      fa: "مثل نقشهٔ UX در دنیای واقعی: اگر مسافر فرودگاه مجبور شود از سه نفر بپرسد گیت کجاست، طراحی راهیابی شکست خورده است.",
      en: "UX design for physical space—when wayfinding works in an airport, you reach your gate without ever breaking stride.",
    },
    inConversation: {
      fa: "«سیستم راهیابی متروی نیویورک (ماسیمو وینلی) و فرودگاه اسخیپول آمستردام کلاسیک‌ترین مراجع Wayfinding در جهان هستند.»",
      en: "“Schiphol Airport's crisp yellow-and-black wayfinding lets stressed travelers spot gates from 50 meters away.”",
    },
    related: ["Information Architecture (IA)", "Circulation (Architecture)", "Universal Design"],
  },
  {
    term: "Speculative Design",
    fa: "طراحی گمانه‌پردازانه (آینده‌نگر)",
    category: "movements-niche-craft",
    spotlight: "niche",
    definition: {
      fa: "شاخه‌ای از طراحی انتقادی که به‌جای فروش محصول فوری، سناریوها و اشیاء ملموس از آینده‌های ممکن (اقلیمی، زیستی، هوش مصنوعی) می‌سازد تا جامعه را به پرسشگری و گفت‌وگوی اخلاقی وادار کند.",
      en: "A critical design practice creating tangible artifacts from plausible futures to provoke ethical debate and challenge assumptions rather than solve immediate commercial briefs.",
    },
    analogy: {
      fa: "مثل داستان علمی‌تخیلی در قالب یک شیء واقعی در گالری: به جای پاسخ سریع، پرسش «آیا واقعاً چنین آینده‌ای می‌خواهیم؟» را می‌پرسد.",
      en: "Like physical sci-fi prototyping—asking ‘should we build this future?’ before the market blindly ships it.",
    },
    inConversation: {
      fa: "«پروژهٔ طراحی گمانه‌پردازانهٔ استودیو دربارهٔ بسته‌بندی آب در سال ۲۰۵۰، سیاست‌گذاران را به بحث جدی واداشت.»",
      en: "“Our speculative design exhibit staged everyday objects from 2050 to spark policy discussions on climate adaptation.”",
    },
    related: ["Circular Design", "Design Critique", "Visual Language"],
  },
  {
    term: "Data Visualization Grammar",
    fa: "گرامر مصورسازی داده",
    category: "movements-niche-craft",
    definition: {
      fa: "قواعد انتخاب دقیق نمودار و کدگذاری بصری (موقعیت، طول، رنگ، مساحت) برای انتقال صادقانهٔ داده بدون تحریف مقیاس، شلوغی اضافه (Chartjunk) و بار شناختی.",
      en: "The discipline of mapping data to accurate visual channels (position, length, hue, area) for honest comprehension without distorted axes or decorative chartjunk.",
    },
    analogy: {
      fa: "چشم انسان مقایسهٔ طول دو میله را ۱۰ برابر دقیق‌تر از مقایسهٔ مساحت دو دایره یا زاویهٔ نمودار دایره‌ای انجام می‌دهد.",
      en: "Human eyes compare bar lengths far more accurately than pie angles—choosing the right chart is half the insight.",
    },
    inConversation: {
      fa: "«بریدن محور Y از صفر در نمودار میله‌ای، یک تغییر ۳ درصدی را سه برابر بزرگ‌تر و گمراه‌کننده نشان می‌دهد.»",
      en: "“Truncating a bar chart's Y-axis exaggerates a 3% shift into a visual cliff—always ground bars at zero.”",
    },
    related: ["Visual Hierarchy", "Color Blindness (CVD)", "Tabular Numerals"],
  },
  {
    term: "Spatial UI (XR / VisionOS)",
    fa: "رابط کاربری فضایی (واقعیت ترکیبی و XR)",
    category: "movements-niche-craft",
    spotlight: "niche",
    definition: {
      fa: "طراحی رابط‌های شناور در فضای سه‌بعدی واقعی (AR/VR/MR) با تکیه بر نگاه چشم (Eye Tracking)، اشارهٔ دست، متریال شیشه‌ای سازگار با نور اتاق، عمق راحت برای چشم و احترام به میدان دید طبیعی انسان.",
      en: "Designing interfaces suspended in real 3D environments (AR/VR/MR) using gaze-and-pinch input, ambient-lit glass materials, ergonomic viewing distance, and comfortable field-of-view arcs.",
    },
    analogy: {
      fa: "تلاقی طراحی UI و معماری داخلی: پنجره‌ها دیگر درون قاب مستطیلی گوشی نیستند و در اتاق واقعی کنار مبل و نور خورشید زندگی می‌کنند.",
      en: "Where UI design meets interior architecture—windows float respectfully inside your real room rather than inside a flat bezel.",
    },
    inConversation: {
      fa: "«در Spatial UI، چسباندن منو به حرکت سر باعث خستگی و سرگیجه می‌شود؛ پنجره‌ها باید در فضای اتاق لنگر بیفتند.»",
      en: "“In spatial UI, anchor windows in world space at comfortable arm-to-two-meter depth rather than locking them to head motion.”",
    },
    related: ["Ergonomics (Human Factors)", "Spatial Continuity", "Skeuomorphism vs Flat Design"],
  },
  {
    term: "Design Critique",
    fa: "نقد ساختاریافتهٔ طراحی (Design Critique)",
    category: "movements-niche-craft",
    definition: {
      fa: "جلسهٔ همکارانه و حرفه‌ای برای بررسی یک طرح بر پایهٔ اهداف کاربر و اصول طراحی (نه سلیقهٔ شخصی «خوشم آمد/نیامد») با پرسش‌های دقیق دربارهٔ مسئله، محدودیت‌ها و پیامد تصمیم‌ها.",
      en: "A structured collaborative review evaluating design work against user goals and principles—never personal taste—focusing on problem framing, trade-offs, and clarity.",
    },
    analogy: {
      fa: "مثل اتاق تمرین معماران یا نویسندگان: اثر را نقد می‌کنند تا قوی‌تر شود، نه شخص طراح را.",
      en: "Critique the work against the brief, never the designer—turning ‘I don't like blue’ into ‘does this hierarchy serve the user?’",
    },
    inConversation: {
      fa: "«در شروع نقد طراحی همیشه بگو در چه مرحله‌ای هستی و دقیقاً دربارهٔ چه بخشی (مثلاً جریان نه رنگ) بازخورد می‌خواهی.»",
      en: "“Start every design critique by stating the user goal, fidelity stage, and the exact feedback you need.”",
    },
    related: ["Heuristic Evaluation", "Wireframe (Lo-Fi vs Hi-Fi)", "Moodboard"],
  },
];
