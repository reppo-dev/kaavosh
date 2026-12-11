import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Music Learning Path 2/8: Rhythm, Ear Training, Melody & Songwriting (5 stages).
 * Consumed by: src/data/music/paths/index.ts
 */
export const rhythmEarSongwritingPath: LearningPath = {
  slug: "rhythm-ear-training-songwriting",
  icon: "drum",
  accent: "amber",
  title: {
    fa: "ریتم، گوش‌سپاری، ملودی و ترانه‌سرایی",
    en: "Rhythm, Ear Training, Melody & Songwriting",
  },
  tagline: {
    fa: "ساعت درونیِ دقیق، گوشِ تیز برای درآوردن آهنگ‌ها و هنر ساختن ملودی‌ها و هوک‌های ماندگار",
    en: "Build an unshakable internal clock, transcribe songs by ear, and write memorable melodies and hooks",
  },
  description: {
    fa: "مسیر عملی برای نوازندگان و ترانه‌سرایان: از ریزتقسیم ضرب، سنکوپ و پلی‌ریتم تا سلفژ کاربردی، شکل‌دهی فراز ملودیک و معماری ورس تا کورس.",
    en: "A practical roadmap covering rhythmic subdivisions, syncopation, polyrhythms, relative-pitch ear training, melodic contour, and full song architecture.",
  },
  level: "all",
  totalDuration: { fa: "۸ تا ۱۰ هفته", en: "8–10 weeks" },
  roles: [
    { fa: "ترانه‌سرا و ملودی‌ساز", en: "Songwriter & Topliner" },
    { fa: "نوازندهٔ مسلط به ریتم و گروو", en: "Groove-Locked Performer" },
    { fa: "مربی گوش‌سپاری و سلفژ", en: "Ear-Trained Musician" },
  ],
  stages: [
    {
      id: "pulse-subdivisions-pocket",
      title: { fa: "نبض درونی، ریزتقسیم و تمرین مترونوم", en: "Internal Pulse, Subdivisions & Metronome Craft" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "یاد می‌گیرید چگونه ساعت درونی خود را با ریزتقسیم‌های چنگ، تریوله و دولاچنگ بسازید و مترونوم را به‌جای نگهبان خشک، هم‌نواز زنده کنید.",
        en: "Lock your internal clock across eighth notes, triplets, and sixteenth subdivisions using backbeat metronome drills.",
      },
      topics: ["Tempo (BPM)", "Beat", "Subdivision", "Metronome", "Downbeat"],
      skills: [
        { fa: "حفظ تمپوی ثابت حتی وقتی مترونوم فقط روی ضرب ۲ و ۴ می‌زند", en: "Stay dead-on tempo when the click drops to beats 2 and 4" },
        { fa: "جابه‌جایی روان میان ریزتقسیم دوتایی، تریوله و چهارتایی", en: "Switch cleanly between straight eighths, triplets, and sixteenths" },
      ],
      resources: [
        { title: { fa: "آزمایشگاه ریتم و بیت ابلتون", en: "Ableton Learning Music — Beats" }, url: "https://learningmusic.ableton.com/make-beats/make-beats.html", type: "interactive" },
      ],
      visual: "rhythm-meter-polyrhythm",
    },
    {
      id: "syncopation-swing-odd-meters",
      title: { fa: "سنکوپ، سویینگ، پلی‌ریتم و وزن‌های لنگ", en: "Syncopation, Swing, Polyrhythms & Odd Meters" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "رمز جان‌بخشی به ریتم: تأکیدهای خارج از ضرب، کشش نامتقارن سویینگ، هم‌زمانی ۳ به ۲ و شمارش طبیعی وزن‌های لنگ ۵/۸ و ۷/۸.",
        en: "Give any groove undeniable bounce with syncopated offbeats, natural swing, 3:2 polyrhythms, and fluid 5/8 and 7/8 groupings.",
      },
      topics: ["Syncopation", "Swing", "Groove", "Polyrhythm", "Odd Meter"],
      skills: [
        { fa: "تبدیل یک الگوی ریتمیک خشک به گروو انسانی و رقصان", en: "Turn stiff grid patterns into infectious, breathing grooves" },
        { fa: "اجرا و درک وزن‌های نامتقارن ۵/۸، ۷/۸ و پلی‌ریتم ۳ به ۲", en: "Feel and count 5/8, 7/8 odd meters and 3-against-2 polyrhythms" },
      ],
      resources: [
        { title: { fa: "تمرین‌های ریتمیک — Teoria", en: "Rhythm Exercises — Teoria" }, url: "https://www.teoria.com/en/exercises/", type: "interactive" },
      ],
      visual: "rhythm-meter-polyrhythm",
    },
    {
      id: "relative-pitch-ear-training",
      title: { fa: "گوش نسبی، سلفژ کاربردی و درآوردن آهنگ با گوش", en: "Relative Pitch, Solfege & Transcribing by Ear" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "با تمرین روزانهٔ ۱۰ دقیقه‌ایِ تشخیص درجات گام، کیفیت آکوردها و خط بیس، یاد می‌گیرید هر قطعه‌ای را بدون تکیه به تبلچر درآورید.",
        en: "Train ten minutes daily on scale degrees, chord qualities, and bass movement so you can figure out real songs directly by ear.",
      },
      topics: ["Relative Pitch", "Solfege", "Interval", "Pitch", "Sight-Reading"],
      skills: [
        { fa: "تشخیص شنیداری آکوردهای I, IV, V, vi و حرکت بیس در آهنگ‌های واقعی", en: "Identify I, IV, V, vi chord progressions directly from recordings" },
        { fa: "خواندن و نوشتن فواصل پایه و ملودی‌های کوتاه با سلفژ دوِ متحرک", en: "Sing back short melodies and intervals accurately using movable-Do" },
      ],
      resources: [
        { title: { fa: "تمرین‌های رایگان گوش‌سپاری — musictheory.net", en: "Ear Training Exercises — musictheory.net" }, url: "https://www.musictheory.net/exercises", type: "interactive" },
      ],
      visual: "intervals-scales-modes",
    },
    {
      id: "melody-contour-motifs",
      title: { fa: "موتیف، قوس ملودیک و تنفس جمله‌ها", en: "Motifs, Melodic Contour & Phrasing" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "چگونه یک ایدهٔ کوچک ۳نتی را با تکرار، پرسش و پاسخ، اوج‌گیری رجیستر و سکوت‌های هوشمند به یک ملودی فراموش‌نشدنی تبدیل کنید.",
        en: "Develop tiny 3-note motifs using call-and-response, register peaks, contrast, and deliberate rests into unforgettable vocal or instrumental lines.",
      },
      topics: ["Melody", "Motif", "Phrase", "Hook", "Articulation"],
      skills: [
        { fa: "ایجاد کنتراست واضح میان ملودی ورس (آرام/مکالمه‌ای) و کورس (باز/اوج‌دار)", en: "Contrast conversational verse melodies against soaring chorus hooks" },
        { fa: "پرهیز از شلوغی بی‌وقفه با جمله‌بندی و سکوت‌های به‌موقع", en: "Use rests and rhythmic motifs so hooks stick after one listen" },
      ],
      resources: [
        { title: { fa: "اصول ملودی‌سازی — Ableton Learning Music", en: "Making Melodies — Ableton" }, url: "https://learningmusic.ableton.com/melodies/melodies.html", type: "interactive" },
      ],
      visual: "circle-of-fifths-harmony",
    },
    {
      id: "song-structure-dynamics",
      title: { fa: "معماری ترانه، تنظیم داینامیک و دمو گرفتن", en: "Song Architecture, Dynamic Arc & Demoing" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "چیدن کامل پازل آهنگ از اینترو تا اوترو، مدیریت انرژی و داینامیک در طول ۳ دقیقه، و تبدیل ایدهٔ خام به دموی کامل قابل‌تنظیم.",
        en: "Map complete song structure from intro to bridge and outro, manage energy curves across 3 minutes, and record a compelling arrangement demo.",
      },
      topics: ["Arrangement", "Dynamics", "Hook", "Lead Sheet", "Improvisation"],
      skills: [
        { fa: "طراحی نقشهٔ انرژی قطعه برای جلوگیری از یکنواختی و خستگی شنونده", en: "Shape dynamic lift and drop across verses, pre-chorus, chorus, and bridge" },
        { fa: "نوشتن لیدشیت تمیز و ضبط دموی منسجم برای همکاری با گروه یا تنظیم‌کننده", en: "Produce a clear lead sheet and tight arrangement demo for collaborators" },
      ],
      resources: [
        { title: { fa: "راهنمای ساختار ترانه — Ableton", en: "Song Structure — Ableton" }, url: "https://learningmusic.ableton.com/song-structure/song-structure.html", type: "interactive" },
      ],
      visual: "rhythm-meter-polyrhythm",
    },
  ],
};
