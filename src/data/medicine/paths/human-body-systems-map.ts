import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Medicine Learning Path 2/8: Human Body Systems Map (Heart, Lungs, Kidneys & Autonomic Balance).
 * Consumed by: src/data/medicine/paths/index.ts & /domains/medicine/paths/[slug].
 */
export const humanBodySystemsMapPath: LearningPath = {
  slug: "human-body-systems-map",
  icon: "heart-pulse",
  accent: "rose",
  title: {
    fa: "نقشهٔ کارکرد بدن انسان: قلب، ریه، کلیه و تعادل درونی",
    en: "How the Human Body Works: Heart, Lungs, Kidneys & Homeostasis",
  },
  tagline: {
    fa: "از چرخهٔ پمپاژ قلب و تبادل اکسیژن در آلوئول‌ها تا سیستم عصبی خودکار و تصفیهٔ کلیوی",
    en: "From cardiac pumping and alveolar oxygen exchange to autonomic control and kidney filtration",
  },
  description: {
    fa: "پیش از یادگیری بیماری‌ها باید مهندسی شگفت‌انگیز بدن سالم را شناخت. این مسیر به زبان کاملاً شهودی نشان می‌دهد قلب، رگ‌ها، ریه، کبد، کلیه و سیستم عصبی خودکار چطور ۲۴ ساعته هم‌ایستایی را حفظ می‌کنند.",
    en: "Before studying disease, see how healthy human engineering works—an intuitive tour of circulation, respiration, kidney filtration, and autonomic regulation.",
  },
  level: "beginner",
  totalDuration: { fa: "۴ تا ۶ هفته", en: "4–6 weeks" },
  roles: [
    { fa: "علاقه‌مند زیست‌شناسی انسان", en: "Human Biology Explorer" },
    { fa: "مربی سلامت و ورزش", en: "Health & Fitness Coach" },
    { fa: "دانشجوی علوم پایه پزشکی", en: "Pre-Med Learner" },
  ],
  stages: [
    {
      id: "body-homeostasis-cells",
      title: { fa: "هم‌ایستایی، میتوکندری و معماری سلول", en: "Homeostasis, Mitochondria & Cellular Engines" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "درک اصل هم‌ایستایی، تولید انرژی ATP در میتوکندری و نقش اندوتلیوم و بافت همبند فاشیا در کل بدن.",
        en: "Grasp homeostasis feedback loops, mitochondrial ATP production, and how endothelium and fascia knit organs together.",
      },
      topics: ["Homeostasis", "Mitochondria", "Endothelium", "Fascia", "Stem Cell"],
      skills: [
        { fa: "توضیح سازوکار بازخورد منفی برای حفظ دما، pH و فشار خون", en: "Explain negative feedback loops regulating temperature, pH, and pressure" },
      ],
      resources: [
        { title: { fa: "دورهٔ آناتومی و فیزیولوژی آکادمی خان", en: "Khan Academy — Health & Medicine Physiology" }, url: "https://www.khanacademy.org/science/health-and-medicine", type: "course" },
      ],
      visual: "none",
    },
    {
      id: "body-cardiac-circulation",
      title: { fa: "چرخهٔ قلب، فشار خون (سیستول/دیاستول) و نوار قلب", en: "The Cardiac Cycle, Blood Pressure & ECG" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "ببینید قلب چگونه در دو فاز انقباض و استراحت خون را پمپ می‌کند، عدد ۱۲۰ روی ۸۰ دقیقاً چه معنایی دارد و آترواسکلروز چطور رگ‌ها را تنگ می‌کند.",
        en: "See how systole and diastole drive blood pressure, what ejection fraction and ECG waves measure, and how atherosclerosis develops.",
      },
      topics: ["Systolic & Diastolic BP", "Ejection Fraction", "ECG", "Atherosclerosis", "Arrhythmia"],
      skills: [
        { fa: "اندازه‌گیری صحیح فشار خون خانگی و درک تفاوت عدد بالا و پایین", en: "Measure home blood pressure properly and interpret systolic vs diastolic" },
        { fa: "تشخیص تفاوت ایسکمی گذرا با سکتهٔ قلبی و آریتمی AFib", en: "Differentiate transient ischemia, myocardial infarction, and atrial fibrillation" },
      ],
      resources: [
        { title: { fa: "مؤسسهٔ ملی قلب، ریه و خون آمریکا (NHLBI)", en: "NHLBI — How the Heart Works" }, url: "https://www.nhlbi.nih.gov/health/heart", type: "docs" },
      ],
      visual: "cardiac-cycle",
    },
    {
      id: "body-lungs-oxygen",
      title: { fa: "ریه، آلوئول‌ها، هموگلوبین و اشباع اکسیژن (SpO2)", en: "Lungs, Alveoli & Oxygen-Hemoglobin Delivery" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "سفر یک مولکول اکسیژن از هوای دم تا آلوئول، اتصال هوشمند آن به هموگلوبین و رهاشدن خودکارش در عضلات پرتلاش (اثر بور).",
        en: "Follow oxygen from alveoli onto hemoglobin and see why the S-shaped dissociation curve releases extra oxygen right where active tissues need it.",
      },
      topics: ["Alveoli", "Hemoglobin", "Pulse Oximetry (SpO2)", "Spirometry", "Pulmonary Embolism"],
      skills: [
        { fa: "خوانش درست پالس‌اکسی‌متر و درک علت شکل S‌مانند منحنی اکسیژن-هموگلوبین", en: "Read pulse oximetry accurately and grasp the sigmoidal O2-Hb curve" },
      ],
      resources: [
        { title: { fa: "NHLBI — ریه چطور کار می‌کند؟", en: "NHLBI — How the Lungs Work" }, url: "https://www.nhlbi.nih.gov/health/lungs", type: "docs" },
      ],
      visual: "oxygen-hemoglobin",
    },
    {
      id: "body-gut-liver-kidney",
      title: { fa: "گوارش، ورید باب کبدی و تصفیه‌خانهٔ نفرون‌های کلیه", en: "Digestion, Hepatic Portal Hub & Kidney Nephrons" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "از حرکات دودی و ریزپرزهای روده تا گمرک مرکزی کبد (ورید باب) و یک میلیون نفرون تصفیه‌کنندهٔ خون در هر کلیه.",
        en: "Trace peristalsis and microvilli absorption through the liver's hepatic portal hub to the kidneys' two million filtering nephrons.",
      },
      topics: ["Peristalsis", "Microvilli", "Hepatic Portal System", "Nephron", "Electrolytes"],
      skills: [
        { fa: "توضیح پیوند میان فشار خون بالا، دیابت و سلامت نفرون‌های کلیه", en: "Connect chronic hypertension and high glucose to nephron wear" },
      ],
      resources: [
        { title: { fa: "NIDDK — دستگاه گوارش و کلیه‌ها", en: "NIDDK — Digestive & Kidney Overview" }, url: "https://www.niddk.nih.gov/health-information", type: "docs" },
      ],
      visual: "none",
    },
    {
      id: "body-autonomic-emergency",
      title: { fa: "دستگاه عصبی خودکار، عصب واگ و نشانه‌های اورژانسی حیاتی", en: "Autonomic Balance, Vagus Nerve & Red Flags" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "تعادل سمپاتیک و پاراسمپاتیک، HRV و شناخت علائم هشدار حیاتی مثل FAST در سکتهٔ مغزی، CPR و شوک گردش خون.",
        en: "Understand sympathetic vs parasympathetic tone, HRV, and essential life-saving signs like FAST, CPR, AED, and circulatory shock.",
      },
      topics: ["Autonomic Nervous System", "Vagus Nerve", "HRV", "FAST", "CPR & AED"],
      skills: [
        { fa: "شناخت فوری علائم FAST سکتهٔ مغزی و منطق تریاژ اورژانس", en: "Recognize FAST stroke signs instantly and understand ER triage" },
      ],
      resources: [
        { title: { fa: "آموزش CPR و نشانه‌های سکته — انجمن قلب آمریکا", en: "AHA — CPR & Emergency Signs" }, url: "https://cpr.heart.org/en/", type: "docs" },
      ],
      visual: "none",
    },
  ],
};
