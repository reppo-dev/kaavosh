import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Music Learning Path 3/8: Persian Classical Music, Radif, Dastgahs & Microtones (5 stages).
 * Consumed by: src/data/music/paths/index.ts
 */
export const persianRadifDastgahPath: LearningPath = {
  slug: "persian-radif-dastgah-modes",
  icon: "sparkles",
  accent: "rose",
  title: {
    fa: "موسیقی ایرانی، ردیف، دستگاه‌ها و ریزپرده‌ها",
    en: "Persian Classical Music, Radif & Microtonal Modes",
  },
  tagline: {
    fa: "از شناخت کرن و سری و منطق هفت دستگاه تا درک آواز بی‌ضرب، تحریر و ساختار کنسرت سنتی",
    en: "Decode koron/sori microtones, the seven dastgahs, unmetered avaz, tahrir ornaments, and classical suite forms",
  },
  description: {
    fa: "راهنمای روشن و امروزی برای شنوندگان، نوازندگان و آهنگسازانی که می‌خواهند نظام غنی ردیف موسیقی ایرانی، سازهای اصیل و پیوند آن با موسیقی جهان را عمیق بفهمند.",
    en: "A clear modern roadmap for listeners, players, and composers seeking deep fluency in Persian Radif, microtonal intervals, traditional instruments, and contemporary fusion.",
  },
  level: "beginner",
  totalDuration: { fa: "۱۰ تا ۱۴ هفته", en: "10–14 weeks" },
  roles: [
    { fa: "نوازندهٔ آشنا به ردیف و دستگاه", en: "Radif-Informed Instrumentalist" },
    { fa: "آهنگساز موسیقی تلفیقی و فیلم", en: "Fusion & Film Composer" },
    { fa: "شنوندهٔ تحلیل‌گر موسیقی ایرانی", en: "Discerning Classical Listener" },
  ],
  stages: [
    {
      id: "microtones-koron-sori",
      title: { fa: "ریزپرده‌ها، کُرُن، سُری و تفاوت کوک ایرانی با پیانو", en: "Microtones, Koron, Sori & Non-Equal Tuning" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "می‌فهمید چرا موسیقی ایرانی در کلاویه‌های ۱۲تایی پیانو کامل جا نمی‌شود و فواصل ربع‌پرده (کُرُن و سُری) چگونه بار عاطفی شور، سه‌گاه و چهارگاه را می‌سازند.",
        en: "Discover why Persian tuning breaks out of 12-TET piano keys and how koron and sori microtones generate the signature color of Persian modes.",
      },
      topics: ["Koron", "Sori", "Quarter Tone", "Pitch", "Maqam"],
      skills: [
        { fa: "تشخیص شنیداری نت‌های کُرُن و سُری در مقایسه با بمل و دیز غربی", en: "Hear the distinct color of koron/sori microtones vs Western semitones" },
        { fa: "تنظیم کوک میکروتونال در سینتی‌سایزر یا شناخت پرده‌بندی تار و سه‌تار", en: "Configure microtonal tuning tables or read Tar/Setar fret placement" },
      ],
      resources: [
        { title: { fa: "معرفی نظام ردیف و دستگاه — یونسکو (میراث ناملموس)", en: "Radif of Iranian Music — UNESCO Intangible Heritage" }, url: "https://ich.unesco.org/en/RL/radif-of-iranian-music-00279", type: "docs" },
      ],
      visual: "intervals-scales-modes",
    },
    {
      id: "seven-dastgahs-five-avazes",
      title: { fa: "نقشهٔ هفت دستگاه و پنج آواز (شور، ماهور، چهارگاه…)", en: "The Seven Dastgahs & Five Avazes Map" },
      duration: { fa: "۲ تا ۳ هفته", en: "2–3 weeks" },
      summary: {
        fa: "شناخت خانوادهٔ بزرگ شور و چهار آوازش، شکوه ماهور، صلابت چهارگاه و رازآلودی همایون و اصفهان؛ همراه با نقش نت شاهد، ایست و متغیر.",
        en: "Navigate the Shur family and its four avazes alongside Mahur, Chahargah, Homayun, and Esfahan—learning the roles of shahed (witness) and ist (resting) pitches.",
      },
      topics: ["Dastgah", "Shur", "Mahur", "Chahargah", "Avaz"],
      skills: [
        { fa: "تشخیص شنیداری فضای عاطفی دستگاه‌های اصلی در کمتر از ۳۰ ثانیه", en: "Recognize major dastgahs by mood, witness tone, and cadential contour" },
        { fa: "درک تفاوت مفهومی «دستگاه» (مسیر ملودیک) با «گام» ثابت غربی", en: "Articulate how a dynamic dastgah journey differs from a static Western scale" },
      ],
      resources: [
        { title: { fa: "دایره‌المعارف ایرانیکا — مدخل دستگاه در موسیقی ایران", en: "Encyclopaedia Iranica — Dastgah" }, url: "https://www.iranicaonline.org/articles/dastgah", type: "docs" },
      ],
      visual: "intervals-scales-modes",
    },
    {
      id: "radif-gousheh-navigation",
      title: { fa: "منطق ردیف، سیر گوشه‌ها و اوج‌گیری در آواز", en: "Radif Architecture, Goushehs & Melodic Climax" },
      duration: { fa: "۲ تا ۳ هفته", en: "2–3 weeks" },
      summary: {
        fa: "درک اینکه یک اجرای اصیل چگونه از «درآمد» در منطقهٔ بم آغاز می‌شود، گوشه‌به‌گوشه به «اوج» صعود می‌کند و با «فرود» هوشمندانه به خانه برمی‌گردد.",
        en: "Trace the dramaturgy of a classical Persian suite—opening calmly in Daramad, climbing through higher goushehs to Ouj, and landing smoothly via Forud.",
      },
      topics: ["Radif", "Gousheh", "Tahrir", "Rubato", "Improvisation"],
      skills: [
        { fa: "تحلیل مسیر حرکت گوشه‌ها و درک کارکرد فرود (کادانس ایرانی)", en: "Track gousheh transitions and cadential forud formulas during listening" },
        { fa: "فهم پیوند وزن عروضی شعر کلاسیک فارسی با آوازِ مترآزاد و تحریر", en: "Connect Persian poetic meter to unmetered avaz phrasing and tahrir" },
      ],
      resources: [
        { title: { fa: "دایره‌المعارف ایرانیکا — مدخل ردیف", en: "Encyclopaedia Iranica — Radif" }, url: "https://www.iranicaonline.org/articles/radif", type: "docs" },
      ],
      visual: "harmonic-overtones-timbre",
    },
    {
      id: "persian-instruments-timbre",
      title: { fa: "سازشناسی ایرانی: تار، سه‌تار، سنتور، کمانچه و تنبک", en: "Persian Instruments: Tar, Setar, Santur & Tombak" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "آشنایی با فیزیک صدا، طنین، تکنیک‌های اجرایی (مضراب، ریز، آرشه و انگشت‌گذاری تنبک) و نحوهٔ درست میکروفون‌گذاری برای ضبط تمیز این سازها.",
        en: "Explore the acoustics, playing mechanics, and idiomatic timbres of Tar, Setar, Santur, and Tombak—plus how to record their delicate transients cleanly.",
      },
      topics: ["Tar & Setar", "Santur", "Tombak", "Timbre", "Harmonic Series"],
      skills: [
        { fa: "تشخیص طنین و نقش همنوازی سازهای زهی، بادی و کوبه‌ای ایرانی", en: "Distinguish timbral roles across plucked, hammered, bowed, and goblet drums" },
        { fa: "انتخاب میکروفون و فاصلهٔ مناسب برای ضبط سازهای پوست‌دار و سیم‌دار ایرانی", en: "Position condenser mics to capture Tar/Santur sparkle without harsh pick noise" },
      ],
      resources: [
        { title: { fa: "موزهٔ سازهای موسیقی — خانوادهٔ سازهای ایرانی", en: "The Met Museum — Instruments of Iran" }, url: "https://www.metmuseum.org/toah/hd/irnm/hd_irnm.htm", type: "docs" },
      ],
      visual: "harmonic-overtones-timbre",
    },
    {
      id: "metered-forms-fusion",
      title: { fa: "فرم‌های ضربی (چهارمضراب، تصنیف، رنگ) و تلفیق مدرن", en: "Metered Forms (Chaharmezrab, Tasnif, Reng) & Fusion" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "ساختار کامل کنسرت ایرانی از پیش‌درآمد و چهارمضراب تا تصنیف و رنگ، به‌علاوهٔ اصول هارمونیزه‌کردنِ محترمانهٔ موسیقی دستگاهی بدون از بین بردن هویت ریزپرده‌ها.",
        en: "Master classic metered forms—Pishdaramad, Chaharmezrab, Tasnif, Reng—and learn how to arrange modern fusion without clashing chords against quarter tones.",
      },
      topics: ["Chaharmezrab", "Tasnif", "Reng", "Odd Meter", "Arrangement"],
      skills: [
        { fa: "ساختاردهی یک اجرای کامل سنتی یا قطعهٔ تلفیقی با تعادل ضربی و بی‌ضرب", en: "Sequence unmetered avaz and driving 6/8 or 7/8 pieces for maximum emotional arc" },
        { fa: "استفاده از پدال‌نت‌ها و ویسینگ‌های باز برای همراهی سازگار با فواصل کُرُن", en: "Use open fifths and drone voicings that honor microtonal melodies cleanly" },
      ],
      resources: [
        { title: { fa: "آشنایی با فرم‌های موسیقی کلاسیک ایران — ایرانیکا", en: "Persian Classical Forms — Iranica" }, url: "https://www.iranicaonline.org/articles/music-history-i-pre-islamic-iran", type: "docs" },
      ],
      visual: "rhythm-meter-polyrhythm",
    },
  ],
};
