import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Engineering Learning Path 6/8: Embedded Systems, Microcontrollers, Sensors & Buses (5 stages).
 * Consumed by: src/data/engineering/paths/index.ts
 */
export const embeddedSystemsPath: LearningPath = {
  slug: "embedded-systems-mcu-protocols",
  icon: "microchip",
  accent: "violet",
  title: {
    fa: "سیستم‌های نهفته، میکروکنترلر، سنسورها و پروتکل‌ها",
    en: "Embedded Systems, Microcontrollers & Hardware Buses",
  },
  tagline: {
    fa: "از GPIO و ADC روی STM32/ESP32 تا ارتباطات UART/SPI/I2C/CAN، وقفه‌ها، DMA و عیب‌یابی با لاجیک‌آنالایزر",
    en: "From GPIO and ADC on STM32/ESP32 to UART/SPI/I2C/CAN buses, interrupts, DMA, and logic-analyzer debugging",
  },
  description: {
    fa: "پلی میان کدنویسی و دنیای فیزیکی: یاد بگیر چطور میکروکنترلر با سنسورهای واقعی حرف می‌زند، چطور کد بلادرنگ و بدون قفل‌شدن بنویسی و چطور سیگنال‌های دیجیتال را روی سیم ببینی.",
    en: "Bridge firmware and real hardware—read sensors accurately, master I2C/SPI/UART/CAN, build deterministic interrupt-driven firmware, and debug live buses.",
  },
  level: "beginner",
  totalDuration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
  roles: [
    { fa: "مهندس سیستم‌های نهفته (Embedded)", en: "Embedded Systems Engineer" },
    { fa: "مهندس فریمور (Firmware Engineer)", en: "Firmware Engineer" },
    { fa: "مهندس اینترنت اشیا (IoT)", en: "IoT Hardware/Software Engineer" },
  ],
  stages: [
    {
      id: "emb-stage-1",
      title: { fa: "معماری میکروکنترلر، GPIO، Pull-Up و تایمرهای PWM", en: "MCU Architecture, GPIO, Pull-Ups & Hardware PWM" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "تفاوت MCU، SoC و FPGA؛ تنظیم رجیسترهای GPIO، حذف پرش مکانیکی دکمه (Debounce) و تولید PWM سخت‌افزاری دقیق بدون درگیر کردن CPU.",
        en: "Compare MCUs, SoCs, and FPGAs; configure pull-ups, debounce switches cleanly, and generate jitter-free hardware timer PWM.",
      },
      topics: ["Microcontroller (MCU)", "SoC", "FPGA", "GPIO", "Pull-Up Resistor", "PWM"],
      skills: [
        { fa: "انتخاب درست میان ESP32، STM32، Raspberry Pi و FPGA برای هر پروژه", en: "Pick the right compute silicon (MCU vs Linux SoC vs FPGA) for a product" },
        { fa: "کنترل سرعت موتور و نور LED با تایمر PWM سخت‌افزاری", en: "Generate clean hardware-timed PWM signals without busy-wait delays" },
      ],
      resources: [
        {
          title: { fa: "مستندات رسمی Espressif ESP-IDF", en: "Espressif ESP-IDF Official Docs" },
          url: "https://docs.espressif.com/projects/esp-idf/en/stable/",
          type: "docs",
        },
        {
          title: { fa: "مستندات و منابع رسمی ARM Cortex-M / STM32", en: "ST STM32 Developer Documentation" },
          url: "https://wiki.st.com/stm32mcu/wiki/Main_Page",
          type: "docs",
        },
      ],
      visual: "pwm-duty-cycle-signals",
    },
    {
      id: "emb-stage-2",
      title: { fa: "خواندن دنیای آنالوگ: ADC، سنسورها و کالیبراسیون", en: "Reading the Analog World: ADC, Sensors & Calibration" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "تبدیل سیگنال ترمیستور، ترموکوپل، لودسل، سنسور هال و باتری با ADC، فیلتر کردن نویز و کالیبراسیون دو‌نقطه‌ای.",
        en: "Interface thermistors, load cells, Hall sensors, and voltage dividers to ADCs with anti-aliasing filtering and calibration.",
      },
      topics: ["ADC (Analog-to-Digital)", "DAC", "Thermocouple vs Thermistor", "Strain Gauge / Load Cell", "Hall-Effect Sensor"],
      skills: [
        { fa: "خواندن دقیق ولتاژ باتری ۱۲ ولتی با مقسم ولتاژ روی ADC سه‌وسه‌ولتی", en: "Scale high-voltage signals safely into a 3.3 V ADC input" },
        { fa: "حذف نویز حسگر با میانگین‌گیری متحرک و فیلتر پایین‌گذر", en: "Improve sensor SNR using hardware RC filtering and digital oversampling" },
      ],
      resources: [
        {
          title: { fa: "راهنمای کاربردی ADC و سنسورها — Analog Devices", en: "Analog Devices — ADC & Data Conversion Handbook" },
          url: "https://www.analog.com/en/resources/technical-books/data-conversion-handbook.html",
          type: "book",
        },
      ],
      visual: "ohms-law-power-circuit",
    },
    {
      id: "emb-stage-3",
      title: { fa: "پروتکل‌های ارتباطی سخت‌افزار: UART، I2C، SPI و CAN", en: "Hardware Buses: UART, I2C, SPI & Industrial CAN Bus" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "مقایسهٔ سرعت، سیم‌کشی، مقاومت Pull-Up در I2C، انتخاب تراشه (CS) در SPI و پایداری تفاضلی CAN Bus در خودرو و ربات.",
        en: "Master trade-offs across UART, I2C (pull-ups & addressing), high-speed SPI, and noise-immune differential CAN Bus.",
      },
      topics: ["UART", "I2C", "SPI", "CAN Bus", "Logic Analyzer"],
      skills: [
        { fa: "رمزگشایی بسته‌های I2C و SPI روی لاجیک‌آنالایزر برای یافتن خطای آدرس یا کلاک", en: "Decode live I2C/SPI traffic on a logic analyzer to catch NACKs or polarity mismatches" },
      ],
      resources: [
        {
          title: { fa: "مقایسهٔ فنی I2C، SPI و UART — SparkFun Learn", en: "SparkFun Serial Communication Protocols Guide" },
          url: "https://learn.sparkfun.com/tutorials/i2c",
          type: "docs",
        },
      ],
      visual: "pwm-duty-cycle-signals",
    },
    {
      id: "emb-stage-4",
      title: { fa: "فریمور بلادرنگ: وقفه‌ها (ISR)، DMA، ماشین حالت و واچ‌داگ", en: "Real-Time Firmware: Interrupts, DMA, FSM & Watchdogs" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "خداحافظی با delay()های قفل‌کننده؛ نوشتن کد واکنش‌گرا با وقفهٔ کوتاه، انتقال داده با DMA، ماشین حالت تمیز و Watchdog برای پایداری ۷×۲۴.",
        en: "Replace blocking delays with snappy ISRs, zero-CPU DMA transfers, explicit Finite State Machines, and hardware Watchdog recovery.",
      },
      topics: ["Interrupt (ISR)", "DMA (Direct Memory Access)", "State Machine (FSM)", "Watchdog Timer"],
      skills: [
        { fa: "شمارش پالس‌های پرسرعت انکودر با وقفهٔ سخت‌افزاری بدون از دست رفتن حتی یک پالس", en: "Capture high-RPM encoder counts via hardware interrupts/timers with zero missed ticks" },
        { fa: "طراحی ماشین حالت ایمن با گذار مستقیم به FAULT هنگام خطای حسگر", en: "Structure firmware as an explicit FSM with safe fault recovery" },
      ],
      resources: [
        {
          title: { fa: "مستندات FreeRTOS (سیستم‌عامل بلادرنگ استاندارد)", en: "FreeRTOS Official Documentation" },
          url: "https://www.freertos.org/Documentation/00-Overview",
          type: "docs",
        },
      ],
      visual: "pid-control-loop-response",
    },
    {
      id: "emb-stage-5",
      title: { fa: "توان پایین (Low Power)، مدیریت باتری و دیباگ میدانی", en: "Low-Power Sleep Modes, BMS & Field Debugging" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "رساندن مصرف دستگاه باتری‌خور به چند میکروآمپر با Deep Sleep، خواندن وضعیت BMS و اضافه کردن لاگ و بوت‌لودر به‌روزرسانی OTA.",
        en: "Drop battery devices to microamp deep sleep, communicate with smart BMS ICs, and ship field-safe firmware with OTA updates.",
      },
      topics: ["Battery Capacity (mAh / Wh)", "BMS", "Buck Converter", "Oscilloscope"],
      skills: [
        { fa: "محاسبهٔ بودجهٔ مصرف باتری (Sleep vs Active) برای عمر چندماههٔ سنسور IoT", en: "Build an active/sleep current budget to predict real battery runtime" },
      ],
      resources: [
        {
          title: { fa: "دورهٔ سیستم‌های نهفته — Embedded Artistry", en: "Embedded Artistry Engineering Resources" },
          url: "https://embeddedartistry.com/field-atlas/",
          type: "roadmap",
        },
      ],
      visual: "hardware-evt-dvt-pvt-pipeline",
    },
  ],
};
