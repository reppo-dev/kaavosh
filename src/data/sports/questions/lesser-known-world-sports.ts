/**
 * Consumed by: src/data/sports/questions/index.ts → /domains/sports/questions/lesser-known-world-sports
 */
import type { InterviewField } from '../../schema';

export const lesserKnownWorldSportsField: InterviewField = {
  slug: 'lesser-known-world-sports',
  title: {
    fa: 'ورزش‌های کمترشناخته‌شده، المپیکی جدید و ARISF',
    en: 'Lesser-Known, New Olympic & ARISF World Sports',
  },
  description: {
    fa: '۱۵ پرسش شگفت‌انگیز دربارهٔ سنگ‌نوردی، جهت‌یابی، کبدی، سپک‌تاکرا، کرفبال، آلتیمیت فریزبی، های‌آلای، هاکی زیر آب، چوگان و ورزش‌های فکری.',
    en: '15 eye-opening questions on climbing, orienteering, Kabaddi, Sepak Takraw, Korfball, Ultimate, Jai Alai, Underwater Hockey, Polo & mind sports.',
  },
  icon: 'compass',
  accent: 'lime',
  questions: [
    {
      id: 'lk-climbing-bouldering-vs-lead',
      difficulty: 'junior',
      question: {
        fa: 'در سنگ‌نوردی ورزشی المپیک، تفاوت «بولدرینگ» (Bouldering) با «سرطناب» (Lead Climbing) چیست؟',
        en: 'In Olympic Sport Climbing, how does Bouldering differ from Lead Climbing?',
      },
      quickAnswer: {
        fa: 'بولدرینگ روی دیوار کوتاه (~۴.۵ متر) بدون طناب و روی تشک نرم است؛ مثل حل کردن معمای حرکتیِ کوتاه، انفجاری و بسیار دشوار در ۴ تا ۶ حرکت. سرطناب روی دیوار بلند (~۱۵ متر) با طناب است که سنگ‌نورد حین صعود طناب را به کوئیک‌دراها قلاب (Clip) می‌کند و نیازمند استقامت وحشتناکِ ساعد در برابر تجمع لاکتات است.',
        en: 'Bouldering is rope-free over thick crash pads on ~4.5 m walls—intense 4–6 move power puzzles. Lead Climbing scales ~15 m walls while clipping a rope into quickdraws along the way, testing forearm endurance over 40+ moves.',
      },
      steps: [
        {
          title: { fa: 'معنای Flash، Onsight و Crux', en: 'Insider lingo: Onsight, Flash & Crux' },
          detail: {
            fa: 'سخت‌ترین حرکت هر مسیر Crux نام دارد. صعود در تلاش اول بدون دیدن راهنما Onsight و با دیدن راهنما یا صعود دیگران Flash نامیده می‌شود.',
            en: 'The hardest move on a route is the Crux. Sending first try with zero prior info is an Onsight; with beta or watching others is a Flash.',
          },
        },
      ],
      visual: 'climbing-grades-energy',
      tags: ['climbing', 'olympics', 'bouldering'],
      vocab: ['Bouldering (V-Scale)', 'Lead Climbing (Clip)', 'Crux', 'Flash vs Onsight', 'Dyno (Climbing)'],
      sources: ['https://www.ifsc-climbing.org/'],
    },
    {
      id: 'lk-orienteering-how-works',
      difficulty: 'junior',
      question: {
        fa: '«جهت‌یابی ورزشی» (Orienteering) دقیقاً چطور برگزار می‌شود و چرا به آن «دویدنِ اندیشمندانه» می‌گویند؟',
        en: 'How does competitive Orienteering work, and why is it nicknamed “the thought sport”?',
      },
      quickAnswer: {
        fa: 'به ورزشکار دقیقاً لحظهٔ استارت یک نقشهٔ توپوگرافی بسیار دقیق و قطب‌نما می‌دهند (بدون GPS!). او باید در جنگل یا شهر با انتخاب بهترین مسیر، تمام پرچم‌های کنترلی نارنجی‌سفید را به ترتیب با تراشهٔ الکترونیکی لمس کند؛ سریع‌ترین زمان برنده است، اما یک اشتباه کوچک در نقشه‌خوانی دقایق زیادی می‌سوزاند.',
        en: 'Athletes receive a detailed topographic map at the start beep (GPS forbidden!) and race off-trail with a compass to punch orange-and-white control flags in exact order. Fastest time wins—making high-speed route choice as decisive as running speed.',
      },
      steps: [
        {
          title: { fa: 'تکنیک «نقطهٔ حمله» (Attack Point)', en: 'Using an Attack Point in dense forest' },
          detail: {
            fa: 'جهت‌یاب حرفه‌ای مستقیم دنبال پرچم کوچک نمی‌گردد؛ اول سریع تا یک عارضهٔ واضح نزدیک آن (مثلاً تقاطع جاده یا صخره بزرگ = Attack Point) می‌دود و از آنجا با دقت میلی‌متری به پرچم می‌رسد.',
            en: 'Pros sprint to a huge unmistakable landmark near the flag (the Attack Point), then slow down for pinpoint compass navigation over the last 50 meters.',
          },
        },
      ],
      visual: 'climbing-grades-energy',
      tags: ['orienteering', 'arisf', 'navigation'],
      vocab: ['Orienteering (Control Flag)', 'Attack Point'],
      sources: ['https://orienteering.sport/'],
    },
    {
      id: 'lk-kabaddi-cant-rule',
      difficulty: 'junior',
      question: {
        fa: 'در ورزش «کبدی» (Kabaddi) چرا مهاجم هنگام ورود به زمین حریف مدام بدون نفس‌کشیدن زیر لب می‌گوید «کبدی، کبدی، کبدی»؟',
        en: 'In Kabaddi, why must the raider continuously chant “Kabaddi, Kabaddi” without taking a breath?',
      },
      quickAnswer: {
        fa: 'این قانون باستانی «کنت» (Cant) است که نقش کرنومترِ طبیعی و فیزیولوژیک دارد! مهاجم (Raider) باید در یک نفس به زمین حریف برود، تا جای ممکن مدافعان را لمس کند و پیش از تمام‌شدن نفسش یا مهارشدن توسط مدافعان به خط وسط برگردد؛ اگر لحظه‌ای نفس بکشد یا ساکت شود بلافاصله اوت می‌شود.',
        en: 'The “Cant” acts as a built-in physiological shot clock! A raider crosses into enemy territory on a single held breath, tags defenders, and sprints home before being tackled. Inhaling or breaking the chant instantly rules the raider out.',
      },
      steps: [
        {
          title: { fa: 'امتیاز طلایی Super Tackle', en: 'The thrilling Super Tackle' },
          detail: {
            fa: 'وقتی فقط ۳ مدافع یا کمتر در زمین مانده باشند و بتوانند مهاجم را مهار کنند، به جای ۱ امتیاز، ۲ امتیاز جایزه (Super Tackle) می‌گیرند.',
            en: 'When 3 or fewer defenders remain and manage to pin the raider, they earn a 2-point Super Tackle bonus.',
          },
        },
      ],
      visual: 'climbing-grades-energy',
      tags: ['kabaddi', 'asian-games', 'niche'],
      vocab: ['Kabaddi (Cant)'],
      sources: ['https://www.theworldgames.org/sports'],
    },
    {
      id: 'lk-sepak-takraw-basics',
      difficulty: 'junior',
      question: {
        fa: '«سپک‌تاکرا» (Sepak Takraw) که به والیبال با پا معروف است چه قوانینی دارد و چطور با توپ حصیری بازی می‌شود؟',
        en: 'What are the rules of Sepak Takraw (“kick volleyball”), and why are its overhead bicycle spikes so iconic?',
      },
      quickAnswer: {
        fa: 'دو تیم سه‌نفره (Regu) در زمینی به اندازهٔ بدمینتون با تور ۱.۵۲ متری، یک توپ سبک بافته‌شدهٔ حصیری/پلاستیکی را فقط با پا، زانو، سینه و سر (استفاده از دست و بازو مطلقاً ممنوع!) و حداکثر ۳ ضربه به زمین حریف می‌فرستند. مهاجم‌ها با پشتک وارو در هوا (Roll Spike) توپ را مثل شهاب‌سنگ می‌کوبند!',
        en: 'Two 3-player squads (“Regu”) battle on a badminton-sized court over a 1.52 m net using a woven rattan/synthetic ball—feet, knees, chest, and head only (zero hands/arms!) in up to 3 touches, capped by mid-air acrobatic Roll Spikes.',
      },
      steps: [
        {
          title: { fa: 'تفاوت لمس مجدد با والیبال', en: 'One player can touch the ball consecutively!' },
          detail: {
            fa: 'برخلاف والیبال، در سپک‌تاکرا یک بازیکن می‌تواند هر سه ضربه (کنترل، پاس به خودش و اسپک) را پشت سر هم خودش بزند.',
            en: 'Unlike volleyball, a single Sepak Takraw player may take 2 or even all 3 consecutive touches to control and spike.',
          },
        },
      ],
      visual: 'climbing-grades-energy',
      tags: ['sepak-takraw', 'asian-games', 'niche'],
      vocab: ['Sepak Takraw'],
      sources: ['https://www.theworldgames.org/sports'],
    },
    {
      id: 'lk-ultimate-spirit-no-ref',
      difficulty: 'junior',
      question: {
        fa: 'چطور ورزش «آلتیمیت فریزبی» (Ultimate Frisbee) حتی در فینال قهرمانی جهان بدون داور برگزار می‌شود و دعوا نمی‌شود؟',
        en: 'How can Ultimate Frisbee run even World Championship finals without referees and not descend into chaos?',
      },
      quickAnswer: {
        fa: 'آلتیمیت بر پایهٔ قانون رسمی «روح بازی» (Spirit of the Game) اداره می‌شود: خود بازیکنان خطا را اعلام می‌کنند، اگر حریف قبول کرد بازی تنظیم می‌شود و اگر اختلاف نظر بود دیسک به پرتاب قبلی (Contest) برمی‌گردد. علاوه بر قهرمانی مسابقه، جایزهٔ رسمی و بسیار معتبر Spirit Prize هم به منصف‌ترین تیم داده می‌شود.',
        en: 'Ultimate is governed by Spirit of the Game: players call their own fouls honestly. If a call is contested, the disc resets to the previous thrower. After every match, teams even score each other’s sportsmanship for an official Spirit trophy.',
      },
      steps: [
        {
          title: { fa: 'چگونه در آلتیمیت امتیاز می‌گیرند؟', en: 'Scoring in the End Zone without running with the disc' },
          detail: {
            fa: 'وقتی دیسک را گرفتید حق دویدن ندارید (فقط پای محور) و باید ظرف ۱۰ ثانیه آن را به هم‌تیمی در منطقهٔ امتیاز (End Zone) حریف پاس دهید.',
            en: 'Once you catch the disc you must stop and pivot—passing within 10 seconds until a teammate catches it inside the opponent’s End Zone.',
          },
        },
      ],
      visual: 'climbing-grades-energy',
      tags: ['ultimate-frisbee', 'arisf', 'sportsmanship'],
      vocab: ['Ultimate Frisbee (Spirit of the Game)', 'Fair Play / Sportsmanship', 'Disc Golf (Hyzer)'],
      sources: ['https://wfdf.sport/'],
    },
    {
      id: 'lk-korfball-mixed-rules',
      difficulty: 'mid',
      question: {
        fa: '«کرفبال» (Korfball) چگونه طراحی شده که تنها ورزش تیمی کاملاً مختلطِ جهان است بدون اینکه برتری فیزیکی بازی را خراب کند؟',
        en: 'How do Korfball’s rules make it the world’s premier mixed-gender team sport without physical mismatch ruining play?',
      },
      quickAnswer: {
        fa: 'در کرفبال هر تیم ۴ زن و ۴ مرد دارد و زمین به دو نیمهٔ حمله و دفاع تقسیم می‌شود. دو قانون هوشمندانه عدالت را می‌سازد: ۱) فقط بازیکنان هم‌جنس مجاز به دفاع از یکدیگرند؛ ۲) اگر مدافع در فاصلهٔ یک بازو روبه‌روی شما باشد و دستش بالا باشد، اصلاً حق شوت زدن ندارید (Defended Shot)! در نتیجه کل بازی بر حرکت بدون توپ، پاس‌کاری تیمی و کار گروهی می‌چرخد.',
        en: 'Each team fields 4 women and 4 men split into attack and defense zones. Two brilliant rules balance play: (1) defenders may only mark same-gender opponents, and (2) shooting while closely guarded (“Defended”) is illegal—making dribbling pointless and teamwork mandatory!',
      },
      steps: [
        {
          title: { fa: 'سبد بدون تخته در ارتفاع ۳.۵ متری', en: 'A 3.5 m rim with zero backboard' },
          detail: {
            fa: 'سبد کرفبال تخته ندارد و می‌توان از ۳۶۰ درجه (حتی پشت سبد!) به سمتش شوت زد، و بعد از هر ۲ گل کل بازیکنان نقش حمله و دفاعشان را عوض می‌کنند.',
            en: 'With no backboard, players can shoot from 360° around the 3.5 m hoop—and every 2 goals everyone swaps attacking and defending roles.',
          },
        },
      ],
      visual: 'climbing-grades-energy',
      tags: ['korfball', 'arisf', 'world-games'],
      vocab: ['Korfball'],
      sources: ['https://korfball.sport/'],
    },
    {
      id: 'lk-jai-alai-fastest-ball',
      difficulty: 'mid',
      question: {
        fa: 'چرا «پلوتا باسکا / های‌آلای» (Jai Alai) سریع‌ترین ورزش توپی جهان لقب گرفته و آن سبدِ خمیده روی دست بازیکنان چیست؟',
        en: 'Why is Basque Pelota (Jai Alai) known as the fastest ball game on Earth, and how does the curved wrist basket work?',
      },
      quickAnswer: {
        fa: 'بازیکنان سبد حصیریِ بلند و خمیده‌ای به نام Cesta به مچ خود می‌بندند که طول بازو را دو برابر می‌کند و مثل یک منجنیق، توپِ بسیار سخت (Pelota، سخت‌تر از توپ گلف) را با سرعت بالای ۳۰۰ کیلومتر بر ساعت به دیوار گرانیتی (Fronton) شلیک می‌کند!',
        en: 'Players strap a curved wicker basket (Cesta) onto their wrist that doubles arm lever length like a catapult—whipping a rock-hard goatskin ball (Pelota) at over 300 km/h against a granite Fronton wall!',
      },
      steps: [
        {
          title: { fa: 'قانون یک حرکت پیوسته (بدون مکث)', en: 'Catch and sling in one fluid motion' },
          detail: {
            fa: 'بازیکن باید توپ را پس از حداکثر یک برخورد با زمین در سبد بگیرد و بدون نگه‌داشتن یا مکث در یک حرکت روان به دیوار برگرداند.',
            en: 'Players must scoop the ball on the fly or first bounce and sling it back in one unbroken fluid motion.',
          },
        },
      ],
      visual: 'climbing-grades-energy',
      tags: ['jai-alai', 'arisf', 'pelota'],
      vocab: ['Pelota Vasca (Jai Alai)'],
      sources: ['https://www.theworldgames.org/sports'],
    },
    {
      id: 'lk-underwater-hockey-octopush',
      difficulty: 'mid',
      question: {
        fa: 'در «هاکی زیر آب» (Underwater Hockey / Octopush) بازیکنان چطور نفس می‌کشند و تماشاگران اصلاً بازی را چطور می‌بینند؟',
        en: 'In Underwater Hockey (Octopush), how do players breathe during play and how do spectators watch a match?',
      },
      quickAnswer: {
        fa: 'شش بازیکن هر تیم با ماسک، اسنورکل، فین و چوبک کوتاه (بدون کپسول اکسیژن!) به عمق ۲ تا ۳ متری کف استخر شیرجه می‌زنند تا یک پکِ سربیِ ۱.۳ کیلویی را روی کاشی کف به دروازهٔ حریف برسانند. هر بازیکن ۱۰ تا ۲۰ ثانیه زیر آب بازی می‌کند و برای نفس‌گرفتن به سطح می‌آید در حالی که هم‌تیمی‌اش جای او شیرجه می‌زند—و دوربین‌های زیرآبی مسابقه را زنده روی نمایشگر سالن پخش می‌کنند!',
        en: 'Six players per side wear fins, masks, snorkels, and short sticks (no scuba!) to push a 1.3 kg lead-core puck across a 2–3 m pool floor. Players cycle down in 10–20 second breath-hold shifts like relay swimmers, while underwater cameras stream the action live to big screens.',
      },
      steps: [
        {
          title: { fa: 'حملهٔ سه‌بعدی در استخر', en: 'True 3D positioning' },
          detail: {
            fa: 'هم‌تیمی‌هایی که روی سطح در حال نفس‌کشیدن هستند تمام زمین زیر آب را مثل دید پرنده می‌بینند و لحظهٔ طلایی روی فضای خالی شیرجه می‌زنند.',
            en: 'Teammates breathing at the surface have a bird’s-eye view of the entire floor and dive straight into open passing lanes.',
          },
        },
      ],
      visual: 'climbing-grades-energy',
      tags: ['underwater-hockey', 'arisf', 'niche'],
      vocab: ['Underwater Hockey (Octopush)', 'Dynamic Apnea'],
      sources: ['https://www.cmas.org/'],
    },
    {
      id: 'lk-lacrosse-cradling-olympics',
      difficulty: 'mid',
      question: {
        fa: 'در «لاکراس» (Lacrosse — که به المپیک ۲۰۲۸ لس‌آنجلس برمی‌گردد) چرا بازیکنان حین دویدن مدام چوب خود را تکان می‌دهند (Cradling)؟',
        en: 'In Lacrosse (returning at LA 2028), why do running players constantly rock their sticks side to side (Cradling)?',
      },
      quickAnswer: {
        fa: 'توپ لاکراس داخل کیسهٔ توری سرِ چوب قرار دارد؛ حرکت موزون مچ (Cradling) نیروی گریز از مرکز ایجاد می‌کند تا توپ به ته توری بچسبد و هنگام دویدن، چرخش یا برخورد با چوب مدافعان بیرون نیفتد!',
        en: 'Rhythmic wrist rocking (Cradling) generates centrifugal force that pins the rubber ball snug inside the stick’s mesh pocket—keeping possession secure while sprinting, dodging, and absorbing stick checks.',
      },
      steps: [
        {
          title: { fa: 'فرمت پرسرعت المپیکی Sixes', en: 'Olympic Lacrosse Sixes format' },
          detail: {
            fa: 'در المپیک ۲۰۲۸ نسخهٔ ۶ در برابر ۶ (Sixes) با زمین کوچک‌تر و شات‌کلاک ۳۰ ثانیه‌ای برگزار می‌شود که سرعت و گل‌زنی آن فوق‌العاده است.',
            en: 'LA 2028 features Lacrosse Sixes (6v6) on a compact field with a 30-second shot clock for nonstop scoring.',
          },
        },
      ],
      visual: 'climbing-grades-energy',
      tags: ['lacrosse', 'olympics-2028', 'niche'],
      vocab: ['Lacrosse (Cradling)', 'Shot Clock'],
      sources: ['https://worldlacrosse.sport/'],
    },
    {
      id: 'lk-polo-chukka-righthand',
      difficulty: 'mid',
      question: {
        fa: 'در ورزش اصیل «چوگان» (Polo)، اصطلاح «چوکا» (Chukka) چیست و چرا بازی با دست چپ برای همه ممنوع است؟',
        en: 'In ancient-rooted Polo, what is a Chukka, and why is holding the mallet in your left hand banned even for lefties?',
      },
      quickAnswer: {
        fa: 'هر مسابقه چوگان به ۴ تا ۸ زمان ۷ دقیقه‌ای به نام چوکا (Chukka) تقسیم می‌شود و سوارکار تقریباً بعد از هر چوکا اسب خود را عوض می‌کند تا اسب خسته نشود. گرفتن چوب در دست راست برای همهٔ بازیکنان (حتی چپ‌دست‌ها) الزامی است تا دو اسبِ در حال تاخت هرگز شاخ‌به‌شاخ در جهت مخالف به هم نخورند!',
        en: 'A polo match consists of 4–8 seven-minute periods called Chukkas, with players switching to fresh polo ponies between chukkas for horse welfare. Everyone—even natural lefties—must play right-handed so galloping horses pass shoulder-to-shoulder safely rather than colliding head-on.',
      },
      steps: [
        {
          title: { fa: 'قانون «خط توپ» (Line of the Ball)', en: 'The Line of the Ball right-of-way' },
          detail: {
            fa: 'مسیر حرکت توپ یک بزرگراه نامرئی می‌سازد؛ هیچ سواری حق ندارد بدون فاصلهٔ ایمن جلوی مسیر سواری که روی خط توپ می‌تازد بپیچد.',
            en: 'The ball’s travel path creates an imaginary highway; cutting across a rider holding the Line of the Ball is a serious safety foul.',
          },
        },
      ],
      visual: 'climbing-grades-energy',
      tags: ['polo', 'equestrian', 'heritage'],
      vocab: ['Polo (Chukka)', 'Dressage', 'Eventing'],
      sources: ['https://fippolo.com/'],
    },
    {
      id: 'lk-duplicate-bridge-no-luck',
      difficulty: 'senior',
      question: {
        fa: 'چطور «بریج تکراری» (Duplicate Bridge — به رسمیت شناخته‌شده توسط IOC) عنصر شانسِ کارت‌های بد را از یک بازی ورقی حذف می‌کند؟',
        en: 'How does IOC-recognized Duplicate Bridge completely eliminate the luck of getting bad cards?',
      },
      quickAnswer: {
        fa: 'در بریج تکراری، کارت‌ها پس از بازی بُر نمی‌خورند بلکه دقیقاً همان دستِ توزیع‌شده در یک محفظه (Board) به میزهای بعدی فرستاده می‌شود! بنابراین امتیاز شما نه با حریفِ روبه‌رو، بلکه با تمام زوج‌های دیگر در سالن که دقیقاً همان کارت‌های «بد» یا «خوب» شما را داشته‌اند مقایسه می‌شود.',
        en: 'In Duplicate Bridge, hands are preserved untouched inside slotted boards and replayed identically at every table. Your score is compared not just against the opponents across from you, but against every other pair holding your EXACT same cards—turning bad hands into pure skill tests.',
      },
      steps: [
        {
          title: { fa: 'دو فاز: مزایده (Bidding) و بازی کارت', en: 'Communication via Bidding + Card Play' },
          detail: {
            fa: 'در مرحلهٔ اول زوج‌ها با زبان رمزگذاری‌شدهٔ رسمی (که باید برای حریف هم آشکار باشد!) دربارهٔ قدرت دستشان صحبت می‌کنند و قرارداد می‌بندند.',
            en: 'Partners first exchange publicly disclosed bids to agree on a contract, then play the 13 tricks to make or defeat it.',
          },
        },
      ],
      visual: 'climbing-grades-energy',
      tags: ['mind-sports', 'bridge', 'arisf'],
      vocab: ['Duplicate Bridge', 'Elo Rating'],
      sources: ['https://www.worldbridge.org/'],
    },
    {
      id: 'lk-elo-rating-math',
      difficulty: 'senior',
      question: {
        fa: 'سیستم رتبه‌بندی «الو» (Elo Rating) در شطرنج (و امروزه در فوتبال و ورزش‌های الکترونیک) چطور کار می‌کند؟',
        en: 'How does the Elo Rating system work in Chess—and why have football analytics and esports adopted it too?',
      },
      quickAnswer: {
        fa: 'Elo یک فرمول احتمالاتی است که پیش از بازی بر اساس اختلاف ریتینگ دو حریف، «شانس برد موردانتظار» را حساب می‌کند. اگر استادی با ریتینگ ۲۶۰۰ یک بازیکن ۲۲۰۰ را ببرد فقط ۱ تا ۲ امتیاز می‌گیرد (چون انتظار می‌رفت ببرد)، اما اگر ببازد امتیاز سنگینی از دست می‌دهد و حریف ضعیف‌تر جهش بزرگی می‌کند!',
        en: 'Elo calculates expected win probability before the match from the rating gap. A 2600 Grandmaster beating a 2200 gains barely 1–2 points (expected outcome), whereas an upset swings big points to the underdog—making ratings self-correcting over time.',
      },
      steps: [
        {
          title: { fa: 'اختلاف ۴۰۰ امتیاز یعنی ~۹۱٪ شانس برد', en: 'A 400-point Elo gap equals ~91% expected score' },
          detail: {
            fa: 'در سیستم استاندارد فیده، هر ۴۰۰ امتیاز اختلاف معادل نسبت ۱۰ به ۱ در احتمال پیروزی است و ضریب K سرعت تغییر ریتینگ را برای جوانان یا استادان تنظیم می‌کند.',
            en: 'A 400-point gap predicts a 10:1 scoring ratio, while the K-factor controls how rapidly newer players’ ratings adjust.',
          },
        },
      ],
      visual: 'climbing-grades-energy',
      tags: ['chess', 'elo', 'analytics'],
      vocab: ['Elo Rating', 'Duplicate Bridge'],
      sources: ['https://www.fide.com/'],
    },
    {
      id: 'lk-equestrian-eventing-triathlon',
      difficulty: 'senior',
      question: {
        fa: 'چرا به مادهٔ «اونتینگ» (Eventing) در سوارکاری لقب «سه‌گانهٔ سوارکاری» می‌دهند و «درساژ» (Dressage) چه نقشی در آن دارد؟',
        en: 'Why is Equestrian Eventing called the “triathlon of horse sports,” and what role does Dressage play?',
      },
      quickAnswer: {
        fa: 'در اونتینگ، همان سوارکار و همان اسب طی ۳ روز باید سه آزمون کاملاً متضاد را پشت سر بگذارند: روز ۱ درساژ (آرامش، اطاعت و رقص هماهنگ میلی‌متری در مانژ)، روز ۲ کراس‌کانتری (تاخت شجاعانه در طبیعت روی موانع ثابتِ چوبی و آبی) و روز ۳ پرش از موانع استادیومی (برای اثبات اینکه اسب هنوز سرحال و چابک است).',
        en: 'In Eventing, the SAME horse-and-rider pair tackles three contrasting tests over 3 days: Day 1 Dressage (calm balletic precision), Day 2 Cross-Country (bold galloping over solid natural obstacles), and Day 3 Show Jumping (proving agility and stamina remain intact).',
      },
      steps: [
        {
          title: { fa: 'برابری کامل جنسیتی در المپیک', en: 'Fully open gender competition at the Olympics' },
          detail: {
            fa: 'سوارکاری تنها رشتهٔ المپیکی است که زنان و مردان از ابتدا تا فینال در یک جدول واحد و کاملاً برابر مقابل هم رقابت می‌کنند.',
            en: 'Equestrian is the only Olympic sport where men and women compete head-to-head on completely equal terms across every event.',
          },
        },
      ],
      visual: 'climbing-grades-energy',
      tags: ['equestrian', 'olympics', 'eventing'],
      vocab: ['Eventing', 'Dressage'],
      sources: ['https://www.fei.org/'],
    },
    {
      id: 'lk-tug-of-war-physics',
      difficulty: 'senior',
      question: {
        fa: 'آیا می‌دانستید «طناب‌کشی» (Tug of War) سال‌ها رشتهٔ رسمی المپیک بوده و امروز مسابقات جهانی بسیار فنی دارد؟ راز فیزیکی برد در آن چیست؟',
        en: 'Did you know Tug of War was an Olympic sport and has a fiercely technical World Championship? What physics actually wins it?',
      },
      quickAnswer: {
        fa: 'برخلاف تصور، صرفِ قدرت بازو برنده نیست؛ بلکه «اصطکاک کفش با زمین» و زاویهٔ بدن (~۴۵ درجه، مرکز ثقل پایین) تعیین‌کننده است! تیم‌های حرفه‌ای در کلاس‌های وزنی دقیق (مثلاً جمع ۸ نفر ۶۴۰ کیلو) رقابت می‌کنند، از «لنگر» (Anchor) در انتهای طناب استفاده می‌کنند و با ریتم هماهنگِ مربی (Driver) حریف را زمانی که پایش می‌لغزد می‌کشند.',
        en: 'Arm strength matters far less than ground friction and body angle! Teams compete in strict total-weight classes (e.g., 8 pullers totaling 640 kg), leaning back at ~45° to convert body weight into horizontal traction while synchronizing pulls to the coach’s rhythmic cues.',
      },
      steps: [
        {
          title: { fa: 'قانون ممنوعیت نشستن و بستن طناب به بدن', en: 'Strict fouling rules: no sitting or locking' },
          detail: {
            fa: 'گره‌زدن طناب دور کمر یا نشستن روی زمین (Sitting) خطاست؛ سه اخطار باعث باخت فوری آن کشش می‌شود و فقط نفر آخر (Anchor) حلقهٔ محافظ استاندارد دارد.',
            en: 'Sitting down or wrapping the rope around limbs triggers cautions—three cautions forfeit the pull immediately.',
          },
        },
      ],
      visual: 'climbing-grades-energy',
      tags: ['tug-of-war', 'arisf', 'physics'],
      vocab: ['Tug of War', 'Floorball'],
      sources: ['https://tugofwar-twif.org/'],
    },
    {
      id: 'lk-disc-golf-hyzer-floorball',
      difficulty: 'senior',
      question: {
        fa: 'در «دیسک‌گلف» (Disc Golf) چطور بازیکنان دیسک را عمداً دور درخت‌ها می‌پیچانند (Hyzer / Anhyzer) و «فلوربال» چیست؟',
        en: 'In Disc Golf, how do players intentionally curve discs around trees using Hyzer angles—and what is Floorball?',
      },
      quickAnswer: {
        fa: 'در دیسک‌گلف با خم‌کردن لبهٔ بیرونی دیسک به سمت پایین هنگام پرتاب (Hyzer)، دیسک قوس مطمئنی به سمت چپ (برای پرتاب بک‌هند راست‌دست) می‌زند، و خم به بالا (Anhyzer) آن را به سمت راست می‌پیچاند—به‌علاوه هر دیسک مثل چوب گلف طراحی متفاوتی (Driver، Midrange، Putter) دارد. فلوربال نیز نسخهٔ سالنی، پرسرعت و بدون تماسِ خشنِ هاکی با توپ سوراخ‌دار بسیار سبک است که در اسکاندیناوی و بازی‌های جهانی فوق‌العاده محبوب است.',
        en: 'Tilting the outer edge of the disc downward at release (Hyzer) forces a reliable curve around obstacles, while tilting upward (Anhyzer) carves the opposite arc—paired with specialized Drivers, Midranges, and Putters. Floorball is a fast indoor hockey cousin played on gym floors with lightweight perforated balls and zero body-checking.',
      },
      steps: [
        {
          title: { fa: 'اصطلاح «چاپ» (Chop) در چوب‌بری ورزشی و ورزش‌های خاص دیگر', en: 'Exploring the World Games ecosystem' },
          detail: {
            fa: 'بخش بزرگی از رشته‌های غیرالمپیکیِ معتبر (از فلوربال و کرفبال تا طناب‌کشی و اسکواش) هر ۴ سال در رویداد معتبر The World Games گرد هم می‌آیند.',
            en: 'Dozens of world-class non-Olympic sports—from Floorball and Korfball to Tug of War and Disc Golf—showcase together every four years at The World Games.',
          },
        },
      ],
      visual: 'climbing-grades-energy',
      tags: ['disc-golf', 'floorball', 'world-games'],
      vocab: ['Disc Golf (Hyzer)', 'Floorball', 'Chop'],
      sources: ['https://www.pdga.com/', 'https://floorball.sport/'],
    },
  ],
};
