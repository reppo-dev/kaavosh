import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Engineering Glossary Batch 6/6: Testing, Oscilloscopes, EMC, Reliability & Hardware Production (36 terms).
 * Consumed by: src/data/engineering/glossary/index.ts
 */
export const engineeringTermsTestingProduct: GlossaryTerm[] = [
  {
    term: "Multimeter",
    fa: "مولتی‌متر (آوومتر)",
    category: "testing-reliability",
    definition: {
      fa: "چاقوی سوئیسی مهندس برق برای اندازه‌گیری فوری ولتاژ (AC/DC)، جریان، مقاومت، دیود و تست اتصال (بوق پیوستگی).",
      en: "The everyday handheld meter measuring Voltage, Current, Resistance, diode drop, and continuity—the first tool pulled out on any bench.",
    },
    related: ["Continuity Test", "Oscilloscope", "Ohm’s Law"],
  },
  {
    term: "Oscilloscope",
    fa: "اسیلوسکوپ (نوسان‌نگار)",
    category: "testing-reliability",
    definition: {
      fa: "چشمِ مهندس الکترونیک برای دیدن شکل‌موج واقعی ولتاژ بر حسب زمان در مقیاس میکرو و نانوثانیه؛ آشکارکنندهٔ ریپل تغذیه، پرش سیگنال و PWM.",
      en: "The electronics engineer’s eyes—plotting live voltage waveforms over micro- and nanoseconds to inspect PWM, power ripple, and glitches.",
    },
    analogy: {
      fa: "مولتی‌متر فقط دمای میانگین را می‌گوید، اما اسیلوسکوپ نوار قلب لحظه‌به‌لحظهٔ مدار را نشان می‌دهد.",
      en: "A multimeter tells you the average heartbeat; an oscilloscope plots the full live ECG waveform.",
    },
    related: ["Multimeter", "Logic Analyzer", "PWM (Pulse-Width Modulation)", "Bode Plot"],
  },
  {
    term: "Logic Analyzer",
    fa: "لاجیک آنالایزر (تحلیلگر منطقی)",
    category: "testing-reliability",
    definition: {
      fa: "ابزار چندکانالهٔ ضبط میلیون‌ها صفر و یک هم‌زمان و رمزگشایی خودکار پروتکل‌های UART، SPI، I2C و CAN Bus روی صفحهٔ کامپیوتر.",
      en: "A multi-channel digital capture tool that records millions of HIGH/LOW transitions and auto-decodes UART, SPI, I2C, and CAN packets.",
    },
    related: ["Oscilloscope", "SPI", "I2C", "UART"],
  },
  {
    term: "Spectrum Analyzer",
    fa: "اسپکتروم آنالایزر (تحلیلگر طیف)",
    category: "testing-reliability",
    definition: {
      fa: "دستگاهی که توان سیگنال را بر حسب فرکانس نمایش می‌دهد تا نشت امواج رادیویی (EMI)، هارمونیک‌ها و تنظیم آنتن Wi-Fi/بلوتوث را بررسی کند.",
      en: "Measures signal amplitude across frequency bands to tune RF antennas and hunt down unintended EMI radiation spikes.",
    },
    spotlight: "niche",
    related: ["EMI / EMC", "FCC / CE Certification", "Oscilloscope"],
  },
  {
    term: "Continuity Test",
    fa: "تست بوق (پیوستگی مدار)",
    category: "testing-reliability",
    definition: {
      fa: "حالت بوق مولتی‌متر روی بردِ خاموش برای بررسی اینکه آیا دو نقطه به هم وصل‌اند (مقاومت زیر ۳۰ اهم) یا بین Vcc و GND اتصال کوتاه وجود دارد.",
      en: "A powered-off multimeter beep check verifying unbroken traces and ensuring Vcc and GND aren’t shorted before applying power.",
    },
    related: ["Multimeter", "Short Circuit", "Open Circuit"],
  },
  {
    term: "Signal-to-Noise Ratio (SNR)",
    fa: "نسبت سیگنال به نویز (SNR)",
    category: "testing-reliability",
    definition: {
      fa: "مقایسهٔ قدرت سیگنال مفید سنسور یا مخابرات با کف نویز مزاحم (بر حسب دسی‌بل dB)؛ هرچه SNR بالاتر باشد اندازه‌گیری تمیزتر و دقیق‌تر است.",
      en: "Ratio of desired signal strength to background noise floor in decibels (dB)—higher SNR means cleaner sensing and longer radio range.",
    },
    related: ["Sensor Fusion (Kalman Filter)", "ADC (Analog-to-Digital)", "Ground Plane"],
  },
  {
    term: "ESD (Electrostatic Discharge)",
    fa: "تخلیهٔ الکتریسیتهٔ ساکن (ESD)",
    category: "testing-reliability",
    definition: {
      fa: "جرقهٔ چند هزار ولتیِ ناشی از لمس دست یا لباس که در کسری از میکروثانیه می‌تواند گیت‌های ظریف MOSFET و تراشه‌ها را بسوزاند یا نیم‌سوز کند.",
      en: "Sudden multi-kilovolt static zap from human touch that silently degrades or destroys microscopic IC gates—blocked by TVS diodes and ESD mats.",
    },
    related: ["Zener Diode", "EMI / EMC", "MOSFET"],
  },
  {
    term: "EMI / EMC",
    fa: "تداخل و سازگاری الکترومغناطیسی",
    category: "testing-reliability",
    definition: {
      fa: "EMI نویز رادیویی ناخواسته‌ای است که دستگاه شما تولید می‌کند (مثلاً از مبدل Buck)؛ EMC یعنی دستگاه شما هم نویز بیش‌ازحد نشر ندهد و هم در برابر نویز دیگران مقاوم بماند.",
      en: "EMI is unwanted electromagnetic noise emitted by fast switching circuits; EMC is proving your device neither disrupts others nor fails under noise.",
    },
    spotlight: "niche",
    related: ["FCC / CE Certification", "Ground Plane", "Spectrum Analyzer", "DVT (Design Validation)"],
  },
  {
    term: "FCC / CE Certification",
    fa: "گواهی‌های قانونی FCC و CE",
    category: "testing-reliability",
    definition: {
      fa: "آزمون‌های آزمایشگاهی اجباری برای فروش قانونی محصول الکترونیکی در آمریکا (FCC) و اروپا (CE) که ایمنی الکتریکی و رعایت سقف نشر رادیویی EMC را تضمین می‌کنند.",
      en: "Mandatory lab compliance approvals for legally selling electronics in the US (FCC) and Europe (CE), validating RF emissions and electrical safety.",
    },
    spotlight: "niche",
    related: ["EMI / EMC", "DVT (Design Validation)", "RoHS Compliance"],
  },
  {
    term: "IP Rating (IP67 / IP68)",
    fa: "درجهٔ حفاظت نفوذ (IP Rating)",
    category: "testing-reliability",
    definition: {
      fa: "استاندارد دو رقمی مقاومت بدنه: رقم اول گردوغبار (۰ تا ۶ = کاملاً ضدغبار) و رقم دوم آب (۷ = غوطه‌وری ۱ متر تا ۳۰ دقیقه، ۸ = غوطه‌وری عمیق‌تر).",
      en: "Two-digit Ingress Protection code: first digit rates dust sealing (6 = dust-tight), second rates water (7 = 1 m immersion, 8 = continuous depth).",
    },
    related: ["DVT (Design Validation)", "Surface Finish (Ra)", "Drop & Vibration Test"],
  },
  {
    term: "MTBF",
    fa: "میانگین زمان بین خرابی‌ها (MTBF)",
    category: "testing-reliability",
    definition: {
      fa: "شاخص آماری قابلیت اطمینان بر حسب ساعت (مثلاً ۵۰٬۰۰۰ ساعت) که نرخ خرابی تصادفی یک سیستم را در طول عمر مفیدش بیان می‌کند، نه عمر فرسودگی مطلق.",
      en: "Mean Time Between Failures—a statistical reliability metric estimating expected operating hours between random faults across a fleet.",
    },
    spotlight: "niche",
    related: ["HALT / HASS Testing", "FMEA", "Watchdog Timer"],
  },
  {
    term: "HALT / HASS Testing",
    fa: "آزمون‌های تنش شتاب‌یافته (HALT/HASS)",
    category: "testing-reliability",
    definition: {
      fa: "HALT در مرحلهٔ طراحی محصول را با لرزش و سرمای/گرمای شدید عمداً تا مرز شکست پیش می‌برد تا نقاط ضعف کشف شود؛ HASS غربالگری ملایم‌تر در خط تولید است.",
      en: "Highly Accelerated Life Testing pushes prototypes past spec limits with extreme temperature and vibration to expose weak links before mass production.",
    },
    spotlight: "niche",
    related: ["Thermal Cycling", "Drop & Vibration Test", "DVT (Design Validation)"],
  },
  {
    term: "Thermal Cycling",
    fa: "چرخهٔ شوک حرارتی",
    category: "testing-reliability",
    definition: {
      fa: "گرم و سرد کردن مکرر محصول (مثلاً ‎-40°C تا ‎+85°C) برای تست ترک‌خوردن لحیم‌ها و چسب‌ها در اثر انبساط حرارتی متفاوت فلز، برد و پلاستیک.",
      en: "Repeated swings between freezing and hot chambers to reveal cracked solder joints and delaminated adhesives caused by mismatched thermal expansion.",
    },
    related: ["HALT / HASS Testing", "Reflow Soldering", "Thermal Resistance (Rth)"],
  },
  {
    term: "Drop & Vibration Test",
    fa: "تست سقوط و ارتعاش",
    category: "testing-reliability",
    definition: {
      fa: "آزمون استاندارد رهاکردن دستگاه از ارتفاع مشخص روی زوایای مختلف و شیکر لرزشی (شبیه‌سازی کامیون و هواپیما) تا پیچ‌ها باز نشوند و کانکتورها جدا نگردند.",
      en: "Standardized impact drops and multi-axis shaker sweeps ensuring screws don’t back out, solder joints don’t fracture, and enclosures survive shipping.",
    },
    related: ["HALT / HASS Testing", "DVT (Design Validation)", "IP Rating (IP67 / IP68)"],
  },
  {
    term: "FMEA",
    fa: "تحلیل حالت‌ها و آثار خرابی (FMEA)",
    category: "testing-reliability",
    definition: {
      fa: "جدول پیشگیرانهٔ مهندسی که تمام راه‌های ممکنِ خراب‌شدن محصول را فهرست کرده و بر اساس شدت (Severity)، احتمال (Occurrence) و قابلیت کشف اولویت‌بندی و رفع می‌کند.",
      en: "Failure Modes and Effects Analysis—systematically ranking every way a design could fail by Severity, Occurrence, and Detection before tooling.",
    },
    spotlight: "niche",
    related: ["Root Cause Analysis (8D)", "MTBF", "Factor of Safety (FoS)"],
  },
  {
    term: "Root Cause Analysis (8D)",
    fa: "تحلیل ریشه‌ای خطا (متد ۸D)",
    category: "testing-reliability",
    definition: {
      fa: "روش ساختارمند مهندسی (۵ چرا + استخوان ماهی + گزارش ۸ مرحله‌ای) برای یافتن ریشهٔ واقعی یک نقص تولیدی و حذف دائمی آن به جای وصله‌پینهٔ موقت.",
      en: "Structured 8-Discipline problem-solving (containment, 5-Whys, corrective action) that eliminates factory defects permanently instead of masking symptoms.",
    },
    related: ["FMEA", "Yield Rate (FPY)", "ECO (Engineering Change Order)"],
  },
  {
    term: "Calibration",
    fa: "کالیبراسیون (تنظیم مرجع)",
    category: "testing-reliability",
    definition: {
      fa: "مقایسه و تصحیح خروجی یک سنسور یا دستگاه اندازه‌گیری در برابر استاندارد مرجع دقیق‌تر تا خطای آفست و مقیاس (Drift) حذف شود.",
      en: "Comparing and adjusting an instrument or sensor against a known traceable reference standard to eliminate offset and scale drift.",
    },
    related: ["Strain Gauge / Load Cell", "Thermocouple vs Thermistor", "DFT (Design for Testability)"],
  },
  {
    term: "Creepage & Clearance",
    fa: "فاصلهٔ خزشی و هوایی ایمنی (ولتاژ بالا)",
    category: "testing-reliability",
    definition: {
      fa: "Clearance کوتاه‌ترین فاصلهٔ هوایی میان دو مسیر برق‌دار (جلوگیری از قوس الکتریکی) و Creepage کوتاه‌ترین مسیر روی سطح برد PCB است؛ حیاتی در منابع تغذیهٔ ۲۲۰ ولت.",
      en: "Clearance is shortest air distance preventing arcing; Creepage is shortest distance along PCB surface preventing tracking—mandatory on mains-voltage boards.",
    },
    spotlight: "niche",
    related: ["PCB (Printed Circuit Board)", "Fuse & Circuit Breaker", "FCC / CE Certification"],
  },
  {
    term: "BOM (Bill of Materials)",
    fa: "فهرست کامل قطعات (BOM)",
    category: "hardware-product",
    definition: {
      fa: "فهرست دقیق و کدگذاری‌شدهٔ تمام قطعات، پیچ‌ها، تراشه‌ها، برچسب‌ها، بسته‌بندی، تامین‌کنندگان و قیمت واحد لازم برای ساخت یک محصول کامل.",
      en: "The master recipe listing every component, fastener, PCB, cable, packaging box, manufacturer part number, and unit cost needed to build one product.",
    },
    related: ["Second Sourcing", "CM (Contract Manufacturer)", "ECO (Engineering Change Order)"],
  },
  {
    term: "DFM (Design for Manufacturability)",
    fa: "طراحی برای ساخت‌پذیری (DFM)",
    category: "hardware-product",
    definition: {
      fa: "اصلاح طراحی در مراحل اولیه تا قطعه بدون پیچیدگی بی‌دلیل، با کمترین ضایعات و هزینهٔ بهینه در فرآیند واقعی (CNC، تزریق، PCB) قابل تولید باشد.",
      en: "Optimizing part geometry and tolerances early so real factory processes (CNC, molding, PCB fab) produce parts reliably at target cost.",
    },
    related: ["DFA (Design for Assembly)", "DFT (Design for Testability)", "Fillet vs Chamfer", "Draft Angle"],
  },
  {
    term: "DFA (Design for Assembly)",
    fa: "طراحی برای مونتاژ آسان (DFA)",
    category: "hardware-product",
    definition: {
      fa: "کاهش تعداد قطعات و پیچ‌های مختلف، ساخت کلیدهای خطاناپذیر (Poka-Yoke) که قطعه برعکس جا نرود و امکان مونتاژ از یک جهت برای سرعت و کیفیت کارخانه.",
      en: "Minimizing part counts and unique screw types while adding foolproof Poka-Yoke keying so factory operators assemble units fast with zero mistakes.",
    },
    related: ["DFM (Design for Manufacturability)", "Tolerance Stack-Up", "Yield Rate (FPY)"],
  },
  {
    term: "DFT (Design for Testability)",
    fa: "طراحی برای آزمون‌پذیری (DFT)",
    category: "hardware-product",
    definition: {
      fa: "قرار دادن پدهای تست (Test Points) در زیر PCB و حالت تست خودکار در فریمور تا در کارخانه ظرف ۱۰ ثانیه روی بستر سوزنی (Pogo-Pin Bed of Nails) کل برد تست شود.",
      en: "Adding accessible PCB test points and firmware self-test hooks so automated pogo-pin fixtures verify every unit on the factory line in seconds.",
    },
    spotlight: "niche",
    related: ["DFM (Design for Manufacturability)", "Jig & Fixture", "PVT (Production Validation)"],
  },
  {
    term: "POC / Breadboard Prototype",
    fa: "نمونهٔ اثبات مفهوم (POC / بردبورد)",
    category: "hardware-product",
    definition: {
      fa: "اولین نمونهٔ سریع با بردهای آماده (Arduino/ESP32)، سیم‌های جامپر و چاپ سه‌بعدی صرفاً برای اثبات عملی‌بودن ایده پیش از هزینهٔ قالب و PCB نهایی.",
      en: "The scrappy first proof-of-concept using off-the-shelf dev boards, breadboards, and 3D prints to prove core functionality before tooling.",
    },
    related: ["EVT (Engineering Validation)", "Through-Hole (THT)", "3D Printing (FDM)"],
  },
  {
    term: "EVT (Engineering Validation)",
    fa: "مرحلهٔ تایید مهندسی (EVT)",
    category: "hardware-product",
    definition: {
      fa: "اولین نمونهٔ واقعی با PCB اختصاصی و قطعات نزدیک به نهایی (حدود ۲۰ تا ۵۰ عدد) برای اثبات کارکرد مهندسی، حرارت، باتری و رفع باگ‌های سخت‌افزاری.",
      en: "Engineering Validation Test (~20–50 units): first custom PCBs and near-final mechanics built to prove electrical, thermal, and functional specs.",
    },
    spotlight: "niche",
    related: ["POC / Breadboard Prototype", "DVT (Design Validation)", "PVT (Production Validation)"],
  },
  {
    term: "DVT (Design Validation)",
    fa: "مرحلهٔ تایید طراحی (DVT)",
    category: "hardware-product",
    definition: {
      fa: "ساخت ۱۰۰ تا ۳۰۰ عدد با قطعات کاملاً تولیدی (قالب تزریق نهایی) برای گذراندن تست‌های سقوط، IP، حرارت و اخذ گواهی‌های FCC/CE پیش از قفل طراحی.",
      en: "Design Validation Test (~100–300 units from real production tools): proves cosmetic quality, drop/IP reliability, and passes FCC/CE certification.",
    },
    spotlight: "niche",
    related: ["EVT (Engineering Validation)", "PVT (Production Validation)", "FCC / CE Certification", "Drop & Vibration Test"],
  },
  {
    term: "PVT (Production Validation)",
    fa: "مرحلهٔ تایید خط تولید (PVT)",
    category: "hardware-product",
    definition: {
      fa: "تولید آزمایشی ۵۰۰ تا ۲٬۰۰۰ عدد روی خط مونتاژ واقعی کارخانه با سرعت انبوه برای سنجش نرخ سالمی (Yield) و کالیبره کردن فیکسچرهای تست؛ این واحدها اغلب قابل فروش‌اند.",
      en: "Production Validation Test (500–2,000 units): trial run on the real factory line at mass-production speed to verify First-Pass Yield before full ramp.",
    },
    spotlight: "niche",
    related: ["DVT (Design Validation)", "Golden Sample", "Yield Rate (FPY)", "CM (Contract Manufacturer)"],
  },
  {
    term: "Golden Sample",
    fa: "نمونهٔ طلایی (مرجع کیفیت)",
    category: "hardware-product",
    definition: {
      fa: "چند واحدِ کاملاً تایید و امضاشده از پایان DVT/PVT که در کارخانه و دفتر مهندسی نگه داشته می‌شود تا رنگ، کیفیت صدا، عملکرد و کالیبراسیون خط تولید همیشه با آن مقایسه شود.",
      en: "Signed-off reference units kept by engineering and factory QA as the immutable benchmark for cosmetics, calibration, and test-jig verification.",
    },
    related: ["PVT (Production Validation)", "DVT (Design Validation)", "Calibration"],
  },
  {
    term: "CM (Contract Manufacturer)",
    fa: "کارخانهٔ تولید قراردادی (CM)",
    category: "hardware-product",
    definition: {
      fa: "شرکت تولیدی متخصص (مثل فاکسکان یا کارخانه‌های EMS) که خرید قطعات BOM، مونتاژ PCB، تزریق بدنه، تست و بسته‌بندی محصول شما را در مقیاس صنعتی انجام می‌دهد.",
      en: "A manufacturing partner that sources BOM components, runs SMT PCB assembly, assembles enclosures, tests, and ships products at scale.",
    },
    related: ["BOM (Bill of Materials)", "MOQ (Minimum Order Quantity)", "Reflow Soldering"],
  },
  {
    term: "MOQ (Minimum Order Quantity)",
    fa: "حداقل تیراژ سفارش (MOQ)",
    category: "hardware-product",
    definition: {
      fa: "کمترین تعدادی که یک تامین‌کننده یا کارخانه حاضر به تولید یا فروش یک قطعهٔ اختصاصی است (مثلاً ۱٬۰۰۰ تا ۵٬۰۰۰ عدد برای باتری یا نمایشگر سفارشی).",
      en: "The smallest batch a supplier or factory will accept for a custom part or assembly run—a major cash-flow constraint for hardware startups.",
    },
    related: ["CM (Contract Manufacturer)", "Tooling Cost", "Lead Time"],
  },
  {
    term: "NRE (Non-Recurring Engineering)",
    fa: "هزینه‌های مهندسی یک‌باره (NRE)",
    category: "hardware-product",
    definition: {
      fa: "هزینه‌های اولیهٔ غیرتکراری پیش از تولید اولین واحد (طراحی، تست‌های گواهی FCC، ساخت فیکسچر تست و قالب‌ها) که باید روی تیراژ کل سرشکن شوند.",
      en: "One-time upfront design, certification, test-fixture, and setup fees paid before mass production begins—amortized over total unit volume.",
    },
    spotlight: "niche",
    related: ["Tooling Cost", "FCC / CE Certification", "CM (Contract Manufacturer)"],
  },
  {
    term: "Tooling Cost",
    fa: "هزینهٔ قالب‌سازی (Tooling)",
    category: "hardware-product",
    definition: {
      fa: "سرمایه‌گذاری چند هزار تا چند صد هزار دلاری برای ماشین‌کاری قالب‌های فولادی تزریق پلاستیک، دایکست یا اکستروژن که ساخت هر قطعه را فوق‌العاده ارزان می‌کند.",
      en: "Upfront capital cost to cut hardened steel molds or extrusion dies—high fixed cost that drives per-unit prices down dramatically at scale.",
    },
    related: ["Injection Molding", "Die Casting", "NRE (Non-Recurring Engineering)"],
  },
  {
    term: "Lead Time",
    fa: "زمان تدارک و تحویل (Lead Time)",
    category: "hardware-product",
    definition: {
      fa: "مدت‌زمان تقویمی از لحظهٔ ثبت سفارش تا تحویل قطعه روی خط تولید (برخی تراشه‌ها یا قالب‌ها ۸ تا ۲۶ هفته Lead Time دارند و گلوگاه برنامهٔ لانچ می‌شوند).",
      en: "Calendar time from placing a purchase order to parts arriving at the factory—long-lead chips or steel molds often dictate the entire launch schedule.",
    },
    related: ["Second Sourcing", "BOM (Bill of Materials)", "MOQ (Minimum Order Quantity)"],
  },
  {
    term: "Yield Rate (FPY)",
    fa: "نرخ تولید سالم بار اول (FPY)",
    category: "hardware-product",
    definition: {
      fa: "درصد محصولاتی که بدون نیاز به تعمیر و دوباره‌کاری در همان بار اول از تمام تست‌های خط تولید عبور می‌کنند (در خط سالم باید بالای ۹۵–۹۸٪ باشد).",
      en: "First-Pass Yield: percentage of units passing every factory test on the first try with zero rework—healthy mass production targets >95–98%.",
    },
    spotlight: "niche",
    related: ["PVT (Production Validation)", "Root Cause Analysis (8D)", "DFA (Design for Assembly)"],
  },
  {
    term: "ECO (Engineering Change Order)",
    fa: "دستور تغییر مهندسی (ECO)",
    category: "hardware-product",
    definition: {
      fa: "سند رسمی کنترل نسخه در تولید سخت‌افزار که هر تغییر در BOM، فریمور یا نقشهٔ CAD را با تایید مهندسی، زنجیرهٔ تامین و کارخانه ثبت می‌کند تا نسخه‌ها قاطی نشوند.",
      en: "Formal revision-control document approving and tracking any BOM, CAD, or firmware update across engineering, supply chain, and factory floor.",
    },
    spotlight: "niche",
    related: ["BOM (Bill of Materials)", "Root Cause Analysis (8D)", "CM (Contract Manufacturer)"],
  },
  {
    term: "Second Sourcing",
    fa: "تأمین‌کنندهٔ دوم (جایگزین)",
    category: "hardware-product",
    definition: {
      fa: "تایید کردن حداقل دو تولیدکنندهٔ مجزا برای تراشه‌ها و قطعات کلیدی در BOM (با پکیج سازگار) تا در کمبود جهانی یا توقف تولید یک شرکت، خط تولید متوقف نشود.",
      en: "Qualifying pin-compatible backup suppliers for critical BOM parts so a single chip shortage or vendor shutdown never halts your factory line.",
    },
    related: ["BOM (Bill of Materials)", "Lead Time", "CM (Contract Manufacturer)"],
  },
  {
    term: "RoHS Compliance",
    fa: "استاندارد زیست‌محیطی RoHS (بدون سرب)",
    category: "hardware-product",
    definition: {
      fa: "مقررات بین‌المللی محدودکنندهٔ مواد سمی مثل سرب، جیوه و کادمیوم در قطعات و لحیم الکترونیکی؛ پیش‌نیاز قانونی فروش سخت‌افزار در اروپا و اکثر بازارهای جهانی.",
      en: "Restriction of Hazardous Substances directive banning lead solder, mercury, and cadmium in electronics—mandatory for EU and global retail.",
    },
    related: ["FCC / CE Certification", "Reflow Soldering", "BOM (Bill of Materials)"],
  },
];
