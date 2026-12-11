import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Music Learning Path 6/8: Synthesis, Sound Design & Foley (5 stages).
 * Consumed by: src/data/music/paths/index.ts
 */
export const synthesisSoundDesignPath: LearningPath = {
  slug: "synthesis-sound-design-foley",
  icon: "audio-waveform",
  accent: "amber",
  title: {
    fa: "سینتی‌سایزر، سنتز صدا و طراحی صوتی (Sound Design)",
    en: "Synthesis, Sound Design & Sonic Textures",
  },
  tagline: {
    fa: "به‌جای گشتن بی‌انتها میان هزاران پریست، یاد بگیرید هر صدایی را که در ذهن دارید از صفر بسازید",
    en: "Stop scrolling endlessly through presets—build any bass, pad, lead, or cinematic texture from scratch",
  },
  description: {
    fa: "سفر عمیق از فیزیک شکل موج‌ها و سنتز کاهشی (اسیلاتور، فیلتر، ADSR، LFO) تا سنتز FM، ویوتیبل، گرنولار، دنیای ماژولار و طراحی صدا با فولی.",
    en: "A comprehensive journey from raw waveforms and subtractive synthesis through FM, wavetable, granular, modular routing, and organic foley sound design.",
  },
  level: "intermediate",
  totalDuration: { fa: "۸ تا ۱۰ هفته", en: "8–10 weeks" },
  roles: [
    { fa: "طراح صدا (Sound Designer)", en: "Sound Designer (Music & Games)" },
    { fa: "آهنگساز موسیقی الکترونیک و فیلم", en: "Electronic & Film Synth Composer" },
    { fa: "سازندهٔ پریست و بانک صدا", en: "Synth Programmer" },
  ],
  stages: [
    {
      id: "waveforms-overtones-physics",
      title: { fa: "فیزیک موج‌ها، سری هارمونیک و رنگ صوتی (Timbre)", en: "Waveforms, Harmonic Series & Timbre Physics" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "درک دقیق تفاوت طیف فرکانسی موج سینوسی (خالص)، دندانه‌اره‌ای (همهٔ هارمونیک‌ها)، مربعی (هارمونیک‌های فرد) و مثلثی و اینکه چرا هر کدام حس خاصی می‌سازند.",
        en: "See and hear how sine, sawtooth, square, and triangle oscillators differ in overtone structure and pick the right raw wave for every patch.",
      },
      topics: ["Oscillator", "Sine Wave", "Sawtooth Wave", "Square Wave", "Harmonic Series"],
      skills: [
        { fa: "تشخیص شنیداری نوع موج پایهٔ سینتی‌سایزر در آهنگ‌های واقعی", en: "Recognize sine, saw, and square synth patches by ear immediately" },
        { fa: "ساخت ساب‌بیس تمیز با سینوسی و لیدهای پهن با یونیسون و دیتیون", en: "Combine clean sine subs with detuned saw layers cleanly" },
      ],
      resources: [
        { title: { fa: "آموزش تعاملی سینتی‌سایزر ابلتون (Learning Synths)", en: "Ableton Learning Synths (Interactive)" }, url: "https://learningsynths.ableton.com/", type: "interactive" },
      ],
      visual: "harmonic-overtones-timbre",
    },
    {
      id: "subtractive-filters-adsr",
      title: { fa: "سنتز کاهشی: فیلتر پایین‌گذر، رزونانس و انولوپ ADSR", en: "Subtractive Synthesis: Filters, Resonance & ADSR" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "موتور اصلی تمام سینت‌های کلاسیک: چطور با یک موج دندانه‌اره‌ای، فیلتر پایین‌گذر و دو انولوپ ADSR (یکی برای حجم و یکی برای فیلتر)، هم بیس پلاکی، هم برنجی و هم پد ابری بسازید.",
        en: "Turn one saw wave into plucks, punchy basses, brass swells, and silky pads by sculpting cutoff, resonance, amp ADSR, and filter ADSR.",
      },
      topics: ["Subtractive Synthesis", "Low-Pass Filter", "Cutoff Frequency", "Filter Resonance", "ADSR Envelope"],
      skills: [
        { fa: "ساخت ۴ صدای بنیادی (Pluck، Pad، Bass، Lead) از یک صفحهٔ Init خالی", en: "Program pluck, pad, bass, and lead patches from an initialized blank synth" },
        { fa: "ایجاد ضربهٔ تیز در بیس و کیک سنتتیک با انولوپ سریع روی فیلتر و پیتچ", en: "Shape snappy synth percussion with millisecond pitch and filter envelopes" },
      ],
      resources: [
        { title: { fa: "مجموعهٔ مرجع Synth Secrets — Sound On Sound", en: "Synth Secrets Series — Sound On Sound" }, url: "https://www.soundonsound.com/series/synth-secrets-sound-sound", type: "docs" },
      ],
      visual: "adsr-envelope-synthesis",
    },
    {
      id: "lfo-modulation-unison",
      title: { fa: "حرکت و زندگی در صدا: LFO، ماتریس مدولاسیون و یونیسون", en: "LFOs, Modulation Matrix & Unison Width" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "راز تفاوت یک صدای سینتی بی‌جان با صدای گرم و حرفه‌ای: افزودن ریزلرزش‌های غیرتکراری با LFO، اتصال ولاسیتی به فیلتر و استفادهٔ هوشمندانه از یونیسون و آرپژیاتور.",
        en: "Bring static patches alive using subtle pitch drift LFOs, velocity-to-cutoff mapping, stereo unison detuning, and rhythmic arpeggiators.",
      },
      topics: ["LFO", "Modulation Matrix", "Unison & Detune", "Arpeggiator", "Vibrato"],
      skills: [
        { fa: "طراحی صداهای واکنش‌گرا که با شدت نواختن و مدویل تغییر رنگ می‌دهند", en: "Wire velocity and mod-wheel expression in the modulation matrix" },
        { fa: "ایجاد حس آنالوگ زنده بدون خراب کردن سازگاری مونو", en: "Add organic analog drift and stereo width while keeping mono intact" },
      ],
      resources: [
        { title: { fa: "آموزش مدولاسیون و LFO — Ableton Learning Synths", en: "LFOs & Modulation — Ableton Learning Synths" }, url: "https://learningsynths.ableton.com/en/recipes", type: "interactive" },
      ],
      visual: "adsr-envelope-synthesis",
    },
    {
      id: "fm-wavetable-modern-synthesis",
      title: { fa: "سنتز مدرن: FM، جدول موج (Wavetable) و بیس‌های امروزی", en: "Modern Synthesis: FM & Wavetable Sound Design" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "ورود به رنگ‌های بلورین، فلزی و متغیر در زمان: منطق Carrier و Modulator در سنتز FM و حرکت پویا میان صدها شکل موج در سینت‌های ویوتیبل مثل Vital و Serum.",
        en: "Master Carrier/Modulator ratios in FM synthesis for glassy keys and modern bass, plus morphing spectra in wavetable synths like Vital.",
      },
      topics: ["FM Synthesis", "Wavetable Synthesis", "Overtone", "Saturation", "Cutoff Frequency"],
      skills: [
        { fa: "ساخت پیانوی الکتریک زنگ‌دار و بیس‌های مدرن پرجزئیات با FM", en: "Dial in crisp FM bells, electric pianos, and punchy modern bass tones" },
        { fa: "متحرک‌سازی جدول موج با انولوپ و LFO برای صداهای سینمایی", en: "Morph wavetable positions dynamically to keep electronic leads evolving" },
      ],
      resources: [
        { title: { fa: "سینتی‌سایزر رایگان ویوتیبل Vital (مستندات و دریافت)", en: "Vital Spectral Warping Wavetable Synth" }, url: "https://vital.audio/", type: "interactive" },
      ],
      visual: "harmonic-overtones-timbre",
    },
    {
      id: "granular-modular-foley-design",
      title: { fa: "سنتز گرنولار، منطق ماژولار و لایه‌گذاری فولی سینمایی", en: "Granular Clouds, Modular Patching & Foley Layering" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "آزادی کامل طراحی صدا: تبدیل ضبط‌های موبایلی به ابرهای صوتی گرنولار، آشنایی با جریان ولتاژ کنترلی (CV) در دنیای ماژولار (VCV Rack) و ترکیب فولی واقعی با سینت.",
        en: "Turn everyday recordings into cinematic granular clouds, grasp CV patching inside VCV Rack, and fuse real foley with synthetic layers for film and games.",
      },
      topics: ["Granular Synthesis", "Modular Synth", "Foley", "Reverb", "Delay"],
      skills: [
        { fa: "ساخت بافت‌های امبینت و افکت‌های سینمایی از هر صدای روزمره با گرنولار", en: "Transform raw vocal or acoustic samples into lush ambient clouds" },
        { fa: "بستن یک پچ کامل سنتز در محیط ماژولار مجازی (VCV Rack)", en: "Patch an end-to-end generative voice in modular CV workflows" },
      ],
      resources: [
        { title: { fa: "محیط رایگان سینتی‌سایزر ماژولار VCV Rack", en: "VCV Rack — Open-Source Virtual Eurorack" }, url: "https://vcvrack.com/", type: "interactive" },
      ],
      visual: "eq-frequency-spectrum",
    },
  ],
};
