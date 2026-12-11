import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Music Questions Track 7/8: Mixing, EQ, Compression, Reverb & Space (15 Qs: 5 junior, 5 mid, 5 senior).
 * Consumed by: src/data/music/questions/index.ts
 */
export const mixingEqCompressionQuestions: InterviewField = {
  slug: "mixing-eq-compression-space",
  title: {
    fa: "میکس صدا: اکولایزر، کمپرسور، ریورب و عمق فضایی",
    en: "Mixing: EQ, Compression, Reverb & 3D Depth",
  },
  description: {
    fa: "حذف گل‌آلودگی با EQ کاهشی، تنظیم آستانه و اتک کمپرسور، سایدچین و فشرده‌سازی موازی، ریورب، اشباع و سازگاری مونو.",
    en: "Carving mud with subtractive EQ, dialing compressor attack/release, sidechain & parallel compression, reverb depth, saturation, and mono compatibility.",
  },
  icon: "sliders-horizontal",
  accent: "cyan",
  questions: [
    {
      id: "mus-mx-01",
      difficulty: "junior",
      tags: ["EQ (Equalization)", "High-Pass Filter", "Frequency Masking"],
      question: {
        fa: "چرا تقریباً همهٔ مهندسان میکس می‌گویند «اول با فیلتر بالاگذر (HPF) و برش (Cut) تمیزکاری کن، بعد تقویت (Boost) بزن»؟",
        en: "Why do mix engineers almost always clean up with High-Pass Filters and subtractive EQ cuts before boosting?",
      },
      quickAnswer: {
        fa: "انباشته‌شدن فرکانس‌های بمِ ناخواسته (لرزش پایه، صدای پا، رمبل زیر ۸۰–۱۰۰ Hz) در ۲۰ ترکِ غیربیس، هِدروم میکس را می‌خورد و کیک و بیس را گِل‌آلود می‌کند. حذف این زباله‌ها و برش رزونانس‌ها بدون اضافه‌کردن گِین، بلافاصله فضا و شفافیت می‌سازد.",
        en: "Sub-100 Hz rumble across 20 non-bass tracks eats headroom and buries kick and bass in mud. Carving unneeded lows and resonant peaks restores clarity before you ever add gain.",
      },
      steps: [
        {
          title: { fa: "قانون برش باریک، تقویت پهن", en: "Cut narrow, boost broad" },
          detail: {
            fa: "برای حذف سوت یا تشدید آزاردهنده Q بالا (باریک) بزن، اما برای دادن هوا یا گرما Q پایین (پهن) انتخاب کن تا صدا طبیعی بماند.",
            en: "Use a narrow Q to surgically notch harsh ringing, and a wide, gentle Q for musical tone shaping.",
          },
        },
        {
          title: { fa: "در بافت کل میکس گوش بده، نه Solo", en: "EQ in context, not solo" },
          detail: {
            fa: "گیتاری که در Solo پرحجم است ممکن است در میکس روی وکال بیفتد؛ همیشه هنگام پیچاندن EQ دکمهٔ Solo را خاموش کن.",
            en: "A soloed guitar that sounds huge often buries the lead vocal—judge every EQ move with the full mix playing.",
          },
        },
      ],
      visual: "eq-frequency-spectrum",
      vocab: ["EQ (Equalization)", "High-Pass Filter", "Parametric EQ", "Q Factor"],
    },
    {
      id: "mus-mx-02",
      difficulty: "junior",
      tags: ["Compressor", "Threshold", "Compression Ratio", "Makeup Gain"],
      question: {
        fa: "کمپرسور صدا دقیقاً چه کار می‌کند و چهار پارامتر اصلی (Threshold، Ratio، Attack/Release و Makeup Gain) چه نقشی دارند؟",
        en: "What does an audio compressor actually do, and what roles do Threshold, Ratio, Attack/Release, and Makeup Gain play?",
      },
      quickAnswer: {
        fa: "کمپرسور یک «دستِ خودکارِ ولوم» است که وقتی صدا از آستانه (Threshold) رد شود، قله‌های بلندش را به نسبت Ratio کم می‌کند و سپس Makeup Gain کل صدا را بالا می‌آورد تا بخش‌های آرام بهتر شنیده شوند و دامنهٔ دینامیکی کنترل شود.",
        en: "A compressor acts like an automatic volume fader: once audio crosses the Threshold, it attenuates peaks by the Ratio, letting Makeup Gain bring up quiet details for steady presence.",
      },
      steps: [
        {
          title: { fa: "نسبت ۴:۱ یعنی چه؟", en: "What does a 4:1 ratio mean?" },
          detail: {
            fa: "یعنی اگر سیگنال ۴ دسی‌بل از Threshold بالاتر برود، فقط ۱ دسی‌بل اجازهٔ عبور دارد و ۳ دسی‌بل کاهش (Gain Reduction) اعمال می‌شود.",
            en: "For every 4 dB the input climbs above the threshold, the output rises by only 1 dB (3 dB of gain reduction).",
          },
        },
        {
          title: { fa: "هم‌سطح‌سازی برای قضاوت صادقانه", en: "Level-match Makeup Gain to hear honestly" },
          detail: {
            fa: "گوش انسان صدای بلندتر را «بهتر» فرض می‌کند؛ Makeup Gain را دقیقاً هم‌ولوم با حالت Bypass تنظیم کن تا بفهمی واقعاً صدا بهتر شده یا فقط بلندتر!",
            en: "Human ears equate louder with better—level-match bypass vs engaged so you judge tone and punch, not volume.",
          },
        },
      ],
      visual: "audio-compression-dynamics",
      vocab: ["Compressor", "Threshold", "Compression Ratio", "Makeup Gain"],
    },
    {
      id: "mus-mx-03",
      difficulty: "junior",
      tags: ["Panning", "Stereo Width", "Mono Compatibility"],
      question: {
        fa: "اصول «پَنینگ (Panning)» چیست و کدام سازها تقریباً همیشه باید دقیقاً در مرکز (Center) بمانند؟",
        en: "What are the fundamentals of panning, and which elements almost always belong dead center?",
      },
      quickAnswer: {
        fa: "کیک، بیس، اسنیر و خوانندهٔ اصلی (Lead Vocal) ستون فقرات میکس‌اند و باید در مرکز (C) بمانند تا انرژی میکس در هر اسپیکر و کلابی متوازن باشد. گیتارها، کیبورد، پرکاشن و بک‌وکال‌ها را به چپ و راست پخش کن تا مرکز برای وکال و ضرب باز بماند.",
        en: "Kick, bass, snare, and lead vocal anchor the song’s weight and stay centered; guitars, keys, percussion, and doubles pan left and right to clear the middle and create stereo width.",
      },
      steps: [
        {
          title: { fa: "تکنیک LCR برای میکس عریض و تمیز", en: "Try LCR (Left–Center–Right) panning" },
          detail: {
            fa: "پنینگ جسورانه به ۱۰۰٪ چپ، مرکز و ۱۰۰٪ راست به‌جای پخش تصادفی در ۲۵٪ و ۴۰٪، تصویر استریوی عریض‌تر و خلوت‌تری می‌سازد.",
            en: "Committing supporting instruments hard left or right instead of cluttering 20–40% instantly widens the soundstage.",
          },
        },
      ],
      visual: "stereo-field-lufs-mastering",
      vocab: ["Panning", "Stereo Width", "Mono Compatibility"],
    },
    {
      id: "mus-mx-04",
      difficulty: "junior",
      tags: ["Reverb", "Delay", "Send / Return"],
      question: {
        fa: "تفاوت ریورب (Reverb) و دیلی (Delay) چیست و چرا آن‌ها را روی Send/Return می‌گذاریم نه مستقیماً روی ترک؟",
        en: "How do Reverb and Delay differ, and why are they usually placed on Aux Send/Return buses instead of track inserts?",
      },
      quickAnswer: {
        fa: "ریورب هزاران بازتاب درهم‌تنیدهٔ یک فضا (اتاق، سالن، پلیت) است که ساز را عقب‌تر و خیس‌تر می‌برد؛ دیلی تکرارهای مجزای زمان‌دار است که بدون گِل‌آلود کردن فضا، عمق و ریتم می‌سازد. قرار دادن آن‌ها روی Send/Return اجازه می‌دهد چند ساز در یک اتاق مشترک بنشینند و روی ریورب به‌تنهایی EQ بزنیم.",
        en: "Reverb smears dense reflections to push sounds back in a room, while Delay creates distinct rhythmic echoes without washing out clarity. Aux Sends let multiple tracks share one cohesive room and let you EQ the wet return independently.",
      },
      steps: [
        {
          title: { fa: "ترفند اَبی‌رود (Abbey Road Reverb Trick)", en: "Apply the Abbey Road reverb EQ trick" },
          detail: {
            fa: "روی ترک Return ریورب، زیر ۴۰۰–۶۰۰ Hz را با HPF و بالای ۶–۸ kHz را با LPF ببر تا ریورب گرم و شفاف باشد ولی میکس را شلوغ نکند.",
            en: "High-pass the reverb return around 500 Hz and low-pass around 7 kHz so tails glow cleanly without mud or hiss.",
          },
        },
      ],
      visual: "eq-frequency-spectrum",
      vocab: ["Reverb", "Delay", "Send / Return", "High-Pass Filter"],
    },
    {
      id: "mus-mx-05",
      difficulty: "junior",
      tags: ["Gain Staging", "Headroom", "Track & Bus"],
      question: {
        fa: "«گِین استیجینگ (Gain Staging)» در میکس دیجیتال چیست و چه هدفی دارد؟",
        en: "What is Gain Staging in a digital mix, and why does it matter even in 32-bit float DAWs?",
      },
      quickAnswer: {
        fa: "تنظیم سطح صدای هر ترک در نقطهٔ شیرین (معمولاً میانگین ‎-18 dBFS و قله حدود ‎-6 dBFS) پیش از ورود به پلاگین‌ها و باس‌ها. اگرچه موتور DAW کلیپ نمی‌کند، اما پلاگین‌های شبیه‌ساز آنالوگ در سیگنال خیلی داغ بیش‌ازحد دیستورت می‌شوند و فیدرها در ناحیهٔ دقیق خود قرار نمی‌گیرند.",
        en: "Keeping tracks near the sweet spot (~-18 dBFS RMS, peaks around -6 dBFS) through every plugin and bus keeps analog-modeled plugins behaving naturally, preserves master headroom, and leaves faders in their highest-resolution throw.",
      },
      steps: [
        {
          title: { fa: "از Clip Gain شروع کن نه فیدر", en: "Trim with Clip Gain before touching faders" },
          detail: {
            fa: "اگر ترک ضبط‌شده خیلی بلند است، با Clip Gain یا پلاگین Trim اول زنجیره سطحش را پایین بیاور تا کمپرسورها و فیدر در محدودهٔ طبیعی کار کنند.",
            en: "Pull overly hot recordings down with Clip Gain at the top of the chain so thresholds and faders stay ergonomic.",
          },
        },
      ],
      visual: "audio-compression-dynamics",
      vocab: ["Gain Staging", "Headroom", "Track & Bus", "Clipping"],
    },
    {
      id: "mus-mx-06",
      difficulty: "mid",
      tags: ["Attack & Release", "Compressor", "Transient Shaper"],
      question: {
        fa: "تنظیم «Attack» سریع در برابر Attack کُند روی درامز (مثلاً اسنیر) چه تفاوت شدیدی در حس ضرب و پانچ ایجاد می‌کند؟",
        en: "How does a fast vs slow Compressor Attack dramatically reshape the punch of a snare drum?",
      },
      quickAnswer: {
        fa: "Attack سریع (۰٫۵–۳ ms) بلافاصله روی ضربهٔ اول چوب (Transient) می‌نشیند و نوک ضربه را له می‌کند تا اسنیر نرم‌تر و عقب‌تر شود. Attack کُند (۱۵–۳۵ ms) اجازه می‌دهد ضربهٔ اول دست‌نخورده رد شود و فقط بدنهٔ بعدی را فشرده می‌کند—نتیجه اسنیری کوبنده، تیز و جلوی میکس است!",
        en: "A fast Attack (0.5–3 ms) clamps the initial stick transient, softening and pushing the snare back; a slower Attack (15–35 ms) lets the snap slip through untouched before squeezing the body—creating explosive punch.",
      },
      steps: [
        {
          title: { fa: "Release را با تمپو هم‌نفس کن", en: "Time Release to breathe with the groove" },
          detail: {
            fa: "عقربهٔ Gain Reduction باید دقیقاً پیش از ضربهٔ اسنیر بعدی به صفر برگردد؛ Release زیادی طولانی ضربهٔ بعدی را خفه می‌کند و خیلی کوتاه باعث دیستورشن می‌شود.",
            en: "Watch the gain-reduction meter return to zero right before the next hit so the groove pumps organically rather than staying pinned down.",
          },
        },
      ],
      visual: "audio-compression-dynamics",
      vocab: ["Attack & Release", "Compressor", "Transient Shaper", "Dynamic Range"],
    },
    {
      id: "mus-mx-07",
      difficulty: "mid",
      tags: ["Frequency Masking", "EQ (Equalization)", "Sidechain Compression"],
      question: {
        fa: "کیک (Kick) و بیس (Bass) در فرکانس‌های بم روی هم افتاده‌اند و میکس شُل و بی‌جان شده؛ سه راهکار دقیق مهندسی چیست؟",
        en: "Kick and Bass are fighting in the low end and turning the mix muddy—what are the three cleanest engineering fixes?",
      },
      quickAnswer: {
        fa: "۱) تقسیم قلمرو فرکانسی (مثلاً کیک روی ۵۵–۶۰ Hz بنشیند و بیس روی ۹۰–۱۱۰ Hz، یا برعکس) با EQ مکمّل؛ ۲) سایدچین کمپرسور یا داکر سریع از کیک روی بیس (۳–۵ dB افت کوتاه در لحظهٔ ضربهٔ کیک)؛ ۳) بررسی هم‌فازی و برش سابِ اضافی زیر ۳۰ Hz.",
        en: "1) Assign distinct low-end territory via complementary EQ (e.g., kick punch at 55 Hz, bass body at 100 Hz); 2) duck the bass 3–5 dB via fast Kick sidechain compression; 3) high-pass wasted sub-30 Hz rumble and check phase.",
      },
      steps: [
        {
          title: { fa: "فقط سابِ بیس را سایدچین کن (Multiband)", en: "Use multiband sidechain for invisible clarity" },
          detail: {
            fa: "در سبک‌های غیر EDM، به‌جای کم‌کردن کل بیس، فقط باند زیر ۱۲۰ Hz بیس را با کیک داک کن تا میدرنج بیس پمپ نشود ولی کیک تمیز بیرون بزند.",
            en: "In rock, pop, or jazz, duck only the bass below 120 Hz on kick hits so upper bass notes stay steady while sub mud disappears.",
          },
        },
      ],
      visual: "eq-frequency-spectrum",
      vocab: ["Frequency Masking", "Sidechain Compression", "EQ (Equalization)", "Multiband Compression"],
    },
    {
      id: "mus-mx-08",
      difficulty: "mid",
      tags: ["Parallel Compression", "Compressor", "Dynamic Range"],
      question: {
        fa: "«فشرده‌سازی موازی (Parallel / New York Compression)» چگونه هم‌زمان هم پانچ طبیعی و هم ضخامت و انرژی عظیم می‌سازد؟",
        en: "How does Parallel (New York) Compression deliver massive density and sustain without killing natural drum punch?",
      },
      quickAnswer: {
        fa: "یک کپی از باس درامز (یا وکال) را به یک Aux جدا می‌فرستیم، آن کپی را شدیداً له و فشرده می‌کنیم (نسبت ۱۰:۱ یا ۲۰:۱، کاهش ۱۲–۲۰ dB) و سپس آن سیگنالِ متراکم را به‌آرامی زیر ترکِ اصلیِ دست‌نخورده (Dry) بالا می‌آوریم. نتیجه: ترنزینت‌های زنده از ترک اصلی + بدنه و کشش پرحجم از ترک فشرده.",
        en: "You duplicate the dry drums to a parallel bus, smash the copy hard (10:1+, 15 dB reduction), and blend it quietly underneath the untouched original—combining crisp natural transients with thick, sustained weight.",
      },
      steps: [
        {
          title: { fa: "مراقب هم‌فازی (Delay Compensation) باش", en: "Verify plugin delay compensation on the bus" },
          detail: {
            fa: "اگر پلاگین موازی تاخیر ایجاد کند و DAW جبرانش نکند، ترکیب Dry و Wet دچار فیلتر شانه‌ای و توخالی‌شدن صدا می‌شود.",
            en: "Ensure automatic delay compensation is active—even 1 ms of latency mismatch between dry and crushed copies creates hollow comb filtering.",
          },
        },
      ],
      visual: "audio-compression-dynamics",
      vocab: ["Parallel Compression", "Compressor", "Dynamic Range", "Track & Bus"],
    },
    {
      id: "mus-mx-09",
      difficulty: "mid",
      tags: ["De-Esser", "Noise Gate", "Saturation"],
      question: {
        fa: "نقش سه ابزار «دی‌اسر (De-Esser)»، «نویز گیت (Noise Gate)» و «اشباع (Saturation)» در زنجیرهٔ وکال و درامز چیست؟",
        en: "What exact problems do a De-Esser, a Noise Gate, and Saturation solve in modern vocal and drum chains?",
      },
      quickAnswer: {
        fa: "دی‌اسر کمپرسورِ حساس به فرکانس ۵–۹ kHz است که صدای تیز «س» و «ش» وکال را بدون کدر کردن کل صدا رام می‌کند؛ نویز گیت سکوت بین ضربه‌ها (مثلاً نشت سنج در میکروفن تام) را می‌بندد؛ و اشباع با افزودن هارمونیک‌های گرم، صدا را پرحجم‌تر و در اسپیکرهای کوچک گوشی شنیدنی‌تر می‌کند.",
        en: "A De-Esser tames piercing 5–9 kHz vocal sibilance without dulling the whole voice; a Noise Gate mutes quiet bleed between drum hits; Saturation adds warm harmonics that thicken tone and help bass translate on phone speakers.",
      },
      steps: [
        {
          title: { fa: "اشباع ملایم، کمپرسورِ نامرئی", en: "Subtle saturation acts like invisible peak control" },
          detail: {
            fa: "اشباع نوار یا لامپ، قله‌های تیز لحظه‌ای را نرم گرد می‌کند (Soft Clipping) و به تو اجازه می‌دهد بدون خفگی، صدای میکس را بلندتر حس کنی.",
            en: "Tape or tube saturation softly rounds sharp micro-peaks, adding perceived loudness and analog glue without heavy compression pumping.",
          },
        },
      ],
      visual: "harmonic-overtones-timbre",
      vocab: ["De-Esser", "Noise Gate", "Saturation", "Harmonic Series"],
    },
    {
      id: "mus-mx-10",
      difficulty: "mid",
      tags: ["Fletcher-Munson Curve", "Reference Track", "EQ (Equalization)"],
      question: {
        fa: "«منحنی فلچر-مانسون (Equal-Loudness Contour)» چطور گوش مهندس میکس را فریب می‌دهد و چرا Reference Track حیاتی است؟",
        en: "How does the Fletcher-Munson equal-loudness curve trick mix engineers, and why is a level-matched Reference Track indispensable?",
      },
      quickAnswer: {
        fa: "گوش انسان در ولوم پایین نسبت به بم (زیر ۱۰۰ Hz) و زیر (بالای ۸ kHz) کم‌حساس‌تر است و میدرنج (۲–۵ kHz) را بلندتر می‌شنود. اگر در ولوم خیلی پایین میکس کنی ممکن است بیس را بیش‌ازحد زیاد کنی، و در ولوم خیلی بالا بیس کم بیاوری! مقایسهٔ مداوم با یک Reference Track هم‌ولوم، گوش را در عرض ۲ ثانیه کالیبره می‌کند.",
        en: "Human hearing drops off in the lows and highs at quiet volumes and flattens out around 75–85 dB SPL—mixing too quietly tricks you into over-boosting bass. Flipping to a level-matched Reference Track recalibrates your ears in seconds.",
      },
      steps: [
        {
          title: { fa: "بخش عمدهٔ میکس را در ۷۵–۸۰ dB SPL انجام بده", en: "Monitor mostly at conversational ~78 dB SPL" },
          detail: {
            fa: "ولوم مکالمهٔ راحت جلوی خستگی شنوایی (Ear Fatigue) را می‌گیرد؛ فقط هر ۳۰ دقیقه چند ثانیه در ولوم خیلی آرام (برای بالانس وکال) و کمی بلندتر (برای چک ساب) تست کن.",
            en: "Moderate monitoring prevents ear fatigue—briefly check very quiet for vocal balance and slightly louder for sub-bass weight.",
          },
        },
      ],
      visual: "eq-frequency-spectrum",
      vocab: ["Fletcher-Munson Curve", "Reference Track", "EQ (Equalization)", "Decibel (dB)"],
    },
    {
      id: "mus-mx-11",
      difficulty: "senior",
      tags: ["Mono Compatibility", "Phase Correlation", "Stereo Width"],
      question: {
        fa: "وقتی میکس را روی دکمهٔ «Mono» می‌گذاری، ناگهان گیتارِ پهن یا پد استریو ۵۰٪ محو و توخالی می‌شود؛ دلیل فیزیکی و راه‌حل چیست؟",
        en: "When you collapse your mix to Mono, your wide stereo guitars or synth pads suddenly drop 50% and turn hollow—what happened and how do you fix it?",
      },
      quickAnswer: {
        fa: "لغو فاز (Phase Cancellation)! پلاگین‌های Stereo Widener، تاخیر Haas زیر ۲۰ ms یا میکروفن‌گذاری هم‌زمانِ ناهم‌فاز باعث می‌شوند کانال چپ و راست مخالف هم حرکت کنند (Phase Correlation منفی). وقتی در موبایل، کلاب یا اسپیکر بلوتوثی به مونو جمع شوند، همدیگر را خنثی می‌کنند.",
        en: "Phase cancellation: aggressive stereo wideners, Haas delays, or out-of-phase dual mics push L and R opposite each other (negative Phase Correlation). When summed to mono on phones or club PAs, opposing waves cancel out.",
      },
      steps: [
        {
          title: { fa: "بجای Widener مصنوعی، دوبلهٔ واقعی بگیر", en: "Replace artificial wideners with real double-tracking" },
          detail: {
            fa: "دو اجرای واقعی مجزا از یک گیتار (یکی چپ، یکی راست) چون شکل‌موج‌های متفاوتی دارند، هم عرض استریوی طبیعی می‌سازند و هم در مونو هرگز خنثی نمی‌شوند.",
            en: "Two distinct performances panned hard L/R produce huge natural width with zero comb filtering when summed to mono.",
          },
        },
        {
          title: { fa: "سنجش همبستگی فاز (۰ تا +۱)", en: "Keep the Phase Correlation meter above 0" },
          detail: {
            fa: "سنجشگر Phase Correlation در کل آهنگ (به‌ویژه در فرکانس‌های زیر ۲۰۰ Hz) باید در ناحیهٔ سبز بین ‎+0.3 تا ‎+1 بماند.",
            en: "Ensure your correlation meter stays safely in the positive green zone (+0.3 to +1), and mono-sum everything below 120 Hz.",
          },
        },
      ],
      visual: "stereo-field-lufs-mastering",
      vocab: ["Mono Compatibility", "Phase Correlation", "Stereo Width", "Phase Cancellation"],
    },
    {
      id: "mus-mx-12",
      difficulty: "senior",
      tags: ["Reverb", "Pre-Delay", "Sidechain Compression"],
      question: {
        fa: "چطور به یک وکال پاپ یا بالاد، ریوربِ عظیم و سینمایی بدهیم بدون اینکه خواننده عقب برود یا کلماتش نامفهوم شود؟",
        en: "How do you give a lead vocal a huge, lush reverb tail without pushing the singer back or washing out lyric clarity?",
      },
      quickAnswer: {
        fa: "با ترکیب دو تکنیک حرفه‌ای: ۱) افزایش «Pre-Delay» ریورب (۴۰ تا ۱۰۰ ms، ترجیحاً هم‌گام با نت ۱/۳۲ یا ۱/۱۶ تمپو) تا صدای خشک وکال لحظه‌ای جلوتر و واضح به گوش برسد و بعد هالهٔ فضا باز شود؛ ۲) داک کردن (Sidechain) خودِ کانال ریورب با سیگنال خشک وکال تا وقتی خواننده می‌خواند ریورب آرام باشد و در مکث بین جمله‌ها شکوفا شود.",
        en: "Combine two pro tricks: 1) add 40–100 ms of Pre-Delay so the dry vocal hits upfront before the room blooms; 2) sidechain-compress the wet reverb return from the dry vocal so the tail ducks during words and swells cleanly in the gaps.",
      },
      steps: [
        {
          title: { fa: "تکمیل با Slapback Delay کوتاه", en: "Layer a tight Slapback Delay underneath" },
          detail: {
            fa: "یک دیلی تک‌تکرار ۸۰–۱۲۰ ms بدون فیدبک، به وکال ضخامت و فضای سه‌بعدی می‌دهد بی‌آنکه دمِ شلوغ ریورب تولید کند.",
            en: "A subtle 90 ms mono slapback delay adds front-row dimension without cluttering the sustain tail.",
          },
        },
      ],
      visual: "audio-compression-dynamics",
      vocab: ["Reverb", "Delay", "Sidechain Compression", "Send / Return"],
    },
    {
      id: "mus-mx-13",
      difficulty: "senior",
      tags: ["Track & Bus", "Compressor", "Dynamic Range"],
      question: {
        fa: "«میکس از بالا به پایین (Top-Down Mixing)» و «باس کمپرسور (Mix Bus Glue)» چیست و چه ریسکی برای تازه‌کارها دارد؟",
        en: "What are Top-Down Mixing and Mix Bus Glue compression, and what trap catches beginners off guard?",
      },
      quickAnswer: {
        fa: "در Top-Down Mixing پیش از پردازش تک‌تک ترک‌ها، یک باس کمپرسور ملایم (نسبت ۲:۱، Attack کُند ۳۰ ms، کاهش فقط ۱–۲ dB) و یک EQ موزیکال روی Master Bus می‌گذاری و «به داخل آن» میکس می‌کنی تا سازها به هم چفت شوند. ریسک اصلی: اگر باس را زیادی فشرده کنی، هر تغییر کوچک در کیک، ولوم وکال و کل میکس را پمپ و ناپایدار می‌کند.",
        en: "Top-Down Mixing places gentle glue compression (2:1, 30 ms attack, 1–2 dB GR) and broad EQ on the mix bus early so every individual move reacts cohesively. Over-driving it causes kick hits to audibly pump the vocal.",
      },
      steps: [
        {
          title: { fa: "فیلتر داخلی Sidechain روی Mix Bus", en: "Engage the compressor’s internal Sidechain HPF" },
          detail: {
            fa: "روشن کردن فیلتر بالاگذر سایدچین روی ۸۰–۱۰۰ Hz در کمپرسور مستر باعث می‌شود ضربه‌های ساب‌بیس بی‌دلیل کمپرسور را تحریک و کل میکس را خفه نکنند.",
            en: "Setting the bus compressor’s internal sidechain HPF to 90 Hz keeps sub-bass energy from triggering unwanted pumping.",
          },
        },
      ],
      visual: "audio-compression-dynamics",
      vocab: ["Track & Bus", "Compressor", "Attack & Release", "High-Pass Filter"],
    },
    {
      id: "mus-mx-14",
      difficulty: "senior",
      tags: ["Parametric EQ", "Frequency Masking", "Dynamic Range"],
      question: {
        fa: "چه زمانی به‌جای EQ معمولی باید از «Dynamic EQ (اکولایزر دینامیک)» استفاده کرد؟",
        en: "When should you reach for a Dynamic EQ instead of a standard static Parametric EQ?",
      },
      quickAnswer: {
        fa: "وقتی یک مشکل فرکانسی فقط در بخش‌هایی از اجرا اتفاق می‌افتد—مثلاً خواننده فقط در نت‌های اوج کورس در ۳ kHz جیغ می‌زند یا بیس فقط روی یک نت خاص در ۱۳۰ Hz بوم می‌کند. EQ ثابت کل آهنگ را توخالی می‌کند، اما Dynamic EQ مثل ترکیب EQ و کمپرسور، فقط در لحظهٔ عبور آن باند از آستانه برش می‌زند.",
        en: "When a frequency issue is intermittent—like a vocal turning harsh at 3 kHz only on belted chorus notes or one boomy bass note at 130 Hz. Static EQ thins the entire performance; Dynamic EQ attenuates that band only when it flares up.",
      },
      steps: [
        {
          title: { fa: "سایدچین Dynamic EQ بین وکال و گیتار/کیبورد", en: "Sidechain Dynamic EQ to carve pockets for vocals" },
          detail: {
            fa: "یک باند Dynamic EQ روی ۲–۴ kHz باس سازها بگذار و سایدچینش را به وکال بده: هر وقت خواننده می‌خواند، سازها ۲ dB کنار می‌روند و در سکوت دوباره پرحجم می‌شوند.",
            en: "Key a 2–4 kHz dynamic dip on the instrument bus from the lead vocal so backing parts yield cleanly only while the singer sings.",
          },
        },
      ],
      visual: "eq-frequency-spectrum",
      vocab: ["Parametric EQ", "Frequency Masking", "Compressor", "Threshold"],
    },
    {
      id: "mus-mx-15",
      difficulty: "senior",
      tags: ["Automation", "Dynamic Range", "Mix Translation"],
      question: {
        fa: "چرا میکس‌های درجهٔ یک جهانی حتی پس از کمپرسور و EQ عالی، هنوز ده‌ها ساعت «اتومیشن (Automation)» دارند؟",
        en: "Why do top-tier commercial mixes still spend hours on detailed Automation even after great EQ and compression?",
      },
      quickAnswer: {
        fa: "کمپرسور فقط به ولوم واکنش نشان می‌دهد نه به احساس موسیقی! با اتومیشن دستی (Ride کردن ولوم وکال کلمه‌به‌کلمه، باز کردن عرض استریو و +۱ dB بالا آوردن کورس، یا افزایش ریورب فقط روی آخرین کلمهٔ ورس)، میکس نفس می‌کشد، کنتراست احساسی می‌سازد و توجه شنونده را مثل کارگردان سینما هدایت می‌کند.",
        en: "Compressors react to physics, not emotion. Automating vocal syllables, nudging the chorus up +1 dB and wider, or throwing delay only on final phrase words gives a mix dramatic contrast and storytelling motion.",
      },
      steps: [
        {
          title: { fa: "کنتراست ورس و کورس (Micro & Macro Dynamics)", en: "Sculpt Verse-to-Chorus macro dynamics" },
          detail: {
            fa: "به‌جای اینکه کل آهنگ با شدت ۱۰۰٪ باشد، ورس را کمی باریک‌تر و آرام‌تر اتومیت کن تا لحظهٔ انفجار کورس واقعاً بزرگ‌تر و هیجان‌انگیزتر حس شود.",
            en: "Pull verses slightly narrower and ~1 dB gentler so the chorus feels noticeably taller and wider when it hits.",
          },
        },
      ],
      visual: "stereo-field-lufs-mastering",
      vocab: ["Automation", "Dynamic Range", "Stereo Width", "Reference Track"],
    },
  ],
};
