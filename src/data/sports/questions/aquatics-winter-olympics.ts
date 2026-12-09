/**
 * Consumed by: src/data/sports/questions/index.ts → /domains/sports/questions/aquatics-winter-olympics
 */
import type { InterviewField } from '../../schema';

export const aquaticsWinterField: InterviewField = {
  slug: 'aquatics-winter-olympics',
  title: {
    fa: 'شنا، ورزش‌های آبی و المپیک زمستانی',
    en: 'Swimming, Aquatics & Winter Olympics',
  },
  description: {
    fa: '۱۵ پرسش جذاب دربارهٔ فیزیک شنا، غواصی آزاد، کرلینگ، بیاتلون، اسکی آلپاین، اسکیت نمایشی و هاکی روی یخ.',
    en: '15 illuminating questions on swimming hydrodynamics, freediving, curling, biathlon, alpine skiing, figure skating, and ice hockey.',
  },
  icon: 'snowflake',
  accent: 'sky',
  questions: [
    {
      id: 'aw-curling-sweeping-why',
      difficulty: 'junior',
      question: {
        fa: 'در کرلینگ چرا دو نفر با تمام قدرت جلوی سنگِ در حال حرکت، یخ را جارو می‌کشند؟ آیا دارند آشغال جمع می‌کنند؟',
        en: 'In Curling, why do two teammates furiously sweep the ice in front of a moving stone—are they brushing away dirt?',
      },
      quickAnswer: {
        fa: 'اصلاً بحث تمیزی نیست! سطح یخ کرلینگ عمداً با قطرات ریز آب یخ‌زده (Pebble) زبر شده است. اصطکاک شدید جارو، نوک این دانه‌های یخ را لحظه‌ای ذوب می‌کند و لایهٔ میکروسکوپی آب می‌سازد که هم سنگ را ۲ تا ۴ متر دورتر می‌برد و هم جلوی پیچیدن (Curl) بیش از حد آن را می‌گیرد.',
        en: 'Not cleaning at all! Curling ice is sprayed with frozen micro-droplets (“pebble”). Vigorous sweeping friction melts a microscopic water film that reduces drag—making the stone glide 2–4 meters farther and stay straighter with less curl.',
      },
      steps: [
        {
          title: { fa: 'چطور کرلینگ را تاکتیکی تماشا کنیم؟', en: 'Reading skip commands live' },
          detail: {
            fa: 'کاپیتان (Skip) در انتهای پیست می‌ایستد و فریاد می‌زند «Hurry Hard!» (تند جارو بکش) یا «Whoa!» (دست نگه دار تا سنگ بپیچد و پشت گارد قایم شود).',
            en: 'The Skip stands in the house yelling “Hurry Hard!” to extend/straighten the rock, or “Whoa!” to let friction curl it behind a guard.',
          },
        },
      ],
      visual: 'curling-house-hammer',
      tags: ['curling', 'winter-olympics', 'physics'],
      vocab: ['Sweeping (Curling)', 'Hammer (Curling)', 'House (Curling)', 'Button (Curling)'],
      sources: ['https://worldcurling.org/rules/'],
    },
    {
      id: 'aw-swim-15m-underwater',
      difficulty: 'junior',
      question: {
        fa: 'چرا شناگران المپیکی بعد از شیرجه و چرخش، زیر آب مثل دلفین پا می‌زنند و چرا فدراسیون آن را به ۱۵ متر محدود کرده است؟',
        en: 'Why do Olympic swimmers dolphin-kick underwater off every wall, and why is it capped at exactly 15 meters?',
      },
      quickAnswer: {
        fa: 'روی سطح آب، موج‌های ساخته‌شده توسط بدن مقاومت موجی (Wave Drag) عظیمی ایجاد می‌کنند. زیر آب هیچ موجی نیست و حالت استریم‌لاین همراه با پای دلفین سریع‌ترین شیوهٔ حرکت انسان در آب است! قانون ۱۵ متر برای این وضع شد که شنا به مسابقهٔ «حبس نفس زیر آب» تبدیل نشود.',
        en: 'At the surface, breaking waves create massive wave drag. Underwater in a tight Streamline, wave drag vanishes—making dolphin kicks faster than surface strokes! World Aquatics capped it at 15 m so races stay swimming events rather than breath-hold contests.',
      },
      steps: [
        {
          title: { fa: 'تشخیص خط قرمز ۱۵ متری در استخر', en: 'Spot the 15-meter red buoy marker' },
          detail: {
            fa: 'در مسابقات رسمی سر شناگر باید پیش از عبور از نشانگر قرمزِ ۱۵ متری (در استخر ۵۰ متری) از آب بیرون بیاید، وگرنه دیسکالیفه می‌شود.',
            en: 'The swimmer’s head must break the surface before the 15 m mark (except Breaststroke, which allows one pullout), or they are disqualified.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['swimming', 'hydrodynamics', 'rules'],
      vocab: ['Streamline', 'Dolphin Kick', 'Flip Turn'],
      sources: ['https://www.worldaquatics.com/rules/competition-regulations'],
    },
    {
      id: 'aw-biathlon-heart-rate',
      difficulty: 'junior',
      question: {
        fa: 'در «بیاتلون» (اسکی صحرانوردی + تیراندازی) ورزشکار چطور با ضربان قلب ۱۷۵ به هدف ۴.۵ سانتی‌متری از فاصلهٔ ۵۰ متری می‌زند؟',
        en: 'In Biathlon, how do athletes ski at 175 bpm and immediately hit 4.5 cm targets from 50 meters away?',
      },
      quickAnswer: {
        fa: 'ورزشکاران بیاتلون ۲۰۰ متر پیش از ورود به میدان تیر سرعت اسکی را کمی کنترل می‌کنند، نفس‌های عمیق دیافراگمی می‌کشند تا ضربان را ظرف ثانیه‌ها به زیر ۱۴۰ بیاورند و در کسری از ثانیهٔ «بین دو تپش قلب» ماشه را می‌چکانند! هر خطا معمولاً یک حلقهٔ جریمهٔ ۱۵۰ متری اسکی اضافه دارد.',
        en: 'Biathletes ease effort slightly in the final 200 m before the range, take deep recovery breaths to drop heart rate fast, and squeeze the trigger in the tiny calm window between heartbeats. Each miss typically costs an extra 150 m Penalty Loop.',
      },
      steps: [
        {
          title: { fa: 'درازکش در برابر ایستاده', en: 'Prone vs Standing target size' },
          detail: {
            fa: 'هدف درازکش ۴۵ میلی‌متر (کوچک‌تر از توپ گلف) و هدف ایستاده ۱۱۵ میلی‌متر است، چون ایستاده کنترل لرزش تفنگ با پاهای خسته بسیار سخت‌تر است.',
            en: 'Prone targets are 45 mm wide; standing targets expand to 115 mm because stabilizing a rifle on exhausted legs is brutally hard.',
          },
        },
      ],
      visual: 'curling-house-hammer',
      tags: ['biathlon', 'winter-olympics'],
      vocab: ['Biathlon', 'Penalty Loop', 'Prone vs Standing Shooting'],
      sources: ['https://www.biathlonworld.com/'],
    },
    {
      id: 'aw-ice-hockey-icing-powerplay',
      difficulty: 'junior',
      question: {
        fa: 'در هاکی روی یخ «Icing» و «Power Play» چیستند و چه نقشی در جریان مسابقه دارند؟',
        en: 'In Ice Hockey, what are Icing and a Power Play, and how do they swing a game?',
      },
      quickAnswer: {
        fa: 'Icing یعنی تیمی از پشت خط قرمزِ وسط زمین پک را بی‌هدف به انتهای زمین حریف شوت کند؛ داور بازی را متوقف می‌کند، فیس‌آف به زمین تیم خطاکار برمی‌گردد و حق تعویض بازیکنان خسته‌اش را ندارد. Power Play زمانی است که بازیکنی به جعبهٔ جریمه (۲ دقیقه) می‌رود و تیم مقابل ۵ به ۴ حمله می‌کند.',
        en: 'Icing occurs when a team shoots the puck past the opponent’s goal line from behind center ice—halting play for a defensive-zone faceoff with no line change allowed. A Power Play is a 5-on-4 (or 5-on-3) man-advantage while a penalized opponent sits in the penalty box.',
      },
      steps: [
        {
          title: { fa: 'استثنای مهم در پاورپلی', en: 'Killing penalties legally allows Icing' },
          detail: {
            fa: 'تیمی که یک بازیکن کمتر دارد (Penalty Kill) به عنوان استثنا اجازه دارد پک را بدون خطای Icing به انتهای زمین حریف دور کند.',
            en: 'The shorthanded team on the Penalty Kill is legally allowed to clear the puck down the ice without an Icing whistle.',
          },
        },
      ],
      visual: 'curling-house-hammer',
      tags: ['ice-hockey', 'rules'],
      vocab: ['Icing (Ice Hockey)', 'Power Play', 'Hat-Trick'],
      sources: ['https://www.iihf.com/'],
    },
    {
      id: 'aw-luge-vs-skeleton',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت «لژسواری» (Luge) و «اسکلتون» (Skeleton) در پیست یخی المپیک زمستانی چیست؟',
        en: 'What is the difference between Luge and Skeleton on the Olympic sliding track?',
      },
      quickAnswer: {
        fa: 'در لژ ورزشکار به پشت می‌خوابد و «پاها رو به جلو» با سرعت تا ۱۴۰ کیلومتر بر ساعت سر می‌خورد و با فشار ساق پا روی تیغه‌ها و شانه‌ها فرمان می‌دهد. در اسکلتون ورزشکار روی شکم دراز می‌کشد و «سر رو به جلو» با چانهٔ چند سانتی‌متری یخ سرازیر می‌شود!',
        en: 'Luge sliders lie on their backs FEET-FIRST at up to 140 km/h, steering with calf pressure and shoulders. Skeleton sliders sprint-push then dive onto their stomachs HEAD-FIRST with their chin inches above the ice.',
      },
      steps: [
        {
          title: { fa: 'تفاوت استارت دو رشته', en: 'Seated pull start vs sprinting dive' },
          detail: {
            fa: 'لژسوار نشسته با کشیدن دستگیره‌ها و زدن ضربهٔ دستکش میخ‌دار روی یخ استارت می‌زند؛ اسکلتون‌سوار حدود ۳۰ متر کنار سورتمه می‌دود و روی آن می‌پرد.',
            en: 'Luge starts seated with spiked-glove paddles; Skeleton begins with a 30-meter sprint push before diving onto the sled.',
          },
        },
      ],
      visual: 'curling-house-hammer',
      tags: ['sliding', 'winter-olympics'],
      vocab: ['Luge', 'Skeleton'],
      sources: ['https://www.ibsf.org/'],
    },
    {
      id: 'aw-curling-hammer-strategy',
      difficulty: 'mid',
      question: {
        fa: 'در کرلینگ چرا تیمی که «همر» (Hammer / آخرین سنگ) را دارد گاهی عمداً راند را ۰-۰ (Blank End) می‌کند؟',
        en: 'In Curling, why does the team holding the Hammer sometimes deliberately play for a 0–0 Blank End?',
      },
      quickAnswer: {
        fa: 'هر تیمی که در یک راند امتیاز بگیرد، در راند بعد همر را به حریف می‌دهد! اگر تیمِ صاحب همر ببیند فقط می‌تواند ۱ امتیاز بگیرد، ترجیح می‌دهد با پاک‌کردن خانه راند را ۰-۰ کند تا همر را برای راند بعدی نگه دارد و به جای ۱ امتیاز، ۲ یا ۳ امتیاز بزرگ بگیرد.',
        en: 'Whichever team scores in an end hands the Hammer to the opponent next end! If the Hammer team can only salvage 1 point, they often clear the house for a 0–0 Blank End to KEEP the Hammer and hunt for a 2+ point end next.',
      },
      steps: [
        {
          title: { fa: 'سرقت امتیاز (Steal)', en: 'What is a “Steal” in curling?' },
          detail: {
            fa: 'وقتی تیمِ بدون همر موفق شود نزدیک‌ترین سنگ به Button را نگه دارد و امتیاز بگیرد، به آن Steal می‌گویند که یکی از ضربات سنگین تاکتیکی است.',
            en: 'When the team WITHOUT the Hammer scores, it is called a “Steal”—a huge momentum swing.',
          },
        },
      ],
      visual: 'curling-house-hammer',
      tags: ['curling', 'strategy'],
      vocab: ['Hammer (Curling)', 'House (Curling)', 'Button (Curling)', 'Hog Line'],
      sources: ['https://worldcurling.org/rules/'],
    },
    {
      id: 'aw-figure-skating-axel',
      difficulty: 'mid',
      question: {
        fa: 'چرا در اسکیت نمایشی «تریپل اکسل» (Triple Axel) به‌اندازهٔ برخی پرش‌های چهارگانه تحسین می‌شود؟',
        en: 'In Figure Skating, why is a Triple Axel often prized almost as highly as some Quadruple Jumps?',
      },
      quickAnswer: {
        fa: 'اکسل تنها پرش اسکیت نمایشی است که ورزشکار «رو به جلو» از روی لبهٔ بیرونی پای جلو به هوا می‌پرد، اما همهٔ پرش‌ها باید «رو به عقب» فرود بیایند! بنابراین تریپل اکسل در واقع ۳.۵ دور چرخش کامل در هواست نه ۳ دور، که تعادل و شتاب فوق‌العاده‌ای می‌خواهد.',
        en: 'The Axel is the ONLY figure skating jump that takes off skating forward while every jump lands skating backward—meaning a Triple Axel actually requires 3.5 full mid-air revolutions rather than 3, demanding immense height and snap.',
      },
      steps: [
        {
          title: { fa: 'تفاوت پرش‌های لبه (Edge) و نوک تیغه (Toe)', en: 'Edge jumps vs Toe-pick jumps' },
          detail: {
            fa: 'در اکسل، سالکو و لوپ ورزشکار فقط از انحنای تیغه می‌پرد؛ در تو-لوپ، فلیپ و لوتز از دندانه‌های جلوی تیغه برای پرتاب کمک می‌گیرد.',
            en: 'Axel, Salchow, and Loop take off purely from the blade edge, while Toe Loop, Flip, and Lutz vault off the toe pick.',
          },
        },
      ],
      visual: 'curling-house-hammer',
      tags: ['figure-skating', 'winter-olympics'],
      vocab: ['Triple Axel', 'Quadruple Jump'],
      sources: ['https://www.isu.org/'],
    },
    {
      id: 'aw-water-polo-eggbeater',
      difficulty: 'mid',
      question: {
        fa: 'بازیکنان واترپلو چطور ۴۰ دقیقه بدون لمس کف استخر روی آب می‌مانند و ناگهان تا کمر از آب بیرون می‌آیند؟',
        en: 'How do Water Polo players stay afloat for an entire match without touching the pool bottom and explode waist-high out of the water?',
      },
      quickAnswer: {
        fa: 'با تکنیک «پای تخم‌مرغی» (Eggbeater Kick)! در این حرکت، دو پا به‌صورت متناوب دایره‌های افقیِ مخالف‌جهت می‌زنند (مثل هم‌زن آشپزخانه) تا نیروی بالابرندهٔ پیوسته و بدون بالا و پایین رفتن سر ایجاد کنند و هنگام شوت با یک ضربهٔ سریع بدن را تا کمر بالا بکشند.',
        en: 'Through the Eggbeater Kick! Each leg churns inward in alternating horizontal circles like a kitchen mixer—creating smooth, continuous upward lift with zero bobbing, plus an explosive burst when blocking or shooting.',
      },
      steps: [
        {
          title: { fa: 'خطای اخراج ۲۰ ثانیه‌ای (Exclusion Foul)', en: 'The 20-second power play in Water Polo' },
          detail: {
            fa: 'اگر مدافع بازیکن بدون توپ را نگه دارد یا زیر آب بکشد، برای ۲۰ ثانیه اخراج می‌شود و تیم مهاجم ۶ در برابر ۵ حمله می‌کند.',
            en: 'Holding or sinking an opponent triggers a 20-second Exclusion Foul, setting up a 6-on-5 man-up attack.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['water-polo', 'aquatics'],
      vocab: ['Eggbeater Kick', 'Exclusion Foul'],
      sources: ['https://www.worldaquatics.com/'],
    },
    {
      id: 'aw-sailing-upwind-tacking',
      difficulty: 'mid',
      question: {
        fa: 'یک قایق بادبانی بدون موتور چطور می‌تواند در «خلاف جهت باد» حرکت کند؟',
        en: 'How can a motorless sailboat actually move UPWIND against the direction the wind is blowing?',
      },
      quickAnswer: {
        fa: 'قایق نمی‌تواند مستقیم در زاویهٔ ۰ درجه رو به باد برود، اما در زاویهٔ حدود ۴۵ درجه نسبت به باد، بادبان مثل «بال هواپیما» عمل می‌کند و نیروی لیفت رو به جلو می‌سازد، در حالی که کیل (تیغهٔ زیر قایق) جلوی سر خوردن به پهلو را می‌گیرد. با زیگزاگ زدن متوالی (Tacking) قایق در خلاف جهت باد پیشروی می‌کند!',
        en: 'A boat cannot point straight into the wind (0°), but at ~45° the curved sail acts like a vertical airplane wing generating forward aerodynamic lift while the underwater keel resists sideways drift. Zigzagging via repeated Tacking marches the boat upwind!',
      },
      steps: [
        {
          title: { fa: 'تفاوت Tacking و Jibing', en: 'Tacking (into wind) vs Jibing (away from wind)' },
          detail: {
            fa: 'در Tacking دماغهٔ قایق از جلوی باد رد می‌شود (امن‌تر و کنترل‌شده)؛ در Jibing عقب قایق از باد رد می‌شود و دکلِ بوم با سرعت زیادی به سمت دیگر می‌چرخد.',
            en: 'Tacking swings the bow through the wind safely; Jibing swings the stern through the wind, whipping the boom across rapidly.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['sailing', 'physics', 'aquatics'],
      vocab: ['Tacking', 'Jibing'],
      sources: ['https://www.sailing.org/'],
    },
    {
      id: 'aw-freediving-dive-reflex',
      difficulty: 'mid',
      question: {
        fa: 'چگونه غواصان آزاد (Freedivers) بدون کپسول اکسیژن بیش از ۶ تا ۹ دقیقه نفس حبس می‌کنند و به عمق ۱۰۰ متر می‌روند؟',
        en: 'How can freedivers hold their breath for 6–9+ minutes and dive past 100 meters with zero scuba tanks?',
      },
      quickAnswer: {
        fa: 'بدن انسان مجهز به «رفلکس غواصی پستانداران» (Mammalian Dive Reflex) است: وقتی صورت در آب سرد قرار می‌گیرد و نفس حبس می‌شود، ضربان قلب خودکار کاهش می‌یابد، رگ‌های دست و پا منقبض می‌شوند تا خون اکسیژن‌دار به مغز و قلب برسد و طحال گلبول‌های قرمزِ ذخیره را آزاد می‌کند.',
        en: 'Humans inherit the Mammalian Dive Reflex: cold water on the face plus breath-holding slows heart rate (bradycardia), constricts limb blood vessels to prioritize brain/heart oxygen, and triggers the spleen to release extra red blood cells.',
      },
      steps: [
        {
          title: { fa: 'نیاز به تحمل CO2 نه کمبود اکسیژن', en: 'Managing the CO2 urge to breathe' },
          detail: {
            fa: 'میل اولیه به نفس‌کشیدن از بالا رفتن دی‌اکسیدکربن می‌آید نه کمبود اکسیژن؛ تمرینات آرام‌سازی و اکوالایز گوش کلید ایمنی هستند (و هرگز نباید تنها تمرین کرد).',
            en: 'Early breathing urges come from rising CO2 rather than empty oxygen—safe training builds calm CO2 tolerance and ALWAYS uses a trained buddy.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['freediving', 'physiology', 'safety'],
      vocab: ['Mammalian Dive Reflex', 'Static Apnea', 'Dynamic Apnea', 'Equalization'],
      sources: ['https://www.aidainternational.org/'],
    },
    {
      id: 'aw-rowing-coxswain-role',
      difficulty: 'senior',
      question: {
        fa: 'در قایقرانی روئینگ هشت‌نفره، آن فرد کوچکی که اصلاً پارو نمی‌زند (Coxswain) دقیقاً چه ارزشی اضافه می‌کند که حمل وزنش می‌ارزد؟',
        en: 'In an Olympic Rowing Eight, what does the non-rowing Coxswain do that justifies carrying their extra weight in the boat?',
      },
      quickAnswer: {
        fa: 'چون پاروزنان پشت به خط پایان می‌نشینند، سکاندار (Coxswain) چشم، مغز و مربی داخل قایق است: کوچک‌ترین خطا در فرمان‌دادن مسیر مستقیم را کج می‌کند و ثانیه‌ها تلف می‌کند؛ او علاوه بر هدایت سکان، نرخ پاروزنی (Stroke Rate)، زمان استارت اسپرینت و تاکتیک حمله به قایق‌های کناری را لحظه‌به‌لحظه مدیریت می‌کند.',
        en: 'Because rowers sit facing backward, the Coxswain is the eyes, steering wheel, and onboard coach. Even tiny rudder errors waste huge drag; the cox steers dead straight, calls Stroke Rate changes, tracks rivals, and triggers race-winning pushes.',
      },
      steps: [
        {
          title: { fa: 'حداقل وزن قانونی سکاندار', en: 'Minimum weight rule for fairness' },
          detail: {
            fa: 'طبق قوانین World Rowing، سکاندار باید حداقل ۵۵ کیلوگرم باشد (اگر سبک‌تر باشد کیسهٔ شن اضافه می‌گذارند) تا فشار کاهش وزن ناسالم ایجاد نشود.',
            en: 'World Rowing enforces a 55 kg minimum cox weight (adding ballast if lighter) to protect athlete health.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['rowing', 'olympics', 'tactics'],
      vocab: ['Coxswain', 'Sculling', 'Stroke Rate'],
      sources: ['https://worldrowing.com/'],
    },
    {
      id: 'aw-alpine-slalom-superg',
      difficulty: 'senior',
      question: {
        fa: 'در اسکی آلپاین، تفاوت فنی «اسلالوم» (Slalom) با «سوپر-جی» (Super-G) در چیست و چرا اسکی‌بازان در سوپر-جی هیچ دور تمرینی ندارند؟',
        en: 'In Alpine Skiing, how do Slalom and Super-G differ technically, and why do Super-G racers get ZERO training runs?',
      },
      quickAnswer: {
        fa: 'اسلالوم فنی‌ترین ماده با دروازه‌های خیلی نزدیک، چرخش‌های تیز و دو ران است. سوپر-جی ترکیبی از سرعت دیوانه‌وار دانهیل (بالای ۱۰۰ کیلومتر بر ساعت) با پیچ‌های فنی است و ورزشکاران فقط یک بار اجازه دارند با پای پیاده/آرام مسیر را بازرسی چشمی کنند (Inspection) و بعد مستقیم مسابقه می‌دهند!',
        en: 'Slalom is a tight, rapid-fire technical dance through closely spaced gates over two runs. Super-G blends 100+ km/h speed with sweeping turns in a single run after only one slow visual course inspection—demanding instant memory and bold line choice.',
      },
      steps: [
        {
          title: { fa: 'کاروینگ (Carving) به جای ترمز با اسکید', en: 'Carving on steel edges preserves speed' },
          detail: {
            fa: 'برش تمیز یخ با لبهٔ فولادی اسکی بدون سُر خوردنِ جانبی (Carving) باعث می‌شود انرژی پیچ به شتاب خروج تبدیل شود.',
            en: 'Clean edge carving avoids sideways skidding, slingshotting momentum out of every gate.',
          },
        },
      ],
      visual: 'curling-house-hammer',
      tags: ['alpine-skiing', 'winter-olympics'],
      vocab: ['Slalom', 'Super-G', 'Carving'],
      sources: ['https://www.fis-ski.com/'],
    },
    {
      id: 'aw-ski-jump-telemark',
      difficulty: 'senior',
      question: {
        fa: 'در پرش با اسکی چرا گاهی کسی که کوتاه‌تر پریده امتیاز بیشتری می‌گیرد و فرود «تله‌مارک» (Telemark) چیست؟',
        en: 'In Ski Jumping, how can a shorter jump beat a longer one, and why does the Telemark landing matter so much?',
      },
      quickAnswer: {
        fa: 'امتیاز نهایی جمع سه بخش است: مسافت پرش، نمرهٔ استایل ۵ داور، و «جبران باد و ارتفاع گیت» (باد موافق از روبه‌رو امتیاز کم می‌کند و باد پشت سر امتیاز اضافه می‌کند). در فرود، اگر ورزشکار فرود کلاسیک تله‌مارک (یک پا جلو، زانوی عقب خم) را نزند و با دو پای موازی فرود بیاید، بلافاصله ۲ تا ۳ امتیازِ گران از دست می‌دهد.',
        en: 'Final scores combine distance, 5 style judges, and wind/gate compensation (headwinds subtract points; tailwinds add them). Failing to land in a poised Telemark stance—one ski forward, rear knee bent—costs 2–3 crucial style points immediately.',
      },
      steps: [
        {
          title: { fa: 'سبک پرواز V-Style', en: 'Why jumpers open their skis into a V' },
          detail: {
            fa: 'گشودن اسکی‌ها به شکل حرف V سطح آیرودینامیکی را افزایش می‌دهد و حدود ۱۰ تا ۱۵ درصد به مسافت پرش اضافه می‌کند.',
            en: 'Spreading the skis into a V creates an airfoil wing surface, adding ~10–15% more lift and distance.',
          },
        },
      ],
      visual: 'curling-house-hammer',
      tags: ['ski-jumping', 'winter-olympics', 'scoring'],
      vocab: ['Telemark Landing'],
      sources: ['https://www.fis-ski.com/'],
    },
    {
      id: 'aw-short-track-chaos',
      difficulty: 'senior',
      question: {
        fa: 'تفاوت اسکیت سرعت مسیر کوتاه (Short Track) با مسیر بلند چیست و چرا در شورت‌ترک گاهی آخرین نفرِ مسابقه طلا می‌گیرد؟',
        en: 'How does Short Track Speed Skating differ from Long Track, and why can the last-place skater suddenly win gold?',
      },
      quickAnswer: {
        fa: 'در مسیر بلند (پیست ۴۰۰ متری) اسکیت‌بازان دو به دو علیه «زمان» رقابت می‌کنند. اما در شورت‌ترک (پیست ۱۱۱ متری هاکی) ۴ تا ۶ نفر هم‌زمان شانه به شانه با زاویهٔ خمیدگیِ حیرت‌انگیز می‌پیچند؛ استراتژی، سبقت داخلی در پیچ آخر، حفظ انرژی پشت سر حریف و پرهیز از برخوردِ زنجیره‌ای تعیین‌کننده است (مثل طلای تاریخی استیون برادبری ۲۰۰۲!).',
        en: 'Long Track (400 m oval) is a time trial in pairs against the clock. Short Track (111 m hockey rink) is pack-racing chaos with 4–6 skaters leaning nearly flat onto the ice—where late inside passes, drafting, and avoiding pileups decide medals.',
      },
      steps: [
        {
          title: { fa: 'قانون خطای تعویض خط (Arm Block / Impeding)', en: 'Clean passing rules in tight corners' },
          detail: {
            fa: 'مسئولیتِ سبقت ایمن بر عهدهٔ اسکیت‌بازِ عقب‌تر است؛ هرگونه هل‌دادن یا بستن ناگهانی مسیر باعث پنالتی و حذف فوری می‌شود.',
            en: 'The overtaking skater bears responsibility for clean passes; impeding or arm-blocking triggers instant disqualification.',
          },
        },
      ],
      visual: 'curling-house-hammer',
      tags: ['short-track', 'winter-olympics', 'tactics'],
      vocab: ['Short Track Passing', 'Drafting'],
      sources: ['https://www.isu.org/'],
    },
    {
      id: 'aw-swim-catch-high-elbow',
      difficulty: 'senior',
      question: {
        fa: 'در کرال سینه چرا مربیان مدام دربارهٔ «فاز گرفتن آب با آرنج بالا» (High-Elbow Catch) صحبت می‌کنند؟',
        en: 'In Freestyle swimming, why do coaches obsess over the High-Elbow Catch (Early Vertical Forearm)?',
      },
      quickAnswer: {
        fa: 'اگر هنگام کشش دست، آرنج شما پایین بیفتد، ساعد فقط آب را به سمت «پایین» فشار می‌دهد (بدن را بی‌دلیل بالا و پایین می‌برد). با نگه‌داشتن آرنج بالا و عمودکردنِ زودهنگام ساعد و کف دست، یک پاروی بزرگ رو به عقب می‌سازید که حداکثر آب را مستقیم به پشت هل می‌دهد.',
        en: 'Dropping your elbow pushes water downward, lifting your chest instead of propelling you forward. Keeping a high elbow to achieve an Early Vertical Forearm turns your entire hand and forearm into a broad paddle pressing straight backward.',
      },
      steps: [
        {
          title: { fa: 'کشش کمتر، مسافت بیشتر در هر استروک (DPS)', en: 'Distance Per Stroke beats frantic splashing' },
          detail: {
            fa: 'شناگران نخبه به جای دست‌زدنِ تند و هرز، با هر کششِ مؤثر فاصلهٔ بیشتری طی می‌کنند و انرژی خود را ذخیره می‌نمایند.',
            en: 'Elite swimmers maximize Distance Per Stroke rather than spinning their arms furiously through slipping water.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['swimming', 'technique', 'hydrodynamics'],
      vocab: ['Catch Phase', 'Streamline', 'Individual Medley'],
      sources: ['https://www.worldaquatics.com/'],
    },
  ],
};
