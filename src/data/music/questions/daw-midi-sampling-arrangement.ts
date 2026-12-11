import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Music Questions Track 5/8: DAW, MIDI, Sampling, Arrangement & Modern Production (15 Qs: 5 junior, 5 mid, 5 senior).
 * Consumed by: src/data/music/questions/index.ts
 */
export const dawMidiProductionQuestions: InterviewField = {
  slug: "daw-midi-sampling-arrangement",
  title: {
    fa: "DAW، میدی، سمپلینگ، تنظیم و تولید مدرن",
    en: "DAW, MIDI, Sampling & Modern Production",
  },
  description: {
    fa: "انتخاب DAW، انسانی‌کردن میدی، شکستن تلهٔ لوپ ۸میزانی، باس‌بندی و سند، اصلاح کوک و خروجی استم.",
    en: "Choosing a DAW, humanizing MIDI, breaking the 8-bar loop trap, bus/send routing, vocal tuning, and stem prep.",
  },
  icon: "layers",
  accent: "indigo",
  questions: [
    {
      id: "mus-dw-01",
      difficulty: "junior",
      tags: ["DAW", "VST / AU Plugin"],
      question: {
        fa: "آیا کیفیت صدای خروجی Ableton، Logic، FL Studio، Cubase و Pro Tools واقعاً با هم فرق دارد؟",
        en: "Does one DAW (Ableton, Logic, FL Studio, Cubase, Pro Tools) actually sound better than another?",
      },
      quickAnswer: {
        fa: "از نظر ریاضی و موتور صوتی، خیر! همهٔ DAWهای مدرن جمع‌بندی ۳۲ یا ۶۴ بیتی ممیز شناور دارند و فایل خام یکسان را عیناً هم‌شکل خروجی می‌دهند (تست Null Test). تفاوت واقعی در سرعت گردش کار، سازهای داخلی و سبک کاری شماست.",
        en: "Mathematically, no! Every modern DAW uses 32/64-bit floating-point summing and passes a null test identically. Pick a DAW strictly for its workflow speed, built-in instruments, and how fast it helps you finish songs.",
      },
      steps: [
        {
          title: { fa: "تطبیق ابزار با سبک کاری", en: "Match workflow to your creative habit" },
          detail: {
            fa: "Ableton و FL برای الکترونیک و لوپ فوق‌سریع‌اند؛ Logic برای آهنگسازان مک پرمحتواست؛ Cubase برای موسیقی فیلم و ارکستر؛ Pro Tools استاندارد استودیوهای ضبط و صداگذاری؛ Reaper سبک و فوق‌العاده قابل‌شخصی‌سازی.",
            en: "Ableton/FL shine for loop & electronic speed, Logic for all-in-one Mac songwriters, Cubase for scoring, Pro Tools for commercial studios, and Reaper for lightweight customization.",
          },
        },
      ],
      vocab: ["DAW", "VST / AU Plugin", "Template", "Buffer Size"],
    },
    {
      id: "mus-dw-02",
      difficulty: "junior",
      tags: ["MIDI", "Piano Roll"],
      question: {
        fa: "تفاوت یک ترک «MIDI» با یک ترک «Audio» چیست و چرا در مرحلهٔ آهنگسازی MIDI دست ما را بازتر می‌گذارد؟",
        en: "What is the practical difference between a MIDI track and an Audio track during production?",
      },
      quickAnswer: {
        fa: "Audio خودِ موج صدای ضبط‌شده است، اما MIDI فقط «دستورالعمل سبک نت‌ها» (چه نتی، کی، با چه شدتی) است. با MIDI می‌توانید هر لحظه ساز را از پیانو به سینت عوض کنید، تمپو را بالا ببرید یا تک‌تک نت‌های غلط را در پیانورول اصلاح کنید.",
        en: "Audio is captured sound waves; MIDI is lightweight performance instructions (pitch, timing, velocity). MIDI lets you swap instruments, change keys, fix individual wrong notes, or alter tempo cleanly at any moment.",
      },
      steps: [
        {
          title: { fa: "چه وقت MIDI را به Audio تبدیل (Bounce) کنیم؟", en: "When to bounce MIDI to Audio" },
          detail: {
            fa: "وقتی صدای سینت یا ساز قطعی شد، تبدیل آن به Audio هم CPU را آزاد می‌کند و هم اجازهٔ برش، ریورس و اتومیشن‌های خلاقانهٔ صوتی را می‌دهد.",
            en: "Once you love a synth sound, bouncing to audio frees CPU and unlocks reverse sweeps, chop edits, and visual transient alignment.",
          },
        },
      ],
      vocab: ["MIDI", "Piano Roll", "Freeze / Bounce", "DAW"],
    },
    {
      id: "mus-dw-03",
      difficulty: "junior",
      tags: ["Velocity", "Quantization", "Groove"],
      question: {
        fa: "چطور درام و پیانویی که با ماوس در پیانورول چیده‌ایم را از حالت «رباتیک و خشک» نجات دهیم؟",
        en: "How do you make mouse-clicked piano-roll drums and chords sound warm and human instead of robotic?",
      },
      quickAnswer: {
        fa: "سه حرکت در ۲ دقیقه: ۱) ولاسیتی (Velocity) نت‌ها را تصادفی و موسیقایی متنوع کنید (ضرب‌های قوی محکم‌تر، نت‌های بینابینی نرم‌تر)؛ ۲) نت‌های آکورد را ۱۰ تا ۲۵ میلی‌ثانیه مثل نواختن واقعی پیانو/گیتار از هم باز (Strum) کنید؛ ۳) کوانتایز را ۶۵–۸۰٪ بگذارید نه ۱۰۰٪.",
        en: "Three 2-minute fixes: vary note velocities dynamically (accent main beats, soften ghost hits), slightly strum chord notes 10–25 ms apart, and quantize to 70% instead of rigid 100%.",
      },
      steps: [
        {
          title: { fa: "قانون های‌هتِ زنده", en: "The alternating hi-hat trick" },
          detail: {
            fa: "در های‌هت‌های پیاپی، ضرب‌های روی شمارش را محکم‌تر (ولاسیتی ۹۵) و بینابینی‌ها را نرم‌تر (ولاسیتی ۵۵) بزن تا بلافاصله گروو بگیرد.",
            en: "Alternate strong on-beat hats (~95 velocity) with soft off-beat hats (~55) for instant living groove.",
          },
        },
      ],
      visual: "rhythm-meter-polyrhythm",
      vocab: ["Velocity", "Quantization", "Piano Roll", "Groove"],
    },
    {
      id: "mus-dw-04",
      difficulty: "junior",
      tags: ["Loop", "Arrangement"],
      question: {
        fa: "همیشه یک لوپ ۸میزانی عالی می‌سازم اما نمی‌توانم آن را به یک آهنگ ۳دقیقه‌ای کامل تبدیل کنم—چطور این قفل را بشکنم؟",
        en: "I make awesome 8-bar loops but always get stuck turning them into finished 3-minute songs—how do I break out?",
      },
      quickAnswer: {
        fa: "از روش «تنظیم کاهشی (Subtractive Arrangement)» استفاده کنید: همان لوپ پرانرژیِ ۸میزانی شما احتمالاً «کورس» آهنگ است! آن را روی ۳ دقیقه تکثیر کنید، سپس در ورس‌ها و اینترو ۶۰٪ سازها را Mute/حذف کنید و هر ۸ میزان یک عنصر تازه وارد یا خارج کنید.",
        en: "Use Subtractive Arrangement: treat your packed 8-bar loop as the Chorus, duplicate it across 3 minutes, then mute 60% of the layers for the intro and verses—revealing energy step by step.",
      },
      steps: [
        {
          title: { fa: "ترسیم مارکرهای ساختار از روی یک آهنگ مرجع", en: "Trace structure markers from a reference song" },
          detail: {
            fa: "یک ترک محبوب در همان سبک داخل DAW بینداز و دقیقاً روی تایم‌لاین علامت بزن کجا ورس، پری‌کورس، کورس و بریج شروع می‌شود.",
            en: "Drop a released reference song into your timeline and mark every 8-bar transition as an arrangement blueprint.",
          },
        },
      ],
      vocab: ["Loop", "Arrangement", "Reference Track", "Hook"],
    },
    {
      id: "mus-dw-05",
      difficulty: "junior",
      tags: ["Send / Return", "Track & Bus"],
      question: {
        fa: "چه فرقی دارد ریورب را مستقیم روی ترک (Insert) بگذاریم یا از طریق «Send / Return»؟",
        en: "Why do mix engineers put Reverb and Delay on a Send / Return bus instead of directly on each track?",
      },
      quickAnswer: {
        fa: "سه مزیت بزرگ: ۱) چند ساز (وکال، گیتار، اسنیر) با هم وارد یک ریورب مشترک می‌شوند و حس بودن در یک اتاق واقعی می‌گیرند؛ ۲) می‌توانید خودِ ریورب را جداگانه EQ یا سایدچین کنید بدون آنکه به صدای خشک آسیبی برسد؛ ۳) مصرف CPU بسیار کمتر می‌شود.",
        en: "Three huge wins: multiple tracks share one cohesive acoustic room, you can EQ or sidechain the reverb tail independently without touching the dry signal, and you save massive CPU.",
      },
      steps: [
        {
          title: { fa: "قانون ۱۰۰٪ Wet روی کانال Return", en: "Always set Send effects to 100% Wet" },
          detail: {
            fa: "درون پلاگین ریورب روی کانال Return دکمهٔ Mix را ۱۰۰٪ Wet بگذار و مقدارش را فقط با پیچ Send هر ترک کنترل کن.",
            en: "Set the return reverb plugin to 100% Wet and blend depth cleanly with each track’s Send knob.",
          },
        },
      ],
      vocab: ["Send / Return", "Track & Bus", "Reverb", "Delay"],
    },
    {
      id: "mus-dw-06",
      difficulty: "mid",
      tags: ["Automation", "Dynamics"],
      question: {
        fa: "چطور با «اتومیشن (Automation)» یک میکسِ تمیز ولی بی‌روح را تبدیل به یک قطعهٔ زنده و پرهیجان کنیم؟",
        en: "How does smart Automation turn a technically clean yet boring mix into an exciting record?",
      },
      quickAnswer: {
        fa: "گوش انسان عاشق حرکت و تضاد است: در ورس‌ها کمی میکس را جمع‌تر و آرام‌تر نگه دارید، هنگام ورود به کورس ولوم وکال و درام‌باس را ۱ تا ۱.۵ دسی‌بل بالا ببرید، فیلتر سینت‌ها را باز کنید و فقط روی آخرین کلمهٔ هر جمله یک دیلیِ پرتابی (Delay Throw) روشن کنید.",
        en: "Human ears crave motion and contrast: ride vocal and drum bus levels up +1 to +1.5 dB on choruses, open synth filter cutoffs into drops, and automate quick delay throws strictly on the final word of phrases.",
      },
      steps: [
        {
          title: { fa: "اتومیشن ولوم روی یک پلاگین Gain انجام بده", en: "Automate a utility Gain plugin, not the main fader" },
          detail: {
            fa: "با این ترفند، فیدر اصلی میکسر همیشه برای اصلاح بالانس نهایی در پایان میکس آزاد می‌ماند.",
            en: "Automating a Gain utility leaves your main channel fader free for quick overall trim adjustments later.",
          },
        },
      ],
      vocab: ["Automation", "Dynamics", "Cutoff Frequency", "Delay"],
    },
    {
      id: "mus-dw-07",
      difficulty: "mid",
      tags: ["Sampler", "Time-Stretching"],
      question: {
        fa: "وقتی یک لوپ درام یا آواز با تمپوی متفاوت وارد پروژه می‌کنیم، کدام الگوریتم «تایم‌استرچ (Time-Stretching)» از مصنوعی شدن صدا جلوگیری می‌کند؟",
        en: "Which Time-Stretching / Warp algorithm keeps stretched drum loops crisp and vocals natural?",
      },
      quickAnswer: {
        fa: "برای درام و سازهای کوبه‌ای از الگوریتم «Beats / Transient» استفاده کنید تا ضربه‌های تیز اولیه تار و کش‌دار نشوند؛ برای آواز، پد و آکوردهای پیچیده از «Complex Pro / Polyphonic / Elastique» استفاده کنید تا فرمِ صوتی (Formant) طبیعی بماند.",
        en: "Use transient-preserving Beats/Rhythmic modes for drums so kicks stay snappy, and Formant-preserving Complex Pro / Polyphonic algorithms for vocals and lush chords.",
      },
      steps: [
        {
          title: { fa: "برش دستی (Manual Chop) برای تغییر تمپوی شدید", en: "Slice to MIDI for huge tempo shifts" },
          detail: {
            fa: "اگر لوپ درام ۲۰+ BPM با پروژه فرق دارد، به‌جای کشیدن زیاد، آن را روی ضربه‌ها برش بزن (Slice to Sampler) تا هر ضربه با کیفیت اصلی پخش شود.",
            en: "For drastic BPM jumps, slice drum hits into a sampler so every hit plays back unstretched.",
          },
        },
      ],
      vocab: ["Time-Stretching", "Sampler", "Loop", "Transient Shaper"],
    },
    {
      id: "mus-dw-08",
      difficulty: "mid",
      tags: ["Pitch Correction", "Comping"],
      question: {
        fa: "چطور آواز را با Melodyne یا Auto-Tune طوری اصلاح کوک کنیم که هیچ‌کس متوجه وجود پلاگین نشود؟",
        en: "How do you apply Pitch Correction transparently so vocals sound polished yet 100% natural?",
      },
      quickAnswer: {
        fa: "اول گام درست قطعه را دقیق تنظیم کنید؛ سپس فقط نت‌هایی را اصلاح کنید که گوش واقعاً خارج‌کوک می‌شنود! هرگز روی «شروع و لغزش طبیعی نت (Pitch Drift/Scoop)» یا «ویبراتو» ۱۰۰٪ قفل نزنید و سرعت Retune را متوسط (۳۰–۵۰ ms) نگه دارید.",
        en: "Set the exact key, tune only notes that genuinely distract the ear, preserve natural pitch scoops and vibrato modulation, and avoid 0 ms retune speeds unless you want a robotic effect.",
      },
      steps: [
        {
          title: { fa: "حروف بی‌صدا (س، ش، ت) را دست نزن", en: "Leave unpitched consonants untouched" },
          detail: {
            fa: "جدا کردن صامت‌های بی‌کوک پیش از تیون کردن در Melodyne از ایجاد نویز فلزی روی آواز جلوگیری می‌کند.",
            en: "Separating sibilants and breaths before moving pitch blobs eliminates metallic artifacts.",
          },
        },
      ],
      vocab: ["Pitch Correction", "Comping", "Vibrato", "Pitch"],
    },
    {
      id: "mus-dw-09",
      difficulty: "mid",
      tags: ["Template", "Track & Bus"],
      question: {
        fa: "ساختار یک «تمپلیت (Template)» استاندارد تولید و میکس در DAW چگونه باید چیده شود؟",
        en: "How should a practical DAW production & mixing Template be organized?",
      },
      quickAnswer: {
        fa: "تمام ترک‌ها را در ۵ باس رنگیِ اصلی گروه کنید: ۱) Drums، ۲) Bass، ۳) Music/Instruments، ۴) Lead & Backing Vocals، ۵) FX/Transitions—همراه با ۳ سند آماده (ریورب کوتاه اتاق، ریورب بلند پلیت، دیلی همگام با تمپو) و یک ترک مرجع که مستقیم به خروجی می‌رود.",
        en: "Route everything through 5 color-coded buses—Drums, Bass, Instruments, Vocals, FX—plus 3 pre-wired sends (short room, long plate, tempo delay) and a Reference track bypassing the master chain.",
      },
      steps: [
        {
          title: { fa: "تمپلیت را سبک نگه دار", en: "Keep your template light and fast-loading" },
          detail: {
            fa: "پلاگین‌های سنگین را به‌صورت Bypass یا غیرفعال در تمپلیت بگذار تا پروژه زیر ۳ ثانیه باز شود.",
            en: "Keep heavy plugins bypassed or minimal so new sessions open in seconds without killing inspiration.",
          },
        },
      ],
      vocab: ["Template", "Track & Bus", "Send / Return", "Reference Track"],
    },
    {
      id: "mus-dw-10",
      difficulty: "mid",
      tags: ["Freeze / Bounce", "Buffer Size"],
      question: {
        fa: "وسط پروژه CPU به ۱۰۰٪ رسیده و صدا تق‌تق و بریده‌بریده می‌شود—سریع‌ترین راه‌حل‌ها چیست؟",
        en: "My DAW CPU meter is spiking to 100% with clicks and dropouts—what are the fastest real fixes?",
      },
      quickAnswer: {
        fa: "به ترتیب: ۱) Buffer Size را روی ۱۰۲۴ سمپل بالا ببرید؛ ۲) سازهای مجازی و سینت‌های سنگین را Freeze یا Bounce به Audio کنید؛ ۳) ریورب‌های تکراریِ Insert را روی یک Send مشترک جمع کنید؛ ۴) Oversampling پلاگین‌های مسترینگ را تا لحظهٔ خروجی نهایی خاموش بگذارید.",
        en: "In order: raise Buffer Size to 1024 samples, Freeze/Bounce heavy soft-synths to audio, consolidate duplicate insert reverbs onto shared Sends, and turn off heavy plugin oversampling until final export.",
      },
      steps: [
        {
          title: { fa: "مزیت خلاقانهٔ Commit کردن", en: "Committing audio actually speeds up decisions" },
          detail: {
            fa: "بانس کردن سینت به صوت جلوی وسواس بی‌پایان روی پیچ‌های پریست را می‌گیرد و تو را به سمت تمام کردن آهنگ هل می‌دهد.",
            en: "Bouncing synths to audio stops endless preset tweaking and keeps momentum moving toward a finished record.",
          },
        },
      ],
      vocab: ["Freeze / Bounce", "Buffer Size", "VST / AU Plugin", "Latency"],
    },
    {
      id: "mus-dw-11",
      difficulty: "senior",
      tags: ["Stem", "Track & Bus"],
      question: {
        fa: "تفاوت «Multitracks» و «Stems» چیست و هنگام ارسال پروژه برای مهندس میکس یا Sync فیلم کدام‌یک و چطور خروجی بگیریم؟",
        en: "What is the exact difference between Multitracks and Stems, and how do you export each properly?",
      },
      quickAnswer: {
        fa: "Multitracks یعنی تک‌تک ترک‌های منفرد (کیک جدا، اسنیر جدا، هر میکروفون جدا) برای مهندس میکس؛ Stems یعنی زیرمیکس‌های استریوی گروه‌بندی‌شده (کل درام یک فایل، کل بیس یک فایل، کل وکال یک فایل) برای ریمیکس، اجرا یا فیلم (Sync). همهٔ فایل‌ها باید دقیقاً از میزان ۱ تا پایان ریورب، ۲۴بیت WAV و با نام‌گذاری تمیز باشند.",
        en: "Multitracks are individual raw tracks (kick, snare, lead vocal) sent to a mix engineer; Stems are grouped stereo sub-mixes (All Drums, All Bass, All Vocals) used for remixes, live playback, or Sync. Export everything 24-bit WAV aligned strictly from bar 1 beat 1.",
      },
      steps: [
        {
          title: { fa: "مواظب کمپرسور مسترباس هنگام خروجی استم باش", en: "Watch out for master-bus processing on stems" },
          detail: {
            fa: "اگر روی مسترباس لیمیتر یا کمپرسور سنگین باشد، جمع استم‌ها دقیقاً شبیه میکس اصلی نمی‌شود مگر با تکنیک سایدچین یا پرینت دقیق.",
            en: "Heavy master-bus limiting reacts differently to soloed stems than the full mix—bypass master limiters or verify that summed stems null cleanly.",
          },
        },
      ],
      vocab: ["Stem", "Track & Bus", "Sync Licensing", "Bit Depth"],
    },
    {
      id: "mus-dw-12",
      difficulty: "senior",
      tags: ["Sampler", "Phase", "Transient Shaper"],
      question: {
        fa: "چطور دو یا سه سمپل کیک یا اسنیر را روی هم لایه کنیم تا ضربه عظیم شود نه توخالی و بی‌جان؟",
        en: "How do you layer multiple kick or snare samples so the result hits massive instead of hollow?",
      },
      quickAnswer: {
        fa: "هر لایه باید نقش فرکانسی جداگانه‌ای داشته باشد—مثلاً یک لایه برای ساب‌بم (زیر ۱۰۰ هرتز)، یک لایه برای بدنه (۱۵۰–۲۵۰ هرتز) و یک لایه برای کلیک تیز بالا (۲–۵ کیلوهرتز). حتماً شکل موج لایه‌های بم را روی هم زوم کنید و هم‌فاز کنید، یا زیر ۱۰۰ هرتز لایهٔ بالایی را با های‌پس ببُرید.",
        en: "Give each layer its own job—one sub thump (<100 Hz), one body layer, and one crisp top snap—high-pass competing lows, and zoom in to align low-end waveforms strictly in phase.",
      },
      steps: [
        {
          title: { fa: "هم‌کوک کردن کیک با گام آهنگ", en: "Tune tonal kicks and 808s to the track’s key" },
          detail: {
            fa: "کیک‌های الکترونیکِ کشیده (مثل 808) وقتی روی نت پایه یا پنجم گام کوک شوند، بدون اصطکاک با بیس قفل می‌شوند.",
            en: "Tuning resonant kicks and 808 tails to the tonic or fifth locks low end tightly with the bassline.",
          },
        },
      ],
      visual: "harmonic-overtones-timbre",
      vocab: ["Sampler", "Phase", "High-Pass Filter", "Transient Shaper"],
    },
    {
      id: "mus-dw-13",
      difficulty: "senior",
      tags: ["Arrangement", "Frequency Masking"],
      question: {
        fa: "چرا بسیاری از مهندسان میکس می‌گویند «بهترین اکولایزر، تنظیم (Arrangement) خوب است»؟",
        en: "Why do veteran engineers insist that 'the best EQ is a great Arrangement'?",
      },
      quickAnswer: {
        fa: "وقتی هم‌زمان پیانو، گیتار آکوستیک، پد سینت و آواز همگی در محدودهٔ ۲۰۰ تا ۸۰۰ هرتز روی هم می‌نوازند، هیچ EQ دنیا نمی‌تواند بدون نابود کردن طنین آن‌ها همه را شفاف کند. جابه‌جا کردن یک ساز یک اکتاو بالاتر، یا مکث کردن گیتار هنگام خواندن وکال، مشکل مسکینگ را از ریشه حل می‌کند.",
        en: "If piano, acoustic guitar, synth pad, and vocals all crowd 200–800 Hz simultaneously, EQ alone can’t save the clutter. Moving one part up an octave or using call-and-response eliminates masking at the source.",
      },
      steps: [
        {
          title: { fa: "قانون سه عنصر هم‌زمان", en: "The three-element spotlight rule" },
          detail: {
            fa: "مغز شنونده در هر لحظه راحت فقط ۳ عنصر اصلی (مثلاً درام/بیس + وکال + یک ساز همراه) را هم‌زمان دنبال می‌کند؛ بقیه باید بافت پس‌زمینه یا پاسخ‌گو باشند.",
            en: "Keep at most 3 foreground elements competing in any bar—everything else supports or answers in the gaps.",
          },
        },
      ],
      visual: "eq-frequency-spectrum",
      vocab: ["Arrangement", "Frequency Masking", "Register", "Orchestration"],
    },
    {
      id: "mus-dw-14",
      difficulty: "senior",
      tags: ["Panning", "Stereo Width", "Comping"],
      question: {
        fa: "تفاوت «دابل‌تریک کردن واقعی (دو برداشت مجزا)» با کپی کردن یک ترک گیتار یا آواز و پن کردن چپ و راست چیست؟",
        en: "Why does recording two separate takes panned L/R sound wide, while duplicating one audio track L/R stays dead mono?",
      },
      quickAnswer: {
        fa: "کپی کردن عینِ همان فایل و پن کردنش به چپ و راست از نظر ریاضی فقط همان تک‌صدای مونو را ۶ دسی‌بل بلندتر می‌کند! پهنای واقعیِ استریو فقط از «اختلاف‌های ظریفِ طبیعیِ زمان، پیتچ و طنین» بین دو اجرای مستقل پدید می‌آید.",
        en: "Duplicating an identical clip hard left and right mathematically collapses straight back to louder center mono! True stereo width comes from tiny human timing, pitch, and timbre differences between two independent performances.",
      },
      steps: [
        {
          title: { fa: "هشدار دربارهٔ ترفند تأخیر هاس (Haas Effect)", en: "Be careful with the Haas delay trick" },
          detail: {
            fa: "اگر فقط یک برداشت داری و با ۱۰–۲۰ میلی‌ثانیه تأخیر پهنش می‌کنی، حتماً در حالت مونو چکش کن تا دچار فیلتر شانه‌ای نشود.",
            en: "If you simulate width using a 15 ms Haas delay on a single take, always verify mono compatibility for comb filtering.",
          },
        },
      ],
      visual: "stereo-field-lufs-mastering",
      vocab: ["Panning", "Stereo Width", "Mono Compatibility", "Comb Filtering"],
    },
    {
      id: "mus-dw-15",
      difficulty: "senior",
      tags: ["Articulation", "Sampler", "Orchestration"],
      question: {
        fa: "چطور کتابخانه‌های سمپل ارکسترال (زهی و بادی) را در DAW طوری برنامه‌ریزی کنیم که مثل ارکستر زنده نفس بکشند؟",
        en: "How do film composers program sampled orchestral strings and brass so they breathe like a real symphony?",
      },
      quickAnswer: {
        fa: "سه کلید طلایی: ۱) مدام فیدر Modulation (CC1 برای داینامیک/طنین) و Expression (CC11) را با دست در طول هر نت کشیده حرکت دهید؛ ۲) بین آرتیکولاسیون‌های Legato، Spiccato و Pizzicato با Keyswitch جابه‌جا شوید؛ ۳) نت‌های سازهای بادی را با نفس انسانی قطع کنید و از ریورب تالار مشترک بهره بگیرید.",
        en: "Ride CC1 (Mod Wheel dynamics/timbre) and CC11 (Expression) live through every sustained note, switch articulations (legato, spiccato, pizzicato) via keyswitches, build realistic wind breaths, and seat sections inside one shared hall reverb.",
      },
      steps: [
        {
          title: { fa: "قانون خطای ظریفِ ورود بخش‌ها", en: "Compensate slow legato sample attacks" },
          detail: {
            fa: "سمپل‌های زهی لگاتو معمولاً ۵۰ تا ۱۰۰ میلی‌ثانیه دیر به اوج می‌رسند؛ ترک را کمی به جلو (Negative Track Delay) ببر تا دقیق روی ضرب بنشیند.",
            en: "Nudge slow-attack legato string tracks slightly early with negative track delay so swells land dead on the beat.",
          },
        },
      ],
      vocab: ["Articulation", "Sampler", "String Section", "Orchestration"],
    },
  ],
};
