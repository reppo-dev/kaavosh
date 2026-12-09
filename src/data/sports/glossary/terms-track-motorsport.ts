import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Sports Glossary Batch 4 (32 terms):
 *  - track-strength-cycling: Athletics, Weightlifting, Gymnastics & Cycling (18 terms)
 *  - motorsport-f1: Formula 1, Aerodynamics & Race Strategy (14 terms)
 * Consumed by: src/data/sports/glossary/index.ts
 */
export const sportsTrackMotorsportTerms: GlossaryTerm[] = [
  /* ──────────────────────── Track, Weightlifting & Cycling (18) ──────────────────────── */
  {
    term: "Negative Split",
    fa: "نگتیو اسپلیت (نیمهٔ دوم سریع‌تر)",
    category: "track-strength-cycling",
    definition: {
      fa: "استراتژی طلایی دوهای استقامت و ماراتن که دونده نیمهٔ اول مسیر را کنترل‌شده‌تر می‌دود و نیمهٔ دوم را سریع‌تر از نیمهٔ اول به پایان می‌رساند.",
      en: "The gold-standard endurance pacing strategy of running the second half of a race faster than the first half.",
    },
    analogy: {
      fa: "مثل خرج نکردن تمام شارژ باتری در ساعت اول سفر تا در سربالایی آخر با تمام توان از همه سبقت بگیری.",
      en: "Saving matches early so you accelerate past fading runners over the final kilometers instead of crashing.",
    },
    inConversation: {
      fa: "«تقریباً تمام رکوردهای جهانی ماراتن مدرن با نگتیو اسپلیت ثبت شده‌اند.»",
      en: "“Nearly every modern marathon world record has been set with a disciplined negative split.”",
    },
    related: ["Cadence", "Lactate Threshold", "Bonking"],
  },
  {
    term: "Cadence",
    fa: "کادنس (نرخ گام یا دور پا در دقیقه)",
    category: "track-strength-cycling",
    definition: {
      fa: "تعداد گام در دقیقه در دویدن (معمولاً ۱۷۰–۱۹۰ گام) یا تعداد دور کامل رکاب در دقیقه در دوچرخه‌سواری (RPM، معمولاً ۸۵–۹۵)؛ نرخ مناسب فشار ضربه‌ای روی زانو و خستگی عضلانی را کم می‌کند.",
      en: "Steps per minute (SPM) in running or pedal revolutions per minute (RPM) in cycling—maintaining brisk cadence lowers joint impact and muscular fatigue.",
    },
    analogy: {
      fa: "مثل دندهٔ سبک‌تر خودرو در سربالایی؛ گام‌های کوتاه‌تر و سریع‌تر از گام‌های بلند و کوبنده بسیار بهینه‌ترند.",
      en: "Spinning a lighter gear smoothly instead of mashing heavy pedals—far kinder to knees and tendons.",
    },
    inConversation: {
      fa: "«با بالا بردن کادنس دویدن از ۱۶۰ به ۱۷۶، ضربهٔ پاشنه و درد زانویم کاملاً برطرف شد.»",
      en: "“Raising my running cadence from 160 to 176 spm eliminated overstriding and knee ache.”",
    },
    related: ["Negative Split", "Stroke Rate", "Peloton"],
  },
  {
    term: "Fosbury Flop",
    fa: "پرش پشت به مانع (فاسبوری فلاپ)",
    category: "track-strength-cycling",
    definition: {
      fa: "تکنیک انقلابی پرش ارتفاع (معرفی‌شده توسط دیک فاسبوری در المپیک ۱۹۶۸) که پرنده با مسیر قوسی و پشت به میله می‌پرد تا مرکز ثقل بدنش حتی از زیر میله عبور کند در حالی که بدنش از روی آن رد می‌شود.",
      en: "The revolutionary high-jump technique (pioneered by Dick Fosbury in 1968) arching backward over the bar so the athlete's center of mass can actually pass beneath the bar.",
    },
    analogy: {
      fa: "مثل عبور دادن یک طناب قوس‌دار از روی میله؛ هیچ‌وقت تمام وزن بدن هم‌زمان مجبور نیست بالای میله برود.",
      en: "Like draping a curved chain over a pole—segments clear one by one while the mathematical center stays lower.",
    },
    inConversation: {
      fa: "«فاسبوری فلاپ یک شبه کل تاریخ پرش ارتفاع را عوض کرد و امروز ۱۰۰ درصد قهرمانان از آن استفاده می‌کنند.»",
      en: "“The Fosbury Flop rewrote biomechanics overnight—every modern Olympic high jumper uses it.”",
    },
    related: ["Triple Jump", "Decathlon", "Plyometrics"],
    spotlight: "olympic-summer",
  },
  {
    term: "Triple Jump",
    fa: "پرش سه‌گام (هاپ، استپ، جامپ)",
    category: "track-strength-cycling",
    definition: {
      fa: "مادهٔ پرشی دوومیدانی متشکل از سه فاز پیوسته بدون توقف پس از تخته: پرش روی همان پا (Hop)، گام روی پای مخالف (Step) و پرش نهایی درون چالهٔ شن (Jump).",
      en: "A track-and-field event combining three seamless airborne phases off the takeoff board: Hop (same foot), Step (opposite foot), and Jump (into the sand pit).",
    },
    analogy: {
      fa: "مثل سنگ انداختن روی سطح آب (لی‌لی پرسرعت)؛ اگر فاز اول بیش از حد بلند باشد، سرعت دو گام بعدی می‌میرد.",
      en: "Like skipping a stone three times across water—each landing carries up to 15 times bodyweight in force.",
    },
    inConversation: {
      fa: "«بزرگ‌ترین خطای مبتدیان در سه‌گام، ضعیف شدن فاز میانی (Step) است.»",
      en: "“Most beginners lose momentum in the middle 'step' phase of the triple jump.”",
    },
    related: ["Fosbury Flop", "Plyometrics", "Decathlon"],
    spotlight: "olympic-summer",
  },
  {
    term: "Decathlon",
    fa: "ده‌گانه (دوومیدانی)",
    category: "track-strength-cycling",
    definition: {
      fa: "آزمون دو روزه و ۱۰ ماده‌ای دوومیدانی شامل ۱۰۰ متر، پرش طول، پرتاب وزنه، پرش ارتفاع، ۴۰۰ متر، ۱۱۰ متر با مانع، پرتاب دیسک، پرش با نیزه، پرتاب نیزه و ۱۵۰۰ متر که برندهٔ آن «کامل‌ترین ورزشکار جهان» لقب می‌گیرد.",
      en: "Track and field's two-day, 10-event gauntlet (sprints, jumps, throws, hurdles, pole vault, and 1500m) crowning the 'World's Greatest Athlete.'",
    },
    analogy: {
      fa: "نسخهٔ دوومیدانیِ آچار فرانسه: باید هم سرعت اسپرینتر داشته باشی، هم قدرت پرتابگر و هم استقامت دوندهٔ نیمه‌استقامت.",
      en: "Combining sprinter speed, thrower power, pole-vault acrobatics, and 1500m grit across 48 hours.",
    },
    inConversation: {
      fa: "«در ده‌گانه (و هفت‌گانهٔ زنان) امتیاز هر ماده با جدول استاندارد تبدیل می‌شود و مجموع امتیاز قهرمان را می‌سازد.»",
      en: "“Decathlon and women's Heptathlon convert marks across every discipline into a combined points table.”",
    },
    related: ["Modern Pentathlon", "Fosbury Flop", "Triple Jump"],
    spotlight: "olympic-summer",
  },
  {
    term: "Snatch",
    fa: "یک‌ضرب (وزنه‌برداری المپیکی)",
    category: "track-strength-cycling",
    definition: {
      fa: "فنی‌ترین و انفجاری‌ترین حرکت وزنه‌برداری المپیکی: بلند کردن هالتر از زمین تا بالای سر با دست‌های باز تنها در یک حرکت پیوسته و بدون مکث روی سینه.",
      en: "Olympic weightlifting's most technical lift—pulling the barbell from the floor straight overhead in one explosive, uninterrupted motion with a wide grip.",
    },
    analogy: {
      fa: "مثل شلیک هالتر تا ارتفاع سینه و شیرجهٔ برق‌آسا به زیر آن ظرف کمتر از نیم ثانیه.",
      en: "Half brute hip explosion, half ballet—dropping under a falling barbell in milliseconds to catch it locked overhead.",
    },
    inConversation: {
      fa: "«در یک‌ضرب سرعتِ رفتن زیر هالتر (Third Pull) از زور صرفِ بازو مهم‌تر است.»",
      en: "“In the snatch, turnover speed pulling yourself under the bar beats raw arm strength every time.”",
    },
    related: ["Clean and Jerk", "RPE (Rate of Perceived Exertion)", "One-Rep Max (1RM)"],
    spotlight: "olympic-summer",
  },
  {
    term: "Clean and Jerk",
    fa: "دوضرب (وزنه‌برداری المپیکی)",
    category: "track-strength-cycling",
    definition: {
      fa: "دومین حرکت وزنه‌برداری المپیکی در دو گام: ابتدا رساندن هالتر از زمین روی شانه‌ها (Clean) و سپس پرتاب انفجاری از شانه به بالای سر با باز کردن پاها به‌شکل قیچی یا اسکات (Jerk).",
      en: "The second Olympic lift performed in two phases: pulling the barbell to the shoulders (Clean), standing up, then driving it overhead into locked arms (Jerk).",
    },
    analogy: {
      fa: "چون هالتر یک توقف میانی روی شانه دارد، وزنه‌برداران در دوضرب معمولاً ۲۰ تا ۳۰ درصد سنگین‌تر از یک‌ضرب می‌زنند.",
      en: "Splitting the lift into two stages allows lifters to hoist the heaviest human-lifted weights overhead.",
    },
    inConversation: {
      fa: "«مجموع بهترین وزنهٔ یک‌ضرب و دوضرب (Total) رده‌بندی نهایی وزنه‌برداری را تعیین می‌کند.»",
      en: "“Medals in Olympic weightlifting are decided by the combined Snatch plus Clean and Jerk total.”",
    },
    related: ["Snatch", "One-Rep Max (1RM)", "Valsalva Maneuver"],
    spotlight: "olympic-summer",
  },
  {
    term: "D-Score & E-Score",
    fa: "امتیاز سختی و امتیاز اجرا (ژیمناستیک)",
    category: "track-strength-cycling",
    definition: {
      fa: "سیستم امتیازدهی مدرن ژیمناستیک که جایگزین «نمرهٔ ۱۰ کامل» شد: D-Score جمع ارزش سختی حرکات بدون سقف است و E-Score از ۱۰ شروع می‌شود و به ازای هر خطای فرم یا فرود کسر می‌گردد.",
      en: "Modern gymnastics' open-ended scoring system replacing the Perfect 10: D-Score adds up difficulty values (no ceiling), while E-Score starts at 10.0 minus execution deductions.",
    },
    analogy: {
      fa: "مثل امتحان دو بخشی: D-Score می‌گوید «چقدر کار سختی انتخاب کردی؟» و E-Score می‌گوید «چقدر تمیز انجامش دادی؟»",
      en: "Two halves of perfection: D-Score rewards ambition, E-Score rewards spotless lines and stuck landings.",
    },
    inConversation: {
      fa: "«اگرچه D-Score حریف ۰.۴ بالاتر بود، اما E-Score فوق‌العادهٔ ۸.۸ او را قهرمان کرد.»",
      en: "“Even with a lower D-score, her spotless 8.8 E-score and stuck dismount won gold.”",
    },
    related: ["Quadruple Jump", "Wushu Taolu", "Plyometrics"],
    spotlight: "olympic-summer",
  },
  {
    term: "Peloton",
    fa: "پلوتون (گروه اصلی دوچرخه‌سواران)",
    category: "track-strength-cycling",
    definition: {
      fa: "تودهٔ اصلی و فشردهٔ دوچرخه‌سواران در مسابقات جاده‌ای (مثل تور دو فرانس) که به لطف حرکت پشت هم، مقاومت باد برای افراد داخل گروه تا ۴۰ درصد کمتر از رکاب‌زن جلو است.",
      en: "The main pack of riders in road cycling—riding tightly tucked inside the peloton saves up to 35–40% of the aerodynamic energy spent by riders breaking wind at the front.",
    },
    analogy: {
      fa: "مثل پرواز غازها در آرایش V؛ هیچ‌کس به‌تنهایی حریف گروهی که نوبتی باد را می‌شکند نمی‌شود.",
      en: "Like a flying V of geese: an organized peloton almost always reels in lone breakaways through shared drafting.",
    },
    inConversation: {
      fa: "«تیم‌های اسپرینتر در ۲۰ کیلومتر آخر جلوی پلوتون آمدند تا فراری‌ها را بگیرند.»",
      en: "“Sprinters' teams lined up at the front of the peloton with 20 km left to reel in the breakaway.”",
    },
    related: ["Drafting", "Echelon", "Domestique", "Bonking"],
  },
  {
    term: "Drafting",
    fa: "درفتینگ (بادشکنی و مکش هوا)",
    category: "track-strength-cycling",
    definition: {
      fa: "قرار گرفتن نزدیک پشت سر یک دوچرخه‌سوار، دونده، شناگر یا خودروی مسابقه تا در ناحیهٔ کم‌فشار پشت او از مقاومت باد یا آب در امان بمانی و انرژی ذخیره کنی.",
      en: "Positioning tightly behind another cyclist, runner, swimmer, or race car to sit inside their low-pressure slipstream and dramatically cut drag.",
    },
    analogy: {
      fa: "مثل راه رفتن پشت یک چتر بزرگ در طوفان — کسی که جلوست با باد می‌جنگد و نفر پشتی انرژی‌اش را برای ۵۰۰ متر آخر نگه می‌دارد.",
      en: "Letting the athlete ahead punch a hole through the air while you cruise smoothly behind at 30% less effort.",
    },
    inConversation: {
      fa: "«در دوچرخه‌سواری تایم‌تریل و ترای‌اتلون آیرون‌من، درفتینگ ممنوع است و باید فاصلهٔ قانونی حفظ شود.»",
      en: "“Drafting is the soul of road racing, but strictly penalized in individual time trials and Ironman.”",
    },
    related: ["Peloton", "Slipstream", "Echelon"],
  },
  {
    term: "Echelon",
    fa: "اشلون (صف مورب ضدباد جانبی در دوچرخه‌سواری)",
    category: "track-strength-cycling",
    definition: {
      fa: "آرایش پلکانی و مورب دوچرخه‌سواران در جاده وقتی باد شدید از پهلو (Crosswind) می‌وزد؛ وقتی عرض جاده پر می‌شود، نفرات عقبی در معرض باد مستقیم قرار گرفته و پلوتون تکه-تکه می‌شود.",
      en: "A diagonal staggered line of cyclists shielding each other from strong crosswinds—once the line fills the width of the road, riders behind get stranded in full wind and the pack splits.",
    },
    analogy: {
      fa: "مثل صف چسبیده به دیوار برای فرار از بادِ کج؛ اگر دیر برسی جا نیست و وسط طوفان تنها می‌مانی!",
      en: "Musical chairs in a crosswind: only 15–20 riders fit diagonally across the road before the gutter cuts everyone else loose.",
    },
    inConversation: {
      fa: "«باد جانبی ۵۰ کیلومتری باعث تشکیل اشلون شد و مدعی اصلی ۳ دقیقه جا ماند.»",
      en: "“Fierce crosswinds sparked echelons and left a podium contender stranded three minutes back.”",
    },
    related: ["Peloton", "Drafting", "Domestique"],
    spotlight: "niche",
  },
  {
    term: "Domestique",
    fa: "دومستیک (دوچرخه‌سوار خادم تیم)",
    category: "track-strength-cycling",
    definition: {
      fa: "رکاب‌زن فداکار در تیم دوچرخه‌سواری جاده که شانس شخصی خود را قربانی می‌کند تا جلوی باد را برای رهبر تیم (GC Leader) بگیرد، قمقمهٔ آب و غذا از ماشین تیم بیاورد و در پنچری دوچرخه‌اش را بدهد.",
      en: "A selfless road-cycling teammate who sacrifices personal glory to shelter the team leader from wind, fetch water bottles from the team car, and chase down rival attacks.",
    },
    analogy: {
      fa: "مثل تیم پیت‌استاپ و بادیگارد در حال حرکت روی دوچرخه؛ قهرمان تور دو فرانس بدون دومستیک‌ها هرگز برنده نمی‌شود.",
      en: "The unsung engine room of pro cycling—super-domestiques pace mountain climbs until the team leader attacks.",
    },
    inConversation: {
      fa: "«دومستیک کوهستان تا دو کیلومتر مانده به قله سرعت را بالا برد و سپس کنار کشید تا رهبر تیم حمله کند.»",
      en: "“The mountain domestique set a blistering tempo up the climb before peeling off for the leader's attack.”",
    },
    related: ["Peloton", "Echelon", "Bonking"],
    spotlight: "niche",
  },
  {
    term: "Bonking",
    fa: "بانکینگ / خوردن به دیوار (تخلیهٔ کامل گلیکوژن)",
    category: "track-strength-cycling",
    definition: {
      fa: "افت ناگهانی و شدید توان جسمی و ذهنی در دوچرخه‌سواری و ماراتن (موسوم به Hitting the Wall) زمانی که ذخایر گلیکوژن عضله و کبد تمام می‌شود و بدن مجبور به سوختن کندِ چربی است.",
      en: "Sudden, severe physical and mental exhaustion in endurance cycling or marathons ('hitting the wall') caused by depleting muscle and liver glycogen stores.",
    },
    analogy: {
      fa: "مثل تمام شدن بنزین خودرو وسط جاده؛ ناگهان پاها مثل سرب سنگین می‌شوند و حتی فکر کردن هم سخت می‌شود.",
      en: "Running the fuel tank completely dry—forcing your engine from jet fuel (glycogen) down to slow backup reserves.",
    },
    inConversation: {
      fa: "«چون در ساعت دوم ژل کربوهیدرات نخورد، در کیلومتر ۳۴ ماراتن کاملاً به دیوار خورد (Bonked).»",
      en: "“Skipping carbs in hour two caused him to bonk hard at kilometer 34.”",
    },
    related: ["Carb Loading", "Negative Split", "Lactate Threshold"],
  },
  {
    term: "Keirin",
    fa: "کایرین (دوچرخه‌سواری پیست تعقیب موتور)",
    category: "track-strength-cycling",
    definition: {
      fa: "مسابقهٔ پرهیجان دوچرخه‌سواری پیست المپیک (ابداع ژاپن): ۶ تا ۷ رکاب‌زن سه دور پشت یک موتورسیکلت برقی (Derny) که سرعت را تا ۵۰ کیلومتر بالا می‌برد حرکت می‌کنند و در ۳ دور پایانی با خروج موتور به اسپرینت ۷۰+ کیلومتری می‌زنند.",
      en: "An Olympic track-cycling sprint born in Japan: riders draft behind a motorized pacer (derny) accelerating to 50 km/h, then explode into a 70+ km/h tactical sprint once the pacer pulls off.",
    },
    analogy: {
      fa: "مثل شلیک از پشت ماشین ایمنی؛ همه با سرعت ۵۰ تا نزدیک هم می‌چرخند و ناگهان نبرد شانه‌به‌شانه شروع می‌شود.",
      en: "High-banked velodrome chess at 70 km/h with no brakes and fixed gears.",
    },
    inConversation: {
      fa: "«در کایرین، دوچرخه‌ها نه ترمز دارند و نه دندهٔ آزاد؛ سرعت فقط با فشار پا کنترل می‌شود.»",
      en: "“Track bikes in Keirin have a single fixed gear and zero brakes—pure leg torque and nerve.”",
    },
    related: ["Peloton", "Drafting", "Cadence"],
    spotlight: "olympic-summer",
  },
  {
    term: "FTP (Functional Threshold Power)",
    fa: "توان آستانهٔ عملکردی (دوچرخه‌سواری)",
    category: "track-strength-cycling",
    definition: {
      fa: "بالاترین میانگین توان خروجی (بر حسب وات) که یک دوچرخه‌سوار می‌تواند به‌طور پیوسته حدود یک ساعت حفظ کند؛ پایهٔ علمی تعیین ۷ ناحیهٔ تمرینی با پاورمتر.",
      en: "The highest average wattage a cyclist can sustain steadily for roughly one hour—the benchmark used to calibrate power-based training zones.",
    },
    analogy: {
      fa: "مثل «سقف سرعت کروز موتور» بدن روی دوچرخه؛ همچنین نسبت وات به کیلوگرم (W/kg) تعیین می‌کند در سربالایی چقدر سریعی.",
      en: "Your sustainable cruising horsepower; dividing FTP by body weight (W/kg) predicts climbing speed.",
    },
    inConversation: {
      fa: "«پس از دو ماه تمرین Zone 2 و تمپو، FTP او از ۲۴۰ به ۲۷۵ وات رسید.»",
      en: "“Two months of structured Zone 2 and threshold blocks raised her FTP from 240 to 275 watts.”",
    },
    related: ["Lactate Threshold", "Zone 2 Training", "VO2 Max"],
  },
  {
    term: "Triathlon (Transition T1/T2)",
    fa: "سه‌گانه و منطقهٔ انتقال (T1 / T2)",
    category: "track-strength-cycling",
    definition: {
      fa: "مسابقهٔ پیوستهٔ شنا، دوچرخه‌سواری و دویدن (مسافت المپیکی: ۱.۵ کیلومتر شنا + ۴۰ کیلومتر دوچرخه + ۱۰ کیلومتر دو)؛ زمان تعویض تجهیزات بین شنا و دوچرخه (T1) و دوچرخه و دو (T2) به «رشتهٔ چهارم» معروف است.",
      en: "A continuous Swim–Bike–Run endurance race; the rapid gear-change zones between swim-to-bike (T1) and bike-to-run (T2) count toward total race time and are nicknamed the 'fourth discipline.'",
    },
    analogy: {
      fa: "مثل پیت‌استاپ فرمول ۱ برای بدن انسان: کندن وت‌سوت و پوشیدن کلاه و کفش در کمتر از ۴۰ ثانیه.",
      en: "Human Formula 1 pit stops: stripping a wetsuit and mounting a moving bike in under 30 seconds.",
    },
    inConversation: {
      fa: "«در ترای‌اتلون المپیکی، کندی ۱۵ ثانیه‌ای در T1 باعث شد گروه پیشتاز دوچرخه را از دست بدهد.»",
      en: "“Losing 15 seconds in T1 meant missing the front bike pack for the entire 40 km leg.”",
    },
    related: ["Drafting", "Bonking", "FTP (Functional Threshold Power)"],
    spotlight: "olympic-summer",
  },
  {
    term: "Fartlek",
    fa: "فارتلک (بازی سرعت در دویدن)",
    category: "track-strength-cycling",
    definition: {
      fa: "واژهٔ سوئدی به معنی «بازی با سرعت»: تمرین دویدن پیوسته که در آن دونده بدون توقف کامل، به‌صورت انعطاف‌پذیر بین دویدن تند (مثلاً تا تیر چراغ بعدی) و ریکاوری آهسته جابه‌جا می‌شود.",
      en: "Swedish for 'speed play'—continuous running that freely alternates fast surges with easy recovery jogs without stopping, building both aerobic stamina and race-change gears.",
    },
    analogy: {
      fa: "مثل اینتروالِ بی‌قفس و آزاد در پارک؛ به‌جای کرنومتر خشک، با شیب‌ها و نشانه‌های مسیر سرعت را کم و زیاد می‌کنی.",
      en: "Unstructured interval training—sprinting to the next streetlight, jogging to the bridge, and repeating.",
    },
    inConversation: {
      fa: "«به‌جای پیست، پنجشنبه یک جلسهٔ ۴۵ دقیقه‌ای فارتلک با ۸ تغییر سرعت ۲ دقیقه‌ای می‌دویم.»",
      en: "“Swap the track session for a 45-minute fartlek with eight two-minute hard surges.”",
    },
    related: ["HIIT", "Negative Split", "Zone 2 Training"],
  },
  {
    term: "Steeplechase",
    fa: "دوی ۳۰۰۰ متر با مانع و چالهٔ آب",
    category: "track-strength-cycling",
    definition: {
      fa: "مادهٔ جذاب و نفس‌گیر دوومیدانی المپیک شامل ۲۸ مانع چوبی سنگین و ثابت (که برخلاف موانع عادی نمی‌افتند!) و ۷ پرش از روی مانعِ چالهٔ آب ۳.۶۶ متری.",
      en: "Track's 3,000-meter obstacle race featuring 28 heavy, immovable timber barriers and 7 water-jump pits—requiring endurance, rhythm, and fearless hurdling.",
    },
    analogy: {
      fa: "مثل ترکیب دوی استقامت با عبور از ۲۸ نردهٔ سنگین و ۷ استخر کوچک در حالی که کفش‌هایت خیس و سنگین شده‌اند.",
      en: "Distance running meets obstacle jumping over immovable wooden beams and seven splashing water pits.",
    },
    inConversation: {
      fa: "«در استیپل‌چیس، گذاشتن یک پا روی مانعِ چالهٔ آب به دونده کمک می‌کند تا لبهٔ کم‌عمق آب بپرد.»",
      en: "“Pushing cleanly off the water-jump barrier lets steeplechasers land in shallow water instead of waist-deep.”",
    },
    related: ["Decathlon", "Negative Split", "VO2 Max"],
    spotlight: "olympic-summer",
  },

  /* ──────────────────────── Formula 1 & Motorsport (14) ──────────────────────── */
  {
    term: "DRS (Drag Reduction System)",
    fa: "سیستم کاهش پسا / بال عقب بازشو (فرمول ۱)",
    category: "motorsport-f1",
    definition: {
      fa: "مکانیسم هیدرولیکی روی بال عقب خودروهای فرمول ۱ که وقتی راننده در نقطهٔ سنجش کمتر از ۱.۰ ثانیه پشت خودروی جلویی باشد، در مسیرهای مستقیم مجاز باز می‌شود، مقاومت هوا را کم می‌کند و حدود ۱۰–۱۵ کیلومتر به سرعت می‌افزاید.",
      en: "A movable rear-wing flap in Formula 1 allowed in designated straight zones whenever a driver trails the car ahead by under 1.0 second—cutting drag for a 10–15 km/h overtaking boost.",
    },
    analogy: {
      fa: "مثل باز کردن دریچهٔ بادبان در خط مستقیم تا مقاومت باد ناگهان بریزد و مثل تیر از کنار خودروی جلو رد شوی.",
      en: "Flattening the rear wing on straights to shed air drag, then snapping it shut before braking into the next corner.",
    },
    inConversation: {
      fa: "«راننده فاصله را به ۰.۸ ثانیه رساند، وارد پنجرهٔ DRS شد و در انتهای مسیر مستقیم سبقت گرفت.»",
      en: "“He closed inside the 1.0-second detection gap, popped DRS open, and breezed past before Turn 1.”",
    },
    related: ["Slipstream", "Dirty Air", "Downforce", "Undercut (F1)"],
  },
  {
    term: "Undercut (F1)",
    fa: "آندرکات (پیت‌استاپ زودتر در فرمول ۱)",
    category: "motorsport-f1",
    definition: {
      fa: "تاکتیک استراتژیک فرمول ۱ که رانندهٔ تعقیب‌کننده یک یا دو دور زودتر از رقیب جلویی برای تعویض لاستیک به پیت می‌رود، با لاستیک نو یک دور فوق‌سریع (Out-Lap) می‌زند و وقتی رقیب دور بعد پیت می‌کند، جلوتر از او بیرون می‌آید.",
      en: "An F1 pit-stop strategy where the trailing car pits 1–2 laps earlier for fresh tires, sets a blistering out-lap, and jumps ahead when the rival pits afterward.",
    },
    analogy: {
      fa: "مثل عوض کردن کفش خسته یک دور زودتر تا قبل از اینکه رقیب بند کفشش را ببندد، از او جلو بزنی.",
      en: "Overtaking via stopwatch and fresh rubber in the pit lane rather than risking a wheel-to-wheel lunge on track.",
    },
    inConversation: {
      fa: "«چون سبقت روی پیست سخت بود، تیم با یک آندرکات دقیق در دور ۱۸ از رقیب جلو افتاد.»",
      en: "“Unable to pass on track, the pit wall pulled off a textbook undercut on lap 18.”",
    },
    related: ["Overcut (F1)", "Box Box", "Graining", "DRS (Drag Reduction System)"],
  },
  {
    term: "Overcut (F1)",
    fa: "اورکات (پیت‌استاپ دیرتر در فرمول ۱)",
    category: "motorsport-f1",
    definition: {
      fa: "نقطهٔ مقابل آندرکات: ماندن طولانی‌تر روی پیست با لاستیک کهنه (معمولاً وقتی خودروی جلو پیت کرده و هوای تمیز باز شده یا لاستیک نو دیر گرم می‌شود) برای ثبت چند دور سریع و خروج جلوتر پس از پیت‌استاپ دیرتر.",
      en: "The mirror of the undercut: staying out longer on older tires in clean air (especially when fresh tires take laps to warm up or rivals rejoin in traffic) to emerge ahead after pitting later.",
    },
    analogy: {
      fa: "مثل ادامه دادن در اتوبان خلوت در حالی که رقیبت زودتر وارد پمپ‌بنزین شلوغ و ترافیک شده است.",
      en: "Exploiting clean air while your rival gets stuck warming up cold tires behind slower traffic.",
    },
    inConversation: {
      fa: "«در موناکو چون گرم شدن لاستیک هارد سه دور طول می‌کشد، اورکات معمولاً از آندرکات برنده‌تر است.»",
      en: "“At Monaco, slow tire warm-up and traffic often make the overcut far stronger than the undercut.”",
    },
    related: ["Undercut (F1)", "Dirty Air", "Box Box"],
  },
  {
    term: "Downforce",
    fa: "داون‌فورس (نیروی رو به پایین آیرودینامیکی)",
    category: "motorsport-f1",
    definition: {
      fa: "نیروی عمودی رو به پایین که توسط بال‌ها و کف خودروی فرمول ۱ (Venturi Tunnels) تولید می‌شود و ماشین را با نیروی چند برابر وزن خودش به آسفالت می‌چسباند تا بتواند پیچ‌ها را با سرعت باورنکردنی رد کند.",
      en: "Vertical aerodynamic force generated by wings and underbody Venturi tunnels pushing a race car firmly onto the tarmac so it can corner at astonishing speeds.",
    },
    analogy: {
      fa: "دقیقاً برعکس بال هواپیما! خودروی فرمول ۱ در سرعت بالا آن‌قدر داون‌فورس دارد که از نظر تئوری می‌تواند وارونه روی سقف تونل حرکت کند.",
      en: "An upside-down airplane wing: at high speed an F1 car generates more downforce than its own weight.",
    },
    inConversation: {
      fa: "«در پیست پرپیچ مجارستان حداکثر داون‌فورس می‌بندند، اما در مونزا بال‌های کم‌داون‌فورس برای سرعت مستقیم.»",
      en: "“Teams bolt on maximum downforce for twisty Hungary, then strip wings thin for Monza's straights.”",
    },
    related: ["Dirty Air", "Porpoising", "DRS (Drag Reduction System)", "G-Force"],
  },
  {
    term: "Dirty Air",
    fa: "هوای کثیف / جریان آشفته (فرمول ۱)",
    category: "motorsport-f1",
    definition: {
      fa: "جریان هوای متلاطم و داغی که پشت یک خودروی مسابقه باقی می‌ماند؛ خودروی عقبی وقتی نزدیک می‌شود بخش بزرگی از داون‌فورس بال جلویش را از دست می‌دهد، در پیچ‌ها سر می‌خورد و لاستیک‌هایش داغ می‌شود.",
      en: "Turbulent, disrupted airflow trailing behind a race car—causing a closely following car to lose front downforce, slide in corners, and overheat its tires and brakes.",
    },
    analogy: {
      fa: "در مسیر مستقیم هوای پشت ماشین به نفعت است (Slipstream)، اما در پیچ‌ها مثل شنا کردن پشت پروانهٔ قایق موتوری تعادل را خراب می‌کند!",
      en: "Helpful vacuum on straights, destructive turbulence in corners—forcing drivers to manage gaps carefully.",
    },
    inConversation: {
      fa: "«ده دور پشت سر او در Dirty Air ماند و لاستیک‌های جلویش کاملاً دچار گرینینگ شد.»",
      en: "“Ten laps trapped in dirty air cooked his front tires and triggered severe graining.”",
    },
    related: ["Downforce", "Slipstream", "Graining", "Overcut (F1)"],
  },
  {
    term: "Slipstream",
    fa: "اسلیپ‌استریم (تونل مکش هوا)",
    category: "motorsport-f1",
    definition: {
      fa: "ناحیهٔ کم‌فشار پشت خودروی جلویی در مسیرهای مستقیم؛ رانندهٔ عقبی در این مسیر پناه می‌گیرد تا با مقاومت هوای بسیار کمتر سرعت بگیرد و لحظهٔ آخر بیرون بزند و سبقت بگیرد (Tow).",
      en: "The pocket of lower-pressure air right behind a leading car on a straight, letting the trailing driver gain extra top speed before slingshotting out to pass.",
    },
    analogy: {
      fa: "نسخهٔ ۳۳۰ کیلومتر بر ساعتیِ درفتینگ دوچرخه‌سواری.",
      en: "Drafting at 330 km/h—sometimes worth 0.3 seconds in a single qualifying straight.",
    },
    inConversation: {
      fa: "«در تعیین خط، هم‌تیمی‌اش روی مسیر مستقیم به او اسلیپ‌استریم (Tow) داد تا پول پوزیشن بگیرد.»",
      en: "“His teammate sacrificed a lap to give him a clean slipstream tow down the main straight.”",
    },
    related: ["Drafting", "DRS (Drag Reduction System)", "Dirty Air"],
  },
  {
    term: "Porpoising",
    fa: "پورپویزینگ (جهش دلفینی خودروی فرمول ۱)",
    category: "motorsport-f1",
    definition: {
      fa: "پدیدهٔ آیرودینامیکی در خودروهای اثر زمین (Ground Effect) که کف ماشین در سرعت بالا آن‌قدر به آسفالت مکیده می‌شود که جریان هوا ناگهان قطع می‌شود، ماشین بالا می‌پرد و این چرخهٔ کوبنده با فرکانس بالا تکرار می‌شود.",
      en: "High-speed aerodynamic bouncing in ground-effect cars where suction pulls the floor onto the tarmac until airflow stalls, popping the car up repeatedly like a leaping porpoise.",
    },
    analogy: {
      fa: "مثل شیرجه و جهش پیاپی دلفین روی آب در سرعت ۳۰۰ کیلومتر بر ساعت که هم دید راننده را تار می‌کند و هم به کمر فشار می‌آورد.",
      en: "Aerodynamic pogo-sticking at 300 km/h—solved by raising ride height at the cost of lost downforce.",
    },
    inConversation: {
      fa: "«تیم مجبور شد ارتفاع خودرو را ۳ میلی‌متر بالا ببرد تا جلوی پورپویزینگ روی مسیر مستقیم را بگیرد.»",
      en: "“Engineers raised the ride height by 3 mm to cure violent porpoising down the back straight.”",
    },
    related: ["Downforce", "Apex", "G-Force"],
    spotlight: "niche",
  },
  {
    term: "Apex",
    fa: "اپکس (داخلی‌ترین نقطهٔ پیچ)",
    category: "motorsport-f1",
    definition: {
      fa: "نزدیک‌ترین نقطهٔ مسیر ایده‌آل مسابقه (Racing Line) به لبهٔ داخلی (کرب) یک پیچ؛ عبور دقیق از اپکس قوس پیچ را صاف‌تر می‌کند و اجازه می‌دهد راننده زودتر گاز بدهد.",
      en: "The innermost point of the ideal racing line where the car clips the inside curb of a corner—flattening the turn's radius so the driver can get back on throttle earlier.",
    },
    analogy: {
      fa: "مثل بریدن زاویهٔ پیاده‌رو هنگام دویدن در پیچ تا هم مسیر کوتاه‌تر شود و هم مجبور به ترمز شدید نشوی.",
      en: "Clipping the inside tangent of a curve to turn a sharp hairpin into the widest possible fast arc.",
    },
    inConversation: {
      fa: "«کمی دیر ترمز گرفت، اپکس پیچ چهار را از دست داد و روی خروج شتابش را باخت.»",
      en: "“He braked two meters late, missed the Turn 4 apex, and lost momentum down the entire straight.”",
    },
    related: ["Downforce", "Chicane", "G-Force"],
  },
  {
    term: "Chicane",
    fa: "شیکین (پیچ S شکل کاهندهٔ سرعت)",
    category: "motorsport-f1",
    definition: {
      fa: "مجموعه‌ای از دو پیچ متوالی و سریع در جهت مخالف (چپ-راست یا راست-چپ) که وسط مسیر مستقیم پیست قرار می‌گیرد تا سرعت خودروها برای ایمنی کم شود و فرصت سبقت‌گیری ایجاد گردد.",
      en: "A tight sequence of alternating corners (left–right or right–left) built into a circuit straight to reduce top speeds and create heavy-braking overtaking zones.",
    },
    analogy: {
      fa: "مثل سرعت‌گیرِ مارپیچ پیست مسابقه که هم ایمنی را بالا می‌برد و هم مهارت ترمزگیری دیرهنگام را می‌آزماید.",
      en: "An S-shaped speed check where drivers ride the curbs aggressively without cutting the track.",
    },
    inConversation: {
      fa: "«در شیکین اول پیست مونزا خودروها از سرعت ۳۵۰ کیلومتر در کمتر از ۳ ثانیه به ۷۰ کیلومتر می‌رسند.»",
      en: "“Approaching Monza's opening chicane, cars haul down from 350 km/h to 70 km/h under 5.5G braking.”",
    },
    related: ["Apex", "G-Force", "Downforce"],
  },
  {
    term: "Graining",
    fa: "گرینینگ (پوسته‌شدن سطح لاستیک مسابقه)",
    category: "motorsport-f1",
    definition: {
      fa: "پدیده‌ای که در آن لاستیک مسابقه (معمولاً به دلیل سر خوردن قبل از رسیدن به دمای کاری) به صورت ریز تکه‌تکه و گلوله‌گلوله روی سطح خودش می‌چسبد و چسبندگی (Grip) را به‌شدت کاهش می‌دهد.",
      en: "Tire surface wear where tiny torn strips of rubber roll up and stick back onto the tread—usually from sliding a cold tire—sharply slashing grip until cleared.",
    },
    analogy: {
      fa: "مثل رول‌شدن خرده‌های پاک‌کن روی کاغذ؛ زیر لاستیک پر از گلوله‌های ریز لاستیکی می‌شود و ماشین روی تیله لیز می‌خورد.",
      en: "Like eraser shavings clinging to the tread—making the car feel like it is driving on marbles.",
    },
    inConversation: {
      fa: "«لاستیک سافت روی آسفالت خنک بعد از پنج دور دچار گرینینگ شد اما بعد از دو دور مدیریت دوباره پاک شد.»",
      en: "“The soft tires hit a graining phase on lap five before cleaning up once track temperature rose.”",
    },
    related: ["Undercut (F1)", "Dirty Air", "Box Box"],
    spotlight: "niche",
  },
  {
    term: "Box Box",
    fa: "باکس باکس (فرمان ورود به پیت‌استاپ)",
    category: "motorsport-f1",
    definition: {
      fa: "پیام رادیویی مشهور مهندس مسابقه به رانندهٔ فرمول ۱ برای ورود به پیت‌لین در پایان همین دور (برگرفته از واژهٔ آلمانی Boxenstopp) که همیشه دو بار تکرار می‌شود تا در صدای موتور گم نشود.",
      en: "The iconic F1 race-engineer radio call telling a driver to enter the pit lane at the end of the current lap (from German 'Boxenstopp'), repeated twice for crystal clarity over engine noise.",
    },
    analogy: {
      fa: "معادل «بیا داخل گاراژ، الان!» که ظرف چند ثانیه ۲۰ مکانیک را برای تعویض چهار چرخ زیر ۲.۵ ثانیه بسیج می‌کند.",
      en: "The two-word cue triggering 20 mechanics to change four tires in roughly two seconds.",
    },
    inConversation: {
      fa: "«به‌محض اعلام خودروی ایمنی، مهندس فریاد زد: Box Box، برای لاستیک مدیوم بیا داخل!»",
      en: "“The instant the Safety Car deployed, the engineer called 'Box, box—box for mediums!'”",
    },
    related: ["Undercut (F1)", "Overcut (F1)", "Safety Car (VSC)"],
  },
  {
    term: "Safety Car (VSC)",
    fa: "خودروی ایمنی و خودروی ایمنی مجازی",
    category: "motorsport-f1",
    definition: {
      fa: "در تصادف شدید، خودروی ایمنی واقعی وارد پیست می‌شود و تمام ماشین‌ها را با سرعت کم پشت سر هم جمع می‌کند؛ در حالت مجازی (VSC) رانندگان فقط باید سرعت خود را حدود ۴۰٪ کم کنند و فاصله‌هایشان حفظ می‌شود.",
      en: "When an incident occurs, a physical Safety Car bunches the entire field behind it at low speed; a Virtual Safety Car (VSC) forces everyone to hold a slower delta pace while preserving existing gaps.",
    },
    analogy: {
      fa: "ورود خودروی ایمنی مثل دکمهٔ «پیت‌استاپ تخفیف‌دار» است چون وقتی همه کند شده‌اند، توقف در پیت به‌جای ۲۲ ثانیه فقط حدود ۱۲ ثانیه هزینه دارد!",
      en: "A strategic wildcard: pitting under Safety Car or VSC costs roughly half the usual time loss.",
    },
    inConversation: {
      fa: "«یک پیت‌استاپ هوشمندانه زیر VSC حدود ۹ ثانیه زمان رایگان به او داد.»",
      en: "“Diving into the pits under the VSC handed her a nine-second cheap stop.”",
    },
    related: ["Box Box", "Undercut (F1)", "Overcut (F1)"],
  },
  {
    term: "Pole Position",
    fa: "پول پوزیشن (جایگاه نخست خط استارت)",
    category: "motorsport-f1",
    definition: {
      fa: "نخستین جایگاه در جلوی خط شروع مسابقه که به سریع‌ترین رانندهٔ مرحلهٔ تعیین خط (Qualifying) می‌رسد؛ ریشهٔ این نام از میلهٔ داخلی پیست‌های اسب‌دوانی می‌آید.",
      en: "The number-one starting grid slot awarded to the driver setting the fastest lap in Qualifying—originating from the innermost pole of horse-racing tracks.",
    },
    analogy: {
      fa: "مثل ایستادن در ردیف اول استارت دوی سرعت با هوای کاملاً تمیز جلوی روت و بدون ترافیک.",
      en: "Starting at the very front of the pack with clean air ahead and control of the opening corner.",
    },
    inConversation: {
      fa: "«با اختلاف فقط ۱۲ هزارم ثانیه در Q3 پول پوزیشن گرندپری را گرفت.»",
      en: "“She snatched pole position in Q3 by just twelve thousandths of a second.”",
    },
    related: ["Slipstream", "Apex", "DRS (Drag Reduction System)"],
  },
  {
    term: "G-Force",
    fa: "نیروی جی (شتاب گرانشی)",
    category: "motorsport-f1",
    definition: {
      fa: "معیار فشار شتابی روی بدن ورزشکار نسبت به گرانش زمین (1G): رانندگان فرمول ۱ در ترمزگیری‌ها و پیچ‌های سریع تا ۵ تا ۶ برابر وزن بدنشان (5–6G) فشار جانبی روی گردن و قفسهٔ سینه تحمل می‌کنند.",
      en: "Acceleration force measured in multiples of Earth's gravity (1G)—F1 drivers and skeleton/bobsleigh sliders endure 5–6G lateral and braking loads, turning a 6 kg helmeted head into 30+ kg of neck strain.",
    },
    analogy: {
      fa: "تحمل 5G روی گردن یعنی در هر پیچ سریع انگار یک کیسهٔ ۳۰ کیلویی ناگهان به پهلوی کلاه ایمنی‌ات آویزان می‌شود!",
      en: "At 5G, your helmeted head suddenly feels like a 30 kg kettlebell pulling sideways for seconds at a time.",
    },
    inConversation: {
      fa: "«رانندگان فرمول ۱ هر هفته تمرین اختصاصی مقاومت گردن انجام می‌دهند تا ۵۰ دور فشار G-Force را تاب بیاورند.»",
      en: "“F1 drivers train neck strength relentlessly to withstand 5G cornering loads for ninety minutes.”",
    },
    related: ["Downforce", "Skeleton", "Luge"],
  },
];
