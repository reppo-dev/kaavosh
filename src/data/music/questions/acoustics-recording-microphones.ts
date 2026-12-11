import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Music Questions Track 4/8: Acoustics, Recording, Microphones & Podcast Audio (15 Qs: 5 junior, 5 mid, 5 senior).
 * Consumed by: src/data/music/questions/index.ts
 */
export const acousticsRecordingQuestions: InterviewField = {
  slug: "acoustics-recording-microphones",
  title: {
    fa: "آکوستیک اتاق، میکروفون‌گذاری، ضبط خانگی و پادکست",
    en: "Acoustics, Microphones, Home Recording & Podcasts",
  },
  description: {
    fa: "انتخاب میکروفون داینامیک یا کاندنسر، حذف اکو اتاق معمولی، گین‌استیجینگ بدون کلیپ و رفع تأخیر هدفون.",
    en: "Dynamic vs condenser mics, taming untreated rooms, clean gain staging, zero-latency tracking, and phase fixes.",
  },
  icon: "mic",
  accent: "violet",
  questions: [
    {
      id: "mus-ac-01",
      difficulty: "junior",
      tags: ["Dynamic Microphone", "Condenser Microphone"],
      question: {
        fa: "برای ضبط پادکست یا آواز در یک اتاق خواب معمولی بدون پنل آکوستیک، میکروفون «کاندنسر» بهتر است یا «داینامیک»؟",
        en: "For recording vocals or podcasts in an untreated bedroom, should you buy a Condenser or Dynamic mic?",
      },
      quickAnswer: {
        fa: "در ۹۰ درصد اتاق‌های درمان‌نشده، میکروفون «داینامیک کاردیوید» (نزدیک به دهان) نتیجهٔ بسیار تمیزتر و حرفه‌ای‌تری می‌دهد! چون کاندنسرِ فوق‌حساس تمام اکو دیوارها، صدای فن لپ‌تاپ و ترافیک خیابان را هم ضبط می‌کند.",
        en: "A cardioid Dynamic mic positioned close to your mouth wins in almost every untreated room—ultra-sensitive condensers happily capture harsh wall echo, laptop fans, and street noise alongside your voice.",
      },
      steps: [
        {
          title: { fa: "قانون نسبت صدای مستقیم به اتاق", en: "Maximize direct-to-room ratio" },
          detail: {
            fa: "نزدیک بودن به میکروفون داینامیک باعث می‌شود صدای تو ۱۰ برابر بلندتر از انعکاس دیوارها به کپسول برسد.",
            en: "Speaking 5–10 cm from a dynamic mic keeps your voice dramatically louder than distant room reflections.",
          },
        },
      ],
      vocab: ["Dynamic Microphone", "Condenser Microphone", "Cardioid", "Acoustic Treatment"],
    },
    {
      id: "mus-ac-02",
      difficulty: "junior",
      tags: ["Acoustic Treatment", "Bass Trap"],
      question: {
        fa: "چرا چسباندن فوم‌های نازک شانه‌تخم‌مرغی روی دیوار اتاق مشکل بم‌شدن و اکو را حل نمی‌کند؟",
        en: "Why don’t thin egg-crate foam tiles fix boomy bass or soundproof a home studio?",
      },
      quickAnswer: {
        fa: "فوم نازک فقط فرکانس‌های خیلی زیر (بالای ۲ کیلوهرتز) را می‌گیرد و اصلاً توان جذب امواج بلندِ بیس و میانی‌بم را ندارد؛ نتیجه اتاقی خفه در بالا ولی همچنان پرغرش و گنگ در پایین است. درمان واقعی با پنل‌های پشم سنگِ ضخیم (۱۰ سانتی‌متر+) و تلهٔ بیس در گوشه‌ها انجام می‌شود.",
        en: "Thin foam only absorbs high treble (>2 kHz), leaving muddy low-mids and bass untouched—creating a dull yet boomy room. Real treatment uses thick broadband mineral-wool panels and corner bass traps.",
      },
      steps: [
        {
          title: { fa: "درمان آکوستیک ≠ عایق‌کاری صدا", en: "Treatment is not soundproofing" },
          detail: {
            fa: "پنل آکوستیک صدای داخل اتاق را تمیز می‌کند؛ جلوگیری از رفتن صدا به خانهٔ همسایه نیازمند جرمِ دیوار (دوجداره) و درزگیری کامل هواست.",
            en: "Panels improve internal clarity; stopping neighbor noise requires heavy mass and airtight seals.",
          },
        },
      ],
      vocab: ["Acoustic Treatment", "Bass Trap", "Room Modes", "RT60"],
    },
    {
      id: "mus-ac-03",
      difficulty: "junior",
      tags: ["Phantom Power (+48V)", "Audio Interface"],
      question: {
        fa: "فانتوم پاور ۴۸ ولت (+48V) دقیقاً چه کار می‌کند و آیا روشن گذاشتنش به میکروفون داینامیک آسیب می‌زند؟",
        en: "What does +48V Phantom Power do, and will turning it on damage a dynamic microphone?",
      },
      quickAnswer: {
        fa: "فانتوم پاور برق مورد نیاز مدار داخلی میکروفون‌های کاندنسر را از طریق همان کابل XLR می‌رساند. میکروفون‌های داینامیک مدرن (مثل SM58) با کابل XLR سالم هیچ آسیبی از +48V نمی‌بینند، اما برای میکروفون‌های «ریبون پسیوِ قدیمی» باید حتماً خاموش بماند.",
        en: "Phantom power feeds 48V DC over XLR to power condenser mics and active DI boxes. Modern dynamic mics ignore it safely on intact cables, but always turn it off before plugging vintage passive ribbon mics.",
      },
      steps: [
        {
          title: { fa: "قانون امن وصل و قطع کابل", en: "Safe plugging habit" },
          detail: {
            fa: "همیشه ولوم مانیتور را ببند، کابل XLR را وصل کن و بعد +48V را روشن کن تا صدای تق بلند به اسپیکرها نرسد.",
            en: "Mute monitors, plug XLR cables in firmly first, then engage +48V to avoid loud pops.",
          },
        },
      ],
      vocab: ["Phantom Power (+48V)", "Condenser Microphone", "Ribbon Microphone", "Audio Interface"],
    },
    {
      id: "mus-ac-04",
      difficulty: "junior",
      tags: ["Gain Staging", "Headroom", "Clipping"],
      question: {
        fa: "در ضبط دیجیتال، ولوم پری‌امپ کارت صدا را دقیقاً روی چه عددی تنظیم کنیم که هم نویز کم باشد و هم کلیپ نشود؟",
        en: "How high should you set your audio interface preamp gain so recordings are neither noisy nor clipped?",
      },
      quickAnswer: {
        fa: "با صدای عادیِ اجرا (یا بلندترین جملهٔ کورس) تست بگیرید و گین را طوری بچرخانید که میانگین سطح حول ۱۸- تا ۱۲- dBFS و بلندترین قله‌ها حوالی ۶- dBFS باشند—هرگز نباید چراغ قرمز ۰ dBFS روشن شود.",
        en: "Sing or play your loudest chorus phrase and dial gain so averages sit around -18 to -12 dBFS and loud peaks top out around -6 dBFS—never touching red 0 dBFS.",
      },
      steps: [
        {
          title: { fa: "۲۴ بیت فضای تنفس عظیمی دارد", en: "24-bit gives huge noise-free headroom" },
          detail: {
            fa: "برخلاف نوارهای کاست قدیم، در ضبط ۲۴بیتی اصلاً نیازی نیست متر را تا لبهٔ قرمز پر کنید؛ هدروم ۶ تا ۱۲ دسی‌بلی کاملاً بی‌نویز و امن است.",
            en: "Unlike vintage tape, 24-bit digital has a vanishingly low noise floor—safe headroom costs zero quality.",
          },
        },
      ],
      vocab: ["Gain Staging", "Headroom", "Clipping", "Bit Depth"],
    },
    {
      id: "mus-ac-05",
      difficulty: "junior",
      tags: ["Latency", "Buffer Size"],
      question: {
        fa: "چرا وقتی هنگام ضبط آواز یا گیتار صدای خودم را از هدفون می‌شنوم یک تأخیر آزاردهنده (اکو) دارد و چطور صفرش کنم؟",
        en: "Why do I hear a distracting delay in my headphones while recording, and how do I get zero latency?",
      },
      quickAnswer: {
        fa: "این تأخیر (Latency) ناشی از بزرگی Buffer Size یا وجود پلاگین‌های سنگین روی مسترباس است. برای ضبط، یا دکمهٔ «Direct Monitoring» روی خود کارت صدا را بزنید (تأخیر صفر سخت‌افزاری)، یا Buffer Size را روی ۶۴/۱۲۸ سمپل بگذارید و Low Latency Mode را فعال کنید.",
        en: "Large buffer sizes or heavy mastering plugins add round-trip latency. Engage hardware Direct Monitoring on your interface (true zero latency), or drop buffer size to 64–128 samples and bypass look-ahead plugins.",
      },
      steps: [
        {
          title: { fa: "حالت ضبط در برابر حالت میکس", en: "Tracking buffer vs mixing buffer" },
          detail: {
            fa: "۶۴ تا ۱۲۸ سمپل برای ضبط روان، و ۵۱۲ تا ۱۰۲۴ سمپل بعد از پایان ضبط برای میکس با ده‌ها پلاگین.",
            en: "Use 64–128 samples for tight tracking, then raise to 512–1024 once mixing starts.",
          },
        },
      ],
      vocab: ["Latency", "Buffer Size", "Audio Interface", "DAW"],
    },
    {
      id: "mus-ac-06",
      difficulty: "mid",
      tags: ["Proximity Effect", "Pop Filter", "Cardioid"],
      question: {
        fa: "چطور صدای گوینده یا خواننده را نزدیک و صمیمی ضبط کنیم بدون آنکه از بم‌شدن اضافی و ضربهٔ حروف «پ» و «ب» خراب شود؟",
        en: "How do you record an intimate, radio-warm voice without boomy proximity buildup or harsh 'P' plosives?",
      },
      quickAnswer: {
        fa: "سه حرکت ساده: ۱) پاپ‌فیلتر را ۵ سانتی‌متر جلوتر از میکروفون بگذارید و خودتان حدود ۱۵ سانتی‌متر عقب بایستید؛ ۲) میکروفون را ۱۵ درجه کج (Off-Axis) به سمت گوشهٔ دهان بچرخانید تا باد مستقیم به کپسول نخورد؛ ۳) یک High-Pass Filter ملایم حوالی ۸۰ هرتز بگذارید.",
        en: "Place a pop filter 5 cm off the grille, stay 12–15 cm back, angle the capsule 15° off-axis so air blasts sail past the diaphragm, and apply a gentle ~80 Hz high-pass filter.",
      },
      steps: [
        {
          title: { fa: "تست کف دست جلوی دهان", en: "The palm air-blast test" },
          detail: {
            fa: "کف دستت را جلوی دهانت بگیر و بگو «پُرتقال»—اگر بادِ مستقیم می‌خورد، همان زاویه را با کج کردن میکروفون دور بزن.",
            en: "Aim the mic slightly downward from nose height to keep chest warmth while deflecting plosive air.",
          },
        },
      ],
      vocab: ["Proximity Effect", "Pop Filter", "High-Pass Filter", "Cardioid"],
    },
    {
      id: "mus-ac-07",
      difficulty: "mid",
      tags: ["Comb Filtering", "Phase Cancellation"],
      question: {
        fa: "چرا صدای ضبط‌شده روی میز تحریرِ صاف گاهی حالتی «قوطی‌مانند، توخالی و فلزی» پیدا می‌کند؟",
        en: "Why can a desk-mounted microphone suddenly make a great voice sound hollow, metallic, and boxy?",
      },
      quickAnswer: {
        fa: "این پدیده «فیلتر شانه‌ای (Comb Filtering)» است: صدای دهان هم مستقیم به میکروفون می‌رسد و هم ۲–۵ میلی‌ثانیه دیرتر از سطح سخت میز بازتاب می‌شود؛ تداخل این دو موج، شانهٔ منظمی از فرکانس‌ها را حذف می‌کند.",
        en: "Comb filtering! Your voice hits the mic directly and again 2–5 ms later bouncing off the hard desk—phase interference carves comb-like notches across the midrange.",
      },
      steps: [
        {
          title: { fa: "بازوی بوم + زیرانداز نرم روی میز", en: "Boom arm plus desk absorption" },
          detail: {
            fa: "میکروفون را روی پایهٔ بوم بالا بیاور تا از سطح میز فاصله بگیرد و یک پد ضخیم یا حولهٔ تاشده زیر آن پهن کن.",
            en: "Lift the mic onto a boom arm away from bare wood and lay a thick desk mat underneath.",
          },
        },
      ],
      visual: "eq-frequency-spectrum",
      vocab: ["Comb Filtering", "Phase Cancellation", "Acoustic Treatment", "Phase"],
    },
    {
      id: "mus-ac-08",
      difficulty: "mid",
      tags: ["Sample Rate", "Bit Depth"],
      question: {
        fa: "۴۴.۱ کیلوهرتز بهتر است یا ۴۸ یا ۹۶ کیلوهرتز؟ آیا ضبط ۹۶ kHz واقعاً شنیدنی‌تر است؟",
        en: "Should you record at 44.1 kHz, 48 kHz, or 96 kHz—can human ears actually hear the difference?",
      },
      quickAnswer: {
        fa: "طبق قضیهٔ نایکوئیست، ۴۴.۱ kHz تمام محدودهٔ شنوایی انسان (تا ۲۰ kHz) را دقیق بازسازی می‌کند. برای موسیقی خالص ۴۴.۱ یا ۴۸ kHz (۲۴ بیت) کاملاً ایده‌آل است؛ برای ویدیو/یوتیوب/فیلم همیشه ۴۸ kHz انتخاب کنید، و ۹۶ kHz فقط برای طراحی صدا با کشش زمانیِ شدید (Sound Design) مزیت دارد.",
        en: "44.1 kHz and 48 kHz (at 24-bit) capture the entire human hearing spectrum accurately. Use 48 kHz for anything touching video/podcasts, and save 96 kHz mainly for heavy pitch-down sound design.",
      },
      steps: [
        {
          title: { fa: "عمق ۲۴ بیت بسیار مهم‌تر از ۹۶ کیلوهرتز است", en: "24-bit depth matters more than 96 kHz" },
          detail: {
            fa: "۹۶ kHz حجم فایل و فشار CPU را دو برابر می‌کند بدون مزیت شنیداری در پخش عادی، اما ۲۴ بیت هنگام ضبط و میکس هدروم حیاتی می‌دهد.",
            en: "24-bit gives massive headroom during tracking, whereas 96 kHz doubles CPU and storage for minimal music benefit.",
          },
        },
      ],
      vocab: ["Sample Rate", "Bit Depth", "Time-Stretching", "Audio Interface"],
    },
    {
      id: "mus-ac-09",
      difficulty: "mid",
      tags: ["DI Box", "Preamp"],
      question: {
        fa: "چرا نباید گیتار الکتریک یا بیس را مستقیم با کابل بلند به ورودی Line کارت صدا وصل کرد و نقش «جعبهٔ DI / ورودی Hi-Z» چیست؟",
        en: "Why does plugging an electric guitar straight into a line input sound dull, and what does a DI / Hi-Z input fix?",
      },
      quickAnswer: {
        fa: "پیکاپ‌های گیتار امپدانس خروجی بسیار بالایی دارند؛ وصل کردن آن‌ها به ورودی Line با امپدانس پایین باعث بارگذاری (Loading) و افت شدید فرکانس‌های زیر و شفافیت می‌شود. ورودی Hi-Z کارت صدا یا یک DI Box امپدانس را تطبیق می‌دهد و سیگنال را متوازن و کم‌نویز می‌کند.",
        en: "Passive guitar pickups have very high impedance; plugging into a low-impedance line input loads them down and kills treble sparkle. A Hi-Z switch or DI box matches impedance cleanly and balances long cable runs.",
      },
      steps: [
        {
          title: { fa: "کلید Instrument / Hi-Z را فراموش نکن", en: "Always engage Inst / Hi-Z on your interface" },
          detail: {
            fa: "روی کارت صدا قبل از ضبط مستقیم گیتار برای آمپ‌سیم، حتماً دکمهٔ INST (Hi-Z) را روشن کن.",
            en: "Flip the INST/Hi-Z button on your interface before recording direct guitar into amp sims.",
          },
        },
      ],
      vocab: ["DI Box", "Audio Interface", "Preamp", "Signal-to-Noise Ratio"],
    },
    {
      id: "mus-ac-10",
      difficulty: "mid",
      tags: ["Comping", "Condenser Microphone"],
      question: {
        fa: "در ضبط آواز، چطور با تکنیک «کامپینگ (Comping)» یک اجرای بی‌نقص بسازیم که مصنوعی و تکه‌تکه حس نشود؟",
        en: "How do you comp multiple vocal takes into one seamless lead without audible edits or broken emotion?",
      },
      quickAnswer: {
        fa: "۴ تا ۵ برداشت کامل (با فاصلهٔ یکسان از میکروفون) بگیرید تا انرژی و طنین اتاق یکدست باشد؛ برش‌ها را همیشه در سکوتِ بین کلمات یا درست پیش از صامت‌های قوی بگذارید و روی هر اتصال یک Crossfade ۵ تا ۱۵ میلی‌ثانیه‌ای بزنید.",
        en: "Record 4–5 full passes at a consistent mic distance, place edit splits during silent gaps or right before crisp consonants, and add short 5–15 ms crossfades at every join—always prioritizing emotional conviction over sterile perfection.",
      },
      steps: [
        {
          title: { fa: "حفظ تنفس‌های طبیعی", en: "Preserve natural human breaths" },
          detail: {
            fa: "حذف کامل همهٔ نفس‌های خواننده، آواز را غیرانسانی می‌کند؛ کافی است ولوم نفس‌های خیلی بلند را ۶ تا ۱۰ دسی‌بل کم کنید.",
            en: "Don’t mute every breath completely—just clip-gain loud breaths down 6–10 dB so the performance stays alive.",
          },
        },
      ],
      vocab: ["Comping", "Condenser Microphone", "Pitch Correction", "Phrase"],
    },
    {
      id: "mus-ac-11",
      difficulty: "senior",
      tags: ["Standing Wave", "Room Modes", "Bass Trap"],
      question: {
        fa: "چرا در اتاق میکس خانگی برخی نت‌های بیس (مثلاً نت می) غرش می‌کنند و نت کناری آن (فا دیز) تقریباً ناپدید می‌شود؟",
        en: "Why does one bass note boom loudly in a home studio while the very next note nearly disappears?",
      },
      quickAnswer: {
        fa: "به دلیل «امواج ایستاده و مُدهای اتاق (Room Modes)»: وقتی طول‌موج یک فرکانس بم با ابعاد دیوارهای موازی اتاق جور شود، در نقاط خاصی قلهٔ تقویتی (+12 dB) و در نقاط دیگر گرهٔ سکوت (-20 dB) می‌سازد.",
        en: "Standing waves and Room Modes! Low wavelengths matching your room’s length, width, or height create fixed pressure peaks (+12 dB boom) and cancellation nulls (-20 dB vanish) right at your chair.",
      },
      steps: [
        {
          title: { fa: "قانون ۳۸ درصد + بیس‌ترپ گوشه‌ها", en: "The 38% listening position + corner bass traps" },
          detail: {
            fa: "صندلی میکس را دقیقاً وسط اتاق (۵۰٪، بدترین نال بیس!) نگذار؛ حدود ۳۸٪ طول اتاق بنشین، گوشه‌ها را با بیس‌ترپ ضخیم پر کن و بیس را با هدفون باز هم چک کن.",
            en: "Never sit dead center (50% null)—position your chair near 38% of room length, pack corners with deep bass traps, and cross-check sub-bass on open-back headphones.",
          },
        },
      ],
      visual: "eq-frequency-spectrum",
      vocab: ["Room Modes", "Standing Wave", "Bass Trap", "Acoustic Treatment"],
    },
    {
      id: "mus-ac-12",
      difficulty: "senior",
      tags: ["Phase", "Phase Cancellation"],
      question: {
        fa: "قانون «۳ به ۱» در ضبط چندمیکروفونی چیست و چرا رعایت نکردنش صدای گیتار یا درام را توخالی می‌کند؟",
        en: "What is the 3:1 rule in multi-microphone recording, and why does breaking it make drums or guitars hollow?",
      },
      quickAnswer: {
        fa: "وقتی بیش از یک میکروفون هم‌زمان روشن است (مثلاً دو ساز در یک اتاق یا دو میکروفون روی پیانو)، فاصلهٔ بین دو میکروفون باید حداقل ۳ برابر فاصلهٔ هر میکروفون تا منبع خودش باشد تا نشت صدا حداقل ۹ دسی‌بل ضعیف‌تر باشد و حذف فاز شدید رخ ندهد.",
        en: "When using multiple mics simultaneously, keep the distance between mics at least 3× the distance from each mic to its source—reducing bleed enough to prevent severe comb filtering and phase hollowness.",
      },
      steps: [
        {
          title: { fa: "هم‌ترازی نمونه در DAW", en: "Zoom-in waveform alignment & polarity check" },
          detail: {
            fa: "در ضبط دو میکروفونه روی یک ساز (مثل کیک داخل/بیرون یا اسنیر بالا/پایین)، روی شکل موج زوم کن و دکمهٔ معکوس فاز (Ø) را در حالت مونو تست کن.",
            en: "For close dual-mic sources (top/bottom snare), flip polarity and check in mono until low-end punch snaps into focus.",
          },
        },
      ],
      vocab: ["Phase", "Phase Cancellation", "Comb Filtering", "Mono Compatibility"],
    },
    {
      id: "mus-ac-13",
      difficulty: "senior",
      tags: ["Polar Pattern", "Ribbon Microphone"],
      question: {
        fa: "چگونه یک خواننده و گیتاریست آکوستیک که هم‌زمان در یک اتاق می‌نوازند را با کمترین نشت صدا (Bleed) ضبط کنیم؟",
        en: "How can you record a singer playing acoustic guitar simultaneously with maximum vocal/guitar isolation?",
      },
      quickAnswer: {
        fa: "از جادوی «نقطهٔ کور ۹۰ درجه‌ای» دو میکروفون با الگوی قطبی Figure-8 (یا ریبون) استفاده کنید! نقطهٔ کور میکروفون آواز را مستقیم رو به بدنهٔ گیتار و نقطهٔ کور میکروفون گیتار را مستقیم رو به دهان خواننده نشانه بروید—تا ۲۰+ دسی‌بل ایزوله‌سازی طبیعی می‌گیرید.",
        en: "Aim the razor-deep 90° side nulls of two Figure-8 (ribbon or multi-pattern condenser) mics at each other’s source: point the vocal mic’s null straight down at the guitar, and the guitar mic’s null straight up at the mouth.",
      },
      steps: [
        {
          title: { fa: "حفظ تعادل طبیعی اتاق", en: "Keep phase coherent on remaining bleed" },
          detail: {
            fa: "نشت جزئی باقی‌مانده اگر هم‌فاز باشد طبیعی و زنده است؛ مهم این است که با زاویهٔ دقیق، گیتار آواز را در میکس خراب نکند.",
            en: "Even slight bleed sounds warm and natural as long as the mics remain phase-aligned.",
          },
        },
      ],
      vocab: ["Polar Pattern", "Ribbon Microphone", "Phase", "Condenser Microphone"],
    },
    {
      id: "mus-ac-14",
      difficulty: "senior",
      tags: ["Fletcher-Munson Curve", "Decibel (dB)"],
      question: {
        fa: "چرا میکس کردن در ولوم خیلی بلند (مثلاً ۹۵ dB) هم به گوش آسیب می‌زند و هم باعث می‌شود میکس شما در ولوم معمولی بی‌روح شود؟",
        en: "Why does mixing too loudly sabotage your mix translation (besides causing ear fatigue)?",
      },
      quickAnswer: {
        fa: "بر اساس منحنی فلچر-مانسون، در ولوم بالا گوش شما بیس و تریبل را به‌شدت تقویت‌شده و هیجان‌انگیز می‌شنود و فکر می‌کنید میکس فوق‌العاده پرحجم است! اما به محض پخش در ولوم عادی، بیس و درخشش افت می‌کنند. سطح ایده‌آل میکس اتاق خانگی حدود ۷۳ تا ۷۸ dB SPL (سطح مکالمهٔ رسا) است.",
        en: "Per the Fletcher-Munson curve, loud monitoring exaggerates bass and highs, fooling you into mixing thin. When listeners play it at normal volume, the lows and sparkle collapse. Mix mostly at 73–78 dB SPL (conversational level).",
      },
      steps: [
        {
          title: { fa: "تست کوتاه در ولوم خیلی آرام (زمزمه)", en: "The whisper-volume balance check" },
          detail: {
            fa: "هر نیم‌ساعت ولوم مانیتور را خیلی کم کن: در ولوم زمزمه فقط وکال، اسنیر و خط اصلی باید همچنان شفاف و متعادل شنیده شوند.",
            en: "Turn monitors down to a whisper periodically—if vocals and snare stay balanced there, your mix translates everywhere.",
          },
        },
      ],
      vocab: ["Fletcher-Munson Curve", "Decibel (dB)", "Reference Track", "Dynamic Range"],
    },
    {
      id: "mus-ac-15",
      difficulty: "senior",
      tags: ["RT60", "Acoustic Treatment"],
      question: {
        fa: "چرا اتاقی که بیش‌ازحد با پنل جاذب کاملاً «مرده (Over-Damped)» شده باشد، برای ضبط سازهای آکوستیک و میکس خسته‌کننده است؟",
        en: "Why is an overly 'dead' room stuffed with wall-to-wall absorption bad for recording and mixing?",
      },
      quickAnswer: {
        fa: "مغز انسان به طنین کوتاه و طبیعی عادت دارد؛ در اتاق کاملاً خفه (RT60 زیر ۰.۱۵ ثانیه، به‌خصوص اگر فقط فرکانس‌های زیر مرده باشند)، سازها بی‌روح می‌شوند و مهندس میکس بی‌اختیار ریورب و تریبل بیش‌ازحد اضافه می‌کند. استودیوی متعادل ترکیبی از جذبِ باندپهن، بیس‌ترپ و «پخش‌کننده (Diffuser)» روی دیوار پشتی است.",
        en: "Over-absorbing highs creates an unnatural, claustrophobic sound where engineers over-add reverb and brightness. A healthy control room targets a balanced ~0.25–0.35s RT60 using broadband bass traps paired with rear-wall diffusion.",
      },
      steps: [
        {
          title: { fa: "تعادل جذب در جلو و پخش در عقب", en: "Live-End / Dead-End balance" },
          detail: {
            fa: "جذب انعکاس‌های اولِ کنار و سقف + بیس‌ترپ گوشه‌ها + دیوار پشتیِ زنده یا دیفیوزر بهترین حس طبیعی را می‌سازد.",
            en: "Absorb early front/side reflections and corners while keeping subtle diffusion behind your listening chair.",
          },
        },
      ],
      vocab: ["RT60", "Acoustic Treatment", "Bass Trap", "Reverb"],
    },
  ],
};
