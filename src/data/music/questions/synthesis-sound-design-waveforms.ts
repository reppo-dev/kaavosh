import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Music Questions Track 6/8: Synthesis, Sound Design, Waveforms & Foley (15 Qs: 5 junior, 5 mid, 5 senior).
 * Consumed by: src/data/music/questions/index.ts
 */
export const synthesisSoundDesignQuestions: InterviewField = {
  slug: "synthesis-sound-design-waveforms",
  title: {
    fa: "سینتی‌سایزر، ADSR، سنتز FM/گرنولار و طراحی صدا",
    en: "Synthesis, ADSR, FM/Granular & Sound Design",
  },
  description: {
    fa: "شکل موج‌های پایه، ساخت Pluck و Pad با ADSR، مدولاسیون LFO، سنتز FM و ویوتیبل، گرنولار و فولی.",
    en: "Core waveforms, sculpting plucks and pads with ADSR, LFO motion, FM/wavetable/granular synthesis, and foley.",
  },
  icon: "audio-waveform",
  accent: "amber",
  questions: [
    {
      id: "mus-sy-01",
      difficulty: "junior",
      tags: ["Sine Wave", "Sawtooth Wave", "Square Wave"],
      question: {
        fa: "تفاوت شنیداری و کاربردی سه موج اصلی سینتی‌سایزر (سینوسی، دندانه‌اره‌ای و مربعی) چیست؟",
        en: "How do Sine, Sawtooth, and Square waves differ in sound and practical synth use?",
      },
      quickAnswer: {
        fa: "سینوسی هیچ هارمونیکی ندارد و صاف و خالص است (عالی برای ساب‌بیس)؛ دندانه‌اره‌ای تمام هارمونیک‌ها را دارد و تند و پرانرژی است (پایهٔ پد، برنجی و لید)؛ مربعی فقط هارمونیک‌های فرد دارد و صدایی توخالی، چوبی و رترو (شبیه کلارینت و آتاری) می‌سازد.",
        en: "Sine has zero overtones (pure sub-bass), Sawtooth packs every even and odd harmonic (lush pads, brass, supersaw leads), and Square has only odd harmonics (hollow, woody, retro chiptune tones).",
      },
      steps: [
        {
          title: { fa: "از چه موجی برای سنتز کاهشی شروع کنیم؟", en: "Pick rich waves when planning to filter" },
          detail: {
            fa: "اگر می‌خواهی با فیلتر پایین‌گذر صدا را بتراشی، از دندانه‌اره‌ای یا مربعی شروع کن؛ فیلتر کردن موج سینوسی عملاً فقط ولومش را کم می‌کند!",
            en: "Start with saw or square when sculpting with a low-pass filter—filtering a sine wave just turns its volume down.",
          },
        },
      ],
      visual: "harmonic-overtones-timbre",
      vocab: ["Sine Wave", "Sawtooth Wave", "Square Wave", "Oscillator"],
    },
    {
      id: "mus-sy-02",
      difficulty: "junior",
      tags: ["ADSR Envelope", "Subtractive Synthesis"],
      question: {
        fa: "چطور فقط با تغییر چهار پیچ «انولوپ ADSR» یک صدای واحد را به «پلاک کوتاه» یا «پدِ ابریِ کشیده» تبدیل کنیم؟",
        en: "How do the four ADSR sliders turn the exact same oscillator into either a snappy Pluck or a dreamy Pad?",
      },
      quickAnswer: {
        fa: "برای پلاک: Attack صفر، Sustain صفر، Decay کوتاه (۱۵۰–۳۰۰ ms) و Release کوتاه. برای پد سینمایی: Attack کند (۵۰۰–۱۵۰۰ ms)، Sustain بالا (۸۰–۱۰۰٪) و Release طولانی (۱–۳ ثانیه) تا نت‌ها آرام محو شوند.",
        en: "For a Pluck: 0 ms Attack, 0% Sustain, short ~200 ms Decay, crisp Release. For a lush Pad: slow ~800 ms Attack, high 85% Sustain, and a long 2-second Release tail.",
      },
      steps: [
        {
          title: { fa: "انولوپ دوم را به کات‌آف فیلتر بده", en: "Send a second ADSR to filter cutoff" },
          detail: {
            fa: "وصل کردن یک انولوپ سریع به Cutoff فیلتر باعث می‌شود شروع نت روشن و تیز باشد و بلافاصله به صدای گرم و نرم فرو بنشیند.",
            en: "Routing a snappy ADSR to filter cutoff makes every note bite brightly at onset then warm right up.",
          },
        },
      ],
      visual: "adsr-envelope-synthesis",
      vocab: ["ADSR Envelope", "Subtractive Synthesis", "Cutoff Frequency", "Low-Pass Filter"],
    },
    {
      id: "mus-sy-03",
      difficulty: "junior",
      tags: ["Cutoff Frequency", "Filter Resonance", "Low-Pass Filter"],
      question: {
        fa: "پیچ «Resonance (رزونانس)» کنار کات‌آف فیلتر سینتی‌سایزر دقیقاً چه کار می‌کند؟",
        en: "What does the Resonance knob next to a synth filter’s Cutoff actually do to the sound?",
      },
      quickAnswer: {
        fa: "رزونانس یک قلهٔ تقویتیِ تیز دقیقاً روی نقطهٔ فرکانس قطع (Cutoff) می‌سازد! با بالا بردنش، حرکت فیلتر صدایی تند، خیس و اسیدی (صدای معروف TB-303) می‌گیرد و در مقادیر خیلی بالا خود فیلتر شروع به سوت زدن با موج سینوسی (Self-Oscillation) می‌کند.",
        en: "Resonance boosts a narrow peak right at the filter’s cutoff frequency—turning smooth sweeps into classic squelchy acid lines, or even self-oscillating into a pure sine tone at max.",
      },
      steps: [
        {
          title: { fa: "اثر رزونانس روی فرکانس بم در فیلترهای آنالوگ", en: "Watch low-end dip on ladder filters" },
          detail: {
            fa: "در فیلترهای کلاسیک Moog، بالا بردن رزونانس کمی از ساب‌بیس کم می‌کند؛ برای بیس سنگین رزونانس را زیر ۲۵٪ نگه دار یا یک ساب سینوسی زیرش لایه کن.",
            en: "Classic analog ladder filters thin out sub-bass at high resonance—keep resonance modest on bass or layer a clean sub.",
          },
        },
      ],
      visual: "adsr-envelope-synthesis",
      vocab: ["Filter Resonance", "Cutoff Frequency", "Low-Pass Filter", "Resonance"],
    },
    {
      id: "mus-sy-04",
      difficulty: "junior",
      tags: ["LFO", "Vibrato"],
      question: {
        fa: "تفاوت کارکرد «انولوپ ADSR» با «LFO» در سینتی‌سایزر چیست؟",
        en: "What is the key difference between an ADSR Envelope and an LFO in a synthesizer?",
      },
      quickAnswer: {
        fa: "انولوپ ADSR «یک‌بار در هر بار زدن کلید» اجرا می‌شود (شکل‌دهی شروع تا پایان نت)، اما LFO یک موج چرخان و تکرارشونده است که مدام بالا و پایین می‌رود تا حرکت پیوسته (مثل ویبراتو، ترمولو یا وابل ریتمیک فیلتر) بسازد.",
        en: "An ADSR envelope fires once per keypress to shape a note’s arc from start to release, whereas an LFO cycles continuously back and forth to create repeating motion like vibrato, tremolo, or rhythmic filter wobble.",
      },
      steps: [
        {
          title: { fa: "همگام‌سازی LFO با تمپو (BPM Sync) یا آزاد (Hz)", en: "BPM-synced vs free-running LFO" },
          detail: {
            fa: "برای پالس‌های الکترونیک LFO را روی ۱/۸ یا ۱/۴ با تمپو قفل کن؛ برای گرمای آنالوگِ طبیعی روی حالت آزاد (مثلاً ۰.۳ هرتز) بگذار.",
            en: "Sync LFOs to 1/8 or 1/4 notes for rhythmic EDM grooves, or leave them free-running in Hz for organic drift.",
          },
        },
      ],
      vocab: ["LFO", "ADSR Envelope", "Vibrato", "Modulation Matrix"],
    },
    {
      id: "mus-sy-05",
      difficulty: "junior",
      tags: ["Unison & Detune", "Sawtooth Wave"],
      question: {
        fa: "چطور یک موج دندانه‌اره‌ای تک و باریک را در ۵ ثانیه تبدیل به صدای عظیم و پهنِ «سوپرسال (Supersaw)» کنیم؟",
        en: "How do you transform a single thin sawtooth wave into a massive wide Supersaw in five seconds?",
      },
      quickAnswer: {
        fa: "تعداد صداهای Unison را روی ۵ تا ۷ بگذارید، Detune را ملایم (۱۰ تا ۲۵٪) بالا ببرید تا اختلاف کوک ریز و زنده ایجاد شود و Stereo Spread را باز کنید—فوراً یک دیوار صوتی پهن و درخشان می‌گیرید.",
        en: "Set Unison voices to 5 or 7, dial in 10–25% Detune for lush pitch beating, and widen Stereo Spread—instantly creating a huge stadium chord or lead sound.",
      },
      steps: [
        {
          title: { fa: "مرکز را با یک صدای تکی تثبیت کن", en: "Use odd voice counts (5 or 7)" },
          detail: {
            fa: "انتخاب عدد فرد (۵ یا ۷ صدا) یک اسیلاتور کاملاً کوک را در مرکز نگه می‌دارد تا نت اصلی در کورس گم نشود.",
            en: "Odd unison counts keep one perfectly in-tune anchor voice dead center while pairs spread outward.",
          },
        },
      ],
      vocab: ["Unison & Detune", "Sawtooth Wave", "Stereo Width", "Oscillator"],
    },
    {
      id: "mus-sy-06",
      difficulty: "mid",
      tags: ["Subtractive Synthesis", "Sine Wave"],
      question: {
        fa: "چرا در بیس‌های مدرن (EDM/پاپ/هیپ‌هاپ) معمولاً ساب‌بیس (زیر ۱۰۰ هرتز) را از لایهٔ بالایی بیس جدا می‌کنند؟",
        en: "Why do pro producers separate the Sub-Bass (<100 Hz) from the distorted mid-bass layer?",
      },
      quickAnswer: {
        fa: "اگر روی یک بیس واحد یونیسون استریو، کورس و دیستورشن سنگین بگذارید، فرکانس‌های زیر ۱۰۰ هرتز دچار نوسان فاز و بی‌ثباتی می‌شوند. با جدا کردن یک موج سینوسیِ خالص و ۱۰۰٪ مونو برای زیر ۱۰۰ هرتز و دادن استریو و سچوریشن فقط به لایهٔ بالای ۱۰۰ هرتز، هم قدرت کلاب دارید و هم وضوح موبایل.",
        en: "Stereo unison and heavy distortion destabilize low-end phase. Splitting into a pure mono sine sub (<100 Hz) plus a high-passed, saturated mid-bass layer gives you seismic club power and crisp phone translation simultaneously.",
      },
      steps: [
        {
          title: { fa: "جلوگیری از برخورد دو لایه با های‌پس", en: "High-pass the top bass around 100 Hz" },
          detail: {
            fa: "زیر ۱۰۰ هرتز لایهٔ بالایی را با فیلتر بالاگذر ببُر تا فقط یک منبع تمیز و هم‌فاز در ساب وجود داشته باشد.",
            en: "High-pass the upper character layer cleanly around 100 Hz so only the mono sine owns the sub.",
          },
        },
      ],
      visual: "eq-frequency-spectrum",
      vocab: ["Sine Wave", "High-Pass Filter", "Mono Compatibility", "Saturation"],
    },
    {
      id: "mus-sy-07",
      difficulty: "mid",
      tags: ["FM Synthesis", "Overtone"],
      question: {
        fa: "سنتز FM دقیقاً چطور کار می‌کند و چرا نسبت فرکانسی (Ratio) میان دو اسیلاتور این‌قدر تعیین‌کننده است؟",
        en: "How does FM Synthesis work, and why does the frequency Ratio between Carrier and Modulator matter so much?",
      },
      quickAnswer: {
        fa: "در FM، اسیلاتور Modulator با سرعت صوتی، فرکانس اسیلاتور Carrier را تکان می‌دهد. نسبت‌های عدد صحیح ساده (۱:۱، ۲:۱، ۳:۱) هارمونیک‌های خوش‌کوک و موسیقایی (پیانوی الکتریک، بیس، ارگ) می‌سازند، در حالی که نسبت‌های غیرصحیح (مثل ۱.۴۱:۱) طیف غیرهارمونیکِ زنگوله، سنج و صداهای فلزی تولید می‌کنند.",
        en: "A Modulator vibrates a Carrier’s pitch at audio rates: simple integer ratios (1:1, 2:1) generate musical electric pianos and punchy basses, while non-integer ratios (1.41:1) generate metallic bells and chimes.",
      },
      steps: [
        {
          title: { fa: "کنترل رنگ با انولوپ روی مقدار مدولاسیون", en: "Shape brightness with an envelope on Mod amount" },
          detail: {
            fa: "در FM به‌جای فیلتر، خود «میزان اثر Modulator» با انولوپ ADSR تعیین می‌کند صدای زنگ در لحظهٔ ضربه درخشان باشد و بعد به سینوسی گرم آرام شود.",
            en: "Applying a fast ADSR decay to the modulator level creates a bright metallic attack that settles into a warm core.",
          },
        },
      ],
      visual: "harmonic-overtones-timbre",
      vocab: ["FM Synthesis", "Oscillator", "Overtone", "ADSR Envelope"],
    },
    {
      id: "mus-sy-08",
      difficulty: "mid",
      tags: ["Wavetable Synthesis", "Modulation Matrix"],
      question: {
        fa: "مزیت اصلی «سنتز جدول موج (Wavetable)» مثل Serum و Vital نسبت به سینت‌های آنالوگ کلاسیک چیست؟",
        en: "What can Wavetable Synthesis (Serum, Vital) do that classic analog subtractive synths cannot?",
      },
      quickAnswer: {
        fa: "به‌جای محدود شدن به ۴ شکل موج ثابت، یک Wavetable تا ۲۵۶ شکل موج پیچیده (از صدای ویولن و واکال تا فرم‌های فلزی) را پشت هم ذخیره می‌کند و می‌توانید با LFO یا انولوپ به‌نرمی میان آن‌ها حرکت (Morph) کنید—مثل تغییر زندهٔ طنین یک ساز در طول نت.",
        en: "Instead of four static shapes, a wavetable stores hundreds of complex waveforms you can morph smoothly across mid-note using LFOs and envelopes—giving sounds living vocal, glassy, or aggressive motion.",
      },
      steps: [
        {
          title: { fa: "ساخت جدول موج از صدای خودت", en: "Drop any short sample into a wavetable" },
          detail: {
            fa: "کافی است یک ثانیه از صدای تار یا آواز خودت را داخل Vital بکشی تا تبدیل به اسیلاتور قابل نواختن شود.",
            en: "Drag a one-second vocal or acoustic clip straight into Vital to turn it into a playable morphing oscillator.",
          },
        },
      ],
      vocab: ["Wavetable Synthesis", "Modulation Matrix", "LFO", "Timbre"],
    },
    {
      id: "mus-sy-09",
      difficulty: "mid",
      tags: ["Modulation Matrix", "Velocity"],
      question: {
        fa: "چطور یک پریست سینتی‌سایزرِ خشک و دیجیتال را در ۳۰ ثانیه «گرم، زنده و شبیه ساز واقعی» کنیم؟",
        en: "How can you make a sterile digital synth preset feel alive, warm, and expressive in 30 seconds?",
      },
      quickAnswer: {
        fa: "از ماتریس مدولاسیون سه اتصال ظریف بزنید: ۱) Velocity به Cutoff فیلتر (+۱۵٪) تا ضربه‌های محکم‌تر روشن‌تر شوند؛ ۲) یک LFO خیلی کند و تصادفی به Pitch (فقط ۳ تا ۶ سنت) برای گرمای آنالوگ؛ ۳) Keytracking به فیلتر تا نت‌های زیر بازتر از نت‌های بم شنیده شوند.",
        en: "Wire three subtle links in the Modulation Matrix: Velocity → Filter Cutoff (harder notes shine brighter), a slow random LFO → Pitch (just 3–6 cents of analog drift), and Keytracking → Filter Cutoff.",
      },
      steps: [
        {
          title: { fa: "کمی نویز بسیار آرام برای بافت هوا", en: "Blend whisper-quiet analog noise" },
          detail: {
            fa: "افزودن ۵٪ نویز سفید یا وینیل در اسیلاتور نویز (قبل از فیلتر) حس لمس و نفسِ ساز واقعی می‌دهد.",
            en: "Mixing a tiny touch of filtered noise before the amp adds organic breath and tactile sparkle.",
          },
        },
      ],
      vocab: ["Modulation Matrix", "Velocity", "LFO", "Cutoff Frequency"],
    },
    {
      id: "mus-sy-10",
      difficulty: "mid",
      tags: ["Arpeggiator", "Ostinato"],
      question: {
        fa: "چگونه از «آرپژیاتور (Arpeggiator)» خلاقانه استفاده کنیم تا تکراری و کلیشه‌ای نشود؟",
        en: "How can you use an Arpeggiator creatively without sounding predictable or cliché?",
      },
      quickAnswer: {
        fa: "طول نت (Gate) را با اتومیشن بین کوتاهِ استاکاتو و کشیدهٔ لگاتو تغییر دهید، روی آکوردهای ۴ یا ۵نتی با تعداد گام نامتقارن (پلی‌متر) اجرا کنید، یا خروجی میدی آرپژیاتور را ضبط کرده و چند نتش را دستی حذف و سکوت‌گذاری کنید.",
        en: "Automate Gate length from tight staccato into lush overlaps, feed 3- or 5-note chords into 16th grids for shifting polymetric accents, or print the MIDI output and delete selective notes for breathable syncopation.",
      },
      steps: [
        {
          title: { fa: "ترکیب آرپژ با دیلی نقطه‌دار", en: "Pair crisp arps with dotted-eighth delay" },
          detail: {
            fa: "ارسال یک آرپژ خلوت به دیلی چنگ نقطه‌دار (Dotted 1/8) بافت ریتمیکِ پیچیده و درخشانی می‌سازد.",
            en: "Running a sparse staccato arp into a dotted-eighth stereo delay creates instant shimmering intricacy.",
          },
        },
      ],
      vocab: ["Arpeggiator", "Arpeggio", "Polymeter", "Delay"],
    },
    {
      id: "mus-sy-11",
      difficulty: "senior",
      tags: ["Granular Synthesis", "Foley"],
      question: {
        fa: "در «سنتز گرنولار (Granular Synthesis)» تغییر اندازهٔ دانه (Grain Size) و تراکم (Density) چه اثری روی بافت صدا دارد؟",
        en: "In Granular Synthesis, how do Grain Size and Density transform an ordinary sample into an ambient texture?",
      },
      quickAnswer: {
        fa: "دانه‌های بسیار ریز (۵ تا ۲۰ ms) با تکرار بالا صدایی وزوزمانند و سینتی/پیتچ‌دار می‌سازند؛ دانه‌های میانی و بلندتر (۵۰ تا ۲۰۰ ms) با همپوشانی و تراکم بالا، ابرهای ابریشمی، روان و بدون لبهٔ تیز (مناسب موسیقی فیلم و امبینت) خلق می‌کنند.",
        en: "Tiny grains (5–20 ms) create buzzy, pitched synth timbres; larger overlapping grains (60–200 ms) at high density with smooth windowing dissolve any vocal or guitar sample into a seamless cinematic cloud.",
      },
      steps: [
        {
          title: { fa: "پخش تصادفی موقعیت (Spray/Jitter) و اکتاو بالا", en: "Add position spray and +12 semitone shimmer" },
          detail: {
            fa: "پراکنده کردن موقعیت دانه‌ها همراه با بالا بردن تصادفیِ ۲۰٪ دانه‌ها به یک اکتاو بالاتر، همان بافت درخشان Shimmer سینمایی را می‌سازد.",
            en: "Randomizing grain playback position plus pitching 20% of grains up an octave produces instant ethereal shimmer.",
          },
        },
      ],
      vocab: ["Granular Synthesis", "Sampler", "Foley", "Reverb"],
    },
    {
      id: "mus-sy-12",
      difficulty: "senior",
      tags: ["ADSR Envelope", "Oscillator"],
      question: {
        fa: "چطور یک کیک درامِ الکترونیکِ پرقدرت (سبک ۸۰۸ یا ۹۰۹) را کاملاً از صفر داخل یک سینتی‌سایزر بسازیم؟",
        en: "How do you synthesize a punchy electronic kick drum (808/909 style) completely from scratch?",
      },
      quickAnswer: {
        fa: "راز کیک، «سقوط فوق‌سریع پیتچ (Pitch Envelope)» روی یک موج سینوسی خالص است! یک انولوپ با Attack صفر و Decay بسیار سریع (۲۰ تا ۶۰ ms) به Pitch وصل کنید تا فرکانس در کسری از ثانیه از ~۴۰۰ هرتز به ۵۰ هرتز (بدنهٔ ساب) سقوط کند—همین سقوطِ سریع آن ضربهٔ محکم سینه (Punch) را می‌سازد.",
        en: "Start with a pure sine wave and wire an ultra-fast Pitch Envelope (0 ms attack, 25–60 ms decay) sweeping downward from ~400 Hz to a 50 Hz fundamental—that rapid pitch drop creates the unmistakable chest-thumping knock.",
      },
      steps: [
        {
          title: { fa: "قفل کردن فاز شروع موج (Phase Retrigger)", en: "Lock oscillator Phase Reset on every hit" },
          detail: {
            fa: "اگر فاز اسیلاتور آزاد بچرخد، هر ضربهٔ کیک پانچ متفاوتی دارد؛ حتماً Phase Retrigger را روشن کن و کمی سچوریشن نرم اضافه کن.",
            en: "Disable random phase so every kick starts cleanly at zero-crossing with identical punch, then add light tape saturation.",
          },
        },
      ],
      visual: "adsr-envelope-synthesis",
      vocab: ["Sine Wave", "ADSR Envelope", "Phase", "Saturation"],
    },
    {
      id: "mus-sy-13",
      difficulty: "senior",
      tags: ["Modular Synth", "Modulation Matrix"],
      question: {
        fa: "تفاوت فلسفی «سینتی‌سایزر ماژولار (Eurorack / VCV Rack)» با سینت‌های معمول چیست و چرا «ولتاژ کنترلی (CV)» مرز بین صدا و کنترل را محو می‌کند؟",
        en: "How does Control Voltage (CV) in Modular Synths break down the boundary between audio signals and modulation?",
      },
      quickAnswer: {
        fa: "در دنیای ماژولار همه چیز فقط ولتاژ الکتریکی است! بنابراین می‌توانید خروجی یک اسیلاتور صوتی را مستقیم به کات‌آف فیلتر وصل کنید (Audio-Rate Modulation)، یا از ضربهٔ درام برای تکان دادن پیتچ استفاده کنید و سیستم‌های زاینده (Generative) بسازید که خودشان موسیقی زنده می‌آفرینند.",
        en: "In modular synthesis, audio and modulation are both just voltage—so you can patch an audio-rate oscillator straight into filter cutoff, trigger random sample-and-hold melodies, or build self-evolving generative patches.",
      },
      steps: [
        {
          title: { fa: "فهم سه پایهٔ ماژولار: VCO, VCF, VCA", en: "Master the classic VCO → VCF → VCA backbone" },
          detail: {
            fa: "تقریباً هر پچ ماژولار از VCO (نوسان‌ساز)، VCF (فیلتر) و VCA (ولوم کنترل‌شده با انولوپ) شکل می‌گیرد و سپس با کابل‌های مدولاسیون خلاقانه شکوفا می‌شود.",
            en: "Nearly every modular voice starts with VCO → VCF → VCA before creative CV feedback turns it into something impossible on fixed synths.",
          },
        },
      ],
      vocab: ["Modular Synth", "Modulation Matrix", "Oscillator", "LFO"],
    },
    {
      id: "mus-sy-14",
      difficulty: "senior",
      tags: ["Foley", "Timbre"],
      question: {
        fa: "چطور طراحان صدای مدرن از «فولی (Foley)» روزمره برای ساختن پرکاشن و بافت‌های منحصربه‌فرد در موسیقی الکترونیک و پاپ استفاده می‌کنند؟",
        en: "How do modern producers turn everyday Foley recordings into signature percussion and organic ear candy?",
      },
      quickAnswer: {
        fa: "ضبط‌های کوتاه و تیز (شکستن چوب خشک، قفل در، فندک، تکان دادن کلید) را با High-Pass Filter تمیز می‌کنند، با Transient Shaper تیز می‌کنند و بسیار آرام زیر اسنیر یا های‌هت‌های دیجیتال لایه می‌کنند تا بیت الکترونیک حس ملموس، واقعی و غیرقابل‌تقلید بگیرد.",
        en: "Record crisp everyday impacts (snapping twigs, keys, lighters, paper rustle), clean lows with a high-pass filter, tighten tails with a transient shaper, and layer them quietly beside digital snares and hats for unmistakable tactile depth.",
      },
      steps: [
        {
          title: { fa: "هم‌ترازی دقیق میکروتایمینگِ لایهٔ فولی", en: "Micro-shift foley 5–10 ms ahead of the snare" },
          detail: {
            fa: "قرار دادن صدای خش‌خش یا کلیک فولی فقط ۵ تا ۱۰ میلی‌ثانیه پیش از ضربهٔ اسنیر (Pre-Shift) حس پهن، زنده و فوق‌العاده حرفه‌ای (فلام) می‌سازد.",
            en: "Nudging a crispy foley layer 6–10 ms ahead of the snare hit adds an organic 'flam' snap that makes drums leap out.",
          },
        },
      ],
      vocab: ["Foley", "Transient Shaper", "High-Pass Filter", "Timbre"],
    },
    {
      id: "mus-sy-15",
      difficulty: "senior",
      tags: ["Harmonic Series", "Timbre"],
      question: {
        fa: "چرا صدای «اُبوا» و «فلوت» حتی وقتی یک نت واحد (مثلاً لا ۴۴۰ هرتز) را با یک ولوم یکسان می‌نوازند، کاملاً از هم قابل تشخیص‌اند؟",
        en: "Why do an oboe and a flute playing the exact same pitch at the exact same volume sound instantly distinct?",
      },
      quickAnswer: {
        fa: "به دلیل دو امضای فیزیکیِ «طنین (Timbre)»: ۱) الگوی دامنهٔ هارمونیک‌ها و «فورمانت‌ها» (فلوت بیشتر انرژی را روی پایه و هارمونیک دوم متمرکز دارد، اما قمیش دوتایی ابوا هارمونیک‌های بالاییِ پرقدرتی می‌سازد)؛ ۲) ترنزینتِ ۱۰۰ میلی‌ثانیهٔ آغاز نت (نفس فلوت در برابر لرزش تند قمیش).",
        en: "Two physical fingerprints define Timbre: harmonic overtone balance plus fixed acoustic formants (flutes lean heavily on the fundamental; double-reed oboes roar with upper overtones), and the crucial first 50–100 ms attack transient.",
      },
      steps: [
        {
          title: { fa: "آزمایش حذف ۵۰ میلی‌ثانیهٔ اول صدا", en: "The attack-transient perception experiment" },
          detail: {
            fa: "در روان‌پژوهی صدا، اگر ۵۰ میلی‌ثانیهٔ اولِ نتِ پیانو و ویولن را ببُری، حتی نوازندگان حرفه‌ای گاهی در تشخیص ساز اشتباه می‌کنند!",
            en: "Psychoacoustic tests show that slicing off the first 50 ms of a note makes even trained musicians struggle to identify the instrument.",
          },
        },
      ],
      visual: "harmonic-overtones-timbre",
      vocab: ["Timbre", "Harmonic Series", "Overtone", "Woodwinds"],
    },
  ],
};
