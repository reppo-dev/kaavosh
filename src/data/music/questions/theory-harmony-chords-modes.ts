import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Music Questions Track 1/8: Theory, Harmony, Chords & Modes (15 Qs: 5 junior, 5 mid, 5 senior).
 * Consumed by: src/data/music/questions/index.ts
 */
export const theoryHarmonyQuestions: InterviewField = {
  slug: "theory-harmony-chords-modes",
  title: {
    fa: "تئوری موسیقی، آکوردها، مدها و ویس‌لیدینگ",
    en: "Music Theory, Chords, Modes & Voice Leading",
  },
  description: {
    fa: "چرا برخی آکوردها حس خانه می‌دهند، چطور با دایرهٔ پنجم‌ها گام عوض کنیم و چطور هارمونی روان بنویسیم.",
    en: "Why chords create tension and home, navigating the Circle of Fifths, modal color, and smooth voice leading.",
  },
  icon: "music",
  accent: "cyan",
  questions: [
    {
      id: "mus-th-01",
      difficulty: "junior",
      tags: ["Major Scale", "Minor Scale", "Interval"],
      question: {
        fa: "چه تک‌نتی باعث می‌شود یک آکورد یا گام بلافاصله «ماژور (شاد/روشن)» یا «مینور (جدی/درون‌گرا)» شنیده شود؟",
        en: "Which single note instantly flips a chord or scale between bright major and reflective minor?",
      },
      quickAnswer: {
        fa: "درجهٔ سوم (Third)! اگر سوم از نت پایه ۴ نیم‌پرده فاصله داشته باشد (سوم بزرگ) آکورد ماژور است و اگر فقط یک نیم‌پرده پایین‌تر بیاید (۳ نیم‌پرده، سوم کوچک) همان آکورد فوراً مینور می‌شود.",
        en: "The third degree! Four semitones above the root creates a bright major third, while dropping that single note one semitone (to 3 semitones) turns the chord minor.",
      },
      steps: [
        {
          title: { fa: "پایه و پنجم فقط اسکلت ثابت‌اند", en: "Root and fifth are neutral pillars" },
          detail: {
            fa: "در هر دو آکورد دو ماژور (C–E–G) و دو مینور (C–Eb–G)، نت‌های C و G دقیقاً یکسان‌اند و فقط حس قدرت و پایداری می‌دهند.",
            en: "In both C major (C–E–G) and C minor (C–Eb–G), the root and fifth stay identical—they supply stability, not mood.",
          },
        },
        {
          title: { fa: "سوم، رنگ عاطفی را تعیین می‌کند", en: "The third delivers emotional color" },
          detail: {
            fa: "تغییر تنها نت وسط از E به Eb کل رنگ هارمونیک آکورد را از روشن به سایه‌دار تغییر می‌دهد.",
            en: "Shifting just the middle note down one half-step transforms the emotional color instantly.",
          },
        },
      ],
      followUps: [
        { fa: "اگر سوم را کلاً حذف کنیم (پاورکورد در راک)، چه حسی ایجاد می‌شود؟", en: "What happens emotionally when rock power chords omit the third completely?" },
      ],
      visual: "intervals-scales-modes",
      vocab: ["Major Scale", "Minor Scale", "Triad", "Interval"],
    },
    {
      id: "mus-th-02",
      difficulty: "junior",
      tags: ["Octave", "Pitch", "Frequency"],
      question: {
        fa: "چرا دو نت با فاصلهٔ یک «اکتاو» (مثلاً لا ۴۴۰ و لا ۸۸۰ هرتز) با اینکه زیر و بم‌اند، در گوش شبیه «یک نت» حس می‌شوند؟",
        en: "Why do two notes an octave apart (like A 440 Hz and A 880 Hz) feel like the same pitch identity?",
      },
      quickAnswer: {
        fa: "چون بسامد نت بالایی دقیقاً ۲ برابر نت پایینی است (نسبت ۲:۱). قله‌های موج بالایی هر بار دقیقاً روی قله‌های موج پایینی می‌افتند و تمام هارمونیک‌های آن زیرمجموعهٔ نت پایینی هستند.",
        en: "Because the upper frequency is an exact 2:1 mathematical multiple of the lower note—every wave crest aligns perfectly and shares the same harmonic overtone grid.",
      },
      steps: [
        {
          title: { fa: "ساده‌ترین نسبت فیزیکی در طبیعت", en: "Nature’s simplest frequency ratio" },
          detail: {
            fa: "بعد از هم‌صدا (۱:۱)، نسبت ۲:۱ ساده‌ترین نسبت در فیزیک موج است و مغز آن را بدون هیچ اصطکاک صوتی یکپارچه پردازش می‌کند.",
            en: "After unison (1:1), 2:1 has zero wave friction, so the brain perceives octave equivalence across every world culture.",
          },
        },
      ],
      visual: "harmonic-overtones-timbre",
      vocab: ["Octave", "Pitch", "Frequency (Hz)", "Harmonic Series"],
    },
    {
      id: "mus-th-03",
      difficulty: "junior",
      tags: ["Chord Progression", "Cadence"],
      question: {
        fa: "چرا توالی آکورد I–V–vi–IV در صدها ترانهٔ معروف پاپ و راک تا این اندازه طبیعی و ماندگار است؟",
        en: "Why does the I–V–vi–IV chord progression feel so effortlessly satisfying across hundreds of hit songs?",
      },
      quickAnswer: {
        fa: "چون هر سه کارکرد بنیادی هارمونی را در یک چرخهٔ ۴میزانی کامل می‌کند: خانهٔ پایدار (I)، تنش و حرکت (V)، پیچش احساسیِ مینور (vi) و گشودگیِ آمادهٔ بازگشت (IV).",
        en: "It weaves every core harmonic function into four bars: home (I), forward tension (V), bittersweet minor twist (vi), and warm lift (IV) looping smoothly back home.",
      },
      steps: [
        {
          title: { fa: "تعادل ماژور و مینور", en: "Balancing bright and reflective colors" },
          detail: {
            fa: "حضور یک آکورد مینور نسبی (vi) بین سه آکورد ماژور جلوی ساده‌انگاری را می‌گیرد و به ملودی اجازه می‌دهد هم شاد و هم عمیق شنیده شود.",
            en: "Dropping the relative minor (vi) among three major chords prevents monotony and supports both uplifting and nostalgic lyrics.",
          },
        },
      ],
      visual: "circle-of-fifths-harmony",
      vocab: ["Chord Progression", "Triad", "Cadence", "Major Scale"],
    },
    {
      id: "mus-th-04",
      difficulty: "junior",
      tags: ["Circle of Fifths", "Key Signature"],
      question: {
        fa: "دایرهٔ پنجم‌ها (Circle of Fifths) دقیقاً چه کاربرد عملی برای نوازنده و آهنگساز دارد؟",
        en: "How is the Circle of Fifths actually useful in real songwriting and playing—not just exams?",
      },
      quickAnswer: {
        fa: "مثل یک نقشهٔ خویشاوندی فوری است: هر کلیدی را انتخاب کنی، دو همسایهٔ چپ و راستش (IV و V) و سه کلید مینور زیر آن‌ها، دقیقاً ۶ آکورد اصلیِ همان گام هستند که بی‌دردسر کنار هم می‌نشینند.",
        en: "It’s an instant chord-family map: pick any key, and its immediate left/right neighbors (IV and V) plus their three inner relative minors are the 6 core chords of that key.",
      },
      steps: [
        {
          title: { fa: "پیدا کردن آکوردهای سازگار در ۲ ثانیه", en: "Find compatible chords in 2 seconds" },
          detail: {
            fa: "در کلید C، همسایه‌ها F (IV) و G (V) هستند و مینورهای داخلی‌شان Am, Dm, Em—همان پالت کامل گام دو ماژور.",
            en: "Around C sit F and G, paired inside with Am, Dm, and Em—giving you the complete diatonic palette instantly.",
          },
        },
      ],
      visual: "circle-of-fifths-harmony",
      vocab: ["Circle of Fifths", "Key Signature", "Chord Progression", "Modulation"],
    },
    {
      id: "mus-th-05",
      difficulty: "junior",
      tags: ["Transposition", "Capo"],
      question: {
        fa: "آهنگی برای صدای خواننده زیادی زیر است؛ چطور بدون تغییر حال‌وهوای آهنگ آن را پایین بیاوریم؟",
        en: "A song sits too high for a singer’s voice—how do you fix it without changing the song’s feel?",
      },
      quickAnswer: {
        fa: "کل آکوردها و ملودی را به تعداد مساویِ نیم‌پرده پایین بیاورید (Transposition)—مثلاً از دو ماژور (C) سه نیم‌پرده به لا ماژور (A). چون فاصلهٔ درونی آکوردها ثابت می‌ماند، احساس آهنگ دقیقاً حفظ می‌شود.",
        en: "Transpose every chord and melody down by the same number of semitones (e.g., C major down 3 semitones to A major)—preserving every interval keeps the exact emotional identity.",
      },
      steps: [
        {
          title: { fa: "از اعداد رومی (I, IV, V, vi) استفاده کن", en: "Think in Roman numerals (I–V–vi–IV)" },
          detail: {
            fa: "اگر آهنگ را به‌جای نام نت‌ها با درجهٔ آکورد بخوانی، جابه‌جایی به هر گام جدیدی در چند ثانیه انجام می‌شود.",
            en: "Thinking by harmonic function lets you relocate a song to any singer’s sweet spot effortlessly.",
          },
        },
      ],
      vocab: ["Transposition", "Semitone", "Capo", "Key Signature"],
    },
    {
      id: "mus-th-06",
      difficulty: "mid",
      tags: ["Dominant Seventh", "Cadence", "Dissonance"],
      question: {
        fa: "چرا آکورد هفتم نمایان (مثلاً G7) این‌قدر قوی ما را به سمت آکورد خانه (C) می‌کشد؟",
        en: "What makes a Dominant Seventh chord (like G7) pull so magnetically toward the home chord (C)?",
      },
      quickAnswer: {
        fa: "در دل G7 (نت‌های G–B–D–F) یک فاصلهٔ پرتنش «تریتون» میان B و F پنهان است. گوش به‌طور طبیعی می‌خواهد B نیم‌پرده بالا برود به C و F نیم‌پرده پایین بیاید به E—که دقیقاً قلب آکورد دو ماژور است.",
        en: "G7 contains an unstable tritone between B and F: B longs to step up a half-step to C, while F pulls down a half-step to E—collapsing straight into C major.",
      },
      steps: [
        {
          title: { fa: "دو کشش نیم‌پرده‌ایِ هم‌زمان", en: "Two simultaneous half-step magnets" },
          detail: {
            fa: "این حرکتِ دوگانهٔ نیم‌پرده‌ای (Leading Tone بالا و Seventh پایین) قوی‌ترین حس فرود (Cadence) در کل هارمونی کلاسیک و جز است.",
            en: "That twin semitone resolution creates the strongest sense of arrival in Western harmony.",
          },
        },
      ],
      visual: "circle-of-fifths-harmony",
      vocab: ["Dominant Seventh", "Dissonance", "Cadence", "Interval"],
    },
    {
      id: "mus-th-07",
      difficulty: "mid",
      tags: ["Inversion", "Voice Leading"],
      question: {
        fa: "چرا آکوردهای پیانویی که در پیانورول می‌چینم خشک و «پله‌پله» به نظر می‌رسند و چطور حرفه‌ای‌شان کنم؟",
        en: "Why do my MIDI piano chords sound blocky and jumpy, and how do pros smooth them out?",
      },
      quickAnswer: {
        fa: "احتمالاً همهٔ آکوردها را در حالت پایه (Root Position) چیده‌اید و کل دست مدام بالا و پایین می‌پرد. با استفاده از معکوس آکوردها (Inversions) و پیوند صدا (Voice Leading)، نت‌های مشترک را ثابت نگه دارید و بقیه را فقط یک پله حرکت دهید.",
        en: "Root-position blocks force every note to jump awkwardly. Apply chord inversions and voice leading: keep shared common tones stationary and move other notes by the smallest step.",
      },
      steps: [
        {
          title: { fa: "نت‌های مشترک را تکان نده", en: "Anchor common tones across chords" },
          detail: {
            fa: "در حرکت از C (C–E–G) به F (C–F–A)، نت C مشترک است؛ فقط E به F و G به A می‌رود تا هارمونی مثل کرِ انسانی نرم بچرخد.",
            en: "Moving from C (C–E–G) to F (C–F–A) keeps C anchored while E→F and G→A glide smoothly.",
          },
        },
        {
          title: { fa: "بیس را جدا از ویسینگ وسط بنواز", en: "Separate the bass from mid voicings" },
          detail: {
            fa: "نت پایه را یک اکتاو پایین‌تر در دست چپ بگذار و آکورد را باز بچین تا رجیستر میانی گنگ نشود.",
            en: "Drop the root an octave lower and open the middle voicing so low harmonics don’t clash.",
          },
        },
      ],
      visual: "circle-of-fifths-harmony",
      vocab: ["Inversion", "Voice Leading", "Voicing", "Piano Roll"],
    },
    {
      id: "mus-th-08",
      difficulty: "mid",
      tags: ["Mode", "Scale"],
      question: {
        fa: "مدهای موسیقی (دورین، فریژین، لیدین…) چه فرقی با گام ماژور دارند وقتی همان نت‌ها را به کار می‌برند؟",
        en: "If D Dorian uses the exact same white keys as C Major, why does it sound completely different?",
      },
      quickAnswer: {
        fa: "چون «مرکز ثقل (نت خانه)» عوض می‌شود! وقتی کل قطعه روی D (رِ) فرود می‌آید، فواصل نسبت به رِ سنجیده می‌شوند (سوم کوچک + ششم بزرگ)، که رنگی رازآلود و خنک می‌سازد که هیچ شباهتی به C ماژور ندارد.",
        en: "Because the tonal center shifts! Grounding the bass and cadences on D changes every interval relative to home—giving you a minor third plus a bright raised sixth.",
      },
      steps: [
        {
          title: { fa: "نت پدال یا کادانس، مد را تثبیت می‌کند", en: "A drone or cadence locks in the mode" },
          detail: {
            fa: "روی یک نت بمِ ثابت رِ، گام‌های D مینور طبیعی (Bb) و D دورین (B طبیعی) را مقایسه کن؛ همان یک نت ششم بزرگ تمام جادوی دورین است.",
            en: "Play over a steady D pedal tone and hear how B natural immediately transforms natural minor into cool Dorian.",
          },
        },
      ],
      visual: "intervals-scales-modes",
      vocab: ["Mode", "Scale", "Major Scale", "Minor Scale"],
    },
    {
      id: "mus-th-09",
      difficulty: "mid",
      tags: ["Minor Scale", "Cadence"],
      question: {
        fa: "چرا در گام مینور اغلب به‌جای آکورد v مینور، از آکورد V ماژور (مثلاً E7 در لا مینور) استفاده می‌کنند؟",
        en: "Why do minor-key songs constantly use a major V chord (like E7 in A minor) instead of minor v?",
      },
      quickAnswer: {
        fa: "در مینور طبیعی بین درجهٔ هفتم (G) و پایه (A) یک پرده فاصله است که کشش فرودش ضعیف است. بالا بردن هفتم به G# (مینور هارمونیک) نتِ محسوس (Leading Tone) می‌سازد که مثل آهنربا به A می‌چسبد.",
        en: "Natural minor lacks a half-step leading tone into the tonic. Raising the 7th (G → G#, harmonic minor) builds a major V or V7 chord with crisp magnetic resolution into A minor.",
      },
      steps: [
        {
          title: { fa: "تفاوت حس کلاسیک و مدرن", en: "Classical pull vs modal drift" },
          detail: {
            fa: "وقتی فرود قوی و دراماتیک می‌خواهی V7 بزن؛ وقتی فضای آرام و شناور پاپ/ایندی می‌خواهی همان v مینور طبیعی را نگه دار.",
            en: "Use V7 for dramatic finality, or stay on natural minor v for a wistful, drifting indie feel.",
          },
        },
      ],
      vocab: ["Minor Scale", "Dominant Seventh", "Cadence", "Semitone"],
    },
    {
      id: "mus-th-10",
      difficulty: "mid",
      tags: ["Voicing", "Register"],
      question: {
        fa: "چرا وقتی یک آکورد سه‌صدایی ساده را در بخش بمِ پیانو می‌زنیم صدای «گِل‌آلود و شلوغ» می‌دهد؟",
        en: "Why does a normal close-voiced triad sound muddy and rumbling when played low on the piano?",
      },
      quickAnswer: {
        fa: "به دلیل پدیدهٔ «حد فاصلهٔ بم» (Low Interval Limit): در فرکانس‌های پایین، هارمونیک‌های نت‌های نزدیکِ هم (مثل سوم در اکتاو دوم) به هم می‌سایند و ضربان آزاردهنده ایجاد می‌کنند. در بم فقط اکتاو و پنجم باز بزنید.",
        en: "Because of the Low Interval Limit: tight intervals like thirds in low octaves generate clashing acoustic overtones. Keep bass voicings wide (octaves and fifths) and place close harmonies higher up.",
      },
      steps: [
        {
          title: { fa: "قانون هرم سری هارمونیک", en: "Mirror the natural harmonic series" },
          detail: {
            fa: "در طبیعت، فواصل پایینِ سری هارمونیک بزرگ‌اند (اکتاو، پنجم) و هرچه بالاتر می‌رویم نزدیک‌تر می‌شوند؛ ویسینگ‌های ارکسترال دقیقاً همین هرم را تقلید می‌کنند.",
            en: "Nature spaces low harmonics wide and packs upper overtones closer—mirroring that pyramid keeps any arrangement crystal clear.",
          },
        },
      ],
      visual: "harmonic-overtones-timbre",
      vocab: ["Voicing", "Register", "Harmonic Series", "Dissonance"],
    },
    {
      id: "mus-th-11",
      difficulty: "senior",
      tags: ["Modal Interchange", "Chord Progression"],
      question: {
        fa: "آکورد «چهارم مینور» (iv، مثلاً Fm در گام C ماژور) چطور کار می‌کند و چرا این‌قدر سینمایی و دلنشین است؟",
        en: "How does the minor iv chord (e.g., Fm in C major) work via Modal Interchange, and why is it so cinematic?",
      },
      quickAnswer: {
        fa: "این آکورد از گام موازیِ دو مینور قرض گرفته شده (Modal Interchange). نت Ab آن فقط یک نیم‌پرده بالای نت G در آکورد C است، پس هنگام حرکت Fm→C حس آهِ عاطفی و شیرین-تلخ فوق‌العاده‌ای می‌سازد.",
        en: "Borrowed from parallel C minor via Modal Interchange, Fm introduces Ab—which melts down a single velvety half-step onto G when resolving to C major.",
      },
      steps: [
        {
          title: { fa: "خط کروماتیکِ نزولی پنهان", en: "The hidden chromatic sigh line" },
          detail: {
            fa: "در توالی F → Fm → C، نت A به Ab و سپس به G می‌لغزد؛ همین خط نیم‌پرده‌ایِ آرام قلب شنونده را نرم می‌کند.",
            en: "Moving F → Fm → C traces a smooth descending A → Ab → G voice-leading sigh.",
          },
        },
      ],
      visual: "circle-of-fifths-harmony",
      vocab: ["Modal Interchange", "Voice Leading", "Minor Scale", "Cadence"],
    },
    {
      id: "mus-th-12",
      difficulty: "senior",
      tags: ["Modulation", "Circle of Fifths"],
      question: {
        fa: "تفاوت تغییر گام با «آکورد محور (Pivot Chord)» با تغییر گام ناگهانی (Direct Modulation) چیست و هر کدام کی جواب می‌دهد؟",
        en: "When should you modulate smoothly with a Pivot Chord versus jumping directly into a new key?",
      },
      quickAnswer: {
        fa: "در آکورد محور، از آکوردی مشترک میان گام قدیم و جدید (مثلاً Am که vi در C و ii در G است) پل می‌زنید تا شنونده ناخودآگاه وارد دنیای جدید شود. تغییر ناگهانی (+۱ نیم‌پرده در کورس آخر) برای شوک انرژی و اوج پاپ به کار می‌رود.",
        en: "A pivot chord belongs to both keys (e.g., Am is vi in C and ii in G) for seamless, sophisticated travel; a direct half-step lift delivers a bold dramatic shock on a final chorus.",
      },
      steps: [
        {
          title: { fa: "قانون همسایگی روی دایرهٔ پنجم‌ها", en: "Close neighbors share the most pivots" },
          detail: {
            fa: "گام‌های مجاور در دایرهٔ پنجم‌ها چهار آکورد مشترک دارند، بنابراین حرکت بین آن‌ها کاملاً طبیعی و نامحسوس است.",
            en: "Adjacent keys on the Circle of Fifths share four common chords, making pivot modulations effortless.",
          },
        },
      ],
      visual: "circle-of-fifths-harmony",
      vocab: ["Modulation", "Circle of Fifths", "Chord Progression", "Key Signature"],
    },
    {
      id: "mus-th-13",
      difficulty: "senior",
      tags: ["Counterpoint", "Voice Leading"],
      question: {
        fa: "چرا در کنترپوان کلاسیک حرکت «مخالف» (Contrary Motion) بین ملودی و بیس از حرکت «موازی» قوی‌تر است؟",
        en: "Why does Contrary Motion between melody and bass create stronger counterpoint than Parallel Motion?",
      },
      quickAnswer: {
        fa: "وقتی ملودی بالا می‌رود و بیس پایین می‌آید (یا برعکس)، گوش هر دو خط را به‌عنوان دو صدای مستقل و زنده تفکیک می‌کند؛ در حالی که حرکت موازیِ مداوم (به‌ویژه پنجم و اکتاو موازی) دو صدا را در هم ذوب و تک‌بعدی می‌کند.",
        en: "Moving the melody up while the bass steps down preserves complete sonic independence between voices, whereas excessive parallel fifths/octaves fuse them into a single flat line.",
      },
      steps: [
        {
          title: { fa: "کاربرد مدرن در پاپ و موسیقی فیلم", en: "Modern pop & film-scoring payoff" },
          detail: {
            fa: "حتی در تنظیم الکترونیک، نوشتن خط بیس در جهت عکسِ فراز وکال فوراً عمق و شکوه ارکسترال می‌دهد.",
            en: "Even in electronic pop, steering the bassline opposite the vocal contour immediately creates orchestral grandeur.",
          },
        },
      ],
      vocab: ["Counterpoint", "Voice Leading", "Melody", "Orchestration"],
    },
    {
      id: "mus-th-14",
      difficulty: "senior",
      tags: ["Dominant Seventh", "Chord Progression"],
      question: {
        fa: "جایگزینی تریتون (Tritone Substitution) در جز چیست و چرا Db7 می‌تواند دقیقاً جای G7 را قبل از Cmaj7 بگیرد؟",
        en: "How does Tritone Substitution work in jazz—why can Db7 smoothly replace G7 before Cmaj7?",
      },
      quickAnswer: {
        fa: "چون G7 (نت‌های B و F) و Db7 (نت‌های F و Cb/B) دقیقاً همان دو نتِ پرتنش تریتون (سوم و هفتم) را—فقط جای‌شان عوض‌شده—دارند! به علاوه، Db7 خط بیس کروماتیک فوق‌العاده نرمِ Dm7 → Db7 → Cmaj7 می‌سازد.",
        en: "G7 and Db7 share the exact same tritone guide tones (B and F) simply swapped as 3rd and 7th—plus Db7 creates a silky chromatic bass descent: D → Db → C.",
      },
      steps: [
        {
          title: { fa: "راهنمای سریع یافتن جایگزین", en: "Shortcut: jump across the Circle of Fifths" },
          detail: {
            fa: "روی دایرهٔ پنجم‌ها دقیقاً آکورد روبه‌روی V7 (شش نیم‌پرده دورتر) همیشه جایگزین تریتون آن است.",
            en: "Look directly opposite V7 across the Circle of Fifths (six semitones away) to find its tritone substitute instantly.",
          },
        },
      ],
      visual: "circle-of-fifths-harmony",
      vocab: ["Dominant Seventh", "Dissonance", "Circle of Fifths", "Voice Leading"],
    },
    {
      id: "mus-th-15",
      difficulty: "senior",
      tags: ["Orchestration", "Score", "Timbre"],
      question: {
        fa: "چگونه یک قطعهٔ پیانویی چهارصدایی را به ارکستر زهی و بادی تبدیل کنیم بدون آنکه صدا شلوغ یا بی‌تعادل شود؟",
        en: "How do you orchestrate a four-part piano sketch for strings and winds without muddiness or imbalance?",
      },
      quickAnswer: {
        fa: "به‌جای کپی کردن کل آکورد پیانو در همهٔ سازها، هر خانواده را در رجیستر طلایی خودش بگذارید: کنترباس و سل در بم، هورن/ویولا برای گرمای میانی، بادی چوبی برای رنگ ملودی، و همپوشانی (Interlocking) ویسینگ‌ها برای انسجام.",
        en: "Never paste the piano part onto every section—assign each family its optimal register, space low intervals wide, interlock voicings for blend, and reserve brass/high strings for emotional peaks.",
      },
      steps: [
        {
          title: { fa: "تفکیک لایهٔ پیش‌زمینه، میانه و پس‌زمینه", en: "Separate foreground, midground, and background" },
          detail: {
            fa: "در هر میزان دقیقاً مشخص کن کدام ساز ملودی (پیش‌زمینه)، کدام ریتم/آرپژ و کدام پد هارمونیک است تا پوشش فرکانسی رخ ندهد.",
            en: "Define one clear foreground melody, one rhythmic pulse, and one sustained harmonic bed per bar to avoid masking.",
          },
        },
      ],
      visual: "eq-frequency-spectrum",
      vocab: ["Orchestration", "String Section", "Woodwinds", "Register"],
    },
  ],
};
