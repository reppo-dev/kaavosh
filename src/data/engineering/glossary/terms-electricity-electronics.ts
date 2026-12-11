import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Engineering Glossary Batch 1/6: Electricity, Circuits, Electronics & PCB (37 terms).
 * Consumed by: src/data/engineering/glossary/index.ts
 */
export const engineeringTermsElectricityElectronics: GlossaryTerm[] = [
  {
    term: "Voltage",
    fa: "ولتاژ (اختلاف پتانسیل)",
    category: "electricity-circuits",
    definition: {
      fa: "فشار الکتریکی که الکترون‌ها را میان دو نقطه در مدار به حرکت وا‌می‌دارد و با واحد ولت (V) اندازه‌گیری می‌شود.",
      en: "Electrical pressure (potential difference) between two points that pushes charge through a circuit, measured in Volts (V).",
    },
    analogy: {
      fa: "مثل فشار آب پشت شیر: حتی وقتی شیر بسته است، فشار (ولتاژ) وجود دارد.",
      en: "Like water pressure behind a closed tap—it exists even before water starts flowing.",
    },
    inConversation: {
      fa: "«این میکروکنترلر با ۳٫۳ ولت کار می‌کند؛ اگر ۵ ولت مستقیم به آن بدهی می‌سوزد.»",
      en: "“This microcontroller runs on 3.3 V—feeding it 5 V directly will fry it.”",
    },
    related: ["Current", "Resistance", "Ohm’s Law"],
  },
  {
    term: "Current",
    fa: "جریان الکتریکی",
    category: "electricity-circuits",
    definition: {
      fa: "نرخ عبور بار الکتریکی از یک مقطع سیم در هر ثانیه؛ واحد آن آمپر (A) است و تعیین‌کنندهٔ ضخامت سیم و گرمای تولیدی است.",
      en: "The rate of electrical charge flowing through a conductor per second, measured in Amperes (A).",
    },
    analogy: {
      fa: "مثل حجم آبی که در هر ثانیه از شلنگ خارج می‌شود.",
      en: "Like liters of water flowing through a pipe every second.",
    },
    related: ["Voltage", "Resistance", "Electrical Power (Watt)"],
  },
  {
    term: "Resistance",
    fa: "مقاومت الکتریکی",
    category: "electricity-circuits",
    definition: {
      fa: "مخالفت یک ماده یا قطعه در برابر عبور جریان الکتریکی (با واحد اهم Ω) که بخشی از انرژی الکتریکی را به گرما تبدیل می‌کند.",
      en: "Opposition to electrical current flow measured in Ohms (Ω), converting electrical energy into heat.",
    },
    analogy: {
      fa: "مثل تنگ‌شدن شلنگ آب که باعث می‌شود جریان کمتری با همان فشار عبور کند.",
      en: "Like pinching a garden hose to restrict how much water passes under the same pressure.",
    },
    related: ["Voltage", "Current", "Ohm’s Law"],
  },
  {
    term: "Ohm’s Law",
    fa: "قانون اهم (V = I × R)",
    category: "electricity-circuits",
    definition: {
      fa: "بنیادی‌ترین رابطهٔ برق: ولتاژ برابر است با حاصل‌ضرب جریان در مقاومت (V = I·R). با دانستن دو مقدار، مقدار سوم بلافاصله محاسبه می‌شود.",
      en: "The cornerstone circuit equation V = I × R linking Voltage, Current, and Resistance in linear loads.",
    },
    inConversation: {
      fa: "«با قانون اهم برای LED سه‌ولتی روی منبع ۵ ولت و جریان ۱۰ میلی‌آمپر، مقاومت ۲۰۰ اهم لازم است.»",
      en: "“By Ohm’s Law, dropping 2 V at 10 mA for this LED calls for a 200 Ω resistor.”",
    },
    related: ["Voltage", "Current", "Resistance", "Electrical Power (Watt)"],
  },
  {
    term: "Electrical Power (Watt)",
    fa: "توان الکتریکی (وات)",
    category: "electricity-circuits",
    definition: {
      fa: "سرعت مصرف یا تولید انرژی الکتریکی برابر با حاصل‌ضرب ولتاژ در جریان (P = V × I = I²R) با واحد وات (W).",
      en: "The rate of electrical energy transfer or heat dissipation: P = V × I = I²R, measured in Watts (W).",
    },
    analogy: {
      fa: "ولتاژ فشار آب و جریان حجم آن است؛ توان، قدرت چرخاندن توربین آبی است.",
      en: "Voltage is pressure, current is flow rate, and Watts measure how fast the waterwheel actually turns.",
    },
    related: ["Voltage", "Current", "Ohm’s Law", "Thermal Resistance (Rth)"],
  },
  {
    term: "AC vs DC",
    fa: "جریان متناوب در برابر مستقیم",
    category: "electricity-circuits",
    definition: {
      fa: "در DC جریان همواره در یک جهت ثابت حرکت می‌کند (باتری و بردهای الکترونیکی)؛ در AC جهت جریان ۵۰ یا ۶۰ بار در ثانیه عوض می‌شود (برق شهری برای انتقال کم‌اتلاف).",
      en: "Direct Current flows one steady way (batteries, PCBs), while Alternating Current reverses 50/60 times per second for efficient grid transmission via transformers.",
    },
    related: ["Rectifier", "Inverter", "Transformer"],
  },
  {
    term: "Ground (GND)",
    fa: "زمین / مرجع صفر ولت",
    category: "electricity-circuits",
    definition: {
      fa: "نقطهٔ مرجع ۰ ولت در مدار که تمام ولتاژها نسبت به آن سنجیده می‌شوند و مسیر برگشت جریان به منبع است.",
      en: "The 0 V reference node in a circuit against which all voltages are measured and through which return current flows.",
    },
    analogy: {
      fa: "مثل سطح دریا که ارتفاع همهٔ کوه‌ها را نسبت به آن اندازه می‌گیرند.",
      en: "Like sea level—every elevation is meaningless unless measured relative to it.",
    },
    related: ["Voltage", "Ground Plane", "Kirchhoff’s Laws"],
  },
  {
    term: "Series Circuit",
    fa: "مدار سری (متوالی)",
    category: "electricity-circuits",
    definition: {
      fa: "چیدمانی که قطعات پشت‌سرهم در یک مسیر واحد قرار می‌گیرند: جریان در همه یکسان است، ولتاژ تقسیم می‌شود و قطع‌شدن یک قطعه کل مدار را خاموش می‌کند.",
      en: "Components connected end-to-end along a single path: identical current flows through every part, while voltages add up.",
    },
    related: ["Parallel Circuit", "Voltage Divider", "Kirchhoff’s Laws"],
  },
  {
    term: "Parallel Circuit",
    fa: "مدار موازی",
    category: "electricity-circuits",
    definition: {
      fa: "چیدمانی که هر قطعه مستقیم به دو سر منبع وصل می‌شود: ولتاژ همه یکسان است، جریان‌ها جمع می‌شوند و خرابی یک شاخه بقیه را قطع نمی‌کند.",
      en: "Components connected across the same two nodes: every branch receives full source voltage while currents sum together.",
    },
    related: ["Series Circuit", "Kirchhoff’s Laws", "Resistance"],
  },
  {
    term: "Voltage Divider",
    fa: "مقسم ولتاژ",
    category: "electricity-circuits",
    definition: {
      fa: "دو مقاومت سری که کسری از ولتاژ ورودی را در نقطهٔ میانی تولید می‌کنند (Vout = Vin × R2/(R1+R2))؛ مناسب خواندن سنسور، نه تغذیهٔ بار پرجریان.",
      en: "Two series resistors producing a scaled fraction of an input voltage—ideal for ADC sensing, never for powering heavy loads.",
    },
    related: ["Series Circuit", "Ohm’s Law", "ADC (Analog-to-Digital)"],
  },
  {
    term: "Short Circuit",
    fa: "اتصال کوتاه",
    category: "electricity-circuits",
    definition: {
      fa: "مسیر ناخواسته با مقاومت نزدیک به صفر میان ولتاژ و زمین که جریان عظیم، جرقه، ذوب سیم یا انفجار باتری ایجاد می‌کند.",
      en: "An unintended near-zero-resistance path between supply and ground causing massive current surge, heat, or fire.",
    },
    related: ["Open Circuit", "Fuse & Circuit Breaker", "Continuity Test"],
  },
  {
    term: "Open Circuit",
    fa: "مدار باز (قطعی مسیر)",
    category: "electricity-circuits",
    definition: {
      fa: "شکستگی یا کلید باز در مسیر مدار که مقاومت را بی‌نهایت کرده و جریان را کاملاً به صفر می‌رساند.",
      en: "A broken path or open switch where resistance is infinite and zero current can flow.",
    },
    related: ["Short Circuit", "Continuity Test", "Pull-Up Resistor"],
  },
  {
    term: "Kirchhoff’s Laws",
    fa: "قوانین کیرشهف (KCL و KVL)",
    category: "electricity-circuits",
    definition: {
      fa: "KCL می‌گوید مجموع جریان‌های ورودی به هر گره برابر خروجی‌هاست؛ KVL می‌گوید مجموع اختلاف ولتاژها در هر حلقهٔ بسته صفر است.",
      en: "KCL states current entering any node equals current leaving; KVL states voltage rises and drops around any closed loop sum to zero.",
    },
    related: ["Series Circuit", "Parallel Circuit", "Ohm’s Law"],
  },
  {
    term: "Capacitor",
    fa: "خازن",
    category: "electricity-circuits",
    definition: {
      fa: "قطعهٔ ذخیره‌کنندهٔ انرژی در میدان الکتریکی (با واحد فاراد F) که جلوی تغییرات ناگهانی ولتاژ را می‌گیرد، DC را مسدود می‌کند و AC را عبور می‌دهد.",
      en: "A passive component storing energy in an electric field (Farads) that resists sudden voltage changes, blocks DC, and passes AC.",
    },
    analogy: {
      fa: "مثل یک مخزن آب کوچک کنار لوله که در افت فشار ناگهانی، جریان را یکنواخت نگه می‌دارد.",
      en: "Like a small pressure accumulator tank on a water line that smooths out sudden spikes or dips.",
    },
    related: ["Decoupling Capacitor", "RC Time Constant", "Inductor"],
  },
  {
    term: "Inductor",
    fa: "سلف (سیم‌پیچ)",
    category: "electricity-circuits",
    definition: {
      fa: "سیم‌پیچی که انرژی را در میدان مغناطیسی ذخیره می‌کند (با واحد هانری H) و با تغییرات ناگهانی جریان مخالفت می‌ورزد؛ قلب مبدل‌های Buck/Boost.",
      en: "A coil storing energy in a magnetic field (Henries) that opposes sudden current changes—essential to switching regulators and filters.",
    },
    analogy: {
      fa: "مثل چرخ طیار سنگین: سخت راه می‌افتد و وقتی چرخید، نمی‌خواهد ناگهانی بایستد.",
      en: "Like a heavy flywheel—hard to spin up instantly, and equally resistant to stopping suddenly.",
    },
    related: ["Capacitor", "Buck Converter", "Flyback Diode", "Impedance"],
  },
  {
    term: "Impedance",
    fa: "امپدانس (Z)",
    category: "electricity-circuits",
    definition: {
      fa: "تعمیم مقاومت به مدارهای AC که هم مقاومت خالص (R) و هم واکنش وابسته به فرکانس خازن و سلف (راکتانس) را شامل می‌شود.",
      en: "Total opposition to AC current combining pure resistance with frequency-dependent capacitive and inductive reactance (Ohms).",
    },
    spotlight: "niche",
    related: ["Resistance", "Capacitor", "Inductor", "AC vs DC"],
  },
  {
    term: "RC Time Constant",
    fa: "ثابت زمانی RC (τ = R × C)",
    category: "electricity-circuits",
    definition: {
      fa: "مدت‌زمانی که خازن از طریق مقاومت تا ۶۳٫۲٪ ولتاژ نهایی شارژ می‌شود؛ پایهٔ فیلترهای پایین‌گذر و حذف پرش کلید (Debounce).",
      en: "Time τ = R × C for a capacitor to charge to 63.2% of supply voltage—governs low-pass filters and switch debouncing.",
    },
    spotlight: "niche",
    related: ["Capacitor", "Resistance", "Schmitt Trigger"],
  },
  {
    term: "Pull-Up Resistor",
    fa: "مقاومت بالاکش (Pull-Up)",
    category: "electricity-circuits",
    definition: {
      fa: "مقاومت (معمولاً ۱۰kΩ) میان پایهٔ ورودی دیجیتال و Vcc که وقتی کلید باز است از شناور شدن (Floating) و خوانش نویز تصادفی جلوگیری می‌کند.",
      en: "A resistor tying a digital input to Vcc so an open switch reads a clean HIGH instead of floating unpredictably on ambient noise.",
    },
    inConversation: {
      fa: "«پایهٔ دکمه بدون Pull-Up مدام صفر و یک تصادفی می‌خواند؛ یا مقاومت ۱۰ کیلواهم بگذار یا Pull-Up داخلی MCU را روشن کن.»",
      en: "“Without a pull-up resistor the button pin floats randomly—enable the MCU’s internal pull-up.”",
    },
    related: ["GPIO", "I2C", "Open Circuit"],
  },
  {
    term: "Decoupling Capacitor",
    fa: "خازن دیکاپلینگ (بای‌پس)",
    category: "electricity-circuits",
    definition: {
      fa: "خازن سرامیکی کوچک (معمولاً ۱۰۰nF) درست کنار پایهٔ تغذیهٔ هر آی‌سی که نیازهای جریان لحظه‌ای در مقیاس نانوثانیه را تأمین و نویز تغذیه را حذف می‌کند.",
      en: "A small ceramic capacitor (typically 100 nF) placed right at an IC’s power pins to supply nanosecond current bursts and suppress supply noise.",
    },
    spotlight: "niche",
    related: ["Capacitor", "PCB (Printed Circuit Board)", "Ground Plane"],
  },
  {
    term: "Diode",
    fa: "دیود",
    category: "electronics-pcb",
    definition: {
      fa: "قطعهٔ نیمه‌هادی یک‌طرفه که جریان را فقط از آند به کاتد عبور می‌دهد (با افت حدود ۰٫۷V در سیلیکون) و مسیر معکوس را می‌بندد.",
      en: "A semiconductor one-way valve allowing current from anode to cathode (with ~0.7 V silicon drop) while blocking reverse flow.",
    },
    analogy: {
      fa: "مثل شیر یک‌طرفهٔ لولهٔ آب که اجازهٔ برگشت نمی‌دهد.",
      en: "Like a mechanical check valve that lets water pass forward and slams shut against backflow.",
    },
    related: ["LED (Light-Emitting Diode)", "Zener Diode", "Flyback Diode", "Rectifier"],
  },
  {
    term: "LED (Light-Emitting Diode)",
    fa: "دیود نورانی (LED)",
    category: "electronics-pcb",
    definition: {
      fa: "دیودی که با عبور جریان مستقیم نور ساطع می‌کند و همیشه نیازمند مقاومت یا درایور محدودکنندهٔ جریان است تا نسوزد.",
      en: "A diode that emits light under forward current—always paired with a series resistor or constant-current driver to avoid burnout.",
    },
    related: ["Diode", "Ohm’s Law", "PWM (Pulse-Width Modulation)"],
  },
  {
    term: "Zener Diode",
    fa: "دیود زنر",
    category: "electronics-pcb",
    definition: {
      fa: "دیود تخصصی طراحی‌شده برای کار در شکست معکوس جهت تثبیت یک ولتاژ مرجع ثابت یا محافظت پایه در برابر ولتاژ اضافه.",
      en: "A diode engineered to conduct safely in reverse breakdown at a precise voltage for clamping or simple voltage references.",
    },
    spotlight: "niche",
    related: ["Diode", "Linear Regulator (LDO)", "ESD (Electrostatic Discharge)"],
  },
  {
    term: "Flyback Diode",
    fa: "دیود هرزگرد (فلایبک)",
    category: "electronics-pcb",
    definition: {
      fa: "دیود نصب‌شده موازی و معکوس دو سر موتور یا رله که هنگام قطع ناگهانی جریان، اسپایک ولتاژ صدها ولتی سلف را بی‌خطر تخلیه کرده و ترانزیستور را نجات می‌دهد.",
      en: "A reverse-biased diode across an inductive load (relay/motor) providing a safe recirculation path for high-voltage inductive kickback.",
    },
    spotlight: "niche",
    related: ["Diode", "Inductor", "MOSFET", "Back-EMF"],
  },
  {
    term: "Transistor (BJT)",
    fa: "ترانزیستور دوقطبی (BJT)",
    category: "electronics-pcb",
    definition: {
      fa: "قطعهٔ سه‌پایهٔ کنترل‌شونده با جریانِ بیس که مثل کلید الکترونیکی سریع یا تقویت‌کنندهٔ سیگنال عمل می‌کند.",
      en: "A three-terminal current-controlled semiconductor (Base, Collector, Emitter) used as an electronic switch or linear amplifier.",
    },
    related: ["MOSFET", "Op-Amp (Operational Amplifier)", "Diode"],
  },
  {
    term: "MOSFET",
    fa: "ماسفت (ترانزیستور اثر میدان)",
    category: "electronics-pcb",
    definition: {
      fa: "کلید الکترونیکی کنترل‌شونده با ولتاژِ گیت با مقاومت روشنِ بسیار ناچیز (Rds(on))؛ استاندارد طلایی در سوئیچینگ توان، موتورها و CPUها.",
      en: "Voltage-controlled transistor with ultra-low on-resistance (Rds(on))—the workhorse of power converters, motor drivers, and digital logic.",
    },
    spotlight: "niche",
    related: ["Transistor (BJT)", "H-Bridge", "Buck Converter", "Flyback Diode"],
  },
  {
    term: "Op-Amp (Operational Amplifier)",
    fa: "تقویت‌کنندهٔ عملیاتی (آپ‌امپ)",
    category: "electronics-pcb",
    definition: {
      fa: "آی‌سی تقویت‌کنندهٔ تفاضلی با بهرهٔ عظیم که با شبکهٔ بازخورد مقاومت/خازن برای تقویت سیگنال سنسورها، فیلتر فعال و بافر استفاده می‌شود.",
      en: "High-gain differential amplifier paired with negative feedback networks to amplify tiny sensor signals, buffer voltages, and build active filters.",
    },
    related: ["Comparator", "Strain Gauge / Load Cell", "ADC (Analog-to-Digital)"],
  },
  {
    term: "Comparator",
    fa: "مقایسه‌گر ولتاژ",
    category: "electronics-pcb",
    definition: {
      fa: "مداری که دو ولتاژ آنالوگ را مقایسه کرده و خروجی دیجیتال قاطع HIGH یا LOW می‌دهد (مثلاً تشخیص افت شارژ باتری زیر آستانه).",
      en: "An IC comparing two analog voltages and snapping its digital output cleanly HIGH or LOW when one crosses the threshold.",
    },
    related: ["Op-Amp (Operational Amplifier)", "Schmitt Trigger", "Voltage Divider"],
  },
  {
    term: "Schmitt Trigger",
    fa: "اشمیت تریگر (هیسترزیس)",
    category: "electronics-pcb",
    definition: {
      fa: "مقایسه‌گری با دو آستانهٔ متفاوت برای بالا و پایین رفتن (هیسترزیس) که سیگنال‌های کند یا نویزی را به موج مربعی تمیز و بدون لرزش تبدیل می‌کند.",
      en: "A comparator with built-in hysteresis (separate rising and falling thresholds) that converts noisy or slow signals into crisp digital edges.",
    },
    spotlight: "niche",
    related: ["Comparator", "RC Time Constant", "PWM (Pulse-Width Modulation)"],
  },
  {
    term: "PCB (Printed Circuit Board)",
    fa: "برد مدار چاپی (PCB)",
    category: "electronics-pcb",
    definition: {
      fa: "صفحهٔ فایبرگلاس (معمولاً FR-4) با لایه‌های مسی حک‌شده که قطعات الکترونیکی را هم از نظر مکانیکی نگه می‌دارد و هم الکتریکی متصل می‌کند.",
      en: "A laminated fiberglass (FR-4) board with etched copper layers that mechanically supports and electrically interconnects components.",
    },
    related: ["Schematic", "Trace & Via", "Ground Plane", "Gerber Files"],
  },
  {
    term: "Schematic",
    fa: "شماتیک (نقشهٔ منطقی مدار)",
    category: "electronics-pcb",
    definition: {
      fa: "نقشهٔ نمادین ارتباط الکتریکی قطعات بدون توجه به موقعیت فیزیکی واقعی آن‌ها؛ مرحلهٔ اول پیش از چیدمان PCB.",
      en: "The logical blueprint showing electrical connections via symbols before components are physically placed and routed on a PCB.",
    },
    related: ["PCB (Printed Circuit Board)", "BOM (Bill of Materials)", "Trace & Via"],
  },
  {
    term: "Trace & Via",
    fa: "مسیر مسی و سوراخ رابط (Via)",
    category: "electronics-pcb",
    definition: {
      fa: "Trace خط مسی روی یک لایهٔ PCB برای انتقال جریان یا سیگنال است و Via سوراخ متالیزه‌ای است که سیگنال را به لایهٔ دیگر برد می‌برد.",
      en: "Copper tracks carrying current/signals across a PCB layer (Traces) and plated holes connecting signals between layers (Vias).",
    },
    related: ["PCB (Printed Circuit Board)", "Ground Plane", "Current"],
  },
  {
    term: "Ground Plane",
    fa: "صفحهٔ زمین (Ground Plane)",
    category: "electronics-pcb",
    definition: {
      fa: "لایهٔ مسی یکپارچهٔ متصل به GND در PCB که کوتاه‌ترین مسیر برگشت جریان را فراهم کرده، نویز EMI را کم می‌کند و گرما را پخش می‌نماید.",
      en: "A continuous copper layer tied to GND providing low-impedance return paths, EMI shielding, and thermal spreading.",
    },
    spotlight: "niche",
    related: ["Ground (GND)", "PCB (Printed Circuit Board)", "EMI / EMC", "Decoupling Capacitor"],
  },
  {
    term: "SMD (Surface-Mount Device)",
    fa: "قطعهٔ نصب سطحی (SMD)",
    category: "electronics-pcb",
    definition: {
      fa: "قطعات الکترونیکی بسیار ریز که مستقیم روی پدهای سطح PCB لحیم می‌شوند (مثل پکیج 0603) و امکان تولید انبوه رباتیک و بردهای فشرده را می‌دهند.",
      en: "Compact components soldered directly onto surface pads without drilling through the board—enabling automated high-density manufacturing.",
    },
    related: ["Through-Hole (THT)", "Reflow Soldering", "PCB (Printed Circuit Board)"],
  },
  {
    term: "Through-Hole (THT)",
    fa: "قطعهٔ سوراخ‌نصب (THT)",
    category: "electronics-pcb",
    definition: {
      fa: "قطعات پایه‌بلندی که از سوراخ PCB رد شده و پشت برد لحیم می‌شوند؛ برای کانکتورهای تحت فشار مکانیکی و نمونه‌سازی روی بردبورد عالی‌اند.",
      en: "Components with wire leads inserted through drilled PCB holes—stronger mechanically for heavy connectors and ideal for breadboarding.",
    },
    related: ["SMD (Surface-Mount Device)", "POC / Breadboard Prototype", "PCB (Printed Circuit Board)"],
  },
  {
    term: "Gerber Files",
    fa: "فایل‌های گربر (خروجی چاپ PCB)",
    category: "electronics-pcb",
    definition: {
      fa: "مجموعه فایل‌های استاندارد صنعتی (مشابه PDF برای برد مدار چاپی) که لایه‌های مس، سوراخ‌کاری و چاپ راهنما را به کارخانهٔ ساخت PCB تحویل می‌دهد.",
      en: "The universal 2D manufacturing vector files (copper, solder mask, silkscreen, drill) sent to fabricators to produce a PCB.",
    },
    spotlight: "niche",
    related: ["PCB (Printed Circuit Board)", "Solder Mask & Silkscreen", "DFM (Design for Manufacturability)"],
  },
  {
    term: "Solder Mask & Silkscreen",
    fa: "لاک محافظ و چاپ راهنما",
    category: "electronics-pcb",
    definition: {
      fa: "Solder Mask لایهٔ رنگی عایق (معمولاً سبز) روی مس برای جلوگیری از اتصال کوتاه لحیم است؛ Silkscreen نوشته‌های سفید نام و جهت قطعات روی برد است.",
      en: "Solder mask is the protective polymer coat preventing solder bridges; silkscreen is the printed legend labeling parts and polarity.",
    },
    related: ["PCB (Printed Circuit Board)", "Gerber Files", "Reflow Soldering"],
  },
  {
    term: "Reflow Soldering",
    fa: "لحیم‌کاری بازگداز (Reflow)",
    category: "electronics-pcb",
    definition: {
      fa: "فرآیند چاپ خمیر قلع با استنسیل روی PCB، چیدن رباتیک قطعات SMD (Pick & Place) و عبور برد از کورهٔ کنترل‌شده برای ذوب هم‌زمان تمام اتصالات.",
      en: "Stenciling solder paste onto PCB pads, placing SMD parts, and passing the board through a profiled oven to melt every joint simultaneously.",
    },
    spotlight: "niche",
    related: ["SMD (Surface-Mount Device)", "PCB (Printed Circuit Board)", "CM (Contract Manufacturer)"],
  },
];
