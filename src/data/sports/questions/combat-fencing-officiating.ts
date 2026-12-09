/**
 * Consumed by: src/data/sports/questions/index.ts → /domains/sports/questions/combat-fencing-officiating
 */
import type { InterviewField } from '../../schema';

export const combatFencingField: InterviewField = {
  slug: 'combat-fencing-officiating',
  title: {
    fa: 'ورزش‌های رزمی، شمشیربازی، دقت و قوانین داوری',
    en: 'Combat Sports, Fencing, Precision & Officiating',
  },
  description: {
    fa: '۱۵ پرسش واقعی دربارهٔ حق تقدم شمشیربازی، ایپون جودو، کشتی، جوجیتسو، بوکس، تیراندازی با کمان و فناوری‌های داوری.',
    en: '15 real questions decoding fencing right-of-way, judo ippon, wrestling, BJJ, boxing, archery, and officiating tech.',
  },
  icon: 'swords',
  accent: 'indigo',
  questions: [
    {
      id: 'cf-fencing-right-of-way',
      difficulty: 'junior',
      question: {
        fa: 'در شمشیربازی (فلوره و سابر) وقتی هر دو چراغ سبز و قرمز هم‌زمان روشن می‌شوند، داور چطور تصمیم می‌گیرد امتیاز مال کیست؟',
        en: 'In Foil and Sabre fencing, when both the green and red lights turn on simultaneously, how does the referee decide who scores?',
      },
      quickAnswer: {
        fa: 'بر اساس قانون «حق تقدم» (Right of Way)! کسی که حملهٔ مستقیمش را زودتر شروع کرده (بازو را دراز کرده و به سمت هدف تهدید ساخته) صاحب حق تقدم است؛ حریف ابتدا باید آن حمله را با شمشیر دفع کند (Parry) و سپس پاسخ بدهد (Riposte)، وگرنه در برخورد هم‌زمان امتیاز به مهاجم می‌رسد.',
        en: 'Through the Right of Way (priority) rule! Whoever initiates a threatening forward attack first holds priority. The defender must first deflect the blade (Parry) before counter-attacking (Riposte)—otherwise, on a double light, the attacker gets the point.',
      },
      steps: [
        {
          title: { fa: 'چرا در اسلحهٔ «اپه» (Épée) این قانون وجود ندارد؟', en: 'Why Épée skips Right of Way completely' },
          detail: {
            fa: 'اپه شبیه‌ساز دوئل واقعی است؛ بنابراین کل بدن هدف مجاز است و اگر هر دو ظرف ۴۰ میلی‌ثانیه به هم بزنند، هر دو هم‌زمان امتیاز می‌گیرند (Double Touch).',
            en: 'Épée models a real duel: the whole body is target, and if both blades hit within 40 milliseconds, both fencers score a Double Touch.',
          },
        },
      ],
      visual: 'fencing-priority',
      tags: ['fencing', 'right-of-way', 'rules'],
      vocab: ['Right of Way', 'Foil (Fencing)', 'Épée (Fencing)', 'Sabre (Fencing)', 'Parry-Riposte'],
      sources: ['https://fie.org/fie/documents/rules'],
    },
    {
      id: 'cf-wrestling-freestyle-greco',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت ساده و اصلی کشتی آزاد (Freestyle) با کشتی فرنگی (Greco-Roman) چیست؟',
        en: 'What is the simplest core difference between Freestyle and Greco-Roman wrestling?',
      },
      quickAnswer: {
        fa: 'در کشتی آزاد ورزشکار می‌تواند به پاهای حریف حمله کند (زیرگیری) و از پاهای خودش هم برای زیرپا زدن استفاده کند. در کشتی فرنگی هرگونه گرفتن یا استفاده فعال از پاها زیر خط کمر کاملاً ممنوع است؛ به همین دلیل پرتاب‌های بالاتنه، بارانداز و سالتوهای تماشایی در فرنگی محور اصلی هستند.',
        en: 'Freestyle allows grabbing legs and tripping with your own legs. Greco-Roman strictly forbids holding below the waist or using legs to trip—producing explosive upper-body clinch battles, gut wrenches, and high-amplitude suplex throws.',
      },
      steps: [
        {
          title: { fa: 'دفاع اسپراول در کشتی آزاد', en: 'Why the Sprawl dominates Freestyle' },
          detail: {
            fa: 'وقتی حریف برای زیرگیری تک‌خم (Single Leg) شیرجه می‌زند، مدافع سریع پاهایش را به عقب پرتاب می‌کند و وزن لگنش را روی شانهٔ مهاجم می‌اندازد.',
            en: 'Against a Single Leg shot, the defender whips their hips back and heavy onto the shooter’s shoulders to shut down the takedown.',
          },
        },
      ],
      visual: 'fencing-priority',
      tags: ['wrestling', 'olympics'],
      vocab: ['Single Leg Takedown', 'Sprawl', 'Suplex', 'Gut Wrench'],
      sources: ['https://uww.org/governance/regulations-wrestling'],
    },
    {
      id: 'cf-judo-ippon-wazaari',
      difficulty: 'junior',
      question: {
        fa: 'در جودو چرا یک فن ناگهان بازی را تمام می‌کند (Ippon) ولی یک پرتاب دیگر فقط نیم‌امتیاز (Waza-ari) می‌گیرد؟',
        en: 'In Judo, why does one throw end the match instantly (Ippon) while another only scores Waza-ari?',
      },
      quickAnswer: {
        fa: 'ایپون معادل ناک‌اوت در بوکس است و نیاز به چهار شرط هم‌زمان دارد: سرعت، قدرت، کنترل تا لحظهٔ فرود و افتادنِ بخش عمدهٔ پشتِ حریف روی تاتامی. اگر یکی از این شروط کمی ناقص باشد (مثلاً حریف به پهلو بیفتد)، وازاری داده می‌شود و دو وازاری معادل یک ایپون است.',
        en: 'Ippon is Judo’s instant knockout requiring four criteria simultaneously: speed, force, control, and landing largely on the back. Miss one element (like landing slightly sideways) and you get a Waza-ari—two Waza-ari combine into an Ippon.',
      },
      steps: [
        {
          title: { fa: 'ایپون روی زمین (Ne-waza)', en: 'Scoring Ippon on the ground' },
          detail: {
            fa: 'نگه‌داشتن پشت حریف روی تشک به مدت ۲۰ ثانیه (پین) یا تسلیم‌کردن با قفل مفصل آرنج یا خفه‌کردن نیز ایپونِ مستقیم می‌آورد.',
            en: 'Holding an opponent pinned on their back for 20 seconds or forcing a tap via arm lock or choke also awards an instant Ippon.',
          },
        },
      ],
      visual: 'fencing-priority',
      tags: ['judo', 'ippon', 'scoring'],
      vocab: ['Ippon', 'Waza-ari', 'Kuzushi'],
      sources: ['https://www.ijf.org/ijf/documents/21'],
    },
    {
      id: 'cf-bjj-guard-advantage',
      difficulty: 'junior',
      question: {
        fa: 'در جوجیتسو (BJJ) و MMA چرا مبارزی که به پشت روی زمین افتاده لزوماً در حال باختن نیست؟',
        en: 'In BJJ and MMA, why is a fighter lying on their back not automatically losing?',
      },
      quickAnswer: {
        fa: 'اگر مبارزِ پایین پاهایش را دور کمر حریف قفل کند یا میان خود و حریف بگذارد، در پوزیشن «گارد» (Guard) است. از داخل گارد می‌تواند با پاها فاصله بسازد، تعادل حریف را برهم بزند (Sweep) یا سابمیشن‌هایی مثل آرم‌بار و مثلث (Triangle) اجرا کند.',
        en: 'By wrapping or framing their legs between themselves and the top opponent, the bottom fighter establishes Guard—a defensive and offensive platform to control posture, execute sweeps, or lock submissions like armbars and triangles.',
      },
      steps: [
        {
          title: { fa: 'عبور از گارد (Passing the Guard)', en: 'Why passing the guard scores points' },
          detail: {
            fa: 'در مسابقات BJJ، کسی که موفق شود از سد پاهای حریف عبور کند و به کنترل پهلو (Side Control) برسد ۳ امتیاز کلیدی می‌گیرد.',
            en: 'Getting past the bottom player’s legs into Side Control earns 3 crucial points because the legs are the primary shield.',
          },
        },
      ],
      visual: 'fencing-priority',
      tags: ['bjj', 'grappling', 'mma'],
      vocab: ['Guard (BJJ)', 'Armbar', 'Rear Naked Choke', 'Ground and Pound'],
      sources: ['https://ibjjf.com/books-videos'],
    },
    {
      id: 'cf-boxing-jab-southpaw',
      difficulty: 'junior',
      question: {
        fa: 'چرا در بوکس به «جب» (Jab) می‌گویند مهم‌ترین مشت رینگ و چرا مبارزه با حریف «چپ‌گارد» (Southpaw) این‌قدر سخت است؟',
        en: 'Why is the Jab called boxing’s most important punch, and why do Southpaws give orthodox fighters nightmares?',
      },
      quickAnswer: {
        fa: 'جب (مشت مستقیمِ دست جلو) سریع‌ترین ضربه با کمترین ریسک است که هم فاصله را اندازه‌گیری می‌کند و هم دید حریف را برای مشت سنگینِ دست عقب می‌بندد. مبارز چپ‌گارد (دست و پای راست جلو) زاویه‌ها را کاملاً برعکس می‌کند و چون ۹۰٪ بوکسورها راست‌گاردند، تجربهٔ تمرینیِ کمی برابر او دارند.',
        en: 'The lead-hand jab is fast, low-risk, measures range, and blinds opponents to set up power shots. A Southpaw (right foot forward) flips every defensive angle—and because ~90% of sparring partners are orthodox, southpaws enjoy a huge familiarity edge.',
      },
      steps: [
        {
          title: { fa: 'نبرد پای بیرونی (Lead Foot Dominance)', en: 'The outside lead-foot battle' },
          detail: {
            fa: 'در دوئل راست‌گارد مقابل چپ‌گارد، هرکس پای جلویش را بیرونِ پای جلوی حریف بگذارد خط مستقیمِ مشت سنگین عقبش باز می‌شود.',
            en: 'In an open-stance matchup, whoever steps their lead foot outside the opponent’s lead foot unlocks a clear runway for their rear power hand.',
          },
        },
      ],
      visual: 'fencing-priority',
      tags: ['boxing', 'striking', 'southpaw'],
      vocab: ['Jab', 'Southpaw', 'Slip and Counter', 'Clinch'],
      sources: ['https://www.worldboxing.org/'],
    },
    {
      id: 'cf-fencing-white-light',
      difficulty: 'mid',
      question: {
        fa: 'در شمشیربازی فلوره چرا گاهی «چراغ سفید» روشن می‌شود و بازی متوقف می‌گردد؟',
        en: 'In Foil fencing, why does a white light flash and halt the bout without awarding a point?',
      },
      quickAnswer: {
        fa: 'در فلوره فقط جلیقهٔ فلزی بالاتنه (تنه بدون دست، سر و پا) هدف مجاز است. اگر نوک شمشیر با فشار کافی (حداقل ۵۰۰ گرم) به دست، کلاه یا پای حریف بخورد، مدار به جلیقهٔ فلزی وصل نمی‌شود و دستگاه چراغ سفید (خارج از هدف / Off-Target) روشن می‌کند؛ بازی متوقف می‌شود اما امتیازی داده نمی‌شود.',
        en: 'In Foil, only the metallic torso vest (lamé) is valid target. If a fencer’s tip depresses on an arm, mask, or leg, the circuit registers a white Off-Target light—halting the action with no point awarded.',
      },
      steps: [
        {
          title: { fa: 'چرا شمشیربازان عمداً هدف خارج از محدوده نمی‌زنند؟', en: 'Stopping momentum with off-target hits' },
          detail: {
            fa: 'اگرچه چراغ سفید امتیاز ندارد، اما می‌تواند حملهٔ حریف را متوقف کند؛ البته پوشاندن عمدی بالاتنه با دستِ آزاد خطاست و کارت دارد.',
            en: 'Covering the torso intentionally with your non-sword arm is a yellow/red card penalty.',
          },
        },
      ],
      visual: 'fencing-priority',
      tags: ['fencing', 'foil', 'equipment'],
      vocab: ['Foil (Fencing)', 'Right of Way', 'Piste'],
      sources: ['https://fie.org/fie/documents/rules'],
    },
    {
      id: 'cf-archery-recurve-compound',
      difficulty: 'mid',
      question: {
        fa: 'تفاوت کمان «ریکرو» (Recurve) و «کامپوند» (Compound) چیست و چرا فقط ریکرو در المپیک سنتی بود؟',
        en: 'What differentiates a Recurve bow from a Compound bow, and why is Recurve the classic Olympic weapon?',
      },
      quickAnswer: {
        fa: 'در کمان ریکرو هیچ قرقره‌ای وجود ندارد و کماندار باید تمام وزن کشش (حدود ۱۸ تا ۲۳ کیلوگرم) را لحظهٔ نشانه‌گیری با انگشتانش نگه دارد. کمان کامپوند با سیستم قرقره‌ها تا ۸۰٪ از فشار را در انتهای کشش کم می‌کند (Let-off) و لنز بزرگ‌نمایی دارد؛ به همین دلیل بسیار دقیق‌تر است.',
        en: 'A Recurve bow has no pulleys, forcing archers to hold ~40–50 lbs of draw weight manually at full draw. A Compound bow uses cam pulleys for up to 80% let-off plus magnified scopes and mechanical releases, producing extreme precision.',
      },
      steps: [
        {
          title: { fa: 'اهمیت نقطهٔ لنگر (Anchor Point)', en: 'Consistency via the Anchor Point' },
          detail: {
            fa: 'در هر دو کمان، اگر دست کشش حتی ۲ میلی‌متر روی چانه جابه‌جا شود، تیر در فاصلهٔ ۷۰ متری چند سانتی‌متر از مرکز (X-Ring) منحرف می‌شود.',
            en: 'Shifting your drawing hand even 2 mm off your chin Anchor Point can push an arrow centimeters off the X-Ring at 70 meters.',
          },
        },
      ],
      visual: 'fencing-priority',
      tags: ['archery', 'precision', 'olympics'],
      vocab: ['Recurve Bow', 'Compound Bow', 'Anchor Point', 'Bullseye (X-Ring)'],
      sources: ['https://www.worldarchery.sport/'],
    },
    {
      id: 'cf-golf-par-handicap',
      difficulty: 'mid',
      question: {
        fa: 'در گلف اصطلاحات Par، Birdie و Eagle چیستند و سیستم «هندیکپ» (Handicap) چطور اجازه می‌دهد یک مبتدی با قهرمان رقابت کند؟',
        en: 'In golf, what do Par, Birdie, and Eagle mean, and how does a Handicap let a beginner compete fairly against a pro?',
      },
      quickAnswer: {
        fa: 'Par تعداد ضربهٔ استاندارد برای انداختن توپ در هر سوراخ است؛ یک ضربه کمتر می‌شود Birdie (-1) و دو ضربه کمتر Eagle (-2). هندیکپ عددی است که میانگینِ اضافه\u200cضربهٔ شما نسبت به Par را نشان می‌دهد و در پایان بازی از امتیاز خام شما کم می‌شود تا مهارتِ خالص مقایسه گردد.',
        en: 'Par is the standard stroke count for a hole; 1 under is a Birdie and 2 under is an Eagle. A Handicap Index subtracts strokes from a higher-handicap player’s gross score so players of vastly different skill levels can play a tight match.',
      },
      steps: [
        {
          title: { fa: 'مثال عملی هندیکپ', en: 'A quick Handicap example' },
          detail: {
            fa: 'اگر شما هندیکپ ۱۸ دارید و زمین را با ۹۰ ضربه تمام کنید، امتیاز خالص (Net) شما ۷۲ است و می‌توانید هم‌تراز با بازیکن حرفه‌ای (هندیکپ ۰ با ۷۳ ضربه) برنده شوید.',
            en: 'An 18-handicap golfer shooting 90 posts a Net 72, edging out a scratch (0-handicap) golfer shooting 73.',
          },
        },
      ],
      visual: 'fencing-priority',
      tags: ['golf', 'scoring', 'handicap'],
      vocab: ['Birdie / Eagle / Par', 'Handicap'],
      sources: ['https://www.randa.org/'],
    },
    {
      id: 'cf-sumo-dohyo-rules',
      difficulty: 'mid',
      question: {
        fa: 'در سوموی ژاپن قوانین دقیق بردن روی تشک خاکی «دویو» (Dohyo) چیست و چرا هیچ کلاس وزنی ندارد؟',
        en: 'In Japanese Sumo, what are the exact win conditions on the clay Dohyo, and why are there no weight classes?',
      },
      quickAnswer: {
        fa: 'قانون سومو بی‌نهایت ساده و بی‌رحم است: اولین کسی که از دایرهٔ ۴.۵۵ متری بیرون بیفتد یا هر عضوی جز کف دو پایش (حتی نوک انگشت یا موی سر!) زمین را لمس کند، بلافاصله می‌بازد. نبود کلاس وزنی سنت باستانی سوموست که باعث می‌شود گاهی ریکیشی‌های سبک‌تر با چابکی و تکنیک، غول‌های ۲۰۰ کیلویی را زمین بزنند.',
        en: 'Sumo’s rules are stark: step outside the 4.55 m straw ring or touch the clay with anything other than the soles of your feet (even a fingertip) and you lose instantly. Having no weight classes honors tradition and rewards nimble technique against massive opponents.',
      },
      steps: [
        {
          title: { fa: 'استارت هم‌زمان (Tachi-ai)', en: 'The explosive Tachi-ai charge' },
          detail: {
            fa: 'مبارزه فقط زمانی شروع می‌شود که هر دو کشتی‌گیر هم‌زمان هر دو مشتشان را روی زمین بگذارند و با تمام نیرو به هم بکوبند.',
            en: 'A bout begins only when both wrestlers touch both fists to the clay simultaneously and explode forward.',
          },
        },
      ],
      visual: 'fencing-priority',
      tags: ['sumo', 'combat', 'rules'],
      vocab: ['Dohyo (Sumo)', 'Kuzushi'],
      sources: ['https://www.sumo.or.jp/En/'],
    },
    {
      id: 'cf-taekwondo-electronic-sensors',
      difficulty: 'mid',
      question: {
        fa: 'در تکواندوی المپیکی چرا ورزشکاران جوراب‌های خاص می‌پوشند و چرا هر ضربه‌ای به سینه امتیاز ثبت نمی‌کند؟',
        en: 'In Olympic Taekwondo, why do athletes wear special sensor socks and why do some landed kicks not score?',
      },
      quickAnswer: {
        fa: 'هوگو (جلیقه) و کلاه مجهز به حسگرهای فشار و جوراب‌ها دارای مگنت هستند تا امتیازدهی کاملاً بی‌طرفانه شود. ضربه فقط زمانی امتیاز ثبت می‌کند که علاوه بر تماس دقیق، از «آستانهٔ قدرت» (Threshold) تعریف‌شده برای آن کلاس وزنی عبور کند؛ ضربهٔ چرخشی به سر بیشترین امتیاز (۵ امتیاز) را دارد.',
        en: 'Electronic chest protectors and headgear pair with magnetic sensor socks for objective scoring. A kick registers only if its impact surpasses a weight-class force threshold—rewarding clean power, with spinning head kicks worth up to 5 points.',
      },
      steps: [
        {
          title: { fa: 'امتیاز مشت و ضربات چرخشی', en: 'Human corner judges still score punches and spin bonuses' },
          detail: {
            fa: 'حسگرها ضربهٔ پا را ثبت می‌کنند ولی مشتِ دقیق به هوگو و امتیازِ فنیِ چرخش (Technical Point) هنوز با تأیید هم‌زمان داوران کنار زمین ثبت می‌شود.',
            en: 'Sensors log kicks automatically while corner judges confirm clean torso punches and turning-kick bonus points.',
          },
        },
      ],
      visual: 'fencing-priority',
      tags: ['taekwondo', 'officiating', 'tech'],
      vocab: ['Roundhouse Kick (Dollyo Chagi)', 'Poomsae'],
      sources: ['https://www.worldtaekwondo.org/rules-wt/rules.html'],
    },
    {
      id: 'cf-modern-pentathlon-evolution',
      difficulty: 'senior',
      question: {
        fa: 'در «پنج‌گانه مدرن» (Modern Pentathlon) چه تغییر تاریخی‌ای پس از المپیک ۲۰۲۴ پاریس رخ داد و «لیزرران» چیست؟',
        en: 'What historic change reshaped Modern Pentathlon after Paris 2024, and how does the Laser-Run finale work?',
      },
      quickAnswer: {
        fa: 'پس از المپیک ۲۰۲۴، رشتهٔ پرش با اسب (که اسب‌ها به قید قرعه به ورزشکاران داده می‌شدند) حذف و با مسیر موانع (Obstacle Course شبیه نینجا واریور) جایگزین شد تا عدالت و ایمنی بیشتر شود. در فینال «لیزرران»، ورزشکاران بر اساس اختلاف امتیاز چهار مادهٔ قبلی با تأخیر زمانی استارت می‌زنند و ترکیبی از دویدن و تیراندازی لیزری اجرا می‌کنند؛ اولین نفری که از خط رد شود طلا می‌گیرد!',
        en: 'After Paris 2024, random-draw show jumping was replaced by a fast Obstacle Course discipline for fairness and welfare. In the concluding Laser-Run, athletes start staggered by their cumulative points—combining running and laser-pistol shooting so the first across the finish line wins gold.',
      },
      steps: [
        {
          title: { fa: 'فشار روانی ۵ تیر موفق در لیزرران', en: 'Hit 5 green targets within 50 seconds' },
          detail: {
            fa: 'در هر ایستگاه تیراندازی، ورزشکار باید ۵ هدف را با تپانچهٔ لیزری سبز کند (یا سقف ۵۰ ثانیه صبر کند) و دوباره با ضربان بالا بدود.',
            en: 'At each shooting visit, athletes must hit 5 targets (or wait out a 50-second cap) before sprinting the next lap.',
          },
        },
      ],
      visual: 'fencing-priority',
      tags: ['pentathlon', 'olympics', 'laser-run'],
      vocab: ['Modern Pentathlon', 'Laser-Run', 'Épée (Fencing)'],
      sources: ['https://www.uipmworld.org/'],
    },
    {
      id: 'cf-fencing-fleche-sabre',
      difficulty: 'senior',
      question: {
        fa: 'حملهٔ «فِلِش» (Fleche) در شمشیربازی چیست و چرا اجرای آن در اسلحهٔ سابر ممنوع است؟',
        en: 'What is a Fleche attack in fencing, and why is it banned in Sabre?',
      },
      quickAnswer: {
        fa: 'فلش یعنی دویدنِ انفجاری با عبور پای عقب از پای جلو (Crossover) برای غافلگیرکردن حریف در فاصلهٔ متوسط. در فلوره و اپه کاملاً مجاز است، اما در سابر به دلیل سرعت بالای ضربات برشی و احتمال برخورد شدیدِ تن‌به‌تن، عبور پای عقب از پای جلو در حرکت رو به جلو خطاست و کارت زرد دارد.',
        en: 'A Fleche is an explosive running attack where the rear foot crosses past the front foot. It is legal in Foil and Épée, but Sabre forbids forward crossover footwork to prevent high-speed collisions—forcing sabreurs to use the Flunge (flying lunge) instead.',
      },
      steps: [
        {
          title: { fa: 'جایگزین قانونی در سابر: Flunge', en: 'Sabre’s legal cousin: the Flunge' },
          detail: {
            fa: 'در سابر ورزشکار می‌تواند پرشی رو به جلو (Flunge) بزند به شرطی که قبل از فرود زمین، ضربه‌اش را بزند و پاهایش روی زمین از هم رد نشوند.',
            en: 'Sabre fencers launch a leaping lunge (“flunge”), striking in mid-air before their trailing foot lands past the front foot.',
          },
        },
      ],
      visual: 'fencing-priority',
      tags: ['fencing', 'sabre', 'technique'],
      vocab: ['Fleche', 'Lunge (Fencing)', 'Sabre (Fencing)', 'Piste'],
      sources: ['https://fie.org/fie/documents/rules'],
    },
    {
      id: 'cf-gymnastics-d-e-score',
      difficulty: 'senior',
      question: {
        fa: 'چرا دیگر در ژیمناستیک المپیک «نمرهٔ ۱۰ کامل» وجود ندارد و D-Score و E-Score چطور جمع می‌شوند؟',
        en: 'Why did Olympic Gymnastics retire the “Perfect 10,” and how do D-Score and E-Score combine today?',
      },
      quickAnswer: {
        fa: 'از سال ۲۰۰۶ سیستم باز جایگزین سقف ۱۰ شد تا ورزشکارانِ با حرکاتِ بسیار دشوارتر عادلانه پاداش بگیرند. نمرهٔ کل برابر است با D-Score (ارزش دشواری حرکات، بدون سقف ثابت، معمولاً ۵ تا ۷) به علاوهٔ E-Score (کیفیت اجرا که از ۱۰ شروع می‌شود و بابت هر لرزش یا گام اضافه در فرود از آن کسر می‌گردد).',
        en: 'In 2006 gymnastics adopted an open-ended code to reward higher difficulty fairly. Total score = D-Score (Difficulty value of skills, open-ended, typically 5–7) + E-Score (Execution starting at 10.0 minus deductions for form breaks or landing hops).',
      },
      steps: [
        {
          title: { fa: 'معاملهٔ ریسک در برابر تمیزی اجرا', en: 'Difficulty vs Execution trade-off' },
          detail: {
            fa: 'یک حرکت با دشواری ۰.۵ بالاتر اگر باعث افتادن از وسیله شود (کسر ۱.۰ کامل از E-Score)، در نهایت به ضرر ورزشکار تمام می‌شود.',
            en: 'Adding +0.5 difficulty backfires if it causes a fall (-1.0 execution deduction).',
          },
        },
      ],
      visual: 'fencing-priority',
      tags: ['gymnastics', 'scoring', 'olympics'],
      vocab: ['D-Score & E-Score'],
      sources: ['https://www.gymnastics.sport/site/'],
    },
    {
      id: 'cf-hawkeye-photofinish',
      difficulty: 'senior',
      question: {
        fa: 'تفاوت فنی فناوری «چشم عقاب» (Hawk-Eye) در تنیس با «فتوفینیش» (Photo Finish) در دوومیدانی چیست؟',
        en: 'How does Hawk-Eye tracking in tennis differ technologically from a track Photo Finish camera?',
      },
      quickAnswer: {
        fa: 'چشم عقاب از ۶ تا ۱۰ دوربین پرسرعت برای مثلث‌بندی سه‌بعدی مسیر توپ و بازسازی دقیق نقطهٔ فرود (با دقت حدود ۲ تا ۳ میلی‌متر) استفاده می‌کند. اما دوربین فتوفینیش اصلاً عکسِ معمولی نمی‌گیرد؛ بلکه از یک شکافِ خطی روی خط پایان تا ۱۰٬۰۰۰ بار در ثانیه اسکن می‌کند و تصویر نهایی در واقع محورِ «زمان» است نه مکان!',
        en: 'Hawk-Eye triangulates 3D ball flight across 6–10 high-speed cameras to reconstruct bounce coordinates (~2–3 mm accuracy). A Photo Finish slit camera scans ONLY the exact finish line up to 10,000 times per second—so the horizontal axis of the photo is actually TIME, not space.',
      },
      steps: [
        {
          title: { fa: 'چرا در فتوفینیش سینه ملاک است نه سر یا پا؟', en: 'Why the torso wins a track Photo Finish' },
          detail: {
            fa: 'در قوانین دوومیدانی عبور لبهٔ جلویی «تنه» (Torso — بدون سر، گردن و دست‌ها) از صفحهٔ عمودی خط پایان برنده را مشخص می‌کند.',
            en: 'Under World Athletics rules, the first torso (excluding head, neck, arms, or legs) to reach the vertical finish plane wins.',
          },
        },
      ],
      visual: 'fencing-priority',
      tags: ['officiating', 'tech', 'hawk-eye'],
      vocab: ['Hawk-Eye', 'Photo Finish', 'VAR (Video Assistant Referee)'],
      sources: ['https://worldathletics.org/'],
    },
    {
      id: 'cf-seeded-bracket-fairness',
      difficulty: 'senior',
      question: {
        fa: 'در تورنمنت‌های حذفی (تنیس، کشتی، جام جهانی) چرا جدول را «سیدبندی» (Seeded Bracket) می‌کنند و منطق ریاضی آن چیست؟',
        en: 'Why do elimination tournaments use a Seeded Bracket, and what is the mathematical logic behind seed placement?',
      },
      quickAnswer: {
        fa: 'اگر قرعه‌کشی کاملاً تصادفی بود، دو قهرمان برتر جهان ممکن بود در دور اول به هم بخورند و فینالِ بی‌کیفیتی رقم بخورد. در سیدبندی، نفر ۱ و ۲ در دو نیمهٔ مخالف جدول قرار می‌گیرند تا تا فینال به هم نرسند، و در هر دور مجموع رتبه‌های دو رقیب ثابت است (مثلاً در جدول ۱۶ نفره: ۱ مقابل ۱۶، ۲ مقابل ۱۵).',
        en: 'Pure random draws could pit the world #1 and #2 against each other in Round 1. Seeding places #1 and #2 on opposite halves so top contenders only meet in the final, pairing seeds that sum to N+1 in each round (e.g., 1 vs 16, 2 vs 15).',
      },
      steps: [
        {
          title: { fa: 'شانس مجدد (Repechage) در کشتی و جودو', en: 'How Repechage repairs bracket luck in wrestling & judo' },
          detail: {
            fa: 'در کشتی و جودو اگر در دور اول به کسی ببازید که به فینال می‌رسد، دوباره در جدول شانس مجدد (Repechage) برای مدال برنز فرصت مبارزه پیدا می‌کنید.',
            en: 'In Olympic wrestling and judo, losing to a finalist grants you entry into the Repechage bracket to battle back for bronze.',
          },
        },
      ],
      visual: 'fencing-priority',
      tags: ['tournaments', 'brackets', 'fairness'],
      vocab: ['Seeded Bracket', 'Fair Play / Sportsmanship', 'Red Card / Yellow Card'],
      sources: ['https://www.itftennis.com/'],
    },
  ],
};
