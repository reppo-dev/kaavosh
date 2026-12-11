import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Music Glossary Part 4/6: Recording & Microphones (18) + DAW, MIDI & Production (18) = 36 terms.
 * Consumed by: src/data/music/glossary/index.ts
 */
export const musicTermsRecordingDaw: GlossaryTerm[] = [
  {
    term: "Condenser Microphone",
    fa: "میکروفون کاندنسر (خازنی)",
    category: "recording-microphones",
    definition: {
      fa: "میکروفون استودیویی بسیار حساس با دیافراگم نازک که با برق فانتوم ۴۸ ولت کار می‌کند و ظریف‌ترین جزئیات آواز، گیتار آکوستیک و سازهای ایرانی را شفاف ثبت می‌کند.",
      en: "A highly sensitive studio microphone using a thin charged diaphragm (+48V phantom power) to capture crisp vocal air and acoustic detail.",
    },
    analogy: {
      fa: "مثل دوربین ماکروی فوق‌حساس: تمام بافت و درخشش صدا را می‌گیرد—البته صدای اکو اتاق را هم!",
      en: "Like a high-resolution studio lens—captures silky detail, including the room behind you.",
    },
    inConversation: {
      fa: "«برای ضبط آواز در اتاق درمان‌شده، میکروفون کاندنسر دیافراگم‌بزرگ انتخاب استاندارد است.»",
      en: "“Use a large-diaphragm condenser mic in a treated booth for airy, intimate vocals.”",
    },
    related: ["Dynamic Microphone", "Phantom Power (+48V)", "Pop Filter", "Cardioid"],
  },
  {
    term: "Dynamic Microphone",
    fa: "میکروفون داینامیک (پویا)",
    category: "recording-microphones",
    definition: {
      fa: "میکروفون مقاوم و کم‌حساس‌تر به نویز محیط با سیم‌پیچ متحرک (مثل SM58 یا SM7B) که بدون نیاز به فانتوم‌پاور، برای صحنهٔ زنده، پادکست در اتاق معمولی و آمپلی‌فایر گیتار عالی است.",
      en: "A rugged moving-coil microphone (e.g., SM58, SM7B) requiring no phantom power—ideal for live stages, loud drums, and untreated podcast rooms.",
    },
    analogy: {
      fa: "مثل خودروی آفرودِ جان‌سخت: از فشار صدای بلند درام نمی‌ترسد و سر و صدای اتاق را کمتر تو می‌آورد.",
      en: "Like a rugged workhorse that handles loud sources effortlessly and rejects distant room echo.",
    },
    inConversation: {
      fa: "«اگر اتاقت پنل آکوستیک ندارد، یک میکروفون داینامیک پادکست تمیزتری از کاندنسر به تو می‌دهد.»",
      en: "“In an untreated bedroom, a dynamic mic gives you a far cleaner podcast voice than a condenser.”",
    },
    related: ["Condenser Microphone", "Ribbon Microphone", "Preamp", "Proximity Effect"],
  },
  {
    term: "Ribbon Microphone",
    fa: "میکروفون ریبون (نواری)",
    category: "recording-microphones",
    definition: {
      fa: "میکروفون ظریف با نوار آلومینیومی بسیار نازک و الگوی قطبی دوطرفه (Figure-8) که صدایی مخملی، طبیعی و بدون تیزیِ آزاردهنده برای سازهای بادی، زهی و آمپ گیتار می‌سازد.",
      en: "A delicate microphone with an ultra-thin corrugated metal ribbon and Figure-8 pattern prized for silky, smooth highs on horns, strings, and guitar amps.",
    },
    analogy: {
      fa: "مثل عکاسی با فیلم آنالوگِ گرم: تیزی‌های زننده را طبیعی نرم می‌کند و بافتی گوش‌نواز می‌دهد.",
      en: "Like shooting on warm medium-format film—flattering harsh edges with effortless smoothness.",
    },
    inConversation: {
      fa: "«مراقب باش روی میکروفون ریبون پسیوِ قدیمی برق فانتوم ۴۸ ولت روشن نکنی!»",
      en: "“A ribbon mic on the guitar cab tamed the harsh fizz without touching an EQ.”",
    },
    spotlight: "niche",
    related: ["Condenser Microphone", "Dynamic Microphone", "Polar Pattern", "Preamp"],
  },
  {
    term: "Polar Pattern",
    fa: "الگوی قطبی میکروفون",
    category: "recording-microphones",
    definition: {
      fa: "نقشهٔ حساسیت میکروفون به صدا از جهت‌های مختلف: کاردیوید (فقط جلو)، همه‌جهته/آمنی (۳۶۰ درجه) یا دوطرفه/فیگر-۸ (جلو و عقب با حذف کامل دو طرف).",
      en: "The directional sensitivity map of a microphone—Cardioid (front focus), Omnidirectional (all around), or Figure-8 (front and rear).",
    },
    analogy: {
      fa: "مثل زاویهٔ لنز چراغ‌قوه: بعضی‌ها فقط روبه‌رو را روشن می‌کنند و بعضی کل اتاق را.",
      en: "Like a flashlight beam—narrowly focused forward or illuminating every corner equally.",
    },
    inConversation: {
      fa: "«اگر دو نفر روبه‌روی هم مصاحبه می‌کنند، یک میکروفون با الگوی قطبی Figure-8 هر دو را هم‌زمان می‌گیرد.»",
      en: "“Point the null of the polar pattern directly at the noisy fan or competing instrument.”",
    },
    related: ["Cardioid", "Condenser Microphone", "Audio Feedback", "Proximity Effect"],
  },
  {
    term: "Cardioid",
    fa: "کاردیوید (الگوی قلبی)",
    category: "recording-microphones",
    definition: {
      fa: "پرکاربردترین الگوی قطبیِ میکروفون (به شکل قلب) که بیشترین صدا را از روبه‌رو می‌گیرد و صداهای پشت سر (مثل اسپیکر مانیتور یا نویز کیس) را به‌شدت رد می‌کند.",
      en: "The heart-shaped directional pickup pattern capturing sound strongly from the front while rejecting noise directly behind the capsule.",
    },
    analogy: {
      fa: "مثل گوش کردن با کف دست پشت گوش—فقط صدای روبه‌رو را واضح می‌شنوی و پشت سر آرام می‌شود.",
      en: "Like cupping your hand around your ear to focus straight ahead and mute the background.",
    },
    inConversation: {
      fa: "«اسپیکر مانیتور صحنه را دقیقاً پشت میکروفون کاردیوید بگذار تا سوت فیدبک نزند.»",
      en: "“Place the stage wedge directly behind the cardioid mic’s rear null to prevent feedback.”",
    },
    related: ["Polar Pattern", "Proximity Effect", "Stage Monitor", "Audio Feedback"],
  },
  {
    term: "Proximity Effect",
    fa: "اثر مجاورت (تقویت بیس از نزدیک)",
    category: "recording-microphones",
    definition: {
      fa: "افزایش قابل‌توجه فرکانس‌های بمِ صدا هرچه دهان یا ساز به میکروفون جهت‌دار (مثل کاردیوید) نزدیک‌تر شود—هم راز صدای گرم رادیویی و هم علت بومی‌شدن ضبط.",
      en: "The pronounced boost in bass frequencies as a sound source moves closer to a directional microphone—great for radio warmth, risky for muddiness.",
    },
    analogy: {
      fa: "مثل نجوا کردن دقیقاً کنار گوش کسی: صدای بم بلافاصله عمیق‌تر و نزدیک‌تر حس می‌شود.",
      en: "Like leaning closer when speaking softly—the low chest tone blooms immediately.",
    },
    inConversation: {
      fa: "«اگر صدای گوینده بیش‌ازحد بم و تودماغی شده، فقط یک وجب از میکروفون فاصله بگیر تا اثر مجاورت کم شود.»",
      en: "“Step back two inches from the mic if proximity effect is making your vocals boomy.”",
    },
    related: ["Cardioid", "Polar Pattern", "High-Pass Filter", "Dynamic Microphone"],
  },
  {
    term: "Phantom Power (+48V)",
    fa: "فانتوم پاور (تغذیهٔ ۴۸ ولت)",
    category: "recording-microphones",
    definition: {
      fa: "جریان برق ۴۸ ولت DC که از طریق همان کابل میکروفون XLR توسط کارت صدا ارسال می‌شود تا مدار داخلی میکروفون‌های کاندنسر و جعبه‌های DI فعال را روشن کند.",
      en: "48-volt DC power delivered over a standard XLR mic cable by an audio interface or mixer to power condenser mics and active DI boxes.",
    },
    analogy: {
      fa: "مثل برق‌رسانی از طریق همان کابل شبکه—بدون نیاز به باتری یا آداپتور جداگانه برای میکروفون.",
      en: "Like Power-over-Ethernet for audio—sending power up the same cable carrying sound back.",
    },
    inConversation: {
      fa: "«میکروفون کاندنسرت هیچ صدایی نمی‌دهد؟ ببین دکمهٔ +48V روی کارت صدا روشن است یا نه.»",
      en: "“No signal from your condenser mic? Check that +48V phantom power is switched on.”",
    },
    related: ["Condenser Microphone", "Audio Interface", "Preamp", "DI Box"],
  },
  {
    term: "Audio Interface",
    fa: "کارت صدای استودیویی",
    category: "recording-microphones",
    definition: {
      fa: "جعبهٔ واسط میان دنیای آنالوگ (میکروفون، گیتار، اسپیکر) و کامپیوتر که پری‌امپ، مبدل آنالوگ-به-دیجیتال (ADC/DAC) و خروجی هدفون کم‌تأخیر را یکجا فراهم می‌کند.",
      en: "The studio hub connecting microphones, instruments, and studio monitors to your computer via clean preamps and low-latency AD/DA converters.",
    },
    analogy: {
      fa: "مثل مترجمِ هم‌زمان میان صدای واقعیِ اتاق و زبان صفر و یک کامپیوتر.",
      en: "Like a high-precision translator turning analog voltage into digital audio and back again.",
    },
    inConversation: {
      fa: "«حتی یک کارت صدای دوورودی باکیفیت، تفاوت زمین تا آسمانی نسبت به جک هدفون لپ‌تاپ ایجاد می‌کند.»",
      en: "“A solid two-channel audio interface is the foundation of every modern home studio.”",
    },
    related: ["Preamp", "Sample Rate", "Bit Depth", "Latency"],
  },
  {
    term: "Preamp",
    fa: "پری‌امپ (پیش‌تقویت‌کننده)",
    category: "recording-microphones",
    definition: {
      fa: "مداری که سیگنال بسیار ضعیفِ میکروفون (سطح میکروفون) را با حداقل نویز تا سطح کاری استودیو (Line Level) تقویت می‌کند و گاهی رنگ گرم آنالوگ به آن می‌دهد.",
      en: "An amplifier stage that raises tiny microphone-level voltage up to robust line level cleanly or with musical analog color.",
    },
    analogy: {
      fa: "مثل ذره‌بینِ تمیزی که صدای نجواگونهٔ کپسول میکروفون را بدون اضافه کردن برفک بزرگ می‌کند.",
      en: "Like a precision magnifying glass enlarging a tiny mic signal without adding grainy hiss.",
    },
    inConversation: {
      fa: "«میکروفون‌های داینامیک کم‌خروجی مثل SM7B به پری‌امپ پرقدرت و کم‌نویز نیاز دارند.»",
      en: "“Low-output dynamic mics need a clean preamp with at least 60 dB of gain.”",
    },
    related: ["Gain Staging", "Signal-to-Noise Ratio", "Audio Interface", "Dynamic Microphone"],
  },
  {
    term: "Gain Staging",
    fa: "گین‌استیجینگ (تنظیم مرحله‌به‌مرحلهٔ سطح سیگنال)",
    category: "recording-microphones",
    definition: {
      fa: "نگه‌داشتن سطح سیگنال در بازهٔ بهینه در هر حلقهٔ زنجیرهٔ صدا (از پری‌امپ تا پلاگین‌ها و مسترباس) تا نه در نویز غرق شود و نه دچار کلیپینگ ناخواسته گردد.",
      en: "Keeping signal levels in their sweet spot at every step of the chain—from preamp to plugins to master bus—avoiding both noise and unwanted clipping.",
    },
    analogy: {
      fa: "مثل تنظیم فشار آب در هر ایستگاه لوله‌کشی تا نه شیرِ آخر خشک بماند و نه لوله از فشار بترکد.",
      en: "Like regulating water pressure across pipes so nothing trickles weakly or bursts a seam.",
    },
    inConversation: {
      fa: "«اگر همهٔ ترک‌ها را با گین‌استیجینگ تمیز حدود ۱۸- دسی‌بل RMS نگه داری، میکس به‌طرز شگفت‌انگیزی باز می‌شود.»",
      en: "“Proper gain staging keeps analog-modeled plugins operating right in their sweet spot.”",
    },
    related: ["Headroom", "Clipping", "Preamp", "Signal-to-Noise Ratio"],
  },
  {
    term: "Signal-to-Noise Ratio",
    fa: "نسبت سیگنال به نویز (SNR)",
    category: "recording-microphones",
    definition: {
      fa: "فاصلهٔ (به دسی‌بل) میان صدای مطلوبی که می‌خواهید ضبط کنید و نویز پس‌زمینه (هیس مدار یا صدای اتاق)؛ هرچه این فاصله بیشتر باشد ضبط شفاف‌تر است.",
      en: "The dB gap between your desired audio signal and the underlying electrical or room noise floor—higher SNR means cleaner recordings.",
    },
    analogy: {
      fa: "مثل حرف زدن در کتابخانهٔ ساکت در برابر حرف زدن کنار جادهٔ شلوغ.",
      en: "Like speaking in a quiet library versus shouting next to highway traffic.",
    },
    inConversation: {
      fa: "«ضبط بیش‌ازحد آرام و سپس بالا بردن ولوم در میکس، نویز کف را بالا می‌آورد و نسبت سیگنال به نویز را خراب می‌کند.»",
      en: "“Record healthy levels close to the mic to maximize your signal-to-noise ratio.”",
    },
    related: ["Gain Staging", "Preamp", "Noise Gate", "Bit Depth"],
  },
  {
    term: "Headroom",
    fa: "هدروم (فضای تنفس تا سقف کلیپ)",
    category: "recording-microphones",
    definition: {
      fa: "حاشیهٔ امنِ باقی‌مانده (بر حسب دسی‌بل) بین بلندترین قلهٔ صدای شما و سقف ۰ dBFS؛ وجود هدروم باعث می‌شود قله‌های ناگهانی صدا و پردازش مسترینگ خفه نشوند.",
      en: "The safety margin in decibels between your loudest peaks and 0 dBFS, preventing sudden distortion and giving mastering room to breathe.",
    },
    analogy: {
      fa: "مثل فاصلهٔ سقف اتاق تا سرِ شما: اگر سرتان به سقف بچسبد دیگر نمی‌توانید بپرید.",
      en: "Like ceiling clearance above your head—jump without headroom and you smack straight into the ceiling.",
    },
    inConversation: {
      fa: "«فایل میکس نهایی را با حدود ۶ دسی‌بل هدروم و بدون لیمیتر برای مهندس مسترینگ بفرست.»",
      en: "“Leave 3 to 6 dB of clean headroom on your stereo mix bus before mastering.”",
    },
    related: ["Gain Staging", "Clipping", "Decibel (dB)", "Mastering"],
  },
  {
    term: "Clipping",
    fa: "کلیپینگ (بُرش و اعوجاج سقف موج)",
    category: "recording-microphones",
    definition: {
      fa: "وقتی سیگنال از حداکثر ظرفیت سیستم (۰ dBFS در دیجیتال) عبور کند و نوک موج به‌طور تخت بریده شود؛ در دیجیتال صدایی تیز، خش‌دار و غیرقابل‌برگشت می‌سازد.",
      en: "Harsh waveform distortion caused when a signal exceeds maximum ceiling (0 dBFS), shearing wave peaks flat.",
    },
    analogy: {
      fa: "مثل عکسِ بیش‌ازحد نورخورده که آسمانش کاملاً سفید و بی‌جزئیات سوخته است.",
      en: "Like blowing out highlights in a photo until every cloud detail turns solid white.",
    },
    inConversation: {
      fa: "«چراغ قرمزِ روی کارت صدا یعنی کلیپینگ اتفاق افتاده؛ ولوم پری‌امپ را کمی کم کن و دوباره بگیر.»",
      en: "“If the preamp LED flashes red, dial back gain immediately—digital clipping ruins a great take.”",
    },
    related: ["Headroom", "Gain Staging", "True Peak (dBTP)", "Saturation"],
  },
  {
    term: "Pop Filter",
    fa: "پاپ‌فیلتر (ضربه‌گیر نفس)",
    category: "recording-microphones",
    definition: {
      fa: "پردهٔ توری یا فلزیِ نازکی که چند سانتی‌متر جلوی میکروفون آواز قرار می‌گیرد تا بادِ انفجاری حروفی مثل «پ» و «ب» (Plosives) را قبل از برخورد به کپسول پخش کند.",
      en: "A mesh screen placed in front of a vocal mic to disperse explosive bursts of air ('P' and 'B' plosives) before they thump the diaphragm.",
    },
    analogy: {
      fa: "مثل چترِ محافظِ شمع در باد: صدا کاملاً عبور می‌کند اما باد مستقیم کپسول را نمی‌لرزاند.",
      en: "Like a windbreak screen—clear sound glides right through while harsh air blasts scatter.",
    },
    inConversation: {
      fa: "«پاپ‌فیلتر را حدود ۵ سانتی‌متر جلوتر از میکروفون ببند نه چسبیده به توری آن.»",
      en: "“Place the pop filter two inches off the mic grille so plosives dissipate cleanly.”",
    },
    related: ["Condenser Microphone", "High-Pass Filter", "Proximity Effect", "De-Esser"],
  },
  {
    term: "DI Box",
    fa: "جعبهٔ DI (تطبیق امپدانس مستقیم)",
    category: "recording-microphones",
    definition: {
      fa: "دستگاهی که سیگنال نامتوازنِ با امپدانس بالای گیتار الکتریک، بیس یا کیبورد را به سیگنال متوازن و کم‌نویزِ میکروفون (XLR) تبدیل می‌کند تا در کابل‌های بلند نویز نگیرد.",
      en: "A Direct Injection box converting high-impedance unbalanced instrument signals (guitar, bass, synth) into balanced low-noise XLR mic lines.",
    },
    analogy: {
      fa: "مثل آداپتور ولتاژِ امن که اجازه می‌دهد سیگنال ظریف گیتار ۳۰ متر تا میز صدا بی‌نویز سفر کند.",
      en: "Like an armored courier carrying a fragile guitar signal across a long noisy stage cleanly.",
    },
    inConversation: {
      fa: "«علاوه بر میکروفون روی آمپ، یک ترک DI تمیز از گیتار هم بگیر تا اگر لازم شد بعداً آمپش را عوض کنیم.»",
      en: "“Always record a clean DI track alongside the guitar amp in case you want to re-amp later.”",
    },
    spotlight: "niche",
    related: ["Phantom Power (+48V)", "Audio Interface", "FOH (Front of House)", "Preamp"],
  },
  {
    term: "Sample Rate",
    fa: "نرخ نمونه‌برداری (سمپل‌ریت)",
    category: "recording-microphones",
    definition: {
      fa: "تعداد عکس‌برداریِ دیجیتال از موج صوتی در هر ثانیه (استاندارد موسیقی ۴۴.۱ kHz، استاندارد ویدیو ۴۸ kHz و استودیوهای بالارده ۹۶ kHz) که حداکثر فرکانس قابل‌ضبط را تعیین می‌کند.",
      en: "How many snapshots per second an ADC takes of an analog sound wave (44.1 kHz music, 48 kHz video/film, 96 kHz high-res).",
    },
    analogy: {
      fa: "مثل فریم‌ریت در فیلم‌برداری (۲۴ یا ۶۰ فریم در ثانیه): هرچه بالاتر، ثبت جزئیاتِ حرکات سریع دقیق‌تر.",
      en: "Like video frame rate—higher sample rates capture faster audio vibrations with extra breathing room.",
    },
    inConversation: {
      fa: "«اگر موسیقی برای فیلم یا یوتیوب می‌سازی، پروژه را از اول روی ۴۸ کیلوهرتز ببند.»",
      en: "“Set your session sample rate to 48 kHz from day one whenever scoring for video.”",
    },
    related: ["Bit Depth", "Audio Interface", "Buffer Size", "Latency"],
  },
  {
    term: "Bit Depth",
    fa: "عمق بیت (بیت‌دپث)",
    category: "recording-microphones",
    definition: {
      fa: "دقتِ اندازه‌گیری دامنه در هر نمونهٔ صوتی: ۱۶ بیت (۹۶ dB دامنهٔ پویایی، استاندارد CD) و ۲۴ بیت (۱۴۴ dB دامنهٔ پویایی، استاندارد ضبط استودیویی برای حذف عملی نویز کف).",
      en: "The precision of amplitude measurement per audio sample—16-bit (CD, 96 dB range) vs 24-bit (studio recording, 144 dB range).",
    },
    analogy: {
      fa: "مثل تعداد رنگ‌های هر پیکسل در عکس: ۲۴ بیت سایه‌روشن‌های بسیار نرم و بدون پله‌شدگی ذخیره می‌کند.",
      en: "Like color bit-depth in photography—24-bit preserves whisper-quiet tails with zero grain.",
    },
    inConversation: {
      fa: "«همیشه ۲۴ بیت ضبط کن و فقط هنگام خروجی نهایی ۱۶ بیتی، دیترینگ (Dithering) را روشن کن.»",
      en: "“Always track at 24-bit depth and only dither down to 16-bit for final CD delivery.”",
    },
    related: ["Sample Rate", "Dynamic Range", "Dithering", "Signal-to-Noise Ratio"],
  },
  {
    term: "Latency",
    fa: "تأخیر صدا (لیتِنسی)",
    category: "recording-microphones",
    definition: {
      fa: "فاصلهٔ زمانی بسیار کوتاه (بر حسب میلی‌ثانیه) بین لحظهٔ نواختن یا خواندن تا شنیدن صدای پردازش‌شده در هدفون؛ اگر از حدود ۱۰ میلی‌ثانیه بیشتر شود نوازندگی را مختل می‌کند.",
      en: "The round-trip delay (in milliseconds) between playing a note and hearing it back through your DAW; above ~10 ms it throws off timing.",
    },
    analogy: {
      fa: "مثل تماس تلفنی با اکو نیم‌ثانیه‌ای که اجازه نمی‌دهد روان حرف بزنی.",
      en: "Like hearing your own voice echoed half a second late on a bad phone call.",
    },
    inConversation: {
      fa: "«موقع ضبط وکال، بافرسایز را روی ۶۴ یا ۱۲۸ بگذار یا دایرکت مانیتورینگ کارت صدا را بزن تا لیتنسی صفر شود.»",
      en: "“Lower your buffer size to 64 samples while tracking vocals to eliminate distracting latency.”",
    },
    related: ["Buffer Size", "Audio Interface", "Sample Rate", "DAW"],
  },
  {
    term: "DAW",
    fa: "نرم‌افزار میزبان صدا (DAW)",
    category: "daw-midi-production",
    definition: {
      fa: "مخفف Digital Audio Workstation؛ محیط جامع ضبط، ویرایش، آهنگسازی میدی، میکس و مسترینگ در کامپیوتر (مانند Ableton Live، Logic Pro، FL Studio، Cubase، Pro Tools و Reaper).",
      en: "Digital Audio Workstation—the central studio software for recording, MIDI sequencing, editing, mixing, and exporting music (Ableton, Logic, Cubase, Pro Tools, Reaper).",
    },
    analogy: {
      fa: "مثل کل یک استودیوی ضبط، میز میکس، نوار ضبط و اتاق سینتی‌سایزر که داخل یک پنجرهٔ لپ‌تاپ جا شده است.",
      en: "Like an entire recording studio, tape deck, and mixing console folded inside your laptop.",
    },
    inConversation: {
      fa: "«همهٔ DAWها خروجی صوتی یکسانی دارند؛ مهم‌ترین معیار، سرعت گردش کار تو در آن نرم‌افزار است.»",
      en: "“Every modern DAW sounds identical mathematically—pick the one whose workflow clicks for you.”",
    },
    related: ["MIDI", "VST / AU Plugin", "Track & Bus", "Template"],
  },
  {
    term: "MIDI",
    fa: "میدی (پروتکل دستورالعمل نت‌ها)",
    category: "daw-midi-production",
    definition: {
      fa: "زبان دیجیتالِ سبک که خودش «صدا» نیست بلکه اطلاعات اجرایی (کدام نت، چه زمانی، با چه شدتی و چه پدالی) را به سازهای مجازی یا سینتی‌سایزرهای سخت‌افزاری می‌فرستد.",
      en: "Musical Instrument Digital Interface—lightweight performance data (note pitch, timing, velocity, CC) telling synths and samplers what to play, not audio itself.",
    },
    analogy: {
      fa: "مثل نتِ کاغذیِ پیانو: خودش صدایی ندارد، اما می‌توانی همان نت را یک بار به پیانو و یک بار به ارکستر زهی بدهی.",
      en: "Like digital sheet music—swap the instrument plugin anytime without replaying a single note.",
    },
    inConversation: {
      fa: "«فایل میدی آکوردها را نگه دار تا اگر وسط میکس صدای پیانو را عوض کردیم راحت تست کنیم.»",
      en: "“Keep the MIDI track editable so you can audition a warmer electric piano later.”",
    },
    related: ["Piano Roll", "Velocity", "Quantization", "DAW"],
  },
  {
    term: "Piano Roll",
    fa: "پیانورول (شبکهٔ ویرایش میدی)",
    category: "daw-midi-production",
    definition: {
      fa: "نمایش گرافیکی نت‌های میدی در DAW که در سمت چپ کلیدهای عمودی پیانو (زیروبمی) و در محور افقی خط زمان و میزان‌ها را نشان می‌دهد تا نت‌ها را دقیق بکشی یا اصلاح کنی.",
      en: "The DAW grid editor displaying vertical piano keys on the left and horizontal musical time across the top for drawing and refining MIDI notes.",
    },
    analogy: {
      fa: "مثل نوارِ سوراخ‌دار پیانوهای خودکار قدیمی که به شکل مدرن و قابل لمس روی صفحه آمده است.",
      en: "Like a digital map where every note appears as a movable block of pitch and length.",
    },
    inConversation: {
      fa: "«در پیانورول می‌توانی سرعت ضربه و طول هر نت آکورد را میلی‌ثانیه به میلی‌ثانیه انسانی کنی.»",
      en: "“Nudge chord notes slightly off the grid in the piano roll for a natural strummed feel.”",
    },
    related: ["MIDI", "Quantization", "Velocity", "DAW"],
  },
  {
    term: "Quantization",
    fa: "کوانتایز (تراز کردن روی شبکهٔ ریتم)",
    category: "daw-midi-production",
    definition: {
      fa: "چسباندنِ خودکار نت‌های میدی یا ضربه‌های صوتی به نزدیک‌ترین خط شبکهٔ ریتم (مثلاً چنگ یا دولاچنگ) برای رفع خطاهای زمانی—کوانتایز جزئی (۶۰–۸۰٪) حس انسانی را حفظ می‌کند.",
      en: "Snapping slightly off-time MIDI notes or audio hits onto the nearest rhythmic grid division; partial strength (60–80%) preserves human feel.",
    },
    analogy: {
      fa: "مثل تراز کردن خودکار متن در صفحه؛ اگر ۱۰۰ درصد سفت باشد حس دست‌نویس زنده از بین می‌رود.",
      en: "Like auto-aligning icons on a grid—tight when subtle, sterile if forced to 100%.",
    },
    inConversation: {
      fa: "«به‌جای کوانتایز ۱۰۰ درصد، روی ۷۰ درصد با کمی سویینگ بگذار تا گروو زنده بماند.»",
      en: "“Use 70% quantization strength so the keys stay tight without sounding robotic.”",
    },
    related: ["Groove", "Swing", "Piano Roll", "Subdivision"],
  },
  {
    term: "Velocity",
    fa: "وِلاسیتی (شدت ضربهٔ میدی)",
    category: "daw-midi-production",
    definition: {
      fa: "عددی بین ۰ تا ۱۲۷ در اطلاعات میدی که نشان می‌دهد نوازنده با چه قدرتی کلاویه یا پد را زده است؛ علاوه بر بلندی، طنین سازهای سمپل‌شده (نرم در برابر تیز) را تغییر می‌دهد.",
      en: "A MIDI value from 0 to 127 measuring how hard a key or drum pad was struck—controlling both volume and tonal brightness.",
    },
    analogy: {
      fa: "مثل ضربهٔ آرامِ انگشت روی طبل در برابر ضربهٔ محکم؛ فقط بلندتر نیست، رنگ صدا هم عوض می‌شود.",
      en: "Like tapping a snare softly versus rim-shotting it—the whole character shifts, not just volume.",
    },
    inConversation: {
      fa: "«ولاسیتی‌های یکنواخت روی ۱۲۷ باعث می‌شود درام میدی مثل مسلسل و مصنوعی شنیده شود.»",
      en: "“Vary your hi-hat velocities—flat 127 hits sound instantly like a machine gun.”",
    },
    related: ["MIDI", "Dynamics", "Sampler", "Piano Roll"],
  },
  {
    term: "Automation",
    fa: "اتومیشن (خودکارسازی پارامترها در طول زمان)",
    category: "daw-midi-production",
    definition: {
      fa: "ترسیم منحنی‌های تغییر خودکار برای ولوم، پن، کات‌آف فیلتر یا ریورب در طول آهنگ تا میکس ایستا نماند و مثل اجرای زنده نفس بکشد.",
      en: "Drawing time-based curves in a DAW to move faders, panning, filter cutoff, or reverb sends automatically throughout a song.",
    },
    analogy: {
      fa: "مثل داشتنِ ده دست نامرئی روی میز میکس که هر لحظه دقیقاً سر ثانیهٔ خودش دکمه‌ها را می‌چرخانند.",
      en: "Like invisible studio hands riding every fader and knob in perfect choreography.",
    },
    inConversation: {
      fa: "«ولوم وکال را در کورس ۱.۵ دسی‌بل و ریورب پایان جمله‌ها را با اتومیشن بالا ببر.»",
      en: "“Automate a +1.5 dB vocal lift and wider delay throws right as the chorus hits.”",
    },
    related: ["DAW", "Dynamics", "Cutoff Frequency", "Send / Return"],
  },
  {
    term: "VST / AU Plugin",
    fa: "پلاگین صوتی (VST / AU / AAX)",
    category: "daw-midi-production",
    definition: {
      fa: "افزونه‌های نرم‌افزاری که داخل DAW باز می‌شوند؛ در دو دستهٔ سازهای مجازی (سینت، پیانو، ارکستر) و افکت‌های پردازش صدا (EQ، کمپرسور، ریورب).",
      en: "Modular software instruments and audio effects (VST3, Audio Units, AAX) loaded inside a DAW to generate or process sound.",
    },
    analogy: {
      fa: "مثل اپلیکیشن‌هایی که روی گوشی نصب می‌کنی تا هر بار قابلیت تازه‌ای به استودیو اضافه شود.",
      en: "Like studio rack units and instruments you can plug infinitely into your DAW.",
    },
    inConversation: {
      fa: "«قبل از خرید ده پلاگین جدید، پلاگین‌های داخلی خود DAW را کامل یاد بگیر.»",
      en: "“Master your DAW’s stock EQ and compressor plugins before chasing third-party VSTs.”",
    },
    related: ["DAW", "Sampler", "Buffer Size", "Freeze / Bounce"],
  },
  {
    term: "Sampler",
    fa: "سمپلر (ساز نمونه‌پخش‌کن)",
    category: "daw-midi-production",
    definition: {
      fa: "ابزار یا پلاگینی که فایل‌های ضبط‌شدهٔ واقعی (مثل صدای پیانو، درام یا ویولن) را روی کلیدهای میدی می‌چیند تا بتوانی با کلاویه آن‌ها را در هر نت و شدتی بنوازی.",
      en: "An instrument that loads recorded audio snippets (acoustic pianos, drums, orchestras, vocals) and maps them across a MIDI keyboard.",
    },
    analogy: {
      fa: "مثل کلکسیونرِ صدا که تک‌تک نت‌های یک پیانوی گرند واقعی را ضبط کرده و زیر انگشتان تو گذاشته است.",
      en: "Like bottling every note of a real concert grand or drum kit so you can play it from MIDI.",
    },
    inConversation: {
      fa: "«سمپلرهای مدرن برای هر نت چندین لایه ولاسیتی و تکرار متفاوت (Round Robin) دارند تا مصنوعی نشوند.»",
      en: "“Drop that one-shot snare into a sampler and layer it beneath the acoustic kit.”",
    },
    related: ["MIDI", "Velocity", "Articulation", "Loop"],
  },
  {
    term: "Loop",
    fa: "لوپ (حلقهٔ تکرارشونده)",
    category: "daw-midi-production",
    definition: {
      fa: "بخش کوتاه صوتی یا میدی (معمولاً ۲، ۴ یا ۸ میزان) که ابتدا و انتهایش بی‌درز به هم وصل می‌شود تا به‌عنوان بستر ریتمیک یا ایدهٔ اولیه تکرار گردد.",
      en: "A seamless repeating audio or MIDI segment (usually 2, 4, or 8 bars) used to build rhythmic beds, grooves, or live-looping performances.",
    },
    analogy: {
      fa: "مثل نوار کاستی که دو سرش را به هم چسبانده‌ای تا یک گروو بی‌وقفه بچرخد.",
      en: "Like an endless musical carousel turning smoothly bar after bar.",
    },
    inConversation: {
      fa: "«تلهٔ لوپ ۸میزانی را بشکن و سریع فرم کامل ورس و کورس را روی تایم‌لاین بچین.»",
      en: "“Break out of the 8-bar loop trap early by sketching your verse and chorus structure.”",
    },
    related: ["Ostinato", "Sampler", "Time-Stretching", "Arrangement"],
  },
  {
    term: "Stem",
    fa: "استم (فایل تفکیک‌شدهٔ گروه‌های ساز)",
    category: "daw-midi-production",
    definition: {
      fa: "فایل‌های صوتیِ استریوی هم‌زمان‌شده از هر خانوادهٔ اصلی یک قطعه (مثلاً استم درام، استم بیس، استم سازها، استم وکال) برای ریمیکس، اجرای زنده یا مسترینگ استمی.",
      en: "Synchronized stereo sub-mixes grouped by instrument family (Drums, Bass, Music, Vocals) exported for remixes, sync licensing, or stem mastering.",
    },
    analogy: {
      fa: "مثل لایه‌های جداگانهٔ فتوشاپ (پس‌زمینه، شخصیت، متن) به‌جای یک عکسِ یک‌تکه و تخت.",
      en: "Like separate Photoshop layers so someone can adjust the vocals without touching the drums.",
    },
    inConversation: {
      fa: "«برای لایسنس فیلم (Sync)، همیشه نسخهٔ بی‌کلام و استم‌های جداگانه را هم از پروژه خروجی بگیر.»",
      en: "“Always bounce clean stems and an instrumental pass before archiving a finished track.”",
    },
    related: ["Track & Bus", "Freeze / Bounce", "Sync Licensing", "Mastering"],
  },
  {
    term: "Track & Bus",
    fa: "ترک و باس (گروه‌بندی کانال‌ها)",
    category: "daw-midi-production",
    definition: {
      fa: "ترک کانالِ تکیِ یک ساز است و باس (Bus/Group) کانالی است که چندین ترک هم‌خانواده (مثل همهٔ میکروفون‌های درام یا هم‌خوان‌ها) به آن هدایت می‌شوند تا با هم کنترل و پردازش شوند.",
      en: "A Track holds a single recording or instrument, while a Bus sums multiple related tracks (e.g., all drums or backing vocals) for unified control and glue.",
    },
    analogy: {
      fa: "ترک‌ها مثل خیابان‌های فرعی‌اند که همگی وارد یک بزرگراه مشترک (باس) می‌شوند تا ترافیک یکجا مدیریت شود.",
      en: "Tracks are individual lanes merging onto one highway (bus) controlled by a single fader.",
    },
    inConversation: {
      fa: "«همهٔ ترک‌های درام را به یک Drum Bus بفرست و با یک کمپرسور ملایم به هم بچسبان.»",
      en: "“Route every vocal double to a Vocal Bus so one fader and compressor glues them together.”",
    },
    related: ["Send / Return", "Stem", "Parallel Compression", "DAW"],
  },
  {
    term: "Send / Return",
    fa: "سِند و ریترن (مسیر موازی افکت)",
    category: "daw-midi-production",
    definition: {
      fa: "فرستادن یک کپی از صدای چندین ترک به یک کانال مشترکِ ریورب یا دیلی (Aux/Return) تا هم مصرف CPU کم شود و هم همهٔ سازها انگار در یک اتاق واقعی بنوازند.",
      en: "Routing copies of multiple tracks into a shared auxiliary effect channel (reverb or delay) to blend instruments in one cohesive space.",
    },
    analogy: {
      fa: "مثل قرار دادن همهٔ اعضای گروه در یک سالن مشترک به‌جای ساختن اتاقک جداگانه برای هر نوازنده.",
      en: "Like placing the whole band in one shared hall instead of putting each player in a different room.",
    },
    inConversation: {
      fa: "«ریورب را به‌جای اینسرت روی ترک، از طریق Send/Return بگذار تا بتوانی ریورب را جداگانه EQ کنی.»",
      en: "“Put reverb on a Send/Return so you can high-pass the reverb tail without thinning the dry vocal.”",
    },
    related: ["Track & Bus", "Reverb", "Delay", "Parallel Compression"],
  },
  {
    term: "Freeze / Bounce",
    fa: "فریز و بانس (تبدیل به صوت)",
    category: "daw-midi-production",
    definition: {
      fa: "تبدیل موقت یا دائم یک ترک سنگینِ میدی و پلاگین‌ها به فایل صوتیِ آماده (Audio) برای آزاد کردن CPU و تثبیت تصمیم‌های خلاقانه پیش از میکس.",
      en: "Rendering CPU-heavy virtual instruments and plugin chains into plain audio files—temporarily (Freeze) or permanently (Bounce/Commit).",
    },
    analogy: {
      fa: "مثل پختن کیک و گذاشتنش روی سینی تا دیگر مجبور نباشی هر بار تمام مواد اولیه را از صفر هم بزنی.",
      en: "Like baking a finished layer so your computer plays a light audio file instead of recalculating 12 plugins.",
    },
    inConversation: {
      fa: "«اگر سیستم وسط پروژه تق‌تق می‌کند، ترک‌های ارکسترال سنگین را Freeze کن.»",
      en: "“Freeze heavy synth tracks to free CPU and commit to great sound choices.”",
    },
    related: ["Stem", "VST / AU Plugin", "Buffer Size", "DAW"],
  },
  {
    term: "Comping",
    fa: "کامپینگ (گلچین بهترین برداشت‌ها)",
    category: "daw-midi-production",
    definition: {
      fa: "ضبط چندین برداشت پیاپی (Takes) از آواز یا سولو و سپس برش و اتصالِ بی‌درزِ بهترین جمله و کلمه از هر برداشت برای ساخت یک اجرای بی‌نقص.",
      en: "Recording multiple takes of a vocal or solo and seamlessly stitching the strongest phrases from each pass into one master performance.",
    },
    analogy: {
      fa: "مثل تدوینگر فیلم که بهترین لبخند و لحن را از میان پنج برداشت مختلف یک صحنه انتخاب می‌کند.",
      en: "Like a film editor assembling the single most electric performance from five takes.",
    },
    inConversation: {
      fa: "«چهار برداشت کامل از کورس بگیر؛ بعد با کامپینگ بهترین حس و بهترین کوک را کنار هم می‌چینیم.»",
      en: "“Track four full vocal passes—we’ll comp the strongest emotion line by line afterward.”",
    },
    related: ["Pitch Correction", "DAW", "Condenser Microphone", "Phrase"],
  },
  {
    term: "Pitch Correction",
    fa: "اصلاح کوک آواز (تیون کردن)",
    category: "daw-midi-production",
    definition: {
      fa: "تصحیح ظریف و نامحسوسِ لغزش‌های کوک در ضبط آواز (با ابزارهایی مثل Melodyne یا Auto-Tune) یا استفادهٔ خلاقانهٔ سریع از آن به‌عنوان افکت مدرن پاپ و هیپ‌هاپ.",
      en: "Subtle transparent tuning of off-pitch vocal notes (Melodyne, Auto-Tune)—or fast hard-tuned retune speeds used as a modern stylistic effect.",
    },
    analogy: {
      fa: "مثل روتوش ملایم نور در عکاسی: اگر ظریف باشد طبیعی و حرفه‌ای است، اگر افراطی شود مصنوعی و رباتیک.",
      en: "Like subtle photo retouching—invisible when done with restraint, robotic if pushed to 0 ms.",
    },
    inConversation: {
      fa: "«موقع اصلاح کوک، ویبراتو و لغزش طبیعیِ شروع نت را دست نزن تا حس انسانی خواننده حفظ شود.»",
      en: "“Leave natural vocal scoops and vibrato untouched during pitch correction so it stays human.”",
    },
    related: ["Pitch", "Comping", "Vibrato", "Relative Pitch"],
  },
  {
    term: "Time-Stretching",
    fa: "کشش زمانی صدا (تایم‌استرچ)",
    category: "daw-midi-production",
    definition: {
      fa: "تند یا کند کردنِ سرعت یک فایل صوتی بدون تغییر دادن گام و زیروبمی آن (یا برعکس) با کمک الگوریتم‌های DSP مثل Elastique یا Warp در DAW.",
      en: "Speeding up or slowing down an audio clip to match a new BPM without shifting its pitch (or shifting pitch without changing speed).",
    },
    analogy: {
      fa: "مثل کشیدن یا جمع کردن یک فنرِ صوتی در حالی که رنگ نت‌ها ثابت می‌ماند.",
      en: "Like stretching an elastic band of audio to fit a new tempo while keeping every note in tune.",
    },
    inConversation: {
      fa: "«لوپ پرکاشن ۱۱۰ BPM را با تایم‌استرچ روی تمپوی ۱۲۰ پروژه قفل کن.»",
      en: "“Time-stretch the 110 BPM drum break to lock cleanly onto our 120 BPM grid.”",
    },
    related: ["Loop", "Tempo (BPM)", "Granular Synthesis", "Quantization"],
  },
  {
    term: "Buffer Size",
    fa: "اندازهٔ بافر صوتی (بافرسایز)",
    category: "daw-midi-production",
    definition: {
      fa: "تعداد نمونه‌هایی (مثلاً ۶۴، ۱۲۸ یا ۱۰۲۴ سمپل) که کامپیوتر پیش از پخش پردازش می‌کند: بافر کوچک = تأخیر کم برای ضبط؛ بافر بزرگ = توان CPU بیشتر برای میکس سنگین.",
      en: "The audio sample window given to your CPU to process plugins: small (64–128) for low-latency recording, large (512–1024) for heavy mixing.",
    },
    analogy: {
      fa: "مثل سینیِ پیشخدمت: سینی کوچک یعنی سفارش فوری می‌رسد (تأخیر کم)، سینی بزرگ یعنی کل میزها یکجا بدون فشار حمل می‌شوند.",
      en: "Like a waiter’s tray—tiny trays serve fast with low wait; big trays carry heavy loads without dropping dishes.",
    },
    inConversation: {
      fa: "«ضبط تمام شد؟ بافرسایز را روی ۵۱۲ یا ۱۰۲۴ ببر تا پلاگین‌های میکس بی‌وقفه اجرا شوند.»",
      en: "“Done recording? Raise buffer size to 1024 samples so your mix plugins never crackle.”",
    },
    related: ["Latency", "Sample Rate", "Freeze / Bounce", "Audio Interface"],
  },
  {
    term: "Template",
    fa: "تمپلیت استودیویی (قالب آمادهٔ پروژه)",
    category: "daw-midi-production",
    definition: {
      fa: "پروژهٔ پیش‌ساخته در DAW با ترک‌ها، باس‌ها، رنگ‌بندی، ریورب‌های سند و سازهای محبوبِ از پیش آماده تا به محض آمدن ایده در ۵ ثانیه شروع به ضبط کنید.",
      en: "A pre-wired DAW starter session with color-coded tracks, buses, reverb sends, and favorite instruments ready the second inspiration strikes.",
    },
    analogy: {
      fa: "مثل میز نقاش که قلم‌موها و رنگ‌های اصلی همیشه تمیز و آمادهٔ کار رویش چیده شده‌اند.",
      en: "Like a chef’s mise en place—every bus and send prepped so you stay in creative flow.",
    },
    inConversation: {
      fa: "«داشتن یک تمپلیت میکس استاندارد باعث می‌شود هر پروژه را با سرعت و انسجام دو برابر تمام کنی.»",
      en: "“Building a clean DAW template saves 20 minutes of routing setup on every single track.”",
    },
    related: ["DAW", "Track & Bus", "Send / Return", "Arrangement"],
  },
];
