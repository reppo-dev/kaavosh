import type { InterviewField } from "../schema";

/**
 * DATA FILE — Curated bilingual Embedded Systems, Firmware & IoT interview questions (10 questions).
 * Consumed by: /interview hub, /interview/embedded-iot page.
 */
export const embeddedIotInterview: InterviewField = {
  slug: "embedded-iot",
  icon: "circuit-board",
  accent: "amber",
  title: { fa: "مصاحبه سیستم‌های نهفته و IoT", en: "Embedded Systems & IoT Interview" },
  description: {
    fa: "زبان C نهفته، volatile، پروتکل‌های UART/SPI/I2C، وقفه‌های ISR و DMA، FreeRTOS و Priority Inversion، امنیت و به‌روزرسانی OTA.",
    en: "Embedded C, volatile, UART/SPI/I2C serial buses, ISRs & DMA, FreeRTOS priority inversion, Watchdog timers, MQTT, Secure Boot, and A/B OTA.",
  },
  questions: [
    {
      id: "emb-volatile-keyword-hardware-registers",
      question: {
        fa: "کلیدواژهٔ `volatile` در زبان C نهفته دقیقاً چه کاری انجام می‌دهد و چرا برای رجیسترهای سخت‌افزاری و متغیرهای مشترک با ISR ضروری است؟",
        en: "What does the `volatile` keyword do in Embedded C, and why is it mandatory for memory-mapped hardware registers and ISR-shared flags?",
      },
      difficulty: "junior",
      tags: ["embedded-c", "volatile", "compiler", "isr"],
      quickAnswer: {
        fa: "`volatile` به کامپایلر می‌گوید مقدار این متغیر ممکن است بیرون از جریان عادی کد (توسط سخت‌افزار یا وقفهٔ ISR) تغییر کند؛ بنابراین حق ندارد خواندن آن را در رجیستر CPU کش کند یا حلقهٔ انتظار را حذف کند. توجه کنید `volatile` جایگزین اتمی‌بودن (Atomicity) یا Mutex نیست.",
        en: "`volatile` tells the compiler a variable's value can change outside normal program flow (hardware registers or an ISR), forbidding caching it in a CPU register or optimizing away reads/writes. It does NOT guarantee atomicity or thread safety.",
      },
      steps: [
        {
          title: { fa: "مثال کلاسیک حذف‌شدن حلقهٔ Polling", en: "Preventing infinite-loop optimization" },
          detail: {
            fa: "اگر بدون `volatile` بنویسید `while (!uart_ready) {}`، کامپایلر با `-O2` یک‌بار `uart_ready` را می‌خواند و حلقه را به `while (true)` تبدیل می‌کند حتی وقتی ISR آن را `1` کرده است.",
            en: "Without `volatile`, `-O2` hoists `while (!uart_ready) {}` into an infinite loop even after the ISR sets `uart_ready = 1`.",
          },
        },
        {
          title: { fa: "تفاوت با Atomic", en: "Why volatile is not atomic" },
          detail: {
            fa: "روی میکروکنترلر ۸ یا ۱۶ بیتی، خواندن یک عدد ۳۲ بیتی `volatile` هنوز ممکن است وسط کار توسط وقفه قطع شود (Torn Read)؛ برای این موارد باید از عملیات اتمی یا بخش بحرانی کوتاه استفاده کرد.",
            en: "Reading a 32-bit `volatile` counter on an 8-bit MCU can still tear mid-ISR; use atomic primitives or briefly mask interrupts.",
          },
        },
      ],
      followUps: [
        { fa: "آیا `const volatile` در C نهفته کاربرد واقعی دارد؟ (مثال: رجیستر وضعیت فقط‌خواندنی سخت‌افزار)", en: "When is `const volatile` genuinely useful in firmware (e.g., read-only hardware status registers)?" },
      ],
      visual: "embedded-io",
      source: "interrupt.memfault.com",
      sources: ["https://interrupt.memfault.com/blog/"],
    },
    {
      id: "emb-uart-spi-i2c-comparison",
      question: {
        fa: "تفاوت پروتکل‌های UART، SPI و I2C از نظر تعداد سیم، سرعت، همزمانی (Clock) و پشتیبانی از چند دستگاه چیست؟",
        en: "How do UART, SPI, and I2C differ in wire count, clocking, speed, and multi-device support?",
      },
      difficulty: "junior",
      tags: ["uart", "spi", "i2c", "protocols"],
      quickAnswer: {
        fa: "UART ناهمگام و نقطه‌به‌نقطه است (۲ سیم TX/RX، نرخ Baud مشترک). SPI همگام و تمام‌دوطرفه و بسیار سریع است (۴ سیم MOSI/MISO/SCLK + یک سیم CS برای هر دستگاه). I2C همگام و نیمه‌دوطرفه است با فقط ۲ سیم مشترک (SDA/SCL با مقاومت Pull-up) که تا ده‌ها حسگر را با آدرس ۷ بیتی روی یک باس وصل می‌کند.",
        en: "UART is asynchronous point-to-point (2 wires, agreed baud rate). SPI is synchronous, full-duplex, and fastest (MOSI/MISO/SCLK plus one Chip-Select wire per peripheral). I2C is synchronous half-duplex over just 2 shared open-drain lines (SDA/SCL) supporting many addressed devices.",
      },
      steps: [
        {
          title: { fa: "معیار انتخاب در طراحی برد", en: "Choosing the right bus" },
          detail: {
            fa: "برای نمایشگر، حافظهٔ Flash یا ADC پرسرعت از SPI استفاده کنید؛ برای چند حسگر دما/شتاب‌سنج با پین محدود از I2C؛ و برای لاگ دیباگ یا اتصال به ماژول GPS/مودم از UART.",
            en: "Use SPI for displays, external flash, and high-rate ADCs; I2C when pin count is tight across multiple low-speed sensors; UART for console logs or GPS/cellular modems.",
          },
        },
      ],
      followUps: [
        { fa: "چرا خطوط I2C به مقاومت Pull-up نیاز دارند و Open-Drain چه مزیتی برای جلوگیری از اتصال کوتاه دارد؟", en: "Why does I2C require pull-up resistors and open-drain outputs?" },
      ],
      visual: "embedded-io",
      source: "docs.espressif.com",
      sources: ["https://docs.espressif.com/projects/esp-idf/en/stable/"],
    },
    {
      id: "emb-memory-layout-flash-sram-bss-data",
      question: {
        fa: "در میکروکنترلرها هرکدام از بخش‌های `.text`، `.rodata`، `.data` و `.bss` در Flash ذخیره می‌شوند یا SRAM و کد Startup پیش از `main()` چه می‌کند؟",
        en: "On a microcontroller, where do `.text`, `.rodata`, `.data`, and `.bss` live (Flash vs SRAM), and what does startup code do before `main()`?",
      },
      difficulty: "junior",
      tags: ["embedded", "linker", "flash", "sram"],
      quickAnswer: {
        fa: "`.text` (کد) و `.rodata` (ثابت‌ها) در Flash می‌مانند. `.bss` (متغیرهای سراسری بدون مقدار اولیه) فضایی در Flash نمی‌گیرد و در SRAM صفر می‌شود. `.data` (متغیرهای سراسری مقداردهی‌شده) مقدار اولیه‌اش در Flash ذخیره شده و کد Startup پیش از `main()` آن را به SRAM کپی می‌کند.",
        en: "`.text` (code) and `.rodata` (constants) stay in Flash. `.bss` (zero-initialized globals) takes zero Flash space and is zeroed in SRAM at boot. `.data` (non-zero globals) stores initial values in Flash that startup code copies into SRAM before jumping to `main()`.",
      },
      steps: [
        {
          title: { fa: "اهمیت بهینه‌سازی SRAM در مقابل Flash", en: "Why SRAM is the scarcer resource" },
          detail: {
            fa: "در میکروکنترلرها معمولاً Flash چند برابر SRAM است؛ بنابراین گذاشتن آرایه‌های ثابت بزرگ بدون `const` باعث هدررفتن دوگانهٔ هم Flash و هم SRAM می‌شود.",
            en: "Forgetting `const` on lookup tables wastes both Flash (initial image) and precious SRAM at runtime.",
          },
        },
      ],
      followUps: [
        { fa: "تداخل پشته و هیپ (Stack-Heap Collision) روی MCU بدون MMU چطور رخ می‌دهد و چرا بسیاری از استانداردهای نهفته `malloc` پویا را ممنوع می‌کنند؟", en: "Why do safety-critical embedded guidelines (MISRA C) avoid dynamic `malloc` after boot?" },
      ],
      visual: "os-memory",
      source: "interrupt.memfault.com",
      sources: ["https://interrupt.memfault.com/blog/how-to-write-linker-scripts-for-firmware"],
    },
    {
      id: "emb-isr-design-ring-buffer-deferred",
      question: {
        fa: "قوانین طلایی نوشتن یک روتین وقفه (ISR) چیست و چرا نباید داخل ISR از `printf`، `malloc` یا تاخیرهای طولانی استفاده کرد؟",
        en: "What are the golden rules for writing an Interrupt Service Routine (ISR), and why are `printf`, `malloc`, and blocking delays forbidden inside ISRs?",
      },
      difficulty: "mid",
      tags: ["isr", "interrupts", "ring-buffer", "firmware"],
      quickAnswer: {
        fa: "ISR باید کوتاه، سریع، غیرمسدودکننده و Reentrant-safe باشد: فقط پرچم سخت‌افزار را پاک کند، دادهٔ خام را در یک Ring Buffer یا صف `FromISR` بگذارد و یک تسک RTOS را بیدار کند. توابع `printf` و `malloc` غیر-Reentrant هستند، قفل می‌گیرند و باعث از دست رفتن وقفه‌های بعدی یا بن‌بست می‌شوند.",
        en: "An ISR must be tiny, non-blocking, and deterministic: clear the interrupt flag, push raw bytes into a lock-free ring buffer or `FromISR` queue, and signal a task. `printf` and `malloc` are non-reentrant and lock-heavy, risking deadlocks and missed hardware interrupts.",
      },
      steps: [
        {
          title: { fa: "الگوی Top-Half / Bottom-Half", en: "Deferred interrupt processing" },
          detail: {
            fa: "کار فوری (خواندن رجیستر UART) در ISR انجام می‌شود و کار سنگین (پارس JSON یا رمزنگاری) به تسک عادی با اولویت بالا سپرده می‌شود.",
            en: "Handle time-critical hardware reads inside the ISR (top half) and defer parsing or protocol work to a high-priority RTOS task (bottom half).",
          },
        },
      ],
      followUps: [
        { fa: "چرا در یک Ring Buffer تک‌تولیدکننده/تک‌مصرف‌کننده (SPSC) با اندیس‌های head و tail نیازی به قفل سنگین نیست؟", en: "Why can a single-producer single-consumer (SPSC) ring buffer work safely between an ISR and main task without mutexes?" },
      ],
      visual: "embedded-io",
      source: "freertos.org",
      sources: ["https://www.freertos.org/Documentation/02-Kernel/02-Kernel-features/02-Queues-mutexes-and-semaphores/01-Queues"],
    },
    {
      id: "emb-dma-direct-memory-access-cache-coherency",
      question: {
        fa: "DMA (دسترسی مستقیم به حافظه) چطور کارایی و مصرف باتری میکروکنترلر را بهبود می‌دهد و روی پردازنده‌های دارای کش (مثل Cortex-M7) چه دام مهمی دارد؟",
        en: "How does DMA improve MCU throughput and battery life, and what cache-coherency trap exists on cached MCUs like Cortex-M7?",
      },
      difficulty: "mid",
      tags: ["dma", "arm", "cache-coherency", "embedded"],
      quickAnswer: {
        fa: "DMA داده‌ها را مستقیم بین جانبی‌ها (ADC، SPI، UART) و SRAM بدون بیدارکردن CPU به ازای هر بایت جابه‌جا می‌کند و تنها هنگام نصف‌شدن یا پرشدن بافر یک وقفه می‌دهد. روی MCUهای دارای D-Cache، ممکن است CPU دادهٔ کهنهٔ کش را بخواند مگر آنکه بافر DMA را Non-Cacheable تعریف کنید یا کش را Clean/Invalidate نمایید.",
        en: "DMA transfers bulk data between peripherals (ADC, SPI, UART) and SRAM without interrupting the CPU per byte — firing interrupts only at half/full buffer so the CPU can sleep. On MCUs with a data cache (Cortex-M7), you must mark DMA buffers non-cacheable or explicitly clean/invalidate the D-Cache.",
      },
      steps: [
        {
          title: { fa: "بافر دوتایی (Double Buffering / Ping-Pong)", en: "Double buffering for continuous streams" },
          detail: {
            fa: "درحالی‌که DMA نیمهٔ دوم بافر را از سنسور پر می‌کند، CPU بدون رقابت نیمهٔ اول را پردازش می‌کند تا هیچ نمونه‌ای جا نیفتد.",
            en: "While DMA fills the second half of the buffer, the CPU processes the first half cleanly with zero dropped samples.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت Circular DMA و Normal DMA در نمونه‌برداری صوتی یا ADC چیست؟", en: "When do you configure DMA in Circular mode vs Normal one-shot mode?" },
      ],
      visual: "embedded-io",
      source: "developer.arm.com",
      sources: ["https://developer.arm.com/documentation"],
    },
    {
      id: "emb-rtos-priority-inversion-inheritance",
      question: {
        fa: "پدیدهٔ Priority Inversion در سیستم‌های RTOS (مانند ماجرای مریخ‌نورد Mars Pathfinder) چیست و Priority Inheritance چطور آن را حل می‌کند؟",
        en: "What is Priority Inversion in an RTOS (famously seen on Mars Pathfinder), and how does Priority Inheritance solve it?",
      },
      difficulty: "mid",
      tags: ["rtos", "freertos", "priority-inversion", "mutex"],
      quickAnswer: {
        fa: "زمانی رخ می‌دهد که یک تسک کم‌اولویت قفل Mutex یک منبع مشترک را نگه داشته، تسک پراولویت منتظر آن است، و در همین حین یک تسک میان‌اولویت بی‌ربط CPU را از تسک کم‌اولویت می‌گیرد و مانع آزادشدن قفل می‌شود. با Priority Inheritance، Mutex به‌طور موقت اولویت تسک کم‌اولویت را تا سطح تسک پراولویت بالا می‌برد تا سریع کارش را تمام و قفل را آزاد کند.",
        en: "Priority inversion occurs when a low-priority task holds a mutex needed by a high-priority task, while an unrelated medium-priority task preempts the low-priority holder indefinitely. Priority Inheritance temporarily boosts the mutex holder's priority to match the highest waiting task so it finishes and releases the lock promptly.",
      },
      steps: [
        {
          title: { fa: "چرا در FreeRTOS برای محافظت منبع نباید از Binary Semaphore به‌جای Mutex استفاده کرد؟", en: "Mutex vs Binary Semaphore in RTOS" },
          detail: {
            fa: "در FreeRTOS تنها Mutex از Priority Inheritance پشتیبانی می‌کند؛ Binary Semaphore صرفاً برای سیگنال‌دهی از ISR به تسک طراحی شده است.",
            en: "In FreeRTOS, only Mutexes implement priority inheritance; binary semaphores are intended for ISR-to-task signaling.",
          },
        },
      ],
      followUps: [
        { fa: "مکانیزم Priority Ceiling Protocol چه تفاوتی با Priority Inheritance دارد؟", en: "How does Priority Ceiling Protocol differ from Priority Inheritance?" },
      ],
      visual: "embedded-io",
      source: "freertos.org",
      sources: ["https://www.freertos.org/Documentation/02-Kernel/02-Kernel-features/02-Queues-mutexes-and-semaphores/04-Mutexes"],
    },
    {
      id: "emb-watchdog-timer-brownout-reliability",
      question: {
        fa: "تایمر Watchdog سخت‌افزاری چیست و چگونه از آن به‌درستی در سیستم‌های چندتسکی استفاده می‌کنید تا باگ‌های واقعی را پنهان نکند؟",
        en: "What is a hardware Watchdog Timer (WDT), and how do you 'pet' it properly in a multi-task RTOS without masking real hangs?",
      },
      difficulty: "mid",
      tags: ["watchdog", "reliability", "rtos", "firmware"],
      quickAnswer: {
        fa: "Watchdog یک تایمر شمارش معکوس مستقل سخت‌افزاری است که اگر فریم‌ور به‌موقع آن را ریست (Feed/Pet) نکند، میکروکنترلر را ریستارت می‌کند تا از قفل‌شدگی خارج شود. هرگز نباید آن را داخل یک وقفهٔ تایمر ساده ریست کرد؛ بلکه باید همهٔ تسک‌های حیاتی ضربان سلامت خود را گزارش دهند و تنها در صورت سلامت همه، یک ناظر Watchdog را ریست کند.",
        en: "A hardware Watchdog is an independent countdown timer that resets the MCU if firmware stops feeding it. Never pet it from a blind timer interrupt — instead, require every critical RTOS task to check in with a supervisor task that feeds the WDT only when all tasks are healthy.",
      },
      steps: [
        {
          title: { fa: "ثبت علت ریست (Reset Reason & Core Dump)", en: "Logging reset causes for field debugging" },
          detail: {
            fa: "پیش از ریست شدن توسط Watchdog، آخرین PC و شناسهٔ تسک قفل‌شده را در بخش No-Init SRAM ذخیره کنید تا پس از بالا آمدن به سرور تله‌متری گزارش شود.",
            en: "Capture the offending task ID and stack trace into no-init RAM before rebooting so telemetry reveals why the watchdog fired in the field.",
          },
        },
      ],
      followUps: [
        { fa: "Windowed Watchdog چه فرقی با Watchdog معمولی دارد و چه خطایی را تشخیص می‌دهد؟", en: "What extra failure mode does a Windowed Watchdog catch compared to a standard WDT?" },
      ],
      visual: "embedded-io",
      source: "interrupt.memfault.com",
      sources: ["https://interrupt.memfault.com/blog/firmware-watchdog-best-practices"],
    },
    {
      id: "iot-mqtt-qos-retained-lwt",
      question: {
        fa: "در پروتکل MQTT برای دستگاه‌های IoT، سه سطح QoS، پیام Retained و Last Will & Testament (LWT) چه کاربردی دارند؟",
        en: "In IoT messaging with MQTT, how do QoS 0/1/2, Retained messages, and Last Will & Testament (LWT) work?",
      },
      difficulty: "mid",
      tags: ["iot", "mqtt", "networking", "telemetry"],
      quickAnswer: {
        fa: "QoS 0 تحویل حداکثر یک‌بار (سریع، مناسب تله‌متری مکرر)، QoS 1 حداقل یک‌بار (مناسب فرمان‌ها با مصرف‌کنندهٔ ایدمپوتنت) و QoS 2 دقیقاً یک‌بار (سنگین‌تر). Retained آخرین وضعیت موضوع را برای مشترکین جدید نگه می‌دارد و LWT پیامی است که Broker هنگام قطع ناگهانی دستگاه (مثلاً تمام‌شدن باتری) به‌جای آن منتشر می‌کند.",
        en: "QoS 0 is fire-and-forget (telemetry), QoS 1 guarantees at-least-once delivery (commands), and QoS 2 adds a 4-way handshake for exactly-once. Retained messages serve the latest state immediately to new subscribers, and LWT lets the broker publish an 'offline' event if a device drops unexpectedly.",
      },
      steps: [
        {
          title: { fa: "مقابله با قطع شبکهٔ موبایل/وای‌فای", en: "Handling intermittent IoT connectivity" },
          detail: {
            fa: "از Persistent Session، Keep-Alive متناسب با مصرف باتری و اتصال مجدد با Exponential Backoff + Jitter استفاده کنید تا پس از قطعی سرور، صدها هزار دستگاه هم‌زمان به Broker هجوم نیاورند.",
            en: "Always add randomized exponential backoff on reconnect so a broker restart never triggers a thundering herd of 100,000 devices.",
          },
        },
      ],
      followUps: [
        { fa: "چطور احراز هویت هر دستگاه IoT را در مقیاس ده‌ها هزار دستگاه بدون اشتراک یک رمز ثابت مدیریت می‌کنید؟", en: "How do you provision per-device X.509 mTLS certificates safely at manufacturing scale?" },
      ],
      visual: "message-queue",
      source: "docs.oasis-open.org",
      sources: ["https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html"],
    },
    {
      id: "emb-secure-boot-ab-ota-rollback",
      question: {
        fa: "چطور به‌روزرسانی فریم‌ور از راه دور (OTA) را امن و ضدخرابی (Brick-Proof) طراحی می‌کنید؟",
        en: "How do you design Secure Boot and brick-proof A/B OTA firmware updates for deployed IoT devices?",
      },
      difficulty: "senior",
      tags: ["ota", "secure-boot", "iot", "security"],
      quickAnswer: {
        fa: "فلش به دو اسلات (A و B) تقسیم می‌شود: فریم‌ور جدید در اسلات غیرفعال دانلود شده، امضای دیجیتال آن (ECDSA/Ed25519) با کلید عمومی ثابت در Bootloader بررسی می‌شود و پس از ریستارت روی اسلات جدید بوت می‌شود؛ اگر نسخهٔ جدید پیش از پایان مهلت خودآزمایی تأیید سلامت (Confirm) ندهد، Bootloader خودکار به اسلات سالم قبلی برمی‌گردد.",
        en: "Partition Flash into dual slots (A/B): download the signed image into the inactive slot, verify its cryptographic signature (ECDSA/Ed25519) and anti-rollback version inside an immutable bootloader, trial-boot the new slot, and automatically roll back to the previous image unless the new firmware self-confirms healthy connectivity.",
      },
      steps: [
        {
          title: { fa: "حفاظت در برابر Downgrade Attack", en: "Anti-rollback security counters" },
          detail: {
            fa: "شمارهٔ نسخهٔ امنیتی در حافظهٔ یک‌بارنوشتنی (eFuse) ثبت می‌شود تا مهاجم نتواند یک نسخهٔ قدیمی و آسیب‌پذیرِ امضاشده را دوباره روی دستگاه نصب کند.",
            en: "Store a monotonic security version in hardware eFuses so attackers cannot downgrade devices to an older validly signed vulnerable image.",
          },
        },
      ],
      followUps: [
        { fa: "در اتصال‌های بسیار کم‌پهنای‌باند (مثل NB-IoT / LoRa)، چطور حجم دانلود OTA را با Delta Patch کاهش می‌دهید؟", en: "How do binary delta updates reduce bandwidth and power usage for cellular/NB-IoT devices?" },
      ],
      visual: "encryption",
      source: "docs.mcuboot.com",
      sources: ["https://docs.mcuboot.com/design.html"],
    },
    {
      id: "emb-low-power-deep-sleep-battery-life",
      question: {
        fa: "یک دستگاه IoT باتری‌خور قرار است ۲ سال با یک باتری سکه‌ای کار کند؛ مهم‌ترین تکنیک‌های نرم‌افزاری و سخت‌افزاری کاهش مصرف انرژی کدامند؟",
        en: "An IoT sensor must survive 2 years on a coin-cell battery — what firmware and hardware techniques cut power draw to microamps?",
      },
      difficulty: "senior",
      tags: ["low-power", "iot", "deep-sleep", "firmware"],
      quickAnswer: {
        fa: "اصل «سریع بیدار شو، سریع بخواب» (Race to Sleep): بیش از ۹۹٪ زمان MCU را در Deep Sleep (چند میکروآمپر) نگه دارید، فقط با وقفهٔ RTC یا حسگر بیدار شوید، داده‌ها را دسته‌ای و فشرده بفرستید تا رادیو (Wi-Fi/BLE/Cellular که بیشترین مصرف را دارد) حداقل زمان روشن بماند و پین‌های استفاده‌نشده را از حالت شناور (Floating) خارج کنید.",
        en: "Follow Race-to-Sleep: keep the MCU in Deep Sleep (<5 µA) >99% of the time, wake via RTC/GPIO interrupts, batch telemetry so the power-hungry radio stays off as long as possible, gate unused peripheral clocks, and eliminate floating GPIO pins that leak current.",
      },
      steps: [
        {
          title: { fa: "اندازه‌گیری دقیق قبل از بهینه‌سازی", en: "Measure current profiles first" },
          detail: {
            fa: "با Power Profiler (مثل Nordic PPK2) نمودار جریان در خواب و بیداری را ثبت کنید؛ گاهی یک مقاومت Pull-up فراموش‌شده یا لاگ UART فعال ۱۰ برابر بیشتر از کل کد مصرف می‌کند.",
            en: "Profile real microamp traces with a power analyzer — a single forgotten pull-up resistor or active debug UART often draws more power than the entire CPU.",
          },
        },
      ],
      followUps: [
        { fa: "حالت Tickless Idle در FreeRTOS چطور از بیدارشدن‌های هزاربارهٔ SysTick در ثانیه جلوگیری می‌کند؟", en: "How does FreeRTOS Tickless Idle save power compared to a fixed 1 kHz SysTick?" },
      ],
      visual: "embedded-io",
      source: "interrupt.memfault.com",
      sources: ["https://www.freertos.org/Documentation/02-Kernel/02-Kernel-features/09-Low-power-support"],
    },
  ],
};
