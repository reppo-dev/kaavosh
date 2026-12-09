import type { LearningPath } from "../schema";

/**
 * DATA FILE — Embedded Systems, Firmware & IoT learning path.
 * Consumed by: /paths page, /paths/embedded-iot page.
 */
export const embeddedIotPath: LearningPath = {
  slug: "embedded-iot",
  icon: "circuit-board",
  accent: "amber",
  title: { fa: "سیستم‌های نهفته، فریم‌ور و IoT", en: "Embedded Systems, Firmware & IoT" },
  tagline: {
    fa: "کد بنویسید که مستقیم با سخت‌افزار، حسگرها و میکروکنترلرها صحبت می‌کند",
    en: "Write bare-metal and RTOS code that speaks directly to microcontrollers and sensors",
  },
  description: {
    fa: "از زبان C و معماری میکروکنترلرها (ARM Cortex-M / ESP32) و پروتکل‌های سخت‌افزاری I2C/SPI/UART شروع می‌کنید، به وقفه‌ها و DMA و سیستم‌عامل بی‌درنگ (FreeRTOS/Zephyr) می‌رسید و در پایان دستگاه‌های امن IoT با MQTT، BLE و به‌روزرسانی OTA می‌سازید.",
    en: "Start from embedded C, ARM Cortex-M/ESP32 architecture, and serial buses (UART/SPI/I2C), master interrupts, DMA, and RTOS scheduling (FreeRTOS/Zephyr), and finish building secure IoT devices with MQTT, BLE, and OTA updates.",
  },
  level: "intermediate",
  totalDuration: { fa: "حدود ۷ تا ۱۱ ماه", en: "~7–11 months" },
  roles: [
    { fa: "مهندس فریم‌ور (Firmware Engineer)", en: "Firmware Engineer" },
    { fa: "مهندس سیستم‌های نهفته (Embedded)", en: "Embedded Systems Engineer" },
    { fa: "مهندس IoT", en: "IoT Software Engineer" },
  ],
  stages: [
    {
      id: "embedded-c-hardware",
      title: { fa: "زبان C نهفته، بیت‌ها و الکترونیک پایه", en: "Embedded C, Bit Manipulation & Hardware Basics" },
      duration: { fa: "۵ تا ۷ هفته", en: "5–7 weeks" },
      summary: {
        fa: "تسلط بر اشاره‌گرها، عملیات بیتی، کلیدواژهٔ `volatile`، نگاشت حافظهٔ ثبات‌ها (Memory-Mapped I/O) و خواندن دیتاشیت میکروکنترلر و شماتیک مدارات پایه.",
        en: "Master pointers, bitwise masks, `volatile`, memory-mapped registers, and reading MCU datasheets and basic circuit schematics.",
      },
      topics: ["Embedded C", "Bitwise & Volatile", "GPIO", "Datasheets", "Linker Script"],
      skills: [
        { fa: "ثبات‌های سخت‌افزاری GPIO را بدون تخریب بیت‌های مجاور تنظیم کنید", en: "Configure GPIO hardware registers safely using bitmasks" },
        { fa: "تفاوت حافظهٔ Flash و SRAM و بخش‌های `.text/.data/.bss` را در فایل Linker بخوانید", en: "Inspect Flash vs SRAM layout and `.text/.data/.bss` sections in linker scripts" },
        { fa: "کاربرد `volatile` و `const` را در رجیسترهای سخت‌افزاری دقیق توضیح دهید", en: "Apply `volatile` and `const` accurately to hardware registers" },
      ],
      resources: [
        { title: { fa: "مستندات رسمی ARM Cortex-M", en: "ARM Cortex-M Developer Docs" }, url: "https://developer.arm.com/Processors/Cortex-M4", type: "docs" },
        { title: { fa: "کتاب Embedded Rust (مفاهیم نهفته)", en: "The Embedded Rust Book" }, url: "https://docs.rust-embedded.org/book/", type: "book" },
      ],
      visual: "os-memory",
    },
    {
      id: "peripherals-buses-dma",
      title: { fa: "پروتکل‌های سریال، وقفه‌ها (ISR) و DMA", en: "Serial Buses (UART/SPI/I2C), Interrupts & DMA" },
      duration: { fa: "۵ تا ۶ هفته", en: "5–6 weeks" },
      summary: {
        fa: "ارتباط با حسگرها و نمایشگرها روی UART، SPI و I2C، طراحی روتین‌های وقفهٔ کوتاه و غیرمسدودکننده (ISR) و انتقال پرسرعت داده بدون درگیر کردن CPU با DMA.",
        en: "Interface with sensors and displays over UART, SPI, and I2C, design crisp non-blocking ISRs, and offload bulk transfers with DMA.",
      },
      topics: ["UART", "SPI", "I2C", "Interrupts (ISR)", "DMA", "PWM & ADC"],
      skills: [
        { fa: "پروتکل مناسب (UART، SPI یا I2C) را بر اساس سرعت، تعداد سیم و فاصله انتخاب کنید", en: "Choose UART, SPI, or I2C based on speed, pin budget, and bus topology" },
        { fa: "بافر حلقوی (Ring Buffer) ایمن میان ISR و حلقهٔ اصلی پیاده کنید", en: "Implement a lock-free ring buffer between an ISR and main loop" },
        { fa: "انتقال دادهٔ ADC یا UART را با DMA انجام دهید تا بار CPU کاهش یابد", en: "Offload ADC or UART transfers to DMA to preserve CPU cycles" },
      ],
      resources: [
        { title: { fa: "راهنمای ESP-IDF (ESP32)", en: "Espressif ESP-IDF Programming Guide" }, url: "https://docs.espressif.com/projects/esp-idf/en/stable/", type: "docs" },
        { title: { fa: "مستندات STM32 HAL", en: "STMicroelectronics STM32 Documentation" }, url: "https://www.st.com/en/microcontrollers-microprocessors/stm32-32-bit-arm-cortex-mcus.html", type: "docs" },
      ],
      visual: "embedded-io",
    },
    {
      id: "rtos-determinism",
      title: { fa: "سیستم‌عامل بی‌درنگ (FreeRTOS / Zephyr)", en: "Real-Time Operating Systems (FreeRTOS / Zephyr)" },
      duration: { fa: "۶ تا ۷ هفته", en: "6–7 weeks" },
      summary: {
        fa: "زمان‌بندی اولویت‌دار تسک‌ها، صف‌ها، Semaphore و Mutex با وراثت اولویت (Priority Inheritance)، جلوگیری از Priority Inversion و تایمرهای Watchdog.",
        en: "Preemptive priority scheduling, queues, semaphores, priority-inheritance mutexes, preventing priority inversion, and watchdog timers.",
      },
      topics: ["FreeRTOS", "Zephyr RTOS", "Priority Inversion", "Watchdog Timer", "Stack Overflow"],
      skills: [
        { fa: "معماری چندتسکی بدون بن‌بست با صف پیام و Event Groups طراحی کنید", en: "Architect deadlock-free multitasking using queues and event groups" },
        { fa: "پدیدهٔ Priority Inversion را تشخیص داده و با Priority Inheritance مهار کنید", en: "Diagnose priority inversion and resolve it via priority inheritance" },
        { fa: "تایمر Watchdog سخت‌افزاری را برای بازیابی خودکار دستگاه از قفل‌شدگی تنظیم کنید", en: "Configure hardware watchdogs to recover devices cleanly from hangs" },
      ],
      resources: [
        { title: { fa: "مستندات رسمی FreeRTOS", en: "FreeRTOS Official Documentation" }, url: "https://www.freertos.org/Documentation/00-Overview", type: "docs" },
        { title: { fa: "مستندات Zephyr RTOS", en: "Zephyr Project Documentation" }, url: "https://docs.zephyrproject.org/", type: "docs" },
      ],
      visual: "embedded-io",
    },
    {
      id: "iot-connectivity-security",
      title: { fa: "ارتباطات IoT، امنیت سخت‌افزاری و OTA", en: "IoT Connectivity, Secure Boot & OTA Updates" },
      duration: { fa: "۵ تا ۶ هفته", en: "5–6 weeks" },
      summary: {
        fa: "اتصال دستگاه به ابر با MQTT و BLE، احراز هویت با TLS/mTLS روی میکروکنترلر، Secure Boot و پیاده‌سازی به‌روزرسانی امن A/B OTA با بازگشت خودکار در صورت خرابی.",
        en: "Connect devices via MQTT and BLE, enforce TLS/mTLS and Secure Boot, and build resilient dual-slot A/B OTA firmware updates with automatic rollback.",
      },
      topics: ["MQTT", "BLE", "TLS / mTLS", "Secure Boot", "A/B OTA Updates"],
      skills: [
        { fa: "تله‌متری مطمئن با MQTT QoS و Last Will را روی شبکهٔ ناپایدار پیاده کنید", en: "Build reliable telemetry over unstable links with MQTT QoS and Last Will" },
        { fa: "به‌روزرسانی فریم‌ور A/B OTA با امضای دیجیتال و بازگشت خودکار بسازید", en: "Implement signed A/B OTA firmware updates with rollback on boot failure" },
        { fa: "کلیدهای خصوصی دستگاه را در Secure Element یا Flash رمزنگاری‌شده محافظت کنید", en: "Protect device private keys using secure elements or flash encryption" },
      ],
      resources: [
        { title: { fa: "استاندارد رسمی MQTT 5.0", en: "OASIS MQTT 5.0 Specification" }, url: "https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html", type: "docs" },
        { title: { fa: "مستندات MCUboot (Secure Boot)", en: "MCUboot Secure Bootloader Docs" }, url: "https://docs.mcuboot.com/", type: "docs" },
      ],
      visual: "encryption",
    },
    {
      id: "debugging-power-hil",
      title: { fa: "خطایابی سخت‌افزاری، مصرف توان و تست HIL", en: "Hardware Debugging, Low-Power Modes & HIL Testing" },
      duration: { fa: "۴ تا ۶ هفته", en: "4–6 weeks" },
      summary: {
        fa: "خطایابی با JTAG/SWD و تحلیل‌گر منطقی (Logic Analyzer)، بهینه‌سازی عمر باتری با Deep Sleep و تست خودکار فریم‌ور (Unit Test روی میزبان + Hardware-in-the-Loop).",
        en: "Debug with JTAG/SWD and logic analyzers, engineer multi-year battery life via deep-sleep profiles, and automate firmware CI with host unit tests and HIL.",
      },
      topics: ["JTAG / SWD", "Logic Analyzer", "Deep Sleep", "HIL Testing", "CI for Firmware"],
      skills: [
        { fa: "با GDB و SWD علت HardFault را از روی ثبات‌های Stack Frame پیدا کنید", en: "Root-cause ARM HardFaults from stacked registers via GDB/SWD" },
        { fa: "مصرف جریان دستگاه باتری‌خور را با Deep Sleep به میکروآمپر برسانید", en: "Profile and cut battery draw down to microamps using deep sleep" },
        { fa: "تست‌های واحد C/Rust فریم‌ور را با جداسازی HAL در پایپلاین CI اجرا کنید", en: "Run decoupled firmware unit tests in CI by mocking the HAL layer" },
      ],
      resources: [
        { title: { fa: "وبلاگ فنی Interrupt (Memfault)", en: "Memfault Interrupt Embedded Blog" }, url: "https://interrupt.memfault.com/blog/", type: "docs" },
        { title: { fa: "مستندات GDB", en: "GNU GDB Documentation" }, url: "https://sourceware.org/gdb/documentation/", type: "docs" },
      ],
      visual: "ci-cd-pipeline",
    },
  ],
};
