import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Music Glossary Part 3/6: Persian Radif & World Modes (18) + Acoustics & Psychoacoustics (18) = 36 terms.
 * Consumed by: src/data/music/glossary/index.ts
 */
export const musicTermsPersianAcoustics: GlossaryTerm[] = [
  {
    term: "Radif",
    fa: "ردیف موسیقی ایرانی",
    category: "persian-world-music",
    definition: {
      fa: "مجموعهٔ مدوّن و میراث تاریخیِ صدها ملودی الگو (گوشه) در هفت دستگاه و پنج آواز که زبان، دستور و منبع اصلی بداهه‌نوازی در موسیقی کلاسیک ایرانی است.",
      en: "The codified repertoire of hundreds of traditional melodic models (goushehs) organized into seven dastgahs and five avazes, forming the grammar of Persian classical music.",
    },
    analogy: {
      fa: "مثل دیوانِ کامل دستور زبان و ضرب‌المثل‌ها: نوازنده آن را حفظ می‌کند تا بعداً بتواند شعرهای تازه و بداههٔ خودش را بگوید.",
      en: "Like an entire literary canon memorized by a poet so they can improvise original verse fluently.",
    },
    inConversation: {
      fa: "«یادگیری ردیف میرزا عبدالله به نوازندهٔ تار یاد می‌دهد چطور از درآمد شور به اوج شهناز برود.»",
      en: "“Studying the Radif teaches a musician how to travel organically from opening phrases to climax.”",
    },
    spotlight: "niche",
    related: ["Dastgah", "Gousheh", "Avaz", "Improvisation"],
  },
  {
    term: "Dastgah",
    fa: "دستگاه (نظام مُدال ایرانی)",
    category: "persian-world-music",
    definition: {
      fa: "یک نظامِ کاملِ مُدال و سیری از گوشه‌های پیوسته در موسیقی ایرانی (هفت دستگاه: شور، ماهور، همایون، سه‌گاه، چهارگاه، نوا و راست‌پنج‌گاه) با نت شاهد و ایست مشخص.",
      en: "A complete modal system and narrative sequence of goushehs in Persian classical music (seven dastgahs: Shur, Mahur, Homayun, Segah, Chahargah, Nava, Rast-Panjgah).",
    },
    analogy: {
      fa: "مثل یک سرزمین کامل با چندین شهر (گوشه): گام فقط نام یک شهر است، اما دستگاه کل نقشهٔ سفر از ورود تا فرود است.",
      en: "Like an entire scenic journey through related valleys—not a static scale, but an arc of moods.",
    },
    inConversation: {
      fa: "«هر دستگاه یک شخصیت عاطفی ویژه دارد؛ ماهور حماسی و روشن است و شور عمیق و عارفانه.»",
      en: "“Each dastgah carries its own emotional universe—Mahur feels stately, while Shur feels deeply reflective.”",
    },
    spotlight: "niche",
    related: ["Radif", "Gousheh", "Shur", "Mahur"],
  },
  {
    term: "Gousheh",
    fa: "گوشه (ملودی الگو در ردیف)",
    category: "persian-world-music",
    definition: {
      fa: "هر یک از قطعات کوتاهِ ملودیک و الگوساز درون یک دستگاه (مانند درآمد، شهناز، عراق یا بیداد) که با جابه‌جایی نت شاهد و محدودهٔ صوتی، مسیر عاطفی اجرا را پیش می‌برد.",
      en: "An individual melodic model or mini-piece within a dastgah that shifts pitch focus and emotional intensity along the performance arc.",
    },
    analogy: {
      fa: "مثل فصل‌های یک رمان: هر گوشه زاویهٔ دید و اوج تازه‌ای به داستان اصلی دستگاه اضافه می‌کند.",
      en: "Like chapters in a novel—each gousheh explores a fresh register before returning home.",
    },
    inConversation: {
      fa: "«خواننده با ورود به گوشهٔ بیداد در همایون به اوجِ عاطفی آواز رسید.»",
      en: "“Stepping into a higher gousheh lifts the entire emotional tension of the improvisation.”",
    },
    spotlight: "niche",
    related: ["Radif", "Dastgah", "Avaz", "Tahrir"],
  },
  {
    term: "Avaz",
    fa: "آواز (متر آزاد و پنج آواز فرعی)",
    category: "persian-world-music",
    definition: {
      fa: "هم به معنای اجرای مترآزاد و شاعرانهٔ موسیقی ایرانی (بر پایهٔ وزن عروضی شعر نه متر ثابت) و هم به معنای پنج آواز منشعب از دستگاه‌ها (ابوعطا، بیات ترک، افشاری، دشتی، اصفهان).",
      en: "Both the unmetered, speech-rhythm vocal/instrumental style of Persian music and the five subsidiary modal systems (Bayat-e Esfahan, Dashti, Afshari, Abu-Ata, Bayat-e Tork).",
    },
    analogy: {
      fa: "مثل نقاشی با قلم‌موی آزاد روی هوا—تنبک کنار می‌رود تا نبض شعر جایگزین مترونوم شود.",
      en: "Like poetic recitation set to pure melody where breath replaces the metronome.",
    },
    inConversation: {
      fa: "«پس از پیش‌درآمد و چهارمضراب، نوبت آوازِ بی‌ضرب در دشتی است.»",
      en: "“After the rhythmic overture, the ensemble pauses for an unmetered avaz dialogue.”",
    },
    spotlight: "niche",
    related: ["Radif", "Dastgah", "Rubato", "Tahrir"],
  },
  {
    term: "Koron",
    fa: "کُرُن (ربع‌پرده بم‌تر)",
    category: "persian-world-music",
    definition: {
      fa: "علامت عرضیِ اختصاصی موسیقی ایرانی (ابداع علینقی وزیری) که نت را تقریباً یک‌چهارم پرده (بین بکار و بمل) بم‌تر می‌کند و رنگ منحصربه‌فرد دستگاه‌هایی مثل شور و سه‌گاه را می‌سازد.",
      en: "A Persian microtonal accidental lowering a pitch by roughly a quarter-tone (half-flat), creating the unmistakable color of Shur and Segah.",
    },
    analogy: {
      fa: "مثل رنگ فیروزه‌ای که دقیقاً بین آبی و سبز است و روی پیانوی ۱۲کلیدی استاندارد اصلاً وجود ندارد.",
      en: "Like a shade of teal sitting right between two piano keys—essential to Persian expression.",
    },
    inConversation: {
      fa: "«بدون می کُرُن و سی کُرُن، اجرای دستگاه شور شبیه گام مینور غربی و بی‌روح می‌شود.»",
      en: "“Without the koron microtone, Persian modes lose their signature poignant color.”",
    },
    spotlight: "niche",
    related: ["Sori", "Quarter Tone", "Shur", "Dastgah"],
  },
  {
    term: "Sori",
    fa: "سُری (ربع‌پرده زیرتر)",
    category: "persian-world-music",
    definition: {
      fa: "علامت عرضیِ اختصاصی موسیقی ایرانی که ارتفاع نت را تقریباً یک‌چهارم پرده (نیم‌دیز) زیرتر می‌کند؛ به‌ویژه در کوک و فواصل دستگاه چهارگاه و گوشه‌های خاص به کار می‌رود.",
      en: "A Persian microtonal accidental raising a pitch by roughly a quarter-tone (half-sharp), prominently heard in Chahargah.",
    },
    analogy: {
      fa: "مثل قرینهٔ بالاروندهٔ کرن: یک پلهٔ میانی درخشان بین نت بکار و دیز.",
      en: "Like the upward mirror of koron—a bright microtonal step halfway to a sharp.",
    },
    inConversation: {
      fa: "«در دستگاه چهارگاه، نت‌های رِ کُرُن و لا کُرُن یا فا سُری آن حس باشکوه و پرفراز را می‌سازند.»",
      en: "“Sori and koron inflections give Chahargah its unmistakable regal shimmer.”",
    },
    spotlight: "niche",
    related: ["Koron", "Quarter Tone", "Chahargah", "Pitch"],
  },
  {
    term: "Quarter Tone",
    fa: "ربع‌پرده (ریزپرده)",
    category: "persian-world-music",
    definition: {
      fa: "فاصله‌ای برابر با حدود نصف نیم‌پرده (۵۰ سنت) که ستون فقرات موسیقی ایرانی، عربی و ترکی است و روی سازهایی مثل تار، سه‌تار، کمانچه و عود با ظرافت اجرا می‌شود.",
      en: "A microtonal interval roughly half a semitone (~50 cents), foundational to Persian dastgah and Middle Eastern maqam traditions.",
    },
    analogy: {
      fa: "مثل داشتنِ ۲۴ رنگ به‌جای ۱۲ رنگ در جعبهٔ مدادرنگی برای کشیدن سایه‌روشن‌های ظریف‌تر.",
      en: "Like doubling the resolution of a pitch ruler to capture subtler emotional shades.",
    },
    inConversation: {
      fa: "«برای نواختن ربع‌پرده روی سینتی‌سایزر باید جدول کوک میکروتونال (Scala/MTS) بارگذاری کنی.»",
      en: "“Load a microtonal tuning table in your synth to play authentic quarter tones.”",
    },
    spotlight: "niche",
    related: ["Koron", "Sori", "Semitone", "Maqam"],
  },
  {
    term: "Shur",
    fa: "دستگاه شور",
    category: "persian-world-music",
    definition: {
      fa: "مادرِ دستگاه‌های موسیقی ایرانی با درجهٔ دوم کُرُن و حال‌وهوایی ژرف، محزون و عارفانه که چهار آواز بزرگ (ابوعطا، دشتی، افشاری، بیات ترک) از آن منشعب می‌شوند.",
      en: "The 'mother dastgah' of Persian music, defined by its lowered microtonal second degree and profound, contemplative mood.",
    },
    analogy: {
      fa: "مثل تنهٔ کهن‌سال درخت موسیقی ایرانی که بیشترین شاخه‌ها و آوازها از آن می‌رویند.",
      en: "Like the ancient trunk of Persian classical music from which four major avazes branch.",
    },
    inConversation: {
      fa: "«اگر تازه وارد موسیقی ایرانی شده‌ای، گوش‌سپاری را از دستگاه شور و آواز دشتی شروع کن.»",
      en: "“Shur is the gateway into understanding Persian microtonal phrasing.”",
    },
    spotlight: "niche",
    related: ["Dastgah", "Koron", "Radif", "Avaz"],
  },
  {
    term: "Mahur",
    fa: "دستگاه ماهور",
    category: "persian-world-music",
    definition: {
      fa: "دستگاهی باشکوه، روشن و غالباً بدون ربع‌پرده در درآمد که از نظر فواصل بسیار نزدیک به گام ماژور غربی است اما در گوشه‌هایی مثل دلکش و شکسته وارد رنگ‌های میکروتونال می‌شود.",
      en: "A stately, radiant Persian dastgah whose opening closely mirrors the Western major scale before modulating into rich microtonal goushehs.",
    },
    analogy: {
      fa: "مثل تالار آینه‌کاری‌شدهٔ پرنور که ناگهان از پنجره‌ای به حیاطی عارفانه (دلکش) باز می‌شود.",
      en: "Like a sunlit ceremonial hall that later opens into deeply expressive microtonal corridors.",
    },
    inConversation: {
      fa: "«ماهور بهترین پل برای نوازندگانی است که از موسیقی کلاسیک غربی وارد ردیف می‌شوند.»",
      en: "“Mahur bridges Western major tonality and classical Persian gousheh storytelling.”",
    },
    spotlight: "niche",
    related: ["Dastgah", "Major Scale", "Gousheh", "Radif"],
  },
  {
    term: "Chahargah",
    fa: "دستگاه چهارگاه",
    category: "persian-world-music",
    definition: {
      fa: "دستگاهی پرصلابت، حماسی و متقارن با دو دانگِ همسان دارای فواصل کُرُن (مثل رِ کُرُن و لا کُرُن)؛ محبوب برای اجراهای پرانرژی، چهارمضراب‌های تند و حماسه‌سرایی.",
      en: "A bold, symmetrical, heroic Persian dastgah built on two matching microtonal tetrachords—favored for dramatic epics and energetic pieces.",
    },
    analogy: {
      fa: "مثل معماری طاق‌های متقارن و استوار که هم شکوه دارد و هم ضرباهنگ پیروزمندانه.",
      en: "Like monumental twin arches—symmetrical, triumphant, and brimming with energy.",
    },
    inConversation: {
      fa: "«چهارمضراب در دستگاه چهارگاه با ریتم تند ۶/۸ سالن را به وجد می‌آورد.»",
      en: "“Chahargah’s symmetrical microtones lend themselves to heroic, driving rhythms.”",
    },
    spotlight: "niche",
    related: ["Dastgah", "Sori", "Koron", "Chaharmezrab"],
  },
  {
    term: "Tasnif",
    fa: "تصنیف (ترانهٔ کلاسیک ضربی)",
    category: "persian-world-music",
    definition: {
      fa: "قطعهٔ آوازیِ ضربی و باکلام در موسیقی سنتی ایرانی (مانند آثار عارف قزوینی و شیدا) که معمولاً پس از بخش آواز بی‌ضرب اجرا می‌شود و پیام شاعرانهٔ قطعه را تثبیت می‌کند.",
      en: "A metered, composed vocal song in Persian classical music typically performed after the unmetered avaz to bring rhythmic closure.",
    },
    analogy: {
      fa: "مثل کورسِ ماندگار و هم‌نوا در پایان یک گفت‌وگوی شاعرانه.",
      en: "Like the memorable metered song chapter anchoring a traditional Persian suite.",
    },
    inConversation: {
      fa: "«در کنسرت سنتی معمولاً بعد از اوج آواز، با یک تصنیف روان تنبک و گروه دوباره همراه می‌شوند.»",
      en: "“The tasnif brings the entire ensemble and percussion back together in a unified pulse.”",
    },
    related: ["Avaz", "Reng", "Dastgah", "Melody"],
  },
  {
    term: "Reng",
    fa: "رِنگ (قطعهٔ سازیِ رقصان و پایانی)",
    category: "persian-world-music",
    definition: {
      fa: "قطعهٔ سازیِ پرانرژی و ریتمیک (غالباً در متر ۶/۸ یا ۲/۴) که در پایان اجرای یک دستگاه نواخته می‌شود و فضای جدی آواز را با شادی و حرکت به پایان می‌رساند.",
      en: "A lively, dance-inspired instrumental piece (often in 6/8) performed as the jubilant finale of a Persian classical suite.",
    },
    analogy: {
      fa: "مثل رقص پایانیِ یک جشن بعد از گفت‌وگوهای عمیق شبانه.",
      en: "Like the festive closing dance after a deeply contemplative performance.",
    },
    inConversation: {
      fa: "«اجرای ماهور با رنگ حربی و ریتم تند تنبک به پایان رسید.»",
      en: "“They closed the concert with a sparkling 6/8 reng that had the audience clapping.”",
    },
    related: ["Tasnif", "Chaharmezrab", "Ostinato", "Tombak"],
  },
  {
    term: "Chaharmezrab",
    fa: "چهارمضراب",
    category: "persian-world-music",
    definition: {
      fa: "قطعهٔ سازیِ سریع، تکنیکی و ضربی روی یک الگوی مضرابی تکراری و نت واخوان (پدال) که مهارت نوازندهٔ تار، سنتور یا سه‌تار را به نمایش می‌گذارد.",
      en: "A fast, virtuosic metered instrumental piece built over a recurring plectrum pattern and drone string showcasing technical mastery.",
    },
    analogy: {
      fa: "مثل دویدنِ برق‌آسا روی یک ریل ریتمیک در حالی که ملودی مدام روی آن برق می‌زند.",
      en: "Like an athletic sprint over a rhythmic ostinato where the melody glints on top.",
    },
    inConversation: {
      fa: "«یک چهارمضراب دقیق در میانهٔ کنسرت، انرژی فضا را پیش از آواز دوم بیدار می‌کند.»",
      en: "“A crisp chaharmezrab electrifies the room between two free-rhythm vocal sections.”",
    },
    spotlight: "niche",
    related: ["Reng", "Tar & Setar", "Santur", "Chahargah"],
  },
  {
    term: "Tahrir",
    fa: "تحریر (غلت آوازی ایرانی)",
    category: "persian-world-music",
    definition: {
      fa: "تکنیک شاخص آواز ایرانی شامل پرش‌های سریع، ظریف و شبه‌بلبلی حنجره میان نت‌های نزدیک که به کلام شاعرانه اوج احساسی و امضای ایرانی می‌دهد.",
      en: "The hallmark ornament of Persian classical singing—rapid, crystalline glottal flips and melismatic trills conveying intense emotion.",
    },
    analogy: {
      fa: "مثل چهچههٔ بلبل یا موج‌های ریزِ نور روی آبِ روان؛ ظرافتش در کنترل نفس است نه فریاد.",
      en: "Like a nightingale’s filigree—controlled vocal agility that turns a single syllable into lace.",
    },
    inConversation: {
      fa: "«تحریر چکشی و تحریر غلتان هر کدام حس متفاوتی در گوشهٔ عشاق ایجاد می‌کنند.»",
      en: "“Masterful tahrir ornaments give classical Persian vocals their unmistakable expressive sweep.”",
    },
    spotlight: "niche",
    related: ["Avaz", "Gousheh", "Vibrato", "Articulation"],
  },
  {
    term: "Tar & Setar",
    fa: "تار و سه‌تار",
    category: "persian-world-music",
    definition: {
      fa: "دو ساز محوری زهیِ پرده‌بند در موسیقی ایرانی: تار با کاسهٔ دوقلوی پوست‌دار و مضراب برنجی (پرحجم و رسا) و سه‌تار با کاسهٔ چوبی و زخمهٔ ناخن (لطیف و درون‌گرا).",
      en: "Twin pillars of Persian plucked lutes: the skin-topped, plectrum-played Tar (bold, resonant) and the wooden, fingernail-plucked Setar (intimate, meditative).",
    },
    analogy: {
      fa: "تار مثل سخنرانِ پرطنین تالار است و سه‌تار مثل نجوای صمیمیِ شبانه در خلوت.",
      en: "The Tar projects like a concert storyteller, while the Setar speaks like an intimate confidant.",
    },
    inConversation: {
      fa: "«پردهٔ متحرک روی دستهٔ تار و سه‌تار امکان اجرای دقیق تمام ربع‌پرده‌های ردیف را می‌دهد.»",
      en: "“Tied gut frets on the Tar and Setar can be adjusted precisely for microtonal dastgah tuning.”",
    },
    related: ["Radif", "Fretboard", "Chaharmezrab", "Glissando"],
  },
  {
    term: "Santur",
    fa: "سنتور",
    category: "persian-world-music",
    definition: {
      fa: "ساز ذوزنقه‌ایِ زهی-کوبه‌ای ایرانی با ۷۲ سیم و دو مضراب چوبی ظریف که با ضربهٔ سریع روی سیم‌ها طنینی درخشان، زنگ‌دار و پیوسته ایجاد می‌کند.",
      en: "The traditional Persian hammered dulcimer with 72 strings struck by feather-light wooden mallets (mezrabs), yielding a shimmering, harp-like resonance.",
    },
    analogy: {
      fa: "مثل پیانویی بی‌کلاویه که مستقیم با دو چوب ظریف روی قلب سیم‌هایش می‌نوازی.",
      en: "Like playing straight onto the glowing strings of a harp with tiny wooden hammers.",
    },
    inConversation: {
      fa: "«برای رفتن از ماهور به شور روی سنتور، باید جای خرک‌ها و کوک چند سیم را عوض کنی.»",
      en: "“Shifting the santur’s movable bridges re-tunes the instrument for a new dastgah.”",
    },
    related: ["Chaharmezrab", "Dastgah", "Timbre", "Harmonics"],
  },
  {
    term: "Tombak",
    fa: "تنبک (ضرب ایرانی)",
    category: "persian-world-music",
    definition: {
      fa: "ساز کوبه‌ایِ جامی‌شکل و اصلیِ موسیقی ایرانی که با ده انگشت روی پوست آن طیف وسیعی از صداهای بمِ «تُم»، زیرِ «بَک»، «ریز» و «پُلنگ» تولید می‌شود.",
      en: "Iran’s principal goblet drum played with nuanced multi-finger techniques producing deep bass 'tom', crisp edge 'bak', and silky rolls.",
    },
    analogy: {
      fa: "مثل ارکستر کوبه‌ایِ کوچک در دستان یک نوازنده که هم نبض بم دارد و هم ظرافت گفتاری.",
      en: "Like an entire percussion palette in two hands—combining warm bass resonance with rapid finger articulation.",
    },
    inConversation: {
      fa: "«تنبک‌نواز حرفه‌ای در همراهی با تصنیف، سایه‌روشنِ داینامیک آواز را هم‌نفس دنبال می‌کند.»",
      en: "“Great tombak playing breathes dynamically alongside the melody rather than overpowering it.”",
    },
    related: ["Percussion", "Odd Meter", "Reng", "Groove"],
  },
  {
    term: "Maqam",
    fa: "مقام (نظام مُدال خاورمیانه)",
    category: "persian-world-music",
    definition: {
      fa: "نظام مُدال و ملودیکِ موسیقی عربی، ترکی و برخی نواحی ایران (مثل موسیقی مقامی خراسان و کردستان) با ساختار جنس‌ها (تتراکوردها)، ریزپرده‌ها و مسیرهای سیر مشخص.",
      en: "The modal melodic system of Arabic, Turkish, and regional Iranian folk music defined by microtonal tetrachords (ajnas) and characteristic phrases.",
    },
    analogy: {
      fa: "مثل خویشاوند نزدیکِ دستگاه ایرانی در سرزمین‌های همسایه با الفبا و قواعد سیر مخصوص به خود.",
      en: "Like the sibling modal universe to Persian dastgah across Middle Eastern and Anatolian music.",
    },
    inConversation: {
      fa: "«مقام حجاز با فاصلهٔ دوم افزوده‌اش یکی از شناخته‌شده‌ترین رنگ‌های ملودیک در شرق و فلامنکو است.»",
      en: "“Maqam Hijaz’s augmented second creates an unmistakable evocative tension.”",
    },
    spotlight: "niche",
    related: ["Dastgah", "Quarter Tone", "Mode", "Radif"],
  },
  {
    term: "Sound Wave",
    fa: "موج صوتی",
    category: "acoustics-psychoacoustics",
    definition: {
      fa: "تغییراتِ متناوبِ فشردگی و انبساط مولکول‌های هوا که از منبع لرزنده (سیم، پردهٔ طبل یا اسپیکر) با سرعت حدود ۳۴۳ متر بر ثانیه به پردهٔ گوش می‌رسد.",
      en: "Alternating compressions and rarefactions of air pressure traveling from a vibrating source to the eardrum at ~343 m/s.",
    },
    analogy: {
      fa: "مثل موج‌های دایره‌ای روی سطح استخر بعد از افتادن یک سنگ—آب خودش سفر نمی‌کند، فشار و انرژی موج منتقل می‌شود.",
      en: "Like ripples spreading across a pond—air molecules oscillate back and forth to carry energy.",
    },
    inConversation: {
      fa: "«شکل موج صوتی در DAW به تو نشان می‌دهد کدام لحظه‌ها ضربهٔ بلند و کدام‌ها سکوت دارند.»",
      en: "“Inspecting the sound wave lets you spot loud transients and silent breaths immediately.”",
    },
    related: ["Frequency (Hz)", "Amplitude", "Phase", "Sine Wave"],
  },
  {
    term: "Frequency (Hz)",
    fa: "بسامد / فرکانس (هرتز)",
    category: "acoustics-psychoacoustics",
    definition: {
      fa: "تعداد چرخه‌های کامل لرزش موج صوتی در هر ثانیه؛ گوش انسان حدود ۲۰ هرتز (بم‌ترین لرزش ساب‌بیس) تا ۲۰٬۰۰۰ هرتز (زیرترین درخشش هوا) را می‌شنود.",
      en: "The number of complete sound-wave cycles per second (Hertz); human hearing spans roughly 20 Hz (deep sub-bass) to 20,000 Hz (air).",
    },
    analogy: {
      fa: "مثل سرعتِ زدن بال: بال زدن کندِ زنبور صدای بم (۱۰۰ هرتز) و بال زدن سریع پشه صدای زیر (۱۰۰۰ هرتز) می‌سازد.",
      en: "Like wingbeat speed—slow heavy flaps hum low, rapid vibrations buzz high.",
    },
    inConversation: {
      fa: "«محدودهٔ ۲۰۰ تا ۴۰۰ هرتز جایی است که اگر شلوغ شود میکس گِل‌آلود و خفه به نظر می‌رسد.»",
      en: "“Excess energy between 200 and 400 Hz is the #1 culprit behind a muddy mix.”",
    },
    related: ["Pitch", "Fundamental Frequency", "EQ (Equalization)", "Sound Wave"],
  },
  {
    term: "Amplitude",
    fa: "دامنهٔ موج (شدت صدا)",
    category: "acoustics-psychoacoustics",
    definition: {
      fa: "ارتفاعِ قلهٔ موج صوتی از خط وسط؛ هرچه دامنه بیشتر باشد، تغییر فشار هوا بزرگ‌تر و صدای درک‌شده بلندتر است.",
      en: "The height or intensity of a sound wave’s pressure swings—larger amplitude translates directly to louder perceived volume.",
    },
    analogy: {
      fa: "مثل بلندی موج دریا: فرکانس تعداد موج در دقیقه است، اما دامنه ارتفاع هر موج است.",
      en: "Like wave height in the ocean—frequency is how often waves arrive, amplitude is how tall they tower.",
    },
    inConversation: {
      fa: "«اگر دامنهٔ سیگنال از سقف صفر دسی‌بل دیجیتال رد شود، قلهٔ موج بریده و دیستورت می‌شود.»",
      en: "“Push amplitude past 0 dBFS and the waveform peaks shear off into harsh clipping.”",
    },
    related: ["Decibel (dB)", "Sound Wave", "Clipping", "Dynamic Range"],
  },
  {
    term: "Decibel (dB)",
    fa: "دسی‌بل (واحد لگاریتمی شدت صدا)",
    category: "acoustics-psychoacoustics",
    definition: {
      fa: "مقیاس نسبی و لگاریتمی برای اندازه‌گیری بلندی صدا (dB SPL در هوا، dBFS در دیجیتال) که با نحوهٔ شنیدن غیرخطی گوش انسان هم‌خوان است؛ هر +۶ dB یعنی دو برابر شدن دامنه.",
      en: "A logarithmic ratio scale matching human hearing sensitivity (dB SPL in air, dBFS in digital audio); +6 dB doubles wave amplitude.",
    },
    analogy: {
      fa: "مثل مقیاس ریشتر زلزله: رفتن از ۸۰ به ۹۰ دسی‌بل فقط ۱۰ عدد بیشتر نیست، بلندی حسی را دو برابر می‌کند.",
      en: "Like the Richter scale—every +10 dB feels roughly twice as loud to human ears.",
    },
    inConversation: {
      fa: "«در ضبط دیجیتال، قله‌های صدا را حدود ۱۲- تا ۶- دسی‌بل نگه دار تا فضای تنفس داشته باشی.»",
      en: "“Track vocals peaking around -12 to -6 dBFS so you always keep safe headroom.”",
    },
    related: ["Amplitude", "Headroom", "LUFS", "True Peak (dBTP)"],
  },
  {
    term: "Fundamental Frequency",
    fa: "بسامد پایه (فاندامنتال)",
    category: "acoustics-psychoacoustics",
    definition: {
      fa: "بم‌ترین و معمولاً قوی‌ترین فرکانس یک نت موسیقی که ارتفاع اصلی آن نت را برای گوش تعریف می‌کند (مثلاً ۱۱۰ هرتز برای نت لا بم گیتار).",
      en: "The lowest, primary vibration frequency of a musical tone that defines the pitch your brain identifies.",
    },
    analogy: {
      fa: "مثل تنهٔ اصلی یک درخت؛ هارمونیک‌ها شاخ و برگ‌های بالایی هستند که رنگ و شکل درخت را می‌سازند.",
      en: "Like the main trunk of a tree, while overtones form the branches giving it distinct shape.",
    },
    inConversation: {
      fa: "«وقتی صدای بم خواننده مرد را با های‌پس می‌بُری، مراقب باش بسامد پایه‌اش (حدود ۱۰۰ هرتز) را نبری.»",
      en: "“Set your high-pass filter below the singer’s fundamental frequency so the voice doesn’t turn thin.”",
    },
    related: ["Harmonic Series", "Overtone", "Frequency (Hz)", "Pitch"],
  },
  {
    term: "Harmonic Series",
    fa: "سری هارمونیک (ردیف مضرب‌های بسامد)",
    category: "acoustics-psychoacoustics",
    definition: {
      fa: "الگوی طبیعیِ مضرب‌های صحیح بسامد پایه (f, 2f, 3f, 4f…) که هم‌زمان در هر سیم یا لولهٔ لرزان تولید می‌شود و مبنای فیزیکیِ طنین سازها و فواصل مطبوع (اکتاو و پنجم) است.",
      en: "The natural integer multiples of a fundamental frequency (1×, 2×, 3×, 4×…) vibrating simultaneously inside acoustic instruments, explaining both timbre and consonance.",
    },
    analogy: {
      fa: "مثل نور سفید خورشید که از منشور رد می‌شود و رنگین‌کمانی از رنگ‌های هم‌خانواده را آشکار می‌کند.",
      en: "Like white sunlight splitting through a prism into a mathematical rainbow of related pitches.",
    },
    inConversation: {
      fa: "«فاصلهٔ پنجم درست (نسبت ۳ به ۲) از همان پلهٔ سوم سری هارمونیک در طبیعت می‌آید.»",
      en: "“The perfect fifth (3:2) drops straight out of the physics of the harmonic series.”",
    },
    spotlight: "niche",
    related: ["Fundamental Frequency", "Overtone", "Timbre", "Harmonics"],
  },
  {
    term: "Overtone",
    fa: "اُورتون (صدای فرعی بالایی)",
    category: "acoustics-psychoacoustics",
    definition: {
      fa: "هر فرکانسی بالاتر از بسامد پایه در یک صدا (چه مضرب دقیق هارمونیک باشد مثل ویولن، چه غیرهارمونیک مثل سنج و زنگ) که درخشش و شخصیت ساز را رقم می‌زند.",
      en: "Any frequency present above a sound’s fundamental—harmonic in strings/winds or inharmonic in bells/cymbals—that creates sonic sparkle and character.",
    },
    analogy: {
      fa: "مثل ادویه‌های ظریف روی یک غذا که بدون تغییر دادن مادهٔ اصلی، عطرش را از بقیه جدا می‌کنند.",
      en: "Like subtle aromatic spices layered over a base ingredient to give it unmistakable identity.",
    },
    inConversation: {
      fa: "«سچوریشن آنالوگ با افزودن اورتون‌های گرم به بیس، باعث می‌شود بیس حتی در اسپیکر موبایل هم شنیده شود.»",
      en: "“Subtle saturation adds upper overtones so deep bass translates on tiny phone speakers.”",
    },
    related: ["Harmonic Series", "Fundamental Frequency", "Timbre", "Saturation"],
  },
  {
    term: "Phase",
    fa: "فاز موج (موقعیت چرخه)",
    category: "acoustics-psychoacoustics",
    definition: {
      fa: "موقعیت لحظه‌ای یک موج صوتی در چرخهٔ ۳۶۰ درجه‌ای خود؛ وقتی دو میکروفون یک ساز را از فاصلهٔ متفاوت می‌گیرند، اختلاف زمانی باعث اختلاف فاز می‌شود.",
      en: "The specific point in a sound wave’s 360° cycle at a given moment; arrival-time offsets between mics create phase shifts.",
    },
    analogy: {
      fa: "مثل دو نفر که یک تاب را هل می‌دهند: هم‌فاز باشند تاب اوج می‌گیرد، خلاف‌فاز باشند یکدیگر را خنثی می‌کنند.",
      en: "Like two people pushing a swing—in sync doubles the height; opposite timing stops it dead.",
    },
    inConversation: {
      fa: "«اگر درامز بعد از باز کردن میکروفون زیر اسنیر ناگهان توخالی شد، دکمهٔ معکوس فاز را امتحان کن.»",
      en: "“Flip the phase polarity switch on the bottom snare mic and hear the low-end punch return.”",
    },
    related: ["Phase Cancellation", "Comb Filtering", "Phase Correlation", "Sound Wave"],
  },
  {
    term: "Phase Cancellation",
    fa: "تداخل مخرب فاز (حذف صدا)",
    category: "acoustics-psychoacoustics",
    definition: {
      fa: "پدیده‌ای که در آن قلهٔ یک موج با درهٔ موج هم‌فرکانسِ دیگری (اختلاف ۱۸۰ درجه) برخورد می‌کند و بخش‌هایی از صدا به‌ویژه فرکانس‌های بم ناپدید یا توخالی می‌شوند.",
      en: "When peaks of one sound wave collide with troughs of another (180° out of phase), erasing frequencies—especially bass punch.",
    },
    analogy: {
      fa: "مثل جمع کردن ۵+ با ۵- که حاصلش دقیقاً صفر است؛ همان اصل کارکرد هدفون‌های حذف نویز (ANC).",
      en: "Like adding +5 and -5 to get silence—the exact physics behind noise-canceling headphones.",
    },
    inConversation: {
      fa: "«میکس را مونو چک کن؛ اگر گیتار استریو ناگهان غیبش زد، دچار حذف فاز شده‌ای.»",
      en: "“Check your mix in mono—if the wide guitars vanish, you have severe phase cancellation.”",
    },
    related: ["Phase", "Comb Filtering", "Mono Compatibility", "Phase Correlation"],
  },
  {
    term: "Resonance",
    fa: "تشدید (رزونانس)",
    category: "acoustics-psychoacoustics",
    definition: {
      fa: "تقویت طبیعیِ یک فرکانس خاص وقتی موج صوتی با بسامد طبیعیِ جعبهٔ ساز، دیوار اتاق یا فیلتر سینتی‌سایزر هم‌نوا شود.",
      en: "The natural amplification of specific frequencies when sound energy excites the inherent vibration frequency of a body, room, or filter.",
    },
    analogy: {
      fa: "مثل خواندن در حمام که یک نت خاص ناگهان سه برابر بقیهٔ نت‌ها طنین می‌اندازد.",
      en: "Like humming in a tiled shower and hitting that one magic note that booms effortlessly.",
    },
    inConversation: {
      fa: "«یک رزونانس سوت‌مانند حوالی ۲.۸ کیلوهرتز در صدای گیتار بود که با EQ باریک اصلاحش کردیم.»",
      en: "“Notch out that whistling box resonance around 2.8 kHz with a narrow EQ cut.”",
    },
    related: ["Room Modes", "Filter Resonance", "Standing Wave", "Q Factor"],
  },
  {
    term: "Standing Wave",
    fa: "موج ایستاده",
    category: "acoustics-psychoacoustics",
    definition: {
      fa: "موج صوتیِ بم که بین دو دیوار موازیِ اتاق رفت‌وبرگشت می‌کند و به‌جای پخش یکنواخت، در برخی نقاط اتاق قلهٔ غرش (بوم) و در برخی نقاط چالهٔ سکوت (نال) می‌سازد.",
      en: "A low-frequency wave bouncing back and forth between parallel room walls, locking into fixed spots of booming buildup and dead nulls.",
    },
    analogy: {
      fa: "مثل تکان دادن طنابِ بسته به دیوار که نقاط ثابتِ قله و گره روی آن شکل می‌گیرد.",
      en: "Like shaking a jump rope tied to a wall so certain spots swing wildly while nodes stay still.",
    },
    inConversation: {
      fa: "«در اتاق مربعیِ بدون درمان آکوستیک، امواج ایستاده قضاوت دربارهٔ بیس را ناممکن می‌کنند.»",
      en: "“Standing waves in an untreated square bedroom make low-end mixing pure guesswork.”",
    },
    spotlight: "niche",
    related: ["Room Modes", "Bass Trap", "Acoustic Treatment", "Resonance"],
  },
  {
    term: "Room Modes",
    fa: "مُدهای آکوستیک اتاق",
    category: "acoustics-psychoacoustics",
    definition: {
      fa: "فرکانس‌های تشدیدِ مشخص هر اتاق (بر اساس طول، عرض و ارتفاع آن) که باعث می‌شوند برخی نت‌های بیس بسیار بلند و برخی دیگر کاملاً خاموش شنیده شوند.",
      en: "The exact low-frequency resonances dictated by a room’s length, width, and height, causing uneven booming or disappearing bass notes.",
    },
    analogy: {
      fa: "مثل کوکِ پنهان اتاق: هر اتاقی چند نت بیس «محبوب» دارد که روی آن‌ها غرش می‌کند.",
      en: "Like your room’s hidden tuning—making certain bass notes roar while swallowing others.",
    },
    spotlight: "niche",
    related: ["Standing Wave", "Bass Trap", "Acoustic Treatment", "Resonance"],
  },
  {
    term: "RT60",
    fa: "زمان واکنش اتاق (RT60)",
    category: "acoustics-psychoacoustics",
    definition: {
      fa: "مدت‌زمانی (بر حسب ثانیه) که طول می‌کشد پس از قطع منبع صدا، طنین اتاق به اندازهٔ ۶۰ دسی‌بل افت کند؛ استودیوی میکس RT60 کوتاه (~۰.۳ ثانیه) و تالار سمفونی بلند (~۲ ثانیه) می‌خواهد.",
      en: "The time in seconds for room reverberation to decay by 60 dB after a sound stops—short (~0.3s) for control rooms, lush (~2s) for concert halls.",
    },
    analogy: {
      fa: "مثل طولِ دنبالهٔ رد صدا بعد از یک دست زدن محکم وسط سالن.",
      en: "Like timing how long a single handclap lingers before fading into total silence.",
    },
    spotlight: "niche",
    related: ["Acoustic Treatment", "Reverb", "Decibel (dB)", "Bass Trap"],
  },
  {
    term: "Acoustic Treatment",
    fa: "درمان آکوستیک اتاق",
    category: "acoustics-psychoacoustics",
    definition: {
      fa: "بهبود کیفیت صدای داخل اتاق با پنل‌های جاذب (پشم سنگ)، تله‌های بیس و دیفیوزرها برای مهار انعکاس‌های مخرب—متفاوت از عایق‌کاری صوتی (Soundproofing) که جلوی خروج صدا را می‌گیرد.",
      en: "Controlling internal room reflections using broadband absorbers, bass traps, and diffusers for accurate listening—distinct from soundproofing.",
    },
    analogy: {
      fa: "درمان آکوستیک مثل تمیز کردن شیشهٔ عینک است تا صدا را درست ببینی؛ عایق‌کاری مثل ساختن دیوار ضخیم برای همسایه‌هاست.",
      en: "Treatment wipes the fog off your acoustic mirror; soundproofing builds a fortress wall.",
    },
    inConversation: {
      fa: "«یک میکروفون خوب در اتاق درمان‌شده بهتر از میکروفون گران‌قیمت در اتاق لخت و پر از اکو ضبط می‌کند.»",
      en: "“Modest gear in an acoustically treated room beats expensive gear in an echoey bedroom.”",
    },
    related: ["Bass Trap", "RT60", "Room Modes", "Comb Filtering"],
  },
  {
    term: "Bass Trap",
    fa: "تلهٔ بیس (بِیس‌ترپ)",
    category: "acoustics-psychoacoustics",
    definition: {
      fa: "جاذب آکوستیکِ ضخیم و متراکم که در گوشه‌های اتاق (محل تجمع فشار موج‌های بم) نصب می‌شود تا غرش بی‌نظم فرکانس‌های پایین و مدهای اتاق را رام کند.",
      en: "Thick, dense broadband acoustic absorbers placed in room corners—where low-frequency pressure peaks—to tame muddy bass buildup.",
    },
    analogy: {
      fa: "مثل اسفنج‌های سنگین در گوشه‌های استخر که موج‌های بزرگ بیس را می‌بلعند تا دوباره به مرکز برنگردند.",
      en: "Like corner breakwaters calming giant low-frequency swells before they bounce back.",
    },
    inConversation: {
      fa: "«فوم شانه‌تخم‌مرغی نازک اصلاً بیس را نمی‌گیرد؛ اولین قدم واقعی نصب بیس‌ترپ در چهار گوشه است.»",
      en: "“Thin foam does nothing for low end—start your room build with thick corner bass traps.”",
    },
    spotlight: "niche",
    related: ["Acoustic Treatment", "Room Modes", "Standing Wave", "RT60"],
  },
  {
    term: "Comb Filtering",
    fa: "فیلتر شانه‌ای (تداخل انعکاس کوتاه)",
    category: "acoustics-psychoacoustics",
    definition: {
      fa: "مخلوط شدن صدای مستقیم با نسخهٔ بسیار کوتاهِ تأخیردار آن (۱ تا ۱۵ میلی‌ثانیه، مثلاً انعکاس میز یا دیوار نزدیک) که بریدگی‌های متناوب شبیه دندانه‌های شانه و صدای قوطی‌مانند می‌سازد.",
      en: "Mixing a direct signal with a tiny delayed reflection (1–15 ms), carving comb-like notches across the spectrum that sound hollow and metallic.",
    },
    analogy: {
      fa: "مثل حرف زدن توی یک لولهٔ فلزی کوتاه؛ صدا ناگهان توخالی و فلزی می‌شود.",
      en: "Like talking through a short cardboard tube—thin, hollow, and phased.",
    },
    inConversation: {
      fa: "«میکروفون را از سطح صاف میز کمی دورتر بگذار تا انعکاس میز باعث فیلتر شانه‌ای نشود.»",
      en: "“Raise the mic off the bare desk surface to stop harsh comb filtering on your podcast voice.”",
    },
    related: ["Phase Cancellation", "Phase", "Acoustic Treatment", "Delay"],
  },
  {
    term: "Fletcher-Munson Curve",
    fa: "منحنی فلچر-مانسون (هم‌بلندی گوش)",
    category: "acoustics-psychoacoustics",
    definition: {
      fa: "کشف روان‌پژوهی صدا که نشان می‌دهد گوش انسان در ولوم‌های پایین نسبت به بیس و تریبل کم‌حساس‌تر است و در میانی (۲ تا ۵ کیلوهرتز) بسیار حساس؛ به همین دلیل صدای بلندتر همیشه «پُرتر» به نظر می‌رسد.",
      en: "Equal-loudness contours showing human ears are most sensitive to midrange (2–5 kHz) and perceive bass/treble far more strongly at higher volumes.",
    },
    analogy: {
      fa: "مثل عینکی که در نور کم فقط مرکز تصویر را واضح نشان می‌دهد، اما در نور زیاد گوشه‌ها (بیس و زیر) هم ناگهان زنده می‌شوند.",
      en: "Like an internal ear EQ that tilts toward midrange at whisper levels and opens bass/air when cranked.",
    },
    inConversation: {
      fa: "«به خاطر منحنی فلچر-مانسون، هنگام مقایسهٔ دو پلاگین حتماً بلندی صدای هر دو را دقیقاً هم‌سطح کن.»",
      en: "“Because of Fletcher-Munson, always level-match plugins before judging if louder actually sounds better.”",
    },
    spotlight: "niche",
    related: ["Frequency (Hz)", "Decibel (dB)", "Reference Track", "Loudness War"],
  },
  {
    term: "Frequency Masking",
    fa: "پوشش فرکانسی (مسکینگ)",
    category: "acoustics-psychoacoustics",
    definition: {
      fa: "پدیده‌ای که در آن دو ساز هم‌زمان در یک بازهٔ فرکانسی مشترک انرژی زیادی تولید می‌کنند و صدای بلندتر، جزئیات صدای ظریف‌تر (مثلاً خواننده) را پنهان و نامفهوم می‌کند.",
      en: "When two instruments compete in the same frequency zone at once, causing the louder sound to obscure the clarity and detail of the quieter one.",
    },
    analogy: {
      fa: "مثل دو نفر که هم‌زمان با یک لحن حرف می‌زنند—هیچ‌کدام واضح شنیده نمی‌شوند تا یکی مکث کند یا جایش را عوض کند.",
      en: "Like two actors standing in front of each other on stage—move one aside so both stay visible.",
    },
    inConversation: {
      fa: "«به‌جای بالا بردن ولوم وکال، کمی از محدودهٔ ۲ تا ۴ کیلوهرتز گیتارها را کم کن تا مسکینگ باز شود.»",
      en: "“Instead of boosting the vocal, carve 2–4 kHz out of the guitars to clear frequency masking.”",
    },
    related: ["EQ (Equalization)", "Arrangement", "Frequency (Hz)", "Panning"],
  },
];
