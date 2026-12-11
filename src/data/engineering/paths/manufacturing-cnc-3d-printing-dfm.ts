import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Engineering Learning Path 5/8: Modern Manufacturing, CNC, 3D Printing & DFM (5 stages).
 * Consumed by: src/data/engineering/paths/index.ts
 */
export const manufacturingCncDfmPath: LearningPath = {
  slug: "manufacturing-cnc-3d-printing-dfm",
  icon: "factory",
  accent: "lime",
  title: {
    fa: "فرآیندهای ساخت، ماشین‌کاری CNC، چاپ سه‌بعدی و DFM",
    en: "Manufacturing, CNC Machining, 3D Printing & DFM",
  },
  tagline: {
    fa: "چطور قطعاتی طراحی کنی که در چاپ سه‌بعدی، فرز CNC، ورق‌کاری و تزریق پلاستیک ارزان و بی‌نقص ساخته شوند",
    en: "Design parts that machine cleanly on CNC mills, bend effortlessly in sheet metal, and eject smoothly from injection molds",
  },
  description: {
    fa: "پلی بین دفتر طراحی و کف کارخانه: شناخت قوانین طلایی DFM برای هر فرآیند ساخت تا پیش از ارسال فایل به کارگاه، هزینه‌ها را نصف کنی و خطاهای ساخت را ریشه‌کن سازی.",
    en: "Bridge CAD and the factory floor—learn the real-world physical constraints of FDM/SLA/SLS 3D printing, 3- & 5-axis CNC, sheet metal, and injection molding.",
  },
  level: "all",
  totalDuration: { fa: "۵ تا ۷ هفته", en: "5–7 weeks" },
  roles: [
    { fa: "مهندس ساخت و تولید (Manufacturing Engineer)", en: "Manufacturing / DFM Engineer" },
    { fa: "مهندس طراحی محصول فیزیکی", en: "Product Design Engineer" },
    { fa: "اپراتور و برنامه‌نویس CAM / CNC", en: "CNC / CAM Programmer" },
  ],
  stages: [
    {
      id: "mfg-stage-1",
      title: { fa: "ساخت افزایشی: طراحی هوشمند برای FDM، SLA و SLS", en: "Additive Manufacturing: Designing for FDM, SLA & SLS" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "جهت‌گیری لایه‌ها برای بیشترین استحکام، قوانین اورهنگ ۴۵ درجه، لقی قطعات چاپ‌شده و انتخاب میان FDM ارزان، رزین SLA و نایلون SLS.",
        en: "Orient print layers for load strength, respect 45° overhang rules, add realistic print clearances, and choose between FDM, SLA, and SLS.",
      },
      topics: ["3D Printing (FDM)", "SLA / Resin Printing", "SLS", "ABS vs PLA vs PETG"],
      skills: [
        { fa: "چیدمان قطعه روی صفحهٔ چاپ طوری که نیروی کششی در جهت لایه‌ها (محور Z) نیفتد", en: "Orient prints so primary stresses run along fibers rather than splitting Z-layers" },
        { fa: "استفاده از اینسرت‌های برنجی حرارتی (Heat-Set Inserts) برای رزوه‌های بادوام در پلاستیک", en: "Specify brass heat-set inserts for repeatable threaded joints in 3D prints" },
      ],
      resources: [
        {
          title: { fa: "راهنمای طراحی قطعات چاپ سه‌بعدی — Hubs Knowledge Base", en: "Protolabs Network 3D Printing Design Guide" },
          url: "https://www.hubs.com/knowledge-base/how-design-parts-fdm-3d-printing/",
          type: "docs",
        },
      ],
      visual: "gdt-tolerance-fit-stackup",
    },
    {
      id: "mfg-stage-2",
      title: { fa: "ماشین‌کاری کاهشی: قوانین DFM فرز CNC و تراشکاری", en: "Subtractive Craft: CNC Milling & Lathe DFM Rules" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "چرا گوشه‌های داخلی باید شعاع بزرگ‌تر از شعاع End Mill داشته باشند، نسبت عمق به عرض جیب‌ها، کاهش تعداد بستن (Setups) و سوراخ‌های استاندارد.",
        en: "Design pocket corner radii larger than standard end mills, cap cavity depth ratios, minimize setups, and avoid unnecessary 5-axis undercuts.",
      },
      topics: ["CNC Machining", "3-Axis vs 5-Axis CNC", "Lathe (Turning)", "End Mill", "Feeds and Speeds"],
      skills: [
        { fa: "کاهش ۴۰ تا ۶۰ درصدی قیمت CNC تنها با حذف گوشه‌های تیز و کاهش تعداد جهت‌های بستن", en: "Cut CNC quotes by 40%+ by relaxing non-critical tolerances and setups" },
        { fa: "طراحی رزوه‌ها با عمق استاندارد (۱٫۵ تا ۳ برابر قطر پیچ) برای جلوگیری از شکستن قلاویز", en: "Keep tapped hole depths within 1.5–3× diameter to avoid broken taps" },
      ],
      resources: [
        {
          title: { fa: "راهنمای جامع طراحی برای ماشین‌کاری CNC", en: "Protolabs Network CNC Machining Design Guide" },
          url: "https://www.hubs.com/knowledge-base/how-design-parts-cnc-machining/",
          type: "docs",
        },
      ],
      visual: "gdt-tolerance-fit-stackup",
    },
    {
      id: "mfg-stage-3",
      title: { fa: "ورق‌کاری، برش لیزری، جوشکاری و اکستروژن", en: "Sheet Metal Bending, Laser Cutting, Welding & Extrusion" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "حداقل شعاع خم ورق، فاصلهٔ سوراخ تا خط خم، مهره‌های پرچی (PEM Nuts) و انتخاب میان شاسی ورق‌کاری و پروفیل اکستروژن آلومینیوم.",
        en: "Apply bend radius minimums, bend reliefs, PEM press-in hardware, TIG/MIG weld joints, and aluminum extrusion profiles for enclosures.",
      },
      topics: ["Sheet Metal Bending", "Laser Cutting", "Welding (TIG / MIG)", "Extrusion"],
      skills: [
        { fa: "طراحی جعبه و شاسی ورق‌کاری با الگوی تخت (Flat Pattern) آمادهٔ برش لیزر و خم", en: "Create bend-ready sheet metal flat patterns with proper bend relief" },
      ],
      resources: [
        {
          title: { fa: "راهنمای طراحی ورق‌کاری صنعتی — SendCutSend", en: "SendCutSend Sheet Metal Design Guidelines" },
          url: "https://sendcutsend.com/guidelines/",
          type: "docs",
        },
      ],
      visual: "stress-strain-materials",
    },
    {
      id: "mfg-stage-4",
      title: { fa: "تزریق پلاستیک و دایکست برای تیراژ انبوه", en: "Injection Molding & Die Casting for Mass Production" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "ضخامت دیوارهٔ یکنواخت، زاویهٔ خروج ۱–۲ درجه (Draft)، طراحی ریب و باس بدون فرورفتگی (Sink Mark) و حذف آندرکات‌های پرهزینه.",
        en: "Maintain uniform wall thickness, apply 1–2° draft angles, size ribs at 50–60% wall thickness, and design out costly mold side-actions.",
      },
      topics: ["Injection Molding", "Draft Angle", "Wall Thickness", "Parting Line & Ejector Pin", "Undercut", "Die Casting"],
      skills: [
        { fa: "اصلاح قطعهٔ چاپ‌سه‌بعدی به طراحی آمادهٔ قالب تزریق با کمترین هزینهٔ Tooling", en: "Convert a 3D-printed housing into a clean, two-part injection-moldable shell" },
        { fa: "محاسبهٔ نقطهٔ سربه‌سر (Break-Even) بین CNC/چاپ و ساخت قالب تزریق", en: "Calculate volume break-even between CNC machining and steel mold tooling" },
      ],
      resources: [
        {
          title: { fa: "راهنمای طراحی قطعات تزریق پلاستیک — Protolabs", en: "Protolabs Injection Molding Design Guidelines" },
          url: "https://www.protolabs.com/resources/design-tips/designing-for-moldability-fundamental-elements/",
          type: "docs",
        },
      ],
      visual: "hardware-evt-dvt-pvt-pipeline",
    },
    {
      id: "mfg-stage-5",
      title: { fa: "جیگ، فیکسچر، DFM و طراحی برای مونتاژ (DFA)", en: "Jigs, Fixtures, DFM Audits & Design for Assembly" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "کاهش تعداد قطعات، یکسان‌سازی پیچ‌ها، طراحی Poka-Yoke ضدخطا و ساخت فیکسچرهای سریع برای مونتاژ و کنترل کیفیت خط تولید.",
        en: "Consolidate parts, standardize fasteners, build Poka-Yoke mistake-proofing, and design assembly fixtures that lift First-Pass Yield.",
      },
      topics: ["DFM", "DFA", "Jig & Fixture", "Tapping & Threading", "Yield Rate (FPY)"],
      skills: [
        { fa: "انجام بازبینی کامل DFM/DFA پیش از سفارش قالب یا اولین سری تولید کارخانه", en: "Conduct a pre-tooling DFM/DFA audit to prevent factory bottlenecks" },
      ],
      resources: [
        {
          title: { fa: "مرجع اصول طراحی برای ساخت‌پذیری DFM", en: "MIT DFM & Product Design Reference" },
          url: "https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2004/",
          type: "course",
        },
      ],
      visual: "hardware-evt-dvt-pvt-pipeline",
    },
  ],
};
