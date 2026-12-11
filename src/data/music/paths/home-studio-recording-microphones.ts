import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Music Learning Path 4/8: Home Studio Recording, Acoustics, Microphones & Podcasts (5 stages).
 * Consumed by: src/data/music/paths/index.ts
 */
export const homeStudioRecordingPath: LearningPath = {
  slug: "home-studio-recording-microphones",
  icon: "mic",
  accent: "violet",
  title: {
    fa: "ضبط خانگی، آکوستیک اتاق، میکروفون‌گذاری و پادکست",
    en: "Home Studio Recording, Acoustics & Podcast Audio",
  },
  tagline: {
    fa: "از چیدمان اتاق و انتخاب میکروفون مناسب تا گین‌استیجینگ، ضبط تمیز آواز و صدای پخش‌استاندارد پادکست",
    en: "Build a clean home recording workflow—from room acoustics and mic choice to gain staging and broadcast-ready vocals",
  },
  description: {
    fa: "تمام اصول عملی ضبط بی‌نقص در خانه بدون هدر دادن بودجه: درمان آکوستیک مؤثر، کار با کارت صدا، تکنیک‌های میکروفون‌گذاری، کامپینگ برداشت‌ها و تمیزکاری صدای گوینده.",
    en: "Everything needed for studio-grade recordings at home without wasted gear budgets: smart acoustic treatment, interface setup, mic placement, vocal comping, and podcast polish.",
  },
  level: "beginner",
  totalDuration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
  roles: [
    { fa: "تولیدکنندهٔ پادکست و یوتیوب", en: "Podcast & Video Audio Creator" },
    { fa: "مهندس ضبط استودیو خانگی", en: "Home Studio Recording Engineer" },
    { fa: "خواننده و نوازندهٔ مستقل", en: "Independent Recording Artist" },
  ],
  stages: [
    {
      id: "room-acoustics-monitoring",
      title: { fa: "فیزیک اتاق، درمان آکوستیک و جایگذاری مانیتور", en: "Room Physics, Acoustic Treatment & Monitoring" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "قبل از خرید میکروفون گران‌تر، می‌فهمید چرا اتاق‌های لخت صدای قوطی‌مانند می‌سازند و با تلهٔ بیس، پنل پشم سنگ و جایگذاری مثلثی اسپیکر، اتاقی قابل‌اعتماد می‌سازید.",
        en: "Learn why bare rooms sound boxy, distinguish treatment from soundproofing, and tame standing waves and first reflections on a sensible budget.",
      },
      topics: ["Acoustic Treatment", "Bass Trap", "Room Modes", "RT60", "Comb Filtering"],
      skills: [
        { fa: "تشخیص نقاط انعکاس اول (First Reflection) و حذف اکو فلاتر اتاق", en: "Locate first reflection points and eliminate metallic flutter echo" },
        { fa: "تنظیم صحیح ارتفاع میز و مثلث متساوی‌الاضلاع اسپیکرهای مانیتور", en: "Position studio monitors symmetrically away from resonant corners" },
      ],
      resources: [
        { title: { fa: "راهنمای جامع آکوستیک استودیوی خانگی — Sound On Sound", en: "Home Studio Acoustics Guide — Sound On Sound" }, url: "https://www.soundonsound.com/techniques/studio-sos-guide-monitoring-acoustic-treatment", type: "docs" },
      ],
      visual: "eq-frequency-spectrum",
    },
    {
      id: "microphones-polar-patterns",
      title: { fa: "انتخاب میکروفون، الگوی قطبی و اثر مجاورت", en: "Microphones, Polar Patterns & Proximity Control" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "مقایسهٔ دقیق کاندنسر، داینامیک و ریبون؛ استفاده از نقطهٔ کور الگوی کاردیوید برای رد کردن نویز اتاق و مدیریت فاصلهٔ دهان برای گرما بدون بم‌شدن اضافی.",
        en: "Match condenser, dynamic, and ribbon mics to your room and voice, aim cardioid rear nulls at noise, and harness proximity effect intentionally.",
      },
      topics: ["Condenser Microphone", "Dynamic Microphone", "Ribbon Microphone", "Cardioid", "Proximity Effect"],
      skills: [
        { fa: "انتخاب درست میان داینامیک و کاندنسر بر اساس آکوستیک اتاق", en: "Pick dynamic vs condenser mics intelligently based on room reflections" },
        { fa: "جایگذاری پاپ‌فیلتر و زاویهٔ کمی کج (Off-Axis) برای حذف باد «پ» و سوت «س»", en: "Angle vocals slightly off-axis with a pop filter to stop plosives and harsh sibilance" },
      ],
      resources: [
        { title: { fa: "آموزش‌های میکروفون و ضبط — Shure Audio Institute", en: "Microphone Techniques — Shure" }, url: "https://www.shure.com/en-US/performance-production/louder", type: "docs" },
      ],
      visual: "harmonic-overtones-timbre",
    },
    {
      id: "interface-gain-staging-digital",
      title: { fa: "کارت صدا، پری‌امپ، گین‌استیجینگ و تنظیمات دیجیتال", en: "Audio Interfaces, Gain Staging & Digital Settings" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "راه‌اندازی بی‌دردسر کارت صدا، فانتوم‌پاور ۴۸ ولت، انتخاب ۲۴بیت/۴۸کیلوهرتز، تنظیم هدروم ۱۲- تا ۶- دسی‌بل و صفر کردن تأخیر هدفون هنگام ضبط.",
        en: "Configure +48V phantom power, 24-bit/48 kHz sessions, clean -12 dBFS vocal peaks, and zero-latency direct monitoring during tracking.",
      },
      topics: ["Audio Interface", "Gain Staging", "Headroom", "Sample Rate", "Latency"],
      skills: [
        { fa: "ضبط سیگنال شفاف با نسبت سیگنال به نویز بالا و صفر کلیپینگ", en: "Capture healthy 24-bit tracks with high SNR and zero clipped peaks" },
        { fa: "تنظیم بافرسایز کوچک برای ضبط و بزرگ برای میکس بدون تق‌تق CPU", en: "Balance buffer size for tight vocal tracking vs heavy plugin mixing" },
      ],
      resources: [
        { title: { fa: "راهنمای گین‌استیجینگ در استودیو دیجیتال — iZotope", en: "Gain Staging Guide — iZotope Learn" }, url: "https://www.izotope.com/en/learn/gain-staging-what-it-is-and-how-to-do-it.html", type: "docs" },
      ],
      visual: "audio-compression-dynamics",
    },
    {
      id: "recording-instruments-phase",
      title: { fa: "ضبط گیتار، پیانو، سازهای ایرانی و کنترل فاز", en: "Tracking Acoustic Instruments, DI & Phase Alignment" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "تکنیک‌های استاندارد میکروفون‌گذاری روی گیتار آکوستیک (فرت دوازدهم نه حفرهٔ صدا)، ضبط هم‌زمان DI و آمپ، و قانون ۳ به ۱ برای پیشگیری از حذف فاز در ضبط چندمیکروفونی.",
        en: "Aim mics at the 12th fret instead of boomy soundholes, pair clean DI with amps, and prevent phase cancellation on multi-mic stereo captures.",
      },
      topics: ["DI Box", "Phase", "Phase Cancellation", "Pop Filter", "Phantom Power (+48V)"],
      skills: [
        { fa: "ضبط گیتار آکوستیک، تار یا سنتور با تعادل شفافِ سیم و بدنه", en: "Capture balanced acoustic guitars and lutes without boomy low-mid buildup" },
        { fa: "بررسی سریع فاز با معکوس‌کردن قطبیت و تست مونو هنگام ضبط دو میکروفونه", en: "Spot and fix multi-mic phase cancellation instantly in mono" },
      ],
      resources: [
        { title: { fa: "راهنمای ضبط گیتار آکوستیک و سازها — Sound On Sound", en: "Recording Acoustic Instruments — Sound On Sound" }, url: "https://www.soundonsound.com/techniques/recording-acoustic-guitar", type: "docs" },
      ],
      visual: "stereo-field-lufs-mastering",
    },
    {
      id: "vocal-comping-podcast-chain",
      title: { fa: "کامپینگ آواز، اصلاح ظریف و زنجیرهٔ صدای پادکست", en: "Vocal Comping, Cleanup & Broadcast Voice Chain" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "گلچین بهترین برداشت‌ها با کراس‌فید تمیز، حذف نفس‌های مزاحم و سوت «س»، چیدن زنجیرهٔ استاندارد پادکست (های‌پس ← دی‌اسر ← کمپرسور ← لیمیتر ۱۶- LUFS).",
        en: "Assemble seamless vocal comps with clean crossfades and build a repeatable podcast voice chain (HPF → De-Esser → Compressor → -16 LUFS limiter).",
      },
      topics: ["Comping", "De-Esser", "High-Pass Filter", "Noise Gate", "LUFS"],
      skills: [
        { fa: "ساخت یک اجرای بی‌درز از چند برداشت بدون کلیک یا بریدگی نفس", en: "Comp multiple takes cleanly with invisible crossfades and natural breaths" },
        { fa: "تحویل فایل پادکست یکدست، شفاف و مطابق استاندارد ۱۶- LUFS استریو", en: "Deliver crisp, consistent broadcast-ready podcast episodes at -16 LUFS" },
      ],
      resources: [
        { title: { fa: "راهنمای میکس و مسترینگ پادکست — iZotope", en: "How to Mix & Master a Podcast — iZotope" }, url: "https://www.izotope.com/en/learn/how-to-mix-a-podcast.html", type: "docs" },
      ],
      visual: "audio-compression-dynamics",
    },
  ],
};
