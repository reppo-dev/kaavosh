import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Engineering Questions Track 7/8: Embedded Systems, MCUs, Buses & Sensors (15 Qs: 5 junior, 5 mid, 5 senior).
 * Consumed by: src/data/engineering/questions/index.ts
 */
export const embeddedMcuBusesSensorsQuestions: InterviewField = {
  slug: "embedded-mcu-buses-sensors",
  title: {
    fa: "سیستم‌های نهفته، میکروکنترلر، باس‌ها و سنسورها",
    en: "Embedded Systems, MCUs, Communication Buses & Sensors",
  },
  description: {
    fa: "از مقایسهٔ MCU، SoC و FPGA تا پروتکل‌های UART، SPI، I2C و CAN، وقفه، DMA، واچ‌داگ و سنسورهای IMU، انکودر و دما.",
    en: "From MCU vs. SoC vs. FPGA to UART, SPI, I2C, and CAN Bus, interrupts, DMA, watchdogs, IMUs, encoders, and temperature sensors.",
  },
  icon: "microchip",
  accent: "violet",
  questions: [
    {
      id: "eng-em-01",
      difficulty: "junior",
      tags: ["MCU", "SoC", "FPGA"],
      question: {
        fa: "تفاوت کلیدی «میکروکنترلر (MCU)»، «تراشهٔ SoC (مثل رزبری‌پای)» و «FPGA» چیست و هرکدام برای چه پروژه‌ای انتخاب می‌شوند؟",
        en: "How do a Microcontroller (MCU), a Linux SoC (like Raspberry Pi), and an FPGA differ, and when should you pick each?",
      },
      quickAnswer: {
        fa: "MCU (مثل STM32 یا ESP32) پردازنده، رم و فلش یکپارچه دارد؛ در میلی‌ثانیه بوت می‌شود، مصرفش میکروآمپری است و زمان‌بندی دقیق بلادرنگ (Real-Time) می‌دهد. SoC قدرت پردازشی بالا برای لینوکس، ویدئو و هوش مصنوعی دارد اما کند بوت می‌شود و پرمصرف است. FPGA مدار دیجیتال سخت‌افزاریِ قابل‌برنامه‌ریزی است که میلیون‌ها عملیات را واقعاً هم‌زمان با تأخیر نانوثانیه‌ای اجرا می‌کند.",
        en: "An MCU (STM32, ESP32) integrates CPU, RAM, and flash for instant boot, microamp sleep, and deterministic real-time control. An SoC runs Linux, video, and AI at higher power and slower boot. An FPGA rewires actual digital logic gates for true parallel nanosecond processing.",
      },
      steps: [
        {
          title: { fa: "چرا موتور یا ربات سریع را با لینوکس خام کنترل نمی‌کنند؟", en: "Why hard real-time loops belong on MCUs" },
          detail: {
            fa: "سیستم‌عامل لینوکس ممکن است وسط یک حلقهٔ کنترل موتور مشغول کار پس‌زمینه شود و چند میلی‌ثانیه تأخیر (Jitter) بیندازد؛ در ربات‌ها معمولاً SoC مغز بالا و MCU مسئول حلقهٔ دقیق موتور است.",
            en: "Standard Linux scheduling introduces millisecond jitter; real robots pair an SoC for vision/ROS with an MCU for deterministic motor loops.",
          },
        },
        {
          title: { fa: "کجا FPGA بی‌رقیب است؟", en: "Where FPGAs shine" },
          detail: {
            fa: "پردازش سیگنال رادار/مخابرات SDR، اسیلوسکوپ دیجیتال، دوربین‌های پرسرعت و کنترل صدها کانال هم‌زمان.",
            en: "Software-defined radio (SDR), digital oscilloscopes, high-speed vision pipelines, and ultra-low-latency multi-channel control.",
          },
        },
      ],
      followUps: [
        { fa: "چرا بسیاری از تراشه‌های مدرن (مثل STM32MP1 یا Zynq) یک هستهٔ Cortex-A لینوکسی و یک هستهٔ Cortex-M یا FPGA را داخل یک چیپ ترکیب می‌کنند؟", en: "Why do heterogeneous SoCs combine Cortex-A Linux cores with Cortex-M real-time cores on one die?" },
      ],
      vocab: ["Microcontroller (MCU)", "SoC (System on Chip)", "FPGA", "GPIO"],
    },
    {
      id: "eng-em-02",
      difficulty: "junior",
      tags: ["UART", "SPI", "I2C"],
      question: {
        fa: "تفاوت عملی سه پروتکل ارتباطی محبوب روی برد «UART»، «SPI» و «I2C» در تعداد سیم، سرعت و تعداد دستگاه‌ها چیست؟",
        en: "How do UART, SPI, and I2C compare in wire count, speed, and multi-device support on a PCB?",
      },
      quickAnswer: {
        fa: "UART دو سیم (TX/RX) بدون کلاک دارد و فقط بین دو دستگاه کار می‌کند (عالی برای دیباگ و ماژول GPS). I2C فقط ۲ سیم (SDA/SCL) با آدرس‌دهی دارد که ده سنسور را روی یک خط می‌بندد اما سرعتش متوسط (۱۰۰ تا ۴۰۰kHz) است. SPI چهار سیم (MOSI/MISO/SCK/CS) دارد، بسیار سریع (۱۰ تا ۵۰+MHz) و تمام‌دوطرفه است اما برای هر دستگاه یک خط CS جدا می‌خواهد.",
        en: "UART uses 2 wires (TX/RX), is asynchronous point-to-point (debug consoles, GPS). I2C uses 2 open-drain wires (SDA/SCL) with addresses for many sensors at moderate speeds (100–400 kHz). SPI uses 4 wires (MOSI/MISO/SCK/CS) for fast full-duplex transfers (10–50+ MHz) to displays and flash memory.",
      },
      steps: [
        {
          title: { fa: "قانون طلایی انتخاب روی PCB", en: "Quick PCB bus selection rule" },
          detail: {
            fa: "سنسورهای دما/فشار/IMU روی برد ← I2C؛ نمایشگر TFT، کارت SD یا فلش خارجی ← SPI؛ کنسول لاگ یا مودم سلولی ← UART.",
            en: "Slow board sensors → I2C; displays, SD cards, and external flash → SPI; debug logs or GPS/cellular modules → UART.",
          },
        },
        {
          title: { fa: "محدودیت فاصلهٔ هر سه پروتکل", en: "None of these three like long cables" },
          detail: {
            fa: "هر سه برای ارتباط کوتاه داخل برد (چند سانتی‌متر) طراحی شده‌اند؛ برای کابل‌های چندمتری صنعتی باید به پروتکل تفاضلی مثل RS-485 یا CAN Bus رفت.",
            en: "All three are single-ended board-level buses; for multi-meter noisy cables, step up to differential CAN Bus or RS-485.",
          },
        },
      ],
      followUps: [
        { fa: "در UART اگر نرخ باود (Baud Rate) دو طرف ۵٪ اختلاف داشته باشد چرا داده‌ها خراب می‌شوند؟", en: "Why does a >3–5% baud-rate clock mismatch corrupt UART frames?" },
      ],
      vocab: ["UART", "SPI", "I2C", "CAN Bus"],
    },
    {
      id: "eng-em-03",
      difficulty: "junior",
      tags: ["ADC", "DAC", "Resolution"],
      question: {
        fa: "«مبدل آنالوگ به دیجیتال (ADC)» چطور ولتاژ پیوسته را به عدد تبدیل می‌کند و رزولوشن ۱۲ بیتی روی مرجع ۳.۳ ولت یعنی چه دقتی؟",
        en: "How does an Analog-to-Digital Converter (ADC) digitize voltage, and what step size does a 12-bit ADC have at 3.3 V reference?",
      },
      quickAnswer: {
        fa: "ADC ولتاژ ورودی را در فواصل زمانی مشخص نمونه‌برداری کرده و به نزدیک‌ترین پلهٔ دیجیتال نگاشت می‌کند. یک ADC دوازده بیتی ۲¹² = ۴۰۹۶ سطح (۰ تا ۴۰۹۵) دارد؛ پس روی مرجع ۳.۳ ولت، هر پله (1 LSB) برابر 3.3 / 4096 ≈ 0.8 میلی‌ولت است.",
        en: "An ADC samples continuous voltage and quantizes it into discrete steps. A 12-bit ADC has 2¹² = 4,096 levels (0–4095); with a 3.3 V reference, each step (1 LSB) equals 3.3 / 4096 ≈ 0.806 mV.",
      },
      steps: [
        {
          title: { fa: "قضیهٔ نایکوئیست در نرخ نمونه‌برداری", en: "Nyquist sampling rate rule" },
          detail: {
            fa: "برای ثبت بدون خطا (بدون Aliasing) یک سیگنال با فرکانس f، نرخ نمونه‌برداری ADC باید حداقل بیش از ۲f (در عمل ۵ تا ۱۰ برابر f) باشد و پیش از ورودی فیلتر Anti-Aliasing بگذاریم.",
            en: "Sample strictly faster than 2× the highest signal frequency (5–10× in practice) behind an RC anti-aliasing filter.",
          },
        },
        {
          title: { fa: "تفاوت با DAC", en: "Contrast with DAC" },
          detail: {
            fa: "مبدل DAC مسیر برعکس را می‌رود: اعداد دیجیتال را به ولتاژ آنالوگ پیوسته (برای پخش صدا یا تولید موج مرجع) تبدیل می‌کند.",
            en: "A DAC runs the reverse path, turning digital numbers back into smooth analog voltages for audio or precision setpoints.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در عمل یک ADC دوازده بیتی داخلی MCU معمولاً «تعداد بیت مؤثر (ENOB)» حدود ۱۰ تا ۱۰.۵ بیت دارد؟", en: "Why does a built-in 12-bit MCU ADC often yield only ~10–10.5 Effective Number of Bits (ENOB)?" },
      ],
      vocab: ["ADC (Analog-to-Digital)", "DAC (Digital-to-Analog)", "Signal-to-Noise Ratio (SNR)", "Voltage Divider"],
    },
    {
      id: "eng-em-04",
      difficulty: "junior",
      tags: ["Temperature", "Thermocouple", "Thermistor"],
      question: {
        fa: "تفاوت سنسور دمای «ترمیستور (NTC)» و «ترموکوپل (Thermocouple)» چیست و چرا برای هات‌اند چاپگر یا کورهٔ ۸۰۰ درجه هرکدام جای خاص خود را دارند؟",
        en: "How do an NTC Thermistor and a Thermocouple differ, and when do you need one over the other?",
      },
      quickAnswer: {
        fa: "ترمیستور NTC مقاومتی است که با گرم شدن مقاومتش به شدت کم می‌شود—ارزان، حساس و دقیق در محدودهٔ −۴۰ تا ۲۵۰°C (عالی برای BMS باتری و هات‌اند معمولی). ترموکوپل از اتصال دو فلز غیرهمجنس ولتاژ میکروولتی (اثر سیبک) می‌سازد و دماهای فوق‌العاده بالا (تا ۱۲۰۰°C در نوع K) را تحمل می‌کند اما نیاز به تراشهٔ تقویت‌کننده و جبران اتصال سرد دارد.",
        en: "An NTC thermistor changes resistance strongly with temperature—cheap and very sensitive from −40 to ~250 °C (batteries, 3D printers). A thermocouple joins two dissimilar metals to generate microvolts (Seebeck effect) up to 1,200+ °C (Type K), requiring an amplifier and cold-junction compensation.",
      },
      steps: [
        {
          title: { fa: "خطی‌سازی ترمیستور در فریمور", en: "Linearizing NTC in firmware" },
          detail: {
            fa: "منحنی ترمیستور نمایی است؛ فریمور با فرمول Steinhart-Hart یا یک جدول Lookup ساده، عدد ADC را با دقت زیر ۰.۵ درجه به سانتی‌گراد تبدیل می‌کند.",
            en: "NTC curves are exponential; firmware converts ADC counts to °C via the Beta/Steinhart-Hart equation or a compact lookup table.",
          },
        },
        {
          title: { fa: "جبران اتصال سرد (Cold Junction Compensation)", en: "Cold Junction Compensation on thermocouples" },
          detail: {
            fa: "ترموکوپل فقط اختلاف دمای نوک داغ و محل اتصال به برد را می‌سنجد؛ بنابراین تراشه‌هایی مثل MAX31855 یک سنسور دمای داخلی برای دانستن دمای خود برد دارند.",
            en: "Thermocouples only measure temperature difference from the PCB terminal, so ICs like MAX31855 add an internal reference sensor.",
          },
        },
      ],
      followUps: [
        { fa: "سنسور پلاتینی RTD (مثل PT100) در صنایع دقیق چه مزیتی نسبت به هر دو دارد؟", en: "What advantage does a platinum RTD (PT100/PT1000) hold in precision industrial automation?" },
      ],
      vocab: ["Thermocouple vs Thermistor", "ADC (Analog-to-Digital)", "Calibration", "BMS (Battery Management System)"],
    },
    {
      id: "eng-em-05",
      difficulty: "junior",
      tags: ["Rotary Encoder", "Hall-Effect", "Sensors"],
      question: {
        fa: "«انکودر چرخشی افزایشی (Quadrature Encoder)» چطور با دو کانال A و B هم سرعت و هم جهت چرخش شفت موتور را می‌فهمد؟",
        en: "How does a Quadrature Rotary Encoder use just two channels (A and B) to detect both shaft speed and direction?",
      },
      quickAnswer: {
        fa: "دو کانال A و B موج مربعی با دقیقاً ۹۰ درجه اختلاف فاز تولید می‌کنند. وقتی شفت ساعتگرد می‌چرخد لبهٔ بالا روندهٔ A زودتر از B می‌آید و در چرخش پادساعتگرد B زودتر از A می‌آید؛ با شمارش تمام ۴ لبهٔ هر سیکل (4× Decoding)، رزولوشن چهار برابر شده و جهت بی‌درنگ مشخص می‌شود.",
        en: "Channels A and B output square waves shifted 90° out of phase. Clockwise rotation makes A lead B; counter-clockwise makes B lead A. Counting all 4 rising/falling edges per cycle (4× decoding) quadruples resolution while tracking direction instantly.",
      },
      steps: [
        {
          title: { fa: "انکودر افزایشی در برابر مطلق (Absolute)", en: "Incremental vs. Absolute encoders" },
          detail: {
            fa: "انکودر افزایشی پس از قطع برق موقعیت صفرش را فراموش می‌کند و نیاز به Homing با میکروسوئیچ یا سنسور اثر هال دارد، اما انکودر مطلق (مثل مغناطیسی AS5048A) بلافاصله پس از روشن شدن زاویهٔ دقیق را گزارش می‌دهد.",
            en: "Incremental encoders lose position on power-off and need homing; absolute magnetic/optical encoders know exact angle immediately at boot.",
          },
        },
        {
          title: { fa: "استفاده از تایمر سخت‌افزاری MCU", en: "Use the MCU's hardware encoder timer" },
          detail: {
            fa: "به‌جای خواندن پین‌ها در حلقهٔ کند یا وقفه‌های مکرر، بسیاری از میکروکنترلرها حالت سخت‌افزاری Encoder Mode دارند که بدون مصرف CPU پالس‌ها را بالا و پایین می‌شمارد.",
            en: "Hardware quadrature timer peripherals count edges automatically at MHz rates with zero CPU overhead.",
          },
        },
      ],
      followUps: [
        { fa: "مزیت انکودرهای مغناطیسی مبتنی بر اثر هال در محیط‌های گردآلود و روغنی نسبت به انکودر نوری چیست؟", en: "Why do dusty or oily industrial robots favor magnetic Hall-effect encoders over optical disks?" },
      ],
      vocab: ["Rotary Encoder", "Hall-Effect Sensor", "Microcontroller (MCU)", "Interrupt (ISR)"],
    },
    {
      id: "eng-em-06",
      difficulty: "mid",
      tags: ["Interrupt", "ISR", "Real-Time"],
      question: {
        fa: "«وقفه (Interrupt / ISR)» در سیستم نهفته چگونه کار می‌کند و چرا هرگز نباید داخل ISR از `delay()`، `printf()` یا عملیات طولانی استفاده کرد؟",
        en: "How does an Interrupt Service Routine (ISR) work, and why must you never call blocking delays, printf, or heavy math inside an ISR?",
      },
      quickAnswer: {
        fa: "وقفه به سخت‌افزار اجازه می‌دهد اجرای برنامهٔ اصلی را در لحظه متوقف کند، رویداد فوری (مثل رسیدن بایت UART یا فشردن کلید اضطراری) را ثبت کند و برگردد. چون در طول اجرای ISR وقفه‌های هم‌سطح یا پایین‌تر مسدود می‌شوند، هر کار طولانی باعث گم‌شدن داده‌های دیگر، از کار افتادن تایمرها و حتی ریست شدن Watchdog می‌شود.",
        en: "An interrupt pauses main code immediately to service an urgent hardware event (incoming byte, timer tick, limit switch). Because an active ISR blocks equal or lower-priority interrupts, slow calls like printf or delays drop packets, break timing, and trip the watchdog.",
      },
      steps: [
        {
          title: { fa: "الگوی صحیح: کوتاه و سریع + پرچم/صف", en: "Best practice: set a flag or push to a ring buffer" },
          detail: {
            fa: "درون ISR فقط بایت را در یک Ring Buffer بریزید یا یک پرچم `volatile` (یا Semaphore در RTOS) را ست کنید و پردازش سنگین را در حلقهٔ اصلی انجام دهید.",
            en: "Inside the ISR, simply copy the register into a ring buffer or set a `volatile` flag/RTOS semaphore, deferring heavy parsing to main.",
          },
        },
        {
          title: { fa: "چرا کلیدواژهٔ `volatile` حیاتی است؟", en: "Why the `volatile` keyword is mandatory" },
          detail: {
            fa: "بدون `volatile`، کامپایلر C/C++ ممکن است مقدار پرچم مشترک بین ISR و حلقهٔ اصلی را در رجیستر کش کند و هرگز متوجه تغییر آن توسط وقفه نشود!",
            en: "Without `volatile`, the compiler can optimize away repeated reads in `main()`, completely missing updates made by the ISR.",
          },
        },
      ],
      followUps: [
        { fa: "مسئلهٔ «اولویت‌بندی وقفه‌ها (Nested Interrupts)» و «تأخیر وقفه (Interrupt Latency)» چطور روی پایداری کنترلر موتور اثر می‌گذارد؟", en: "How does interrupt priority and latency affect a 20 kHz motor control loop?" },
      ],
      vocab: ["Interrupt (ISR)", "Microcontroller (MCU)", "Watchdog Timer", "DMA (Direct Memory Access)"],
    },
    {
      id: "eng-em-07",
      difficulty: "mid",
      tags: ["DMA", "Performance", "Embedded"],
      question: {
        fa: "«DMA (دسترسی مستقیم به حافظه)» چه مشکلی را در میکروکنترلرها حل می‌کند و چه کاربردهایی بدون آن عملاً غیرممکن‌اند؟",
        en: "What problem does Direct Memory Access (DMA) solve in an MCU, and what tasks become effortless with it?",
      },
      quickAnswer: {
        fa: "DMA یک کمک‌موتور سخت‌افزاری است که داده‌ها را مستقیماً بین حافظه (RAM) و پریفرال‌ها (ADC، SPI، UART، DAC) بدون دخالت هستهٔ CPU جابه‌جا می‌کند. به جای اینکه CPU هزاران بار در ثانیه با وقفه برای هر تک‌بایت بیدار شود، DMA کل بافر (مثلاً ۱۰۰۰ نمونهٔ صوتی یا یک فریم نمایشگر) را منتقل و فقط در نیمه و پایان کار یک وقفه می‌دهد.",
        en: "DMA is a dedicated hardware engine that transfers blocks of data directly between RAM and peripherals (ADC, SPI, UART, DAC) without touching the CPU. Instead of interrupting the CPU for every single byte, DMA streams entire buffers and raises just one half/complete interrupt.",
      },
      steps: [
        {
          title: { fa: "تکنیک بافر دوگانه (Double-Buffering / Ping-Pong)", en: "Ping-pong double buffering with DMA" },
          detail: {
            fa: "در پردازش صدا یا سنسور پرسرعت، در حالی که DMA نیمهٔ اول آرایه را از ADC پر می‌کند، CPU هم‌زمان روی نیمهٔ دوم فیلتر FFT اجرا می‌کند—بدون هیچ نمونهٔ ازدست‌رفته‌ای!",
            en: "While DMA fills half A of a circular buffer from the ADC, the CPU safely runs DSP/FFT on half B with zero dropped samples.",
          },
        },
        {
          title: { fa: "مصرف انرژی کمتر در دستگاه‌های باتری‌خور", en: "Lower power in battery devices" },
          detail: {
            fa: "هستهٔ CPU می‌تواند هنگام جمع‌آوری داده‌های ADC یا ارسال بسته‌های SPI در حالت خواب (Sleep) بماند و فقط پس از پر شدن بافر بیدار شود.",
            en: "The CPU core can stay in low-power sleep while DMA gathers ADC readings, waking only once per full buffer.",
          },
        },
      ],
      followUps: [
        { fa: "در میکروکنترلرهای پیشرفته با کش حافظه (مثل Cortex-M7)، چرا هنگام استفاده از DMA باید مراقب «ناسازگاری کش (Cache Coherency)» بود؟", en: "On cached MCUs like Cortex-M7, why can stale D-Cache break DMA buffers?" },
      ],
      vocab: ["DMA (Direct Memory Access)", "Interrupt (ISR)", "ADC (Analog-to-Digital)", "SPI"],
    },
    {
      id: "eng-em-08",
      difficulty: "mid",
      tags: ["Watchdog", "Reliability", "Firmware"],
      question: {
        fa: "«تایمر واچ‌داگ (Watchdog Timer)» چگونه از قفل شدن دائمی یک محصول سخت‌افزاری در میدان (Field) جلوگیری می‌کند؟",
        en: "How does a Watchdog Timer rescue an embedded product from permanent hang-ups in the field?",
      },
      quickAnswer: {
        fa: "واچ‌داگ یک تایمر شمارش معکوس مستقل سخت‌افزاری است که اگر فریمور پیش از تمام شدن زمانش آن را ریست («غذا دادن / Kick») نکند، کل میکروکنترلر را به‌صورت سخت‌افزاری ریست می‌کند. بنابراین اگر نویز EMI، باگ نادر یا قفل شدن باس I2C برنامه را در حلقهٔ بی‌نهایت گیر بیندازد، دستگاه ظرف کسری از ثانیه خودش را احیا می‌کند.",
        en: "A watchdog is an independent hardware countdown timer that triggers a hard MCU reset unless firmware periodically 'kicks' it. If an EMI glitch, rare deadlock, or hung I2C bus stalls the code, the product automatically recovers instead of freezing until someone unplugs it.",
      },
      steps: [
        {
          title: { fa: "اشتباه مهلک: غذا دادن به واچ‌داگ داخل وقفهٔ تایمر!", en: "Fatal mistake: kicking the watchdog inside a timer ISR" },
          detail: {
            fa: "اگر در یک ISR دوره‌ای واچ‌داگ را ریست کنید، حتی اگر حلقهٔ اصلی برنامه کاملاً قفل کرده باشد، وقفه همچنان به واچ‌داگ غذا می‌دهد و سیستم هرگز ریست نمی‌شود!",
            en: "If a periodic timer ISR blindly kicks the watchdog, main code can hang forever while the ISR keeps resetting the timer.",
          },
        },
        {
          title: { fa: "واچ‌داگ پنجره‌ای (Window Watchdog) و لاگ علت ریست", en: "Window watchdogs and reset-reason logging" },
          detail: {
            fa: "ثبت علت آخرین ریست (Reset Cause Register) در حافظه به تیم مهندسی می‌گوید آیا دستگاه در خانهٔ مشتری دچار ریست واچ‌داگ یا افت ولتاژ (Brownout) شده است.",
            en: "Logging the MCU's reset-cause register reveals whether field units are suffering watchdog hangs or power brownouts.",
          },
        },
      ],
      followUps: [
        { fa: "در سیستم‌های چندنخی (RTOS)، چگونه الگوی «تجمیع ضربان قلب (Task Heartbeat Supervision)» مطمئن می‌شود هیچ تسک مهمی قفل نکرده است؟", en: "In an RTOS, how does a supervisor task verify every critical thread is alive before kicking the hardware watchdog?" },
      ],
      vocab: ["Watchdog Timer", "Microcontroller (MCU)", "Interrupt (ISR)", "State Machine (FSM)"],
    },
    {
      id: "eng-em-09",
      difficulty: "mid",
      tags: ["CAN Bus", "Automotive", "Differential"],
      question: {
        fa: "چرا «CAN Bus» استاندارد طلایی شبکه‌های خودرو، رباتیک و کارخانه است و مکانیزم «داوری غیرمخرب (Non-Destructive Arbitration)» آن چطور کار می‌کند؟",
        en: "Why is CAN Bus the gold standard for cars, robots, and factories, and how does non-destructive arbitration work?",
      },
      quickAnswer: {
        fa: "CAN روی دو سیم تفاضلی (CAN_H و CAN_L) با مقاومت‌های انتهایی ۱۲۰ اهم، مقاومت فوق‌العاده‌ای در برابر نویز موتور دارد و به کنترلر مرکزی نیاز ندارد. اگر دو گره هم‌زمان پیام بفرستند، بیت غالب (۰) بر بیت مغلوب (۱) پیروز می‌شود؛ پس پیامی با شناسهٔ عددی کوچک‌تر (مثلاً فرمان ترمز ABS) بدون هیچ تأخیر یا تصادفی پیروز می‌شود و گره کم‌اولویت‌تر خودکار کنار می‌رود.",
        en: "CAN runs over a differential twisted pair (CAN_H/CAN_L) with 120 Ω terminators for superb noise immunity and no central master. If two nodes transmit simultaneously, dominant 0 bits beat recessive 1 bits—so the lowest numeric ID (e.g., ABS braking) wins immediately with zero collision loss.",
      },
      steps: [
        {
          title: { fa: "مقاومت انتهایی ۱۲۰ اهم در دو سر خط", en: "Two 120 Ω termination resistors at bus ends" },
          detail: {
            fa: "دقیقاً در دو انتهای فیزیکی خط CAN (نه روی هر گره میانی!) یک مقاومت ۱۲۰ اهم می‌گذارند تا از بازتاب موج جلوگیری شود؛ اندازهٔ مقاومت خاموش بین CAN_H و CAN_L باید دقیقاً ۶۰ اهم باشد.",
            en: "Place 120 Ω terminators at both physical ends of the trunk (never every mid-node); unpowered resistance between CAN_H and CAN_L should read 60 Ω.",
          },
        },
        {
          title: { fa: "تشخیص خطای خودکار و Bus-Off", en: "Automatic CRC, ACK, and Bus-Off confinement" },
          detail: {
            fa: "هر فریم CAN دارای CRC پانزده‌بیتی است و گره‌ای که مدام خطا تولید کند خودش را خودکار از شبکه جدا (Bus-Off) می‌کند تا بقیهٔ خودرو از کار نیفتد.",
            en: "Hardware 15-bit CRCs and error counters automatically isolate a faulty node (Bus-Off) so one broken sensor cannot crash the whole car.",
          },
        },
      ],
      followUps: [
        { fa: "CAN FD (Flexible Data-Rate) چگونه محدودیت ۸ بایت داده و ۱ مگابیت بر ثانیهٔ CAN کلاسیک را برطرف کرده است؟", en: "How does CAN FD expand payload size and data speed beyond classic 8-byte, 1 Mbps CAN?" },
      ],
      vocab: ["CAN Bus", "Impedance", "EMI / EMC", "Microcontroller (MCU)"],
    },
    {
      id: "eng-em-10",
      difficulty: "mid",
      tags: ["IMU", "Accelerometer", "Gyroscope"],
      question: {
        fa: "در یک ماژول «IMU (شتاب‌سنج + ژیروسکوپ)»، چرا نه شتاب‌سنج به تنهایی و نه ژیروسکوپ به تنهایی نمی‌تواند زاویهٔ دقیق پهپاد را محاسبه کند؟",
        en: "In an IMU, why can neither the accelerometer alone nor the gyroscope alone reliably track a drone's tilt angle?",
      },
      quickAnswer: {
        fa: "شتاب‌سنج با حس کردن بردار جاذبهٔ زمین زاویه را در بلندمدت بدون انحراف می‌دهد، اما به شدت به لرزش موتورها و شتاب حرکت خطی حساس و پرنویز است. ژیروسکوپ سرعت زاویه‌ای تمیز و سریع می‌دهد اما انتگرال‌گیری از خطای ریز آن باعث «دریفت (Drift)» تجمعی می‌شود. ترکیب آن‌ها (فیلتر مکمل یا کالمن) بهترین ویژگی هر دو را می‌گیرد!",
        en: "An accelerometer measures gravity for drift-free long-term tilt, but vibration and linear acceleration corrupt it. A gyroscope tracks fast rotation cleanly, but integrating small bias errors creates runaway drift. Sensor fusion (Complementary or Kalman filter) combines short-term gyro precision with long-term accel stability.",
      },
      steps: [
        {
          title: { fa: "فیلتر مکمل در یک خط کد", en: "The one-line Complementary Filter" },
          detail: {
            fa: "`angle = 0.98 * (angle + gyro * dt) + 0.02 * accel_angle` — در واقع فیلتر بالاگذر روی ژیروسکوپ و فیلتر پایین‌گذر روی شتاب‌سنج است.",
            en: "`angle = 0.98 * (angle + gyro * dt) + 0.02 * accel_angle` high-passes the gyro while low-passing the accelerometer.",
          },
        },
        {
          title: { fa: "چرا زاویهٔ Yaw (گردش افقی) به مگنتومتر نیاز دارد؟", en: "Why Yaw drift needs a magnetometer" },
          detail: {
            fa: "جاذبه همیشه عمودی است و نمی‌تواند چرخش افقی (Yaw) را ببیند؛ بنابراین در IMU نه-محوره یک قطب‌نمای مغناطیسی (مگنتومتر) یا GPS اضافه می‌کنند.",
            en: "Gravity is vertical and blind to horizontal heading (Yaw), so 9-DOF IMUs add a magnetometer or GPS.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در پهپادها و ربات‌ها برای نمایش جهت سه‌بعدی از «کواترنیون (Quaternion)» به‌جای زوایای اویلر استفاده می‌کنند؟ (فرار از Gimbal Lock)", en: "Why do flight controllers use Quaternions instead of Euler angles to avoid Gimbal Lock?" },
      ],
      vocab: ["IMU (Accelerometer & Gyro)", "Sensor Fusion (Kalman Filter)", "Calibration", "Signal-to-Noise Ratio (SNR)"],
    },
    {
      id: "eng-em-11",
      difficulty: "senior",
      tags: ["I2C", "Bus Lockup", "Pull-Up"],
      question: {
        fa: "یکی از معروف‌ترین باگ‌های دنیای واقعی در باس «I2C» قفل شدن خط SDA روی LOW پس از ریست شدن MCU است—چرا این اتفاق می‌افتد و چطور در فریمور آن را بازیابی می‌کنیم؟",
        en: "Why can an I2C bus lock up with SDA stuck LOW after an MCU reset, and how do you recover it in firmware?",
      },
      quickAnswer: {
        fa: "اگر میکروکنترلر دقیقاً وسط خواندن داده از یک سنسور I2C ریست شود (هنگامی که سنسور در حال کشیدن SDA به LOW برای ارسال بیت ۰ است)، سنسور همچنان منتظر پالس کلاک SCL بعدی می‌ماند و باس را رها نمی‌کند. برای بازیابی در شروع بوت، MCU پیش از فعال کردن پریفرال I2C، پایهٔ SCL را به‌صورت GPIO تا ۹ پالس کلاک می‌زند و یک شرط STOP تولید می‌کند تا سنسور آزاد شود.",
        en: "If the MCU resets mid-read while a target sensor holds SDA LOW for a 0 bit, the sensor freezes waiting for the next SCL clock. On startup—before enabling I2C hardware—bit-bang up to 9 SCL clock pulses via GPIO until SDA releases HIGH, then issue a STOP condition.",
      },
      steps: [
        {
          title: { fa: "انتخاب درست مقاومت Pull-Up روی باس I2C", en: "Sizing I2C pull-up resistors properly" },
          detail: {
            fa: "اگر مقاومت خیلی بزرگ باشد، خازن مسیر زمان خیز سیگنال (Rise Time) را از استاندارد ۴۰۰kHz کندتر می‌کند؛ اگر خیلی کوچک باشد، ترانزیستور سنسور نمی‌تواند ولتاژ را کامل زیر ۰.۴V بکشد. معمولاً ۲.۲kΩ تا ۴.۷kΩ با بررسی اسیلوسکوپ بهینه است.",
            en: "Too-high pull-ups slow rise time against bus capacitance; too-low pull-ups exceed sink current and lift VOL. Verify 2.2–4.7 kΩ with an oscilloscope.",
          },
        },
        {
          title: { fa: "قطع تغذیهٔ سنسور با ماسفت (Power Cycling)", en: "Hard recovery via load switch" },
          detail: {
            fa: "در محصولات صنعتی حیاتی، تغذیهٔ سنسورهای بدقلق را از طریق یک کلید P-MOSFET می‌دهند تا در صورت قفل کامل بتوان آن‌ها را سخت‌افزاری ریست کرد.",
            en: "Mission-critical designs gate stubborn sensors behind a load switch so firmware can power-cycle them if 9 clocks fail.",
          },
        },
      ],
      followUps: [
        { fa: "قابلیت «Clock Stretching» در I2C چیست و چرا برخی سنسورها هنگام پردازش داخلی خط SCL را پایین نگه می‌دارند؟", en: "What is I2C Clock Stretching, and what happens if a host MCU fails to support it?" },
      ],
      vocab: ["I2C", "Pull-Up Resistor", "GPIO", "Oscilloscope"],
    },
    {
      id: "eng-em-12",
      difficulty: "senior",
      tags: ["Low Power", "Sleep Modes", "IoT"],
      question: {
        fa: "در طراحی یک سنسور اینترنت اشیا (IoT) که باید ۳ سال با یک باتری سکه‌ای کار کند، چه تله‌های سخت‌افزاری و نرم‌افزاری مصرف خواب (Sleep Current) را از ۵ میکروآمپر به ۵۰۰ میکروآمپر خراب می‌کنند؟",
        en: "When engineering a coin-cell IoT sensor for 3-year battery life, what hidden leaks ruin a 5 µA sleep budget into 500 µA?",
      },
      quickAnswer: {
        fa: "تله‌های کلاسیک شامل: پین‌های GPIO شناور که بافر ورودی را در ناحیهٔ نیمه‌روشن نگه می‌دارند، جریان ساکن (Iq) بالای LDO معمولی (باید LDO نانوآمپری با Iq < 1 µA انتخاب کرد)، تقسیم‌کنندهٔ ولتاژ دائمی برای خواندن باتری (باید با ماسفت قطع شود)، نشتی جریان به داخل سنسورهای خاموش از طریق پایه‌های I2C/UART (Back-Powering) و فراموش کردن خاموش کردن ADC/دیباگر پیش از خواب.",
        en: "Classic killers include floating GPIO inputs, high quiescent-current (Iq) LDOs (pick <1 µA parts), always-on battery voltage dividers (switch them with a FET), back-powering unpowered sensors through HIGH I2C/UART pins, and leaving ADCs or debug probes active in sleep.",
      },
      steps: [
        {
          title: { fa: "اندازه‌گیری دینامیک با پروفایلر جریان", en: "Profile sleep and active bursts accurately" },
          detail: {
            fa: "مولتی‌متر معمولی نمی‌تواند پرش ناگهانی از ۳ µA در خواب به ۱۰۰ mA در لحظهٔ ارسال رادیویی را دقیق جمع بزند؛ از ابزارهایی مثل Nordic PPK2 یا SMU استفاده می‌کنیم.",
            en: "Standard multimeters miss microamp-to-100 mA radio spikes; use a wide-dynamic-range power profiler (like PPK2) to integrate true average current.",
          },
        },
        {
          title: { fa: "حالت آنالوگ برای پین‌های بدون استفاده", en: "Set unused GPIOs to Analog mode" },
          detail: {
            fa: "در میکروکنترلرهای STM32، تنظیم پین‌های بلااستفاده روی حالت Analog بافر Schmitt Trigger ورودی را کاملاً خاموش و مصرف نشتی را صفر می‌کند.",
            en: "Configuring unused MCU pins as Analog disables their digital input buffers completely, eliminating shoot-through leakage.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در باتری سکه‌ای CR2032 با مقاومت داخلی بالا، یک خازن تانتالیوم یا سرامیکی ۱۰۰µF کنار ماژول BLE از افت ولتاژ لحظهٔ ارسال جلوگیری می‌کند؟", en: "Why does a 100 µF reservoir capacitor prevent a CR2032 coin cell from browning out during BLE radio transmit bursts?" },
      ],
      vocab: ["Microcontroller (MCU)", "Linear Regulator (LDO)", "GPIO", "Battery Capacity (mAh / Wh)"],
    },
    {
      id: "eng-em-13",
      difficulty: "senior",
      tags: ["FSM", "Firmware Architecture", "Safety"],
      question: {
        fa: "چرا «ماشین حالت متناهی (Finite State Machine / FSM)» بهترین معماری برای نوشتن فریمور ماشین‌آلات، شارژرها و ربات‌های ایمن است؟",
        en: "Why is a Finite State Machine (FSM) the cleanest architecture for writing safe, deterministic firmware for chargers, machines, and robots?",
      },
      quickAnswer: {
        fa: "یک دستگاه فیزیکی در هر لحظه فقط می‌تواند در یک حالت معتبر باشد (مثلاً IDLE، HOMING، RUNNING، FAULT) و تنها با رویدادهای مشخص و مجاز از حالتی به حالت دیگر برود. به‌جای انبوهی از پرچم‌های بولین درهم‌تنیده (`isRunning && !isError && isHomed`) که حالات ناممکن و خطرناک می‌سازند، FSM تمام گذارهای مجاز و ورود به حالت امن (Safe State) هنگام خطا را شفاف و قابل آزمون می‌کند.",
        en: "Physical hardware can only occupy one valid mode at a time (IDLE, HOMING, RUNNING, FAULT) with explicit allowed transitions. Replacing tangled boolean flags (`isRunning && !isFault`) with an FSM eliminates illegal state combinations and guarantees every fault transitions cleanly to a safe state.",
      },
      steps: [
        {
          title: { fa: "اقدامات ورود و خروج (Entry / Exit Actions)", en: "Clean Entry and Exit hooks" },
          detail: {
            fa: "با گذاشتن قطع خروجی‌های PWM و بستن رله در Entry Action حالت FAULT، مطمئن می‌شوید از هر مسیری که خطا رخ دهد سخت‌افزار بی‌درنگ ایمن می‌شود.",
            en: "Disabling PWM and opening relays inside the FAULT state's entry action guarantees hardware goes safe no matter which state failed.",
          },
        },
        {
          title: { fa: "عدم استفاده از `delay()` مسدودکننده", en: "Non-blocking timers keep the FSM responsive" },
          detail: {
            fa: "هر حالت با مقایسهٔ زمان جاری (`millis() - stateStart`) بدون قفل کردن CPU جلو می‌رود تا دکمهٔ توقف اضطراری در همان میلی‌ثانیه عمل کند.",
            en: "Non-blocking timestamp checks keep the main loop spinning smoothly so an E-stop button is caught within milliseconds.",
          },
        },
      ],
      followUps: [
        { fa: "در سیستم‌های پیچیده، «ماشین حالت سلسله‌مراتبی (HSM)» چطور از تکرار کد مدیریت خطا در تک‌تک زیرحالت‌ها جلوگیری می‌کند؟", en: "How does a Hierarchical State Machine (HSM) prevent duplicating E-stop handling across dozens of sub-states?" },
      ],
      vocab: ["State Machine (FSM)", "Watchdog Timer", "Microcontroller (MCU)", "Actuator"],
    },
    {
      id: "eng-em-14",
      difficulty: "senior",
      tags: ["Oscilloscope", "Logic Analyzer", "Debugging"],
      question: {
        fa: "در عیب‌یابی یک باگ ارتباطی SPI یا I2C روی برد واقعی، چه زمانی «لاجیك آنالایزر (Logic Analyzer)» و چه زمانی «اسیلوسکوپ (Oscilloscope)» ابزار درست است؟",
        en: "When debugging a flaky SPI or I2C link on real hardware, when do you reach for a Logic Analyzer versus an Oscilloscope?",
      },
      quickAnswer: {
        fa: "لاجیک آنالایزر (مثل Saleae) می‌تواند هم‌زمان ۸ تا ۱۶ کانال دیجیتال را برای چند ثانیه ضبط و پروتکل‌ها (بایت‌ها، آدرس‌های I2C و فریم‌های SPI) را خودکار رمزگشایی کند—عالی برای خطاهای منطقی و فریمور. اما لاجیک آنالایزر فقط ۰ و ۱ می‌بیند؛ اگر مشکل از شکل موج گردشده، نویز، افت ولتاژ، رینگینگ یا Pull-Up ضعیف باشد، فقط اسیلوسکوپ واقعیت آنالوگ سیگنال را نشان می‌دهد!",
        en: "A Logic Analyzer captures 8–16 digital lanes for seconds and decodes SPI/I2C/UART bytes automatically—ideal for protocol and firmware bugs. Yet it hides analog reality: if slow rise times, ringing, voltage sag, or weak pull-ups are to blame, only an Oscilloscope exposes the true waveform.",
      },
      steps: [
        {
          title: { fa: "قانون طلایی: اول شکل موج با اسیلوسکوپ، بعد بایت‌ها با لاجیک", en: "Golden rule: verify signal integrity first, then protocol" },
          detail: {
            fa: "اگر سنسوری گاهی پاسخ نمی‌دهد، یک نگاه ۳۰ ثانیه‌ای با اسیلوسکوپ به لبه‌های کلاک و ریل ۳.۳V می‌تواند مشکل سخت‌افزاری را درجا آشکار کند.",
            en: "When a sensor drops out intermittently, a 30-second oscilloscope check of clock edges and VCC ripple immediately separates analog faults from firmware bugs.",
          },
        },
        {
          title: { fa: "تنظیم پروب ×۱۰ و فنر زمین کوتاه", en: "Use 10× probes and short ground springs" },
          detail: {
            fa: "پروب روی حالت ×۱ خازن سنگینی (~100 pF) روی مدار می‌گذارد و گیرهٔ سوسماری بلند زمین خودش نویز رینگینگ قلابی روی اسیلوسکوپ می‌سازد.",
            en: "1× probes load fast circuits with ~100 pF, while long alligator ground clips pick up false ringing—use 10× and a short ground spring.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت اسیلوسکوپ با «تحلیلگر طیف (Spectrum Analyzer)» در تشخیص منبع نویز رادیویی EMI روی برد چیست؟", en: "How does a Spectrum Analyzer with near-field probes pinpoint the exact EMI radiator on a PCB?" },
      ],
      vocab: ["Oscilloscope", "Logic Analyzer", "Spectrum Analyzer", "SPI"],
    },
    {
      id: "eng-em-15",
      difficulty: "senior",
      tags: ["Calibration", "Sensors", "Zero/Gain"],
      question: {
        fa: "تفاوت «دقت (Accuracy)»، «تکرارپذیری (Precision)» و «کالیبراسیون دو-نقطه‌ای (Offset + Gain)» در سنسورهای مهندسی چیست؟",
        en: "What separates Accuracy from Precision in engineering sensors, and how does Two-Point Calibration correct both Offset and Gain errors?",
      },
      quickAnswer: {
        fa: "تکرارپذیری (Precision) یعنی اندازه‌گیری‌های پیاپی چقدر نزدیک به هم‌اند (پراکندگی کم)، ولی دقت (Accuracy) یعنی چقدر به مقدار واقعی استاندارد نزدیک‌اند. یک لودسل می‌تواند بسیار تکرارپذیر ولی ۵۰ گرم شیفت داشته باشد! کالیبراسیون دو-نقطه‌ای با دو مرجع معلوم (مثلاً ۰ گرم و ۱۰۰۰ گرم) خطای صفر (Offset) و خطای شیب (Gain) را دقیقاً اصلاح و در حافظهٔ فلش دستگاه ذخیره می‌کند.",
        en: "Precision means repeated readings cluster tightly together; Accuracy means they hit the true physical standard. A load cell can be ultra-precise yet shifted off zero. Two-point calibration against two known references (e.g., 0 g and 1,000 g) solves both zero offset and gain slope and stores correction constants in flash.",
      },
      steps: [
        {
          title: { fa: "چرا کالیبراسیون بدون تکرارپذیری بی‌فایده است؟", en: "You can calibrate away bias, not random noise" },
          detail: {
            fa: "خطای سیستماتیک (Offset/Gain/دما) با کالیبراسیون اصلاح می‌شود، اما نویز تصادفی و هیسترزیس مکانیکی فقط با بهبود سخت‌افزار و فیلترکردن برطرف می‌گردد.",
            en: "Calibration removes systematic bias and drift, whereas random noise or mechanical hysteresis must be fixed in hardware.",
          },
        },
        {
          title: { fa: "جبران دمایی در محصولات صنعتی", en: "Temperature compensation curves" },
          detail: {
            fa: "سنسورهای فشار و IMU با تغییر دما دچار شیفت صفر می‌شوند؛ محصولات باکیفیت در کارخانه در دو یا سه دما کالیبره می‌شوند تا در زمستان و تابستان دقیق بمانند.",
            en: "Pressure sensors and IMUs drift with ambient temperature; industrial instruments calibrate across multiple temperatures in production.",
          },
        },
      ],
      followUps: [
        { fa: "در خط تولید انبوه، چرا باید زمان تست و کالیبراسیون خودکار هر دستگاه را زیر ۳۰ ثانیه نگه داشت؟", en: "In high-volume production, why must automated calibration fixtures keep cycle time under ~30 seconds per unit?" },
      ],
      vocab: ["Calibration", "Strain Gauge / Load Cell", "IMU (Accelerometer & Gyro)", "DFT (Design for Testability)"],
    },
  ],
};
