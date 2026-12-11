import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Music Glossary Part 5/6: Synthesis & Sound Design (18) + Mixing, EQ & Dynamics (18) = 36 terms.
 * Consumed by: src/data/music/glossary/index.ts
 */
export const musicTermsSynthesisMixing: GlossaryTerm[] = [
  {
    term: "Oscillator",
    fa: "اُسیلاتور (نوسان‌ساز موج)",
    category: "synthesis-sound-design",
    definition: {
      fa: "قلب تولید صدا در هر سینتی‌سایزر که موج‌های پایه (سینوسی، دندانه‌اره‌ای، مربعی یا مثلثی) را در فرکانس نتِ فشرده‌شده می‌سازد تا بعداً با فیلتر و انولوپ شکل داده شود.",
      en: "The sound-generating core of a synthesizer producing raw repeating waveforms (sine, saw, square, triangle) at the pitch you play.",
    },
    analogy: {
      fa: "مثل تارهای صوتی خواننده یا سیمِ لرزان ویولن: مادهٔ خام صدا اینجا تولید می‌شود.",
      en: "Like a sculptor’s raw block of marble before filters and envelopes carve its final shape.",
    },
    inConversation: {
      fa: "«دو اسیلاتور دندانه‌اره‌ای را کمی نسبت به هم دیتیون کن تا صدای لید پهن و آنالوگ شود.»",
      en: "“Detune two sawtooth oscillators slightly against each other for instant analog width.”",
    },
    related: ["Sine Wave", "Sawtooth Wave", "Square Wave", "Subtractive Synthesis"],
  },
  {
    term: "Sine Wave",
    fa: "موج سینوسی (خالص‌ترین موج)",
    category: "synthesis-sound-design",
    definition: {
      fa: "ساده‌ترین و خالص‌ترین شکل موج صوتی که فقط شامل بسامد پایه است و هیچ هارمونیک اضافه‌ای ندارد؛ ایده‌آل برای ساب‌بیس عمیق، صدای فلوت‌مانند و تست آکوستیک.",
      en: "The purest acoustic waveform containing only the fundamental frequency and zero overtones—ideal for clean sub-bass and test tones.",
    },
    analogy: {
      fa: "مثل آب مقطرِ بی‌رنگ: کاملاً صاف، گرد و بدون هیچ لبهٔ تیز.",
      en: "Like pure crystal-clear water—smooth, round, and completely free of harmonic grit.",
    },
    inConversation: {
      fa: "«یک موج سینوسی خالص زیر کیک و بیس لایه کن تا ساب‌بیس کلاب را بلرزاند.»",
      en: "“Layer a pure sine wave underneath your synth bass for rock-solid sub weight.”",
    },
    related: ["Oscillator", "Fundamental Frequency", "Sound Wave", "Subwoofer"],
  },
  {
    term: "Sawtooth Wave",
    fa: "موج دندانه‌اره‌ای (ساوتوث)",
    category: "synthesis-sound-design",
    definition: {
      fa: "موجی تند و پرانرژی که تمام هارمونیک‌های زوج و فرد را در خود دارد؛ مادهٔ اولیهٔ طلایی برای ساختن صدای زهی‌های سینتی، بادی برنجی، پدهای گرم و لیدهای الکترونیک.",
      en: "A bright, harmonically rich waveform containing both even and odd harmonics—the go-to raw material for synth brass, strings, and supersaw leads.",
    },
    analogy: {
      fa: "مثل بلوکِ پُر از تمام رنگ‌های طیف که وقتی با فیلتر بتراشی‌اش، گرم‌ترین صداها از دلش بیرون می‌آید.",
      en: "Like rich clay packed with every harmonic—sculpt it down with a low-pass filter for warm pads.",
    },
    inConversation: {
      fa: "«سوپرسال (Supersaw) در موسیقی الکترونیک از هفت موج دندانه‌اره‌ایِ کمی دیتیون‌شده ساخته می‌شود.»",
      en: "“Stack detuned sawtooth waves through a gentle low-pass filter for classic analog pads.”",
    },
    related: ["Oscillator", "Subtractive Synthesis", "Low-Pass Filter", "Unison & Detune"],
  },
  {
    term: "Square Wave",
    fa: "موج مربعی (اسکوئر)",
    category: "synthesis-sound-design",
    definition: {
      fa: "موجی توخالی، چوبی و رترو که فقط شامل هارمونیک‌های فرد است (شبیه کلارینت و بازی‌های ۸بیتی)؛ با تغییر عرض پالس (PWM) رنگ‌های پویا و زنده می‌سازد.",
      en: "A hollow, woody, retro waveform containing only odd harmonics (like a clarinet or 8-bit chiptune); modulating pulse width creates lush motion.",
    },
    analogy: {
      fa: "مثل صدای کلارینت یا کنسول بازی کلاسیک—شخصیتی تیز، توخالی و کاملاً قابل تشخیص.",
      en: "Like a vintage arcade lead or woody clarinet—hollow, punchy, and unmistakable.",
    },
    inConversation: {
      fa: "«یک موج مربعی با یک اکتاو پایین‌تر (Sub Osc) به بیس حجمی چوبی و قوی می‌دهد.»",
      en: "“Drop a square sub-oscillator one octave below for thick, hollow synth bass.”",
    },
    related: ["Oscillator", "Harmonic Series", "Sawtooth Wave", "LFO"],
  },
  {
    term: "Subtractive Synthesis",
    fa: "سنتز کاهشی (ساخت صدا با فیلتر)",
    category: "synthesis-sound-design",
    definition: {
      fa: "کلاسیک‌ترین روش طراحی صدا در سینتی‌سایزرهای آنالوگ (مثل Moog و Prophet): شروع با موجی غنی از هارمونیک (دندانه‌اره‌ای/مربعی) و تراشیدن آن با فیلتر و انولوپ ADSR.",
      en: "The classic analog synthesis architecture (Moog, Prophet): starting with harmonically rich oscillators and sculpting frequencies away with filters and envelopes.",
    },
    analogy: {
      fa: "مثل مجسمه‌سازی از سنگ مرمر: بخش‌های اضافه را با فیلتر می‌تراشی تا فرم نهایی آشکار شود.",
      en: "Like carving a statue from marble—chipping away bright harmonics until only the warm core remains.",
    },
    inConversation: {
      fa: "«اگر سنتز کاهشی (اسیلاتور ← فیلتر ← انولوپ) را بفهمی، ۹۰ درصد سینتی‌سایزرهای دنیا را در پنج دقیقه بلدی.»",
      en: "“Once subtractive synthesis clicks—oscillator to filter to amp—you can program almost any synth.”",
    },
    related: ["Oscillator", "Low-Pass Filter", "ADSR Envelope", "Sawtooth Wave"],
  },
  {
    term: "FM Synthesis",
    fa: "سنتز مدولاسیون فرکانس (FM)",
    category: "synthesis-sound-design",
    definition: {
      fa: "روش طراحی صدایی (مشهور در Yamaha DX7) که در آن یک موج با سرعت صوتی فرکانس موج دیگری را تکان می‌دهد و طیف‌های فلزی، زنگوله‌ای، پیانوی الکتریک و بیس‌های مدرن می‌سازد.",
      en: "Frequency Modulation synthesis (famed by the Yamaha DX7) where one audio-rate oscillator modulates another’s pitch, producing glassy bells, electric pianos, and gnarly modern bass.",
    },
    analogy: {
      fa: "مثل تکان دادنِ فوق‌سریع ویبراتو تا جایی که خود لرزش به یک طنین فلزی و بلورین تازه تبدیل شود.",
      en: "Like speeding up vibrato into audio rates until the wobble fuses into metallic, glassy overtones.",
    },
    inConversation: {
      fa: "«صدای زنگ‌های بلورین دههٔ ۸۰ و بیس‌های پرخاشگر داب‌استپ هر دو محصول FM Synthesis هستند.»",
      en: "“Use subtle FM synthesis to give plucked keys that iconic 80s crystalline bell attack.”",
    },
    spotlight: "niche",
    related: ["Oscillator", "Subtractive Synthesis", "Wavetable Synthesis", "Overtone"],
  },
  {
    term: "Wavetable Synthesis",
    fa: "سنتز جدول موج (ویوتیبل)",
    category: "synthesis-sound-design",
    definition: {
      fa: "سنتز دیجیتال مدرنی (مانند Serum و Vital) که مجموعه‌ای از صدها شکل موج مختلف را پشت هم می‌چیند و با جابه‌جا کردن موقعیت جدول (Position)، صدا در طول زمان تغییر شکل و حرکت می‌یابد.",
      en: "Modern synthesis (Serum, Vital) scanning smoothly through an ordered bank of single-cycle waveforms so timbre morphs dynamically over time.",
    },
    analogy: {
      fa: "مثل ورق زدنِ سریع دفترچهٔ انیمیشن (Flipbook) که یک تصویر نرم‌نرم به تصویر بعدی تبدیل می‌شود.",
      en: "Like flipping through an animation flipbook where one waveform seamlessly morphs into another.",
    },
    inConversation: {
      fa: "«یک LFO آرام به Wavetable Position وصل کن تا پد سینت در طول ۸ میزان مدام رنگ عوض کند.»",
      en: "“Assign a slow LFO to wavetable position so your sustained pad evolves organically.”",
    },
    spotlight: "niche",
    related: ["Oscillator", "LFO", "Modulation Matrix", "FM Synthesis"],
  },
  {
    term: "Granular Synthesis",
    fa: "سنتز دانه‌ای (گرنولار)",
    category: "synthesis-sound-design",
    definition: {
      fa: "خرد کردن یک فایل صوتی به هزاران ذرهٔ بسیار ریز (Grains، ۱ تا ۱۰۰ میلی‌ثانیه) و پخش دوباره، روی‌هم‌چینی یا فریز کردن آن‌ها برای خلق بافت‌های ابری، سینمایی و فرازمینی.",
      en: "Slicing any audio sample into tiny microscopic grains (1–100 ms) and scattering, layering, or freezing them into lush clouds and cinematic textures.",
    },
    analogy: {
      fa: "مثل تبدیل کردن یک تکه یخ به ابرِ معلقِ میلیون‌ها دانه برف در هوا.",
      en: "Like turning a single guitar chord into a shimmering snowstorm of suspended micro-particles.",
    },
    inConversation: {
      fa: "«یک جملهٔ آواز ساده را وارد سینت گرنولار کن تا به پدِ محیطیِ فوق‌العاده‌ای تبدیل شود.»",
      en: "“Feed a single vocal breath into a granular synth to spin an ethereal ambient pad.”",
    },
    spotlight: "niche",
    related: ["Sampler", "Time-Stretching", "Foley", "Reverb"],
  },
  {
    term: "ADSR Envelope",
    fa: "انولوپ ADSR (حمله، افت، تداوم، رهاسازی)",
    category: "synthesis-sound-design",
    definition: {
      fa: "چهار مرحلهٔ شکل‌دهی حجم یا فیلتر یک صدا در طول زمان: Attack (سرعت بالا آمدن)، Decay (افت اولیه)، Sustain (سطح ماندگاری هنگام نگه داشتن کلید) و Release (محوشدن پس از رها کردن).",
      en: "The four-stage contour shaping volume or filter movement over a note’s life: Attack, Decay, Sustain level, and Release tail.",
    },
    analogy: {
      fa: "تفاوت صدای پلاک گیتار (Attack فوری، Decay کوتاه) با صدای پدِ ابری (Attack کند، Release طولانی) دقیقاً در همین چهار پیچ است.",
      en: "The exact difference between a snappy drum pluck (fast attack/decay) and a lush swelling string pad (slow attack/release).",
    },
    inConversation: {
      fa: "«اگر می‌خواهی سینت حس پلاک و تیز بدهد، Sustain را صفر و Decay را روی ۲۵۰ میلی‌ثانیه بگذار.»",
      en: "“Drop sustain to zero and set a crisp 200 ms decay on the filter ADSR for a snappy synth pluck.”",
    },
    related: ["Subtractive Synthesis", "Cutoff Frequency", "Timbre", "Sustain Pedal"],
  },
  {
    term: "LFO",
    fa: "نوسان‌ساز بسامد پایین (LFO)",
    category: "synthesis-sound-design",
    definition: {
      fa: "موج نوسانی بسیار کند (زیر ۲۰ هرتز، خودش شنیده نمی‌شود) که مثل یک دستِ خودکار مدام پیچ‌های دیگر سینت (مثل پیتچ برای ویبراتو، ولوم برای ترمولو یا فیلتر برای وابل) را تکان می‌دهد.",
      en: "A Low-Frequency Oscillator running below hearing range (<20 Hz) used as an invisible rhythmic hand to modulate pitch (vibrato), volume (tremolo), or filter cutoff.",
    },
    analogy: {
      fa: "مثل موتور کوچکی که آرام‌آرام یک پیچ صدا را چپ و راست می‌چرخاند تا صدا زنده و مواج شود.",
      en: "Like an invisible metronomic wrist twisting a synth knob back and forth to add motion.",
    },
    inConversation: {
      fa: "«یک LFO سینوسیِ آرام را با مقدار بسیار کم به Pitch وصل کن تا حس نوار آنالوگ قدیمی بگیری.»",
      en: "“Route a subtle slow LFO to oscillator pitch for gentle vintage tape warble.”",
    },
    related: ["Modulation Matrix", "Vibrato", "Cutoff Frequency", "Wavetable Synthesis"],
  },
  {
    term: "Cutoff Frequency",
    fa: "فرکانس قطع فیلتر (کات‌آف)",
    category: "synthesis-sound-design",
    definition: {
      fa: "نقطهٔ مرزی (به هرتز) که فیلتر از آنجا شروع به تضعیف کردن فرکانس‌های بالاتر یا پایین‌تر می‌کند؛ چرخاندن کات‌آف در فیلتر پایین‌گذر، محبوب‌ترین حرکت هیجانی موسیقی الکترونیک است.",
      en: "The threshold frequency (in Hz) where a filter begins attenuating higher or lower audio—sweeping low-pass cutoff is electronic music’s signature build-up move.",
    },
    analogy: {
      fa: "مثل پردهٔ پنجره: با پایین کشیدن کات‌آف، نورِ فرکانس‌های زیر کم و اتاق تاریک و گرم می‌شود.",
      en: "Like opening or closing blinds on a bright window—letting sparkle flood in or warming the room.",
    },
    inConversation: {
      fa: "«در هشت میزانِ پیش از دراپ، فرکانس کات‌آف سینت را با اتومیشن از ۴۰۰ هرتز تا ۱۲ کیلوهرتز باز کن.»",
      en: "“Automate the filter cutoff opening gradually across the eight-bar pre-drop build.”",
    },
    related: ["Low-Pass Filter", "Filter Resonance", "Automation", "ADSR Envelope"],
  },
  {
    term: "Filter Resonance",
    fa: "رزونانس فیلتر (تأکید لبهٔ قطع)",
    category: "synthesis-sound-design",
    definition: {
      fa: "تقویت باریک و پرانرژیِ فرکانس‌ها دقیقاً روی نقطهٔ کات‌آف فیلتر که به حرکت فیلتر صدایی تیز، اسیدی (مثل TB-303) یا در مقادیر بالا سوتِ سینوسی خودنوسان می‌دهد.",
      en: "A narrow peak boost right at a filter’s cutoff frequency, giving sweeps iconic squelchy acid character (TB-303) or self-oscillating sine tones.",
    },
    analogy: {
      fa: "مثل روشن کردن یک نورافکن دقیقاً روی لبهٔ سایه—هر جا کات‌آف می‌رود یک درخشش تیز دنبالش کشیده می‌شود.",
      en: "Like highlighting the exact edge of a curtain so you hear it glide dramatically across the spectrum.",
    },
    inConversation: {
      fa: "«رزونانس فیلتر را روی ۴۰ درصد ببر و کات‌آف را با دست بچرخان تا صدای کلاسیک اسید هاوس بشنوی.»",
      en: "“Push filter resonance up while sweeping cutoff to get that classic squelchy analog bite.”",
    },
    related: ["Cutoff Frequency", "Low-Pass Filter", "Resonance", "Q Factor"],
  },
  {
    term: "Low-Pass Filter",
    fa: "فیلتر پایین‌گذر (LPF)",
    category: "synthesis-sound-design",
    definition: {
      fa: "فیلتری که به فرکانس‌های بم (پایین‌تر از کات‌آف) اجازهٔ عبور می‌دهد و فرکانس‌های زیرِ بالاتر را ملایم یا تند حذف می‌کند؛ ابزار اصلی گرم کردن سینت و ساخت حس «پشت دیوار».",
      en: "A filter allowing frequencies below the cutoff point to pass while attenuating treble above—used to warm bright synths or create muffled underwater effects.",
    },
    analogy: {
      fa: "مثل ایستادن بیرون درِ بستهٔ یک کلاب: فقط ضرب بم بیس رد می‌شود و تیزی سنج‌ها پشت در می‌ماند.",
      en: "Like listening to music from outside a closed club door—only warm low frequencies pass through.",
    },
    inConversation: {
      fa: "«روی پد پس‌زمینه یک فیلتر پایین‌گذر در ۶ کیلوهرتز بگذار تا فضای بالای طیف برای وکال خالی بماند.»",
      en: "“Roll a gentle low-pass filter on the background pad at 6 kHz to leave top-end air for the vocals.”",
    },
    related: ["Cutoff Frequency", "High-Pass Filter", "Subtractive Synthesis", "Filter Resonance"],
  },
  {
    term: "Modulation Matrix",
    fa: "ماتریس مدولاسیون",
    category: "synthesis-sound-design",
    definition: {
      fa: "تابلوی مسیریابی داخلی سینتی‌سایزر که اجازه می‌دهد هر «منبع» (LFO، انولوپ، ولاسیتی، مدویل) را با درصد دلخواه به هر «مقصد» (فیلتر، پن، پیتچ، جدول موج) متصل کنید.",
      en: "A synth’s internal patchbay routing any control source (LFO, envelope, velocity, mod wheel) to any destination (cutoff, pan, pitch, wavetable).",
    },
    analogy: {
      fa: "مثل تابلوی تلفن‌خانهٔ قدیمی که با سیم‌های مختلف هر فرمان را به هر بخشی از سینت وصل می‌کند.",
      en: "Like a studio switchboard wiring expressive performance gestures directly into sound movement.",
    },
    inConversation: {
      fa: "«در ماتریس مدولاسیون، Velocity را به فیلتر وصل کن تا هرچه محکم‌تر کلاویه بزنی صدا روشن‌تر شود.»",
      en: "“Map key velocity to filter cutoff in the modulation matrix so soft notes stay warm and hard hits sparkle.”",
    },
    spotlight: "niche",
    related: ["LFO", "ADSR Envelope", "Velocity", "Modular Synth"],
  },
  {
    term: "Unison & Detune",
    fa: "یونیسون و دیتیون (هم‌نوازی با کوکِ جزئی متفاوت)",
    category: "synthesis-sound-design",
    definition: {
      fa: "تکثیر هم‌زمان یک اسیلاتور به چند صدا (مثلاً ۵ تا ۷ صدا) و ایجاد اختلاف کوک بسیار جزئی (چند سنت) همراه با پخش در چپ و راست استریو برای ساخت صدای عظیم و پهن.",
      en: "Stacking multiple copies of an oscillator slightly detuned by a few cents and panned across the stereo field to turn a thin voice into a lush wall of sound.",
    },
    analogy: {
      fa: "مثل تفاوت صدای یک ویولنِ تک در برابر ۱۲ ویولن ارکستر که همان نت را با میکروکوک‌های زنده می‌نوازند.",
      en: "Like the lush thickness of twelve violinists playing one note together versus a single soloist.",
    },
    inConversation: {
      fa: "«روی ساب‌بیس هرگز یونیسون استریو نگذار چون باعث حذف فاز در مونو می‌شود؛ یونیسون را برای لید و پد نگه دار.»",
      en: "“Keep sub-bass mono, and save stereo unison detune for lush chords and leads.”",
    },
    related: ["Sawtooth Wave", "Stereo Width", "Mono Compatibility", "Oscillator"],
  },
  {
    term: "Arpeggiator",
    fa: "آرپژیاتور (آرپژساز خودکار)",
    category: "synthesis-sound-design",
    definition: {
      fa: "ابزار میدی در سینت‌ها و DAW که وقتی یک آکورد را یکجا نگه می‌داری، نت‌های آن را به‌صورت خودکار و هماهنگ با تمپو با الگوهای بالا، پایین یا تصادفی پشت هم می‌نوازد.",
      en: "A MIDI engine that automatically breaks any held chord into rhythmic repeating note sequences synced to your song’s tempo.",
    },
    analogy: {
      fa: "مثل دست رباتیکِ دقیق که انگشتان تو را روی نت‌های آکورد با سرعت دولاچنگ جابه‌جا می‌کند.",
      en: "Like a tempo-locked musical kaleidoscope turning a static held chord into sparkling rhythmic motion.",
    },
    inConversation: {
      fa: "«یک آرپژیاتور شانزدهمی روی آکوردهای سینت، موتور حرکت سبک سینث‌ویو و تکنو است.»",
      en: "“Run a 16th-note arpeggiator over simple triads to drive the verse forward instantly.”",
    },
    related: ["Arpeggio", "MIDI", "Ostinato", "Subdivision"],
  },
  {
    term: "Modular Synth",
    fa: "سینتی‌سایزر ماژولار (یورورک)",
    category: "synthesis-sound-design",
    definition: {
      fa: "سینتی‌سایزرِ قطعه‌قطعه (مانند استاندارد Eurorack) که کاربر خودش اسیلاتورها، فیلترها و سکوئنسرها را با کابل‌های فیزیکی (Patch Cables) و ولتاژ کنترلی (CV) به هم وصل می‌کند.",
      en: "A customizable synthesizer built from individual modules (e.g., Eurorack) wired together manually with physical patch cables carrying audio and control voltages (CV).",
    },
    analogy: {
      fa: "مثل ساختن ساز اختصاصی خودت با لگوهای الکترونیکی؛ هیچ دو پچ ماژولاری دقیقاً شبیه هم نیستند.",
      en: "Like building a bespoke electronic instrument out of Lego bricks and glowing patch cables.",
    },
    inConversation: {
      fa: "«کار با VCV Rack رایگان بهترین راه تجربهٔ دنیای سینت ماژولار پیش از خرید سخت‌افزار است.»",
      en: "“Modular synths let you patch an audio wave straight into filter modulation for wild textures.”",
    },
    spotlight: "niche",
    related: ["Modulation Matrix", "Subtractive Synthesis", "Oscillator", "LFO"],
  },
  {
    term: "Foley",
    fa: "فولی (صداسازی طبیعی و فیلمی)",
    category: "synthesis-sound-design",
    definition: {
      fa: "ضبط خلاقانهٔ صداهای روزمره و لمسی (قدم زدن، خش‌خش پارچه، شکستن یخ، ضربه روی چوب) هم‌زمان با تصویر در سینما یا لایه‌گذاری آن در موسیقی برای ساخت بافت ارگانیک.",
      en: "Recording everyday physical sounds (footsteps, cloth rustle, keys, twigs) synced to film picture—or layered into beats for organic texture.",
    },
    analogy: {
      fa: "مثل اضافه کردن صدای چق‌چق فنجان و باران واقعی زیر یک بیت لوفای تا فضا قابل لمس شود.",
      en: "Like sprinkling tactile real-world textures onto a digital beat so listeners can practically touch it.",
    },
    inConversation: {
      fa: "«به‌جای های‌هت تکراری، یک صدای فولی از تکان دادن کلید یا برگ خشک روی ضرب سوم بگذار.»",
      en: "“Layer subtle foley percussion over your snare to give an electronic beat organic life.”",
    },
    related: ["Granular Synthesis", "Sampler", "Condenser Microphone", "Timbre"],
  },
  {
    term: "EQ (Equalization)",
    fa: "اکولایزر (تنظیم طیف فرکانس)",
    category: "mixing-eq-dynamics",
    definition: {
      fa: "ابزار کم یا زیاد کردن بلندی بازه‌های مختلف فرکانس (از ساب ۲۰ هرتز تا هوای ۲۰ کیلوهرتز) برای رفع گِل‌آلودی، زدودن تیزی و باز کردن جای شفاف برای هر ساز در میکس.",
      en: "Shaping the volume balance across the frequency spectrum (20 Hz–20 kHz) to remove muddiness, tame harshness, and carve room for every instrument.",
    },
    analogy: {
      fa: "مثل چیدن صندلی‌های سالن سینما طوری که قدبلندها جلوی دید بقیه را نگیرند.",
      en: "Like carving separate lanes on a highway so bass, guitars, and vocals stop colliding.",
    },
    inConversation: {
      fa: "«قانون طلایی میکس: اول با اکولایزرِ کاهشی فرکانس‌های مزاحم را کم کن، بعد اگر لازم بود تقویت کن.»",
      en: "“Cut muddy frequencies with EQ first before boosting highs—clarity appears immediately.”",
    },
    related: ["Parametric EQ", "High-Pass Filter", "Frequency Masking", "Q Factor"],
  },
  {
    term: "High-Pass Filter",
    fa: "فیلتر بالاگذر (HPF / لوکات)",
    category: "mixing-eq-dynamics",
    definition: {
      fa: "فیلتری که فرکانس‌های زیرِ بالاتر از نقطهٔ قطع را عبور می‌دهد و غرش‌های بمِ غیرضروری (مثل لرزش پایهٔ میکروفون، باد کولر یا بم اضافی گیتار زیر ۸۰ هرتز) را پاک می‌کند.",
      en: "A filter allowing frequencies above the cutoff to pass while removing unneeded sub-bass rumble (mic thumps, AC hum) below ~80–120 Hz.",
    },
    analogy: {
      fa: "مثل جارو کردن گردوغبار زیر فرش در محدودهٔ بم تا جا برای کیک و بیس کاملاً تمیز بماند.",
      en: "Like sweeping hidden low-end clutter off the floor so the kick drum and bass shine cleanly.",
    },
    inConversation: {
      fa: "«یک های‌پس فیلتر روی ۸۵ هرتز روی آواز و گیتار ریتم، نصفِ گنگیِ میکس را در پنج ثانیه حل می‌کند.»",
      en: "“A gentle high-pass filter around 85 Hz on vocals clears rumble without thinning the voice.”",
    },
    related: ["EQ (Equalization)", "Low-Pass Filter", "Proximity Effect", "Fundamental Frequency"],
  },
  {
    term: "Parametric EQ",
    fa: "اکولایزر پارامتریک",
    category: "mixing-eq-dynamics",
    definition: {
      fa: "دقیق‌ترین نوع اکولایزر در استودیو که برای هر باند سه کنترل کامل می‌دهد: انتخاب دقیق فرکانس (Hz)، مقدار افزایش/کاهش (Gain) و پهنای باند (Q Factor).",
      en: "The precision studio EQ offering independent control of Frequency (Hz), Gain (±dB), and Bandwidth (Q) on every single band.",
    },
    analogy: {
      fa: "مثل تیغ جراحی دقیق در برابر اکولایزر گرافیکی که فقط چند پیچ ثابت دارد.",
      en: "Like a surgical scalpel for sound—letting you target one exact resonant whistle or gently lift silky air.",
    },
    inConversation: {
      fa: "«برای پیدا کردن فرکانس تودماغیِ اتاق، با اکولایزر پارامتریک یک قلهٔ باریک بالا ببر و آرام بگردان، بعد کمش کن.»",
      en: "“Use a parametric EQ with a tight bell to surgically tame that ringing snare overtone.”",
    },
    related: ["EQ (Equalization)", "Q Factor", "Linear-Phase EQ", "Resonance"],
  },
  {
    term: "Q Factor",
    fa: "ضریب Q (پهنای باند اکولایزر)",
    category: "mixing-eq-dynamics",
    definition: {
      fa: "پارامتری در EQ که عرض زنگولهٔ فیلتر را تعیین می‌کند: Q بالا (مثلاً ۸–۱۲) یعنی برش بسیار باریک و جراحی برای حذف یک سوت؛ Q پایین (مثلاً ۰.۷) یعنی تغییر پهن و موسیقایی.",
      en: "Bandwidth control on an EQ band: high Q (narrow spike) surgically notches a single ringing resonance, while low Q (wide hill) shapes tone musically.",
    },
    analogy: {
      fa: "مثل انتخاب بین قلم‌موی نوک‌تیز برای اصلاح یک نقطه در برابر غلطک پهن برای رنگ کردن کل دیوار.",
      en: "Like choosing between a fine-tip pen for fixing one flaw and a wide brush for warming an entire canvas.",
    },
    inConversation: {
      fa: "«قانون رایج میکس: برش‌های اصلاحی را با Q باریک و تقویت‌های طعمی را با Q پهن انجام بده.»",
      en: "“Cut narrow with a high Q, boost wide with a gentle low Q for natural tone.”",
    },
    related: ["Parametric EQ", "EQ (Equalization)", "Resonance", "Filter Resonance"],
  },
  {
    term: "Dynamic Range",
    fa: "دامنهٔ پویایی صدا",
    category: "mixing-eq-dynamics",
    definition: {
      fa: "فاصلهٔ (به دسی‌بل) بین آرام‌ترین صدای قابل‌شنیدن و بلندترین قلهٔ صدا در یک قطعه یا سیستم؛ اگر بیش‌ازحد فشرده شود صدا خسته‌کننده می‌شود و اگر زیادی باز باشد نجواها گم می‌شوند.",
      en: "The decibel distance between the quietest audible detail and the loudest peak in a piece—balancing emotional punch with consistent clarity.",
    },
    analogy: {
      fa: "مثل کنتراست در عکاسی: بدون تفاوت سایه و نور، تصویر تخت و بی‌جان می‌شود.",
      en: "Like visual contrast in photography—crush it flat and all life drains out of the image.",
    },
    inConversation: {
      fa: "«روی صدای پادکست کمپرسور ملایم بگذار تا دامنهٔ پویایی کنترل شود و نجواها واضح بمانند.»",
      en: "“Tame the vocal’s dynamic range gently so soft syllables stay audible over the chorus.”",
    },
    related: ["Compressor", "Dynamics", "Crest Factor", "Loudness War"],
  },
  {
    term: "Compressor",
    fa: "کمپرسور (فشرده‌ساز داینامیک)",
    category: "mixing-eq-dynamics",
    definition: {
      fa: "پردازشگری که وقتی بلندی صدا از یک آستانه (Threshold) فراتر رفت، به‌طور خودکار آن را با نسبت مشخصی پایین می‌آورد تا صدا یکنواخت‌تر، پرپانچ‌تر و نزدیک‌تر به گوش بنشیند.",
      en: "An automatic volume controller that reduces loud peaks crossing a threshold, tightening uneven performances and adding punch or mix glue.",
    },
    analogy: {
      fa: "مثل یک مهندس صدای فوق‌سریع که هر وقت خواننده فریاد زد ولوم را کمی پایین و وقتی آرام خواند بالا می‌آورد.",
      en: "Like an ultra-fast studio hand riding the volume fader milliseconds after every loud peak.",
    },
    inConversation: {
      fa: "«روی آواز پاپ معمولاً دو کمپرسور پشت هم می‌گذارند: اولی قله‌های سریع را می‌گیرد و دومی بدنهٔ صدا را نرم نگه می‌دارد.»",
      en: "“Serial compression—one fast peak catcher followed by a smooth leveling compressor—keeps vocals upfront.”",
    },
    related: ["Threshold", "Compression Ratio", "Attack & Release", "Dynamic Range"],
  },
  {
    term: "Threshold",
    fa: "آستانهٔ کمپرسور (ترشولد)",
    category: "mixing-eq-dynamics",
    definition: {
      fa: "سطح بلندی (بر حسب dB) که تا وقتی سیگنال زیر آن باشد کمپرسور هیچ کاری نمی‌کند و به محض عبور از آن، فشرده‌سازی آغاز می‌شود.",
      en: "The dB level at which a compressor wakes up and starts turning down audio peaks—signals below threshold pass untouched.",
    },
    analogy: {
      fa: "مثل حد مجاز سرعت در بزرگراه: تا زیر ۱۰۰ کیلومتر می‌روی جریمه‌ای نیست، از ۱۰۰ که رد شوی کنترل شروع می‌شود.",
      en: "Like a speed-limit threshold—nothing triggers below the line, and attenuation starts the instant you cross it.",
    },
    inConversation: {
      fa: "«ترشولد را آن‌قدر پایین بیاور که در بلندترین کلمات آواز فقط ۳ تا ۵ دسی‌بل کاهش گین (GR) ببینی.»",
      en: "“Lower the threshold until the gain-reduction meter kisses -3 to -5 dB on the loudest words.”",
    },
    related: ["Compressor", "Compression Ratio", "Noise Gate", "Limiter"],
  },
  {
    term: "Compression Ratio",
    fa: "نسبت فشرده‌سازی (رِیشیو)",
    category: "mixing-eq-dynamics",
    definition: {
      fa: "میزان سخت‌گیری کمپرسور برای سیگنال بالای آستانه: نسبت ۲:۱ ملایم است (به ازای هر ۲ دسی‌بل اضافه فقط ۱ دسی‌بل رد می‌شود)، ۴:۱ محکم و ۱۰:۱ به بالا عملاً لیمیتر است.",
      en: "How aggressively a compressor reduces peaks above threshold: 2:1 is gentle glue, 4:1 is firm control, and 10:1+ approaches hard limiting.",
    },
    analogy: {
      fa: "مثل سفتی فنرِ کمک‌فنر ماشین: نسبت ۲:۱ نرم و انعطاف‌پذیر است و ۲۰:۱ مثل دیوار سفت.",
      en: "Like spring tension—2:1 cushions gently while 20:1 acts like a brick ceiling.",
    },
    inConversation: {
      fa: "«برای چسباندن میکس‌باس نسبت ۲:۱ عالی است، اما روی اسنیر تیز می‌توانی ۴:۱ بگذاری.»",
      en: "“Use a gentle 2:1 ratio on your mix bus and 4:1 to lock in an energetic lead vocal.”",
    },
    related: ["Compressor", "Threshold", "Limiter", "Makeup Gain"],
  },
  {
    term: "Attack & Release",
    fa: "اتک و ریلیز (سرعت واکنش کمپرسور)",
    category: "mixing-eq-dynamics",
    definition: {
      fa: "Attack زمانِ شروع فشرده‌سازی پس از عبور از آستانه است (اتک کند ضربهٔ اول درام را حفظ می‌کند، اتک سریع آن را نرم می‌کند)؛ Release زمان بازگشت به حالت عادی است تا صدا همراه ریتم نفس بکشد.",
      en: "Attack sets how fast compression clamps down (slow lets drum punch through, fast tames sharp spikes); Release sets how fast volume recovers in time with the groove.",
    },
    analogy: {
      fa: "اتک سرعتِ گرفتن ترمز و ریلیز سرعتِ برداشتن پا از روی ترمز است—تنظیم درستش باعث می‌شود ماشین نرم و پرشتاب برود.",
      en: "Attack is how quickly you tap the brakes; release is how smoothly you lift off so the groove breathes.",
    },
    inConversation: {
      fa: "«برای پانچ بیشتر روی اسنیر، اتک را آرام (۲۰–۳۰ میلی‌ثانیه) و ریلیز را سریع بگذار.»",
      en: "“Dial a slower 25 ms attack on the snare compressor so the initial crack punches straight through.”",
    },
    related: ["Compressor", "Transient Shaper", "Groove", "Dynamic Range"],
  },
  {
    term: "Makeup Gain",
    fa: "میکاپ‌گین (جبران بلندی خروجی)",
    category: "mixing-eq-dynamics",
    definition: {
      fa: "تقویت ولوم در خروجی کمپرسور به اندازهٔ کاهش قله‌ها تا بلندی کل ترک بعد از کمپرس برابر قبل بماند و بتوانید بدون فریب بلندی، اثر واقعی کمپرسور را قضاوت کنید.",
      en: "Output volume boost after compression that restores lost loudness so you can judge true tonal impact fairly via level-matched A/B.",
    },
    analogy: {
      fa: "مثل بالا آوردنِ سطح آبِ هموارشده تا قایق در همان ارتفاع قبلی اما این بار بی‌تلاطم حرکت کند.",
      en: "Like lifting the smoothed-out signal back to its original volume so quiet details step forward.",
    },
    inConversation: {
      fa: "«همیشه با میکاپ‌گین خروجی را هم‌ولومِ بایپس کن تا گوش‌ات گول صدای بلندتر را نخورد.»",
      en: "“Match makeup gain carefully to your bypassed volume so you never mistake louder for better.”",
    },
    related: ["Compressor", "Fletcher-Munson Curve", "Gain Staging", "Compression Ratio"],
  },
  {
    term: "Sidechain Compression",
    fa: "سایدچین کمپرسور (جا باز کردن خودکار)",
    category: "mixing-eq-dynamics",
    definition: {
      fa: "کنترل کردن کمپرسور یک ساز (مثل بیس یا پد) توسط صدای یک ساز دیگر (مثل کیک درام یا صدای گوینده) تا هر بار کیک می‌زند، بیس کسری از ثانیه فرو بنشیند و جا باز کند.",
      en: "Triggering a track’s compressor from a different sound source—like ducking bass every time the kick hits, or ducking music under a podcast voice.",
    },
    analogy: {
      fa: "مثل ادبِ درِ آسانسور: هر بار کیک وارد اتاق می‌شود، بیس یک قدم کوتاه عقب می‌رود و بلافاصله برمی‌گردد.",
      en: "Like polite traffic control—the bass ducks gracefully out of the way each millisecond the kick arrives.",
    },
    inConversation: {
      fa: "«یک سایدچین سریع ۳ دسی‌بلی از کیک به بیس بزن تا پایینِ میکس تمیز و پرضربه شود.»",
      en: "“Sidechain the bass softly to the kick drum so both share the sub-100 Hz space cleanly.”",
    },
    related: ["Compressor", "Attack & Release", "Frequency Masking", "Track & Bus"],
  },
  {
    term: "Parallel Compression",
    fa: "کمپرشن موازی (تکنیک نیویورک)",
    category: "mixing-eq-dynamics",
    definition: {
      fa: "ترکیب صدای اصلی و پرپانچ یک ترک (معمولاً درام یا وکال) با یک کپیِ به‌شدت کمپرس‌شده از همان صدا در کنار آن تا هم داینامیک زنده بماند و هم حجم و چگالی فوق‌العاده اضافه شود.",
      en: "Blending an uncompressed, lively dry track alongside a heavily squashed duplicate to combine crisp natural transients with massive dense weight.",
    },
    analogy: {
      fa: "مثل داشتنِ هم‌زمانِ تردیِ پوستهٔ نان و نرمیِ مغز آن بدون آنکه یکی فدای دیگری شود.",
      en: "Like keeping both sharp crisp outlines and thick rich paint underneath at the same time.",
    },
    inConversation: {
      fa: "«یک باس موازی برای درام بساز، شدید کمپرسش کن و آرام زیر درام اصلی بالا بیاور.»",
      en: "“Blend a slammed parallel compression bus quietly under the acoustic drums for stadium weight.”",
    },
    spotlight: "niche",
    related: ["Compressor", "Send / Return", "Track & Bus", "Dynamic Range"],
  },
  {
    term: "Noise Gate",
    fa: "نویزگیت (دروازهٔ حذف سکوتِ نویزی)",
    category: "mixing-eq-dynamics",
    definition: {
      fa: "پردازشگری که وقتی بلندی صدا پایین‌تر از آستانه می‌رود (فاصلهٔ بین جمله‌ها یا بین ضربه‌های تام درام)، مسیر را می‌بندد تا هیس، صدای فن یا نشت سازهای دیگر قطع شود.",
      en: "A dynamics processor that mutes audio whenever volume drops below a set threshold, cleaning up hum, breaths, or drum bleed during pauses.",
    },
    analogy: {
      fa: "مثل درِ خودکارِ فروشگاه: تا کسی (صدای اصلی) جلو می‌آید باز می‌شود و در سکوت بسته می‌ماند.",
      en: "Like an automatic studio door that opens only when a real note arrives and closes on background hiss.",
    },
    inConversation: {
      fa: "«روی میکروفون تام‌های درام نویزگیت با ریلیز طبیعی بگذار تا صدای سنج‌ها از تویش نشت نکند.»",
      en: "“Put a gentle noise gate on the tom mics so cymbal bleed disappears between fills.”",
    },
    related: ["Threshold", "Signal-to-Noise Ratio", "Compressor", "Attack & Release"],
  },
  {
    term: "De-Esser",
    fa: "دی‌اِسر (مهار سوتِ حروف س و ش)",
    category: "mixing-eq-dynamics",
    definition: {
      fa: "کمپرسورِ حساس به یک فرکانس خاص (معمولاً ۵ تا ۹ کیلوهرتز) که فقط لحظه‌های تیز و گوش‌خراش حروف سایشی («س»، «ش»، «ز») در آواز و پادکست را نرم می‌کند بدون آنکه صدای کل خواننده کدر شود.",
      en: "A frequency-targeted compressor focused around 5–9 kHz that softens piercing vocal sibilance ('S', 'Sh', 'T') without dulling the entire voice.",
    },
    analogy: {
      fa: "مثل عینک آفتابی هوشمند که فقط وقتی نور تیز آفتاب مستقیم به چشم می‌خورد تیره می‌شود.",
      en: "Like automatic glare reduction that activates only during harsh 'S' spikes and leaves airy highs intact.",
    },
    inConversation: {
      fa: "«قبل از فرستادن وکال به ریورب، یک دی‌اسر ملایم بگذار تا صدای سوتِ «س» در اتاق نپیچد.»",
      en: "“Place a de-esser before your vocal reverb send so sharp 'S' sounds don’t splash across the tail.”",
    },
    related: ["Compressor", "Pop Filter", "Reverb", "Frequency (Hz)"],
  },
  {
    term: "Reverb",
    fa: "ریورب (طنین و فضای اتاق)",
    category: "mixing-eq-dynamics",
    definition: {
      fa: "شبیه‌سازی هزاران انعکاس ریز صدا از دیوارهای یک اتاق، تالار، صفحهٔ فلزی (Plate) یا فنر (Spring) که به ضبط خشکِ استودیویی عمق، فاصله و بُعد سه‌بعدی می‌دهد.",
      en: "Dense reflections simulating acoustic spaces—rooms, halls, plates, or springs—that place dry studio tracks into convincing three-dimensional depth.",
    },
    analogy: {
      fa: "مثل نورپردازیِ عمق صحنه: بدون ریورب همهٔ سازها انگار به شیشهٔ اسپیکر چسبیده‌اند؛ با ریورب فضا و بُعد می‌گیرند.",
      en: "Like acoustic depth-of-field—pulling instruments back into a shared room or vast cathedral.",
    },
    inConversation: {
      fa: "«۴۰ میلی‌ثانیه Pre-Delay روی ریورب وکال بگذار تا صدای خشک اول بیاید و بعد طنین آن باز شود.»",
      en: "“Add 35 ms of pre-delay to your vocal plate reverb so the singer stays crisp and upfront.”",
    },
    related: ["Delay", "Send / Return", "RT60", "De-Esser"],
  },
  {
    term: "Delay",
    fa: "دیلی (اکو و تکرار زمان‌مند)",
    category: "mixing-eq-dynamics",
    definition: {
      fa: "تکرارِ مجزا و قابل‌تشخیص صدا پس از یک زمان مشخص (میلی‌ثانیه یا همگام با ریتم مثل چنگ نقطه‌دار)؛ راهکاری تمیزتر از ریورب برای ایجاد فضا و هیجان بدون شلوغ کردن میکس.",
      en: "Distinct rhythmic echoes repeating a signal at fixed times (ms or tempo-synced notes like dotted eighths), adding spaciousness with far less mud than reverb.",
    },
    analogy: {
      fa: "مثل فریاد زدن رو به کوهستان که صدای تو با ریتم مشخص و شفاف برمی‌گردد.",
      en: "Like crisp canyon echoes bouncing back on the beat instead of washing everything in mist.",
    },
    inConversation: {
      fa: "«در میکس‌های شلوغ، یک اسلپ‌بک دیلیِ ۱۰۰ میلی‌ثانیه‌ای خیلی تمیزتر از ریورب بلند به وکال عمق می‌دهد.»",
      en: "“A subtle tempo-synced quarter-note delay adds huge depth to vocals without muddying the midrange.”",
    },
    related: ["Reverb", "Send / Return", "Comb Filtering", "Automation"],
  },
  {
    term: "Saturation",
    fa: "سچوریشن (اشباع گرم آنالوگ)",
    category: "mixing-eq-dynamics",
    definition: {
      fa: "افزودن کنترل‌شدهٔ هارمونیک‌های گرم و فشرده‌سازی نرم (برگرفته از نوار مغناطیسی، لامپ خلاء و ترانسفورمر) که صداهای دیجیتالِ خشک را پررنگ، زنده و چسبنده می‌کند.",
      en: "Musical harmonic enrichment and soft peak rounding inspired by analog tape, vacuum tubes, and transformers—turning sterile digital tracks warm and present.",
    },
    analogy: {
      fa: "مثل برشته‌کردن ملایم نان در تستر: طلایی و خوش‌عطر می‌شود، در حالی که کلیپینگ دیجیتال آن را سیاه و سوخته می‌کند.",
      en: "Like gentle toasting that adds warm golden flavor—whereas hard digital clipping scorches the signal.",
    },
    inConversation: {
      fa: "«کمی سچوریشن تیپ روی درام‌باس و بیس، هم بلندی حسی را بالا می‌برد و هم قله‌های تیز را گرد می‌کند.»",
      en: "“Light tape saturation on the bass adds upper harmonics so it cuts through laptop speakers.”",
    },
    related: ["Overtone", "Clipping", "Harmonic Series", "Limiter"],
  },
  {
    term: "Transient Shaper",
    fa: "ترنزینت شیپر (شکل‌دهندهٔ ضربهٔ اولیه)",
    category: "mixing-eq-dynamics",
    definition: {
      fa: "ابزاری که مستقل از بلندی کل سیگنال، ضربهٔ لحظه‌ای آغاز صدا (Attack/Transient) و دنبالهٔ آن (Sustain) را جداگانه تقویت یا تضعیف می‌کند—فوق‌العاده برای تیز کردن درام یا خشک کردن صدای اتاق.",
      en: "A level-independent processor that boosts or softens a sound’s initial percussive spike (Attack) and its ringing tail (Sustain) separately.",
    },
    analogy: {
      fa: "مثل تنظیمِ تیزیِ سرِ مداد (Attack) جدا از طول خطی که روی کاغذ می‌کشد (Sustain).",
      en: "Like dialing up the crisp snap of a drumstick hit while trimming away messy room ring.",
    },
    inConversation: {
      fa: "«با کم کردن Sustain در ترنزینت‌شیپر می‌توانی اکو اضافی اسنیر ضبط‌شده در اتاق کوچک را تمیز کنی.»",
      en: "“Pull down sustain on a transient shaper to tighten a boomy snare drum in seconds.”",
    },
    related: ["Attack & Release", "Percussion", "Staccato", "Compressor"],
  },
];
