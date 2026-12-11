import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Music Learning Path 1/8: Practical Music Theory & Harmony from Zero (5 stages).
 * Consumed by: src/data/music/paths/index.ts
 */
export const musicTheoryHarmonyPath: LearningPath = {
  slug: "music-theory-harmony-from-zero",
  icon: "music",
  accent: "cyan",
  title: {
    fa: "تئوری کاربردی موسیقی و هارمونی از صفر",
    en: "Practical Music Theory & Harmony from Zero",
  },
  tagline: {
    fa: "فهم زبان نت‌ها، گام‌ها، آکوردها و دلیل احساسی پشت هر توالی هارمونیک — بدون خشک‌خوانی",
    en: "Understand notes, scales, chords, and the emotional physics behind progressions without dry memorization",
  },
  description: {
    fa: "از شناخت ۱۲ نت و فاصله‌ها تا ساختن آکوردها، دایرهٔ پنجم‌ها، پیوند نرم صداها (Voice Leading) و رنگ‌آمیزی مدال برای آهنگسازی و نوازندگی.",
    en: "Progress from the 12 chromatic pitches and intervals to triads, the Circle of Fifths, smooth voice leading, and modal color for songwriting and playing.",
  },
  level: "beginner",
  totalDuration: { fa: "۸ تا ۱۲ هفته", en: "8–12 weeks" },
  roles: [
    { fa: "نوازندهٔ آگاه به هارمونی", en: "Harmony-Fluent Instrumentalist" },
    { fa: "آهنگساز و ترانه‌سرا", en: "Songwriter & Composer" },
    { fa: "پرودیوسر موسیقی", en: "Music Producer" },
  ],
  stages: [
    {
      id: "notes-intervals-keyboard",
      title: { fa: "نقشهٔ ۱۲ نت، نیم‌پرده و فواصل صوتی", en: "The 12 Pitches, Semitones & Intervals" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "قبل از خواندن نت، نقشهٔ فیزیکی کلاویه‌های پیانو، مفهوم اکتاو، نیم‌پرده و شخصیت عاطفی فواصل اصلی (سوم، پنجم، هفتم) را با گوش و چشم می‌شناسید.",
        en: "Map the 12-note keyboard visually and by ear, mastering octaves, semitones, and the emotional fingerprints of core intervals.",
      },
      topics: ["Pitch", "Octave", "Semitone", "Interval", "Relative Pitch"],
      skills: [
        { fa: "پیدا کردن سریع هر نت و اکتاو آن روی کلاویه یا پیانورول", en: "Locate any pitch and octave effortlessly on a keyboard or piano roll" },
        { fa: "تشخیص تفاوت حسی سوم بزرگ (روشن) و سوم کوچک (درون‌گرا)", en: "Hear and build major vs minor thirds and perfect fifths immediately" },
      ],
      resources: [
        { title: { fa: "درس‌های تعاملی تئوری موسیقی (musictheory.net)", en: "Interactive Lessons — musictheory.net" }, url: "https://www.musictheory.net/lessons", type: "interactive" },
        { title: { fa: "آزمایشگاه رایگان آموزش موسیقی ابلتون", en: "Ableton Learning Music" }, url: "https://learningmusic.ableton.com/", type: "interactive" },
      ],
      visual: "intervals-scales-modes",
    },
    {
      id: "major-minor-scales-keys",
      title: { fa: "گام ماژور، مینور و سرکلیدها", en: "Major, Minor Scales & Key Signatures" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "با الگوی سادهٔ پرده و نیم‌پرده یاد می‌گیرید چطور بدون حفظ‌کردن، هر گام ماژور و مینور (طبیعی، هارمونیک، ملودیک) را در تمام ۱۲ کلید بسازید.",
        en: "Construct every major and minor scale (natural, harmonic, melodic) in all 12 keys using simple step patterns instead of rote charts.",
      },
      topics: ["Scale", "Major Scale", "Minor Scale", "Key Signature", "Transposition"],
      skills: [
        { fa: "ساختن سریع گام ماژور و مینور نسبی از هر نت دلخواه", en: "Derive any major scale and its relative minor on the spot" },
        { fa: "انتقال (ترانسپوز) یک آهنگ به گام مناسب صدای خواننده", en: "Transpose melodies cleanly to fit any vocalist’s comfortable range" },
      ],
      resources: [
        { title: { fa: "دورهٔ جامع تئوری موسیقی رایگان — Open Music Theory", en: "Open Music Theory (Free Textbook)" }, url: "https://viva.pressbooks.pub/openmusictheory/", type: "book" },
      ],
      visual: "intervals-scales-modes",
    },
    {
      id: "triads-sevenths-diatonic",
      title: { fa: "ساخت آکوردهای سه‌صدایی، هفتم و دایرهٔ پنجم‌ها", en: "Triads, Seventh Chords & Circle of Fifths" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "می‌بینید چگونه روی هر درجهٔ گام یک آکورد طبیعی (I, ii, iii, IV, V, vi, vii°) شکل می‌گیرد و دایرهٔ پنجم‌ها چطور تمام کلیدهای خویشاوند را به هم وصل می‌کند.",
        en: "Build diatonic triads and dominant sevenths on every scale degree and use the Circle of Fifths as a live harmonic compass.",
      },
      topics: ["Triad", "Dominant Seventh", "Circle of Fifths", "Chord Progression", "Cadence"],
      skills: [
        { fa: "ساخت و خواندن آکوردهای ماژور، مینور، کاسته و هفتم نمایان (V7)", en: "Build and recognize major, minor, diminished, and dominant 7th chords" },
        { fa: "طراحی توالی آکوردهای روان مثل I–V–vi–IV و ii–V–I با کادانس دقیق", en: "Write smooth I–V–vi–IV and ii–V–I progressions with purposeful cadences" },
      ],
      resources: [
        { title: { fa: "راهنمای آکوردها و توالی‌ها — Ableton", en: "Chords & Progressions — Ableton" }, url: "https://learningmusic.ableton.com/chords/chords.html", type: "interactive" },
      ],
      visual: "circle-of-fifths-harmony",
    },
    {
      id: "inversions-voice-leading",
      title: { fa: "معکوس آکوردها، ویسینگ و پیوند نرم صداها", en: "Inversions, Voicings & Smooth Voice Leading" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "راز حرفه‌ای شنیده شدن آکوردهای پیانو و سینت: نگه داشتن نت‌های مشترک و حرکت پله‌پله با معکوس‌ها تا هارمونی به‌جای پرش‌های خشک، آواز بخواند.",
        en: "Turn boxy block chords into pro piano and synth parts by holding common tones, opening voicings, and connecting lines smoothly.",
      },
      topics: ["Inversion", "Voicing", "Voice Leading", "Counterpoint", "Lead Sheet"],
      skills: [
        { fa: "تبدیل توالی آکورد ساده به ویسینگ باز و روان بدون گنگی در رجیستر بم", en: "Convert root-position blocks into open, clean voicings" },
        { fa: "ساختن خط بیس پیوسته و ملودیک با کمک معکوس اول و دوم", en: "Craft stepwise bass lines using first and second chord inversions" },
      ],
      resources: [
        { title: { fa: "راهنمای ویس‌لیدینگ و کنترپوان — Open Music Theory", en: "Voice Leading — Open Music Theory" }, url: "https://viva.pressbooks.pub/openmusictheory/", type: "docs" },
      ],
      visual: "circle-of-fifths-harmony",
    },
    {
      id: "modes-borrowed-chords-modulation",
      title: { fa: "مدهای هفت‌گانه، آکوردهای قرضی و تغییر گام", en: "Modes, Modal Interchange & Modulation" },
      duration: { fa: "۲ تا ۳ هفته", en: "2–3 weeks" },
      summary: {
        fa: "پا فراتر از ماژور و مینور می‌گذارید: رنگ‌های دورین، فریژین و لیدین، قرض گرفتن آکورد از گام موازی (مثل iv مینور در ماژور) و مدولاسیون سینمایی.",
        en: "Step beyond plain major/minor into Dorian, Phrygian, Lydian, borrowed parallel chords, and dramatic mid-song key changes.",
      },
      topics: ["Mode", "Modal Interchange", "Modulation", "Dissonance", "Cadence"],
      skills: [
        { fa: "استفاده از مدهای دورین، لیدین و فریژین برای خلق فضاهای خاص", en: "Choose modes deliberately for sci-fi, funk, cinematic, or dark vibes" },
        { fa: "تزریق رنگ عاطفی ناگهانی با آکوردهای قرضی و تغییر گام بی‌درز", en: "Inject bittersweet lift via modal interchange and smooth pivot modulations" },
      ],
      resources: [
        { title: { fa: "مقالات تئوری و آهنگسازی کالج برکلی", en: "Berklee Online — Music Theory Articles" }, url: "https://online.berklee.edu/takenote/", type: "docs" },
      ],
      visual: "intervals-scales-modes",
    },
  ],
};
