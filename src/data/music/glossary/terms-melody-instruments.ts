import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Music Glossary Part 2/6: Melody & Ear Training (19) + Instruments & Orchestration (18) = 37 terms.
 * Consumed by: src/data/music/glossary/index.ts
 */
export const musicTermsMelodyInstruments: GlossaryTerm[] = [
  {
    term: "Melody",
    fa: "ملودی (نغمه)",
    category: "melody-ear-training",
    definition: {
      fa: "توالی افقی و به یاد ماندنی نت‌ها در طول زمان که شنونده آن را زمزمه می‌کند و هویت اصلی هر آهنگ را می‌سازد.",
      en: "A horizontal sequence of pitches and rhythms perceived as a single memorable tune—the part listeners hum.",
    },
    analogy: {
      fa: "مثل خط اصلیِ طرح چهره در نقاشی؛ هارمونی رنگ پس‌زمینه است و ملودی چهره‌ای که به یاد می‌ماند.",
      en: "Like the main character speaking on stage while harmony sets the lighting behind them.",
    },
    inConversation: {
      fa: "«آکوردها عالی‌اند، اما ملودی ورس هنوز قلاب قوی برای ماندن در ذهن ندارد.»",
      en: "“The chords are lush, but the verse melody needs a clearer shape to stick.”",
    },
    related: ["Motif", "Phrase", "Hook", "Counterpoint"],
  },
  {
    term: "Motif",
    fa: "موتیف (انگیزهٔ کوتاه)",
    category: "melody-ear-training",
    definition: {
      fa: "کوچک‌ترین ایدهٔ ملودیک یا ریتمیکِ قابل تشخیص (حتی ۳ یا ۴ نت مثل آغاز سمفونی پنجم بتهوون) که با تکرار و تغییر، کل قطعه از آن می‌روید.",
      en: "The smallest recognizable melodic or rhythmic cell (even 3–4 notes, like Beethoven’s 5th) that grows into an entire piece.",
    },
    analogy: {
      fa: "مثل دانهٔ بلوط که تمام تنه و شاخه‌های درخت سمفونی از همان چند نت کوچک جوانه می‌زند.",
      en: "Like a Lego brick repeated, flipped, and stacked into an entire architectural structure.",
    },
    inConversation: {
      fa: "«همین موتیف سه‌نتی را در کورس یک اکتاو بالاتر و با ریتم تندتر برگردان.»",
      en: "“Bring that three-note motif back in the chorus an octave up.”",
    },
    related: ["Melody", "Phrase", "Ostinato", "Hook"],
  },
  {
    term: "Phrase",
    fa: "جملهٔ موسیقایی (فراز)",
    category: "melody-ear-training",
    definition: {
      fa: "واحدی کامل در ملودی (اغلب ۴ یا ۸ میزان) شبیه یک جملهٔ گفتاری که نقطهٔ آغاز، اوج و نفس‌گیری پایانی دارد.",
      en: "A self-contained musical thought (commonly 4 or 8 bars) with its own breath, arc, and cadential landing.",
    },
    analogy: {
      fa: "مثل یک جملهٔ کامل که در یک نفس می‌خوانی و در انتهایش کمی مکث می‌کنی.",
      en: "Like a spoken sentence you deliver in one breath before pausing.",
    },
    inConversation: {
      fa: "«انتهای هر جملهٔ ملودیک یک سکوت دوضربی بگذار تا شنونده فرصت هضم داشته باشد.»",
      en: "“Leave two beats of space at the end of each vocal phrase so it breathes.”",
    },
    related: ["Melody", "Cadence", "Motif", "Rubato"],
  },
  {
    term: "Hook",
    fa: "هوک (قلابِ ماندگار آهنگ)",
    category: "melody-ear-training",
    definition: {
      fa: "گیرنده‌ترین بخش کوتاه یک ترانه (ملودی، ریف یا جملهٔ آوازی) که بلافاصله در حافظهٔ شنونده قفل می‌شود و او را به شنیدن دوباره می‌کشاند.",
      en: "The instantly catchy melodic, lyrical, or rhythmic moment engineered to lodge permanently in a listener’s memory.",
    },
    analogy: {
      fa: "مثل شعارِ فراموش‌نشدنی یا صحنهٔ کلیدی یک فیلم که همه روز بعد همان را تکرار می‌کنند.",
      en: "Like a movie’s iconic one-liner that everyone quotes the morning after.",
    },
    inConversation: {
      fa: "«بهتر است هوک اصلی را قبل از ثانیهٔ چهل به گوش شنونده برسانیم.»",
      en: "“Let’s land the main hook before the 40-second mark.”",
    },
    related: ["Melody", "Motif", "Arrangement", "Groove"],
  },
  {
    term: "Clef",
    fa: "کلید نت‌خوانی",
    category: "melody-ear-training",
    definition: {
      fa: "نمادی در ابتدای خط حامل (کلید سُل برای صداهای زیر، کلید فا برای بم و کلید دو برای میانی) که مشخص می‌کند هر خط چه نتی را نمایش می‌دهد.",
      en: "A symbol placed at the start of a staff (Treble, Bass, or Alto clef) anchoring which pitch each line represents.",
    },
    analogy: {
      fa: "مثل کلیدِ راهنمای نقشه که می‌گوید شمال کدام سمت است تا بقیهٔ خطوط معنا پیدا کنند.",
      en: "Like the reference number on a thermometer—without it, the lines have no pitch meaning.",
    },
    inConversation: {
      fa: "«دست راست پیانو روی کلید سُل و دست چپ معمولاً روی کلید فا نوشته می‌شود.»",
      en: "“Piano right hand reads treble clef while the left hand usually reads bass clef.”",
    },
    related: ["Staff", "Key Signature", "Register", "Score"],
  },
  {
    term: "Staff",
    fa: "خطوط حامل",
    category: "melody-ear-training",
    definition: {
      fa: "شبکهٔ پنج خط و چهار فضای افقی که ارتفاع نت‌ها (بالا و پایین) و زمان وقوع آن‌ها (چپ به راست) روی آن نگاشته می‌شود.",
      en: "The five horizontal lines and four spaces onto which musical pitches and rhythms are plotted left to right.",
    },
    analogy: {
      fa: "مثل نمودار دو‌بعدی: محور افقی زمان است و محور عمودی زیروبمی نت‌ها.",
      en: "Like graph paper for sound—time moves left to right, pitch moves bottom to top.",
    },
    inConversation: {
      fa: "«وقتی نت خیلی زیر شود، با خطوط اضافه (Ledger Lines) بالای خطوط حامل نوشته می‌شود.»",
      en: "“High flute notes sit on ledger lines floating above the five-line staff.”",
    },
    related: ["Clef", "Time Signature", "Score", "Sight-Reading"],
  },
  {
    term: "Solfege",
    fa: "سُلفژ (نت‌خوانی آوازی)",
    category: "melody-ear-training",
    definition: {
      fa: "روش کلاسیک آموزش گوش و خوانش نت با هجاهای دو، رِ، می، فا، سُل، لا، سی (در دو نظام دوِ ثابت یا دوِ متحرک).",
      en: "The sight-singing and ear-training system assigning syllables (Do, Re, Mi, Fa, Sol, La, Ti) to pitches or scale degrees.",
    },
    analogy: {
      fa: "مثل یاد گرفتن الفبای صوتی تا بتوانی هر ملودی را با دیدن صفحه‌اش در ذهن خودت بشنوی.",
      en: "Like phonics for music—turning silent dots on a page into audible sound in your head.",
    },
    inConversation: {
      fa: "«سلفژ با دوِ متحرک کمک می‌کند حس هر درجهٔ گام را در هر کلیدی فوری تشخیص دهی.»",
      en: "“Movable-Do solfege wires your ear to feel scale-degree function in any key.”",
    },
    related: ["Relative Pitch", "Sight-Reading", "Interval", "Scale"],
  },
  {
    term: "Relative Pitch",
    fa: "گوش نسبی",
    category: "melody-ear-training",
    definition: {
      fa: "تواناییِ کاملاً اکتسابیِ تشخیص فواصل، آکوردها و درجات گام در مقایسه با یک نت مرجع؛ مهم‌ترین مهارت گوش برای هر نوازنده و آهنگساز.",
      en: "The trainable skill of identifying intervals, chords, and scale degrees by comparing them against a reference note.",
    },
    analogy: {
      fa: "مثل تشخیص اینکه یک ساختمان دو طبقه بلندتر از خانهٔ کناری است، بدون نیاز به متر لیزری.",
      en: "Like judging relative heights accurately without needing an internal laser ruler.",
    },
    inConversation: {
      fa: "«نگران نداشتن گوش مطلق نباش؛ ۹۹ درصد کار حرفه‌ای استودیو با گوش نسبی قوی انجام می‌شود.»",
      en: "“Don’t worry about perfect pitch—strong relative pitch handles 99% of real studio work.”",
    },
    related: ["Perfect Pitch", "Interval", "Solfege", "Pitch"],
  },
  {
    term: "Perfect Pitch",
    fa: "گوش مطلق (پیتچ مطلق)",
    category: "melody-ear-training",
    definition: {
      fa: "توانایی نادرِ نام‌بردن یا خواندن دقیق هر نتِ منفرد بدون شنیدن هیچ نت مرجعی (معمولاً شکل‌گرفته در کودکی).",
      en: "The rare ability to identify or reproduce any isolated musical pitch by name without an external reference note.",
    },
    analogy: {
      fa: "مثل شناختن رنگ «آبی کبالت» در یک نگاه بدون آنکه جدول رنگ کنار دستت باشد.",
      en: "Like naming exact Pantone colors on sight without holding up a swatch chart.",
    },
    inConversation: {
      fa: "«گوش مطلق جالب است، اما بدون گوش نسبی نمی‌توانی کارکرد هارمونیک آکوردها را تحلیل کنی.»",
      en: "“Perfect pitch is a neat party trick, but relative pitch is what makes you musical.”",
    },
    spotlight: "niche",
    related: ["Relative Pitch", "Pitch", "Solfege", "Transposition"],
  },
  {
    term: "Transposition",
    fa: "ترانسپوز (انتقال گام)",
    category: "melody-ear-training",
    definition: {
      fa: "جابه‌جا کردن تمام نت‌ها و آکوردهای یک قطعه به اندازهٔ یک فاصلهٔ ثابت به بالا یا پایین (مثلاً از دو ماژور به می ماژور) با حفظ کامل روابط درونی.",
      en: "Shifting every note and chord of a piece up or down by a constant interval to suit a singer’s voice or instrument.",
    },
    analogy: {
      fa: "مثل بالا یا پایین بردنِ کل یک نقاشی روی دیوار بدون تغییر دادن نسبت اجزای داخل قاب.",
      en: "Like raising a picture frame two inches on the wall—the image inside stays identical.",
    },
    inConversation: {
      fa: "«گیتار را با کاپو روی فرت سوم ببند تا کل آهنگ سه نیم‌پرده ترانسپوز شود.»",
      en: "“Put a capo on fret 3 to transpose the song up three semitones effortlessly.”",
    },
    related: ["Capo", "Semitone", "Modulation", "Key Signature"],
  },
  {
    term: "Arpeggio",
    fa: "آرپژ (آکورد شکسته)",
    category: "melody-ear-training",
    definition: {
      fa: "نواختن نت‌های یک آکورد به‌صورت پیاپی (تک‌تک به بالا یا پایین) به‌جای زدن هم‌زمان همهٔ نت‌ها؛ پل میان هارمونی و ملودی.",
      en: "Playing the notes of a chord sequentially one after another rather than simultaneously, blending harmony with motion.",
    },
    analogy: {
      fa: "مثل بالا رفتنِ پله‌به‌پله از یک نردبان به‌جای پریدن روی همهٔ پله‌ها در یک لحظه.",
      en: "Like stepping up stairs one by one instead of landing on every step at once.",
    },
    inConversation: {
      fa: "«به‌جای آکوردهای کشیده، یک آرپژ گیتار آکوستیک زیر آواز بگذار تا فضا باز شود.»",
      en: "“Swap the sustained pads for a fingerpicked guitar arpeggio to open up the verse.”",
    },
    related: ["Triad", "Arpeggiator", "Voicing", "Melody"],
  },
  {
    term: "Legato",
    fa: "لگاتو (پیوسته و نرم)",
    category: "melody-ear-training",
    definition: {
      fa: "نواختن یا خواندن نت‌های پیاپی به‌شکلی کاملاً متصل و بدون سکوتِ قابل‌تشخیص بین آن‌ها؛ حسی روان، آوازی و عاطفی ایجاد می‌کند.",
      en: "Performing consecutive notes smoothly connected with no audible gap between them, creating a fluid, singing line.",
    },
    analogy: {
      fa: "مثل کشیدن قلم‌مو در یک حرکت پیوسته روی بوم بدون بلند کردن دست.",
      en: "Like painting one continuous brushstroke without lifting the bristles.",
    },
    inConversation: {
      fa: "«خط ویولن را با آرشهٔ لگاتوی کشیده بنواز تا مثل صدای انسان نفس بکشد.»",
      en: "“Play the violin melody legato so it sings like a human voice.”",
    },
    related: ["Staccato", "Articulation", "Phrase", "Glissando"],
  },
  {
    term: "Staccato",
    fa: "استاکاتو (کوتاه و بریده‌بریده)",
    category: "melody-ear-training",
    definition: {
      fa: "نواختن هر نت به‌صورت کوتاه، تیز و جدا از نت بعدی با سکوت کوچک بین نت‌ها؛ به قطعه انرژی، چابکی و دقت ریتمیک می‌دهد.",
      en: "Articulating each note crisply and detached from the next with brief silence between them, adding rhythmic punch.",
    },
    analogy: {
      fa: "مثل دویدنِ سبک روی نوک پنجه به‌جای سر خوردن روی یخ.",
      en: "Like crisp raindrops tapping a windowpane instead of a flowing river.",
    },
    inConversation: {
      fa: "«زهی‌های استاکاتو روی ضرب‌های دولاچنگ هیجان موسیقی اکشن را دو برابر می‌کنند.»",
      en: "“Staccato strings on sixteenth notes drive the action cue forward.”",
    },
    related: ["Legato", "Articulation", "Pizzicato", "Transient Shaper"],
  },
  {
    term: "Dynamics",
    fa: "داینامیک (نوسان شدت و نرمی)",
    category: "melody-ear-training",
    definition: {
      fa: "تغییراتِ هدفمند بلندی و نرمی اجرا (از پیانیسیمو pp تا فورتیسیمو ff، کرشندو و دکرشندو) که به موسیقی حس زنده و دراماتیک می‌بخشد.",
      en: "Intentional variations in musical loudness and intensity (pp to ff, crescendos) that give performances emotional life.",
    },
    analogy: {
      fa: "مثل لحن قصه‌گو که گاهی نجوا می‌کند تا گوش تیز کنی و در لحظهٔ اوج صدایش را بلند می‌کند.",
      en: "Like a storyteller dropping to a whisper so the louder climax hits twice as hard.",
    },
    inConversation: {
      fa: "«وقتی همهٔ سازها همیشگی روی حداکثر بلندی باشند، دیگر هیچ داینامیکی برای اوج کورس نمی‌ماند.»",
      en: "“If the verse is already loud, you leave no dynamic room for the chorus to explode.”",
    },
    related: ["Dynamic Range", "Velocity", "Automation", "Articulation"],
  },
  {
    term: "Vibrato",
    fa: "ویبراتو (لرزش لطیفِ پیتچ)",
    category: "melody-ear-training",
    definition: {
      fa: "نوسان ریز، منظم و کنترل‌شدهٔ زیروبمی حول یک نت کشیده که به صدای خواننده، ویولن یا گیتار گرما، عمق و تداوم می‌بخشد.",
      en: "A subtle, rhythmic oscillation of pitch around a sustained note that adds warmth, expression, and vocal richness.",
    },
    analogy: {
      fa: "مثل تلالؤ آرام نور شمع که نسبت به لامپِ بی‌جان بسیار گرم‌تر به چشم می‌آید.",
      en: "Like the gentle shimmer of candlelight compared to a sterile fluorescent bulb.",
    },
    inConversation: {
      fa: "«نت را اول صاف شروع کن و نیم‌ثانیه بعد ویبراتوی نرم اضافه کن.»",
      en: "“Start the sustained note straight-tone, then bloom into vibrato halfway through.”",
    },
    related: ["Pitch", "LFO", "Tahrir", "Articulation"],
  },
  {
    term: "Glissando",
    fa: "گلیساندو (سُر خوردن میان نت‌ها)",
    category: "melody-ear-training",
    definition: {
      fa: "لغزش پیوسته و سریع از یک نت به نت دیگر با عبور از تمام نت‌ها یا فرکانس‌های میانی (بسیار رایج در ویولن، تار، ترومبون و هارپ).",
      en: "A continuous, gliding slide from one pitch to another sweeping smoothly through every intermediate tone.",
    },
    analogy: {
      fa: "مثل سر خوردن روی سرسره به‌جای پایین آمدن پله‌به‌پله.",
      en: "Like sliding down a handrail instead of taking each stair individually.",
    },
    inConversation: {
      fa: "«یک گلیساندوی کوتاه روی سیم اول تار، جمله را کاملاً به لحن آوازی نزدیک می‌کند.»",
      en: "“A subtle glissando into the target pitch makes the string line feel deeply human.”",
    },
    related: ["Legato", "Articulation", "Pitch", "Tar & Setar"],
  },
  {
    term: "Articulation",
    fa: "آرتیکولاسیون (شیوهٔ ادای نت)",
    category: "melody-ear-training",
    definition: {
      fa: "جزئیات دقیقِ چگونگی شروع، تداوم و پایان هر نت (لگاتو، استاکاتو، اکسنت، اسلار، پیتزیکاتو) که شخصیت اجرایی نوازنده را می‌سازد.",
      en: "How individual notes are attacked, shaped, and released (legato, staccato, accents, slurs), giving a part its expressive character.",
    },
    analogy: {
      fa: "مثل طرز تلفظ و لحن ادای کلمات؛ همان جمله با لحن محکم یا نجواگونه معنای دیگری دارد.",
      en: "Like diction and inflection in speech—how you pronounce a word shapes its meaning.",
    },
    inConversation: {
      fa: "«برای اینکه سازهای سمپل‌شده واقعی شنیده شوند، باید بین آرتیکولاسیون‌های مختلف جابه‌جا شوی.»",
      en: "“Switching articulations between legato and spiccato is what makes sampled strings sound real.”",
    },
    related: ["Legato", "Staccato", "Dynamics", "Sampler"],
  },
  {
    term: "Sight-Reading",
    fa: "دشیفر (نت‌خوانی در لحظه)",
    category: "melody-ear-training",
    definition: {
      fa: "نواختن یا خواندن یک قطعهٔ نت‌نویسی‌شده در همان نگاه اول و بدون تمرین قبلی؛ مهارت طلایی نوازندگان ارکستر و استودیو.",
      en: "Performing a notated piece of music accurately on first viewing without prior rehearsal.",
    },
    analogy: {
      fa: "مثل روخوانی روان از روی کتابی که تا امروز بازش نکرده‌اید.",
      en: "Like reading an unfamiliar book aloud smoothly with natural expression on the first try.",
    },
    inConversation: {
      fa: "«نوازندهٔ استودیویی با دشیفر قوی کل پارت زهی را در دو برداشت تمیز ضبط کرد.»",
      en: "“Great session players sight-read a brand-new chart cleanly on take one.”",
    },
    related: ["Staff", "Solfege", "Score", "Lead Sheet"],
  },
  {
    term: "Improvisation",
    fa: "بداهه‌نوازی",
    category: "melody-ear-training",
    definition: {
      fa: "آفرینش و اجرای موسیقی در لحظه بر پایهٔ گوش، تسلط بر گام/ردیف و واکنش زنده به نوازندگان دیگر—قلب تپندهٔ جز و موسیقی ایرانی.",
      en: "Spontaneous real-time musical composition grounded in deep ear training, harmonic vocabulary, and ensemble interplay.",
    },
    analogy: {
      fa: "مثل مکالمهٔ روزمره به زبانی که مسلطی: از پیش حفظ نکرده‌ای، اما قواعد و واژگان در دسترست است.",
      en: "Like fluent everyday conversation—not memorized from a script, yet guided by deep grammar.",
    },
    inConversation: {
      fa: "«در موسیقی دستگاهی، تسلط بر ردیف پایهٔ بداهه‌نوازی اصیل و خلاقانه است.»",
      en: "“Mastering vocabulary first is what unlocks fearless improvisation on stage.”",
    },
    related: ["Radif", "Relative Pitch", "Mode", "Lead Sheet"],
  },
  {
    term: "Timbre",
    fa: "طنین (رنگ صوتی ساز)",
    category: "instruments-orchestration",
    definition: {
      fa: "ویژگی منحصربه‌فردِ رنگ صدا که باعث می‌شود نت «لا ۴۴۰ هرتز» روی ویولن، پیانو، تار و کلارینت کاملاً متفاوت شنیده شود—ناشی از ترکیب هارمونیک‌ها و شروع موج.",
      en: "The unique tonal color or 'fingerprint' that lets you tell a violin, piano, and flute apart even when playing the exact same note.",
    },
    analogy: {
      fa: "مثل بافت پارچه (ابریشم، مخمل، کتان) که حتی در یک رنگ واحد، حس لمس متفاوتی دارند.",
      en: "Like fabric texture—silk, denim, and wool can all be blue yet feel completely distinct.",
    },
    inConversation: {
      fa: "«برای تفکیک در تنظیم، دو ساز با طنین متفاوت را روی هم لایه کن، نه دو سینت شبیه هم.»",
      en: "“Layer contrasting timbres—like acoustic guitar and warm Rhodes—so each part stands out.”",
    },
    related: ["Harmonic Series", "Overtone", "ADSR Envelope", "Orchestration"],
  },
  {
    term: "Register",
    fa: "رجیستر (محدودهٔ صوتی)",
    category: "instruments-orchestration",
    definition: {
      fa: "بخش‌های بم، میانی یا زیرِ دامنهٔ صدایی یک ساز یا خواننده؛ هر رجیستر علاوه بر ارتفاع، رنگ صوتی و شدت مخصوص به خودش را دارد.",
      en: "A distinct pitch region (low, middle, high) of an instrument or voice, each carrying its own tonal character and projection.",
    },
    analogy: {
      fa: "مثل طبقات همکف، میانی و پنت‌هاوس یک برج که هر کدام چشم‌انداز و فضای خاص خود را دارند.",
      en: "Like ground floor, mezzanine, and penthouse—each height has a different sonic personality.",
    },
    inConversation: {
      fa: "«کلارینت در رجیستر بم (شالومو) صدایی گرم و مخملی دارد که با رجیستر زیرش زمین تا آسمان فرق دارد.»",
      en: "“Keep the accompaniment out of the vocalist’s middle register so the lyrics stay clear.”",
    },
    related: ["Timbre", "Octave", "Clef", "Arrangement"],
  },
  {
    term: "Orchestration",
    fa: "ارکستراسیون (سازبندی)",
    category: "instruments-orchestration",
    definition: {
      fa: "هنر سپردن خطوط ملودی، هارمونی و ریتم به سازهای مختلف ارکستر با شناخت دقیق دامنه، طنین و تعادل صوتی آن‌ها.",
      en: "The art of assigning melodies, harmonies, and textures across instruments to achieve color, balance, and dramatic impact.",
    },
    analogy: {
      fa: "مثل کارگردانی که می‌داند کدام دیالوگ را باید به کدام بازیگر با چه رنگ صدایی بسپارد.",
      en: "Like casting actors for a screenplay—picking the exact voice that makes each line land.",
    },
    inConversation: {
      fa: "«ارکستراسیون خوب نیمی از کار میکس را پیش از باز کردن حتی یک اکولایزر انجام می‌دهد.»",
      en: "“Smart orchestration solves half your mixing problems before you ever touch an EQ.”",
    },
    spotlight: "niche",
    related: ["Arrangement", "Timbre", "String Section", "Score"],
  },
  {
    term: "Arrangement",
    fa: "تنظیم موسیقی",
    category: "instruments-orchestration",
    definition: {
      fa: "معماری کامل یک قطعه: انتخاب سازها، فرم (مقدمه، ورس، کورس، بریج)، تراکم صداها و لحظه‌های ورود و خروج هر عنصر برای حفظ جذابیت شنونده.",
      en: "The structural blueprint of a track—choosing form, instrumentation, density, and when parts enter or drop out.",
    },
    analogy: {
      fa: "مثل طراحی داخلی خانه: چیدمان مبلمان در اتاق‌ها طوری که نه خالی به نظر برسد و نه خفه‌کننده.",
      en: "Like interior architecture—deciding what goes in each room and leaving space to walk.",
    },
    inConversation: {
      fa: "«اگر میکس شلوغ است، اول تنظیم را خلوت کن و سازهای اضافه را حذف کن.»",
      en: "“When a mix feels cluttered, fix the arrangement by muting competing parts first.”",
    },
    related: ["Orchestration", "Hook", "Register", "Frequency Masking"],
  },
  {
    term: "String Section",
    fa: "بخش زهی ارکستر",
    category: "instruments-orchestration",
    definition: {
      fa: "قلب عاطفی ارکستر شامل ویولن اول، ویولن دوم، ویولا، ویولن‌سل و کنترباس که وسیع‌ترین دامنهٔ فرکانسی و داینامیک را پوشش می‌دهد.",
      en: "The orchestral backbone—violins, violas, cellos, and double basses—delivering unmatched dynamic sweep and warmth.",
    },
    analogy: {
      fa: "مثل بوم اصلی در ارکستر که بقیهٔ رنگ‌های بادی و کوبه‌ای روی آن می‌نشینند.",
      en: "Like the ocean tide of an orchestra—able to whisper softly or swell into a wave.",
    },
    inConversation: {
      fa: "«ورود آرام بخش زهی در کورس دوم، حس سینمایی قطعه را کامل کرد.»",
      en: "“Bringing in the string section on chorus two lifted the track straight into cinema.”",
    },
    related: ["Orchestration", "Pizzicato", "Woodwinds", "Brass Section"],
  },
  {
    term: "Woodwinds",
    fa: "سازهای بادی چوبی",
    category: "instruments-orchestration",
    definition: {
      fa: "خانوادهٔ فلوت، ابوا، کلارینت، فاگوت و ساکسوفون که صدا را از لرزش ستون هوا (با قمیش یا لبهٔ دهانی) تولید می‌کنند و رنگ‌های ظریف و زنده دارند.",
      en: "Air-column instruments including flute, oboe, clarinet, bassoon, and saxophone prized for agile, expressive, intimate colors.",
    },
    analogy: {
      fa: "مثل شخصیت‌های ظریف و چابک داستان که با یک جملهٔ کوتاه فضا را عوض می‌کنند.",
      en: "Like agile solo characters adding sparkling color and human breath to an ensemble.",
    },
    inConversation: {
      fa: "«تک‌نوازی ابوا در مقدمه حسی نوستالژیک و انسانی به موسیقی داد.»",
      en: "“A solo woodwind melody cuts through strings effortlessly with minimal volume.”",
    },
    related: ["Orchestration", "Brass Section", "Embochure", "Timbre"],
  },
  {
    term: "Brass Section",
    fa: "سازهای بادی برنجی",
    category: "instruments-orchestration",
    definition: {
      fa: "خانوادهٔ ترومپت، هورن، ترومبون و توبا که با لرزش لب نوازنده در دهانی فلزی صدا می‌سازند و برای شکوه، قدرت و ضربه‌های فانک بی‌رقیب‌اند.",
      en: "Lip-vibrated metal horns—trumpet, French horn, trombone, and tuba—delivering bold punch, fanfare, and heroic warmth.",
    },
    analogy: {
      fa: "مثل نورافکن طلایی در صحنه که در لحظهٔ قهرمانی همهٔ توجه را به خود می‌کشد.",
      en: "Like a golden spotlight—capable of velvet horn warmth or thunderous stabs.",
    },
    inConversation: {
      fa: "«ضربه‌های کوتاه بادی برنجی روی ضرب چهارم، کورس فانک را منفجر کرد.»",
      en: "“Tight brass stabs on the chorus turnarounds gave the funk track huge punch.”",
    },
    related: ["Orchestration", "Woodwinds", "Embochure", "Dynamics"],
  },
  {
    term: "Percussion",
    fa: "سازهای کوبه‌ای",
    category: "instruments-orchestration",
    definition: {
      fa: "هر سازی که با ضربه، تکان دادن یا ساییدن صدا تولید می‌کند—از درامز و تنبک و دف تا تیمپانی، ماریمبا و زایلوفون (با کوک یا بی‌کوک).",
      en: "Instruments sounded by striking, shaking, or scraping—spanning unpitched drums/tombak to pitched timpani and marimba.",
    },
    analogy: {
      fa: "مثل موتور محرک و تپش نبض قطعه که جهت و انرژی حرکت را مشخص می‌کند.",
      en: "Like the engine room providing pulse, punctuation, and tactile excitement.",
    },
    inConversation: {
      fa: "«اضافه کردن شیکر و کوبه‌ای‌های سبک در پس‌زمینه، سرعت حسی قطعه را بدون تغییر تمپو بالا می‌برد.»",
      en: "“Subtle percussion layers like shakers add forward energy without raising the BPM.”",
    },
    related: ["Tombak", "Groove", "Transient Shaper", "Orchestration"],
  },
  {
    term: "Pizzicato",
    fa: "پیتزیکاتو (زخمه با انگشت روی ساز آرشه‌ای)",
    category: "instruments-orchestration",
    definition: {
      fa: "تکنیک زخمه زدن به سیم‌های ویولن، ویولن‌سل یا کنترباس با انگشت به‌جای کشیدن آرشه، که صدایی کوتاه، چوبی و بازیگوش ایجاد می‌کند.",
      en: "Plucking the strings of a bowed instrument (violin, cello, upright bass) with the fingers for a short, woody attack.",
    },
    analogy: {
      fa: "مثل پاورچین راه رفتنِ شخصیت کارتونی در صحنه‌های کنجکاوانهٔ فیلم.",
      en: "Like tiptoeing across a wooden floor—playful, bouncy, and rhythmic.",
    },
    inConversation: {
      fa: "«کنترباس جز تقریباً تمام زمان واکینگ‌بیس را به‌صورت پیتزیکاتو اجرا می‌کند.»",
      en: "“Jazz upright bassists play walking lines almost entirely pizzicato.”",
    },
    related: ["String Section", "Staccato", "Articulation", "Timbre"],
  },
  {
    term: "Harmonics",
    fa: "فلاژوله (هارمونیک‌های لمسی ساز)",
    category: "instruments-orchestration",
    definition: {
      fa: "لمس بسیار سبک سیمِ گیتار یا ویولن روی نقاط گرهی (مثل فرت ۱۲، ۷ یا ۵) بدون فشردن کامل تا فقط فرکانس‌های فرعیِ زنگ‌دار و شیشه‌ای طنین بیندازند.",
      en: "Lightly touching a string at mathematical nodal points (e.g., 12th or 7th fret) so only glassy, bell-like overtones ring out.",
    },
    analogy: {
      fa: "مثل لمس لبهٔ زنگوله طوری که صدای بم خاموش شود و فقط درخشش نقره‌ایِ بالایی آن بماند.",
      en: "Like muting the heavy hum of a bell so only its silvery upper chime floats in the air.",
    },
    inConversation: {
      fa: "«پایان قطعهٔ گیتار را با یک آکورد فلاژوله روی فرت دوازدهم ببند.»",
      en: "“Ring out natural harmonics at the 12th fret to end the acoustic piece softly.”",
    },
    related: ["Harmonic Series", "Overtone", "Fretboard", "Timbre"],
  },
  {
    term: "Sustain Pedal",
    fa: "پدال ساستین (پدال تداوم پیانو)",
    category: "instruments-orchestration",
    definition: {
      fa: "پدال سمت راست پیانو که نمدهای خفه‌کننده را از روی سیم‌ها برمی‌دارد تا نت‌ها پس از رها کردن کلاویه همچنان طنین داشته باشند و به هم بپیوندند.",
      en: "The piano’s right-hand damper pedal that lifts felts off all strings, letting notes ring and blend after keys are released.",
    },
    analogy: {
      fa: "مثل باز گذاشتن دریچهٔ طنین اتاق؛ اگر به موقع عوض نشود آکوردهای قبلی و بعدی قاطی و گِل‌آلود می‌شوند.",
      en: "Like watercolor blending—gorgeous when refreshed on every chord change, muddy if held too long.",
    },
    inConversation: {
      fa: "«هر بار که آکورد عوض می‌شود پدال ساستین را سریع رها کن و دوباره بگیر تا صدا گنگ نشود.»",
      en: "“Clear the sustain pedal cleanly on each chord change so harmonies don’t blur.”",
    },
    related: ["Legato", "ADSR Envelope", "Reverb", "MIDI"],
  },
  {
    term: "Capo",
    fa: "کاپو (باره‌بند گیتار)",
    category: "instruments-orchestration",
    definition: {
      fa: "گیره‌ای که روی یکی از فرت‌های دستهٔ گیتار بسته می‌شود تا طول سیم‌ها را کوتاه کند و گام ساز را بدون تغییر فرم انگشت‌گذاری آکوردها بالا ببرد.",
      en: "A clamp fastened across a guitar’s fretboard to shorten vibrating strings and raise the key while keeping open-chord shapes.",
    },
    analogy: {
      fa: "مثل کلید ترانسپوز مکانیکی روی دستهٔ گیتار که صدای سیم‌های آزاد را در گام بالاتر حفظ می‌کند.",
      en: "Like a mechanical transpose button that keeps bright open-string ringing in higher keys.",
    },
    inConversation: {
      fa: "«با کاپو روی فرت دوم می‌توانی فرم آکوردهای سل ماژور را در گام لا ماژور بزنی.»",
      en: "“Capo 2 lets you play cozy G-major shapes while sounding in bright A major.”",
    },
    related: ["Transposition", "Fretboard", "Semitone", "Key Signature"],
  },
  {
    term: "Fretboard",
    fa: "صفحهٔ انگشت‌گذاری (فرت‌بورد)",
    category: "instruments-orchestration",
    definition: {
      fa: "سطح روی دستهٔ سازهای زهی پرده‌دار (گیتار، باس، تار و سه‌تار) که میله‌های فلزی یا نخ‌های پرده (Frets) روی آن هر نیم‌پرده یا ربع‌پرده را جدا می‌کنند.",
      en: "The front surface of a stringed instrument’s neck divided by frets into precise pitch steps.",
    },
    analogy: {
      fa: "مثل صفحه‌کلید پیانو که به‌جای یک خط افقی، روی چند سیم موازی کنار هم چیده شده است.",
      en: "Like a multi-row grid of piano keys stacked along parallel strings.",
    },
    inConversation: {
      fa: "«شناختن جای نت‌های پایه روی دو سیم پنجم و ششم کل نقشهٔ فرت‌بورد را باز می‌کند.»",
      en: "“Learning note names on the 5th and 6th strings unlocks the entire guitar fretboard.”",
    },
    related: ["Semitone", "Capo", "Harmonics", "Tar & Setar"],
  },
  {
    term: "Embochure",
    fa: "آمبوشور (حالت لب در ساز بادی)",
    category: "instruments-orchestration",
    definition: {
      fa: "شکل دقیق قرارگیری لب‌ها، عضلات صورت و جریان نفس روی دهانی سازهای بادی (فلوت، ترومپت، نی و ساکسوفون) که کوک، طنین و پایداری صدا را تعیین می‌کند.",
      en: "The shaping of lips, facial muscles, and airflow against a wind instrument’s mouthpiece that governs tone, tuning, and endurance.",
    },
    analogy: {
      fa: "مثل نحوهٔ گرفتن آرشه برای ویولنیست؛ تمام کیفیت صدای ساز بادی از همین نقطه آغاز می‌شود.",
      en: "Like bow grip for a violinist—everything about wind tone starts at the embouchure.",
    },
    inConversation: {
      fa: "«اگر نت‌های زیر ساکسوفون تیز و فشرده می‌شوند، فشار بیش‌ازحد آمبوشور را شل کن.»",
      en: "“Relax your embouchure slightly so the upper saxophone notes stop sounding pinched.”",
    },
    spotlight: "niche",
    related: ["Woodwinds", "Brass Section", "Timbre", "Pitch"],
  },
  {
    term: "Double Stop",
    fa: "دابل‌استاپ (دو نت هم‌زمان روی ساز زهی)",
    category: "instruments-orchestration",
    definition: {
      fa: "نواختن هم‌زمان دو سیمِ مجاور روی ویولن، گیتار یا کمانچه برای ساختن هارمونیِ دوصدایی پرقدرت و غنی.",
      en: "Playing two strings simultaneously on a stringed instrument (violin, guitar, bass) to create thick two-note harmony.",
    },
    analogy: {
      fa: "مثل خواندن دو خواننده با هم به‌جای تک‌خوانی؛ صدا ناگهان پرحجم و محکم می‌شود.",
      en: "Like doubling a melody with a harmony singer for instant grit and fullness.",
    },
    inConversation: {
      fa: "«دابل‌استاپ‌های فاصلهٔ سوم و ششم امضای اصلی ریف‌های بلوز و راک کلاسیک‌اند.»",
      en: "“Sixth and third double stops are the signature sound of classic soul and rock guitar.”",
    },
    related: ["Interval", "String Section", "Fretboard", "Voicing"],
  },
  {
    term: "Voicing",
    fa: "ویسینگ (چیدمان عمودی نت‌های آکورد)",
    category: "instruments-orchestration",
    definition: {
      fa: "نحوهٔ پخش، فاصله‌گذاری و تکرار نت‌های یک آکورد در اکتاوهای مختلف؛ دو پیانیست می‌توانند همان آکورد Cmaj7 را با دو ویسینگ و دو حس کاملاً متفاوت بزنند.",
      en: "How the notes of a chord are spaced, doubled, and distributed across octaves—transforming the same chord from clunky to lush.",
    },
    analogy: {
      fa: "مثل چیدن همان ۴ صندلی در یک اتاق کوچک یا در یک سالن بزرگ—تغییر فاصله، فضا را عوض می‌کند.",
      en: "Like arranging the same four notes tightly in a fist versus spreading them wide across two hands.",
    },
    inConversation: {
      fa: "«به‌جای ویسینگِ بسته در رجیستر بم پیانو، فاصلهٔ دهم باز بگیر تا صدا شفاف شود.»",
      en: "“Open up that muddy low piano voicing into a wide tenth so the bass breathes.”",
    },
    related: ["Triad", "Inversion", "Voice Leading", "Register"],
  },
  {
    term: "Score",
    fa: "پارتیتور (نتِ کامل همهٔ سازها)",
    category: "instruments-orchestration",
    definition: {
      fa: "دفترچهٔ کامل نت‌نویسی که خطوط حامل تمام سازها و آوازهای یک قطعه را به‌صورت هم‌زمان زیر هم نشان می‌دهد تا رهبر ارکستر یا آهنگساز کل تصویر را ببیند.",
      en: "The complete master sheet music stacking every instrument’s and voice’s staff vertically in synchronized alignment.",
    },
    analogy: {
      fa: "مثل نقشهٔ معماری کامل ساختمان که برق، لوله‌کشی و سازه را یکجا روی یک صفحه نشان می‌دهد.",
      en: "Like the master architectural blueprint showing every floor and system aligned together.",
    },
    inConversation: {
      fa: "«رهبر ارکستر تمام تغییرات داینامیک سازهای بادی و زهی را مستقیم از روی پارتیتور هدایت می‌کند.»",
      en: "“Follow the full orchestral score to see how the brass answers the woodwind motif.”",
    },
    related: ["Staff", "Orchestration", "Lead Sheet", "Sight-Reading"],
  },
  {
    term: "Lead Sheet",
    fa: "لیدشیت (نتِ خلاصهٔ ملودی و آکورد)",
    category: "instruments-orchestration",
    definition: {
      fa: "برگهٔ مختصر یک یا دو صفحه‌ای که فقط خط ملودی اصلی، شعر و نام آکوردهای بالای میزان را نشان می‌دهد—زبان استاندارد گروه‌های جز و پاپ.",
      en: "A concise one-page chart showing only the melody, lyrics, and chord symbols—standard shorthand for jazz and pop bands.",
    },
    analogy: {
      fa: "مثل خلاصهٔ مسیر روی نقشهٔ گوشی: مقصد و پیچ‌های اصلی مشخص است، جزئیات رانندگی دست نوازنده.",
      en: "Like a route outline—the landmarks and turns are fixed, while players improvise the voicing.",
    },
    inConversation: {
      fa: "«برای تمرین فردا فقط لیدشیت استانداردهای جز را بیاور، هر کس ویسینگ خودش را می‌سازد.»",
      en: "“Just bring lead sheets to rehearsal; the rhythm section will invent the voicings.”",
    },
    related: ["Score", "Chord Progression", "Improvisation", "Sight-Reading"],
  },
];
