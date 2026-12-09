import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Medicine Learning Path 1/8: Reading Lab Reports & Blood Panels from Zero.
 * Consumed by: src/data/medicine/paths/index.ts & /domains/medicine/paths/[slug].
 */
export const readingLabReportsZeroPath: LearningPath = {
  slug: "reading-lab-reports-zero",
  icon: "flask-conical",
  accent: "cyan",
  title: {
    fa: "خواندن برگهٔ آزمایش خون و نشانگرهای زیستی از صفر",
    en: "Reading Your Lab Report & Blood Panels from Zero",
  },
  tagline: {
    fa: "رمزگشایی CBC، قند ۳ماهه، پنل چربی، تیروئید، کبد و کلیه بدون استرس از اعداد قرمز",
    en: "Decode CBC, HbA1c, lipid panels, thyroid, liver, and kidney markers without panic",
  },
  description: {
    fa: "این مسیر برای هر فرد غیرپزشکی است که می‌خواهد وقتی برگهٔ آزمایشش را باز می‌کند بفهمد هر ردیف چه داستانی از بدن می‌گوید، چرا بازهٔ مرجع مطلق نیست و چه سوال‌های هوشمندانه‌ای از پزشکش بپرسد.",
    en: "Designed for everyday readers to understand what each line of a lab panel measures, why reference ranges aren't rigid pass/fail walls, and what smart questions to bring to your clinician.",
  },
  level: "beginner",
  totalDuration: { fa: "۳ تا ۵ هفته", en: "3–5 weeks" },
  roles: [
    { fa: "بیمار و همراه آگاه", en: "Health-Literate Patient" },
    { fa: "علاقه‌مند سواد سلامت", en: "Health Literacy Learner" },
    { fa: "دانشجوی تازه‌وارد علوم پزشکی", en: "Pre-Health Student" },
  ],
  stages: [
    {
      id: "lab-reference-basics",
      title: { fa: "منطق بازهٔ مرجع و خطای مثبت کاذب", en: "Reference Ranges, Units & False Flags" },
      duration: { fa: "۳ تا ۵ روز", en: "3–5 days" },
      summary: {
        fa: "بفهمید بازهٔ مرجع چگونه از ۹۵٪ جمعیت سالم ساخته می‌شود، چرا ۵٪ افراد سالم به‌طور طبیعی کمی بیرون بازه می‌افتند و چرا روند تغییرات مهم‌تر از یک عدد تنهاست.",
        en: "Learn how the 95% population reference range is built, why healthy people often get one borderline flag on big panels, and why trends beat isolated numbers.",
      },
      topics: ["Reference Range", "Biomarker", "False Positive", "Fasting Prep", "Units (mg/dL vs mmol/L)"],
      skills: [
        { fa: "تشخیص تفاوت میان خارج از بازهٔ جزئی و علامت هشدار واقعی", en: "Distinguish minor statistical outliers from meaningful clinical alerts" },
        { fa: "آماده‌سازی درست قبل از آزمایش (ناشتایی، آب کافی، پرهیز از تمرین سنگین)", en: "Prepare accurately for blood draws (fasting, hydration, avoiding heavy workouts)" },
      ],
      resources: [
        { title: { fa: "راهنمای آزمایش‌های پزشکی MedlinePlus (NIH)", en: "MedlinePlus Medical Tests Guide (NIH)" }, url: "https://medlineplus.gov/lab-tests/", type: "docs" },
        { title: { fa: "پایگاه آموزشی Testing.com برای فهم برگهٔ آزمایش", en: "Testing.com Lab Reference Guide" }, url: "https://www.testing.com/tests/", type: "docs" },
      ],
      visual: "diagnostic-matrix",
    },
    {
      id: "lab-cbc-anemia",
      title: { fa: "شمارش کامل خون (CBC) و تفکیک انواع کم‌خونی", en: "Complete Blood Count (CBC) & Iron Stores" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "خواندن گلبول قرمز (RBC)، هموگلوبین، هماتوکریت، اندازهٔ سلول (MCV)، ذخیرهٔ آهن (فریتین)، گلبول سفید (WBC) و پلاکت‌ها به زبان تصویری ساده.",
        en: "Read RBCs, hemoglobin, hematocrit, cell size (MCV), iron storage (ferritin), white blood cell differentials, and platelets cleanly.",
      },
      topics: ["CBC", "Hemoglobin", "MCV", "Ferritin", "WBC Differential", "Platelets"],
      skills: [
        { fa: "تفاوت آهن سرم روزانه با ذخیرهٔ واقعی آهن (فریتین)", en: "Contrast fluctuating serum iron with true stored iron (ferritin)" },
        { fa: "تشخیص الگوی کم‌خونی ریزسلولی (فقر آهن) در برابر درشت‌سلولی (B12)", en: "Spot microcytic (iron/thalassemia) vs macrocytic (B12/folate) MCV clues" },
      ],
      resources: [
        { title: { fa: "راهنمای کامل CBC — کتابخانه ملی پزشکی آمریکا", en: "Complete Blood Count — MedlinePlus NIH" }, url: "https://medlineplus.gov/lab-tests/complete-blood-count-cbc/", type: "docs" },
      ],
      visual: "oxygen-hemoglobin",
    },
    {
      id: "lab-glucose-metabolic",
      title: { fa: "قند ناشتا، HbA1c و نشانه‌های زودهنگام مقاومت به انسولین", en: "Fasting Glucose, HbA1c & Metabolic Health" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "مقایسهٔ قند ناشتای لحظه‌ای با میانگین سه‌ماههٔ HbA1c و درک این‌که چرا تری‌گلیسرید بالا و HDL پایین سال‌ها زودتر از دیابت هشدار می‌دهند.",
        en: "Compare single-morning fasting glucose against 3-month HbA1c and see how high triglycerides and low HDL warn of insulin resistance years early.",
      },
      topics: ["Fasting Blood Glucose", "HbA1c", "Insulin Resistance", "Prediabetes"],
      skills: [
        { fa: "تفسیر بازه‌های طبیعی، پیش‌دیابت و دیابت در HbA1c و قند ناشتا", en: "Interpret normal, prediabetes, and diabetes thresholds on HbA1c and FBS" },
        { fa: "درک عواملی مثل کم‌خونی که ممکن است عدد HbA1c را تغییر دهند", en: "Know conditions like anemia that can skew HbA1c readings" },
      ],
      resources: [
        { title: { fa: "راهنمای آزمایش HbA1c — انجمن دیابت آمریکا (ADA)", en: "Understanding A1C — American Diabetes Association" }, url: "https://diabetes.org/about-diabetes/a1c", type: "docs" },
      ],
      visual: "glucose-insulin-curve",
    },
    {
      id: "lab-lipids-apob",
      title: { fa: "پنل چربی، LDL-C، تری‌گلیسرید، ApoB و التهاب (hs-CRP)", en: "Lipid Panel, LDL-C, ApoB & hs-CRP" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "فراتر از عدد کلسترول کل بروید: بفهمید ذرات پلاک‌ساز (ApoB/LDL) چطور کار می‌کنند و چه زمانی شاخص التهابی hs-CRP تصویر ریسک قلبی را کامل می‌کند.",
        en: "Move past total cholesterol to understand atherogenic particles (LDL-C and ApoB), triglycerides, and when hs-CRP adds context.",
      },
      topics: ["Lipid Panel", "LDL-C", "HDL-C", "ApoB", "Triglycerides", "hs-CRP"],
      skills: [
        { fa: "توضیح تفاوت وزن کلسترول (LDL-C) با تعداد ذرات پلاک‌ساز (ApoB)", en: "Explain cholesterol mass (LDL-C) vs atherogenic particle count (ApoB)" },
        { fa: "پرهیز از تفسیر hs-CRP در دوران سرماخوردگی یا عفونت حاد", en: "Avoid interpreting hs-CRP during an active cold or injury" },
      ],
      resources: [
        { title: { fa: "راهنمای کلسترول — انجمن قلب آمریکا (AHA)", en: "What Your Cholesterol Levels Mean — AHA" }, url: "https://www.heart.org/en/health-topics/cholesterol/about-cholesterol/what-your-cholesterol-levels-mean", type: "docs" },
      ],
      visual: "cardiac-cycle",
    },
    {
      id: "lab-thyroid-liver-kidney",
      title: { fa: "تیروئید (TSH)، کبد (ALT/AST) و کلیه (eGFR)", en: "Thyroid (TSH), Liver (ALT/AST) & Kidney (eGFR)" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تسلط بر منطق معکوس TSH، تفکیک آسیب کبدی از کوفتگی عضلانی در ALT/AST، و خوانش نرخ تصفیهٔ کلیوی eGFR و ویتامین D.",
        en: "Master TSH's inverse feedback loop, separate liver stress from gym soreness on ALT/AST, and read kidney eGFR and 25(OH)D cleanly.",
      },
      topics: ["TSH", "Free T4", "ALT / AST", "eGFR", "Vitamin D (25-OH-D)"],
      skills: [
        { fa: "درک این‌که چرا TSH بالا معمولاً نشانهٔ کم‌کاری تیروئید است نه پرکاری", en: "Understand why high TSH signals an underactive thyroid rather than overactive" },
        { fa: "آماده‌کردن فهرست دقیق سوالات برای جلسهٔ مرور آزمایش با پزشک", en: "Prepare focused, informed questions for your doctor's lab review" },
      ],
      resources: [
        { title: { fa: "بنیاد ملی کلیه — راهنمای eGFR", en: "National Kidney Foundation — Estimated GFR Guide" }, url: "https://www.kidney.org/kidney-topics/estimated-glomerular-filtration-rate-egfr", type: "docs" },
      ],
      visual: "none",
    },
  ],
};
