import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Engineering Learning Path 3/8: Mechanical Design, Parametric CAD, Tolerances & GD&T (5 stages).
 * Consumed by: src/data/engineering/paths/index.ts
 */
export const mechanicalCadGdtPath: LearningPath = {
  slug: "mechanical-design-cad-gdt",
  icon: "ruler",
  accent: "sky",
  title: {
    fa: "طراحی مکانیک، مدل‌سازی پارامتریک CAD و GD&T",
    en: "Mechanical Design, Parametric CAD & GD&T",
  },
  tagline: {
    fa: "از اسکیس مقید و مونتاژ قطعات تا انتخاب انطباق شفت/سوراخ، تحلیل انباشت تلرانس و نقشه‌کشی فنی",
    en: "From fully constrained parametric sketches and assemblies to shaft-hole fits, tolerance stack-ups, and 2D engineering drawings",
  },
  description: {
    fa: "آموزش طراحی قطعاتی که نه فقط روی صفحهٔ مانیتور زیبا هستند، بلکه در کارگاه واقعی بدون گیرکردن، لقی اضافه یا هزینهٔ سرسام‌آور ساخته و مونتاژ می‌شوند.",
    en: "Design mechanical parts that actually fit together off the shop floor—mastering parametric CAD, assemblies, ISO fits, GD&T datums, and clear drawings.",
  },
  level: "beginner",
  totalDuration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
  roles: [
    { fa: "مهندس طراح مکانیک", en: "Mechanical Design Engineer" },
    { fa: "طراح CAD و محصول فیزیکی", en: "CAD / Product Design Engineer" },
    { fa: "مهندس مکاترونیک", en: "Mechatronics Engineer" },
  ],
  stages: [
    {
      id: "cad-stage-1",
      title: { fa: "اسکیس کاملاً مقید و مدل‌سازی پارامتریک", en: "Fully Constrained Sketches & Parametric Modeling" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "ساخت مدل‌های تمیز و انعطاف‌پذیر در Onshape، Fusion یا FreeCAD با تعریف متغیرهای کلیدی و درخت طراحی بدون شکنندگی.",
        en: "Build resilient parametric CAD models using global variables, clean sketch relations, and robust feature trees that don’t explode on edits.",
      },
      topics: ["CAD", "Parametric Modeling", "Fillet vs Chamfer", "STEP vs STL File"],
      skills: [
        { fa: "طراحی قطعهٔ پارامتریک که با تغییر ضخامت پیچ یا دیواره خودکار اصلاح شود", en: "Drive part geometry cleanly from named parametric variables" },
        { fa: "خروجی استاندارد STEP برای کارگاه CNC و STL برای چاپ سه‌بعدی", en: "Export accurate STEP models for CNC and clean STL meshes for printing" },
      ],
      resources: [
        {
          title: { fa: "مرکز آموزش رسمی و رایگان Onshape CAD", en: "Onshape Learning Center (Free CAD Fundamentals)" },
          url: "https://learn.onshape.com/",
          type: "interactive",
        },
        {
          title: { fa: "مستندات FreeCAD (نرم‌افزار CAD متن‌باز)", en: "FreeCAD Official Documentation" },
          url: "https://wiki.freecad.org/Tutorials",
          type: "docs",
        },
      ],
      visual: "gdt-tolerance-fit-stackup",
    },
    {
      id: "cad-stage-2",
      title: { fa: "مونتاژها، قیدهای حرکتی و قطعات استاندارد", en: "Assemblies, Mates & Off-the-Shelf Hardware" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "ساخت مونتاژهای چندقطعه با بلبرینگ، پیچ، پین و چرخ‌دنده‌های آماده (McMaster-Carr) و اجرای بررسی تداخل (Interference Detection).",
        en: "Combine custom parts with standard fasteners, bearings, and shafts while checking clearances, collisions, and assembly order.",
      },
      topics: ["Assembly & Mates", "Bearing", "Degrees of Freedom (DOF)", "DFA"],
      skills: [
        { fa: "استفاده از قطعات استاندارد به‌جای طراحی بی‌دلیل پیچ و بوش سفارشی", en: "Design around standard fasteners and bearings to slash cost" },
        { fa: "تست تداخل و دسترسی آچار برای بستن پیچ‌ها در محیط مونتاژ", en: "Check tool clearance and part collisions before prototyping" },
      ],
      resources: [
        {
          title: { fa: "کاتالوگ مدل‌های CAD استاندارد McMaster-Carr", en: "McMaster-Carr Standard CAD Library" },
          url: "https://www.mcmaster.com/",
          type: "interactive",
        },
      ],
      visual: "torque-gear-ratio-mechanics",
    },
    {
      id: "cad-stage-3",
      title: { fa: "مکانیک انتقال قدرت: گشتاور، چرخ‌دنده و تسمه", en: "Power Transmission: Torque, Gears, Belts & Screws" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "محاسبهٔ نسبت دنده، انتخاب میان چرخ‌دنده، تسمهٔ تایمینگ و بال‌اسکرو و کنترل لقی (Backlash) در مکانیزم‌های دقیق.",
        en: "Size gear ratios for torque vs RPM, compare timing belts vs lead/ball screws, and engineer out backlash in precision mechanisms.",
      },
      topics: ["Torque vs Power", "Gear Ratio", "Backlash", "Belt & Pulley", "Lead Screw vs Ball Screw"],
      skills: [
        { fa: "محاسبهٔ نسبت دندهٔ مورد نیاز برای بلند کردن بار با موتور مشخص", en: "Calculate gear reduction and safety margin for a real actuator load" },
        { fa: "انتخاب درست میان لیداسکرو خودقفل‌شونده و بال‌اسکرو پربازده", en: "Pick between self-locking lead screws and high-efficiency ball screws" },
      ],
      resources: [
        {
          title: { fa: "مرجع محاسبات مکانیک و دنده‌ها — Engineering ToolBox", en: "Engineering ToolBox — Mechanics & Gears" },
          url: "https://www.engineeringtoolbox.com/mechanics-t_36.html",
          type: "docs",
        },
      ],
      visual: "torque-gear-ratio-mechanics",
    },
    {
      id: "cad-stage-4",
      title: { fa: "تلرانس، انطباق‌های شفت و سوراخ و انباشت تلرانس", en: "Tolerances, Shaft-Hole Fits & Stack-Up Analysis" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "تفاوت انطباق آزاد (Clearance)، بینابینی (Transition) و پرسی (Interference)، استاندارد H7/g6 و تحلیل بدترین حالت و آماری Stack-Up.",
        en: "Specify Clearance, Transition, and Press fits cleanly (ISO H7/g6, H7/p6) and calculate 1D worst-case and RSS tolerance stack-ups.",
      },
      topics: ["Tolerance", "Tolerance Stack-Up", "Clearance Fit", "Interference (Press) Fit", "Transition Fit"],
      skills: [
        { fa: "انتخاب تلرانس دقیق فقط روی نشیمنگاه بلبرینگ و آزاد گذاشتن سطوح غیربحرانی", en: "Tighten tolerances only on functional fits to keep CNC prices low" },
        { fa: "محاسبهٔ انباشت تلرانس برای تضمین هم‌راستایی پیچ‌ها و درب محفظه", en: "Run a 1D stack-up to verify clearances across stacked parts" },
      ],
      resources: [
        {
          title: { fa: "محاسبه‌گر انطباق‌های شفت و سوراخ ISO — Engineers Edge", en: "ISO Shaft & Hole Tolerance Fit Calculator" },
          url: "https://www.engineersedge.com/calculators/mechanical-tolerances/table_hole_shaft_tolerances.htm",
          type: "interactive",
        },
      ],
      visual: "gdt-tolerance-fit-stackup",
    },
    {
      id: "cad-stage-5",
      title: { fa: "نقشه‌کشی فنی دوبعدی، مبناها (Datums) و GD&T", en: "2D Engineering Drawings, Datums & GD&T" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تولید نقشهٔ فنی کامل با برش‌ها، صافی سطح Ra، مشخصات رزوه و فریم‌های کنترل GD&T (تختی، عمودیت، موقعیت واقعی).",
        en: "Create unambiguous 2D manufacturing drawings with section views, Ra finish callouts, thread specs, Datums A/B/C, and GD&T callouts.",
      },
      topics: ["Engineering Drawing", "GD&T", "Datum", "Surface Finish (Ra)", "Cross-Section View"],
      skills: [
        { fa: "تعریف ساختار مبنای ۳-۲-۱ (Datums A, B, C) مطابق نحوهٔ نشستن قطعه در مونتاژ", en: "Select Datums A, B, C directly from how the part mounts in service" },
        { fa: "خواندن و نوشتن نمادهای پرکاربرد GD&T در نقشه‌های صنعتی", en: "Read and apply core GD&T flatness, perpendicularity, and position symbols" },
      ],
      resources: [
        {
          title: { fa: "آموزش مصور و کاربردی GD&T — GD&T Basics", en: "GD&T Basics Visual Reference" },
          url: "https://www.gdandtbasics.com/gdt-symbols/",
          type: "docs",
        },
      ],
      visual: "gdt-tolerance-fit-stackup",
    },
  ],
};
