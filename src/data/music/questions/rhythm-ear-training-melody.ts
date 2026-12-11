import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Music Questions Track 2/8: Rhythm, Groove, Ear Training & Melody (15 Qs: 5 junior, 5 mid, 5 senior).
 * Consumed by: src/data/music/questions/index.ts
 */
export const rhythmEarMelodyQuestions: InterviewField = {
  slug: "rhythm-ear-training-melody",
  title: {
    fa: "ریتم، گروو، گوش‌سپاری و ملودی‌سازی",
    en: "Rhythm, Groove, Ear Training & Melody",
  },
  description: {
    fa: "رفع کشیدگی ریتم، درک ۶/۸ در برابر ۳/۴، پلی‌ریتم، تمرین واقعی گوش نسبی و نوشتن هوک‌های ماندگار.",
    en: "Fixing rushing/dragging, 6/8 vs 3/4, polyrhythms, practical relative-pitch drills, and writing memorable hooks.",
  },
  icon: "drum",
  accent: "amber",
  questions: [
    {
      id: "mus-rh-01",
      difficulty: "junior",
      tags: ["Time Signature", "Meter"],
      question: {
        fa: "تفاوت واقعی کسر میزان ۳/۴ (والس) با ۶/۸ چیست وقتی هر دو دقیقاً شش نت چنگ در هر میزان دارند؟",
        en: "If both 3/4 and 6/8 hold six eighth notes per bar, why do they feel completely different?",
      },
      quickAnswer: {
        fa: "همه چیز به «گروه‌بندی ضرب‌های قوی» برمی‌گردد: ۳/۴ سه گروه دوتایی است (۱-و ۲-و ۳-و، حس والس)، اما ۶/۸ دو گروه سه‌تایی است (۱-۲-۳ ۴-۵-۶، حس گهواره‌ای و رقصان).",
        en: "It’s all in the accent grouping: 3/4 feels like THREE groups of two (ONE-and TWO-and THREE-and, a waltz), while 6/8 feels like TWO groups of three (ONE-two-three FOUR-five-six, rolling swing).",
      },
      steps: [
        {
          title: { fa: "به نبضِ پا گوش بده نه فقط ریاضی کسر", en: "Feel where your foot taps" },
          detail: {
            fa: "در ۳/۴ سه بار در هر میزان پا می‌کوبی، اما در ۶/۸ تند فقط دو ضرب اصلیِ بزرگ (روی ۱ و ۴) حس می‌کنی.",
            en: "You tap three steady beats per bar in 3/4, versus two broad rolling pulses (on 1 and 4) in 6/8.",
          },
        },
      ],
      visual: "rhythm-meter-polyrhythm",
      vocab: ["Time Signature", "Meter", "Subdivision", "Downbeat"],
    },
    {
      id: "mus-rh-02",
      difficulty: "junior",
      tags: ["Metronome", "Subdivision"],
      question: {
        fa: "چرا در تمرینِ تنها احساس می‌کنم ریتمم عالی است، اما به محض روشن کردن مترونوم تند می‌زنم یا عقب می‌افتم؟",
        en: "Why does my timing feel fine alone yet fall apart the second a metronome or drummer joins?",
      },
      quickAnswer: {
        fa: "چون مغز هنگام تمرکز روی انگشتان، سکوت‌های بین ضرب‌ها را کوتاه می‌کند (تند زدن) یا در بخش‌های سخت مکث می‌کند. راه‌حل این است که قبل از نواختن، ریزتقسیم (۱-و-۲-و) را بلند بشمارید و سرعت تمرین را ۲۰٪ کم کنید.",
        en: "Unconsciously we rush easy rests and slow down on tough transitions. Count subdivisions aloud (1-e-&-a) and slow the metronome down 20% so you feel the space between clicks.",
      },
      steps: [
        {
          title: { fa: "تمرین کلیک روی ضرب ۲ و ۴", en: "Put the click on beats 2 and 4" },
          detail: {
            fa: "تنظیم مترونوم روی نصف سرعت تا فقط نقش اسنیر را روی ضرب ۲ و ۴ بازی کند، ساعت درونی تو را فوق‌العاده دقیق می‌کند.",
            en: "Treating half-time clicks as beats 2 and 4 forces your own body to generate beat 1.",
          },
        },
      ],
      vocab: ["Metronome", "Subdivision", "Tempo (BPM)", "Beat"],
    },
    {
      id: "mus-rh-03",
      difficulty: "junior",
      tags: ["Syncopation", "Upbeat", "Groove"],
      question: {
        fa: "سنکوپ (Syncopation) دقیقاً چیست و چطور یک ملودی ساده را بلافاصله جذاب و حرفه‌ای می‌کند؟",
        en: "What is Syncopation, and how does it instantly make a plain melody feel catchy and modern?",
      },
      quickAnswer: {
        fa: "سنکوپ یعنی جابه‌جا کردن تأکید نت از روی ضرب اصلی (۱، ۲، ۳، ۴) به روی نیم‌ضربِ قبل یا بعدش (مثل «وِ» بین ضرب‌ها). همین غافلگیریِ ریزِ ریتمیک مغز را هوشیار و بدن را همراه می‌کند.",
        en: "Syncopation accents the weak offbeats ('the ands') instead of landing squarely on 1-2-3-4—creating playful surprise and irresistible forward bounce.",
      },
      steps: [
        {
          title: { fa: "ترفند یک‌چنگ جلو انداختن آکورد", en: "Anticipate the downbeat by an eighth note" },
          detail: {
            fa: "آکورد میزان بعدی را نیم‌ضرب زودتر (روی «وِ» ضرب چهارم) بزن تا فوراً حس پاپ و فانک حرفه‌ای بگیری.",
            en: "Hit the next chord half a beat early on the 'and of 4' for instant rhythmic lift.",
          },
        },
      ],
      visual: "rhythm-meter-polyrhythm",
      vocab: ["Syncopation", "Upbeat", "Downbeat", "Groove"],
    },
    {
      id: "mus-rh-04",
      difficulty: "junior",
      tags: ["Relative Pitch", "Perfect Pitch"],
      question: {
        fa: "آیا برای آهنگسازی یا درآوردن آهنگ با گوش به «گوش مطلق (Perfect Pitch)» نیاز است؟",
        en: "Do you need Perfect Pitch to write music or transcribe songs by ear?",
      },
      quickAnswer: {
        fa: "اصلاً! گوش نسبی (Relative Pitch)—که ۱۰۰٪ با تمرین روزانه برای هر کسی در هر سنی قابل یادگیری است—مهارت واقعی است، چون موسیقی بر پایهٔ «روابط میان نت‌ها» کار می‌کند نه نام تک‌نت‌ها.",
        en: "Not at all! Trainable Relative Pitch is the real superpower because music lives in relationships between notes—not isolated pitch labels.",
      },
      steps: [
        {
          title: { fa: "از آواز خواندن نت پایه شروع کن", en: "Start by singing the tonic home note" },
          detail: {
            fa: "موقع شنیدن هر آهنگی، اول آن یک نتی را زمزمه کن که حس «آرامش و پایان» می‌دهد—بعد همهٔ آکوردها نسبت به آن روشن می‌شوند.",
            en: "Hum the single note that feels like 'home' on every song you hear; every other chord immediately reveals itself.",
          },
        },
      ],
      vocab: ["Relative Pitch", "Perfect Pitch", "Solfege", "Interval"],
    },
    {
      id: "mus-rh-05",
      difficulty: "junior",
      tags: ["Melody", "Motif", "Hook"],
      question: {
        fa: "چرا ملودی‌هایی که می‌نویسم بیش‌ازحد پراکنده می‌شوند و در ذهن شنونده نمی‌مانند؟",
        en: "Why do my melodies feel meandering instead of catchy and memorable?",
      },
      quickAnswer: {
        fa: "معمولاً به خاطر زیاده‌روی در تنوع و نبودِ «موتیف تکراری» و سکوت! ملودی‌های ماندگار روی یک الگوی ریتمیکِ کوتاهِ ۳ تا ۵ نتی تکیه می‌کنند، آن را ۲ بار تکرار می‌کنند و بار سوم تغییر غافلگیرکننده می‌دهند.",
        en: "Too many unrelated ideas and not enough repetition or space! Iconic hooks repeat a short 3–5 note rhythmic motif twice, then twist it on the third phrase.",
      },
      steps: [
        {
          title: { fa: "تست زمزمهٔ فردا صبح", en: "The next-morning hum test" },
          detail: {
            fa: "اگر خودت فردا صبح نتوانستی کورس آهنگت را زیر دوش زمزمه کنی، نت‌های اضافه را کم کن و ریتم ملودی را ساده‌تر و قاطع‌تر کن.",
            en: "If you can’t hum your chorus cleanly the next morning, trim extra notes and lock in a clearer rhythmic shape.",
          },
        },
      ],
      vocab: ["Melody", "Motif", "Hook", "Phrase"],
    },
    {
      id: "mus-rh-06",
      difficulty: "mid",
      tags: ["Swing", "Triplet", "Groove"],
      question: {
        fa: "سویینگ (Swing) در هیپ‌هاپ، جز و موسیقی الکترونیک دقیقاً چه کار می‌کند و چرا عدد ۵۵–۶۲٪ جادویی است؟",
        en: "What exactly is Swing doing to the grid, and why is 55–62% such a sweet spot?",
      },
      quickAnswer: {
        fa: "سویینگ هر نتِ دومِ جفت (ضرب‌های زوج چنگ یا دولاچنگ) را کمی دیرتر می‌زند. ۵۰٪ کاملاً مستقیم و رباتیک است، ۶۶٪ تریولهٔ کامل است، و بازهٔ ۵۵–۶۲٪ آن حس «میکروسویینگ» انسانی و مست‌کنندهٔ جی‌دیلا و فانک را می‌سازد.",
        en: "Swing delays every second subdivision slightly: 50% is rigid straight time, 66% is full triplet shuffle, and 55–62% creates that irresistible human 'drunken' pocket.",
      },
      steps: [
        {
          title: { fa: "یکسان‌سازی میزان سویینگ بین سازها", en: "Match swing percentage across rhythmic parts" },
          detail: {
            fa: "اگر های‌هت‌ها ۶۰٪ سویینگ دارند اما بیس یا آرپژ ۵۰٪ مستقیم است، گروو به‌هم می‌ریزد؛ همهٔ سازهای ریتمیک را در یک جیب زمانی قفل کن.",
            en: "Apply matching swing to hi-hats, shakers, and syncopated bass notes so they breathe in one unified pocket.",
          },
        },
      ],
      visual: "rhythm-meter-polyrhythm",
      vocab: ["Swing", "Triplet", "Groove", "Quantization"],
    },
    {
      id: "mus-rh-07",
      difficulty: "mid",
      tags: ["Polyrhythm", "Triplet"],
      question: {
        fa: "چطور پلی‌ریتم «۳ به ۲» را بدون گیج شدن در یک دقیقه با دو دست یاد بگیریم و حس کنیم؟",
        en: "How can anyone feel and tap a 3-against-2 polyrhythm cleanly in under a minute?",
      },
      quickAnswer: {
        fa: "کافی است یک شبکهٔ ۶تایی بشمارید: دست راست روی ۱، ۳، ۵ (سه ضرب مساوی) و دست چپ روی ۱ و ۴ (دو ضرب مساوی) می‌زند. جملهٔ کمکیِ معروف انگلیسی «Nice Cup Of Tea» (با هم - راست - چپ - راست) دقیقاً همین الگوست.",
        en: "Map it onto a 6-pulse grid: right hand taps 1, 3, 5 while left hand taps 1, 4. Saying 'BOTH - right - left - right' locks the 3:2 geometry straight into muscle memory.",
      },
      steps: [
        {
          title: { fa: "با هم روی ۱، سپس گفت‌وگوی میانی", en: "Lock beat 1 together, then hear the composite melody" },
          detail: {
            fa: "وقتی به‌جای شمارش دو کار جدا، ریتمِ ترکیبیِ واحد را به گوش بسپاری، پلی‌ریتم به‌راحتی ملودی ساده اجرا می‌شود.",
            en: "Hearing both hands as one single composite groove makes polyrhythms effortless.",
          },
        },
      ],
      visual: "rhythm-meter-polyrhythm",
      vocab: ["Polyrhythm", "Triplet", "Subdivision", "Meter"],
    },
    {
      id: "mus-rh-08",
      difficulty: "mid",
      tags: ["Odd Meter", "Time Signature"],
      question: {
        fa: "چطور وزن‌های لنگ (مثل ۵/۸ یا ۷/۸ در موسیقی ایرانی و پراگرسیو) را روان بنوازیم بدون آنکه وسطش گم شویم؟",
        en: "How do musicians groove naturally in odd meters like 5/8 or 7/8 without stumbling?",
      },
      quickAnswer: {
        fa: "هرگز تا ۷ به‌صورت یکنواخت نشمارید! هر وزن لنگ از ترکیب بلوک‌های سادهٔ ۲تایی (کوتاه) و ۳تایی (کشیده) ساخته می‌شود—مثلاً ۷/۸ معمولاً ۲+۲+۳ یا ۳+۲+۲ است. کافی است بگویید «تا-کا تا-کا تا-کی-تا».",
        en: "Never count linearly to 7! Break every odd meter into simple short (2) and long (3) pulses—7/8 is usually 2+2+3 ('ta-ka ta-ka ta-ki-ta') or 3+2+2.",
      },
      steps: [
        {
          title: { fa: "حس کردن نبض نامساوی با حرکت بدن", en: "Feel uneven big beats instead of tiny eighths" },
          detail: {
            fa: "به‌جای ۷ تیک سریع، فقط ۳ نبض بزرگ (کوتاه، کوتاه، کشیده) حس کن تا گروو رقصان و طبیعی شود.",
            en: "Feel three dancing pulses (short-short-long) and the odd meter instantly becomes a groove.",
          },
        },
      ],
      visual: "rhythm-meter-polyrhythm",
      vocab: ["Odd Meter", "Time Signature", "Meter", "Tombak"],
    },
    {
      id: "mus-rh-09",
      difficulty: "mid",
      tags: ["Solfege", "Relative Pitch"],
      question: {
        fa: "در آموزش گوش، «دوِ متحرک (Movable-Do)» چه برتری عملی نسبت به «دوِ ثابت (Fixed-Do)» دارد؟",
        en: "Why do most modern ear-training methods prefer Movable-Do solfege over Fixed-Do?",
      },
      quickAnswer: {
        fa: "در دوِ متحرک، نت پایهٔ هر گامی همیشه «دو» نامیده می‌شود. این کار باعث می‌شود گوش شما «کارکرد و حس عاطفی هر درجه» (مثل کشش «سی» به «دو») را یک‌بار برای همیشه در تمام ۱۲ کلید یاد بگیرد.",
        en: "In Movable-Do, 'Do' is always home (scale degree 1) regardless of key. Your ear learns the emotional gravity of every degree once and applies it effortlessly in all 12 keys.",
      },
      steps: [
        {
          title: { fa: "درآوردن فوری ملودی در هر گام", en: "Instant song transcription in any key" },
          detail: {
            fa: "اگر بشنوی ملودی از «سُل» به «می» می‌رود، فرقی ندارد آهنگ در دو ماژور است یا فا دیز ماژور—فاصله و حس دقیقاً یکی است.",
            en: "Recognizing Sol→Mi works identically whether a track is in C major or F# major.",
          },
        },
      ],
      vocab: ["Solfege", "Relative Pitch", "Scale", "Transposition"],
    },
    {
      id: "mus-rh-10",
      difficulty: "mid",
      tags: ["Articulation", "Dynamics", "Phrase"],
      question: {
        fa: "چرا همان ملودی وقتی توسط نوازندهٔ حرفه‌ای اجرا می‌شود زنده است، اما وقتی نت‌به‌نت در پیانورول می‌گذارم بی‌روح به نظر می‌رسد؟",
        en: "Why does the exact same melody sound alive from a pro player yet lifeless when clicked into a piano roll?",
      },
      quickAnswer: {
        fa: "تفاوت در سه لایهٔ پنهان است: آرتیکولاسیون (ترکیب لگاتو و استاکاتو)، قوس داینامیک درون هر جمله (اوج و فرود ولاسیتی) و میکروتایمینگِ طبیعی (تنفس بسیار ریز پیش از نت اوج).",
        en: "Three invisible layers bring notes alive: varied articulation (mixing legato and staccato), dynamic phrasing arcs inside every line, and tiny micro-timing breaths before high notes.",
      },
      steps: [
        {
          title: { fa: "جمله را مثل خواننده نفس‌گیری کن", en: "Shape every phrase like a human breath" },
          detail: {
            fa: "اولین و آخرین نت جمله کمی نرم‌ترند و نت اوج در وسط جمله کمی پرقدرت‌تر و با ویبراتوی ملایم اجرا می‌شود.",
            en: "Taper phrase endings gently, lean into the peak note, and vary note lengths subtly.",
          },
        },
      ],
      vocab: ["Articulation", "Legato", "Staccato", "Dynamics"],
    },
    {
      id: "mus-rh-11",
      difficulty: "senior",
      tags: ["Polymeter", "Polyrhythm"],
      question: {
        fa: "تفاوت دقیق «پلی‌ریتم (Polyrhythm)» با «پلی‌متر (Polymeter)» چیست و کاربرد هرکدام در آهنگسازی مدرن چیست؟",
        en: "What is the exact difference between Polyrhythm and Polymeter in modern composition?",
      },
      quickAnswer: {
        fa: "در پلی‌ریتم طول میزان یکی است اما تعداد تقسیمات فرق دارد (۳ نت در همان زمانِ ۲ نت). در پلی‌متر سرعت هر نت یکسان است اما طول چرخه فرق دارد (مثلاً ریف ۵نتی روی درام ۴ضربی) که هر بار سرِ میزان در جای تازه‌ای می‌افتد.",
        en: "Polyrhythm divides the same bar into conflicting ratios (3 in the time of 2). Polymeter shares one identical pulse speed while cycling mismatched bar lengths (e.g., a 5-step synth loop over 4/4 drums).",
      },
      steps: [
        {
          title: { fa: "ترفند پلی‌متر در موسیقی الکترونیک و پراگ", en: "Hypnotic evolving loops via polymeter" },
          detail: {
            fa: "کوتاه کردن طول لوپ یک آرپژ سینت به ۶ یا ۷ گام روی بیت ۴/۴ ساده‌ترین راه خلق حرکت دائمی و غیرتکراری است.",
            en: "Setting a synth sequencer loop to 5 or 7 steps over a 4/4 beat creates endless hypnotic evolution.",
          },
        },
      ],
      visual: "rhythm-meter-polyrhythm",
      vocab: ["Polymeter", "Polyrhythm", "Ostinato", "Arpeggiator"],
    },
    {
      id: "mus-rh-12",
      difficulty: "senior",
      tags: ["Groove", "Swing"],
      question: {
        fa: "مفهوم «نواختنِ کمی پشتِ ضرب (Laid-Back / Behind the Beat)» در برابر «رویِ لبه (Ahead of the Beat)» چیست؟",
        en: "What does playing 'behind the beat' vs 'ahead of the beat' mean for groove feel?",
      },
      quickAnswer: {
        fa: "نواختنِ اسنیر یا آواز ۱۰ تا ۲۰ میلی‌ثانیه دیرتر از کلیک (بدون کند کردن تمپو!) حسی سنگین، باوقار و خونسرد (مثل R&B و هیپ‌هاپ) می‌سازد؛ در حالی که چند میلی‌ثانیه جلوتر زدن، انرژی مضطرب و شتاب‌دار (پانک/راک) ایجاد می‌کند.",
        en: "Placing the snare or vocal 10–20 ms after the grid (without dragging tempo) creates deep, swaggering R&B/hip-hop pocket; leaning slightly ahead creates urgent, driving rock energy.",
      },
      steps: [
        {
          title: { fa: "تست ۵ تا ۱۵ میلی‌ثانیه روی کلپ و اسنیر", en: "Test nudging claps or snares 8–12 ms late" },
          detail: {
            fa: "در DAW کافی است ترک اسنیر یا شیکر را ۱۰ میلی‌ثانیه به راست هل دهی تا ببینی کل حس گروو چطور آرام‌تر و سنگین‌تر می‌شود.",
            en: "Nudging a snare track just 10 ms late in your DAW immediately deepens the rhythmic pocket.",
          },
        },
      ],
      vocab: ["Groove", "Swing", "Tempo (BPM)", "Quantization"],
    },
    {
      id: "mus-rh-13",
      difficulty: "senior",
      tags: ["Rubato", "Phrase"],
      question: {
        fa: "در اجرای «روباتو (Rubato)» مرز میان نوازندگی عاطفیِ حرفه‌ای و «خراب کردن ریتم» کجاست؟",
        en: "Where is the line between expressive Rubato and simply losing rhythmic discipline?",
      },
      quickAnswer: {
        fa: "روباتو به معنای «زمانِ قرض‌گرفته‌شده» است: اگر در اوج یک جمله کمی سرعت را کش دادید، در فرود همان جمله آن زمان را پس می‌دهید تا نبض کلانِ قطعه و معماری میزان‌ها از هم نپاشد.",
        en: "True rubato literally means 'stolen time'—when you stretch a climactic phrase, you gently give that time back so the larger macro-pulse and phrase structure remain coherent.",
      },
      steps: [
        {
          title: { fa: "اول روی مترونوم، بعد آزاد", en: "Master it strictly in time before bending it" },
          detail: {
            fa: "فقط وقتی نبض دقیق را در بدن تثبیت کرده باشی، کشش‌های روباتوی تو برای شنونده هدفمند و شاعرانه حس می‌شود نه تصادفی.",
            en: "Listeners feel intentional rubato immediately when it bends around an unmistakable inner pulse.",
          },
        },
      ],
      vocab: ["Rubato", "Phrase", "Tempo (BPM)", "Avaz"],
    },
    {
      id: "mus-rh-14",
      difficulty: "senior",
      tags: ["Improvisation", "Lead Sheet"],
      question: {
        fa: "چطور هنگام بداهه‌نوازی از حالت «بالا و پایین رفتن بی‌هدف روی یک گام» به ساختن جمله‌های واقعی برسیم؟",
        en: "How do you move beyond running up and down scales into telling real musical stories during improvisation?",
      },
      quickAnswer: {
        fa: "سه قانون طلایی: ۱) روی نت‌های راهنمای هر آکورد (به‌ویژه سوم و هفتمِ آکوردِ همان لحظه) فرود بیایید؛ ۲) یک موتیف ریتمیکِ کوتاه انتخاب کرده و تکرار و بسط دهید؛ ۳) به اندازهٔ نواختن، سکوت کنید.",
        en: "Follow three rules: target chord tones (especially 3rds and 7ths) on chord changes, develop one concise rhythmic motif instead of endless notes, and leave deliberate breaths of silence.",
      },
      steps: [
        {
          title: { fa: "تمرین بداهه‌نوازی با فقط ۳ نت", en: "Practice improvising with just three notes" },
          detail: {
            fa: "محدود کردن خود به ۳ نت مجبورت می‌کند خلاقیتت را از طریق ریتم، داینامیک، سنکوپ و آرتیکولاسیون بیان کنی.",
            en: "Restricting pitch choices forces you to make rhythm, phrasing, and dynamics carry the emotion.",
          },
        },
      ],
      vocab: ["Improvisation", "Motif", "Lead Sheet", "Relative Pitch"],
    },
    {
      id: "mus-rh-15",
      difficulty: "senior",
      tags: ["Sight-Reading", "Score"],
      question: {
        fa: "راز نوازندگان استودیویی که یک پارتیتور تازه را در نگاه اول (Sight-Reading) بی‌توقف می‌نوازند چیست؟",
        en: "What mental technique lets studio session musicians sight-read unfamiliar sheet music without ever stopping?",
      },
      quickAnswer: {
        fa: "آن‌ها تک‌تک نت‌ها را هجی نمی‌کنند بلکه «الگوها و فواصل» (شکل آکوردها، الگوهای ریتمیک آماده) را یکجا می‌خوانند و چشمشان همیشه نیم تا یک میزان جلوتر از دستشان حرکت می‌کند—و هرگز برای خطای جزئی نمی‌ایستند.",
        en: "They read chunked patterns (intervals, chord shapes, rhythmic blocks) rather than letter-by-letter, keep their eyes 1 bar ahead of their hands, and never stop the pulse for a tiny slip.",
      },
      steps: [
        {
          title: { fa: "اسکن ۱۰ ثانیه‌ای پیش از شروع", en: "10-second pre-flight scan" },
          detail: {
            fa: "پیش از نواختن، اول کلید، سرکلید، کسر میزان، سخت‌ترین میزان ریتمیک و تغییرات گام را یک‌نظر مرور کن.",
            en: "Scan clef, key signature, time signature, tricky rhythms, and repeat roadmaps before beat one.",
          },
        },
      ],
      vocab: ["Sight-Reading", "Score", "Staff", "Clef"],
    },
  ],
};
