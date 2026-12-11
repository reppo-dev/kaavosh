import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Engineering Learning Path 2/8: PCB Design, Layout, Soldering & EMC with KiCad (5 stages).
 * Consumed by: src/data/engineering/paths/index.ts
 */
export const pcbDesignKicadPath: LearningPath = {
  slug: "pcb-design-soldering-kicad",
  icon: "circuit-board",
  accent: "emerald",
  title: {
    fa: "طراحی برد مدار چاپی (PCB)، لحیم‌کاری و EMC",
    en: "PCB Design, Layout, Soldering & EMC with KiCad",
  },
  tagline: {
    fa: "از کشیدن شماتیک تمیز و انتخاب پکیج SMD تا روتینگ ۴ لایه، صفحهٔ زمین و خروجی Gerber کارخانه",
    en: "From clean schematics and SMD footprints to 4-layer ground planes, reflow soldering, and factory Gerber files",
  },
  description: {
    fa: "مسیر عملی تبدیل ایدهٔ روی بردبورد به برد مدار چاپی حرفه‌ای و قابل تولید انبوه؛ با تمرکز بر جانمایی منبع تغذیه، Ground Plane، حرارت و عبور از تست EMC.",
    en: "Turn messy breadboards into reliable, production-ready PCBs using KiCad—covering schematic capture, copper trace sizing, solid ground planes, and DFM checks.",
  },
  level: "intermediate",
  totalDuration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
  roles: [
    { fa: "طراح برد مدار چاپی (PCB Designer)", en: "PCB Layout Engineer" },
    { fa: "مهندس سخت‌افزار الکترونیک", en: "Electrical Hardware Engineer" },
    { fa: "مهندس الکترونیک قدرت", en: "Power Electronics Engineer" },
  ],
  stages: [
    {
      id: "pcb-stage-1",
      title: { fa: "شماتیک استاندارد، سیمبل‌ها و فوت‌پرینت", en: "Clean Schematics, Symbols & Verified Footprints" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "رسم شماتیک خوانا در KiCad با لیبل‌های منطقی، بررسی ERC و تطبیق تک‌تک پایه‌های دیتاشیت با فوت‌پرینت SMD واقعی.",
        en: "Capture readable schematics in KiCad, run Electrical Rules Check (ERC), and audit every datasheet pinout against physical SMD footprints.",
      },
      topics: ["Schematic", "SMD (Surface-Mount Device)", "BOM", "Decoupling Capacitor"],
      skills: [
        { fa: "ممیزی فوت‌پرینت‌ها پیش از سفارش تا هیچ تراشه‌ای برعکس یا نامنطبق نباشد", en: "Verify footprints against datasheets to prevent costly board respins" },
        { fa: "گروه‌بندی بلوک‌های تغذیه، MCU و کانکتورها در شماتیک تمیز", en: "Organize schematics into clear functional power, MCU, and I/O blocks" },
      ],
      resources: [
        {
          title: { fa: "مستندات رسمی KiCad (رایگان و متن‌باز)", en: "Official KiCad Documentation" },
          url: "https://docs.kicad.org/",
          type: "docs",
        },
      ],
      visual: "ohms-law-power-circuit",
    },
    {
      id: "pcb-stage-2",
      title: { fa: "جانمایی قطعات (Floorplanning) و لایه‌های برد", en: "Component Floorplanning & 2- vs 4-Layer Stackups" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "چیدمان کانکتورهای مکانیکی، جداکردن بخش پرنویز سوئیچینگ از سنسورهای حساس و استفاده از استک‌آپ ۴ لایه با Ground Plane یکپارچه.",
        en: "Lock mechanical connectors first, separate noisy switching power from sensitive analog sensors, and leverage 4-layer solid ground planes.",
      },
      topics: ["PCB (Printed Circuit Board)", "Ground Plane", "Trace & Via", "EMI / EMC"],
      skills: [
        { fa: "طراحی چیدمان ۴ لایه (Signal / GND / PWR / Signal) بدون بریدگی در زمین", en: "Build clean 4-layer stackups with unbroken reference ground planes" },
        { fa: "کوتاه نگه‌داشتن حلقه‌های جریان بالای مبدل Buck", en: "Minimize hot-loop area around switching regulators" },
      ],
      resources: [
        {
          title: { fa: "راهنمای قوانین طراحی برد — Altium Resources", en: "Altium PCB Design Guidelines" },
          url: "https://resources.altium.com/p/pcb-design-guidelines",
          type: "docs",
        },
      ],
      visual: "pwm-duty-cycle-signals",
    },
    {
      id: "pcb-stage-3",
      title: { fa: "پهنای مسیر جریان، مدیریت حرارت و ایمنی ولتاژ بالا", en: "Trace Width, Thermal Vias & High-Voltage Safety" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "محاسبهٔ عرض مسیر مسی طبق استاندارد IPC-2152، افزودن Thermal Via زیر قطعات داغ و رعایت فواصل Creepage و Clearance در ولتاژ بالا.",
        en: "Size copper traces per IPC-2152 for current/temperature rise, stitch thermal vias under MOSFETs, and enforce mains creepage/clearance.",
      },
      topics: ["Trace & Via", "Thermal Resistance (Rth)", "Creepage & Clearance", "Heatsink"],
      skills: [
        { fa: "محاسبهٔ پهنای مسیر ۲ اونسی مس برای جریان ۵ تا ۱۰ آمپر", en: "Calculate 1 oz vs 2 oz copper trace widths for high-current rails" },
        { fa: "طراحی پد حرارتی و آرایهٔ Via برای دفع گرمای رگولاتور و ماسفت", en: "Place thermal pad via arrays to sink heat into internal copper planes" },
      ],
      resources: [
        {
          title: { fa: "محاسبه‌گر آنلاین پهنای مسیر DigiKey (IPC-2221)", en: "DigiKey PCB Trace Width Calculator" },
          url: "https://www.digikey.com/en/resources/conversion-calculators/conversion-calculator-pcb-trace-width",
          type: "interactive",
        },
      ],
      visual: "heat-transfer-thermal-stack",
    },
    {
      id: "pcb-stage-4",
      title: { fa: "خروجی Gerber، فایل Pick & Place و قوانین DFM", en: "Gerber Export, Pick-and-Place & PCB DFM Rules" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "اجرای چک DRC مطابق توانمندی کارخانه، تولید Gerber/Drill/BOM/CPL، افزودن فیدوشیال‌ها و پدهای تست DFT.",
        en: "Run fab-specific DRC checks, export Gerbers + drill + BOM + centroid files, and add fiducials plus pogo-pin test points.",
      },
      topics: ["Gerber Files", "Solder Mask & Silkscreen", "DFM", "DFT"],
      skills: [
        { fa: "بررسی لایه‌های Gerber پیش از ارسال برای کشف خطای ماسک یا چاپ روی پد", en: "Audit Gerbers in a viewer to catch silkscreen-on-pad or mask errors" },
        { fa: "اضافه‌کردن نقاط تست (Test Points) برای عیب‌یابی سریع برد", en: "Add labeled test points for power rails and debug buses" },
      ],
      resources: [
        {
          title: { fa: "راهنمای خروجی تولید از KiCad", en: "KiCad Fabrication Output Guide" },
          url: "https://docs.kicad.org/master/en/pcbnew/pcbnew.html",
          type: "docs",
        },
      ],
      visual: "hardware-evt-dvt-pvt-pipeline",
    },
    {
      id: "pcb-stage-5",
      title: { fa: "مونتاژ دستی SMD، لحیم‌کاری Reflow و Bring-Up برد", en: "SMD Soldering, Reflow Oven & Safe Board Bring-Up" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "تکنیک‌های لحیم‌کاری ظریف با هویه و هیتر، چاپ خمیر قلع با استنسیل و چک‌لیست مرحله‌به‌مرحلهٔ روشن‌کردن اولین PCB.",
        en: "Master drag soldering, hot-air rework, stencil paste reflow, and the staged power-rail checklist for bringing up Rev A boards.",
      },
      topics: ["Reflow Soldering", "Through-Hole (THT)", "Continuity Test", "RoHS Compliance"],
      skills: [
        { fa: "لحیم‌کاری و تعویض تمیز قطعات 0603 و QFN با فلاکس و هیتر", en: "Solder and rework 0603 passives and QFN chips cleanly with flux" },
        { fa: "تست ریل‌های تغذیه و ساعت MCU پیش از فلش اولین کد", en: "Verify power rails and clock stability before flashing firmware" },
      ],
      resources: [
        {
          title: { fa: "راهنمای جامع لحیم‌کاری SMD — SparkFun", en: "SparkFun SMD Soldering Tutorial" },
          url: "https://learn.sparkfun.com/tutorials/how-to-solder-through-hole-soldering",
          type: "docs",
        },
      ],
      visual: "hardware-evt-dvt-pvt-pipeline",
    },
  ],
};
