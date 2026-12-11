import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Music Learning Path 5/8: Modern DAW Production, MIDI, Sampling & Arrangement (5 stages).
 * Consumed by: src/data/music/paths/index.ts
 */
export const dawMidiProductionPath: LearningPath = {
  slug: "daw-midi-modern-beatmaking",
  icon: "layers",
  accent: "indigo",
  title: {
    fa: "تولید موسیقی مدرن با DAW، میدی و سمپلینگ",
    en: "Modern DAW Production, MIDI & Beatmaking",
  },
  tagline: {
    fa: "از ساخت اولین بیت و پیانورول انسانی تا مدیریت باس‌ها، اتومیشن و تمام‌کردن آهنگ بدون گیر کردن در لوپ ۸میزانی",
    en: "Go from first MIDI beats and human groove to clean bus routing, automation, and finishing full tracks fast",
  },
  description: {
    fa: "مسیر عملی تولید موسیقی در Ableton، Logic، FL Studio یا Cubase: معماری تمپلیت، درام‌پروگرمینگ زنده، سمپلینگ خلاق، تنظیم لایه‌به‌لایه و خروجی استم.",
    en: "Hands-on production workflow applicable to any DAW: custom templates, expressive drum programming, creative sampling, layered arrangement, and clean stem delivery.",
  },
  level: "all",
  totalDuration: { fa: "۸ تا ۱۲ هفته", en: "8–12 weeks" },
  roles: [
    { fa: "پرودیوسر و بیت‌ساز", en: "Music Producer & Beatmaker" },
    { fa: "تنظیم‌کنندهٔ دیجیتال", en: "Electronic & Pop Arranger" },
    { fa: "آهنگساز مستقل استودیویی", en: "Independent Studio Producer" },
  ],
  stages: [
    {
      id: "daw-workflow-templates",
      title: { fa: "معماری DAW، تمپلیت سریع و کلیدهای میانبر", en: "DAW Architecture, Templates & Fast Routing" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "چیدن تمپلیت رنگ‌بندی‌شده با باس‌های درام، بیس، سازها و وکال و سندهای آماده تا هر ایده بدون اتلاف وقت در تنظیمات فنی ضبط شود.",
        en: "Build a color-coded starter template with pre-wired Drum, Bass, Music, and Vocal buses plus reverb/delay sends for instant creative momentum.",
      },
      topics: ["DAW", "Template", "Track & Bus", "Send / Return", "Buffer Size"],
      skills: [
        { fa: "راه‌اندازی تمپلیت استاندارد و مسیریابی باس‌ها و سندهای افکت", en: "Configure reusable DAW templates with logical bus and aux-send routing" },
        { fa: "تسلط بر کلیدهای میانبر ویرایش برای حفظ جریان خلاقانه", en: "Edit, duplicate, fade, and freeze tracks rapidly without menu diving" },
      ],
      resources: [
        { title: { fa: "راهنمای رسمی تولید و گردش کار — Ableton", en: "Making Music: Creative Strategies — Ableton" }, url: "https://makingmusic.ableton.com/", type: "book" },
      ],
      visual: "rhythm-meter-polyrhythm",
    },
    {
      id: "midi-groove-drum-programming",
      title: { fa: "پیانورول، ولاسیتی انسانی و درام‌پروگرمینگ زنده", en: "Piano Roll, Human Velocity & Drum Programming" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "خروج از صدای رباتیک میدی: تنوع ولاسیتی روی های‌هت و نت‌های روح (Ghost Notes)، کوانتایز جزئی (۷۰٪) و سویینگ حساب‌شده برای ساخت گروو طبیعی.",
        en: "Escape robotic MIDI grids using dynamic hi-hat velocities, snare ghost notes, partial quantization, and micro-timed swing.",
      },
      topics: ["MIDI", "Piano Roll", "Velocity", "Quantization", "Swing"],
      skills: [
        { fa: "برنامه‌نویسی درام و آکورد میدی با داینامیک و میکروتایمینگ طبیعی", en: "Program expressive drums and strummed chords that groove like live players" },
        { fa: "قفل کردن کیک درام با خط بیس برای خلق پانچ یکپارچه", en: "Tightly lock kick patterns and bass lines into a unified pocket" },
      ],
      resources: [
        { title: { fa: "آزمایشگاه بیت‌سازی تعاملی ابلتون", en: "Ableton Interactive Beatmaking" }, url: "https://learningmusic.ableton.com/make-beats/make-beats.html", type: "interactive" },
      ],
      visual: "rhythm-meter-polyrhythm",
    },
    {
      id: "sampling-chopping-warping",
      title: { fa: "سمپلینگ خلاق، برش لوپ و کشش زمانی (Time-Stretch)", en: "Creative Sampling, Slicing & Time-Stretching" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "تبدیل صداهای ضبط‌شده، برک‌بیت‌ها یا جملات آوازی به سازهای تازه در سمپلر، همگام‌سازی تمپو و کوک با تایم‌استرچ و لایه‌گذاری بافت‌های فولی.",
        en: "Chop audio loops, pitch-match vocal slices inside a sampler, time-stretch grooves cleanly, and layer foley textures for unmistakable character.",
      },
      topics: ["Sampler", "Loop", "Time-Stretching", "Foley", "VST / AU Plugin"],
      skills: [
        { fa: "برش ریتمیک سمپل‌ها و نواختن آن‌ها به شکل ملودی تازه روی کلاویه", en: "Slice loops into playable MIDI kits and resample original textures" },
        { fa: "لایه‌گذاری صحیح سمپل‌های درام با توجه به فاز و فرکانس", en: "Layer complementary drum samples cleanly without phase cancellations" },
      ],
      resources: [
        { title: { fa: "تکنیک‌های سمپلینگ مدرن — Sound On Sound", en: "Creative Sampling Techniques — Sound On Sound" }, url: "https://www.soundonsound.com/techniques/creative-sampling", type: "docs" },
      ],
      visual: "harmonic-overtones-timbre",
    },
    {
      id: "arrangement-transitions-automation",
      title: { fa: "شکستن لوپ ۸میزانی، تنظیم حرفه‌ای و اتومیشن", en: "Breaking the 8-Bar Loop, Arrangement & Automation" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "تبدیل یک لوپ جذاب به یک قطعهٔ ۳دقیقه‌ای کامل با حذف و اضافهٔ لایه‌ها هر ۸ میزان، طراحی ترنزیشن‌ها (رایزر، مکث پیش از کورس) و اتومیشن فیلتر و ریورب.",
        en: "Turn an 8-bar loop into a gripping full track via subtractive arrangement, pre-chorus tension drops, risers, and sweeping automation curves.",
      },
      topics: ["Arrangement", "Automation", "Cutoff Frequency", "Hook", "Reference Track"],
      skills: [
        { fa: "کالبدشکافی ساختار یک ترک مرجع و ترسیم نقشهٔ تنظیم قطعهٔ خود", en: "Map a reference track’s arrangement markers to finish songs reliably" },
        { fa: "نوشتن اتومیشن پویا برای فیلتر، پن و افکت‌ها جهت حفظ هیجان", en: "Craft smooth filter, volume, and send automations that create lift" },
      ],
      resources: [
        { title: { fa: "راهنمای تمام‌کردن آهنگ‌ها — Ableton", en: "Finishing Tracks — Ableton Making Music" }, url: "https://makingmusic.ableton.com/problems-of-finishing", type: "book" },
      ],
      visual: "adsr-envelope-synthesis",
    },
    {
      id: "vocal-production-stems-export",
      title: { fa: "پروداکشن وکال، هم‌خوان‌ها، فریز و خروجی استم", en: "Vocal Production, Doubles, Freezing & Stem Export" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "چیدمان وکال اصلی، دابل‌های چپ و راست، هارمونی‌های کورس و اصلاح ظریف کوک؛ سپس فریز کردن ترک‌های سنگین و تحویل استم‌های تمیز و نام‌گذاری‌شده برای میکس.",
        en: "Arrange lead vocals, tight L/R doubles, subtle pitch tuning, and vocal chops—then freeze heavy synths and export labeled stems ready for mixing.",
      },
      topics: ["Pitch Correction", "Comping", "Freeze / Bounce", "Stem", "Panning"],
      skills: [
        { fa: "لایه‌بندی وکال و هم‌خوان‌ها در کورس برای عظمت بدون شلوغی", en: "Layer doubles and harmonies in choruses while keeping the lead focused" },
        { fa: "آرشیو حرفه‌ای پروژه و خروجی استم‌های هم‌زمان‌شده بدون کلیپینگ", en: "Export clean, phase-aligned 24-bit stems and instrumental passes" },
      ],
      resources: [
        { title: { fa: "آماده‌سازی ترک‌ها برای میکس — iZotope", en: "Preparing Tracks for Mixing — iZotope" }, url: "https://www.izotope.com/en/learn/how-to-prepare-your-tracks-for-mixing.html", type: "docs" },
      ],
      visual: "stereo-field-lufs-mastering",
    },
  ],
};
