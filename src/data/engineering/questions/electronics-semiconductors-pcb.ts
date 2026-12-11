import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Engineering Questions Track 2/8: Electronics, Semiconductors & PCB Design (15 Qs: 5 junior, 5 mid, 5 senior).
 * Consumed by: src/data/engineering/questions/index.ts
 */
export const electronicsSemiconductorsPcbQuestions: InterviewField = {
  slug: "electronics-semiconductors-pcb",
  title: {
    fa: "الکترونیک، نیمه‌رساناها و طراحی PCB",
    en: "Electronics, Semiconductors & PCB Design",
  },
  description: {
    fa: "از دیود، ترانزیستور BJT، ماسفت و آپ‌امپ تا تفاوت شماتیک و لایه‌چینی PCB، قطعات SMD، گربر و لحیم‌کاری ریفلو.",
    en: "From diodes, BJTs, MOSFETs, and op-amps to schematics, SMD vs. THT, Gerber files, ground planes, and reflow soldering.",
  },
  icon: "circuit-board",
  accent: "emerald",
  questions: [
    {
      id: "eng-ep-01",
      difficulty: "junior",
      tags: ["Diode", "Zener", "Protection"],
      question: {
        fa: "تفاوت دیود معمولی با «دیود زنر (Zener Diode)» چیست و هرکدام در چه مدارهایی به کار می‌روند؟",
        en: "How does a Zener diode differ from a regular diode, and where is each used?",
      },
      quickAnswer: {
        fa: "دیود معمولی فقط در جهت مستقیم جریان را عبور می‌دهد و در جهت معکوس آن را مسدود می‌کند (یکسوسازی و حفاظت قطب معکوس). دیود زنر طوری مهندسی شده که در بایاس معکوس دقیقاً در ولتاژ مشخصی (مثل ۵.۱ ولت) بدون آسیب هدایت کند تا ولتاژ را تثبیت یا از اسپایک محافظت کند.",
        en: "A regular diode conducts one way and blocks reverse current (rectification, reverse-polarity protection). A Zener diode is engineered to break down cleanly in reverse at a precise voltage (e.g., 5.1 V) for voltage clamping and references.",
      },
      steps: [
        {
          title: { fa: "افت ولتاژ مستقیم (Vf)", en: "Forward voltage drop (Vf)" },
          detail: {
            fa: "دیود سیلیکونی معمولی حدود ۰.۷ ولت افت دارد، در حالی که دیود شاتکی حدود ۰.۲ تا ۰.۴ ولت افت دارد و برای مدارهای کم‌تلفات بهتر است.",
            en: "Standard silicon diodes drop ~0.7 V forward, whereas Schottky diodes drop ~0.2–0.4 V for lower power loss.",
          },
        },
        {
          title: { fa: "نقش مقاومت محدودکننده با زنر", en: "Series resistor required with a Zener" },
          detail: {
            fa: "دیود زنر همیشه به مقاومت سری نیاز دارد تا جریان شکست معکوس در محدودهٔ توان مجاز قطعه بماند.",
            en: "A Zener always needs a series resistor to cap reverse current within its safe power rating.",
          },
        },
      ],
      followUps: [
        { fa: "چرا برای محافظت از پورت USB در برابر شوک استاتیکی از دیود TVS به‌جای زنر معمولی استفاده می‌کنیم؟", en: "Why do USB ports use dedicated TVS diodes instead of ordinary Zeners for ESD?" },
      ],
      vocab: ["Diode", "Zener Diode", "ESD (Electrostatic Discharge)", "Rectifier"],
    },
    {
      id: "eng-ep-02",
      difficulty: "junior",
      tags: ["BJT", "MOSFET", "Switching"],
      question: {
        fa: "تفاوت کلیدی «ترانزیستور BJT» و «ماسفت (MOSFET)» هنگام استفاده به‌عنوان کلید الکترونیکی چیست؟",
        en: "What is the key difference between a BJT and a MOSFET when used as an electronic switch?",
      },
      quickAnswer: {
        fa: "BJT با «جریان» پایهٔ بیس کنترل می‌شود و همیشه جریان بیس مصرف می‌کند، اما ماسفت با «ولتاژ» پایهٔ گیت کنترل می‌شود و در حالت پایدار عملاً جریانی از میکروکنترلر نمی‌کشد و به خاطر مقاومت روشن بسیار پایین (Rds(on)) تلفات گرمایی خیلی کمتری در جریان‌های بالا دارد.",
        en: "BJTs are current-controlled (requiring steady base current), while MOSFETs are voltage-controlled with virtually zero steady-state gate current and ultra-low on-resistance Rds(on) for cool high-current switching.",
      },
      steps: [
        {
          title: { fa: "نکتهٔ مهم: Logic-Level MOSFET", en: "Pick a Logic-Level MOSFET" },
          detail: {
            fa: "اگر گیت ماسفت را با پین ۳.۳ ولتی MCU درایو می‌کنید، باید مطمئن شوید Rds(on) در دیتاشیت برای Vgs = ۳.۳V یا ۲.۵V مشخص شده باشد، نه فقط ۱۰ ولت!",
            en: "When driving from a 3.3 V MCU pin, check that the datasheet specifies low Rds(on) at Vgs = 3.3 V—not just 10 V.",
          },
        },
        {
          title: { fa: "مقاومت Pull-Down روی گیت", en: "Gate pull-down resistor" },
          detail: {
            fa: "گیت ماسفت خازنی است؛ یک مقاومت ۱۰ تا ۱۰۰ کیلواهم بین گیت و سورس مانع روشن شدن تصادفی بار هنگام ریست بودن میکروکنترلر می‌شود.",
            en: "A 10–100 kΩ gate-to-source pull-down keeps the load safely OFF while the MCU pins float during boot.",
          },
        },
      ],
      followUps: [
        { fa: "در فرکانس PWM بالا چرا با وجود جریان DC صفرِ گیت، باز هم درایور گیت (Gate Driver) لازم می‌شود؟", en: "If a MOSFET gate draws zero DC current, why do high-frequency PWM circuits still need a gate driver?" },
      ],
      visual: "pwm-duty-cycle-signals",
      vocab: ["Transistor (BJT)", "MOSFET", "PWM (Pulse-Width Modulation)", "Pull-Up Resistor"],
    },
    {
      id: "eng-ep-03",
      difficulty: "junior",
      tags: ["Schematic", "PCB", "Workflow"],
      question: {
        fa: "تفاوت «شماتیک (Schematic)» با «طراحی برد (PCB Layout)» چیست و چرا هر دو مرحله از هم جدا هستند؟",
        en: "What is the difference between a Schematic and a PCB Layout, and why are they separate design stages?",
      },
      quickAnswer: {
        fa: "شماتیک نقشهٔ منطقی اتصال قطعات است (چه پایه‌ای به چه پایه‌ای وصل است) تا مهندس بتواند عملکرد مدار را بخواند و بررسی کند. طراحی PCB ترجمهٔ فیزیکی همان اتصالات به ابعاد واقعی قطعات (Footprint)، مسیرهای مسی، ویاها و لایه‌های برد است.",
        en: "A schematic is the logical connectivity blueprint (which pins connect to which) optimized for human understanding. PCB layout translates that netlist into real physical footprints, copper traces, vias, and board dimensions.",
      },
      steps: [
        {
          title: { fa: "نت‌لیست پل بین دو دنیا", en: "The netlist bridges both views" },
          detail: {
            fa: "نرم‌افزارهایی مثل KiCad از روی شماتیک یک Netlist می‌سازند و در بخش PCB اجازه نمی‌دهند اتصالی اشتباه کشیده شود (بررسی DRC).",
            en: "Tools like KiCad generate a netlist from the schematic so DRC rules prevent accidental shorts or missed connections in layout.",
          },
        },
        {
          title: { fa: "تست ERC قبل از PCB", en: "Run ERC before laying out copper" },
          detail: {
            fa: "اجرای بررسی خطای الکتریکی (ERC) روی شماتیک، پایه‌های بی‌پاسخ و دو خروجیِ به هم وصل‌شده را قبل از صرف ساعت‌ها زمان روی PCB شکار می‌کند.",
            en: "Running Electrical Rules Check (ERC) catches unconnected pins and conflicting outputs before you spend hours routing.",
          },
        },
      ],
      followUps: [
        { fa: "چرا انتخاب Footprint اشتباه یکی از پرهزینه‌ترین خطاهای اولین سفارش PCB است؟", en: "Why is a mismatched footprint one of the most expensive first-spin PCB mistakes?" },
      ],
      vocab: ["Schematic", "PCB (Printed Circuit Board)", "Trace & Via", "Gerber Files"],
    },
    {
      id: "eng-ep-04",
      difficulty: "junior",
      tags: ["SMD", "THT", "Assembly"],
      question: {
        fa: "تفاوت قطعات «SMD (نصب سطحی)» و «THT (سوراخ‌کاری)» چیست و امروزه کی هنوز از THT استفاده می‌کنیم؟",
        en: "How do SMD and Through-Hole (THT) components compare, and when is THT still the better choice today?",
      },
      quickAnswer: {
        fa: "قطعات SMD مستقیماً روی سطح برد لحیم می‌شوند؛ کوچک‌تر، ارزان‌تر، سریع‌تر برای مونتاژ ماشینی و از نظر فرکانس بالا بهترند. اما قطعات THT با پایه‌هایی که از سوراخ برد رد می‌شوند استحکام مکانیکی بسیار بیشتری دارند؛ بنابراین هنوز برای کانکتورهای پرکاربرد، خازن‌های بزرگ قدرت و فیوزها استفاده می‌شوند.",
        en: "SMD parts solder directly to surface pads—they are smaller, cheaper, faster for pick-and-place machines, and cleaner at high frequencies. THT leads pass through plated holes for superior mechanical strength, making them ideal for heavy connectors and power parts.",
      },
      steps: [
        {
          title: { fa: "اندازه‌های رایج SMD (مثل ۰۶۰۳ و ۰۸۰۵)", en: "Common SMD package sizes (0603, 0805)" },
          detail: {
            fa: "برای نمونه‌سازی دستی، سایز ۰۸۰۵ یا ۰۶۰۳ تعادل عالی بین فضای کم و راحتی لحیم‌کاری با هویه یا هیتر است؛ زیر ۰۴۰۲ بیشتر برای تولید انبوه ماشینی است.",
            en: "For hand-prototyping, 0805 and 0603 balance compactness with easy soldering; 0402 and 0201 target automated SMT assembly.",
          },
        },
        {
          title: { fa: "اثر THT روی فضای لایه‌های داخلی", en: "THT holes consume every PCB layer" },
          detail: {
            fa: "سوراخ‌های THT از کل ضخامت برد عبور می‌کنند و در بردهای ۴ لایه مسیر لایه‌های میانی را سد می‌کنند، در حالی که SMD فقط روی سطح جا می‌گیرد.",
            en: "THT barrels punch through all layers and block internal routing, whereas SMD pads leave opposite and inner layers open.",
          },
        },
      ],
      followUps: [
        { fa: "در کارخانه اگر برد هم SMD و هم THT داشته باشد، چه هزینهٔ اضافه‌ای در مرحلهٔ مونتاژ ایجاد می‌شود؟", en: "Why does mixing THT parts onto an otherwise SMD board increase PCBA assembly cost?" },
      ],
      vocab: ["SMD (Surface-Mount Device)", "Through-Hole (THT)", "Reflow Soldering", "DFA (Design for Assembly)"],
    },
    {
      id: "eng-ep-05",
      difficulty: "junior",
      tags: ["Gerber", "Solder Mask", "Silkscreen"],
      question: {
        fa: "«فایل‌های گربر (Gerber)»، «سولدر مسک (Solder Mask)» و «سیلک‌اسکرین (Silkscreen)» در سفارش ساخت PCB هرکدام چه نقشی دارند؟",
        en: "What roles do Gerber files, Solder Mask, and Silkscreen play when ordering a PCB from a fab house?",
      },
      quickAnswer: {
        fa: "فایل‌های گربر مجموعهٔ لایه‌های تصویری استاندارد کارخانه برای تولید برد هستند (هر لایه مس، سوراخ‌کاری و پوشش فایل جدا دارد). سولدر مسک همان روکش معمولاً سبز است که از اکسیدشدن مس و پل‌زدن قلع جلوگیری می‌کند، و سیلک‌اسکرین چاپ سفید نوشته‌ها و نام قطعات (R1, C3) روی برد است.",
        en: "Gerber files are the industry-standard layer blueprints sent to the PCB fab (copper, drill, mask, outline). Solder mask is the protective polymer coat (usually green) preventing oxidation and solder bridges, while silkscreen is the printed white component labels.",
      },
      steps: [
        {
          title: { fa: "چک کردن گربرها قبل از سفارش", en: "Inspect Gerbers before ordering" },
          detail: {
            fa: "همیشه فایل‌های خروجی گربر و فایل دریل (Excellon) را در یک Gerber Viewer مستقل باز کنید تا از نبودن خطای لایهٔ برش (Edge.Cuts) مطمئن شوید.",
            en: "Always open exported Gerbers and Excellon drill files in an independent viewer to catch missing board outlines or flipped layers.",
          },
        },
        {
          title: { fa: "قانون طلایی سیلک‌اسکرین", en: "Silkscreen golden rule" },
          detail: {
            fa: "نوشته‌های سیلک‌اسکرین نباید روی پدهای لحیم بیفتند و باید علامت قطب (+، نقطهٔ پایهٔ ۱) حتی بعد از مونتاژ قطعه خوانا بماند.",
            en: "Keep silkscreen off copper pads and place pin-1 dots and polarity markers outside the part body so they stay visible after assembly.",
          },
        },
      ],
      followUps: [
        { fa: "علاوه بر گربر، برای مونتاژ خودکار کارخانه‌ای (PCBA) چه دو فایل دیگری باید بفرستیم؟ (BOM و Pick-and-Place)", en: "Besides Gerbers, what two files are required for turnkey factory PCBA assembly?" },
      ],
      vocab: ["Gerber Files", "Solder Mask & Silkscreen", "PCB (Printed Circuit Board)", "BOM (Bill of Materials)"],
    },
    {
      id: "eng-ep-06",
      difficulty: "mid",
      tags: ["Op-Amp", "Feedback", "Amplifier"],
      question: {
        fa: "دو «قانون طلایی آپ‌امپ ایده‌آل» با فیدبک منفی چیست و چطور تحلیل مدارهای تقویت‌کننده را فوق‌العاده ساده می‌کند؟",
        en: "What are the two golden rules of an ideal op-amp with negative feedback, and how do they simplify amplifier design?",
      },
      quickAnswer: {
        fa: "۱) هیچ جریانی وارد پایه‌های ورودی (+ و −) نمی‌شود (امپدانس ورودی بی‌نهایت). ۲) خروجی آپ‌امپ هر کاری لازم باشد می‌کند تا اختلاف ولتاژ دو ورودی صفر شود (V+ = V−). با همین دو اصل، بهرهٔ تقویت‌کنندهٔ غیرمعکوس فوراً Av = 1 + R2/R1 به دست می‌آید.",
        en: "1) Zero current enters either input terminal (infinite input impedance). 2) Negative feedback drives the output so both inputs sit at equal voltage (V+ = V−). From those two rules alone, non-inverting gain falls straight out as Av = 1 + R2/R1.",
      },
      steps: [
        {
          title: { fa: "بافر ولتاژ (Voltage Follower)", en: "The unity-gain buffer" },
          detail: {
            fa: "اگر خروجی را مستقیم به ورودی منفی وصل کنیم، بهره ۱ می‌شود اما یک سنسور ضعیف با امپدانس بالا می‌تواند بدون افت ولتاژ، بار یا ADC را درایو کند.",
            en: "Wiring output directly to V− gives gain = 1, isolating a delicate high-impedance sensor so it can drive an ADC cleanly.",
          },
        },
        {
          title: { fa: "محدودیت دنیای واقعی: Rail-to-Rail", en: "Real-world limit: Rail-to-Rail" },
          detail: {
            fa: "آپ‌امپ‌های قدیمی مثل LM358 نمی‌توانند خروجی را دقیقاً تا ولتاژ تغذیه بالا ببرند؛ در سیستم‌های ۳.۳ ولتی معمولاً آپ‌امپ Rail-to-Rail انتخاب می‌شود.",
            en: "Classic parts like LM358 cannot swing all the way to VCC; modern 3.3 V battery designs typically choose Rail-to-Rail I/O op-amps.",
          },
        },
      ],
      followUps: [
        { fa: "مفهوم Gain-Bandwidth Product (GBW) در انتخاب آپ‌امپ برای سیگنال‌های صوتی یا سریع چیست؟", en: "How does Gain-Bandwidth Product (GBW) limit high-gain audio or sensor amplifiers?" },
      ],
      vocab: ["Op-Amp (Operational Amplifier)", "Voltage", "ADC (Analog-to-Digital)", "Impedance"],
    },
    {
      id: "eng-ep-07",
      difficulty: "mid",
      tags: ["Comparator", "Schmitt Trigger", "Hysteresis"],
      question: {
        fa: "تفاوت «مقایسه‌کننده (Comparator)» و «اشمیت تریگر (Schmitt Trigger)» چیست و چرا هیسترزیس جلوی نوسان نویزی را می‌گیرد؟",
        en: "How does a Schmitt Trigger improve upon a plain Comparator, and why does hysteresis eliminate noisy chatter?",
      },
      quickAnswer: {
        fa: "مقایسه‌کننده یک آستانهٔ تک‌ولتاژ دارد؛ اگر سیگنال سنسور کند و نویزی از آن نقطه رد شود، خروجی ده‌ها بار تندتند ۰ و ۱ می‌شود. اشمیت تریگر با فیدبک مثبت دو آستانهٔ جدا (بالارونده و پایین‌رونده) می‌سازد تا تا وقتی سیگنال به اندازهٔ کافی تغییر نکرده، خروجی قفل بماند.",
        en: "A plain comparator switches around a single threshold, so slow noisy signals cause rapid output chatter. A Schmitt Trigger adds positive feedback to create separate upper and lower thresholds (hysteresis), keeping output transitions razor-clean.",
      },
      steps: [
        {
          title: { fa: "مثال ترموستات واقعی", en: "Real-world thermostat example" },
          detail: {
            fa: "کولر در ۲۶ درجه روشن می‌شود اما تا ۲۴ درجه خاموش نمی‌شود؛ این باند ۲ درجه‌ای همان هیسترزیس است که مانع خاموش‌وروشن شدن مداوم کمپرسور می‌شود.",
            en: "An AC turns on at 26 °C and stays on until 24 °C—that 2 °C hysteresis band prevents rapid compressor cycling.",
          },
        },
        {
          title: { fa: "چرا از آپ‌امپ به‌جای Comparator استفاده نکنیم؟", en: "Why not use a regular op-amp as a comparator?" },
          detail: {
            fa: "بیشتر آپ‌امپ‌ها در اشباع کند بازیابی می‌شوند و خروجی آن‌ها با سطح منطقی ۳.۳ ولت MCU تطابق مستقیم ندارد، در حالی که Comparatorها سریع و اغلب Open-Drain هستند.",
            en: "Op-amps recover slowly from saturation and lack logic-compatible open-drain outputs, unlike dedicated comparators.",
          },
        },
      ],
      followUps: [
        { fa: "در مدار مقایسه‌کنندهٔ خروجی Open-Drain، چه قطعه‌ای برای ایجاد سطح منطقی HIGH الزامی است؟", en: "What external component is mandatory on an open-drain comparator output to produce a HIGH logic level?" },
      ],
      vocab: ["Comparator", "Schmitt Trigger", "Op-Amp (Operational Amplifier)", "Pull-Up Resistor"],
    },
    {
      id: "eng-ep-08",
      difficulty: "mid",
      tags: ["Trace Width", "Via", "Current"],
      question: {
        fa: "عرض مسیر مسی (Trace Width) و اندازهٔ «ویا (Via)» روی PCB بر چه اساسی محاسبه می‌شوند و استاندارد ۱oz مس چه معنایی دارد؟",
        en: "How are PCB trace width and via size chosen for current capacity, and what does '1 oz copper' actually mean?",
      },
      quickAnswer: {
        fa: "«۱ اونس مس» یعنی اگر یک اونس مس را روی یک فوت مربع پخش کنیم، ضخامت آن حدود ۳۵ میکرومتر می‌شود. طبق استاندارد IPC-2152، هرچه جریان بیشتر باشد باید عرض مسیر (و ضخامت مس مثل ۲oz) را بیشتر کرد تا افزایش دمای مسیر از حد مجاز (مثلاً ۱۰ تا ۲۰ درجه) فراتر نرود.",
        en: "'1 oz copper' means 1 ounce of copper rolled across 1 square foot—about 35 µm thick. Per IPC-2152, higher current requires wider traces (or 2 oz copper) so resistive heating stays within an acceptable temperature rise (typically 10–20 °C).",
      },
      steps: [
        {
          title: { fa: "جریان ویاها محدود است", en: "Single vias carry limited current" },
          detail: {
            fa: "یک ویای استاندارد با سوراخ ۰.۳ میلی‌متر حدود ۰.۵ تا ۱ آمپر امن عبور می‌دهد؛ برای مسیر ۳ تا ۵ آمپری باید چند ویای موازی (Via Stitching) گذاشت.",
            en: "A standard 0.3 mm drill via safely carries ~0.5–1 A; for 3–5 A rails, place an array of parallel vias.",
          },
        },
        {
          title: { fa: "تفاوت لایهٔ بیرونی و درونی", en: "Outer vs. inner layer cooling" },
          detail: {
            fa: "مسیرهای لایهٔ داخلی در میان فایبرگلاس FR-4 محبوس‌اند و گرما را سخت‌تر دفع می‌کنند؛ بنابراین برای همان جریان به عرض تقریباً دو برابر لایهٔ بیرونی نیاز دارند.",
            en: "Internal traces trapped inside FR-4 cool more slowly, requiring roughly double the width of outer-layer traces for the same temperature rise.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در مسیرهای قدرت خیلی سنگین، گاهی سولدر مسک روی مسیر را باز می‌گذارند و روی آن قلع می‌کشند؟", en: "Why do high-current boards sometimes expose solder mask over power traces for tinning?" },
      ],
      vocab: ["Trace & Via", "PCB (Printed Circuit Board)", "Solder Mask & Silkscreen", "Electrical Power (Watt)"],
    },
    {
      id: "eng-ep-09",
      difficulty: "mid",
      tags: ["Reflow Soldering", "Stencil", "Assembly"],
      question: {
        fa: "«لحیم‌کاری ریفلو (Reflow Soldering)» چگونه انجام می‌شود و چرا پروفیل دمایی کوره در کیفیت اتصالات تعیین‌کننده است؟",
        en: "How does Reflow Soldering work, and why is the oven temperature profile critical to solder joint reliability?",
      },
      quickAnswer: {
        fa: "ابتدا خمیر قلع با استنسیل فولادی روی پدها کشیده و قطعات SMD روی آن چیده می‌شوند. سپس برد از چهار ناحیهٔ دمایی می‌گذرد: پیش‌گرم، خیساندن (فعال‌سازی فلاکس)، قلهٔ ذوب (حدود ۲۴۵°C برای قلع بدون سرب) و سردشدن کنترل‌شده تا قلع بدون شوک حرارتی یا ترک منجمد شود.",
        en: "Solder paste is stenciled onto pads, SMD parts are placed, and the board moves through four thermal zones: preheat, soak (flux activation), peak reflow (~245 °C for lead-free SAC305), and controlled cooling to form strong, crack-free joints.",
      },
      steps: [
        {
          title: { fa: "خطای سنگ‌قبر (Tombstoning)", en: "Preventing tombstoning" },
          detail: {
            fa: "اگر یک پد مقاومت کوچک به صفحهٔ مسی بزرگ وصل باشد دیرتر ذوب می‌شود و کشش سطحی پد دیگر، قطعه را عمودی بلند می‌کند؛ اتصال Thermal Relief این خطا را حل می‌کند.",
            en: "If one pad connects directly to a huge copper pour, uneven melting stands small passives upright; thermal relief spokes prevent this.",
          },
        },
        {
          title: { fa: "رطوبت قطعات (MSL)", en: "Moisture Sensitivity Level (MSL)" },
          detail: {
            fa: "آی‌سی‌های حساس به رطوبت اگر پیش از ریفلو خشک (Bake) نشوند، بخار آب داخل پکیج در ۲۴۵ درجه منبسط شده و بدنه را می‌ترکاند (اثر پاپ‌کورن).",
            en: "Moisture-sensitive ICs left out of dry bags can popcorning-crack as trapped steam expands violently at peak reflow.",
          },
        },
      ],
      followUps: [
        { fa: "چرا قلع بدون سرب (RoHS / SAC305) دمای ذوب بالاتری نسبت به قلع سربی قدیمی دارد؟", en: "Why does RoHS lead-free solder (SAC305) require higher peak temperatures than classic 63/37 tin-lead?" },
      ],
      vocab: ["Reflow Soldering", "SMD (Surface-Mount Device)", "RoHS Compliance", "Yield Rate (FPY)"],
    },
    {
      id: "eng-ep-10",
      difficulty: "mid",
      tags: ["4-Layer PCB", "Ground Plane", "Stackup"],
      question: {
        fa: "چه زمانی ارتقا از PCB «۲ لایه» به «۴ لایه» از نظر فنی و اقتصادی کاملاً منطقی است؟",
        en: "When does upgrading from a 2-layer PCB to a 4-layer stackup make complete technical and economic sense?",
      },
      quickAnswer: {
        fa: "هرگاه مدار دارای سیگنال‌های سریع (USB، اترنت، وای‌فای/بلوتوث)، میکروکنترلر پرپایه، مبدل سوئیچینگ پرجریان یا نیاز به عبور از تست EMC باشد، برد ۴ لایه (با چیدمان Signal–GND–PWR/GND–Signal) صفحهٔ زمین یکپارچه می‌دهد و ساعت‌ها زمان عیب‌یابی نویز را حذف می‌کند.",
        en: "Whenever a design has high-speed buses (USB, Wi-Fi/BLE, Ethernet), dense MCUs, switching supplies, or EMC certification goals, a 4-layer stackup (Signal–GND–PWR/GND–Signal) provides an unbroken ground plane and saves weeks of noise debugging.",
      },
      steps: [
        {
          title: { fa: "کاهش شدید تشعشع EMI", en: "Dramatic EMI reduction" },
          detail: {
            fa: "چون صفحهٔ زمین فقط ۰.۲ میلی‌متر زیر لایهٔ سیگنال قرار دارد، مساحت حلقهٔ جریان بازگشت به حداقل می‌رسد و برد مانند آنتن نویز پخش نمی‌کند.",
            en: "Placing the solid ground plane just ~0.2 mm beneath the signal layer shrinks return loop area and slashes radiated emissions.",
          },
        },
        {
          title: { fa: "هزینهٔ تولید امروزی", en: "Modern fab economics" },
          detail: {
            fa: "اختلاف قیمت ۴ لایه نسبت به ۲ لایه امروز بسیار کم شده و اغلب خیلی ارزان‌تر از یک بار رد شدن در آزمایشگاه FCC/CE است.",
            en: "Today's price gap between 2-layer and 4-layer prototypes is tiny compared to a single failed EMC pre-compliance test.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در برد ۴ لایه بهتر است هر دو لایهٔ داخلی را زمین (Signal–GND–GND–Signal) گذاشت و تغذیه را موضعی روت کرد؟", en: "Why do many modern EMC engineers prefer Signal–GND–GND–Signal over Signal–GND–PWR–Signal?" },
      ],
      vocab: ["Ground Plane", "PCB (Printed Circuit Board)", "EMI / EMC", "FCC / CE Certification"],
    },
    {
      id: "eng-ep-11",
      difficulty: "senior",
      tags: ["MOSFET", "Switching Loss", "Miller Plateau"],
      question: {
        fa: "چرا یک ماسفت در مدار PWM با اینکه مقاومت روشن بسیار کمی دارد، در فرکانس‌های بالا به شدت داغ می‌شود؟",
        en: "Why can a MOSFET with ultra-low Rds(on) still overheat badly in a high-frequency PWM circuit?",
      },
      quickAnswer: {
        fa: "تلفات ماسفت دو بخش است: تلفات هدایت (I² × Rds(on)) و تلفات سوئیچینگ. در لحظهٔ گذار بین روشن و خاموش، ولتاژ و جریان هم‌زمان بزرگ‌اند؛ اگر شارژ گیت (Qg) زیاد و جریان درایور کم باشد، ماسفت زمان طولانی‌تری در ناحیهٔ خطی (پلاتوی میلر) می‌ماند و در هر سیکل PWM گرما تولید می‌کند.",
        en: "MOSFET loss splits into conduction loss (I² × Rds(on)) and switching loss. During transitions, high voltage and high current overlap; a high gate charge (Qg) paired with a weak driver stalls in the Miller plateau and generates heat every PWM cycle.",
      },
      steps: [
        {
          title: { fa: "توازن بین Rds(on) و Qg", en: "The Rds(on) vs. Qg trade-off" },
          detail: {
            fa: "تراشه‌های ماسفت بزرگ‌تر مقاومت روشن کمتری دارند ولی خازن گیت (Qg) بالاتری دارند؛ در فرکانس‌های چندصد کیلوهرتز، ماسفت کمی کوچک‌تر با Qg پایین‌تر اغلب خنک‌تر کار می‌کند.",
            en: "Bigger silicon dies cut Rds(on) at the cost of higher Qg; at hundreds of kHz, a smaller low-Qg FET often runs cooler overall.",
          },
        },
        {
          title: { fa: "مقاومت گیت و رینگینگ EMI", en: "Gate resistor vs. EMI ringing" },
          detail: {
            fa: "سوئیچینگ بیش از حد سریع هم باعث نوسان (Ringing) و نویز EMI می‌شود؛ مهندس با مقاومت گیت کوچک (مثلاً ۴.۷ تا ۲۲ اهم) تعادل بین گرما و نویز را تنظیم می‌کند.",
            en: "Switching too fast excites parasitic ringing and EMI; a small gate resistor (4.7–22 Ω) tunes the sweet spot between heat and noise.",
          },
        },
      ],
      followUps: [
        { fa: "در پل H برای درایو ماسفت بالایی (High-Side N-MOSFET) چرا به مدار Bootstrap نیاز داریم؟", en: "Why does driving a high-side N-channel MOSFET in an H-bridge require a bootstrap circuit?" },
      ],
      visual: "pwm-duty-cycle-signals",
      vocab: ["MOSFET", "PWM (Pulse-Width Modulation)", "H-Bridge", "EMI / EMC"],
    },
    {
      id: "eng-ep-12",
      difficulty: "senior",
      tags: ["Op-Amp", "Instrumentation", "CMRR"],
      question: {
        fa: "برای تقویت سیگنال بسیار ریز یک «استرین‌گیج / لودسل» (در حد چند میلی‌ولت) در محیط صنعتی پرنویز، چرا به «تقویت‌کنندهٔ ابزار دقیق (Instrumentation Amplifier)» نیاز است؟",
        en: "Why do millivolt strain-gauge/load-cell signals in noisy factories require an Instrumentation Amplifier instead of a single op-amp?",
      },
      quickAnswer: {
        fa: "سیگنال لودسل تفاضلی و بسیار کوچک است در حالی که هر دو سیم آن نویز مشترک بزرگی از محیط می‌گیرند. تقویت‌کنندهٔ ابزار دقیق با دو بافر ورودی امپدانس‌بالا و نسبت رد سیگنال مشترک (CMRR) بسیار بالا (بالای ۱۰۰dB)، نویز مشترک را حذف و فقط اختلاف واقعی دو سیم را تقویت می‌کند.",
        en: "A load cell outputs tiny millivolt differences riding on large common-mode noise. An instrumentation amplifier provides matched ultra-high input impedance and >100 dB CMRR, rejecting shared interference while cleanly amplifying only the true differential signal.",
      },
      steps: [
        {
          title: { fa: "چرا تفاضلی تک‌آپ‌امپی کافی نیست؟", en: "Why a single-op-amp diff amp falls short" },
          detail: {
            fa: "در مدار تفاضلی با یک آپ‌امپ، مقاومت‌های ورودی بار روی پل لودسل می‌گذارند و حتی ۱٪ خطای مقاومت، CMRR را به شدت خراب می‌کند.",
            en: "A basic single-op-amp difference circuit loads the sensor bridge, and even 1% resistor mismatch ruins common-mode rejection.",
          },
        },
        {
          title: { fa: "تکمیل زنجیره با ADC با رزولوشن بالا", en: "Pairing with a 24-bit Sigma-Delta ADC" },
          detail: {
            fa: "در ترازوهای دیجیتال (مثل تراشهٔ HX711)، تقویت‌کنندهٔ کم‌نویز با ADC بیست‌وچهار بیتی سیگما-دلتا ترکیب می‌شود تا تغییرات میکروولتی خوانده شود.",
            en: "Digital scales pair a low-noise PGA with a 24-bit Sigma-Delta ADC (e.g., HX711) to resolve microvolt bridge changes.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در سیم‌کشی سنسورهای دقیق از کابل زوج به‌هم‌تابیدهٔ شیلددار (Shielded Twisted Pair) استفاده می‌کنند؟", en: "Why are precision differential sensors routed over shielded twisted-pair cable?" },
      ],
      vocab: ["Op-Amp (Operational Amplifier)", "Strain Gauge / Load Cell", "Signal-to-Noise Ratio (SNR)", "ADC (Analog-to-Digital)"],
    },
    {
      id: "eng-ep-13",
      difficulty: "senior",
      tags: ["ESD", "TVS", "Protection"],
      question: {
        fa: "در طراحی پورت‌های بیرونی (مثل USB-C یا دکمه‌های روی بدنه)، چطور برد را در برابر «تخلیهٔ الکترواستاتیکی (ESD)» ۸ تا ۱۵ کیلوولت محافظت می‌کنیم؟",
        en: "How do you protect exposed external ports like USB-C against 8–15 kV Electrostatic Discharge (ESD) strikes?",
      },
      quickAnswer: {
        fa: "یک دیود TVS کم‌خازن را درست چسبیده به کانکتور بیرونی (پیش از آنکه مسیر وارد آی‌سی شود) و با کوتاه‌ترین ویا به صفحهٔ زمین قرار می‌دهیم. در زمان پیکوثانیه‌ای برخورد شوک، TVS ولتاژ را به سطح امن کلمپ کرده و جریان را مستقیماً به زمین بدنه منحرف می‌کند.",
        en: "Place a low-capacitance TVS diode array directly at the connector entry—before traces reach the IC—with ultra-short vias to ground. In picoseconds, the TVS clamps the surge and shunts energy straight into chassis ground.",
      },
      steps: [
        {
          title: { fa: "خازن پارازیتی TVS در خطوط سریع", en: "Keep TVS capacitance tiny on high-speed lines" },
          detail: {
            fa: "برای خطوط USB 3.0 یا HDMI باید TVS با خازن زیر ۰.۵ پیکوفاراد انتخاب کرد، وگرنه لبه‌های سیگنال را گرد و ارتباط را قطع می‌کند.",
            en: "High-speed USB 3.0 or HDMI lanes require <0.5 pF TVS diodes so signal edges aren't rounded off.",
          },
        },
        {
          title: { fa: "قانون چیدمان: کانکتور ← TVS ← آی‌سی", en: "Routing rule: Connector → TVS → IC" },
          detail: {
            fa: "مسیر باید از روی پد TVS عبور کند (Flow-through)، نه اینکه TVS روی یک شاخهٔ فرعی (Stub) قرار بگیرد، چون اندوکتانس شاخهٔ فرعی جلوی عملکرد سریع آن را می‌گیرد.",
            en: "Route straight through the TVS pads rather than hanging it off a stub whose inductance delays clamping.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت تست ESD تماسی (Contact Discharge) و هوایی (Air Discharge) در استاندارد IEC 61000-4-2 چیست؟", en: "How do Contact Discharge and Air Discharge differ in IEC 61000-4-2 ESD compliance testing?" },
      ],
      vocab: ["ESD (Electrostatic Discharge)", "Diode", "Ground Plane", "FCC / CE Certification"],
    },
    {
      id: "eng-ep-14",
      difficulty: "senior",
      tags: ["Differential Pair", "High-Speed PCB", "Skew"],
      question: {
        fa: "در طراحی مسیرهای تفاضلی سریع (مثل USB، CAN یا اترنت)، چرا «تطبیق طول (Length Matching)» و «امپدانس تفاضلی» مهم است؟",
        en: "When routing high-speed differential pairs (USB, CAN, Ethernet), why do differential impedance and length matching matter?",
      },
      quickAnswer: {
        fa: "در سیگنال تفاضلی، دو خط D+ و D− سیگنال قرینه حمل می‌کنند تا نویز محیط به هر دو یکسان اثر بگذارد و در گیرنده حذف شود. اگر طول دو خط اختلاف زیادی داشته باشد (Intra-Pair Skew)، لبه‌های آن‌ها هم‌زمان نمی‌رسند، حاشیهٔ زمانی (Eye Diagram) بسته می‌شود و نویز تشعشعی بالا می‌رود.",
        en: "Differential lanes carry opposite signals so external noise hits both equally and cancels at the receiver. Excessive intra-pair length skew misaligns edges, converts differential energy into common-mode EMI, and closes the receiver eye diagram.",
      },
      steps: [
        {
          title: { fa: "هم‌مسیر نگه داشتن زوج و پرهیز از شکاف زمین", en: "Keep the pair coupled over solid ground" },
          detail: {
            fa: "دو مسیر باید با فاصلهٔ ثابت کنار هم و روی یک صفحهٔ مرجع پیوسته حرکت کنند؛ هرگاه ویا می‌زنند باید ویاهای دو خط قرینه و همراه ویاهای زمین نزدیک باشند.",
            en: "Keep constant spacing over an unbroken reference plane, and place symmetric vias paired with nearby return ground vias.",
          },
        },
        {
          title: { fa: "دقت تطبیق طول متناسب با سرعت", en: "Match tolerance to bus speed" },
          detail: {
            fa: "در CAN Bus کم‌سرعت چند میلی‌متر اختلاف مهم نیست، ولی در USB 2.0 High-Speed یا DDR باید تطبیق طول زیر یک میلی‌متر با پیچ‌وخم (Serpentine) رعایت شود.",
            en: "Slow CAN tolerates millimeters of skew, whereas USB High-Speed and DDR require sub-millimeter serpentine tuning.",
          },
        },
      ],
      followUps: [
        { fa: "در اسیلوسکوپ یا تحلیلگر سیگنال، «نمودار چشم (Eye Diagram)» چه چیزی را دربارهٔ سلامت لینک نشان می‌دهد؟", en: "What does an oscilloscope Eye Diagram reveal about a high-speed digital link?" },
      ],
      vocab: ["Trace & Via", "Impedance", "Ground Plane", "CAN Bus"],
    },
    {
      id: "eng-ep-15",
      difficulty: "senior",
      tags: ["DFT", "Test Points", "PCBA"],
      question: {
        fa: "«طراحی برای آزمون‌پذیری (DFT)» روی PCB شامل چه تصمیماتی است و چرا در تولید انبوه هزاران دلار صرفه‌جویی می‌کند؟",
        en: "What concrete PCB decisions make up Design for Testability (DFT), and why does it save thousands in production?",
      },
      quickAnswer: {
        fa: "DFT یعنی پیش از تولید، نقاط تست (Test Points) روی ریل‌های تغذیه، کلاک، UART و پایه‌های برنامه‌ریزی روی یک سمت برد قرار گیرد تا در خط تولید برد روی جیگ سوزنی (Bed-of-Nails) بنشیند و ظرف ۱۰ ثانیه به‌صورت خودکار برنامه‌ریزی و تست سلامت شود.",
        en: "DFT adds accessible test pads on power rails, programming headers, and key signals on one board side so factory bed-of-nails fixtures can flash firmware and verify every unit automatically in seconds.",
      },
      steps: [
        {
          title: { fa: "جامپرهای ۰ اهم برای جداسازی زیرسیستم‌ها", en: "0-ohm isolation jumpers for bring-up" },
          detail: {
            fa: "گذاشتن مقاومت ۰ اهم روی خروجی هر رگولاتور تغذیه در نمونهٔ EVT اجازه می‌دهد ابتدا بخش تغذیه را بدون اتصال به MCU گران‌قیمت تست کنید.",
            en: "Placing 0 Ω jumpers on regulator outputs in EVT prototypes lets you verify power rails before energizing expensive MCUs.",
          },
        },
        {
          title: { fa: "فیدوشال (Fiducial) و استاندارد تست ICT", en: "Fiducials and ICT fixture spacing" },
          detail: {
            fa: "نشانگرهای نوری فیدوشال برای تراز دقیق دستگاه مونتاژ و فاصلهٔ استاندارد نقاط تست از لبهٔ برد نرخ خطای تولید (FPY) را به شدت بهبود می‌دهد.",
            en: "Optical fiducial marks for pick-and-place alignment plus standard test-pad clearances dramatically boost first-pass yield.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت تست AOI (بازرسی نوری خودکار)، X-Ray (برای BGA) و FCT (تست عملکردی) در کارخانهٔ PCBA چیست؟", en: "How do AOI, X-ray inspection, and FCT work together on a PCBA factory line?" },
      ],
      visual: "hardware-evt-dvt-pvt-pipeline",
      vocab: ["DFT (Design for Testability)", "Jig & Fixture", "Yield Rate (FPY)", "EVT (Engineering Validation)"],
    },
  ],
};
