import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Engineering Learning Path 1/8: Practical Electronics & Circuit Design from Zero (5 stages).
 * Consumed by: src/data/engineering/paths/index.ts
 */
export const electronicsCircuitsPath: LearningPath = {
  slug: "electronics-circuits-from-zero",
  icon: "zap",
  accent: "amber",
  title: {
    fa: "الکترونیک عملی و تحلیل مدار از صفر",
    en: "Practical Electronics & Circuits from Zero",
  },
  tagline: {
    fa: "از ولتاژ، قانون اهم و مولتی‌متر تا خازن، ترانزیستور، آپ‌امپ و خواندن شماتیک واقعی",
    en: "From voltage, Ohm’s Law, and multimeters to capacitors, MOSFETs, op-amps, and real schematics",
  },
  description: {
    fa: "بدون نیاز به ریاضیات سنگین دانشگاهی، در ۵ مرحلهٔ کاربردی یاد می‌گیری چطور مدارهای واقعی کار می‌کنند، چرا قطعات می‌سوزند و چطور با مولتی‌متر و اسیلوسکوپ هر مداری را عیب‌یابی کنی.",
    en: "Learn how real circuits behave without drowning in calculus—build intuition for Ohm’s Law, passive filters, semiconductors, power regulators, and bench debugging.",
  },
  level: "beginner",
  totalDuration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
  roles: [
    { fa: "مهندس الکترونیک تازه‌کار", en: "Junior Electronics Engineer" },
    { fa: "سازندهٔ سخت‌افزار و IoT", en: "Hardware / IoT Maker" },
    { fa: "تکنسین آزمایشگاه و تست", en: "Hardware Lab Technician" },
  ],
  stages: [
    {
      id: "elec-stage-1",
      title: { fa: "ولتاژ، جریان، قانون اهم و ایمنی مدار", en: "Voltage, Current, Ohm’s Law & Circuit Safety" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "درک ملموس ولتاژ، جریان، مقاومت، توان (وات) و تفاوت مدار سری و موازی؛ محاسبهٔ دقیق مقاومت LED و مقسم ولتاژ.",
        en: "Build concrete intuition for V = I·R, Watts, series vs parallel circuits, LED current limiting, and voltage dividers.",
      },
      topics: ["Voltage", "Current", "Ohm’s Law", "Voltage Divider", "Short Circuit"],
      skills: [
        { fa: "محاسبهٔ مقاومت سری ایمن برای هر LED و سنسور", en: "Size series resistors safely for LEDs and sensors" },
        { fa: "تشخیص و پیشگیری از اتصال کوتاه با تست بوق مولتی‌متر", en: "Catch shorts before power-up with continuity tests" },
      ],
      resources: [
        {
          title: { fa: "کتابخانهٔ رایگان All About Circuits — جلد DC", en: "All About Circuits — DC Textbook" },
          url: "https://www.allaboutcircuits.com/textbook/direct-current/",
          type: "docs",
        },
        {
          title: { fa: "شبیه‌ساز زندهٔ مدار Falstad در مرورگر", en: "Falstad Interactive Circuit Simulator" },
          url: "https://www.falstad.com/circuit/",
          type: "interactive",
        },
      ],
      visual: "ohms-law-power-circuit",
    },
    {
      id: "elec-stage-2",
      title: { fa: "خازن، سلف، فیلترهای RC و سیگنال‌های AC/PWM", en: "Capacitors, Inductors, RC Filters & PWM" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "شناخت رفتار خازن و سلف در زمان و فرکانس، ثابت زمانی RC، خازن‌های دیکاپلینگ و تولید خروجی آنالوگ معادل با PWM.",
        en: "Master how capacitors and inductors store energy, filter noise with RC time constants, decouple ICs, and drive loads with PWM.",
      },
      topics: ["Capacitor", "Inductor", "RC Time Constant", "Decoupling Capacitor", "PWM"],
      skills: [
        { fa: "طراحی فیلتر پایین‌گذر RC برای حذف نویز سنسور", en: "Design an RC low-pass filter to smooth noisy signals" },
        { fa: "انتخاب و جانمایی خازن ۱۰۰nF دیکاپلینگ کنار تراشه‌ها", en: "Place 100 nF decoupling capacitors properly on IC pins" },
      ],
      resources: [
        {
          title: { fa: "آموزش گام‌به‌گام مدارهای AC و فیلترها", en: "All About Circuits — AC Circuits" },
          url: "https://www.allaboutcircuits.com/textbook/alternating-current/",
          type: "docs",
        },
      ],
      visual: "pwm-duty-cycle-signals",
    },
    {
      id: "elec-stage-3",
      title: { fa: "دیودها، ترانزیستور BJT و کلیدزنی با MOSFET", en: "Diodes, BJTs & High-Current MOSFET Switching" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "کاربرد دیود یکسوساز، زنر و دیود هرزگرد (Flyback) برای محافظت مدار و انتخاب MOSFET لاجیک‌لِوِل برای کنترل موتور و بارهای پرجریان.",
        en: "Use rectifiers, Zeners, and flyback diodes to protect circuits, and drive motors or heaters cleanly with logic-level MOSFETs.",
      },
      topics: ["Diode", "Flyback Diode", "Transistor (BJT)", "MOSFET", "H-Bridge"],
      skills: [
        { fa: "راه‌اندازی موتور ۱۲ ولتی با پایهٔ ۳٫۳ ولتی میکروکنترلر و MOSFET", en: "Switch a 12 V motor safely from a 3.3 V MCU via MOSFET + flyback diode" },
        { fa: "محاسبهٔ گرمای تلف‌شدهٔ I² × Rds(on) در ماسفت", en: "Calculate MOSFET conduction heat loss via I² × Rds(on)" },
      ],
      resources: [
        {
          title: { fa: "فصل نیمه‌هادی‌ها — All About Circuits", en: "All About Circuits — Semiconductors" },
          url: "https://www.allaboutcircuits.com/textbook/semiconductors/",
          type: "docs",
        },
      ],
      visual: "ohms-law-power-circuit",
    },
    {
      id: "elec-stage-4",
      title: { fa: "آپ‌امپ، مقایسه‌گر و رگولاتورهای تغذیه (LDO و Buck)", en: "Op-Amps, Comparators & Power Regulation (LDO vs Buck)" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "تقویت سیگنال‌های میکروولتی سنسور با آپ‌امپ، حذف لرزش با اشمیت‌تریگر، و انتخاب هوشمندانه میان LDO و مبدل سوئیچینگ Buck.",
        en: "Amplify microvolt sensors with op-amp feedback, clean noisy triggers with hysteresis, and select between LDOs and Buck converters.",
      },
      topics: ["Op-Amp", "Comparator", "Schmitt Trigger", "Linear Regulator (LDO)", "Buck Converter"],
      skills: [
        { fa: "انتخاب مبدل Buck به‌جای LDO هنگام افت ولتاژ زیاد و جریان بالا", en: "Choose Buck over LDO when thermal drop exceeds safe limits" },
        { fa: "طراحی بافر و تقویت‌کنندهٔ غیرمعکوس‌کننده با آپ‌امپ", en: "Build unity buffers and non-inverting op-amp stages" },
      ],
      resources: [
        {
          title: { fa: "دورهٔ الکترونیک MIT 6.002 (OCW)", en: "MIT OpenCourseWare 6.002 Circuits & Electronics" },
          url: "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/",
          type: "course",
        },
      ],
      visual: "heat-transfer-thermal-stack",
    },
    {
      id: "elec-stage-5",
      title: { fa: "میز کار عملی: مولتی‌متر، اسیلوسکوپ و عیب‌یابی", en: "Lab Bench Craft: Multimeter, Oscilloscope & Debugging" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "نحوهٔ تست امن برد جدید با منبع تغذیهٔ محدودکنندهٔ جریان، خواندن ریپل و سیگنال با اسیلوسکوپ و تحلیل لاجیک‌آنالایزر.",
        en: "Power up new circuits safely with current-limited supplies, probe waveforms with an oscilloscope, and isolate faults systematically.",
      },
      topics: ["Multimeter", "Oscilloscope", "Logic Analyzer", "Continuity Test", "ESD"],
      skills: [
        { fa: "روشن‌کردن ایمن اولین برد با تنظیم Current Limit روی منبع تغذیه", en: "Bring up new hardware safely using bench current limiting" },
        { fa: "اندازه‌گیری Duty Cycle، ریپل تغذیه و پرش کلید روی اسیلوسکوپ", en: "Measure PWM duty cycle, supply ripple, and switch bounce on a scope" },
      ],
      resources: [
        {
          title: { fa: "راهنمای کار با اسیلوسکوپ — Tektronix XYZ", en: "Tektronix XYZs of Oscilloscopes" },
          url: "https://www.tek.com/en/documents/primer/xyzs-oscilloscopes-primer",
          type: "docs",
        },
      ],
      visual: "pwm-duty-cycle-signals",
    },
  ],
};
