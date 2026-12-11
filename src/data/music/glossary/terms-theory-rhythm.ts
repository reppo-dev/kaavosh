import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Music Glossary Part 1/6: Music Theory & Harmony (20) + Rhythm & Meter (17) = 37 terms.
 * Consumed by: src/data/music/glossary/index.ts
 */
export const musicTermsTheoryRhythm: GlossaryTerm[] = [
  {
    term: "Pitch",
    fa: "زیروبمی (پیتچ)",
    category: "theory-harmony",
    definition: {
      fa: "احساس شنیداریِ بم یا زیر بودن یک نت که مستقیماً به بسامد لرزش موج صوتی (هرتز) وابسته است؛ هرچه لرزش سریع‌تر، صدا زیرتر.",
      en: "The perceived highness or lowness of a musical tone, directly determined by its vibration frequency in Hertz.",
    },
    analogy: {
      fa: "مثل پله‌های نردبان عمودی: پایین رفتن یعنی صدای بم‌تر و بالا رفتن یعنی صدای زیرتر.",
      en: "Like rungs on a vertical ladder—lower rungs sound deep and heavy, upper rungs sound bright and high.",
    },
    inConversation: {
      fa: "«خواننده روی نت اوج کمی زیرتر از پیتچ اصلی خواند؛ دوباره برداشت کنیم.»",
      en: "“The vocal drifted slightly sharp on the high note’s pitch—let’s take one more pass.”",
    },
    related: ["Frequency (Hz)", "Octave", "Interval", "Relative Pitch"],
  },
  {
    term: "Octave",
    fa: "اکتاو (هنگام)",
    category: "theory-harmony",
    definition: {
      fa: "فاصلهٔ بین یک نت و تکرار هم‌نام آن در بسامدِ دقیقاً دو برابر یا نصف (مثلاً نت لا ۴۴۰ هرتز و لا ۸۸۰ هرتز) که گوش آن‌ها را هم‌خانواده حس می‌کند.",
      en: "The interval between one pitch and another with exactly double or half its frequency, sharing the same letter name.",
    },
    analogy: {
      fa: "مثل خواندن همان کلمه با صدای بم یک مرد و صدای زیر یک کودک—کلمه یکی است، ارتفاعش دو برابر.",
      en: "Like an adult and a child singing the same melody together—same identity, one floor higher.",
    },
    inConversation: {
      fa: "«ملودی گیتار را یک اکتاو بالاتر بزن تا با بیس تداخل فرکانسی نداشته باشد.»",
      en: "“Play the guitar riff an octave higher so it stays out of the bass’s way.”",
    },
    related: ["Pitch", "Frequency (Hz)", "Semitone", "Interval"],
  },
  {
    term: "Semitone",
    fa: "نیم‌پرده",
    category: "theory-harmony",
    definition: {
      fa: "کوچک‌ترین فاصلهٔ استاندارد در نظام کوک ۱۲نتی موسیقی غربی؛ برابر با فاصلهٔ هر دو کلاویهٔ مجاور پیانو یا دو فرت کنار هم روی گیتار.",
      en: "The smallest standard pitch step in 12-tone Western tuning—one adjacent piano key or one guitar fret.",
    },
    analogy: {
      fa: "مثل یک میلی‌متر روی خط‌کش موسیقی که تمام گام‌ها و آکوردها با مضرب‌هایی از آن ساخته می‌شوند.",
      en: "Like a single millimeter on the musical ruler from which every scale and chord is built.",
    },
    inConversation: {
      fa: "«اگر کل قطعه را دو نیم‌پرده پایین بیاوریم، خواننده خیلی راحت‌تر می‌خواند.»",
      en: "“Drop the track by two semitones so it sits comfortably in the singer’s range.”",
    },
    related: ["Interval", "Quarter Tone", "Scale", "Transposition"],
  },
  {
    term: "Interval",
    fa: "فاصلهٔ موسیقایی",
    category: "theory-harmony",
    definition: {
      fa: "فاصلهٔ زیروبمی بین دو نت (مثل سوم بزرگ، پنجم درست یا هفتم کوچک) که هم‌زمان یا پشت‌سرهم نواخته شوند؛ واحد بنیادی تشخیص ملودی و آکورد.",
      en: "The pitch distance between two notes played sequentially or simultaneously, forming the building block of melody and harmony.",
    },
    analogy: {
      fa: "مثل فاصلهٔ بین دو ایستگاه مترو—اسم هر فاصله حس عاطفی مخصوص به خودش را دارد.",
      en: "Like the distance between two landmarks; each span carries a recognizable emotional flavor.",
    },
    inConversation: {
      fa: "«گوش‌سپاری را از تشخیص فاصلهٔ پنجم درست و سوم کوچک شروع کن.»",
      en: "“Start ear training by recognizing perfect fifths and minor thirds by sound.”",
    },
    related: ["Semitone", "Octave", "Triad", "Relative Pitch"],
  },
  {
    term: "Scale",
    fa: "گام موسیقی",
    category: "theory-harmony",
    definition: {
      fa: "مجموعه‌ای مرتب از نت‌ها با الگوی مشخصی از پرده و نیم‌پرده که الفبا و فضای صوتی یک قطعه را تعریف می‌کند.",
      en: "An ordered set of pitches arranged by specific step patterns that defines the sonic palette of a piece.",
    },
    analogy: {
      fa: "مثل پالت رنگی که نقاش قبل از شروع تابلو انتخاب می‌کند تا تمام رنگ‌ها با هم هماهنگ بمانند.",
      en: "Like a painter’s chosen color palette that keeps every brushstroke cohesive.",
    },
    inConversation: {
      fa: "«کل این سولو روی گام پنتاتونیک مینور ساخته شده است.»",
      en: "“That entire guitar solo stays inside the minor pentatonic scale.”",
    },
    related: ["Major Scale", "Minor Scale", "Mode", "Key Signature"],
  },
  {
    term: "Major Scale",
    fa: "گام ماژور (بزرگ)",
    category: "theory-harmony",
    definition: {
      fa: "پرکاربردترین گام موسیقی غربی با الگوی «پرده-پرده-نیم‌پرده-پرده-پرده-پرده-نیم‌پرده» (مثل کلاویه‌های سفید پیانو از دو تا دو) که حسی روشن و پایدار دارد.",
      en: "The foundational diatonic scale (W-W-H-W-W-W-H), like the white keys from C to C, perceived as bright and resolved.",
    },
    analogy: {
      fa: "مثل نور آفتاب ظهر در موسیقی—مرجعی که بقیهٔ گام‌ها و فواصل را با آن می‌سنجند.",
      en: "Like daylight in music—the baseline ruler against which every other scale is measured.",
    },
    inConversation: {
      fa: "«درجهٔ سوم گام ماژور همان نتی است که حس شادی و گشودگی به آکورد می‌دهد.»",
      en: "“The major third is the exact note that gives the major scale its open brightness.”",
    },
    related: ["Scale", "Minor Scale", "Mode", "Mahur"],
  },
  {
    term: "Minor Scale",
    fa: "گام مینور (کوچک)",
    category: "theory-harmony",
    definition: {
      fa: "گامی با درجهٔ سوم کوچک (یک نیم‌پرده پایین‌تر از ماژور) در سه گونهٔ طبیعی، هارمونیک و ملودیک که حال‌وهوایی درون‌گرا، جدی یا اندوهگین می‌سازد.",
      en: "A scale anchored by a minor third—appearing in natural, harmonic, and melodic forms—evoking reflective or dramatic moods.",
    },
    analogy: {
      fa: "مثل نور غروب یا روز ابری؛ نه الزاماً غمگین، بلکه عمیق‌تر و سایه‌دارتر از ماژور.",
      en: "Like twilight lighting—not strictly sad, just deeper, moodier, and more shadowed than major.",
    },
    inConversation: {
      fa: "«برای کشش بیشتر به نت پایه، از درجهٔ هفتمِ مینور هارمونیک استفاده کن.»",
      en: "“Use the raised seventh from harmonic minor to pull strongly back to the tonic.”",
    },
    related: ["Scale", "Major Scale", "Mode", "Cadence"],
  },
  {
    term: "Mode",
    fa: "مد (مُد موسیقایی)",
    category: "theory-harmony",
    definition: {
      fa: "شروع یک گام از درجات مختلف آن (دورین، فریژین، لیدین، میکسولیدین و…) که با تغییر نت مرکزی، رنگ عاطفی کاملاً تازه‌ای پدید می‌آورد.",
      en: "A scale permutation created by centering a parent scale on a different degree (Dorian, Phrygian, Lydian, etc.) to yield distinct moods.",
    },
    analogy: {
      fa: "مثل همان ۷ اتاق یک خانه، اما هر بار از یک اتاق دیگر وارد شوی و آن را مرکز خانه فرض کنی.",
      en: "Like rearranging which room in a house is the living room—same walls, totally different vibe.",
    },
    inConversation: {
      fa: "«مد دورین با ششم بزرگش برای فانک و جز حسی رازآلود ولی پرانرژی می‌سازد.»",
      en: "“Dorian’s raised sixth gives funk and jazz grooves a sleek, bittersweet edge.”",
    },
    spotlight: "niche",
    related: ["Scale", "Modal Interchange", "Dastgah", "Maqam"],
  },
  {
    term: "Key Signature",
    fa: "سرکلید (گامِ قطعه)",
    category: "theory-harmony",
    definition: {
      fa: "مجموعهٔ دیزها یا بمل‌های ابتدای خط حامل که نشان می‌دهد قطعه در چه گامی است و کدام نت‌ها به‌طور پیش‌فرض تغییر یافته‌اند.",
      en: "The sharps or flats written beside the clef indicating a piece’s tonal center and default altered notes.",
    },
    analogy: {
      fa: "مثل تابلوی «واحد اندازه‌گیری به سانتی‌متر است» در بالای نقشه تا مجبور نباشی کنار هر عدد علامت بگذاری.",
      en: "Like a map legend declaring global rules up front so you don’t repeat sharps on every bar.",
    },
    inConversation: {
      fa: "«سرکلید دو دیز دارد، پس احتمالاً در رِ ماژور یا سی مینور هستیم.»",
      en: "“Two sharps in the key signature points to either D major or B minor.”",
    },
    related: ["Circle of Fifths", "Scale", "Staff", "Clef"],
  },
  {
    term: "Circle of Fifths",
    fa: "دایرهٔ پنجم‌ها",
    category: "theory-harmony",
    definition: {
      fa: "نقشهٔ دایره‌ایِ ۱۲ گام موسیقی که در جهت عقربه‌های ساعت هر گام به اندازهٔ یک پنجم درست بالا می‌رود و خویشاوندی آکوردها و سرکلیدها را نشان می‌دهد.",
      en: "A circular map organizing all 12 keys by ascending perfect fifths, revealing key signatures and closely related harmonies at a glance.",
    },
    analogy: {
      fa: "مثل ساعتِ هارمونی: گام‌های همسایه روی دایره تقریباً هم‌خانواده‌اند و تغییر گام بین آن‌ها نرم است.",
      en: "Like a compass for harmony—neighbors on the wheel share almost every note and modulate smoothly.",
    },
    inConversation: {
      fa: "«توالی آکوردهای جز مثل ii-V-I دقیقاً حرکت پادساعتگرد روی دایرهٔ پنجم‌هاست.»",
      en: "“Classic jazz ii–V–I progressions literally walk counterclockwise around the Circle of Fifths.”",
    },
    related: ["Key Signature", "Chord Progression", "Modulation", "Dominant Seventh"],
  },
  {
    term: "Triad",
    fa: "آکورد سه‌صدایی (ترایاد)",
    category: "theory-harmony",
    definition: {
      fa: "ساده‌ترین آکورد هارمونی غربی شامل سه نتِ روی‌هم‌چیده‌شده به فاصلهٔ سوم: پایه (Root)، سوم و پنجم (ماژور، مینور، کاسته یا افزوده).",
      en: "A three-note chord stacked in thirds—root, third, and fifth—forming major, minor, diminished, or augmented sonorities.",
    },
    analogy: {
      fa: "مثل سه‌پایهٔ عکاسی: سه نت برای ساختن هویت کامل و پایدار یک آکورد کافی است.",
      en: "Like a three-legged stool—three notes are the minimum needed to define a stable harmonic color.",
    },
    inConversation: {
      fa: "«به‌جای آکوردهای شلوغ گیتار، فقط سه‌صدایی‌های بالایی را بزن تا میکس تمیز بماند.»",
      en: "“Play upper-register triads instead of huge six-string chords to keep the mix clear.”",
    },
    related: ["Interval", "Chord Progression", "Inversion", "Voicing"],
  },
  {
    term: "Chord Progression",
    fa: "توالی آکورد",
    category: "theory-harmony",
    definition: {
      fa: "زنجیرهٔ هدفمند آکوردها در طول زمان که تنش و آرامش می‌سازد و ستون فقرات عاطفی آهنگ است (مثل I–V–vi–IV یا ii–V–I).",
      en: "A purposeful sequence of chords over time that creates tension, motion, and emotional narrative (e.g., I–V–vi–IV).",
    },
    analogy: {
      fa: "مثل فیلمنامهٔ صحنه‌های یک داستان: هر آکورد صحنه را از آرامش به اوج و سپس به بازگشت می‌برد.",
      en: "Like the plot arc of a story—moving away from home, building tension, and resolving back.",
    },
    inConversation: {
      fa: "«این توالی آکورد چهارمیزانی پایهٔ ده‌ها قطعهٔ پاپ و راک معروف است.»",
      en: "“That four-bar chord progression underpins dozens of hit pop songs.”",
    },
    related: ["Triad", "Cadence", "Circle of Fifths", "Voice Leading"],
  },
  {
    term: "Cadence",
    fa: "کادانس (فرود هارمونیک)",
    category: "theory-harmony",
    definition: {
      fa: "توالی دو یا چند آکورد در پایان یک جملهٔ موسیقی که حس «نقطه»، «ویرگول» یا «غافلگیری» ایجاد می‌کند (مثل کادانس کامل V→I یا فریبنده V→vi).",
      en: "A harmonic formula ending a musical phrase that acts like punctuation—full stop (V→I), comma (half cadence), or plot twist (V→vi).",
    },
    analogy: {
      fa: "مثل علامت‌های نگارشی در نوشتار؛ بدون کادانس، جمله‌های موسیقی هیچ‌وقت نفس نمی‌کشند.",
      en: "Like punctuation marks in prose—telling the listener whether a thought paused or finished.",
    },
    inConversation: {
      fa: "«با یک کادانس فریبنده روی vi می‌توانی کورس آخر را کش‌دار و سینمایی کنی.»",
      en: "“Use a deceptive cadence to vi to stretch the final chorus emotionally.”",
    },
    related: ["Chord Progression", "Dominant Seventh", "Phrase", "Dissonance"],
  },
  {
    term: "Inversion",
    fa: "معکوس آکورد",
    category: "theory-harmony",
    definition: {
      fa: "قرار دادن نتی غیر از پایهٔ آکورد (مثلاً سوم یا پنجم آن) در بم‌ترین صدا (بیس) تا حرکت خط بیس روان و پیوسته شود.",
      en: "Rearranging a chord so a note other than its root sits in the bass, creating smoother bass lines and lighter harmonic weight.",
    },
    analogy: {
      fa: "مثل چرخاندن یک مکعب: همان شکل و همان رنگ است، اما از زاویه‌ای نرم‌تر روی زمین می‌نشیند.",
      en: "Like viewing the same sculpture from another angle—same chord notes, smoother landing.",
    },
    inConversation: {
      fa: "«آکورد سل را در معکوس اول (G/B) بگیر تا بیس پله‌پله از لا به دو برسد.»",
      en: "“Voice the G chord in first inversion (G/B) so the bass walks smoothly into C.”",
    },
    related: ["Triad", "Voice Leading", "Voicing", "Chord Progression"],
  },
  {
    term: "Dominant Seventh",
    fa: "آکورد هفتم نمایان (V7)",
    category: "theory-harmony",
    definition: {
      fa: "آکورد ماژوری که فاصلهٔ هفتم کوچک به آن اضافه شده (مثل G7)؛ وجود فاصلهٔ پرتنش تریتون در دل آن شنونده را با قدرت به سمت آکورد پایه (I) می‌کشد.",
      en: "A major triad plus a minor seventh (e.g., G7) whose internal tritone tension pulls magnetically toward the tonic chord.",
    },
    analogy: {
      fa: "مثل کشِ لاستیکی کشیده‌شده که تا رها نشود و به آکورد خانه برنگردد آرام نمی‌گیرد.",
      en: "Like a pulled slingshot demanding release back onto the tonic.",
    },
    inConversation: {
      fa: "«فقط اضافه کردن نت فا به آکورد سل ماژور آن را تبدیل به G7 با کشش قوی به دو می‌کند.»",
      en: "“Adding F turns plain G major into a dominant seventh begging to resolve to C.”",
    },
    related: ["Cadence", "Dissonance", "Circle of Fifths", "Chord Progression"],
  },
  {
    term: "Voice Leading",
    fa: "پیوند صداها (ویس‌لیدینگ)",
    category: "theory-harmony",
    definition: {
      fa: "هنر حرکت دادن هر نتِ یک آکورد به نزدیک‌ترین نت آکورد بعدی با کمترین پرش، تا هارمونی نرم، پیوسته و خوانا شنیده شود.",
      en: "The craft of moving each individual note in a chord to the nearest note in the next chord for smooth, singing harmonic flow.",
    },
    analogy: {
      fa: "مثل حرکت هماهنگ چهار خوانندهٔ کر که هیچ‌کس مجبور نیست ناگهان از طبقهٔ اول به پنجم بپرد.",
      en: "Like four choir singers stepping gracefully to neighboring notes instead of leaping across the room.",
    },
    inConversation: {
      fa: "«پد سینتت خشک و پرشی است؛ با ویس‌لیدینگ و معکوس‌ها نت‌های مشترک را ثابت نگه دار.»",
      en: "“Your synth pads sound jumpy—hold common tones with proper voice leading.”",
    },
    related: ["Inversion", "Voicing", "Counterpoint", "Chord Progression"],
  },
  {
    term: "Modulation",
    fa: "مدولاسیون (تغییر گام)",
    category: "theory-harmony",
    definition: {
      fa: "انتقالِ پایدار مرکزیت صوتی قطعه از یک گام به گام دیگر در میانهٔ آهنگ برای ایجاد طراوت، اوج عاطفی یا تغییر فضا.",
      en: "A structural shift from one tonal key center to another mid-piece to create lift, contrast, or dramatic development.",
    },
    analogy: {
      fa: "مثل تغییر دکور و نورپردازی صحنه در پردهٔ دوم تئاتر؛ همه ناگهان حس تازگی می‌گیرند.",
      en: "Like stepping from a warm hallway into a sunlit courtyard—the entire emotional backdrop lifts.",
    },
    inConversation: {
      fa: "«در کورس آخر یک مدولاسیون یک‌نیم‌پرده‌ای به بالا انرژی قطعه را منفجر کرد.»",
      en: "“Modulating up a half step on the final chorus gave the song an instant adrenaline lift.”",
    },
    related: ["Circle of Fifths", "Key Signature", "Transposition", "Modal Interchange"],
  },
  {
    term: "Dissonance",
    fa: "نامطبوعی (تنش هارمونیک)",
    category: "theory-harmony",
    definition: {
      fa: "ترکیب نت‌هایی با نسبت فرکانسی پیچیده که حس کشش، اصطکاک یا ناآرامی ایجاد می‌کنند و با حل‌شدن به مطبوعی (Consonance) به موسیقی حرکت می‌دهند.",
      en: "A combination of pitches producing acoustic tension and instability that drives music forward until resolved.",
    },
    analogy: {
      fa: "مثل ادویهٔ تند یا گرهٔ داستانی در فیلم؛ بدون تنش، هیچ آرامشی ارزشمند به نظر نمی‌رسد.",
      en: "Like conflict in a movie script—without tension, the happy ending wouldn’t feel earned.",
    },
    inConversation: {
      fa: "«از این نامطبوعیِ ثانیهٔ کوچک نترس؛ روی ضرب بعد که به سوم حل شود فوق‌العاده می‌شود.»",
      en: "“Lean into that minor-second dissonance—it makes the resolution on the next beat gleam.”",
    },
    related: ["Dominant Seventh", "Cadence", "Interval", "Harmonic Series"],
  },
  {
    term: "Modal Interchange",
    fa: "تبادل مُدال (آکورد قرضی)",
    category: "theory-harmony",
    definition: {
      fa: "قرض گرفتن یک آکورد از گام هم‌نام (مثلاً آوردن آکورد iv مینور از دو مینور در میانهٔ قطعه‌ای در دو ماژور) برای ایجاد رنگ عاطفی غیرمنتظره.",
      en: "Borrowing a chord from a parallel mode (such as using Fm inside C major) to inject sudden bittersweet color.",
    },
    analogy: {
      fa: "مثل آوردن یک سایهٔ سرمه‌ای در نقاشیِ آفتابی که ناگهان عمق تصویر را دو برابر می‌کند.",
      en: "Like slipping a cool indigo shadow into a warm painting for sudden depth.",
    },
    inConversation: {
      fa: "«آکورد چهارم مینور (iv) پیش از فرود به I کلاسیک‌ترین ترفند تبادل مدال در موسیقی فیلم است.»",
      en: "“The minor iv chord resolving to major I is film scoring’s favorite modal interchange move.”",
    },
    spotlight: "niche",
    related: ["Mode", "Modulation", "Chord Progression", "Minor Scale"],
  },
  {
    term: "Counterpoint",
    fa: "کنترپوان (چندصدایی مستقل)",
    category: "theory-harmony",
    definition: {
      fa: "هنر ترکیب هم‌زمان دو یا چند خط ملودیک مستقل که هر کدام به‌تنهایی زیبا هستند و در کنار هم هارمونی منسجمی می‌سازند (اوج هنر باخ).",
      en: "The art of weaving two or more independent melodies together so each line sings on its own while forming rich harmony.",
    },
    analogy: {
      fa: "مثل گفت‌وگوی زندهٔ دو فرد باهوش که حرف هم را قطع نمی‌کنند بلکه جملات هم را کامل می‌کنند.",
      en: "Like two witty speakers conversing—distinct voices that interlock instead of talking over each other.",
    },
    inConversation: {
      fa: "«خط بیس را با حرکت مخالفِ ملودی بنویس تا یک کنترپوان تمیز بسازی.»",
      en: "“Write the bass in contrary motion to the vocal for effortless counterpoint.”",
    },
    spotlight: "niche",
    related: ["Voice Leading", "Melody", "Orchestration", "Score"],
  },
  {
    term: "Tempo (BPM)",
    fa: "تمپو (سرعت قطعه)",
    category: "rhythm-meter",
    definition: {
      fa: "سرعت نبض اصلی قطعه که با تعداد ضرب در دقیقه (Beats Per Minute) اندازه گرفته می‌شود؛ از ۶۰ (آرام) تا ۱۴۰+ (پرانرژی).",
      en: "The speed of a song’s underlying pulse measured in Beats Per Minute (BPM), shaping energy from slow ballads to club tracks.",
    },
    analogy: {
      fa: "مثل ضربان قلب قطعه: ۶۵ تپش حس آرامش می‌دهد و ۱۲۸ تپش بدن را به حرکت وامی‌دارد.",
      en: "Like a song’s heartbeat—65 BPM feels meditative, while 128 BPM makes feet move.",
    },
    inConversation: {
      fa: "«تمپو را از ۱۱۸ به ۱۲۲ BPM بالا ببر تا حس تنبلی کورس از بین برود.»",
      en: "“Nudge the tempo from 118 to 122 BPM—the chorus feels slightly sluggish.”",
    },
    related: ["Beat", "Metronome", "Groove", "Rubato"],
  },
  {
    term: "Beat",
    fa: "ضرب (نبض پایه)",
    category: "rhythm-meter",
    definition: {
      fa: "واحد منظمِ زمانی در موسیقی که شنونده به‌طور ناخودآگاه پایش را هم‌زمان با آن روی زمین می‌کوبد.",
      en: "The steady, recurring unit of time in music that listeners naturally nod their heads or tap their feet to.",
    },
    analogy: {
      fa: "مثل تیک‌تاک ثابت ساعت که تمام نت‌های سریع و آرام روی شبکهٔ آن چیده می‌شوند.",
      en: "Like the steady tick of a clock onto which every melody and rhythm snaps.",
    },
    inConversation: {
      fa: "«قبل از زدن سولو، اول چهار ضربِ اول را با تکان دادن پا کاملاً حس کن.»",
      en: "“Lock into the steady beat with your foot before playing a single note.”",
    },
    related: ["Tempo (BPM)", "Downbeat", "Upbeat", "Meter"],
  },
  {
    term: "Meter",
    fa: "متر (وزن موسیقی)",
    category: "rhythm-meter",
    definition: {
      fa: "دسته‌بندی منظم ضرب‌ها به گروه‌های تکراریِ قوی و ضعیف (مثل دوتایی، سه‌تایی والس یا چهارتایی) که چهارچوب هر میزان را می‌سازد.",
      en: "The recurring grouping of beats into strong and weak accent patterns (duple, triple, quadruple) that organizes musical time.",
    },
    analogy: {
      fa: "مثل وزن شعر فارسی که مشخص می‌کند هر مصراع چند هجا دارد و تأکیدها کجا می‌افتند.",
      en: "Like poetic meter—giving rhythm a predictable architecture of heavy and light steps.",
    },
    inConversation: {
      fa: "«والس در متر سه‌ضربی است: یکِ قوی و دو و سهٔ سبک.»",
      en: "“A waltz runs in triple meter: STRONG-weak-weak, one-two-three.”",
    },
    related: ["Time Signature", "Beat", "Odd Meter", "Downbeat"],
  },
  {
    term: "Time Signature",
    fa: "کسر میزان",
    category: "rhythm-meter",
    definition: {
      fa: "کسری در ابتدای قطعه (مثل ۴/۴ یا ۶/۸) که عدد بالایی تعداد ضرب در هر میزان و عدد پایینی نوع نتِ معرف هر ضرب را تعیین می‌کند.",
      en: "Two stacked numbers (like 4/4 or 6/8) stating how many beats fill each bar and which note value receives one beat.",
    },
    analogy: {
      fa: "مثل اندازهٔ ظرفِ پیمانه در آشپزی: ۴/۴ یعنی در هر میزان دقیقاً چهار نت سیاه جا می‌شود.",
      en: "Like the size of a measuring box—4/4 says every bar holds exactly four quarter notes.",
    },
    inConversation: {
      fa: "«بخش میانی آهنگ ناگهان از کسر میزان ۴/۴ وارد ۶/۸ می‌شود و حس گهواره‌ای می‌گیرد.»",
      en: "“The bridge shifts time signature from 4/4 into 6/8 for a rolling feel.”",
    },
    related: ["Meter", "Odd Meter", "Subdivision", "Staff"],
  },
  {
    term: "Downbeat",
    fa: "سرِ ضرب (ضرب قوی اول)",
    category: "rhythm-meter",
    definition: {
      fa: "نخستین و قوی‌ترین ضرب هر میزان (ضرب «یک») که رهبر ارکستر دستش را روی آن پایین می‌آورد و تغییر آکوردها معمولاً روی آن می‌افتد.",
      en: "The first and strongest beat of a musical bar ('beat one'), grounding chord changes and rhythmic orientation.",
    },
    analogy: {
      fa: "مثل ستون‌های اصلی یک پل که وزن کل سازه روی آن‌ها تکیه دارد.",
      en: "Like the main support pillars of a bridge anchoring every span.",
    },
    inConversation: {
      fa: "«کیک درام و بیس باید روی سرِ ضربِ اول دقیقاً هم‌زمان بنشینند.»",
      en: "“The kick and bass must hit the downbeat together like one instrument.”",
    },
    related: ["Beat", "Upbeat", "Syncopation", "Meter"],
  },
  {
    term: "Upbeat",
    fa: "ضرب بالا (آف‌بیت / پس‌ضرب)",
    category: "rhythm-meter",
    definition: {
      fa: "ضرب‌های ضعیف‌تر یا نیم‌ضرب‌های بین ضرب‌های اصلی (مثل «وِ» بین یک و دو) که ریتم را سبک، پرجهش و رقصان می‌کنند.",
      en: "The lighter beats or half-beats falling between main pulses ('the ands'), adding lift, bounce, and forward momentum.",
    },
    analogy: {
      fa: "مثل لحظه‌ای که پا از زمین بلند می‌شود پیش از آنکه دوباره روی ضرب بعدی فرود بیاید.",
      en: "Like the upward lift of your foot between steps—giving rhythm buoyancy.",
    },
    inConversation: {
      fa: "«در رگی، گیتار تقریباً همیشه روی ضرب‌های بالا (آف‌بیت) زده می‌شود.»",
      en: "“In reggae, the guitar chops exclusively on the upbeats.”",
    },
    related: ["Downbeat", "Syncopation", "Groove", "Swing"],
  },
  {
    term: "Syncopation",
    fa: "سنکوپ (تأکید خارج از ضرب اصلی)",
    category: "rhythm-meter",
    definition: {
      fa: "قرار دادن ضربه یا تأکید ملودی روی بخش‌های ضعیف یا بین ضرب‌های اصلی ریتم؛ همان چیزی که به موسیقی حس حرکت، شگفتی و گروو می‌دهد.",
      en: "Placing rhythmic accents on weak beats or between steady pulses, creating surprise, bounce, and infectious groove.",
    },
    analogy: {
      fa: "مثل راه رفتن منظم یک-دو-یک-دو و ناگهان یک نیم‌قدم غافلگیرکننده که رقص را زنده می‌کند.",
      en: "Like expecting a tap on 1-2-3-4 and getting a crisp accent right on the ‘and’ of 2.",
    },
    inConversation: {
      fa: "«بیس‌لاین خیلی رباتیک است؛ با کمی سنکوپ قبل از ضرب اول، قطعه جان می‌گیرد.»",
      en: "“The bassline feels stiff—add light syncopation ahead of the downbeat.”",
    },
    related: ["Upbeat", "Downbeat", "Groove", "Polyrhythm"],
  },
  {
    term: "Subdivision",
    fa: "ریزتقسیم ضرب",
    category: "rhythm-meter",
    definition: {
      fa: "تقسیم هر ضرب اصلی به بخش‌های مساوی کوچک‌تر (چنگِ دوتایی، تریولهٔ سه‌تایی یا دولاچنگِ چهارتایی) که دقت زمانی نوازنده را تضمین می‌کند.",
      en: "Dividing each main beat into equal smaller pulses (eighth notes, triplets, sixteenth notes) to keep timing razor-sharp.",
    },
    analogy: {
      fa: "مثل علامت‌های میلی‌متر بین سانتی‌مترها روی خط‌کش برای اندازه‌گیری دقیق‌تر.",
      en: "Like millimeter hash marks between centimeters so you land accurately every time.",
    },
    inConversation: {
      fa: "«اگر در تمپوهای آرام کش می‌آوری، در ذهنت ریزتقسیم دولاچنگ (۱-ای-ان-دا) بشمار.»",
      en: "“If you drag slow ballads, silently count sixteenth-note subdivisions.”",
    },
    related: ["Beat", "Triplet", "Quantization", "Time Signature"],
  },
  {
    term: "Triplet",
    fa: "تریوله (سه‌گانه)",
    category: "rhythm-meter",
    definition: {
      fa: "گنجاندن سه نت مساوی در زمانِ معمولِ دو نت؛ حسی غلتان و دایره‌ای به ریتم می‌بخشد که در بلوز، جز، ترپ و موسیقی ۶/۸ ایرانی کلیدی است.",
      en: "Fitting three evenly spaced notes into the duration normally occupied by two, creating a rolling, circular rhythmic feel.",
    },
    analogy: {
      fa: "مثل چرخش مثلثی وسط یک خیابان چهارگوش—ناگهان حس حرکت دایره‌ای می‌شود.",
      en: "Like a rolling triplet wheel spinning smoothly over a straight square grid.",
    },
    inConversation: {
      fa: "«های‌هت‌های ترپ اغلب با تریولهٔ سی‌ودوم حس پرش و سرعت پیدا می‌کنند.»",
      en: "“Trap hi-hat rolls love 32nd-note triplets for that rapid bounce.”",
    },
    related: ["Subdivision", "Swing", "Polyrhythm", "Meter"],
  },
  {
    term: "Polyrhythm",
    fa: "پلی‌ریتم (چندریتمی هم‌زمان)",
    category: "rhythm-meter",
    definition: {
      fa: "اجرای هم‌زمان دو یا چند الگوی تقسیمیِ ناهمسان در یک بازهٔ زمانی مشترک (مثل ۳ ضرب برابرِ ۲ ضرب، یعنی ۳ به ۲) که در سرِ میزان دوباره به هم می‌رسند.",
      en: "Layering two conflicting rhythmic subdivisions simultaneously inside the same time span (such as 3 against 2) that realign on the downbeat.",
    },
    analogy: {
      fa: "مثل دو برف‌پاک‌کن با سرعت ۳ و ۲ که هر ۶ تیک دقیقاً هم‌زمان در پایین شیشه به هم می‌رسند.",
      en: "Like two car turn signals blinking at 3-vs-2 speeds that lock together every cycle.",
    },
    inConversation: {
      fa: "«تنبک‌نواز دست راست را سه‌تایی و دست چپ را دوتایی زد و یک پلی‌ریتم ۳ به ۲ ساخت.»",
      en: "“The percussionist played 3-against-2 across both hands for a hypnotic polyrhythm.”",
    },
    spotlight: "niche",
    related: ["Polymeter", "Triplet", "Syncopation", "Odd Meter"],
  },
  {
    term: "Polymeter",
    fa: "پلی‌متر (چندوزنی هم‌زمان)",
    category: "rhythm-meter",
    definition: {
      fa: "اجرای هم‌زمان دو ساز با طول میزان متفاوت ولی با سرعت ضربِ یکسان (مثلاً یک ریف ۵ضربی روی درام ۴ضربی) که الگوی چرخان و هیپنوتیک می‌سازد.",
      en: "Two parts sharing the same beat speed but looping bar lengths of different counts (e.g., a 5-beat riff over 4/4 drums).",
    },
    analogy: {
      fa: "مثل دو چرخ‌دنده با ۴ و ۵ دندانه که دندانه به دندانه می‌چرخند و هر ۲۰ ضرب به جای اول برمی‌گردند.",
      en: "Like interlocking gears with 4 and 5 teeth that rotate through shifting combinations.",
    },
    inConversation: {
      fa: "«آرپژ سینت ۵ضربی است روی درام ۴/۴؛ این پلی‌متر باعث می‌شود ریف هیچ‌وقت تکراری نشود.»",
      en: "“The 5-step synth arpeggio over 4/4 drums creates an evolving polymeter.”",
    },
    spotlight: "niche",
    related: ["Polyrhythm", "Odd Meter", "Ostinato", "Meter"],
  },
  {
    term: "Swing",
    fa: "سویینگ (کشش نامتقارن ریتم)",
    category: "rhythm-meter",
    definition: {
      fa: "طولانی‌تر کردنِ نت اول از هر جفت چنگ و کوتاه‌تر کردن نت دوم (نزدیک به نسبت ۲ به ۱ تریوله) که به جز، هیپ‌هاپ و فانک حسی انسانی و رقصان می‌دهد.",
      en: "Delaying the second note of each eighth- or sixteenth-note pair slightly toward a triplet feel, adding human bounce.",
    },
    analogy: {
      fa: "مثل راه رفتنِ شنگول و تاب‌دار به‌جای رژهٔ نظامیِ یکنواخت.",
      en: "Like a relaxed, bouncing strut instead of a rigid robotic march.",
    },
    inConversation: {
      fa: "«حدود ۵۸ درصد سویینگ به درام‌ماشین اضافه کن تا از حالت ماشینی دربیاید.»",
      en: "“Dial in 58% swing on the drum machine so the hats breathe naturally.”",
    },
    related: ["Groove", "Triplet", "Quantization", "Upbeat"],
  },
  {
    term: "Groove",
    fa: "گروو (حس حرکت و هماهنگی ریتمیک)",
    category: "rhythm-meter",
    definition: {
      fa: "کیفیت ناملموس اما فوریِ ریتم که از ترکیب میکروتایمینگِ نوازندگان، داینامیک ضربات و قفل شدن درام و بیس ساخته می‌شود و بدن را ناخودآگاه به حرکت درمی‌آورد.",
      en: "The infectious rhythmic pocket born from micro-timing, accent dynamics, and tight interaction between drums and bass.",
    },
    analogy: {
      fa: "مثل راندن روی آسفالتِ کاملاً هموار—دلیلش فقط سرعت نیست، هماهنگیِ همهٔ چرخ‌هاست.",
      en: "Like a car gliding effortlessly in the sweet spot—every wheel turning in effortless lock.",
    },
    inConversation: {
      fa: "«کوانتایز ۱۰۰ درصدی همهٔ نت‌ها، گروو طبیعیِ نوازنده را کشت.»",
      en: "“Hard 100% quantization sucked the live groove right out of the performance.”",
    },
    related: ["Swing", "Syncopation", "Quantization", "Tempo (BPM)"],
  },
  {
    term: "Ostinato",
    fa: "اُستیناتو (الگوی تکراری مداوم)",
    category: "rhythm-meter",
    definition: {
      fa: "یک موتیف ریتمیک یا ملودیکِ کوتاه که به‌طور پیوسته در پس‌زمینه تکرار می‌شود در حالی که هارمونی یا ملودی اصلی روی آن تغییر می‌کند.",
      en: "A short rhythmic or melodic pattern persistently repeated underneath shifting harmonies or lead melodies.",
    },
    analogy: {
      fa: "مثل ریلِ ثابت قطار که منظرهٔ بیرون پنجره روی آن مدام عوض می‌شود.",
      en: "Like a steady train track carrying changing scenery across the window.",
    },
    inConversation: {
      fa: "«هانس زیمر در موسیقی فیلم عاشق استیناتوی سریعِ ویولن‌سل برای ساختن تعلیق است.»",
      en: "“Film scores rely heavily on pulsing cello ostinatos to sustain suspense.”",
    },
    related: ["Motif", "Loop", "Polymeter", "Reng"],
  },
  {
    term: "Rubato",
    fa: "روباتو (زمانِ دزدیده‌شده و آزاد)",
    category: "rhythm-meter",
    definition: {
      fa: "تند و کند کردنِ ظریف و عاطفیِ تمپو توسط نوازنده بدون شکستن حس کلی قطعه؛ مانند تنفس انسانی در نوازندگی پیانو یا آواز ایرانی.",
      en: "Expressive, flexible stretching and compressing of tempo for emotional phrasing—literally 'stolen time.'",
    },
    analogy: {
      fa: "مثل دکلمهٔ شعر با مکث‌های عاطفی به‌جای خواندن ماشینیِ خبر با سرعت ثابت.",
      en: "Like reciting poetry with natural emotional pauses instead of reading a timetable flatly.",
    },
    inConversation: {
      fa: "«بخش مقدمهٔ پیانو را با روباتوی آزاد بزن و بعد با ورود درام روی کلیک قفل شو.»",
      en: "“Play the piano intro with gentle rubato, then lock to the click when drums enter.”",
    },
    related: ["Tempo (BPM)", "Avaz", "Phrase", "Dynamics"],
  },
  {
    term: "Metronome",
    fa: "مترونوم (کلیک زمان‌سنج)",
    category: "rhythm-meter",
    definition: {
      fa: "ابزار یا صدای کلیک منظم که نبض ثابت را بر حسب BPM پخش می‌کند تا نوازندگان در تمرین و ضبط هم‌زمان و دقیق بمانند.",
      en: "A device or DAW click track outputting a steady pulse at a chosen BPM to anchor practice and studio recording.",
    },
    analogy: {
      fa: "مثل خط‌کشِ شاقول در بنایی که نشان می‌دهد دیوار ریتم شما کج نشده است.",
      en: "Like a carpenter’s spirit level revealing whether your timing is drifting.",
    },
    inConversation: {
      fa: "«روی مترونوم تمرین کن اما گاهی کلیک را فقط روی ضرب ۲ و ۴ بگذار تا ساعت درونی‌ات قوی شود.»",
      en: "“Set the metronome to click only on beats 2 and 4 to build your internal pocket.”",
    },
    related: ["Tempo (BPM)", "Beat", "Quantization", "Subdivision"],
  },
  {
    term: "Odd Meter",
    fa: "وزن لنگ (کسر میزان نامتقارن)",
    category: "rhythm-meter",
    definition: {
      fa: "کسر میزان‌هایی مانند ۵/۸، ۷/۸ یا ۹/۸ که از ترکیب گروه‌های نامساویِ دوتایی و سه‌تایی (مثلاً ۲+۲+۳) ساخته می‌شوند و در موسیقی ایرانی، بالکان و پراگرسیو راک محبوب‌اند.",
      en: "Asymmetrical meters like 5/8, 7/8, or 9/8 formed by uneven groupings of 2s and 3s—central to Persian, Balkan, and prog music.",
    },
    analogy: {
      fa: "مثل رقصی با دو قدم کوتاه و یک قدم کشیده که هر بار با جذابیتی غافلگیرکننده تکرار می‌شود.",
      en: "Like a dance alternating quick steps with one elongated step for an irresistible lilt.",
    },
    inConversation: {
      fa: "«تنبک‌نوازی در وزن لنگ ۷/۸ معمولاً با شمارش ۱-۲، ۱-۲، ۱-۲-۳ حس طبیعی پیدا می‌کند.»",
      en: "“A 7/8 odd meter feels effortless once you group it as 1-2, 1-2, 1-2-3.”",
    },
    spotlight: "niche",
    related: ["Time Signature", "Meter", "Polyrhythm", "Tombak"],
  },
];
