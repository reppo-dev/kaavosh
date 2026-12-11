import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Music Glossary Part 6/6: Mastering & Loudness (18) + Live Sound & Music Rights (18) = 36 terms.
 * Consumed by: src/data/music/glossary/index.ts
 */
export const musicTermsMasteringLive: GlossaryTerm[] = [
  {
    term: "Mastering",
    fa: "مسترینگ (پرداخت نهایی و آماده‌سازی انتشار)",
    category: "mastering-loudness",
    definition: {
      fa: "آخرین مرحلهٔ فنی و شنیداری پس از میکس: بررسی تعادل فرکانسی با گوش تازه، یکسان‌سازی بلندی و حس قطعات یک آلبوم، تنظیم LUFS و ترجمهٔ بی‌نقص روی موبایل، هدفون، خودرو و کلاب.",
      en: "The final quality-control stage after mixing—balancing tonal translation across all speakers, setting streaming loudness, sequencing albums, and prepping release masters.",
    },
    analogy: {
      fa: "مثل مرحلهٔ رنگ‌آمیزی نهایی (Color Grading) و ویراستاری چاپ پیش از اکران فیلم.",
      en: "Like final film color grading and print proofing before releasing a movie worldwide.",
    },
    inConversation: {
      fa: "«مسترینگ جادوی تعمیر میکسِ خراب نیست؛ جلای ۱۰ درصد آخر روی یک میکس تمیز است.»",
      en: "“Mastering can’t fix a muddy mix—it’s the final 5% polish and translation check.”",
    },
    related: ["Headroom", "Limiter", "LUFS", "Reference Track"],
  },
  {
    term: "Limiter",
    fa: "لیمیتر (محدودکنندهٔ سقف صدا)",
    category: "mastering-loudness",
    definition: {
      fa: "کمپرسوری با نسبت بسیار بالا (۱۰:۱ تا ∞:۱) و سرعت لحظه‌ای (Brickwall) که در انتهای زنجیرهٔ مسترینگ قرار می‌گیرد تا بلندی ادراکی قطعه را بالا ببرد بدون آنکه هیچ قله‌ای از سقف (مثلاً ۱- dBTP) عبور کند.",
      en: "An ultra-fast, high-ratio brickwall compressor placed last in mastering to maximize loudness while strictly preventing peaks from exceeding a ceiling (e.g., -1 dBTP).",
    },
    analogy: {
      fa: "مثل سقفِ بتنیِ نامرئی که اجازه نمی‌دهد حتی یک قلهٔ صدا سرش را بالا بیاورد و کلیپ شود.",
      en: "Like an unbreakable ceiling beam stopping every stray audio peak before distortion occurs.",
    },
    inConversation: {
      fa: "«اگر لیمیتر بیش از ۳ تا ۴ دسی‌بل دائماً صدا را له می‌کند، یعنی باید به میکس برگردی و بیس را مرتب کنی.»",
      en: "“If your mastering limiter is crushing more than 4 dB constantly, go back and tighten the mix’s low end.”",
    },
    related: ["True Peak (dBTP)", "Compression Ratio", "Mastering", "LUFS"],
  },
  {
    term: "True Peak (dBTP)",
    fa: "قلهٔ واقعی بین‌نمونه‌ای (dBTP)",
    category: "mastering-loudness",
    definition: {
      fa: "حداکثر سطح موج آنالوگی که پس از تبدیل دیجیتال به آنالوگ (یا فشرده‌سازی MP3/AAC در اسپاتیفای) بین دو نمونهٔ دیجیتال شکل می‌گیرد؛ تنظیم سقف روی ۱.۰- dBTP از اعوجاج پلتفرم‌ها جلوگیری می‌کند.",
      en: "The actual peak level reconstructed between digital samples during D/A conversion or MP3/AAC encoding; setting a -1.0 dBTP ceiling prevents streaming distortion.",
    },
    analogy: {
      fa: "مثل قوسِ واقعی یک پل بین دو پایه: شاید خود پایه‌ها زیر سقف باشند، اما قوس وسطشان از سقف رد شود.",
      en: "Like an arch peaking higher between two measured fence posts—oversampling catches those hidden spikes.",
    },
    inConversation: {
      fa: "«برای انتشار روی اسپاتیفای و اپل موزیک، سقف لیمیتر را روی ۱- dBTP بگذار تا انکودر AAC کلیپ نکند.»",
      en: "“Always set your mastering limiter’s True Peak ceiling to -1.0 dBTP for clean streaming codecs.”",
    },
    spotlight: "niche",
    related: ["Limiter", "Clipping", "LUFS", "Loudness Normalization"],
  },
  {
    term: "LUFS",
    fa: "لافس (واحد بلندی ادراکی استاندارد)",
    category: "mastering-loudness",
    definition: {
      fa: "مخفف Loudness Units relative to Full Scale؛ استاندارد جهانی اندازه‌گیری «بلندی واقعیِ احساس‌شده توسط گوش انسان» (و نه فقط قلهٔ لحظه‌ای) که پلتفرم‌های استریم، تلویزیون و پادکست بر مبنای آن کار می‌کنند.",
      en: "Loudness Units relative to Full Scale—the international standard measuring perceived human loudness across a track, used by Spotify, Apple Music, YouTube, and podcasts.",
    },
    analogy: {
      fa: "اگر dBFS قدِ بلندترین موج باشد، LUFS میانگینِ حسِ گرما و قدرتِ کل قطعه در گوش شنونده است.",
      en: "Peak dBFS measures a single tall spike; LUFS measures how loud the track actually feels to human ears.",
    },
    inConversation: {
      fa: "«پادکست‌های استریو معمولاً روی ۱۶- LUFS و موسیقی تجاری مدرن بین ۸- تا ۱۴- LUFS مستر می‌شوند.»",
      en: "“Don’t obsess over hitting exactly -14 LUFS—focus on clean punch and healthy dynamics.”",
    },
    spotlight: "niche",
    related: ["Loudness Normalization", "True Peak (dBTP)", "Loudness War", "Mastering"],
  },
  {
    term: "Loudness Normalization",
    fa: "هم‌ترازی خودکار بلندی در استریم",
    category: "mastering-loudness",
    definition: {
      fa: "سازوکار پلتفرم‌هایی مثل Spotify (-14 LUFS)، Apple Music (-16 LUFS) و YouTube (-14 LUFS) که ولوم آهنگ‌های بیش‌ازحد فشرده را خودکار پایین می‌آورند تا شنونده مجبور نباشد بین هر دو آهنگ ولوم را عوض کند.",
      en: "Streaming platforms automatically turning overly loud tracks down to a shared target (-14 to -16 LUFS) so playlists play smoothly without volume jumps.",
    },
    analogy: {
      fa: "مثل مدیر سالنی که میکروفونِ هر سخنرانی را که فریاد می‌زند کم می‌کند تا همه هم‌سطح و باکیفیت شنیده شوند.",
      en: "Like an automatic volume referee turning down shouting tracks so dynamic mixes actually sound bigger.",
    },
    inConversation: {
      fa: "«به‌لطف هم‌ترازی بلندی، اگر میکس را له نکنی، در اسپاتیفای پانچ‌دارتر و بازتر از رقبای بیش‌فشرده شنیده می‌شود.»",
      en: "“With loudness normalization active, squashing your mix to death only sacrifices punch for zero volume gain.”",
    },
    related: ["LUFS", "Loudness War", "True Peak (dBTP)", "Dynamic Range"],
  },
  {
    term: "Loudness War",
    fa: "جنگ بلندی صدا",
    category: "mastering-loudness",
    definition: {
      fa: "رقابت تاریخی دههٔ ۱۹۹۰ و ۲۰۰۰ میلادی میان ناشران برای ساختن «بلندترین سی‌دی ممکن» با فشار بی‌رحمانه روی لیمیترها—که به قیمت از بین رفتن داینامیک، خستگی گوش و دیستورشن تمام شد.",
      en: "The 1990s–2000s industry race to master CDs louder than competitors by crushing dynamic range—causing ear fatigue and lifeless distortion.",
    },
    analogy: {
      fa: "مثل مسابقهٔ نوشتنِ کل کتاب با حروف بزرگ و پررنگ (ALL CAPS)—در نهایت هیچ کلمه‌ای دیگر تأکید ندارد.",
      en: "Like shouting every single word of a song in ALL CAPS until nothing feels exciting anymore.",
    },
    inConversation: {
      fa: "«هم‌ترازی بلندی در پلتفرم‌های استریم سرانجام به افراط‌های جنگ بلندی پایان داد.»",
      en: "“Streaming normalization finally ended the worst casualties of the 2000s loudness war.”",
    },
    related: ["Loudness Normalization", "Dynamic Range", "Crest Factor", "Fletcher-Munson Curve"],
  },
  {
    term: "Stereo Width",
    fa: "پهنای استریو (گستردگی چپ تا راست)",
    category: "mastering-loudness",
    definition: {
      fa: "میزانِ گستردگی تصویری صدا در فضای افقی میان اسپیکر چپ و راست؛ راز یک میکسِ واقعاً پهن این است که کیک، بیس و وکال اصلی در مرکز محکم بمانند تا سازهای کناری پهن‌تر حس شوند.",
      en: "The perceived horizontal spread of sound between left and right speakers—created most effectively by contrasting narrow center elements against wide side layers.",
    },
    analogy: {
      fa: "مثل یک خیابان پهن که فقط وقتی وسطش ستون مرکزی محکم دارد، وسعت دو طرفش به چشم می‌آید.",
      en: "Like contrast in design—if every single instrument is stretched wide, nothing actually sounds wide.",
    },
    inConversation: {
      fa: "«اگر همهٔ ترک‌ها را استریو و پهن کنی، میکس نامتمرکز می‌شود؛ ورس را جمع‌تر و کورس را پهن‌تر ببند.»",
      en: "“Keep the verse narrower so the chorus explodes in stereo width when the double-tracked guitars enter.”",
    },
    related: ["Panning", "Mid/Side Processing", "Mono Compatibility", "Unison & Detune"],
  },
  {
    term: "Panning",
    fa: "پن کردن (مکان‌یابی چپ و راست)",
    category: "mastering-loudness",
    definition: {
      fa: "تعیین جایگاه هر ساز بین کانال چپ، مرکز و راست در تصویر استریو تا سازهای هم‌محدوده (مثل دو گیتار ریتم یا پیانو و سینت) از هم جدا شوند و روی هم نیفتند.",
      en: "Positioning each sound anywhere from hard left through center to hard right in the stereo field to separate competing instruments effortlessly.",
    },
    analogy: {
      fa: "مثل چیدن نوازندگان روی صحنهٔ کنسرت تا هر کس فضای اختصاصی خودش را داشته باشد.",
      en: "Like placing musicians across a concert stage instead of stacking all ten players on the same chair.",
    },
    inConversation: {
      fa: "«دو برداشت مجزای گیتار ریتم را صددرصد چپ و راست پن کن تا وسط تصویر برای آواز کاملاً باز بماند.»",
      en: "“Pan two separate rhythm-guitar takes hard left and right to open a wide corridor for the lead vocal.”",
    },
    related: ["Stereo Width", "Frequency Masking", "Mid/Side Processing", "Mono Compatibility"],
  },
  {
    term: "Mid/Side Processing",
    fa: "پردازش میانه و کناره‌ها (M/S)",
    category: "mastering-loudness",
    definition: {
      fa: "تفکیک سیگنال استریو به دو بخش: Mid (صداهای مشترک مرکز مثل وکال، کیک، بیس) و Side (اختلاف چپ و راست مثل ریورب و گیتارهای کناری) برای EQ یا کمپرس مستقل هر کدام.",
      en: "Splitting a stereo signal into Mid (center-panned content: vocals, kick, bass) and Side (stereo difference: wide guitars, reverbs) to EQ or shape each independently.",
    },
    analogy: {
      fa: "مثل توانایی تنظیم نورِ سوژهٔ وسط عکس، کاملاً جدا از رنگ و کنتراست پس‌زمینهٔ دو طرف قاب.",
      en: "Like sharpening the portrait subject in the center while adding airy glow strictly to the edges.",
    },
    inConversation: {
      fa: "«در مسترینگ معمولاً با M/S EQ فرکانس‌های زیر ۱۰۰ هرتز کانال Side را می‌بُرند تا بیس متمرکز و محکم بماند.»",
      en: "“High-pass the Side channel below 100 Hz with Mid/Side EQ to lock your sub-bass dead center.”",
    },
    spotlight: "niche",
    related: ["Stereo Width", "Mono Compatibility", "Panning", "Mastering"],
  },
  {
    term: "Mono Compatibility",
    fa: "سازگاری مونو (سلامت در تک‌کاناله)",
    category: "mastering-loudness",
    definition: {
      fa: "اطمینان از اینکه وقتی کانال چپ و راست در یک بلندگوی تکی (اسپیکر بلوتوث، تلفن همراه، سیستم کلاب یا فروشگاه) جمع شوند، هیچ ساز یا وکالی بر اثر حذف فاز ناپدید نشود.",
      en: "Ensuring a stereo mix still sounds balanced and punchy when summed to a single mono speaker (phones, Bluetooth speakers, club PAs) without phase loss.",
    },
    analogy: {
      fa: "مثل چک کردنِ یک پوستر رنگی در حالت سیاه‌وسفید: اگر هنوز خوانا و پرکنتراست است، طراحی‌اش بی‌نقص است.",
      en: "Like checking a color graphic in grayscale—if the contrast holds up in mono, it will crush in stereo.",
    },
    inConversation: {
      fa: "«حداقل ۲۰ درصد زمان میکس را روی حالت مونو کار کن تا مشکلات تداخل فاز و بالانس ولوم را سریع بفهمی.»",
      en: "“Toggle your master bus to mono regularly so you catch phase-canceling stereo wideners early.”",
    },
    related: ["Phase Cancellation", "Phase Correlation", "Mid/Side Processing", "Stereo Width"],
  },
  {
    term: "Phase Correlation",
    fa: "همبستگی فاز (متر ۱- تا ۱+)",
    category: "mastering-loudness",
    definition: {
      fa: "نشانگر سنجش هماهنگی کانال چپ و راست: ۱+ یعنی کاملاً مونو و هم‌فاز، بین ۰ تا ۱+ یعنی استریوی سالم و پهن، و اعداد منفی (سمت ۱-) هشدار جدی حذف فاز هنگام پخش مونو هستند.",
      en: "A stereo meter reading from +1 (pure mono) through 0 (very wide) to -1 (inverted out-of-phase)—staying safely above 0 ensures clean mono translation.",
    },
    analogy: {
      fa: "مثل دماسنج سلامتِ استریو: تا عقربه در بخش سبزِ بالای صفر است خیال مهندس مسترینگ راحت است.",
      en: "Like a stereo health gauge—dips into negative red numbers warn that sounds will vanish on mono speakers.",
    },
    inConversation: {
      fa: "«سینت پد در کورس متر همبستگی فاز را به محدودهٔ قرمز منفی می‌برد؛ از پلاگین وایدنر کمی کم کن.»",
      en: "“Watch the phase correlation meter—if it swings below zero, rein in your stereo widening plugin.”",
    },
    spotlight: "niche",
    related: ["Phase Cancellation", "Mono Compatibility", "Phase", "Stereo Width"],
  },
  {
    term: "Dithering",
    fa: "دیترینگ (نویز هوشمندِ کاهش بیت)",
    category: "mastering-loudness",
    definition: {
      fa: "اضافه کردنِ مقدار فوق‌العاده ناچیز و کنترل‌شدهٔ نویزِ تصادفی هنگام کاهش عمق بیت از ۲۴ به ۱۶ بیت (مثلاً برای CD) تا اعوجاج پله‌ایِ کوانتیزاسیون در محوشدن‌های آرام حذف شود.",
      en: "Adding ultra-low-level shaped noise once when reducing audio from 24-bit down to 16-bit (e.g., CD) to replace harsh quantization distortion with smooth silence.",
    },
    analogy: {
      fa: "مثل افزودن بافتِ بسیار ریز روی گرادیانِ یک عکس کم‌رنگ تا خطوط پله‌پله و نواری (Banding) ناپدید شوند.",
      en: "Like subtle film grain smoothing out ugly color banding in a dark gradient fade.",
    },
    inConversation: {
      fa: "«دیترینگ را فقط یک‌بار و دقیقاً در آخرین خروجی ۱۶ بیتی روشن کن؛ برای فایل ۲۴ بیتی نیازی نیست.»",
      en: "“Apply dithering only once as the very final step when exporting a 16-bit master.”",
    },
    spotlight: "niche",
    related: ["Bit Depth", "Mastering", "Signal-to-Noise Ratio", "DDP Image"],
  },
  {
    term: "Reference Track",
    fa: "ترک مرجع (رفرنس میکس و مستر)",
    category: "mastering-loudness",
    definition: {
      fa: "یک قطعهٔ حرفه‌ای و منتشرشده در همان سبک که داخل DAW می‌آورید و هم‌ولوم با پروژهٔ خودتان مدام مقایسه (A/B) می‌کنید تا گوش‌تان دچار خطای تطبیق و خستگی نشود.",
      en: "A professionally released song in your genre loaded into your DAW and level-matched for constant A/B comparison so your ears stay objective.",
    },
    analogy: {
      fa: "مثل قطب‌نما در مه: وقتی بعد از ۳ ساعت میکس دیگر نمی‌فهمی بیست زیاد است یا کم، ترک مرجع در دو ثانیه حقیقت را می‌گوید.",
      en: "Like a compass in fog—instantly revealing whether your low end is boomy or your vocals are too dark.",
    },
    inConversation: {
      fa: "«هیچ ترفند میکسی به‌اندازهٔ گوش دادن هر ۲۰ دقیقه به یک ترک مرجعِ هم‌ولوم کارتان را جلو نمی‌اندازد.»",
      en: "“Always level-match your reference track to your mix so loudness doesn’t fool your judgment.”",
    },
    related: ["Mastering", "Fletcher-Munson Curve", "LUFS", "EQ (Equalization)"],
  },
  {
    term: "Multiband Compression",
    fa: "کمپرسور چندبانده (مالتی‌بند)",
    category: "mastering-loudness",
    definition: {
      fa: "تقسیم طیف صدا به چند بازهٔ فرکانسی مجزا (بم، میانی‌بم، میانی‌زیر، زیر) و اعمال کمپرسور مستقل روی هر باند؛ مثلاً مهار کردن گاه‌وبیگاه بیسِ شلوغ بدون آنکه درخشش وکال تحت تأثیر قرار بگیرد.",
      en: "Splitting audio into separate frequency bands with independent compressors—letting you tame boomy bass spikes without pulling down vocal highs.",
    },
    analogy: {
      fa: "مثل داشتن چهار نگهبان جداگانه برای چهار طبقهٔ ساختمان به‌جای آنکه با شلوغ شدن همکف، کل برج را ببندی.",
      en: "Like four separate speed governors—only slowing down the muddy 200 Hz band when it flares up.",
    },
    inConversation: {
      fa: "«یک کمپرسور چندباندهٔ ملایم روی محدودهٔ ۱۵۰–۳۰۰ هرتز می‌تواند تغییر نت‌های بم گیتار آکوستیک را رام کند.»",
      en: "“Use gentle multiband compression around 200 Hz to catch palm-muted guitar chugs cleanly.”",
    },
    spotlight: "niche",
    related: ["Compressor", "Mastering", "EQ (Equalization)", "Crossover"],
  },
  {
    term: "Crest Factor",
    fa: "ضریب قله (کرست فکتور)",
    category: "mastering-loudness",
    definition: {
      fa: "تفاوت (به دسی‌بل) بین بلندترین قلهٔ لحظه‌ای (Peak) و میانگین انرژی (RMS) یک قطعه؛ عدد بالاتر (۱۰–۱۴ dB) یعنی میکس پرپانچ و زنده است و عدد خیلی پایین (۴–۵ dB) یعنی صدا بیش‌ازحد له شده.",
      en: "The dB ratio between instantaneous peak level and average RMS loudness—healthy values (8–14 dB) preserve crisp drum impact and openness.",
    },
    analogy: {
      fa: "مثل ارتفاع قله‌های کوه نسبت به دشت: اگر کل کوه را بولدوزر صاف کند، چشم‌انداز بی‌روح می‌شود.",
      en: "Like mountain peaks rising above a plateau—flatten them completely and the music loses bounce.",
    },
    inConversation: {
      fa: "«با نگاه به کرست فکتور فوری می‌فهمی آیا لیمیتر ضربهٔ درام‌هایت را نابود کرده یا هنوز نفس می‌کشند.»",
      en: "“Check your crest factor alongside LUFS to ensure your master still hits with real punch.”",
    },
    spotlight: "niche",
    related: ["Dynamic Range", "Loudness War", "LUFS", "Limiter"],
  },
  {
    term: "Linear-Phase EQ",
    fa: "اکولایزر فازخطی",
    category: "mastering-loudness",
    definition: {
      fa: "اکولایزرِ دیجیتالِ تخصصی که برخلاف EQهای معمولی تغییر فاز میان فرکانس‌ها ایجاد نمی‌کند (مناسب برای مسترینگ و پردازش موازی)، اما در عوض کمی تأخیر و پیش‌زنگ (Pre-Ringing) در فرکانس‌های بم دارد.",
      en: "A specialized DSP equalizer that preserves phase alignment across frequencies—great for mastering or parallel chains, at the cost of latency and potential bass pre-ringing.",
    },
    analogy: {
      fa: "مثل صفِ منظمی که همهٔ فرکانس‌ها دقیقاً هم‌زمان از خط پایان رد می‌شوند بدون جلو و عقب افتادن.",
      en: "Like keeping every frequency marching strictly in step, though heavy low cuts can introduce a faint pre-echo.",
    },
    inConversation: {
      fa: "«برای برش تیز روی بیس و کیک از EQ حداقل‌فاز معمولی استفاده کن تا پیش‌زنگِ اکولایزر فازخطی پانچ را نرم نکند.»",
      en: "“Reserve linear-phase EQ for gentle mastering shelves or parallel bus splits where phase coherence is critical.”",
    },
    spotlight: "niche",
    related: ["Parametric EQ", "Phase", "Mastering", "Parallel Compression"],
  },
  {
    term: "ISRC Code",
    fa: "کد استاندارد ISRC",
    category: "mastering-loudness",
    definition: {
      fa: "کد ۱۲کاراکتریِ منحصربه‌فرد و بین‌المللی (مثل شناسنامهٔ هر ترک ضبط‌شده) که به فایل مستر وصل می‌شود تا پخش در اسپاتیفای، یوتیوب و رادیو دقیق ردیابی و حق‌التألیف آن پرداخت شود.",
      en: "International Standard Recording Code—a unique 12-character fingerprint embedded in a master track to track streams, radio airplay, and royalties globally.",
    },
    analogy: {
      fa: "مثل بارکدِ شابک (ISBN) کتاب، اما اختصاصی برای هر فایل صوتیِ ضبط‌شده.",
      en: "Like a global barcode permanently identifying one specific recording across every streaming store.",
    },
    inConversation: {
      fa: "«اگر همان قطعه را بعداً روی پخش‌کنندهٔ دیگری منتقل کردی، حتماً همان ISRC قبلی را وارد کن تا آمار پخشش حفظ شود.»",
      en: "“Keep the exact same ISRC code when moving a catalog track between distributors so stream counts stay intact.”",
    },
    related: ["Music Distributor", "Master Recording", "DDP Image", "Mastering"],
  },
  {
    term: "DDP Image",
    fa: "فایل DDP (مستر استاندارد کارخانهٔ CD)",
    category: "mastering-loudness",
    definition: {
      fa: "مخفف Disc Description Protocol؛ بستهٔ دقیق و بدون خطای مسترینگ شامل فایل‌های صوتی، ترتیب ترک‌ها، سکوت‌های بین آهنگ، CD-Text و کدهای ISRC برای ارسال مستقیم به کارخانهٔ تکثیر سی‌دی.",
      en: "Disc Description Protocol—a checksum-verified mastering delivery bundle containing audio, track gaps, CD-Text, and ISRC metadata for CD pressing plants.",
    },
    analogy: {
      fa: "مثل فایل پلمپ‌شده و استاندارد چاپخانه که تضمین می‌کند هیچ خطایی در ترتیب یا فاصلهٔ صفحات رخ ندهد.",
      en: "Like a locked press-ready PDF ensuring the CD plant reproduces exact track timing with zero errors.",
    },
    inConversation: {
      fa: "«علاوه بر WAV ۲۴بیتی برای استریم، یک DDP Image هم برای چاپ فیزیکی آلبوم تحویل گرفتیم.»",
      en: "“Send the verified DDP image straight to the pressing plant along with your 24-bit streaming masters.”",
    },
    spotlight: "niche",
    related: ["Mastering", "ISRC Code", "Dithering", "Master Recording"],
  },
  {
    term: "PA System",
    fa: "سیستم صوتی سالن (PA)",
    category: "live-sound-music-business",
    definition: {
      fa: "مخفف Public Address؛ مجموعهٔ کامل بلندگوهای اصلی، ساب‌ووفرها، آمپلی‌فایرها و میکسر که صدای نوازندگان و خواننده را با پوشش یکنواخت به گوش کل تماشاگران سالن یا کنسرت می‌رساند.",
      en: "Public Address system—the main speakers, subwoofers, amplifiers, and mixing console projecting live music cleanly to the entire audience.",
    },
    analogy: {
      fa: "مثل بلندگوهای عظیم صحنه که صدای ظریف یک گیتار آکوستیک را برای پنج هزار نفر شفاف و پرحجم می‌کنند.",
      en: "Like the voice projector of a venue—scaling stage energy evenly from the front row to the balcony.",
    },
    inConversation: {
      fa: "«قبل از ورود گروه، مهندس صدا با یک ترک مرجع پاسخ فرکانسی سیستم PA سالن را تیون می‌کند.»",
      en: "“Tune the PA system to the room first so every band member starts on a clean canvas.”",
    },
    related: ["FOH (Front of House)", "Subwoofer", "Crossover", "Soundcheck"],
  },
  {
    term: "FOH (Front of House)",
    fa: "میز صدای اصلی سالن (FOH)",
    category: "live-sound-music-business",
    definition: {
      fa: "جایگاه مهندس صدای اصلیِ کنسرت در میان تماشاگران که دقیقاً همان چیزی را که مخاطبان می‌شنوند میکس و کنترل می‌کند—متفاوت از میز مانیتورینگِ کنار صحنه برای نوازندگان.",
      en: "The main mixing desk positioned inside the audience area where the engineer mixes what the crowd hears—distinct from the stage monitor engineer.",
    },
    analogy: {
      fa: "مثل برج مراقبت وسط سالن که دقیقاً با گوشِ تماشاگران، تعادل کل کنسرت را در لحظه هدایت می‌کند.",
      en: "Like the command bridge seated right in the crowd so the engineer hears the exact show fans experience.",
    },
    inConversation: {
      fa: "«تمام خطوط میکروفون و DI از روی صحنه با یک کابل دیجیتال (Stagebox) مستقیم به FOH می‌رسند.»",
      en: "“Send all stage mics through the digital snake straight back to the FOH console.”",
    },
    related: ["PA System", "Stage Monitor", "Soundcheck", "DI Box"],
  },
  {
    term: "Stage Monitor",
    fa: "اسپیکر مانیتور صحنه (وِج)",
    category: "live-sound-music-business",
    definition: {
      fa: "بلندگوهای زاویه‌دارِ روی کف صحنه رو به نوازندگان و خواننده تا صدای خودشان و ریتم گروه را میان هیاهوی سالن واضح بشنوند و از کوک یا ریتم خارج نشوند.",
      en: "Angled floor wedge speakers pointed back at performers on stage so singers and players can hear themselves clearly over the venue roar.",
    },
    analogy: {
      fa: "مثل آینهٔ صوتیِ پای خواننده تا بفهمد دقیقاً چه می‌خواند و درام کجای ریتم است.",
      en: "Like an acoustic mirror at the performer’s feet—crucial for staying in tune and in time live.",
    },
    inConversation: {
      fa: "«در مانیتور صحنه فقط چیزهایی را که واقعاً برای کوک و ریتم لازم داری بخواه تا صحنه شلوغ و مستعد فیدبک نشود.»",
      en: "“Keep stage monitor mixes sparse—too much stage volume ruins the FOH sound and triggers feedback.”",
    },
    related: ["In-Ear Monitor (IEM)", "Audio Feedback", "Cardioid", "Ringing Out"],
  },
  {
    term: "In-Ear Monitor (IEM)",
    fa: "مانیتور داخل گوشی (IEM)",
    category: "live-sound-music-business",
    definition: {
      fa: "گوشی‌های تخصصیِ ایزوله و بی‌سیم برای نوازندگان روی صحنه که جایگزین اسپیکرهای پرسروصدای کف صحنه می‌شوند؛ هم شنوایی را حفظ می‌کنند و هم میکس استریوی دقیق و کلیک مترونوم می‌دهند.",
      en: "Custom or universal noise-isolating wireless earpieces delivering personal stereo mixes and click tracks on stage while cutting stage volume and protecting hearing.",
    },
    analogy: {
      fa: "مثل آوردن آرامش هدفون استودیویی به وسط یک کنسرت استادیومیِ پرهیاهو.",
      en: "Like carrying your quiet studio headphone mix right onto a roaring stadium stage.",
    },
    inConversation: {
      fa: "«با مهاجرت گروه به IEM هم خطر فیدبک صحنه صفر شد و هم صدای خواننده دو برابر شفاف‌تر به سالن رسید.»",
      en: "“Switching to in-ear monitors slashes stage bleed and protects your ears over long tours.”",
    },
    related: ["Stage Monitor", "Audio Feedback", "Metronome", "FOH (Front of House)"],
  },
  {
    term: "Audio Feedback",
    fa: "فیدبک صوتی (سوت کشیدن میکروفون)",
    category: "live-sound-music-business",
    definition: {
      fa: "حلقهٔ بازخوردِ بی‌وقفه وقتی صدای خروجی اسپیکر دوباره وارد میکروفون شود، تقویت شود و دوباره به اسپیکر برگردد—که در یک فرکانس خاص تبدیل به سوتِ گوش‌خراش می‌شود.",
      en: "A runaway acoustic loop where speaker output re-enters a live microphone and re-amplifies endlessly into a piercing howl or low rumble.",
    },
    analogy: {
      fa: "مثل قرار دادن دو آینه دقیقاً روبه‌روی هم که تصویر تا بی‌نهایت تکرار و شدیدتر می‌شود.",
      en: "Like pointing a video camera at its own live TV monitor—an endless runaway loop.",
    },
    inConversation: {
      fa: "«هرگز میکروفون را روبه‌روی اسپیکر نگیر و با Ringing Out فرکانس‌های مستعد فیدبک را پیش از اجرا ببُر.»",
      en: "“Keep mics behind the main PA speakers and never cup the grille to avoid instant audio feedback.”",
    },
    related: ["Ringing Out", "Stage Monitor", "Cardioid", "Polar Pattern"],
  },
  {
    term: "Soundcheck",
    fa: "ساندچک (تنظیم صدا پیش از اجرا)",
    category: "live-sound-music-business",
    definition: {
      fa: "جلسهٔ پیش از ورود تماشاگران که در آن کل گروه یکی دو قطعه می‌نوازد تا مهندس FOH و مانیتور گین، EQ، بالانس سازها و مانیتورینگ هر نوازنده را کامل تنظیم کنند.",
      en: "The pre-show rehearsal where the full band plays so FOH and monitor engineers dial in gain, EQ, mix balance, and stage monitors before doors open.",
    },
    analogy: {
      fa: "مثل تمرین لباس و نورپردازی پیش از بالا رفتن پردهٔ تئاتر تا در اجرا هیچ غافلگیری فنی نباشد.",
      en: "Like a full dress rehearsal for sound so the show starts locked-in from beat one.",
    },
    inConversation: {
      fa: "«در ساندچک دقیقاً با همان شدتی بنواز که در کنسرت می‌نوازی؛ آرام زدن در ساندچک تنظیمات گین را خراب می‌کند.»",
      en: "“Play at true show energy during soundcheck so the engineer’s gain settings stay accurate live.”",
    },
    related: ["Line Check", "FOH (Front of House)", "Stage Monitor", "PA System"],
  },
  {
    term: "Line Check",
    fa: "لاین‌چک (تست سریع تک‌تک کانال‌ها)",
    category: "live-sound-music-business",
    definition: {
      fa: "بررسی سریعِ تک‌تک میکروفون‌ها و کابل‌های DI روی صحنه (یک‌به‌یک از کیک تا وکال) برای اطمینان از رسیدن سیگنال سالم به کانال درست در میز صدا—به‌ویژه در فستیوال‌های با زمان کم.",
      en: "A rapid channel-by-channel verification confirming every mic and DI line reaches the right mixer input cleanly when there’s no time for a full soundcheck.",
    },
    analogy: {
      fa: "مثل چک‌لیستِ خلبان پیش از پرواز: هر سوئیچ در ۵ ثانیه تست می‌شود تا همه چیز وصل باشد.",
      en: "Like a pilot’s pre-flight switch check—confirming every cable works before takeoff.",
    },
    inConversation: {
      fa: "«بین دو گروه در فستیوال فقط ۱۰ دقیقه برای لاین‌چک داریم؛ اول کیک، اسنیر، بیس و بعد وکال.»",
      en: "“Festival changeovers only allow a 10-minute line check—label every channel clearly in advance.”",
    },
    related: ["Soundcheck", "DI Box", "FOH (Front of House)", "Gain Staging"],
  },
  {
    term: "Ringing Out",
    fa: "رینگینگ‌اوت (شکار فرکانس‌های فیدبک)",
    category: "live-sound-music-business",
    definition: {
      fa: "تکنیک پیشگیرانهٔ صدابرداران زنده: بالا بردن تدریجی ولوم میکروفون در اتاق خالی تا آستانهٔ سوت زدن، شناسایی دقیق آن ۲–۳ فرکانس با آنالایزر و برش باریک آن‌ها با EQ برای افزایش هدرومِ امن.",
      en: "Gradually raising live mic gain until the room barely begins to ring, then surgically notching those 2–3 offending frequencies with narrow EQ for extra feedback-free volume.",
    },
    analogy: {
      fa: "مثل پیدا کردنِ دو سه تخته‌کفِ جیرجیرکن در سالن و میخ زدن به آن‌ها پیش از شروع مراسم.",
      en: "Like finding the two resonant weak spots in a hall and quieting them before the crowd arrives.",
    },
    inConversation: {
      fa: "«با ۵ دقیقه Ringing Out روی میکروفون‌های آواز، ۶ دسی‌بل فضای امن بیشتر قبل از فیدبک می‌گیری.»",
      en: "“Ring out the vocal wedges with narrow parametric notches—never slash wide chunks out of the tone.”",
    },
    spotlight: "niche",
    related: ["Audio Feedback", "Stage Monitor", "Q Factor", "Parametric EQ"],
  },
  {
    term: "Subwoofer",
    fa: "ساب‌ووفر (بلندگوی فرکانس‌های فوق‌بم)",
    category: "live-sound-music-business",
    definition: {
      fa: "بلندگوی تخصصی با درایور بزرگ که فقط محدودهٔ زیر ~۸۰–۱۰۰ هرتز (لرزش کیک و ساب‌بیس) را پخش می‌کند تا بلندگوهای اصلی سبک‌تر، شفاف‌تر و با توان بسیار بالاتر کار کنند.",
      en: "A dedicated large-driver speaker reproducing only ultra-low sub-bass (<80–100 Hz), freeing main speakers to render mids and highs far more cleanly.",
    },
    analogy: {
      fa: "مثل وزنهٔ سنگینِ بخش بیس که لرزش موسیقی را نه فقط با گوش، که در قفسهٔ سینه حس می‌کنی.",
      en: "Like the dedicated heavyweight engine handling deep physical rumble while mains stay agile.",
    },
    inConversation: {
      fa: "«برای ساب‌ووفر استودیو، کالیبره کردن نقطهٔ کراس‌اوور و فاز با اسپیکرهای اصلی حیاتی است.»",
      en: "“Properly aligned subwoofers deliver tight chest punch without drowning the vocal clarity.”",
    },
    related: ["Crossover", "PA System", "Sine Wave", "Frequency (Hz)"],
  },
  {
    term: "Crossover",
    fa: "کراس‌اوور (تقسیم‌کنندهٔ باند فرکانس)",
    category: "live-sound-music-business",
    definition: {
      fa: "مدار یا فیلتری که سیگنال کامل صدا را به بازه‌های بم، میانی و زیر تقسیم می‌کند تا هر باند فقط به بلندگوی مخصوص خودش (ساب‌ووفر، ووفر، توییتر) یا باند کمپرسور ارسال شود.",
      en: "An electronic or DSP filter network splitting full-range audio into distinct bands so bass goes only to woofers/subs and treble goes strictly to tweeters.",
    },
    analogy: {
      fa: "مثل مأمور توزیع نامه که بسته‌های سنگین را به کامیون (ساب) و نامه‌های ظریف را به پیک موتوری (توییتر) می‌سپارد.",
      en: "Like a smart mail sorter routing heavy bass to large woofers and delicate highs to tiny tweeters.",
    },
    inConversation: {
      fa: "«کراس‌اوور بین ساب‌ووفر و اسپیکرهای اصلی سالن معمولاً روی ۸۰ تا ۱۰۰ هرتز تنظیم می‌شود.»",
      en: "“Set the PA subwoofer crossover around 90 Hz so mains don’t waste power struggling with deep sub.”",
    },
    related: ["Subwoofer", "PA System", "Multiband Compression", "High-Pass Filter"],
  },
  {
    term: "Master Recording",
    fa: "حقوق مستر (مالکیت فایل ضبط‌شده)",
    category: "live-sound-music-business",
    definition: {
      fa: "یکی از دو حق‌تکثیر اصلی هر آهنگ: مالکیت قانونیِ خودِ «فایل صوتیِ ضبط‌شدهٔ خاص» (معمولاً متعلق به هنرمند مستقل یا لیبل ضبط) که درآمد استریم و فروش از آن می‌آید—جدا از حقوق ترانه‌سرایی.",
      en: "One of music’s two core copyrights: legal ownership of the specific recorded audio file itself (held by the independent artist or record label), distinct from the underlying song composition.",
    },
    analogy: {
      fa: "اگر شعر و ملودی مثل «نسخهٔ آشپزی» باشد، مستر مثل «فیلم ضبط‌شدهٔ پخت آن غذا توسط یک سرآشپز خاص» است.",
      en: "If songwriting is the recipe, the master recording is the specific studio film of that performance.",
    },
    inConversation: {
      fa: "«امروزه بسیاری از هنرمندان مستقل ترجیح می‌دهند مالکیت مستر (Master Rights) خود را حفظ کنند.»",
      en: "“Owning your master recordings lets you keep full long-term control and the lion’s share of streaming revenue.”",
    },
    spotlight: "niche",
    related: ["Publishing Rights", "Sync Licensing", "ISRC Code", "Music Distributor"],
  },
  {
    term: "Publishing Rights",
    fa: "حقوق پابلیشینگ (مالکیت ترانه و ملودی)",
    category: "live-sound-music-business",
    definition: {
      fa: "دومین حق‌تکثیر اصلی موسیقی: مالکیتِ «خودِ اثرِ نوشته‌شده» (ملودی، هارمونی و شعر) متعلق به آهنگسازان و ترانه‌سرایان—حتی اگر شخص دیگری آن را بازخوانی (Cover) کند باز هم سهمشان محفوظ است.",
      en: "Copyright ownership of the underlying written composition (melody and lyrics) held by songwriters and composers—earning royalties whenever anyone records or performs the song.",
    },
    analogy: {
      fa: "مثل حق مؤلف رمان: حتی اگر پنج کارگردان مختلف از آن فیلم بسازند، نویسندهٔ کتاب از همه حق‌التألیف می‌گیرد.",
      en: "Like owning the original book manuscript—every new cover version or broadcast still pays the writer.",
    },
    inConversation: {
      fa: "«اگر آهنگ را خودت نوشته‌ای و خودت ضبط کرده‌ای، هم مالک مستر هستی و هم مالک صددرصد پابلیشینگ.»",
      en: "“Register your publishing rights with a PRO so you actually collect radio and streaming writer royalties.”",
    },
    spotlight: "niche",
    related: ["Master Recording", "PRO (Performing Rights Org)", "Mechanical Royalty", "Split Sheet"],
  },
  {
    term: "PRO (Performing Rights Org)",
    fa: "سازمان جمع‌آوری حقوق اجرا (PRO)",
    category: "live-sound-music-business",
    definition: {
      fa: "نهادهایی مانند ASCAP، BMI، PRS یا GEMA که حق‌التألیفِ پخش عمومی (Performance Royalties) ترانه‌سرایان و آهنگسازان را از رادیو، تلویزیون، کنسرت‌ها، کافه‌ها و استریم‌ها جمع‌آوری و پرداخت می‌کنند.",
      en: "Performing Rights Organizations (ASCAP, BMI, PRS, GEMA) that track and collect public-performance royalties for songwriters from radio, TV, concerts, venues, and streaming.",
    },
    analogy: {
      fa: "مثل مأمورِ مالیاتیِ دوستانه که در سراسر جهان دنبال پخش شدن آهنگت می‌گردد و سهمت را به حسابت واریز می‌کند.",
      en: "Like a global collection agency gathering writer royalties from every radio station and live venue on your behalf.",
    },
    inConversation: {
      fa: "«پخش‌کننده (Distributor) پول مستر را می‌دهد، اما برای گرفتن پول پابلیشینگ اجرا باید در یک PRO عضو شوی.»",
      en: "“Distributors pay master streams, while your PRO collects public-performance writer royalties.”",
    },
    spotlight: "niche",
    related: ["Publishing Rights", "Mechanical Royalty", "Music Distributor", "Split Sheet"],
  },
  {
    term: "Sync Licensing",
    fa: "لایسنس سینک (همگام‌سازی در فیلم و بازی)",
    category: "live-sound-music-business",
    definition: {
      fa: "مجوز استفاده از یک قطعهٔ موسیقی در کنار تصویر متحرک (فیلم، سریال، تبلیغ یا بازی ویدیویی) که مستلزم توافق هم‌زمانِ مالک مستر و مالک پابلیشینگ است و یکی از پردرآمدترین مسیرهای هنرمندان مستقل است.",
      en: "Licensing a song for pairing with visual media (film, TV, commercials, video games)—requiring clearance of both Master and Publishing rights.",
    },
    analogy: {
      fa: "مثل اجاره دادنِ قطعهٔ موسیقی به‌عنوان موسیقی متن یک صحنهٔ طلایی در سریال یا تریلر بازی.",
      en: "Like licensing your song to become the emotional centerpiece of a hit show’s season finale.",
    },
    inConversation: {
      fa: "«برای شانس بالا در Sync Licensing، همیشه فایل بی‌کلام (Instrumental) و استم‌های تمیز و یک‌امضا (One-Stop) آماده داشته باش.»",
      en: "“Music supervisors love 'one-stop' tracks where one artist owns both master and publishing and has clean stems ready.”",
    },
    spotlight: "niche",
    related: ["Master Recording", "Publishing Rights", "Stem", "Split Sheet"],
  },
  {
    term: "Mechanical Royalty",
    fa: "حق‌التألیف مکانیکی (تکثیر و استریم)",
    category: "live-sound-music-business",
    definition: {
      fa: "درآمدِ ترانه‌سرا و آهنگساز از هر بار تکثیرِ قطعه روی سی‌دی، وینیل، دانلود یا هر استریم تعاملی در اسپاتیفای و اپل موزیک (در آمریکا از طریق The MLC جمع‌آوری می‌شود).",
      en: "Royalties paid to songwriters and publishers every time a composition is reproduced on vinyl, CD, digital download, or interactive audio stream (collected via agencies like The MLC).",
    },
    analogy: {
      fa: "مثل سهمِ ثابت نویسنده به ازای هر نسخهٔ چاپ‌شده یا خوانده‌شده از کتابش.",
      en: "Like a per-copy reproduction fee earned by the songwriter on every stream or physical pressing.",
    },
    inConversation: {
      fa: "«خیلی از هنرمندان مستقل نمی‌دانند که بدون ثبت‌نام در MLC یا پابلیشر ادمین، حق‌التألیف مکانیکی استریم‌هایشان بلاوصول می‌ماند.»",
      en: "“Register your songs with The MLC or a publishing admin so streaming mechanical royalties don’t sit unclaimed.”",
    },
    spotlight: "niche",
    related: ["Publishing Rights", "PRO (Performing Rights Org)", "Music Distributor", "Master Recording"],
  },
  {
    term: "Split Sheet",
    fa: "برگهٔ تقسیم سهم (اسپلیت‌شیت)",
    category: "live-sound-music-business",
    definition: {
      fa: "سند سادهٔ یک‌صفحه‌ای که همان روزِ پایان جلسهٔ آهنگسازی توسط همهٔ همکاران (آهنگساز، پرودیوسر، ترانه‌سرا) امضا می‌شود و درصد دقیق مالکیت هر نفر روی اثر را پیش از انتشار تثبیت می‌کند.",
      en: "A simple one-page agreement signed right at the end of a studio session locking in each collaborator’s exact ownership percentage before release.",
    },
    analogy: {
      fa: "مثل توافق‌نامهٔ شفافِ شراکت پیش از افتتاح مغازه تا وقتی آهنگ موفق شد هیچ اختلافی پیش نیاید.",
      en: "Like settling the bill while everyone is still smiling at the table—preventing ugly disputes once a song blows up.",
    },
    inConversation: {
      fa: "«هیچ ترکی را بدون امضای اسپلیت‌شیت منتشر نکن؛ پنج دقیقه نوشتن جلوی سال‌ها دعوای حقوقی را می‌گیرد.»",
      en: "“Sign a split sheet before leaving the studio while memories are fresh and goodwill is high.”",
    },
    related: ["Publishing Rights", "Master Recording", "Work-for-Hire", "PRO (Performing Rights Org)"],
  },
  {
    term: "Music Distributor",
    fa: "پخش‌کنندهٔ دیجیتال موسیقی (دیستریبیوتر)",
    category: "live-sound-music-business",
    definition: {
      fa: "سرویس واسطی (مثل DistroKid، TuneCore، CD Baby یا Amuse) که فایل مستر، کاور و متادیتای شما را به پلتفرم‌هایی مثل Spotify، Apple Music و YouTube Content ID تحویل می‌دهد و درآمد مستر را تسویه می‌کند.",
      en: "An aggregator platform (DistroKid, TuneCore, CD Baby, Amuse) that delivers your master audio, artwork, and ISRC metadata to streaming stores worldwide and pays out master royalties.",
    },
    analogy: {
      fa: "مثل ناوگان پخش کتاب که اثر شما را هم‌زمان روی قفسهٔ تمام کتاب‌فروشی‌های دنیا می‌چیند.",
      en: "Like a global logistics partner putting your music onto every digital storefront in one upload.",
    },
    inConversation: {
      fa: "«فایل مستر را حداقل سه هفته قبل از تاریخ انتشار به دیستریبیوتر بفرست تا فرصت پیچ کردن به پلی‌لیست‌های ادیتوریال داشته باشی.»",
      en: "“Upload your release to your music distributor 3–4 weeks early so you can pitch Spotify editorial playlists.”",
    },
    related: ["ISRC Code", "Master Recording", "PRO (Performing Rights Org)", "Mechanical Royalty"],
  },
  {
    term: "Work-for-Hire",
    fa: "قرارداد کارِ مزدبگیری (Work-for-Hire)",
    category: "live-sound-music-business",
    definition: {
      fa: "قراردادی که در آن نوازندهٔ استودیویی، مهندس میکس یا آهنگساز در ازای دستمزد قطعیِ upfront کار را انجام می‌دهد و تمام مالکیت حق‌تکثیر اثر بدون سهم درآمد آینده به کارفرما تعلق می‌گیرد.",
      en: "A contract where a session musician, mixer, or composer receives a flat upfront fee while the hiring client retains 100% of ongoing copyright ownership.",
    },
    analogy: {
      fa: "مثل استخدام نقاش برای رنگ کردن خانه: دستمزد کاملش را نقد می‌گیرد اما مالک خود خانه نمی‌شود.",
      en: "Like paying a session builder a flat fee—fair immediate pay with no ongoing equity stake.",
    },
    inConversation: {
      fa: "«برای نوازندهٔ ویولن مهمان که فقط پارت نوشته‌شده را می‌نوازد، قرارداد Work-for-Hire استاندارد است.»",
      en: "“Use a clear work-for-hire agreement when hiring session players for a flat studio fee.”",
    },
    spotlight: "niche",
    related: ["Split Sheet", "Master Recording", "Publishing Rights", "Sync Licensing"],
  },
];
