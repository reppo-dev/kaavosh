import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Engineering Learning Path 8/8: Hardware Product Launch: EVT, DVT, PVT, Testing & Certification (5 stages).
 * Consumed by: src/data/engineering/paths/index.ts
 */
export const hardwareProductLaunchPath: LearningPath = {
  slug: "hardware-product-evt-dvt-pvt-launch",
  icon: "wrench",
  accent: "rose",
  title: {
    fa: "تولید انبوه سخت‌افزار: از نمونهٔ اولیه تا EVT، DVT و کارخانه",
    en: "Hardware Launch: Prototype to EVT, DVT, PVT & Mass Production",
  },
  tagline: {
    fa: "چطور یک نمونهٔ کارگاهی را از مدیریت BOM و تست‌های سقوط/EMC/FCC تا تحویل هزاران دستگاه سالم بالا ببری",
    en: "Scale a bench prototype through BOM sourcing, EVT/DVT/PVT builds, FCC/CE compliance, and high-yield factory ramp",
  },
  description: {
    fa: "سخت‌ترین بخش سخت‌افزار ساخت اولین نمونه نیست، بلکه ساخت ۱۰٬۰۰۰ نمونهٔ یکسان و سودآور است! این مسیر چرخهٔ واقعی تولید سخت‌افزار در شرکت‌های تراز اول جهان را باز می‌کند.",
    en: "Building one prototype is easy—building 10,000 identical, certified, profitable units is the real craft. Master the full EVT → DVT → PVT hardware lifecycle.",
  },
  level: "all",
  totalDuration: { fa: "۵ تا ۶ هفته", en: "5–6 weeks" },
  roles: [
    { fa: "مدیر محصول سخت‌افزار (Hardware PM)", en: "Hardware Product / Program Manager (TPM)" },
    { fa: "مهندس تولید جدید (NPI Engineer)", en: "NPI (New Product Introduction) Engineer" },
    { fa: "بنیان‌گذار استارتاپ سخت‌افزاری", en: "Hardware Startup Founder" },
  ],
  stages: [
    {
      id: "hw-stage-1",
      title: { fa: "از POC تا معماری BOM، قیمت تمام‌شده و Second Sourcing", en: "POC to Costed BOM, Lead Times & Second Sourcing" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تبدیل ایده به سند نیازمندی‌های سخت‌افزاری (PRD)، تخمین دقیق قیمت BOM، بررسی Lead Time تراشه‌ها و تعریف تأمین‌کنندهٔ دوم.",
        en: "Turn a breadboard POC into a costed BOM, flag 16-week chip lead times early, and qualify drop-in second sources for critical parts.",
      },
      topics: ["POC / Breadboard Prototype", "BOM", "Lead Time", "Second Sourcing", "MOQ"],
      skills: [
        { fa: "ساخت شیت BOM کامل شامل قیمت در تیراژ ۱۰۰، ۱٬۰۰۰ و ۱۰٬۰۰۰ عدد", en: "Build a tiered costed BOM across 100, 1k, and 10k unit volumes" },
      ],
      resources: [
        {
          title: { fa: "راهنمای کامل ساخت محصول سخت‌افزاری — Bolt Blog", en: "Bolt Hardware Startup Guide (EVT/DVT/PVT)" },
          url: "https://blog.bolt.io/",
          type: "docs",
        },
      ],
      visual: "hardware-evt-dvt-pvt-pipeline",
    },
    {
      id: "hw-stage-2",
      title: { fa: "ساخت EVT: تایید مهندسی، حرارت و تحلیل ریسک FMEA", en: "EVT Build: Engineering Validation, Thermals & FMEA" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تولید ۲۰ تا ۵۰ نمونهٔ اول با PCB نهایی، تست حرارتی و باتری، تکمیل جدول FMEA و قفل کردن تغییرات پیش از سفارش قالب تزریق.",
        en: "Build 20–50 custom-PCB EVT units, validate thermal and power margins, run DFMEA, and squash functional bugs before cutting steel tools.",
      },
      topics: ["EVT (Engineering Validation)", "FMEA", "NRE", "Tooling Cost"],
      skills: [
        { fa: "نوشتن چک‌لیست خروج از EVT تا پیش از حل باگ‌های بزرگ وارد هزینهٔ قالب نشوی", en: "Define crisp EVT exit criteria before releasing injection mold tooling" },
      ],
      resources: [
        {
          title: { fa: "راهنمای پیش‌تولید سخت‌افزار — Instrumental", en: "Instrumental EVT/DVT/PVT Engineering Guide" },
          url: "https://instrumental.com/resources/build-readiness/evt-dvt-pvt-explained/",
          type: "docs",
        },
      ],
      visual: "hardware-evt-dvt-pvt-pipeline",
    },
    {
      id: "hw-stage-3",
      title: { fa: "ساخت DVT: آزمون‌های محیطی، HALT، IP و گواهی FCC/CE", en: "DVT Build: Reliability Testing, IP Sealing & FCC/CE" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "آزمون‌های سقوط، لرزش، شوک حرارتی، ضدآبی IP67/IP68، پیش‌تست EMC و اخذ مجوزهای قانونی FCC، CE و RoHS روی قطعات قالب نهایی.",
        en: "Run drop, vibration, thermal cycling, HALT, IP67, and FCC/CE/RoHS lab tests on off-tool DVT units to verify durability and legality.",
      },
      topics: ["DVT (Design Validation)", "FCC / CE Certification", "EMI / EMC", "IP Rating (IP67 / IP68)", "HALT / HASS Testing", "RoHS Compliance"],
      skills: [
        { fa: "انجام پیش‌تست ارزان EMI پیش از ورود به اتاقک آزمایشگاه گران‌قیمت FCC", en: "Pre-scan boards with near-field probes to avoid failing expensive FCC lab slots" },
      ],
      resources: [
        {
          title: { fa: "مرجع مقررات و تاییدیه‌های تجهیزات FCC", en: "FCC Equipment Authorization Official Guide" },
          url: "https://www.fcc.gov/oet/ea",
          type: "docs",
        },
      ],
      visual: "heat-transfer-thermal-stack",
    },
    {
      id: "hw-stage-4",
      title: { fa: "ساخت PVT: فیکسچرهای تست خط تولید، نمونهٔ طلایی و Yield", en: "PVT Build: Factory Test Jigs, Golden Samples & FPY" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "راه‌اندازی بستر تست سوزنی (DFT)، امضای Golden Sample با کارخانه (CM)، اندازه‌گیری First-Pass Yield و رفع گلوگاه‌های خط مونتاژ.",
        en: "Deploy automated pogo-pin test fixtures, sign off Golden Samples with your CM, and drive First-Pass Yield above 95%.",
      },
      topics: ["PVT (Production Validation)", "Golden Sample", "DFT", "Yield Rate (FPY)", "CM (Contract Manufacturer)"],
      skills: [
        { fa: "طراحی ایستگاه تست خودکار خط تولید که در زیر ۲۰ ثانیه سالمی هر دستگاه را تایید کند", en: "Specify sub-20-second factory functional test stations for PVT" },
      ],
      resources: [
        {
          title: { fa: "راهنمای تست و تولید انبوه سخت‌افزار — Predictable Designs", en: "Hardware Manufacturing & Certification Roadmap" },
          url: "https://predictabledesigns.com/introduction-to-hardware-product-development/",
          type: "roadmap",
        },
      ],
      visual: "hardware-evt-dvt-pvt-pipeline",
    },
    {
      id: "hw-stage-5",
      title: { fa: "تولید انبوه (MP)، مدیریت تغییر ECO و تحلیل ریشه‌ای ۸D", en: "Mass Production, ECO Change Control & 8D Root Cause" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "کنترل نسخه‌های سخت‌افزار و BOM با ECO، پایش بازگشتی‌های میدان (RMA) و اجرای تحلیل ریشه‌ای ۸D برای حذف دائمی خرابی‌ها.",
        en: "Govern post-launch revisions with formal ECOs, track field returns, and run 8D root-cause investigations to keep quality climbing.",
      },
      topics: ["ECO (Engineering Change Order)", "Root Cause Analysis (8D)", "MTBF", "Calibration"],
      skills: [
        { fa: "مدیریت تغییر قطعه در BOM تولید انبوه بدون مخلوط‌شدن نسخه‌های قدیمی و جدید در انبار", en: "Execute clean ECO cut-ins across factory inventory without mix-ups" },
      ],
      resources: [
        {
          title: { fa: "استاندارد حل مسئلهٔ مهندسی ۸D — ASQ", en: "ASQ Eight Disciplines (8D) Problem Solving" },
          url: "https://asq.org/quality-resources/eight-disciplines-8d",
          type: "docs",
        },
      ],
      visual: "hardware-evt-dvt-pvt-pipeline",
    },
  ],
};
