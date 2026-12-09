import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Sports Glossary Batch 2 (38 terms):
 *  - aquatics-water: Swimming, Water Polo, Rowing, Canoeing & Freediving (18 terms)
 *  - winter-ice: Skiing, Biathlon, Curling, Skating, Bobsleigh & Hockey (20 terms)
 * Consumed by: src/data/sports/glossary/index.ts
 */
export const sportsWaterWinterTerms: GlossaryTerm[] = [
  /* ──────────────────────── Aquatics & Water (18) ──────────────────────── */
  {
    term: "Flip Turn",
    fa: "برگشت سالتو (شنا)",
    category: "aquatics-water",
    definition: {
      fa: "چرخش سریع زیرآبی در شنای کرال سینه و کرال پشت هنگام رسیدن به دیوارهٔ استخر بدون لمس دیوار با دست تا با فشار پاها و سرعت بالاتر دور بعدی آغاز شود.",
      en: "An underwater somersault turn in freestyle and backstroke where the swimmer pushes explosively off the pool wall with their feet instead of grabbing it.",
    },
    analogy: {
      fa: "مثل جهیدن از روی فنر به‌جای ایستادن، چرخیدن و دوباره راه‌افتادن.",
      en: "Like bouncing off a coiled spring instead of braking to a full stop and restarting.",
    },
    inConversation: {
      fa: "«در مسابقه ۲۰۰ متر، هر برگشت سالتو تمیز می‌تواند نزدیک نیم ثانیه جلو بیندازد.»",
      en: "“Clean flip turns and tight streamlines can shave nearly half a second off every lap.”",
    },
    related: ["Streamline", "Dolphin Kick", "Catch Phase"],
  },
  {
    term: "Streamline",
    fa: "وضعیت استریم‌لاین (فلش آب‌شکن)",
    category: "aquatics-water",
    definition: {
      fa: "کشیده‌ترین حالت بدن در شنا با دست‌های قفل‌شده پشت گوش‌ها و بدن صاف مثل نیزه تا مقاومت آب (Drag) پس از شیرجه و برگشت به حداقل برسد.",
      en: "The tightest hydrodynamic body position—arms locked overhead behind the ears, body straight as an arrow—minimizing water drag off starts and turns.",
    },
    analogy: {
      fa: "مثل نوک تیز زیردریایی در برابر قایق ته‌پهن؛ سریع‌ترین لحظهٔ شناگر دقیقاً همین حالت بی‌حرکت زیر آب است.",
      en: "Like turning your body into a torpedo: swimmers actually move fastest during streamline before taking a single stroke.",
    },
    inConversation: {
      fa: "«سر را بین بازوها قفل کن و استریم‌لاین را تا ۵ متر پس از دیوار حفظ کن.»",
      en: "“Lock your biceps behind your ears and hold a tight streamline off every wall.”",
    },
    related: ["Flip Turn", "Dolphin Kick", "Catch Phase"],
  },
  {
    term: "Dolphin Kick",
    fa: "ضربهٔ پای دلفینی",
    category: "aquatics-water",
    definition: {
      fa: "حرکت موجی هماهنگ از سینه و لگن تا نوک پاهای چسبیده به هم در شنای پروانه و تا ۱۵ متر زیر آب پس از شیرجه و برگشت (موسوم به «پنجمین شنا»).",
      en: "An undulating whip-like kick starting from the core with feet together—used in butterfly and for up to 15 meters underwater off starts and turns.",
    },
    analogy: {
      fa: "مثل دم دلفین که بدون شکافتن سطح آب، بدن را با موج روان به جلو پرتاب می‌کند.",
      en: "Called swimming's 'fifth stroke'—propelling you underwater where surface wave drag doesn't exist.",
    },
    inConversation: {
      fa: "«طبق قانون فینا، شناگر حداکثر تا خط ۱۵ متر اجازهٔ زدن پای دلفینی زیر آب دارد.»",
      en: "“Under World Aquatics rules, swimmers must break the surface before the 15-meter mark after underwater dolphin kicks.”",
    },
    related: ["Streamline", "Flip Turn", "Individual Medley"],
  },
  {
    term: "Catch Phase",
    fa: "فاز گرفتن آب (کَچ)",
    category: "aquatics-water",
    definition: {
      fa: "حیاتی‌ترین لحظهٔ کشش دست در شنا و قایقرانی که کف دست و ساعد (با آرنج بالا) یا تیغهٔ پارو به‌طور مؤثر روی آب قفل می‌شود تا بدن را به جلو بکشد.",
      en: "The critical moment in swimming or rowing when the hand/forearm (high elbow) or oar blade anchors cleanly into the water to generate propulsion.",
    },
    analogy: {
      fa: "مثل گرفتن محکم نردبان برای بالا کشیدن بدن — اگر دستت لیز بخورد، فقط آب را هم زده‌ای بدون پیشروی.",
      en: "Like grabbing a solid rung on a ladder rather than slipping through air—anchoring water moves your body past it.",
    },
    inConversation: {
      fa: "«آرنج افتاده باعث می‌شود فاز کچ خراب شود و دست فقط آب را به پایین هل بدهد.»",
      en: "“Dropping your elbow ruins the catch phase and pushes water down instead of backward.”",
    },
    related: ["Streamline", "Stroke Rate", "Coxswain"],
  },
  {
    term: "Individual Medley",
    fa: "شنای مختلط انفرادی (IM)",
    category: "aquatics-water",
    definition: {
      fa: "مسابقهٔ شنای ۲۰۰ یا ۴۰۰ متر که یک شناگر هر چهار سبک را به ترتیب ثابت پروانه، کرال پشت، قورباغه و کرال سینه در یک کورس شنا می‌کند.",
      en: "A single 200m or 400m race where one swimmer completes equal legs of Butterfly, Backstroke, Breaststroke, and Freestyle in that exact order.",
    },
    analogy: {
      fa: "مثل آزمون همه‌فن‌حریفی استخر؛ ضعف در حتی یک سبک می‌تواند برتری سه سبک دیگر را بسوزاند.",
      en: "The swimming decathlon—testing whether an athlete has zero weak links across all four strokes.",
    },
    inConversation: {
      fa: "«در ۴۰۰ متر مختلط، معمولاً برنده در بخش قورباغه مشخص می‌شود.»",
      en: "“The 400 individual medley is often won or lost on the breaststroke leg.”",
    },
    related: ["Dolphin Kick", "Flip Turn", "Taper"],
  },
  {
    term: "Eggbeater Kick",
    fa: "ضربهٔ پای همزنی (واترپلو)",
    category: "aquatics-water",
    definition: {
      fa: "حرکت چرخشی و متناوب پاها در آب (شبیه همزن برقی) که به بازیکن واترپلو و شنای هنری اجازه می‌دهد بدون تکیه به کف استخر، بالاتنه را ثابت و بالا نگه دارد.",
      en: "An alternating circular leg kick (like an eggbeater) that lets water polo and artistic swimming athletes hover smoothly chest-high above the water.",
    },
    analogy: {
      fa: "مثل پروانهٔ هلیکوپتر زیر آب: وقتی یک پا بالا می‌آید دیگری فشار می‌دهد تا هیچ‌وقت بالا و پایین نپری.",
      en: "Like an underwater helicopter rotor—continuous lift with zero bobbing so you can pass or shoot cleanly.",
    },
    inConversation: {
      fa: "«دروازه‌بان واترپلو با پای همزنی انفجاری تا کمر از آب بیرون آمد و شوت را گرفت.»",
      en: "“An explosive eggbeater kick lifted the goalkeeper waist-high to block the top-corner shot.”",
    },
    related: ["Shot Clock", "Exclusion Foul", "Streamline"],
    spotlight: "olympic-summer",
  },
  {
    term: "Exclusion Foul",
    fa: "خطای اخراج ۲۰ ثانیه‌ای (واترپلو)",
    category: "aquatics-water",
    definition: {
      fa: "خطای سنگین در واترپلو (مثل نگه داشتن یا غرق کردن بازیکن بدون توپ) که باعث می‌شود مدافع ۲۰ ثانیه از آب خارج شود و تیم حریف موقعیت ۶ به ۵ بگیرد.",
      en: "A major water polo foul (such as holding or sinking an opponent) sending the defender to the exclusion corner for 20 seconds, creating a 6-on-5 power play.",
    },
    analogy: {
      fa: "نسخهٔ آبیِ پنالتی باکس در هاکی روی یخ — سه اخراج برای یک بازیکن به معنی خروج دائم از مسابقه است.",
      en: "Water polo's version of ice hockey's penalty box—three personal exclusions foul a player out for the game.",
    },
    inConversation: {
      fa: "«مهاجم وسط ما دو خطای اخراج پشت سر هم گرفت و دروازهٔ حریف را باز کرد.»",
      en: "“Our center forward drew two exclusion fouls in a row to set up back-to-back power plays.”",
    },
    related: ["Eggbeater Kick", "Power Play", "Shot Clock"],
    spotlight: "olympic-summer",
  },
  {
    term: "Coxswain",
    fa: "سکان‌دار (کاکسوین در قایقرانی روئینگ)",
    category: "aquatics-water",
    definition: {
      fa: "عضو سبک‌وزن و فرماندهٔ قایق‌های هشت‌نفره و چهارنفرهٔ روئینگ که پارو نمی‌زند، اما با فرمان سکان، میکروفن (Cox Box) و ریتم‌دهی، مسیر و تاکتیک قایق را هدایت می‌کند.",
      en: "The lightweight seated strategist in rowing shells (4+ and 8+) who steers the rudder, calls race tactics, and synchronizes crew rhythm over a headset.",
    },
    analogy: {
      fa: "مثل رهبر ارکستر و ناوبر کشتی در یک نفر — چون پاروزنان پشت به خط پایان می‌نشینند، سکان‌دار تنها چشم قایق است.",
      en: "Both orchestra conductor and navigator—since rowers sit facing backward, the coxswain is the crew's only pair of eyes.",
    },
    inConversation: {
      fa: "«سکان‌دار در ۵۰۰ متر آخر فرمان افزایش ریتم پارو به ۳۸ ضربه در دقیقه را داد.»",
      en: "“The coxswain called a power ten and bumped the stroke rate to 38 for the final sprint.”",
    },
    related: ["Stroke Rate", "Catch Phase", "Sculling"],
    spotlight: "olympic-summer",
  },
  {
    term: "Sculling",
    fa: "پاروزنی دوپارو (اسکالینگ)",
    category: "aquatics-water",
    definition: {
      fa: "شاخه‌ای از قایقرانی روئینگ که هر ورزشکار دو پارو (یکی در هر دست) دارد؛ در مقابل Sweep Rowing که هر پاروزن یک پاروی بلند را با هر دو دست می‌گیرد.",
      en: "Rowing discipline where each athlete uses two oars (one in each hand), contrasted with sweep rowing where each rower holds a single longer oar.",
    },
    analogy: {
      fa: "مثل دوچرخه‌سواری متقارن با هر دو دست در برابر پارو زدن گروهی یک‌طرفه.",
      en: "Symmetrical two-handed rowing (singles, doubles, quads) versus one-oar-per-side sweep boats.",
    },
    inConversation: {
      fa: "«سنگین‌ترین آزمون انفرادی قایقرانی، تک‌نفرهٔ دوپارو یا Single Scull در مسافت ۲۰۰۰ متر است.»",
      en: "“The 2,000-meter single scull is widely considered rowing's purest test of endurance and balance.”",
    },
    related: ["Coxswain", "Stroke Rate", "Eskimo Roll"],
    spotlight: "olympic-summer",
  },
  {
    term: "Stroke Rate",
    fa: "نرخ پارو / نرخ دست (SPM)",
    category: "aquatics-water",
    definition: {
      fa: "تعداد چرخه‌های کامل پارو یا دست در یک دقیقه (Strokes Per Minute) در قایقرانی و شنا که در کنار «طول هر ضربه» سرعت نهایی را می‌سازد.",
      en: "Cycles completed per minute (SPM) in rowing or swimming; optimal race speed balances stroke rate with distance covered per stroke.",
    },
    analogy: {
      fa: "مثل دور موتور خودرو (RPM)؛ بالا بردن دور موتور اگر دنده هرز بچرخد فقط خسته‌ات می‌کند.",
      en: "Like engine RPM—spinning faster only increases boat speed if every catch still holds full power.",
    },
    inConversation: {
      fa: "«در میانهٔ کورس نرخ پارو را روی ۳۲ ثابت نگه داشتند و در ۲۵۰ متر آخر به ۴۰ رساندند.»",
      en: "“They cruised the middle thousand at 32 strokes per minute before sprinting at 40.”",
    },
    related: ["Coxswain", "Catch Phase", "Cadence"],
  },
  {
    term: "Eskimo Roll",
    fa: "غلت اسکیمو (کایاک)",
    category: "aquatics-water",
    definition: {
      fa: "تکنیک حیاتی در کایاک آب‌های خروشان (Slalom) که قایقران پس از واژگون شدن، بدون بیرون آمدن از قایق با چرخش لگن و یک حرکت پارو دوباره به حالت صاف برمی‌گردد.",
      en: "A whitewater kayaking recovery technique using a sharp hip snap and paddle sweep to flip a capsized kayak upright without exiting the cockpit.",
    },
    analogy: {
      fa: "مثل عروسک تعادلی که هرچقدر موج واژگونش کند با یک ضربهٔ لگن دوباره سرپا می‌شود.",
      en: "Like a self-righting weighted buoy—turning a scary capsize into a two-second reset.",
    },
    inConversation: {
      fa: "«در دروازهٔ هفتم موج قایقش را برگرداند اما با یک غلت اسکیموی برق‌آسا مسیر را ادامه داد.»",
      en: "“A hydraulic flipped him at gate seven, but an instant Eskimo roll saved his run.”",
    },
    related: ["Sculling", "Tacking", "Dynamic Apnea"],
    spotlight: "olympic-summer",
  },
  {
    term: "Tacking",
    fa: "تَکینگ (تغییر جهت رو به باد در بادبانی)",
    category: "aquatics-water",
    definition: {
      fa: "مانور زیگزاگی در قایقرانی بادبانی که دماغهٔ قایق از میان مسیر باد عبور می‌کند تا قایق بتواند به سمتی حرکت کند که باد مستقیماً از آن جهت می‌وزد.",
      en: "A sailing maneuver turning the bow of the boat through the wind so a vessel can zigzag upwind where direct travel is impossible.",
    },
    analogy: {
      fa: "مثل بالا رفتن مارپیچی از یک کوه بسیار شیب‌دار؛ مستقیم نمی‌شود رفت، پس با زیگزاگ اوج می‌گیری.",
      en: "Like switchbacks up a steep mountain—you can't sail straight into the wind, so you climb diagonally.",
    },
    inConversation: {
      fa: "«دو قایق پیشتاز وارد نبرد Tacking شدند تا باد تمیز را از هم بدزدند.»",
      en: "“The two leaders locked into a tense tacking duel to cover each other's clean wind.”",
    },
    related: ["Jibing", "Coxswain", "Drafting"],
    spotlight: "olympic-summer",
  },
  {
    term: "Jibing",
    fa: "جایبینگ (تغییر جهت پشت به باد در بادبانی)",
    category: "aquatics-water",
    definition: {
      fa: "مانور چرخاندن انتهای قایق بادبانی در مسیر باد (Downwind) که باعث می‌شود بومِ بادبان با سرعت از یک سمت به سمت دیگر عبور کند.",
      en: "Turning the stern of a sailboat through the wind while sailing downwind, swinging the boom rapidly across the boat.",
    },
    analogy: {
      fa: "برعکس تکینگ که رو به باد است، در جایبینگ باد از پشت می‌زند و باید سرت را بدزدی تا بوم بادبان نخورد!",
      en: "The downwind opposite of tacking—requiring sharp crew timing as the boom whips across.",
    },
    inConversation: {
      fa: "«در بویهٔ بالایی بادبان اسپی‌ناکر را باز کردند و یک جایبینگ بی‌نقص زدند.»",
      en: "“They hoisted the spinnaker at the top mark and nailed a smooth downwind jibe.”",
    },
    related: ["Tacking", "Eskimo Roll", "Drafting"],
    spotlight: "olympic-summer",
  },
  {
    term: "Static Apnea",
    fa: "حبس نفس ایستا (غواصی آزاد)",
    category: "aquatics-water",
    definition: {
      fa: "رشته‌ای در غواصی آزاد (Freediving) که ورزشکار کاملاً بی‌حرکت روی سطح آب دراز می‌کشد و با کاهش ضربان قلب و مصرف اکسیژن، زمان حبس نفس خود را ثبت می‌کند.",
      en: "A freediving discipline measuring maximum breath-hold duration while floating completely motionless face-down on the water's surface.",
    },
    analogy: {
      fa: "مثل گذاشتن بدن روی «حالت ذخیرهٔ باتری مطلق» تا هر مولکول اکسیژن دقایق طولانی دوام بیاورد.",
      en: "Putting human metabolism into deep airplane mode—elite athletes exceed 8 to 11 minutes on one breath.",
    },
    inConversation: {
      fa: "«در تمرین Static Apnea، آرام‌کردن ذهن مهم‌تر از حجم ریه است.»",
      en: "“In static apnea, mental relaxation saves far more oxygen than lung volume alone.”",
    },
    related: ["Dynamic Apnea", "Equalization", "Mammalian Dive Reflex"],
    spotlight: "arisf",
  },
  {
    term: "Dynamic Apnea",
    fa: "شنای زیرآبی با یک نفس (غواصی آزاد)",
    category: "aquatics-water",
    definition: {
      fa: "رشتهٔ مسافت‌محور در غواصی آزاد استخری (با فین یا بدون فین) که ورزشکار حداکثر مسافت افقی زیر آب را تنها با یک دم طی می‌کند.",
      en: "Pool freediving discipline where an athlete swims the greatest horizontal distance underwater on a single breath, either with fins (DYN) or without (DNF).",
    },
    analogy: {
      fa: "مثل پیمایش طولانی‌ترین مسیر با یک باک کوچک سوخت؛ هر حرکت اضافه یعنی هدر رفتن اکسیژن.",
      en: "Hypermiling underwater: every wasted twitch burns oxygen you need for the last 25 meters.",
    },
    inConversation: {
      fa: "«در مادهٔ DNF (بدون فین)، شناگر با تکنیک قورباغهٔ زیرآبی بیش از ۲۰۰ متر رفت.»",
      en: "“In Dynamic No-Fins (DNF), she glided over 200 meters using an ultra-efficient underwater breaststroke.”",
    },
    related: ["Static Apnea", "Mammalian Dive Reflex", "Streamline"],
    spotlight: "arisf",
  },
  {
    term: "Equalization",
    fa: "متعادل‌سازی فشار گوش (غواصی)",
    category: "aquatics-water",
    definition: {
      fa: "تکنیک فرستادن هوا به گوش میانی (با روش Frenzel یا Valsalva) هنگام پایین رفتن در عمق آب تا فشار خارجی آب به پردهٔ گوش آسیب نزند.",
      en: "Techniques (such as Frenzel or Mouthfill) that gently push air into the middle ear during descent so rising water pressure doesn't injure the eardrum.",
    },
    analogy: {
      fa: "مثل باز کردن گوش هنگام فرود هواپیما، اما بسیار سریع‌تر چون هر ۱۰ متر عمق آب معادل یک اتمسفر فشار جدید است.",
      en: "Like popping your ears on an airplane descent—except water adds a full atmosphere of pressure every 10 meters.",
    },
    inConversation: {
      fa: "«برای عبور از عمق ۴۰ متر در غواصی آزاد، باید از تکنیک Frenzel به Mouthfill رفت.»",
      en: "“Past 40 meters in depth freediving, athletes switch from standard Frenzel to mouthfill equalization.”",
    },
    related: ["Static Apnea", "Dynamic Apnea", "Mammalian Dive Reflex"],
    spotlight: "arisf",
  },
  {
    term: "Mammalian Dive Reflex",
    fa: "رفلکس غوص پستانداران",
    category: "aquatics-water",
    definition: {
      fa: "واکنش خودکار و شگفت‌انگیز بدن هنگام تماس آب خنک با صورت و حبس نفس: ضربان قلب به‌شدت افت می‌کند و خون به سمت مغز و قلب متمرکز می‌شود.",
      en: "An automatic physiological survival response triggered by cold water on the face and breath-holding: heart rate slows dramatically and blood shifts to vital organs.",
    },
    analogy: {
      fa: "حالت «زیردریایی اضطراری» داخلی که طبیعت در بدن همهٔ پستانداران از دلفین تا انسان ذخیره کرده است.",
      en: "Nature's built-in oxygen-conservation switch shared by seals, whales, and humans alike.",
    },
    inConversation: {
      fa: "«با فعال‌شدن رفلکس غوص، ضربان قلب غواص در عمق ۳۰ متری به زیر ۴۰ ضربه در دقیقه رسید.»",
      en: "“Once the mammalian dive reflex kicked in, his heart rate dropped below 40 bpm at 30 meters.”",
    },
    related: ["Static Apnea", "Dynamic Apnea", "Equalization"],
    spotlight: "arisf",
  },
  {
    term: "Duck Dive",
    fa: "داک دایو (شیرجهٔ زیر موج در موج‌سواری)",
    category: "aquatics-water",
    definition: {
      fa: "فرو بردن دماغهٔ تختهٔ موج‌سواری به زیر موجِ در حال شکستن با فشار دست و زانو تا موج از بالای سر رد شود و موج‌سوار به سمت خط شروع (Lineup) جلو برود.",
      en: "A surfing technique pushing the surfboard nose underwater beneath an oncoming breaking wave so you pop up cleanly behind it.",
    },
    analogy: {
      fa: "مثل خم شدن زیر موجی که به سمت ساحل می‌تازد به‌جای جنگیدن رو در رو با آن.",
      en: "Like a duck diving under choppy surf instead of getting pushed all the way back to shore.",
    },
    inConversation: {
      fa: "«بدون تسلط به داک دایو، در امواج دو متری اصلاً به منطقهٔ Lineup نمی‌رسی.»",
      en: "“Without a solid duck dive, heavy overhead sets will wash you straight back to the beach.”",
    },
    related: ["Streamline", "Eskimo Roll", "Equalization"],
    spotlight: "olympic-summer",
  },

  /* ──────────────────────── Winter & Ice Sports (20) ──────────────────────── */
  {
    term: "Hammer (Curling)",
    fa: "همر / چکش (آخرین سنگ هر راند در کرلینگ)",
    category: "winter-ice",
    definition: {
      fa: "امتیاز تاکتیکی بزرگ در کرلینگ: داشتن نوبت پرتاب آخرین سنگ در هر راند (End) که به تیم اجازه می‌دهد با یک ضربهٔ پایانی سرنوشت امتیاز آن راند را تعیین کند.",
      en: "The huge tactical advantage of throwing the final stone of an end in curling—allowing a team to score multiple points or clear opponent rocks at the buzzer.",
    },
    analogy: {
      fa: "مثل داشتن آخرین حرکت در یک بازی فکری؛ حریف همهٔ برگ‌هایش را رو کرده و تو آخرین تصمیم را می‌گیری.",
      en: "Like holding the final word in a debate—your opponent is out of stones while you still hold one decisive shot.",
    },
    inConversation: {
      fa: "«آن‌ها عمداً راند را صفر-صفر تمام کردند (Blank End) تا همر را برای راند بعدی نگه دارند.»",
      en: "“They intentionally blanked the fifth end just to carry the hammer into the sixth.”",
    },
    related: ["House (Curling)", "Button (Curling)", "Hog Line", "Sweeping (Curling)"],
    spotlight: "olympic-winter",
  },
  {
    term: "House (Curling)",
    fa: "هاوس (دایره‌های هدف در کرلینگ)",
    category: "winter-ice",
    definition: {
      fa: "هدف دایره‌ای‌شکل ۱۲ فوتی در انتهای پیست یخ کرلینگ؛ فقط سنگ‌هایی که داخل یا روی خط این دایره‌ها متوقف شوند و به مرکز نزدیک‌تر از نزدیک‌ترین سنگ حریف باشند امتیاز می‌گیرند.",
      en: "The 12-foot-diameter concentric target rings painted under the curling ice; only stones inside or touching the house closer than the opponent's best stone score.",
    },
    analogy: {
      fa: "مثل تختهٔ دارتِ خوابیده روی یخ با سنگ‌های ۲۰ کیلویی گرانیتی.",
      en: "Like a giant bullseye frozen beneath the ice where 20 kg granite stones fight for real estate.",
    },
    inConversation: {
      fa: "«تیم قرمز دو سنگ داخل هاوس دارد و هر دو از سنگ زرد به مرکز نزدیک‌ترند، پس ۲ امتیاز می‌گیرد.»",
      en: "“Red sits two inside the house closer than any yellow stone, scoring two points.”",
    },
    related: ["Hammer (Curling)", "Button (Curling)", "Hog Line"],
    spotlight: "olympic-winter",
  },
  {
    term: "Button (Curling)",
    fa: "باتن (مرکز مطلق هدف کرلینگ)",
    category: "winter-ice",
    definition: {
      fa: "کوچک‌ترین دایره در دقیق‌ترین مرکز هاوس کرلینگ؛ نشاندن سنگ روی باتن سخت‌ترین هدف برای زدن و بهترین جایگاه برای گرفتن امتیاز است.",
      en: "The tiny center circle right in the middle of the curling house—drawing a stone straight onto the button is the ultimate precision shot.",
    },
    analogy: {
      fa: "خال مرکزی سیبل تیراندازی؛ به همین دلیل به کرلینگ «شطرنج روی یخ» می‌گویند.",
      en: "The dead-center bullseye of curling's chess-on-ice board.",
    },
    inConversation: {
      fa: "«اسکیپ با آخرین سنگ یک Draw بی‌نقص درست روی باتن نشاند و بازی را برد.»",
      en: "“The skip drew to the button with the final stone to seal the championship.”",
    },
    related: ["House (Curling)", "Hammer (Curling)", "Sweeping (Curling)"],
    spotlight: "olympic-winter",
  },
  {
    term: "Hog Line",
    fa: "خط هاگ (کرلینگ)",
    category: "winter-ice",
    definition: {
      fa: "دو خط عرضی روی پیست کرلینگ: بازیکن باید پیش از خط هاگ اول دستش را از دستهٔ سنگ رها کند (سنسور الکترونیکی بررسی می‌کند) و سنگ باید کامل از خط هاگ دوم عبور کند تا در بازی بماند.",
      en: "Two boundary lines on a curling sheet: the thrower must release the stone before the near hog line, and the stone must completely cross the far hog line to stay in play.",
    },
    analogy: {
      fa: "مثل خط پرتاب بولینگ از این سمت و حداقل برد قانونی از سمت دیگر.",
      en: "Release too late and a red light disqualifies the stone; throw too softly and it is removed before reaching the house.",
    },
    inConversation: {
      fa: "«چراغ قرمز دستهٔ سنگ روشن شد؛ یعنی بازیکن یک سانتی‌متر بعد از خط هاگ سنگ را رها کرده بود.»",
      en: "“The handle sensors flashed red—a hog-line violation immediately removes the rock.”",
    },
    related: ["House (Curling)", "Hammer (Curling)", "Sweeping (Curling)"],
    spotlight: "olympic-winter",
  },
  {
    term: "Sweeping (Curling)",
    fa: "جاروزدن یخ (کرلینگ)",
    category: "winter-ice",
    definition: {
      fa: "ساییدن سریع و پرقدرت یخ جلوی سنگ در حال حرکت در کرلینگ که لایه‌ای میکروسکوپی از آب ایجاد می‌کند، اصطکاک را کم می‌کند و باعث می‌شود سنگ تا ۳ متر دورتر و مستقیم‌تر حرکت کند.",
      en: "Vigorously brushing the pebbled ice ahead of a moving curling stone to melt a microscopic film of water—reducing friction so the rock travels farther and curls less.",
    },
    analogy: {
      fa: "برعکس تصور عموم، جاروکشی برای تمیز کردن خاک نیست؛ مثل باز کردن جادهٔ صیقلی در لحظه برای هدایت ریموت‌کنترل سنگ است!",
      en: "Not housekeeping at all—it is real-time physics steering that can extend a stone's glide by up to 3 meters.",
    },
    inConversation: {
      fa: "«اسکیپ فریاد زد Hard! تا جاروزن‌ها با حداکثر فشار سنگ را از گارد رد کنند.»",
      en: "“The skip yelled 'Hard!' so the sweepers could carry the stone past the front guard.”",
    },
    related: ["Hammer (Curling)", "Button (Curling)", "Hog Line"],
    spotlight: "olympic-winter",
  },
  {
    term: "Biathlon",
    fa: "بیاتلون (دوگانهٔ زمستانی)",
    category: "winter-ice",
    definition: {
      fa: "ورزش المپیکی زمستانی که دو دنیای متضاد را ترکیب می‌کند: اسکی صحرانوردی پرسرعت با ضربان قلب ۱۸۰ و سپس تیراندازی دقیق با تفنگ کالیبر .22 به پنج هدف کوچک در حالت درازکش و ایستاده.",
      en: "A Winter Olympic sport fusing high-intensity cross-country skiing with precision .22-caliber rifle shooting at five small targets from prone and standing positions.",
    },
    analogy: {
      fa: "مثل اینکه دو کیلومتر با تمام توان بدوی و بعد ظرف ۱۰ ثانیه نفس‌ات را آرام کنی تا نخ را از سوزن رد کنی!",
      en: "Like sprinting uphill at max heart rate, then threading a needle five times in 20 seconds.",
    },
    inConversation: {
      fa: "«در بیاتلون هر تیر خطا یا یک حلقهٔ جریمهٔ ۱۵۰ متری دارد یا یک دقیقه به زمانت اضافه می‌کند.»",
      en: "“Every missed target in biathlon costs either a 150-meter penalty loop or a full minute.”",
    },
    related: ["Penalty Loop", "Prone vs Standing Shooting", "VO2 Max"],
    spotlight: "olympic-winter",
  },
  {
    term: "Penalty Loop",
    fa: "حلقهٔ جریمهٔ ۱۵۰ متری (بیاتلون)",
    category: "winter-ice",
    definition: {
      fa: "مسیر بیضی‌شکل ۱۵۰ متری کنار میدان تیر در بیاتلون که ورزشکار به ازای هر هدفِ نزده (در مواد اسپرینت و تعقیبی) باید یک دور اضافه در آن اسکی کند (حدود ۲۲–۲۵ ثانیه جریمه).",
      en: "A 150-meter oval track beside the biathlon range that athletes must ski once for every missed target in sprint, pursuit, and mass-start races.",
    },
    analogy: {
      fa: "مثل جریمهٔ دور اضافه در مسابقه که هر اشتباه کوچک در تیراندازی را فوری به زمانِ واقعی تبدیل می‌کند.",
      en: "A 23-second physical tax paid immediately on snow for every target that stays black.",
    },
    inConversation: {
      fa: "«دو خطا در تیراندازی ایستاده او را دو بار به حلقهٔ جریمه فرستاد و سکو را از دست داد.»",
      en: "“Two misses on the standing shoot sent him into two penalty loops and off the podium.”",
    },
    related: ["Biathlon", "Prone vs Standing Shooting", "Carving"],
    spotlight: "olympic-winter",
  },
  {
    term: "Prone vs Standing Shooting",
    fa: "تیراندازی درازکش در برابر ایستاده (بیاتلون)",
    category: "winter-ice",
    definition: {
      fa: "دو مرحلهٔ تیراندازی در بیاتلون از فاصلهٔ ۵۰ متری: در حالت درازکش قطر هدف فقط ۴.۵ سانتی‌متر و در حالت ایستاده ۱۱.۵ سانتی‌متر است چون کنترل لرزش بدن ایستاده پس از اسکی بسیار سخت‌تر است.",
      en: "Biathlon's two 50-meter shooting stages: targets measure 4.5 cm wide when lying prone versus 11.5 cm when standing because stabilizing a pounding heart upright is far harder.",
    },
    analogy: {
      fa: "هدف درازکش اندازهٔ توپ گلف و هدف ایستاده اندازهٔ سیب است — اما با پاهای خسته و بادِ کوهستان!",
      en: "Hitting a golf ball lying down versus hitting a small saucer standing up while gasping for air.",
    },
    inConversation: {
      fa: "«در حالت درازکش ۵ از ۵ زد اما باد جانبی تیراندازی ایستاده را کاملاً بهم ریخت.»",
      en: "“She cleaned prone 5-for-5, but gusting crosswinds made the standing bout a lottery.”",
    },
    related: ["Biathlon", "Penalty Loop", "Bullseye (X-Ring)"],
    spotlight: "olympic-winter",
  },
  {
    term: "Carving",
    fa: "کاروینگ (پیچ لبه‌تیز در اسکی)",
    category: "winter-ice",
    definition: {
      fa: "تکنیک مدرن اسکی آلپاین که اسکی‌باز با کج کردن لبه‌های فلزی اسکی درون برف، بدون سُر خوردن جانبی (Skidding)، روی یک قوس تمیز مثل ریل قطار می‌پیچد.",
      en: "Modern alpine skiing technique tilting the ski's curved steel edges cleanly into the snow so it turns along a smooth arc without skidding sideways.",
    },
    analogy: {
      fa: "مثل کشیدن دو خط تمیز با پرگار روی برف به‌جای ترمز گرفتن و پاشیدن برف به کنار.",
      en: "Like carving railroad tracks into snow—holding speed instead of scraping it away.",
    },
    inConversation: {
      fa: "«در اسلالوم بزرگ، کاروینگ تمیز روی یخِ پیست تفاوت بین مدال طلا و بیرون افتادن است.»",
      en: "“On icy Giant Slalom pitches, clean edge-to-edge carving separates medalists from DNFs.”",
    },
    related: ["Slalom", "Super-G", "Telemark Landing"],
    spotlight: "olympic-winter",
  },
  {
    term: "Slalom",
    fa: "اسلالوم (مارپیچ کوچک)",
    category: "winter-ice",
    definition: {
      fa: "تکنیکی‌ترین مادهٔ اسکی آلپاین با کوتاه‌ترین و نزدیک‌ترین فاصله بین دروازه‌ها که اسکی‌بازان با ضربهٔ ساق‌بند به میله‌های لولایی و چرخش‌های برق‌آسا از میانشان عبور می‌کنند.",
      en: "Alpine skiing's most technical event featuring tightly spaced hinged gates demanding lightning-fast edge changes and rapid turns.",
    },
    analogy: {
      fa: "مثل دویدن زیگزاگی با سرعت ۶۰ کیلومتر بین درخت‌های نزدیک هم بدون یک اشتباه.",
      en: "Like weaving at 60 km/h through dense poles where one missed gate means instant disqualification.",
    },
    inConversation: {
      fa: "«در اسلالوم، مجموع زمان دو ران (Run) تعیین‌کنندهٔ قهرمان است.»",
      en: "“Slalom medals are decided by combining times across two completely different gate courses.”",
    },
    related: ["Carving", "Super-G", "Skeleton"],
    spotlight: "olympic-winter",
  },
  {
    term: "Super-G",
    fa: "سوپر جی (مارپیچ فوق‌سریع)",
    category: "winter-ice",
    definition: {
      fa: "مادهٔ سرعتی اسکی آلپاین بین دانهیل و اسلالوم بزرگ که تنها در یک نوبت برگزار می‌شود و اسکی‌بازان بدون تمرین روی پیست، فقط یک‌بار مسیر را با چشم بازبینی می‌کنند و با سرعت بالای ۱۰۰ کیلومتر فرود می‌آیند.",
      en: "Super Giant Slalom—a single-run high-speed alpine race combining downhill velocity (100+ km/h) with tighter turns and zero training runs, only visual inspection.",
    },
    analogy: {
      fa: "مثل راندن خودروی مسابقه در جادهٔ کوهستانی فقط با یک‌بار پیاده‌روی و حفظ کردن پیچ‌ها.",
      en: "Memorizing 40 high-speed blind corners on foot, then attacking them once at highway speed.",
    },
    inConversation: {
      fa: "«در سوپر جی فرصت اشتباه نیست چون فقط یک ران داری و خطا مساوی حذف است.»",
      en: "“Super-G rewards fearless inspection—you get one shot down the mountain.”",
    },
    related: ["Slalom", "Carving", "Skeleton"],
    spotlight: "olympic-winter",
  },
  {
    term: "Telemark Landing",
    fa: "فرود تله‌مارک (پرش با اسکی)",
    category: "winter-ice",
    definition: {
      fa: "فرود کلاسیک و پرارزش در پرش با اسکی که ورزشکار هنگام تماس با شیب برفی، یک اسکی را جلوتر و زانوی عقب را خمیده نگه می‌دارد تا حداکثر امتیاز سبک داوران را بگیرد.",
      en: "The classic ski jumping landing posture—one ski stepped forward, rear knee bent in a lunge—which earns far higher style points than a two-footed landing.",
    },
    analogy: {
      fa: "مثل زانو زدن نمایشی و متعادل پس از پرواز ۱۰۰ متری در هوا با سرعت ۹۰ کیلومتر!",
      en: "Sticking a graceful lunging bow while touching down at 90 km/h after flying the length of a football pitch.",
    },
    inConversation: {
      fa: "«پرشش دو متر کوتاه‌تر بود اما با فرود تله‌مارک بی‌نقص ۱۹.۵ گرفت و اول شد.»",
      en: "“His jump was two meters shorter, yet a textbook Telemark landing won the style judges.”",
    },
    related: ["Carving", "Quadruple Jump", "Slalom"],
    spotlight: "olympic-winter",
  },
  {
    term: "Quadruple Jump",
    fa: "پرش چهارگانه (اسکیت نمایشی)",
    category: "winter-ice",
    definition: {
      fa: "پرش فوق‌دشوار در اسکیت نمایشی که ورزشکار در کمتر از ۰.۷ ثانیه در هوا چهار دور کامل ۳۶۰ درجه (۱۴۴۰ درجه) می‌چرخد و روی یک تیغهٔ ۴ میلی‌متری فرود می‌آید.",
      en: "An elite figure skating jump completing four full 360-degree revolutions in under 0.7 seconds before landing backward on a single 4-millimeter steel blade.",
    },
    analogy: {
      fa: "مثل چرخیدن چهار بار کامل در هوا ظرف یک چشم بر هم زدن و فرود روی لبهٔ یک خط‌کش روی یخ.",
      en: "Spinning 1,440 degrees in the blink of an eye and sticking the landing on a razor-thin edge.",
    },
    inConversation: {
      fa: "«او با اجرای چهار پرش چهارگانه در برنامهٔ آزاد رکورد امتیاز تکنیکی را شکست.»",
      en: "“Landing four clean quadruple jumps in the free skate shattered the technical score record.”",
    },
    related: ["Triple Axel", "Telemark Landing", "Short Track Passing"],
    spotlight: "olympic-winter",
  },
  {
    term: "Triple Axel",
    fa: "اکسل سه‌گانه (اسکیت نمایشی)",
    category: "winter-ice",
    definition: {
      fa: "سخت‌ترین پرش سه‌گانه در اسکیت نمایشی که تنها پرشی است که ورزشکار رو به جلو می‌پرد؛ بنابراین برای فرود رو به عقب باید ۳.۵ دور کامل (۱۲۶۰ درجه) در هوا بچرخد.",
      en: "Figure skating's only forward-takeoff jump—because skaters land backward, a Triple Axel actually requires 3.5 full rotations in mid-air.",
    },
    analogy: {
      fa: "نصف چرخشِ اضافه باعث می‌شود از همهٔ پرش‌های سه‌گانهٔ دیگر یک کلاس بالاتر و ریسکی‌تر باشد.",
      en: "That extra half-turn from a forward takeoff makes it vastly harder than any other triple jump.",
    },
    inConversation: {
      fa: "«اکسل سه‌گانهٔ تمیز در ابتدای برنامهٔ کوتاه اعتمادبه‌نفس کل اجرا را تضمین کرد.»",
      en: "“Nailing a crisp Triple Axel to open the short program set the tone for gold.”",
    },
    related: ["Quadruple Jump", "Short Track Passing", "Telemark Landing"],
    spotlight: "olympic-winter",
  },
  {
    term: "Skeleton",
    fa: "اسکلتون (سورتمه‌سواری با سر به جلو)",
    category: "winter-ice",
    definition: {
      fa: "رشتهٔ نفس‌گیر المپیک زمستانی که ورزشکار به‌صورت دمر (سر به جلو) روی یک سورتمهٔ تخت بدون ترمز در کانال یخی با سرعت تا ۱۳۵ کیلومتر در ساعت و فشار ۵G فرود می‌آید.",
      en: "A Winter Olympic sliding sport where athletes race head-first, face-down on a flat brakeless sled down a frozen track at up to 135 km/h pulling 5Gs.",
    },
    analogy: {
      fa: "برعکس لژ (Luge) که پا به جلو و به پشت می‌خوابی، در اسکلتون چانه‌ات چند سانتی‌متر بالای یخ با سرعت بزرگراه پرواز می‌کند!",
      en: "Unlike feet-first luge, skeleton puts your chin centimeters off the ice at highway speed—steered purely by subtle shoulder and knee pressure.",
    },
    inConversation: {
      fa: "«در اسکلتون هیچ فرمان مکانیکی وجود ندارد؛ فقط فشار ظریف شانه و زانو مسیر را عوض می‌کند.»",
      en: "“A skeleton sled has no steering wheel or brakes—just micro-shifts of shoulders and toes.”",
    },
    related: ["Luge", "Super-G", "G-Force"],
    spotlight: "olympic-winter",
  },
  {
    term: "Luge",
    fa: "لژسواری (پا به جلو)",
    category: "winter-ice",
    definition: {
      fa: "سریع‌ترین ورزش سورتمه‌ای المپیک زمستانی (تا ۱۴۰+ کیلومتر در ساعت) که ورزشکار به پشت و پا به جلو می‌خوابد و با فشار ساق پا روی تیغه‌ها و حرکت شانه مسیر را هدایت می‌کند؛ زمان‌ها با دقت یک‌هزارم ثانیه ثبت می‌شوند.",
      en: "The fastest sliding sport on ice (140+ km/h), ridden feet-first on one's back and steered with calf and shoulder pressure—timed to the thousandth of a second.",
    },
    analogy: {
      fa: "مثل راندن موشک روی یخ به پشت، طوری که فقط سر انگشت پاهایت جلوی مسیر را می‌بیند.",
      en: "Feet-first supersonic sledding timed to 0.001 seconds where relaxing your neck saves aerodynamics.",
    },
    inConversation: {
      fa: "«اختلاف طلا و نقره در لژ المپیک فقط شش هزارم ثانیه در مجموع چهار ران بود.»",
      en: "“Gold and silver in Olympic luge were separated by just six thousandths of a second across four runs.”",
    },
    related: ["Skeleton", "G-Force", "Short Track Passing"],
    spotlight: "olympic-winter",
  },
  {
    term: "Short Track Passing",
    fa: "سبقت‌گیری اسکیت سرعت مسیر کوتاه",
    category: "winter-ice",
    definition: {
      fa: "رقابت گروهی پرتنش در پیست بیضی ۱۱۱ متری (اندازهٔ زمین هاکی) که ۴ تا ۶ اسکیت‌باز هم‌زمان با دست روی یخ در پیچ‌های تند برای یافتن شکاف داخلی یا بیرونی سبقت می‌گیرند.",
      en: "Pack-style speed skating on a tight 111.12m hockey-sized oval where skaters lean almost horizontal—hand on the ice—hunting inside or outside passing gaps.",
    },
    analogy: {
      fa: "مثل ترکیب دوچرخه‌سواری پیست، شطرنج سرعتی و رالی روی تیغه‌های برنده.",
      en: "Roller-derby chaos meets surgical chess on razor blades—one slip can turn last place into Olympic gold.",
    },
    inConversation: {
      fa: "«در دور آخر با سبقت از لاین داخلی بدون تماس بدنی از سوم به اول جهید.»",
      en: "“On the bell lap she threaded a clean inside pass to jump from third to first.”",
    },
    related: ["Power Play", "Icing (Ice Hockey)", "Drafting"],
    spotlight: "olympic-winter",
  },
  {
    term: "Icing (Ice Hockey)",
    fa: "آیسینگ (هاکی روی یخ)",
    category: "winter-ice",
    definition: {
      fa: "قانونی در هاکی روی یخ که اگر بازیکنی پاک (Puck) را از پشت خط میانی به انتهای زمین حریف شوت کند بدون اینکه کسی لمسش کند و مدافع حریف زودتر برسد، بازی متوقف و فیس‌آف در زمین خودی می‌شود.",
      en: "An ice hockey infraction called when a player shoots the puck across the center red line and opponent's goal line untouched—returning the faceoff to the offending team's zone.",
    },
    analogy: {
      fa: "قانونی برای جلوگیری از «زیر توپ زدن» کورکورانه برای وقت‌کشی، مگر وقتی تیم یک نفر کمتر دارد (Penalty Kill).",
      en: "An anti-stalling rule stopping tired defenders from endlessly dumping the puck down the ice—they aren't even allowed to change lines afterward.",
    },
    inConversation: {
      fa: "«بعد از آیسینگ حق تعویض خط نداشتند و با پاهای خسته گل خوردند.»",
      en: "“Trapped on the ice with no line change after an icing call, they conceded off the faceoff.”",
    },
    related: ["Power Play", "Hat-Trick", "Exclusion Foul"],
    spotlight: "olympic-winter",
  },
  {
    term: "Power Play",
    fa: "پاور پلی (برتری عددی در هاکی و واترپلو)",
    category: "winter-ice",
    definition: {
      fa: "دورهٔ ۲ یا ۵ دقیقه‌ای در هاکی روی یخ (یا ۲۰ ثانیه در واترپلو) که یک بازیکن حریف به دلیل خطا در محوطهٔ جریمه نشسته و تیم مهاجم با برتری عددی ۵ در برابر ۴ حمله می‌کند.",
      en: "A numerical advantage (5-on-4 in ice hockey or 6-on-5 in water polo) while an opponent serves a time penalty in the penalty box.",
    },
    analogy: {
      fa: "مثل فوتبال ۱۱ به ۱۰ به مدت دو دقیقهٔ طوفانی — جایی که تیم مهاجم محاصرهٔ تمام‌عیار می‌چیند.",
      en: "A two-minute tactical siege where the extra skater unlocks crisp cross-ice one-timers.",
    },
    inConversation: {
      fa: "«درصد موفقیت پاور پلی آن‌ها ۳۲ درصد است؛ هیچ تیمی نباید مقابلشان خطای بی‌مورد بدهد.»",
      en: "“With a 32% power-play conversion rate, taking needless penalties against them is fatal.”",
    },
    related: ["Icing (Ice Hockey)", "Exclusion Foul", "Hat-Trick"],
    spotlight: "olympic-winter",
  },
  {
    term: "Hat-Trick",
    fa: "هت‌تریک (سه‌گله)",
    category: "winter-ice",
    definition: {
      fa: "ثبت سه گل توسط یک بازیکن در یک مسابقه فوتبال یا هاکی روی یخ (در هاکی تماشاگران کلاه‌هایشان را به نشانهٔ سنت روی یخ پرتاب می‌کنند)؛ ریشهٔ واژه از کریکت و سه ویکت پیاپی است.",
      en: "Scoring three goals in a single hockey or football match—traditionally celebrated in ice hockey by fans tossing hats onto the rink (originating from three consecutive cricket wickets).",
    },
    analogy: {
      fa: "مثل سه ضربهٔ پیاپی بی‌نقص که نام یک بازیکن را به تیتر اول مسابقه تبدیل می‌کند.",
      en: "A landmark three-goal performance so iconic in hockey that play pauses to sweep hundreds of hats off the ice.",
    },
    inConversation: {
      fa: "«با گل سوم در پاور پلی هت‌تریک کرد و یخ سالن پر از کلاه تماشاگران شد.»",
      en: "“His power-play goal completed the hat-trick, raining caps across the ice.”",
    },
    related: ["Power Play", "Icing (Ice Hockey)", "xG (Expected Goals)"],
  },
];
