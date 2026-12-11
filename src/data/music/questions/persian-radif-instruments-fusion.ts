import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Music Questions Track 3/8: Persian Radif, Dastgahs, Instruments & Fusion (15 Qs: 5 junior, 5 mid, 5 senior).
 * Consumed by: src/data/music/questions/index.ts
 */
export const persianRadifQuestions: InterviewField = {
  slug: "persian-radif-instruments-fusion",
  title: {
    fa: "ردیف موسیقی ایرانی، دستگاه‌ها، ریزپرده و تلفیق",
    en: "Persian Radif, Dastgahs, Microtones & Fusion",
  },
  description: {
    fa: "فرق دستگاه و گام، راز کرن و سری، ساختار کنسرت سنتی، تفاوت تار و سه‌تار و هارمونیزاسیون بدون آسیب به ریزپرده.",
    en: "Dastgah vs scale, koron/sori microtones, classical suite structure, Tar vs Setar, and tasteful microtonal fusion.",
  },
  icon: "sparkles",
  accent: "rose",
  questions: [
    {
      id: "mus-pr-01",
      difficulty: "junior",
      tags: ["Dastgah", "Scale"],
      question: {
        fa: "تفاوت بنیادی «دستگاه» در موسیقی ایرانی با «گام (Scale)» در موسیقی غربی چیست؟",
        en: "What is the fundamental difference between a Persian Dastgah and a Western Scale?",
      },
      quickAnswer: {
        fa: "گام فقط یک فهرست ثابت از ۷ نت است؛ اما دستگاه یک «سفر ملودیک و عاطفی کامل» شامل ده‌ها گوشه است که هر گوشه نتِ محور (شاهد)، محدودهٔ صوتی و گاه حتی فواصل تازه‌ای دارد و در پایان با «فرود» به خانه برمی‌گردد.",
        en: "A Western scale is a static pitch inventory; a Persian Dastgah is an entire emotional journey of evolving goushehs—each with its own focal pitch, register, and cadential return (forud).",
      },
      steps: [
        {
          title: { fa: "مقایسهٔ الفبا با نمایشنامه", en: "Alphabet vs full dramatic play" },
          detail: {
            fa: "اگر گام مثل حروف الفبا باشد، دستگاه مثل ساختار کامل یک داستان چندفصلی با درآمد، اوج و فرود است.",
            en: "A scale supplies the alphabet; a dastgah defines the chapters, dramatic climb, and resolution.",
          },
        },
      ],
      visual: "intervals-scales-modes",
      vocab: ["Dastgah", "Scale", "Gousheh", "Radif"],
    },
    {
      id: "mus-pr-02",
      difficulty: "junior",
      tags: ["Koron", "Sori", "Quarter Tone"],
      question: {
        fa: "«کُرُن» و «سُری» دقیقاً چه هستند و چرا پیانوی معمولی نمی‌تواند دستگاه شور یا چهارگاه را اصیل اجرا کند؟",
        en: "What are Koron and Sori, and why can’t a standard piano play Persian Shur or Chahargah authentically?",
      },
      quickAnswer: {
        fa: "پیانوی استاندارد اکتاو را فقط به ۱۲ نیم‌پردهٔ مساوی تقسیم می‌کند. اما موسیقی ایرانی از فواصل میانیِ ربع‌پرده بهره می‌برد: کُرُن نت را حدود نیم‌بمل (ربع‌پرده بم‌تر) و سُری حدود نیم‌دیز (ربع‌پرده زیرتر) می‌کند.",
        en: "Standard pianos lock into 12 equal semitones, missing the microtonal intervals between keys. Koron lowers a note by roughly a quarter-tone (half-flat) and Sori raises it roughly a quarter-tone (half-sharp).",
      },
      steps: [
        {
          title: { fa: "چرا سازهای پرده‌متحرک محور موسیقی ایران‌اند", en: "Why movable frets matter" },
          detail: {
            fa: "پردهٔ نخی متحرک روی تار و سه‌تار و دستهٔ بی‌فرت کمانچه اجازه می‌دهد نوازنده دقیقاً رنگ ظریف کُرُن را لمس کند.",
            en: "Tied gut frets on the Tar/Setar and fretless Kamancheh necks allow microtonal precision down to a few cents.",
          },
        },
      ],
      visual: "intervals-scales-modes",
      vocab: ["Koron", "Sori", "Quarter Tone", "Shur"],
    },
    {
      id: "mus-pr-03",
      difficulty: "junior",
      tags: ["Tar & Setar", "Timbre"],
      question: {
        fa: "تفاوت اصلی «تار» و «سه‌تار» از نظر ساختار، شیوهٔ نواختن و حس صوتی چیست؟",
        en: "How do the Persian Tar and Setar differ in construction, technique, and sonic character?",
      },
      quickAnswer: {
        fa: "تار کاسهٔ دوقلوی پوست‌دار (پوست بره) و ۶ سیم دارد و با مضراب برنجی نواخته می‌شود، پس صدایی رسا، پرحجم و کنسرتی دارد. سه‌تار کاسهٔ چوبیِ یک‌تکه و ۴ سیم دارد و با ناخن انگشت اشاره نواخته می‌شود، پس صدایی لطیف، خلوت و شاعرانه می‌دهد.",
        en: "The Tar has a double-bowl stretched-skin body and 6 strings played with a brass plectrum for bold projection; the wooden 4-string Setar is plucked with the index fingernail for an intimate, meditative sound.",
      },
      steps: [
        {
          title: { fa: "انتخاب برای شروع یادگیری", en: "Choosing which one to start on" },
          detail: {
            fa: "دسته‌بندی پرده‌ها و ردیف هر دو ساز تقریباً یکی است، پس اگر صدای آرام آپارتمانی می‌خواهی سه‌تار و اگر صدای گروهیِ پرقدرت می‌خواهی تار انتخاب عالی است.",
            en: "Both share nearly identical fret layouts and repertoire—pick Setar for quiet personal study or Tar for projecting in ensembles.",
          },
        },
      ],
      visual: "harmonic-overtones-timbre",
      vocab: ["Tar & Setar", "Timbre", "Radif", "Fretboard"],
    },
    {
      id: "mus-pr-04",
      difficulty: "junior",
      tags: ["Radif", "Improvisation"],
      question: {
        fa: "چرا هنرجویان موسیقی ایرانی سال‌ها «ردیف» را حفظ می‌کنند وقتی هدف نهایی بداهه‌نوازی است؟",
        en: "Why do Persian classical musicians spend years memorizing the Radif when the goal is improvisation?",
      },
      quickAnswer: {
        fa: "ردیف مثل واژگان، ضرب‌المثل‌ها و دستور زبان فارسی است: کسی که دستور زبان را درونی نکرده باشد نمی‌تواند شعر بداهه بگوید. ردیف به نوازنده یاد می‌دهد چطور بین گوشه‌ها سفر کند و اصالت هر دستگاه را حفظ کند.",
        en: "The Radif is the living grammar, idiom, and vocabulary of Persian music. Internalizing its models gives players the creative freedom to improvise fluently without losing modal authenticity.",
      },
      steps: [
        {
          title: { fa: "از تقلید به خلاقیت", en: "From model to personal voice" },
          detail: {
            fa: "در مرحلهٔ اول ردیف عیناً اجرا می‌شود، اما استاد در کنسرت از مصالح همان گوشه‌ها جملات تازه و لحظه‌ای می‌سازد.",
            en: "Students start by faithfully learning goushehs, then weave their own spontaneous variations in performance.",
          },
        },
      ],
      vocab: ["Radif", "Gousheh", "Improvisation", "Dastgah"],
    },
    {
      id: "mus-pr-05",
      difficulty: "junior",
      tags: ["Avaz", "Tasnif", "Reng"],
      question: {
        fa: "چرا یک اجرای کلاسیک ایرانی معمولاً با پیش‌درآمد و چهارمضراب شروع می‌شود، وسطش آواز بی‌ضرب دارد و با تصنیف و رنگ تمام می‌شود؟",
        en: "Why does a traditional Persian concert follow the arc of overture, unmetered avaz, tasnif, and reng?",
      },
      quickAnswer: {
        fa: "این چیدمان یک منحنی عاطفی و انرژی هوشمندانه است: پیش‌درآمد حال‌وهوای دستگاه را معرفی می‌کند، چهارمضراب فضا را گرم می‌کند، آوازِ بی‌ضرب شنونده را به اوج شاعرانه و درون‌گرایی می‌برد و در نهایت تصنیف و رنگ با ریتم شاد انرژی را برمی‌گردانند.",
        en: "It’s masterclass emotional pacing: the overture introduces the mode, chaharmezrab sparks energy, unmetered avaz dives deep into poetic reflection, and the metered tasnif and 6/8 reng lift the hall back into joy.",
      },
      steps: [
        {
          title: { fa: "توازن بی‌ضرب و ضربی", en: "Balancing free rhythm and pulse" },
          detail: {
            fa: "تضاد میان رهاییِ مترآزاد در آواز و قفلِ ریتمیک در تصنیف و رنگ باعث می‌شود هیچ بخشی یکنواخت نشود.",
            en: "Alternating speech-rhythm freedom with locked ensemble grooves keeps long suites deeply gripping.",
          },
        },
      ],
      vocab: ["Avaz", "Tasnif", "Reng", "Chaharmezrab"],
    },
    {
      id: "mus-pr-06",
      difficulty: "mid",
      tags: ["Shur", "Mahur", "Chahargah"],
      question: {
        fa: "چطور با گوش دادن به ۳۰ ثانیهٔ اول یک قطعهٔ ایرانی، سه دستگاه بزرگ «شور»، «ماهور» و «چهارگاه» را از هم تشخیص دهیم؟",
        en: "How can you tell Shur, Mahur, and Chahargah apart within the first 30 seconds by ear?",
      },
      quickAnswer: {
        fa: "ماهور روشن و حماسی است و در درآمد دقیقاً شبیه گام ماژور غربی (بدون ربع‌پرده) شنیده می‌شود. شور درون‌گرا و سوزناک است با فاصلهٔ دومِ کُرُنِ نرم. چهارگاه پرصلابت، تیز و باشکوه است با جهش‌های درخشان و فواصل کُرُنِ متقارن.",
        en: "Mahur opens bright and stately like Western major; Shur feels deeply introspective with its soft lowered koron second; Chahargah sounds bold, symmetrical, and heroic with dramatic leaps.",
      },
      steps: [
        {
          title: { fa: "گوش دادن به درجهٔ دوم و سوم", en: "Listen to the 2nd and 3rd degrees" },
          detail: {
            fa: "در شور فاصلهٔ اول تا دوم کوچک و کرن است؛ در ماهور پردهٔ کامل و سوم بزرگ است؛ در چهارگاه دوم کرن به سوم بزرگِ درخشان می‌رسد.",
            en: "Shur steps softly into a neutral 2nd and minor 3rd; Chahargah leaps from a koron 2nd to a blazing major 3rd.",
          },
        },
      ],
      visual: "intervals-scales-modes",
      vocab: ["Shur", "Mahur", "Chahargah", "Koron"],
    },
    {
      id: "mus-pr-07",
      difficulty: "mid",
      tags: ["Tahrir", "Vibrato", "Avaz"],
      question: {
        fa: "تفاوت فنی «تحریر» در آواز ایرانی با «ویبراتو» در آواز کلاسیک غربی (اپرا) چیست؟",
        en: "How does Persian vocal Tahrir differ technically from Western classical Vibrato?",
      },
      quickAnswer: {
        fa: "ویبراتو نوسان نرم و پیوستهٔ پیتچ حول یک نت ثابت است. اما تحریر یک پرشِ لحظه‌ای، دقیق و بلورین به نتِ بالاتر (اغلب با تکنیک ریزِ حنجره یا گلو) و بازگشت سریع روی هجاهای کشیده است که ساختار ملودیک و تزیینی دارد.",
        en: "Vibrato smoothly oscillates around a single pitch; tahrir executes crisp, rapid glottal flips and articulated melodic leaps onto adjacent notes, acting as filigree punctuation.",
      },
      steps: [
        {
          title: { fa: "نقش نفس و شعر در تحریر", en: "Breath control and poetic phrasing" },
          detail: {
            fa: "خوانندهٔ ماهر تحریر را روی مصوت‌های بازِ پایان مصرع می‌نشاند تا کلام شعر مخدوش نشود.",
            en: "Master singers place tahrir ornaments on open vowels so poetic clarity stays spotless.",
          },
        },
      ],
      vocab: ["Tahrir", "Vibrato", "Avaz", "Articulation"],
    },
    {
      id: "mus-pr-08",
      difficulty: "mid",
      tags: ["Santur", "Dastgah"],
      question: {
        fa: "چرا سنتور در برابر تار یا ویولن برای تغییر ناگهانی دستگاه وسط اجرا محدودیت دارد و نوازنده چطور آن را مدیریت می‌کند؟",
        en: "Why does the Santur face unique modulation limits compared to Tar or violin, and how do players handle it?",
      },
      quickAnswer: {
        fa: "چون سنتور ۷۲ سیم با کوک از پیش تنظیم‌شده دارد و نوازنده مثل تار نمی‌تواند با انگشت طول سیم را عوض کند. برای تغییر دستگاه یا گوشه‌های خاص، نوازنده پیش از قطعه کوک چند سیم را عوض می‌کند یا در لحظه خرک‌های چوبی را جابه‌جا می‌کند.",
        en: "With 72 fixed-pitch strings, a santur player can’t bend notes with left-hand fingers. Modulating to distant modes requires pre-tuning specific string courses or sliding movable wooden bridges.",
      },
      steps: [
        {
          title: { fa: "مزیت طنین پیوستهٔ سنتور", en: "Why the Santur’s resonance is worth it" },
          detail: {
            fa: "در عوض همین سیم‌های آزاد و هم‌لرزش (Sympathetic) به سنتور طنینی درخشان و شبه‌هارپ می‌دهند که در هیچ ساز دیگری نیست.",
            en: "In trade, those open vibrating courses give the santur its shimmering, harp-like wash of overtones.",
          },
        },
      ],
      visual: "harmonic-overtones-timbre",
      vocab: ["Santur", "Dastgah", "Harmonics", "Modulation"],
    },
    {
      id: "mus-pr-09",
      difficulty: "mid",
      tags: ["Tombak", "Odd Meter", "Groove"],
      question: {
        fa: "چرا همراهی «تنبک» با ساز ملودی در موسیقی ایرانی کاملاً متفاوت از درامز پاپ عمل می‌کند؟",
        en: "How does Tombak accompaniment differ from a pop drum kit in an ensemble?",
      },
      quickAnswer: {
        fa: "تنبک فقط یک مترونوم ثابت نیست؛ تنبک‌نواز مثل یک هم‌سخن ملودیک، با تنوع رنگِ «تم» بم، «بک» تیز و «ریز» نرم، فراز و فرود داینامیک جملهٔ خواننده یا تار را دنبال می‌کند و در سکوت‌ها جواب می‌دهد.",
        en: "Rather than playing a static repeating backbeat, a tombak player converses dynamically—mirroring melodic swells with warm 'tom' lows, crisp 'bak' snaps, and silky rolls.",
      },
      steps: [
        {
          title: { fa: "تنظیم کوک پوست تنبک با قطعه", en: "Matching drum pitch and dryness" },
          detail: {
            fa: "گرم کردن ملایم پوست تنبک (در هوای مرطوب) صدای بمِ شل را سفت، رسا و خوش‌طنین می‌کند.",
            en: "Keeping the natural goat-skin head dry and taut preserves crisp finger articulation and resonant lows.",
          },
        },
      ],
      vocab: ["Tombak", "Percussion", "Dynamics", "Odd Meter"],
    },
    {
      id: "mus-pr-10",
      difficulty: "mid",
      tags: ["Maqam", "Dastgah"],
      question: {
        fa: "نظام «دستگاه» ایرانی و «مقام» عربی/ترکی چه شباهت‌ها و چه تفاوت‌های کلیدی با هم دارند؟",
        en: "How do the Persian Dastgah system and Arabic/Turkish Maqam traditions overlap and diverge?",
      },
      quickAnswer: {
        fa: "هر دو بر موسیقی تک‌صداییِ مُدال، بداهه‌نوازی و فواصل ریزپرده (ربع‌پرده) استوارند و بسیاری از گوشه‌ها و مقام‌ها (مثل حجاز، نوا، اصفهان) ریشهٔ تاریخی مشترک دارند؛ اما موسیقی ایرانی یک مجموعهٔ مدونِ گوشه‌محور (ردیف) دارد در حالی که مقام بیشتر بر ترکیب آزاد جنس‌ها (تتراکوردها) و مدولاسیون آزاد استوار است.",
        en: "Both share modal monophony, microtones, and historic names (Hijaz, Nava, Bayat), yet Persian music relies on a codified repertoire of goushehs (Radif) while Arabic/Turkish maqam emphasizes free tetrachord (jins) modulation.",
      },
      steps: [
        {
          title: { fa: "تفاوت اندازهٔ ریزپرده‌ها", en: "Subtle regional microtonal flavors" },
          detail: {
            fa: "حتی میزان بم شدن ربع‌پرده در کوک سنتی ایران، ترکیه (۵۳ کما) و مصر کمی فرق دارد که لهجهٔ منحصربه‌فرد هر فرهنگ را می‌سازد.",
            en: "Exact microtonal cents vary subtly between Iranian, Turkish, and Arab intonation—creating each culture’s distinct musical accent.",
          },
        },
      ],
      vocab: ["Maqam", "Dastgah", "Radif", "Quarter Tone"],
    },
    {
      id: "mus-pr-11",
      difficulty: "senior",
      tags: ["Koron", "Chord Progression", "Arrangement"],
      question: {
        fa: "بزرگ‌ترین اشتباه در تلفیق موسیقی ایرانی با پیانو و هارمونی غربی چیست و راه درست آن کدام است؟",
        en: "What is the #1 mistake when harmonizing Persian melodies with Western chords, and how do pros avoid it?",
      },
      quickAnswer: {
        fa: "اشتباه رایج این است که روی نتِ «کُرُن» یک آکورد سه‌صداییِ غربی (با کوک ۱۲نتی) بگذارید که بلافاصله اصطکاک خارج‌کوک و ناهنجار می‌سازد! راه‌حل حرفه‌ای استفاده از «پدال‌نت (Drone)»، «فواصل پنجم باز بدون سوم»، کنترپوانِ خطی و آکوردگذاری صرفاً روی نت‌های مشترک (غیرکرن) است.",
        en: "Never slam a 12-TET triad containing a natural/flat pitch right against a live koron microtone—it clashes out of tune! Use open fifths, modal drones, linear counterpoint, and reserve full chords for non-microtonal anchor notes.",
      },
      steps: [
        {
          title: { fa: "احترام به هویت مُدال به‌جای تحمیل V7–I", en: "Honor modal gravity instead of forcing V7–I" },
          detail: {
            fa: "کادانس‌های سنگین ماژور/مینور غربی حس دستگاه را پاک می‌کنند؛ حرکت‌های مُدال و ویسینگ‌های باز اصالت ایرانی را در قالب ارکستر مدرن زنده نگه می‌دارند.",
            en: "Open modal voicings and subtle bass pedals let Persian instruments keep their microtonal soul inside modern film or electronic arrangements.",
          },
        },
      ],
      visual: "intervals-scales-modes",
      vocab: ["Koron", "Voicing", "Counterpoint", "Arrangement"],
    },
    {
      id: "mus-pr-12",
      difficulty: "senior",
      tags: ["Condenser Microphone", "Tar & Setar", "Santur"],
      question: {
        fa: "چطور سازهای ایرانی (تار، سنتور، کمانچه و تنبک) را در استودیو میکروفون‌گذاری کنیم که نه صدای تیز مضراب اذیت کند و نه طنین چوب و پوست گم شود؟",
        en: "How should you mic Persian instruments (Tar, Santur, Tombak) so pick noise stays smooth and body resonance shines?",
      },
      quickAnswer: {
        fa: "میکروفون را خیلی نزدیک به دست مضراب یا حفرهٔ صدا نگذارید! یک کاندنسر دیافراگم‌کوچک یا ریبون را در فاصلهٔ ۴۰–۶۰ سانتی‌متری (با زاویه به سمت محل اتصال دسته به کاسه برای تار، یا یک جفت استریو بالای سنتور) قرار دهید و برای تنبک دو میکروفون (روبه دهانهٔ پشت برای بم «تم» و روبه‌پوست از کنار برای تیزی انگشتان) با چک فاز استفاده کنید.",
        en: "Give delicate transients air! Place a small-diaphragm condenser or ribbon 40–60 cm back—aimed near the Tar neck-body joint, overhead stereo on Santur, and a phase-checked front/rear pair on Tombak.",
      },
      steps: [
        {
          title: { fa: "کنترل تیزی مضراب در میکس", en: "Taming metallic pick transients" },
          detail: {
            fa: "یک میکروفون ریبون یا EQ داینامیک ملایم در ۳–۵ کیلوهرتز تیزی مضراب برنجی تار و سیم‌های سنتور را مخملی می‌کند.",
            en: "A smooth ribbon mic or gentle 3–5 kHz dynamic cut tames harsh brass pick clicks effortlessly.",
          },
        },
      ],
      vocab: ["Condenser Microphone", "Ribbon Microphone", "Tar & Setar", "Santur"],
    },
    {
      id: "mus-pr-13",
      difficulty: "senior",
      tags: ["Quarter Tone", "MIDI", "DAW"],
      question: {
        fa: "چطور در DAW و سینتی‌سایزرهای مدرن بدون داشتن ساز فیزیکی ایرانی، فواصل دقیق «کُرُن» و «سُری» را اجرا کنیم؟",
        en: "How can you play accurate Persian Koron and Sori microtones inside a modern DAW and software synths?",
      },
      quickAnswer: {
        fa: "دو روش استاندارد وجود دارد: ۱) بارگذاری فایل کوک میکروتونال (فرمت .scl / .tun یا MTS-ESP) در سینت‌هایی مثل Vital، Serum، Kontakt یا Ableton 12 تا کلاویه‌های مشخص دقیقاً ۳۵ تا ۵۰ سنت پایین بیایند؛ ۲) استفاده از MPE یا Pitch Bend روی نت‌های منفرد.",
        en: "Load microtonal tuning tables (.scl / .tun or MTS-ESP) into synths like Vital, Serum, Kontakt, or Ableton Live 12 so designated keys drop precisely 35–50 cents, or use per-note MPE pitch bend.",
      },
      steps: [
        {
          title: { fa: "دقت سنتیِ کُرُن همیشه دقیقاً ۵۰ سنت نیست", en: "Traditional koron isn’t always a rigid 50 cents" },
          detail: {
            fa: "در عمل نوازندگان بزرگ ایرانی بسته به دستگاه و گوشه، کُرُن را بین ۳۵ تا ۶۵ سنت پایین‌تر می‌گیرند—این ظرافت روی MPE فوق‌العاده زنده می‌شود.",
            en: "Masters inflect koron dynamically between 35 and 65 cents depending on the gousheh—MPE lets electronic lines capture that nuance.",
          },
        },
      ],
      vocab: ["Quarter Tone", "Koron", "MIDI", "Wavetable Synthesis"],
    },
    {
      id: "mus-pr-14",
      difficulty: "senior",
      tags: ["Gousheh", "Avaz", "Modulation"],
      question: {
        fa: "«مرکب‌خوانی» در موسیقی کلاسیک ایرانی چیست و چگونه به تغییر گام (Modulation) در موسیقی غربی شبیه است؟",
        en: "What is Morakkab-Khani (compound modulation) in Persian classical music?",
      },
      quickAnswer: {
        fa: "مرکب‌خوانی هنر گذر بی‌درز و استادانه از یک دستگاه به دستگاه دیگر در میانهٔ یک آواز از طریق گوشه‌های مشترک (پل‌های مُدال مثل گوشهٔ «عراق» یا «شکسته») است—دقیقاً همتای شرقیِ Pivot-Chord Modulation در هارمونی کلاسیک.",
        en: "Morakkab-Khani is the virtuosic art of gliding smoothly from one dastgah into another mid-performance through shared bridge goushehs (like Araq or Shekasteh)—the Persian counterpart to pivot modulation.",
      },
      steps: [
        {
          title: { fa: "بازگشت نهایی به دستگاه مبدأ", en: "Returning home to close the arc" },
          detail: {
            fa: "مهارت اصلی مرکب‌خوان آن است که پس از سفر به دو یا سه دستگاه همسایه، چنان نرم به دستگاه اول فرود بیاید که شنونده یکپارچگی سفر را حس کند.",
            en: "True mastery lies in returning seamlessly to the opening dastgah’s forud so the whole journey feels inevitable.",
          },
        },
      ],
      vocab: ["Gousheh", "Dastgah", "Modulation", "Avaz"],
    },
    {
      id: "mus-pr-15",
      difficulty: "senior",
      tags: ["Chaharmezrab", "Ostinato", "Reng"],
      question: {
        fa: "ساختار «نت واخوان (پدال)» در چهارمضراب چگونه باعث ایجاد توهمِ دوصدایی در یک ساز تک‌صدایی مثل تار یا سه‌تار می‌شود؟",
        en: "How does the drone/pedal string (Vakhon) in a Chaharmezrab create the illusion of two-part counterpoint on a single lute?",
      },
      quickAnswer: {
        fa: "نوازنده میان هر نت ملودی با سرعت بسیار بالا روی سیم واخوانِ ثابت (معمولاً نت پایه یا پنجم) مضراب می‌زند. مغز انسان خط ملودیِ بالا و خط ریتمیکِ ثابت پایین را مثل دو سازِ هم‌زمان (مشابه کنترپوان مرکب در سوییت‌های ویولن‌سل باخ) تفکیک می‌کند.",
        en: "Rapidly alternating moving melody notes with a constant open drone string triggers auditory stream segregation—your brain hears an independent melody floating above a steady rhythmic ostinato, just like Bach’s solo cello suites.",
      },
      steps: [
        {
          title: { fa: "تفکیک داینامیک مضراب راست و چپ", en: "Dynamic balance between melody and drone" },
          detail: {
            fa: "اگر نت‌های ملودی کمی قوی‌تر و واخوان نرم‌تر نواخته شوند، خط ملودی مثل یک آواز درخشان روی بستر ریتمیک شناور می‌ماند.",
            en: "Accenting the melody notes slightly above the soft drone pulse makes the tune float effortlessly.",
          },
        },
      ],
      vocab: ["Chaharmezrab", "Ostinato", "Counterpoint", "Tar & Setar"],
    },
  ],
};
