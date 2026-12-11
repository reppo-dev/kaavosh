import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Engineering Glossary Batch 4/6: CAD Modeling, Tolerances, GD&T & Manufacturing (36 terms).
 * Consumed by: src/data/engineering/glossary/index.ts
 */
export const engineeringTermsCadManufacturing: GlossaryTerm[] = [
  {
    term: "CAD (Computer-Aided Design)",
    fa: "طراحی به کمک کامپیوتر (CAD)",
    category: "cad-tolerances",
    definition: {
      fa: "نرم‌افزارهای مدل‌سازی دقیق سه‌بعدی قطعات و مونتاژها (مثل SolidWorks، Fusion 360، Onshape و FreeCAD) برای طراحی، تحلیل و ارسال به خط ساخت.",
      en: "3D solid-modeling software (SolidWorks, Fusion, Onshape, FreeCAD) used to design, assemble, analyze, and output parts for manufacturing.",
    },
    related: ["Parametric Modeling", "Assembly & Mates", "STEP vs STL File"],
  },
  {
    term: "Parametric Modeling",
    fa: "مدل‌سازی پارامتریک",
    category: "cad-tolerances",
    definition: {
      fa: "روش طراحی مبتنی بر تاریخچه و متغیرها (مثلاً wall = 2mm) که با تغییر یک عدد، تمام سوراخ‌ها، شیارها و قطعات وابسته به‌طور خودکار بازسازی می‌شوند.",
      en: "History- and dimension-driven CAD where editing a single variable automatically updates every dependent feature across the part.",
    },
    related: ["CAD (Computer-Aided Design)", "Assembly & Mates", "Wall Thickness"],
  },
  {
    term: "Assembly & Mates",
    fa: "مونتاژ و قیدهای حرکتی (Mates)",
    category: "cad-tolerances",
    definition: {
      fa: "چیدن قطعات مستقل در محیط CAD و تعریف قیدهای تماس، هم‌محوری و لولا برای تست برخورد (Interference Check) و شبیه‌سازی حرکت پیش از ساخت.",
      en: "Combining individual CAD parts with geometric constraints (concentric, coincident, revolute) to verify motion and catch collisions before machining.",
    },
    related: ["CAD (Computer-Aided Design)", "Clearance Fit", "Degrees of Freedom (DOF)"],
  },
  {
    term: "Engineering Drawing",
    fa: "نقشهٔ فنی دوبعدی",
    category: "cad-tolerances",
    definition: {
      fa: "سند قراردادیِ سه‌نما و برش شامل ابعاد بحرانی، تلرانس‌ها، نوع متریال، رزوه‌ها و صافی سطح که کارگاه دقیقاً بر اساس آن قطعه را بازرسی و تایید می‌کند.",
      en: "The contractual 2D blueprint specifying critical dimensions, tolerances, material, threads, and surface finish used by machinists and QA.",
    },
    related: ["Tolerance", "GD&T", "Cross-Section View", "STEP vs STL File"],
  },
  {
    term: "Tolerance",
    fa: "تلرانس ساخت (بازهٔ مجاز خطا)",
    category: "cad-tolerances",
    definition: {
      fa: "بازهٔ اختلاف ابعادی مجاز در ساخت (مثلاً ‎10.00 ± 0.05 mm)؛ هیچ دستگاهی تا بی‌نهایت رقم اعشار دقیق نیست و سخت‌کردن بی‌دلیل تلرانس هزینه را چندبرابر می‌کند.",
      en: "The permissible dimensional variation during manufacturing (e.g. 10.00 ± 0.05 mm)—tighter tolerances ensure precision fit but multiply cost.",
    },
    analogy: {
      fa: "اگر دو قطعه لگو فقط یک‌دهم میلی‌متر زیادی تنگ یا گشاد باشند، یا اصلاً جا نمی‌روند یا از هم می‌افتند.",
      en: "If Lego studs miss their tolerance by a fraction of a millimeter, bricks either refuse to snap or fall apart.",
    },
    related: ["Tolerance Stack-Up", "GD&T", "Clearance Fit", "Interference (Press) Fit"],
  },
  {
    term: "Tolerance Stack-Up",
    fa: "انباشت تلرانس (Stack-Up)",
    category: "cad-tolerances",
    definition: {
      fa: "تحلیل مجموع خطاهای کوچک چند قطعهٔ چسبیده به هم (بدترین حالت یا آماری RSS) تا مطمئن شویم در تولید انبوه قطعات همچنان روی هم بسته می‌شوند.",
      en: "Analyzing how individual part tolerances accumulate across an assembly (Worst-Case or RSS) so doors still close and holes still align.",
    },
    spotlight: "niche",
    related: ["Tolerance", "GD&T", "Clearance Fit", "DFA (Design for Assembly)"],
  },
  {
    term: "GD&T",
    fa: "ابعادگذاری و تلرانس‌گذاری هندسی (GD&T)",
    category: "cad-tolerances",
    definition: {
      fa: "زبان نمادین استاندارد (ASME Y14.5 / ISO) برای کنترل شکل و جهت واقعی سطوح مثل تختی، هم‌محوری، عمودیت و موقعیت واقعی سوراخ نسبت به مبنا (Datum).",
      en: "Standardized symbolic language controlling true form, orientation, and location (flatness, perpendicularity, true position) relative to Datums.",
    },
    spotlight: "niche",
    related: ["Datum", "Tolerance", "Engineering Drawing"],
  },
  {
    term: "Datum",
    fa: "مبنای اندازه‌گیری (Datum)",
    category: "cad-tolerances",
    definition: {
      fa: "سطح، محور یا صفحهٔ مرجعِ دقیقِ مشخص‌شده روی نقشه (A, B, C) که قطعه روی آن تکیه داده می‌شود و تمام ابعاد دیگر از آن اندازه گرفته می‌شوند.",
      en: "A designated reference plane, axis, or point (A, B, C) anchoring a part during machining and inspection so tolerances remain repeatable.",
    },
    spotlight: "niche",
    related: ["GD&T", "Engineering Drawing", "Jig & Fixture"],
  },
  {
    term: "Clearance Fit",
    fa: "انطباق لقی (آزاد)",
    category: "cad-tolerances",
    definition: {
      fa: "انطباقی که در آن قطر سوراخ همیشه بزرگ‌تر از قطر شفت است تا قطعات به‌آسانی درون هم بلغزند یا بچرخند (مثل پیچ داخل سوراخ عبوری).",
      en: "A shaft-hole fit where the hole is always larger than the shaft so parts slide or spin freely by hand.",
    },
    related: ["Interference (Press) Fit", "Transition Fit", "Tolerance"],
  },
  {
    term: "Interference (Press) Fit",
    fa: "انطباق تداخلی (پرسی)",
    category: "cad-tolerances",
    definition: {
      fa: "انطباقی که شفت کمی بزرگ‌تر از سوراخ ساخته می‌شود و با پرس هیدرولیک یا سرد/گرم کردن جا می‌رود تا بدون پیچ و پین، گشتاور بالا را منتقل کند (مثل بلبرینگ).",
      en: "A tight fit where the shaft slightly exceeds the hole diameter and is pressed or shrink-fitted permanently together by friction.",
    },
    spotlight: "niche",
    related: ["Clearance Fit", "Transition Fit", "Bearing"],
  },
  {
    term: "Transition Fit",
    fa: "انطباق بینابینی (دقیق)",
    category: "cad-tolerances",
    definition: {
      fa: "انطباقی بین آزاد و پرسی که ممکن است اندکی لقی یا اندکی سفتی بسیار ظریف داشته باشد؛ ایده‌آل برای پین‌های هم‌راستاساز (Dowel Pins) که باید دقیق ولی بازشدنی باشند.",
      en: "A precision locating fit sitting between clearance and interference—ideal for alignment dowel pins that must locate tightly yet disassemble.",
    },
    related: ["Clearance Fit", "Interference (Press) Fit", "Tolerance"],
  },
  {
    term: "Surface Finish (Ra)",
    fa: "زبری و صافی سطح (Ra)",
    category: "cad-tolerances",
    definition: {
      fa: "میانگین زبری میکروسکوپی سطح بر حسب میکرومتر: تراشکاری معمولی ۳٫۲ μm، آب‌بندی اورینگ ۰٫۸ μm و سطح آینه‌ای زیر ۰٫۲ μm.",
      en: "Average microscopic surface roughness in micrometers (Ra)—3.2 μm for standard CNC, 0.8 μm for O-ring seals, <0.2 μm for mirrors.",
    },
    related: ["Friction (Static vs Kinetic)", "CNC Machining", "Engineering Drawing"],
  },
  {
    term: "Fillet vs Chamfer",
    fa: "گوشه‌گرد (Fillet) در برابر پخ (Chamfer)",
    category: "cad-tolerances",
    definition: {
      fa: "Fillet گوشه را با کمان نرم گرد می‌کند (حیاتی در گوشه‌های داخلی برای کاهش تمرکز تنش و مسیر فرز)؛ Chamfer لبهٔ خارجی را ۴۵ درجه پخ می‌زند (ارزان‌تر در CNC و راحت برای جا رفتن پیچ).",
      en: "Fillets round edges to cut internal stress concentration and match round CNC cutters; chamfers bevel outer edges at 45° for cheaper deburring and easy assembly lead-ins.",
    },
    related: ["Stress Concentration", "End Mill", "DFM (Design for Manufacturability)"],
  },
  {
    term: "Draft Angle",
    fa: "زاویهٔ خروج قالب (Draft)",
    category: "cad-tolerances",
    definition: {
      fa: "شیب ۱ تا ۲ درجه‌ای روی دیواره‌های عمودی قطعات تزریق پلاستیک یا دایکست تا قطعه پس از سرد شدن بدون گیر کردن و خط‌افتادن از قالب خارج شود.",
      en: "A slight 1–2° taper added to vertical walls of molded or cast parts so they eject cleanly from rigid metal molds without scraping.",
    },
    spotlight: "niche",
    related: ["Injection Molding", "Die Casting", "Parting Line & Ejector Pin"],
  },
  {
    term: "Wall Thickness",
    fa: "ضخامت دیوارهٔ یکنواخت",
    category: "cad-tolerances",
    definition: {
      fa: "قانون طلایی تزریق پلاستیک و دایکست: ضخامت دیواره باید در کل قطعه یکنواخت باشد، وگرنه بخش‌های ضخیم دیرتر سرد شده و دچار فرورفتگی (Sink Mark) و تاب‌خوردگی می‌شوند.",
      en: "Uniform wall thickness is rule #1 of plastic molding—thick bosses cool slower than thin walls, causing cosmetic sink marks and warping.",
    },
    related: ["Injection Molding", "Draft Angle", "DFM (Design for Manufacturability)"],
  },
  {
    term: "FEA (Finite Element Analysis)",
    fa: "تحلیل المان محدود (FEA)",
    category: "cad-tolerances",
    definition: {
      fa: "تقسیم مدل سه‌بعدی CAD به هزاران مش کوچک و حل عددی معادلات تنش، خمش و حرارت برای یافتن نقاط ضعیف پیش از ساخت حتی یک نمونهٔ فلزی.",
      en: "Breaking a 3D CAD part into a fine mesh to simulate stress, deflection, vibration, and heat digitally before cutting metal.",
    },
    spotlight: "niche",
    related: ["Stress", "Factor of Safety (FoS)", "CAD (Computer-Aided Design)"],
  },
  {
    term: "STEP vs STL File",
    fa: "فایل STEP در برابر STL",
    category: "cad-tolerances",
    definition: {
      fa: "STEP فایل مهندسی دقیق بر پایهٔ منحنی‌های ریاضی صاف (برای CNC و تبادل بین CADها) است؛ STL فقط پوسته‌ای از مثلث‌های تخت برای اسلایسر چاپ سه‌بعدی است.",
      en: "STEP preserves exact mathematical curves and assemblies for CNC and CAD exchange; STL approximates surfaces as flat triangles solely for 3D-printing slicers.",
    },
    related: ["CAD (Computer-Aided Design)", "CNC Machining", "3D Printing (FDM)"],
  },
  {
    term: "Cross-Section View",
    fa: "نمای برش (مقطع)",
    category: "cad-tolerances",
    definition: {
      fa: "برش مجازی یک قطعه یا مونتاژ در نقشهٔ فنی برای آشکار کردن سوراخ‌های داخلی، شیار اورینگ، چرخ‌دنده‌ها و ضخامت دیواره‌های پنهان.",
      en: "An imaginary slice through a part or assembly exposing internal bores, O-ring grooves, threads, and clearances on a 2D drawing.",
    },
    related: ["Engineering Drawing", "Assembly & Mates", "Wall Thickness"],
  },
  {
    term: "CNC Machining",
    fa: "ماشین‌کاری کنترل عددی (CNC)",
    category: "manufacturing-cnc",
    definition: {
      fa: "تولید کاهشی با دقت میکرونی که در آن دستگاه فرز یا تراشِ هدایت‌شده با کد G-Code، از یک بلوک فلز یا پلاستیک جامد قطعهٔ نهایی را می‌تراشد.",
      en: "Computer-controlled subtractive machining where G-code guides spinning cutters to carve precision parts from solid metal or plastic blocks.",
    },
    related: ["3-Axis vs 5-Axis CNC", "End Mill", "Aluminum 6061", "STEP vs STL File"],
  },
  {
    term: "3-Axis vs 5-Axis CNC",
    fa: "فرز سه‌محوره در برابر پنج‌محوره",
    category: "manufacturing-cnc",
    definition: {
      fa: "۳-محوره فقط در X/Y/Z حرکت می‌کند (ارزان، مناسب قطعات منشوری)؛ ۵-محوره قطعه یا اسپیندل را می‌چرخاند تا سطوح پیچیده (پروانهٔ توربین) در یک بستنِ واحد تراشیده شوند.",
      en: "3-axis CNC moves linearly in X/Y/Z (cost-effective for prismatic parts); 5-axis tilts and rotates to carve compound angles and impellers in one setup.",
    },
    related: ["CNC Machining", "Undercut", "Jig & Fixture"],
  },
  {
    term: "Lathe (Turning)",
    fa: "تراشکاری (Lathe)",
    category: "manufacturing-cnc",
    definition: {
      fa: "فرآیند ساخت قطعات استوانه‌ای و متقارن (شفت، بوش، پیچ، نازل) که در آن قطعهٔ کار با سرعت می‌چرخد و تیغهٔ ثابت سطح آن را می‌تراشد.",
      en: "Machining cylindrical parts (shafts, bushings, nozzles) by spinning the workpiece rapidly against a stationary cutting insert.",
    },
    related: ["CNC Machining", "Tapping & Threading", "Surface Finish (Ra)"],
  },
  {
    term: "End Mill",
    fa: "تیغهٔ فرز انگشتی (End Mill)",
    category: "manufacturing-cnc",
    definition: {
      fa: "ابزار برش استوانه‌ایِ دوار در فرز CNC؛ چون تیغه گرد است، هرگز نمی‌تواند گوشهٔ داخلیِ کاملاً تیز ۹۰ درجه بتراشد و همیشه باید شعاع Fillet داخلی گذاشت.",
      en: "Rotating cylindrical CNC cutter—because it is round, inside vertical pocket corners can never be dead-sharp 90° and require an internal fillet radius.",
    },
    related: ["CNC Machining", "Fillet vs Chamfer", "Feeds and Speeds"],
  },
  {
    term: "Feeds and Speeds",
    fa: "نرخ پیشروی و دور اسپیندل",
    category: "manufacturing-cnc",
    definition: {
      fa: "ترکیب سرعت چرخش ابزار (RPM) و سرعت حرکت در ماده (Feed Rate) تا برادهٔ تمیز و خنک تشکیل شود نه اصطکاک سوزاننده یا شکستن تیغه.",
      en: "Pairing spindle RPM and linear feed rate to achieve ideal chip load—avoiding tool chatter, melted plastic, or snapped carbide cutters.",
    },
    spotlight: "niche",
    related: ["End Mill", "CNC Machining", "Aluminum 6061"],
  },
  {
    term: "Sheet Metal Bending",
    fa: "خم‌کاری ورق فلزی",
    category: "manufacturing-cnc",
    definition: {
      fa: "برش لیزری ورق تخت فولادی یا آلومینیومی و خم‌کردن آن روی دستگاه پرس‌بریک؛ بسیار ارزان و مستحکم برای شاسی، براکت و جعبهٔ تجهیزات صنعتی.",
      en: "Laser-cutting flat metal sheets and folding them on a press brake—ultra-cost-effective for brackets, enclosures, and server chassis.",
    },
    related: ["Laser Cutting", "DFM (Design for Manufacturability)", "Wall Thickness"],
  },
  {
    term: "Laser Cutting",
    fa: "برش لیزری",
    category: "manufacturing-cnc",
    definition: {
      fa: "برش دقیق و سریع ورق فلز، پلکسی‌گلاس یا چوب با پرتو متمرکز لیزر؛ بسیار دقیق برای قطعات دوبعدی با شکاف برش (Kerf) حدود ۰٫۱ تا ۰٫۳ میلی‌متر.",
      en: "Fast, precise 2D cutting of metal sheet, acrylic, or plywood with a focused laser beam leaving a tiny ~0.1–0.3 mm kerf.",
    },
    related: ["Sheet Metal Bending", "CNC Machining", "Jig & Fixture"],
  },
  {
    term: "Injection Molding",
    fa: "تزریق پلاستیک",
    category: "manufacturing-cnc",
    definition: {
      fa: "تزریق پلاستیک مذاب با فشار بالا به داخل قالب فولادی؛ هزینهٔ ساخت قالب اولیه (Tooling) بالاست اما در تیراژ هزاران عدد، قیمت هر قطعه به چند سنت می‌رسد.",
      en: "Forcing molten polymer into a machined steel mold—high upfront tooling cost, pennies per part at thousands-to-millions scale.",
    },
    related: ["Draft Angle", "Wall Thickness", "Parting Line & Ejector Pin", "Tooling Cost"],
  },
  {
    term: "Parting Line & Ejector Pin",
    fa: "خط جدایش قالب و پین پران",
    category: "manufacturing-cnc",
    definition: {
      fa: "خط جدایش محل به هم رسیدن دو نیمهٔ قالب تزریق است و پین‌های پران میله‌هایی‌اند که قطعهٔ سردشده را به بیرون هل می‌دهند و دایره‌های کوچکی در پشت قطعه می‌گذارند.",
      en: "The parting line is where mold halves meet; ejector pins push the cooled plastic part out, leaving tiny circular marks best hidden on rear faces.",
    },
    spotlight: "niche",
    related: ["Injection Molding", "Draft Angle", "Undercut"],
  },
  {
    term: "Undercut",
    fa: "آندرکات (گیرِ قالب)",
    category: "manufacturing-cnc",
    definition: {
      fa: "فرورفتگی یا سوراخ جانبی که مانع خروج مستقیم قطعه از قالب دو‌تکه می‌شود و نیاز به کشویی‌های متحرک (Side Actions) گران‌قیمت در قالب دارد.",
      en: "A recessed lip or side hole blocking straight ejection from a two-part mold, requiring costly sliding side-actions unless redesigned.",
    },
    spotlight: "niche",
    related: ["Injection Molding", "Draft Angle", "DFM (Design for Manufacturability)"],
  },
  {
    term: "3D Printing (FDM)",
    fa: "چاپ سه‌بعدی رشته‌ای (FDM)",
    category: "manufacturing-cnc",
    definition: {
      fa: "تولید افزایشی با ذوب لایه‌به‌لایهٔ فیلامنت پلاستیکی؛ سریع‌ترین و ارزان‌ترین روش نمونه‌سازی، با این نکته که قطعه در جهت لایه‌ها (محور Z) ضعیف‌تر است.",
      en: "Extruding melted filament layer by layer—the fastest low-cost prototyping tool, though interlayer Z-axis strength is weaker than X/Y.",
    },
    related: ["ABS vs PLA vs PETG", "SLA / Resin Printing", "SLS (Selective Laser Sintering)", "STEP vs STL File"],
  },
  {
    term: "SLA / Resin Printing",
    fa: "چاپ سه‌بعدی رزینی (SLA)",
    category: "manufacturing-cnc",
    definition: {
      fa: "پخت لایه‌های میکرونی رزین مایع با نور UV؛ جزئیات فوق‌العاده ظریف و سطح صیقلی شبیه تزریق پلاستیک می‌دهد (عالی برای دندانپزشکی و قاب‌های دقیق).",
      en: "Curing liquid photopolymer resin layer by layer with UV light for ultra-smooth, high-detail prototypes rivaling injection-molded surfaces.",
    },
    related: ["3D Printing (FDM)", "SLS (Selective Laser Sintering)", "Surface Finish (Ra)"],
  },
  {
    term: "SLS (Selective Laser Sintering)",
    fa: "تف‌جوشی لیزری پودر (SLS)",
    category: "manufacturing-cnc",
    definition: {
      fa: "پخت ذرات پودر نایلون (PA12) با لیزر بدون نیاز به ساپورت؛ قطعات کاملاً مقاوم، کاربردی و هندسه‌های توخالیِ غیرممکن در روش‌های دیگر تولید می‌کند.",
      en: "Laser-fusing nylon powder beds with zero support structures—yielding tough, functional end-use parts and complex internal channels.",
    },
    spotlight: "niche",
    related: ["3D Printing (FDM)", "SLA / Resin Printing", "DFM (Design for Manufacturability)"],
  },
  {
    term: "Die Casting",
    fa: "دایکست (ریخته‌گری تحت فشار)",
    category: "manufacturing-cnc",
    definition: {
      fa: "تزریق فلز مذاب (آلومینیوم یا روی) با فشار بالا در قالب فولادی؛ معادل فلزی تزریق پلاستیک برای تولید انبوه محفظهٔ موتور، هیت‌سینک و بدنهٔ ابزار.",
      en: "High-pressure injection of molten aluminum or zinc into steel molds—the metallic twin of injection molding for high-volume housings.",
    },
    related: ["Injection Molding", "Draft Angle", "Tooling Cost"],
  },
  {
    term: "Extrusion",
    fa: "اکستروژن (پروفیل‌سازی)",
    category: "manufacturing-cnc",
    definition: {
      fa: "عبور دادن شمش آلومینیوم داغ یا پلاستیک از یک قالب (Die) با مقطع ثابت برای تولید شاخه‌های بلند پروفیل صنعتی، ریل و هیت‌سینک پره‌دار.",
      en: "Pushing heated aluminum or plastic through a shaped die to produce long constant-cross-section rails, T-slot framing, and heatsink fins.",
    },
    related: ["Heatsink", "Aluminum 6061", "Tooling Cost"],
  },
  {
    term: "Welding (TIG / MIG)",
    fa: "جوشکاری (تیگ و میگ)",
    category: "manufacturing-cnc",
    definition: {
      fa: "اتصال دائمی فلزات با ذوب موضعی: MIG سریع و عالی برای اسکلت‌های فولادی ضخیم است؛ TIG بسیار تمیز، دقیق و انتخاب اول آلومینیوم و استیل ظریف.",
      en: "Fusing metals permanently: MIG excels at fast structural steel welds, while TIG offers surgical precision on thin stainless steel and aluminum.",
    },
    related: ["Stainless Steel 304/316", "Aluminum 6061", "Sheet Metal Bending"],
  },
  {
    term: "Tapping & Threading",
    fa: "قلاویزکاری و رزوه‌زنی",
    category: "manufacturing-cnc",
    definition: {
      fa: "ایجاد رزوهٔ داخلی با قلاویز (Tap) یا رزوهٔ خارجی با حدیده؛ در پلاستیک‌ها و آلومینیوم نرم اغلب از اینسرت برنجی/فولادی (Helicoil/Heat-Set) برای دوام پیچ استفاده می‌شود.",
      en: "Cutting internal screw threads with a tap or external threads with a die—often reinforced with brass heat-set inserts or Helicoils in soft materials.",
    },
    related: ["CNC Machining", "Lathe (Turning)", "3D Printing (FDM)"],
  },
  {
    term: "Jig & Fixture",
    fa: "جیگ و فیکسچر (قالب مهار و راهنما)",
    category: "manufacturing-cnc",
    definition: {
      fa: "ابزارهای کمکی کارگاهی: فیکسچر قطعه را در موقعیت دقیق قفل می‌کند و جیگ علاوه بر مهار، ابزار (مثل مته یا پراب تست PCB) را دقیقاً به هدف هدایت می‌نماید.",
      en: "Custom workshop tooling: fixtures rigidly hold a part in a repeatable orientation, while jigs also guide the cutting tool or test probe.",
    },
    related: ["Datum", "CNC Machining", "DFT (Design for Testability)"],
  },
];
