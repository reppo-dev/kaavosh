/**
 * Consumed by: src/data/sports/questions/index.ts → /domains/sports/questions/motorsport-f1-cycling
 */
import type { InterviewField } from '../../schema';

export const motorsportF1CyclingField: InterviewField = {
  slug: 'motorsport-f1-cycling',
  title: {
    fa: 'فرمول ۱، موتور اسپرت و دوچرخه‌سواری حرفه‌ای',
    en: 'Formula 1, Motorsport & Pro Cycling',
  },
  description: {
    fa: '۱۵ پرسش واقعی برای رمزگشایی از DRS، آندرکات و اوورکات، داون‌فورس، گرینینگ لاستیک، درفتینگ پلوتون و FTP.',
    en: '15 real questions decoding F1 DRS, undercut vs overcut strategy, downforce, tire graining, peloton drafting, and FTP.',
  },
  icon: 'gauge',
  accent: 'violet',
  questions: [
    {
      id: 'mf-drs-rules',
      difficulty: 'junior',
      question: {
        fa: '«DRS» در فرمول ۱ چیست و چرا رانندگان نمی‌توانند در تمام طول پیست از آن استفاده کنند؟',
        en: 'What is DRS in Formula 1, and why aren’t drivers allowed to open it anywhere on track?',
      },
      quickAnswer: {
        fa: 'DRS (سیستم کاهش پسا) یک بالچهٔ متحرک روی بال عقب است که وقتی باز می‌شود، مقاومت هوا را کم می‌کند و حدود ۱۰ تا ۲۰ کیلومتر بر ساعت به سرعت مسیر مستقیم اضافه می‌کند. فقط در مناطق مشخص‌شده و زمانی مجاز است که راننده در خط تشخیص کمتر از ۱.۰ ثانیه پشت خودروی جلویی باشد (تا جبران هوای کثیف شود).',
        en: 'Drag Reduction System opens a rear-wing flap to slash air resistance and add ~10–20 km/h on designated straights. In races it only activates when trailing another car by under 1.0 second at the detection line, offsetting dirty air.',
      },
      steps: [
        {
          title: { fa: 'بستن خودکار در ترمزگیری', en: 'Automatic snap-shut on braking' },
          detail: {
            fa: 'به‌محض اینکه راننده پایش را روی پدال ترمز می‌گذارد، بالچه فوری بسته می‌شود تا چسبندگی (Downforce) کامل برای پیچ برگردد.',
            en: 'The instant the driver taps the brake pedal, the flap snaps shut to restore full rear downforce for the corner.',
          },
        },
      ],
      visual: 'f1-undercut-drs',
      tags: ['f1', 'drs', 'aerodynamics'],
      vocab: ['DRS (Drag Reduction System)', 'Downforce', 'Dirty Air'],
      sources: ['https://www.fia.com/regulations'],
    },
    {
      id: 'mf-undercut-basics',
      difficulty: 'junior',
      question: {
        fa: 'چطور رانندهٔ نفر دوم در فرمول ۱ بدون اینکه روی آسفالت سبقت بگیرد، با «آندرکات» (Undercut) از نفر اول جلو می‌زند؟',
        en: 'How does an F1 Undercut let the trailing car jump ahead of the leader without making an on-track overtake?',
      },
      quickAnswer: {
        fa: 'نفر دوم یک دور زودتر به پیت می‌رود («Box Box») و لاستیک تازه می‌بندد. چون لاستیک نو در همان دور خروج (Out-Lap) ۲ تا ۳ ثانیه سریع‌تر از لاستیک فرسودهٔ نفر اول است، وقتی نفر اول یک دور بعد به پیت می‌رود، هنگام خروج می‌بیند نفر دوم قبلاً از جلویش رد شده است!',
        en: 'The chasing car pits one lap earlier for fresh tires. Because new rubber runs 2–3 seconds faster on the out-lap than the leader’s worn tires, when the leader pits a lap later they emerge behind the attacker.',
      },
      steps: [
        {
          title: { fa: 'پیت‌استاپ زیر ۲.۵ ثانیه', en: 'Why 0.5 seconds in the pit box matters' },
          detail: {
            fa: 'وقتی اختلاف فقط نیم‌ثانیه است، یک تعویض لاستیک ۲.۱ ثانیه‌ای در برابر ۳.۲ ثانیه‌ای سرنوشت آندرکات را رقم می‌زند.',
            en: 'When gaps sit at tenths of a second, a 2.1s pit stop vs a 3.2s stop decides whether the undercut succeeds.',
          },
        },
      ],
      visual: 'f1-undercut-drs',
      tags: ['f1', 'strategy', 'pit-stop'],
      vocab: ['Undercut (F1)', 'Overcut (F1)', 'Box Box'],
      sources: ['https://www.formula1.com/'],
    },
    {
      id: 'mf-downforce-upside-down',
      difficulty: 'junior',
      question: {
        fa: 'چرا می‌گویند یک خودروی فرمول ۱ با سرعت بالا تئوریکاً می‌تواند روی سقف یک تونل برعکس رانندگی کند؟',
        en: 'Why do engineers say a Formula 1 car could theoretically drive upside down on a tunnel ceiling?',
      },
      quickAnswer: {
        fa: 'بال‌های جلو و عقب و کفِ اثرِ زمین (Ground Effect) خودرو مثل بال وارونهٔ هواپیما طراحی شده‌اند و نیروی رو به پایین (Downforce) تولید می‌کنند. در سرعت‌های بالا این نیروی مکش از کل وزن خودرو (~۸۰۰ کیلوگرم) بیشتر می‌شود و چسبندگی باورنکردنی در پیچ‌ها می‌سازد.',
        en: 'Its front/rear wings and Venturi floor tunnels act like inverted airplane wings generating Downforce. Above ~180 km/h, that aerodynamic downward suction exceeds the ~800 kg weight of the car itself.',
      },
      steps: [
        {
          title: { fa: 'معاملهٔ داون‌فورس و سرعت مستقیم', en: 'Downforce vs straight-line drag' },
          detail: {
            fa: 'در موناکو (پیچ‌های تند و کند) بال‌های بزرگ می‌بندند؛ در مونزا (مستقیم‌های طولانی) بال‌های باریک برای حداقل مقاومت هوا.',
            en: 'Teams bolt on huge high-downforce wings for Monaco’s tight corners and razor-thin wings for Monza’s 350 km/h straights.',
          },
        },
      ],
      visual: 'f1-undercut-drs',
      tags: ['f1', 'physics', 'downforce'],
      vocab: ['Downforce', 'G-Force', 'Apex'],
      sources: ['https://www.fia.com/regulations'],
    },
    {
      id: 'mf-cycling-peloton-drafting',
      difficulty: 'junior',
      question: {
        fa: 'در تور دو فرانس چرا دوچرخه‌سواران ساعت‌ها داخل دستهٔ فشرده (Peloton) می‌مانند و کسی از کیلومتر اول فرار نمی‌کند؟',
        en: 'In the Tour de France, why do riders stay packed inside the Peloton for hours instead of sprinting away early?',
      },
      quickAnswer: {
        fa: 'در سرعت ۴۵ کیلومتر بر ساعت، بیش از ۸۰ درصد انرژی دوچرخه‌سوار صرف شکافتن هوا می‌شود! قرار گرفتن پشت چرخ نفر جلویی (Drafting) مقاومت هوا را حدود ۲۵ تا ۴۰ درصد کاهش می‌دهد؛ بنابراین فرار انفرادی زودهنگام تقریباً همیشه توسط پلوتونِ تازه‌نفس بلعیده می‌شود.',
        en: 'At 45 km/h, over 80% of a cyclist’s wattage fights air resistance. Drafting inside the peloton cuts aerodynamic drag by 25–40%, so solo riders who attack too early burn out and get reeled in effortlessly.',
      },
      steps: [
        {
          title: { fa: 'نقش خادم (Domestique)', en: 'The selfless role of the Domestique' },
          detail: {
            fa: 'هم‌تیمی‌های کمکی در جلو باد را می‌شکنند و قمقمهٔ آب و غذا از ماشین تیم می‌آورند تا رهبر تیم (GC Leader) با پای سرحال به سربالایی آخر برسد.',
            en: 'Domestiques shield the team leader from wind and fetch bottles so the leader hits the final mountain climb fresh.',
          },
        },
      ],
      visual: 'f1-undercut-drs',
      tags: ['cycling', 'drafting', 'peloton'],
      vocab: ['Peloton', 'Drafting', 'Domestique'],
      sources: ['https://www.uci.org/'],
    },
    {
      id: 'mf-f1-safety-car-vsc',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت «خودروی ایمنی» (Safety Car) با «خودروی ایمنی مجازی» (VSC) در فرمول ۱ چیست و چرا تیم‌ها عاشق پیت‌استاپ زیر آن‌ها هستند؟',
        en: 'What is the difference between a real Safety Car and a Virtual Safety Car (VSC), and why do teams love pitting under them?',
      },
      quickAnswer: {
        fa: 'در Safety Car واقعی یک خودروی پیشرو وارد پیست می‌شود و تمام ماشین‌ها پشت هم صف می‌کشند (فاصله‌ها صفر می‌شود). در VSC خودرویی وارد نمی‌شود اما همه باید سرعت را ~۴۰٪ کم کنند و فاصلهٔ بینشان حفظ می‌شود. در هر دو حالت چون رقبا آرام حرکت می‌کنند، پیت‌استاپ به‌جای ۲۲ ثانیه فقط حدود ۱۱ تا ۱۴ ثانیه هزینه دارد («پیت ارزان»)!',
        en: 'A full Safety Car bunches every car into a single queue behind the pace car; a VSC forces all drivers to slow ~40% while freezing existing gaps. Under either, rivals crawl past the pit lane—cutting effective pit-stop time loss from ~22s down to ~12s.',
      },
      steps: [
        {
          title: { fa: 'شانسِ طلایی برای کسانی که دیرتر پیت کرده‌اند', en: 'Rewarding long first stints' },
          detail: {
            fa: 'راننده‌ای که هنوز پیت نرفته با ورود VSC می‌تواند لاستیک نو بگیرد و عملاً یک پیت‌استاپ مجانی جلو بیفتد.',
            en: 'Drivers staying out longer can score a nearly “free” pit stop if a VSC drops while they pass pit entry.',
          },
        },
      ],
      visual: 'f1-undercut-drs',
      tags: ['f1', 'safety-car', 'strategy'],
      vocab: ['Safety Car (VSC)', 'Box Box', 'Undercut (F1)'],
      sources: ['https://www.fia.com/regulations'],
    },
    {
      id: 'mf-dirty-air-vs-slipstream',
      difficulty: 'mid',
      question: {
        fa: 'چطور هوای پشت یک خودروی فرمول ۱ در مسیر مستقیم کمک می‌کند (Slipstream) ولی در پیچ‌ها فاجعه است (Dirty Air)؟',
        en: 'How can the air wake behind an F1 car boost speed on straights (Slipstream) yet destroy pace in corners (Dirty Air)?',
      },
      quickAnswer: {
        fa: 'خودروی جلویی هوا را می‌شکافد و پشت سرش تونلی از هوای کم‌فشار و متلاطم می‌سازد. در خط مستقیم، هوای رقیق‌تر یعنی مقاومت کمتر و سرعت بالاتر (Slipstream). اما در پیچ‌ها، بال‌های خودروی عقبی برای ساختن Downforce به جریان هوای تمیز و متراکم نیاز دارند؛ هوای متلاطم (Dirty Air) چسبندگی را از بین می‌برد و لاستیک‌ها را می‌سوزاند!',
        en: 'The leading car punches a low-pressure, turbulent wake. On a straight, thinner air reduces drag and pulls the chaser faster (Slipstream). In corners, the trailing car’s wings starve in turbulent Dirty Air, losing downforce and sliding across its tires.',
      },
      steps: [
        {
          title: { fa: 'فاصلهٔ امن برای حفظ لاستیک', en: 'Managing the 2-second gap' },
          detail: {
            fa: 'رانندگان اگر نتوانند فوری سبقت بگیرند، عمداً تا ۲ ثانیه عقب می‌کشند تا در هوای تمیز ترمزها و لاستیک را خنک کنند.',
            en: 'If an overtake stalls, drivers deliberately drop ~2 seconds back into cleaner air to cool brakes and rubber.',
          },
        },
      ],
      visual: 'f1-undercut-drs',
      tags: ['f1', 'aerodynamics', 'overtaking'],
      vocab: ['Dirty Air', 'Slipstream', 'Downforce', 'DRS (Drag Reduction System)'],
      sources: ['https://www.formula1.com/'],
    },
    {
      id: 'mf-overcut-when-works',
      difficulty: 'mid',
      question: {
        fa: 'چه زمانی استراتژی «اوورکات» (Overcut — دیرتر رفتن به پیت) بهتر از آندرکات جواب می‌دهد؟',
        en: 'When does an F1 Overcut (staying out longer) actually beat an Undercut?',
      },
      quickAnswer: {
        fa: 'سه حالت کلیدی: ۱) وقتی لاستیک نو دیر گرم می‌شود (مثل آسفالت سرد یا لاستیک سخت) و لاستیکِ گرمِ فعلی هنوز چسبندگی دارد؛ ۲) وقتی رانندهٔ جلویی در «هوای آزاد» است و کسی که زود پیت رفته پشت خودروهای کُند (ترافیک) گیر می‌افتد؛ ۳) پیست‌هایی مثل موناکو که سبقت غیرممکن است.',
        en: 'Three classic scenarios: (1) cold tracks where new hard tires take laps to warm up; (2) the early pitter drops into slow traffic while the staying car pumps fast laps in clean air; or (3) street circuits like Monaco where track position is king.',
      },
      steps: [
        {
          title: { fa: 'دورِ چکش‌زنی (Hammer Time)', en: 'The clean-air Hammer Time laps' },
          detail: {
            fa: 'وقتی رقیب به پیت رفت، رانندهٔ باقی‌مانده باک سبک‌تری دارد و می‌تواند ۲ تا ۳ دورِ سریعِ پشت سر هم در هوای تمیز ثبت کند.',
            en: 'Once the rival pits, the driver staying out unleashes maximum pace in clean air on lighter fuel to build an overcut buffer.',
          },
        },
      ],
      visual: 'f1-undercut-drs',
      tags: ['f1', 'overcut', 'strategy'],
      vocab: ['Overcut (F1)', 'Undercut (F1)', 'Graining'],
      sources: ['https://www.formula1.com/'],
    },
    {
      id: 'mf-tire-graining-vs-blistering',
      difficulty: 'mid',
      question: {
        fa: 'وقتی راننده در رادیو شکایت می‌کند «لاستیکم Graining گرفته»، دقیقاً چه بلایی سر لاستیک آمده است؟',
        en: 'When an F1 driver complains over team radio about “Graining,” what is physically happening to the tire?',
      },
      quickAnswer: {
        fa: 'گرینینگ زمانی رخ می‌دهد که سطح رویی لاستیک داغ است و روی آسفالت سر می‌خورد اما لایهٔ زیرین هنوز سرد است؛ تکه‌های ریز لاستیک کنده می‌شوند و دوباره روی سطح می‌چسبند (شبیه خرده‌های پاک‌کن) و چسبندگی را به‌شدت کم می‌کنند. جالب اینجاست که گاهی با رانندگی آرام‌تر در چند دور، این لایه پاک می‌شود و لاستیک دوباره زنده می‌گردد!',
        en: 'Graining happens when the outer tread slides across cold asphalt while the tire core is still cool—tearing tiny rubber shreds that re-stick onto the surface like eraser shavings, ruining grip. Managed patiently, drivers can sometimes “clean through” the graining phase.',
      },
      steps: [
        {
          title: { fa: 'تفاوت با Blistering (تاول‌زدن)', en: 'Graining (cold core) vs Blistering (overheated core)' },
          detail: {
            fa: 'در تاول‌زدن (Blistering)، هستهٔ داخلی لاستیک بیش از حد داغ می‌شود و حباب‌های گاز تکه‌های لاستیک را از داخل می‌ترکانند که غیرقابل‌برگشت است.',
            en: 'Blistering is the opposite: internal overheating creates gas pockets that blow chunks out of the tread permanently.',
          },
        },
      ],
      visual: 'f1-undercut-drs',
      tags: ['f1', 'tires', 'engineering'],
      vocab: ['Graining', 'Undercut (F1)'],
      sources: ['https://www.formula1.com/'],
    },
    {
      id: 'mf-cycling-echelons',
      difficulty: 'mid',
      question: {
        fa: 'در دوچرخه‌سواری جاده وقتی بادِ جانبی شدید می‌وزد، چرا پلوتون ناگهان به صف‌های کج و پله‌ای (Echelon) می‌شکند؟',
        en: 'In road cycling, why do strong crosswinds shatter the peloton into diagonal stair-step lines called Echelons?',
      },
      quickAnswer: {
        fa: 'وقتی باد از پهلو می‌وزد، پناه‌گرفتن دقیقاً پشت نفر جلویی دیگر جواب نمی‌دهد؛ هر دوچرخه‌سوار باید کمی به سمتِ پناهِ باد (مورب) کنار چرخِ عقبِ نفر جلویی قرار بگیرد. چون عرض جاده محدود است، فقط ۱۰ تا ۱۵ نفر اول در صف مورب جا می‌شوند و نفر شانزدهم «در گاتر» زیر باد مستقیم می‌ماند و گروه دو تکه می‌شود!',
        en: 'In a crosswind, shelter sits diagonally downwind of the wheel ahead rather than straight behind. Road width only fits ~10–15 staggered riders—everyone past the edge is pinned “in the gutter” eating full wind until the peloton splits apart.',
      },
      steps: [
        {
          title: { fa: 'چرخش سریع در اشلون', en: 'Rotating smoothly in the echelon' },
          detail: {
            fa: 'اعضای اشلون جلویی هر ۵ تا ۱۰ ثانیه نوبت بادشکنی را عوض می‌کنند تا با سرعت بالای ۵۰ کیلومتر بر ساعت دقایق حیاتی از رقبای جامانده بگیرند.',
            en: 'Riders in the front echelon take crisp 5–10 second pulls, gaining minutes on rivals caught in the second group.',
          },
        },
      ],
      visual: 'f1-undercut-drs',
      tags: ['cycling', 'echelon', 'tactics'],
      vocab: ['Echelon', 'Peloton', 'Drafting'],
      sources: ['https://www.uci.org/'],
    },
    {
      id: 'mf-cycling-ftp-watts',
      difficulty: 'mid',
      question: {
        fa: 'شاخص «FTP» در دوچرخه‌سواری چیست و چرا «وات به کیلوگرم» (W/kg) در کوهستان از واتِ مطلق مهم‌تر است؟',
        en: 'What is FTP in cycling, and why does Watts-per-Kilogram (W/kg) matter more than raw watts on mountain climbs?',
      },
      quickAnswer: {
        fa: 'FTP (توان آستانه عملکردی) بیشترین میانگین توانی (به وات) است که دوچرخه‌سوار می‌تواند حدود یک ساعت پیوسته حفظ کند. در مسیر صاف، واتِ مطلق با مقاومت هوا می‌جنگد؛ اما در سربالایی تند دشمن اصلی «جاذبه» است—پس یک سربالایی‌رو ۶۰ کیلویی با ۳۶۰ وات (۶ W/kg) از یک رکابزن ۸۰ کیلویی با ۴۰۰ وات (۵ W/kg) خیلی سریع‌تر بالا می‌رود!',
        en: 'Functional Threshold Power (FTP) is the highest average wattage sustainable for ~1 hour. On flat roads raw watts fight air drag, but on steep climbs gravity dominates—so a 60 kg climber pushing 360 W (6.0 W/kg) drops an 80 kg rider pushing 400 W (5.0 W/kg).',
      },
      steps: [
        {
          title: { fa: 'روش استاندارد تخمین FTP در ۲۰ دقیقه', en: 'The standard 20-minute FTP field test' },
          detail: {
            fa: 'به‌جای یک ساعت فشارِ فرساینده، دوچرخه‌سوار ۲۰ دقیقه با حداکثر توان یکنواخت رکاب می‌زند و ۹۵ درصد میانگین واتش را به عنوان FTP در نظر می‌گیرد.',
            en: 'Instead of an agonizing 60-minute test, cyclists ride all-out for 20 minutes and take 95% of average power as FTP.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['cycling', 'ftp', 'power'],
      vocab: ['FTP (Functional Threshold Power)', 'Lactate Threshold'],
      sources: ['https://www.uci.org/'],
    },
    {
      id: 'mf-f1-porpoising-ground-effect',
      difficulty: 'senior',
      question: {
        fa: 'پدیدهٔ «پورپوئیزینگ» (Porpoising / جهش دلفینی) در خودروهای مدرن فرمول ۱ چگونه ایجاد می‌شود؟',
        en: 'What aerodynamic chain reaction causes Porpoising (violent vertical bouncing) in modern ground-effect F1 cars?',
      },
      quickAnswer: {
        fa: 'خودروهای جدید فرمول ۱ بیشتر داون‌فورس را از مکش هوا زیر کف خودرو (تونل‌های ونتوری) می‌سازند. هرچه سرعت بالاتر برود مکش خودرو را پایین‌تر می‌کشد تا جایی که کف به آسفالت می‌چسبد، جریان هوا ناگهان قطع (Stall) می‌شود، خودرو بالا می‌پرد، جریان دوباره وصل می‌شود و این چرخه چندین بار در ثانیه تکرار می‌گردد!',
        en: 'Ground-effect Venturi tunnels suck the car closer to the asphalt as speed builds. Eventually the floor seals off and stalls airflow, downforce vanishes so the suspension rebounds upward, airflow reattaches, and the car slams back down repeatedly at high frequency.',
      },
      steps: [
        {
          title: { fa: 'معاملهٔ ارتفاع کف خودرو با سرعت', en: 'Ride height vs lap-time trade-off' },
          detail: {
            fa: 'بالا آوردن کف خودرو پورپوئیزینگ را فوری حل می‌کند اما داون‌فورس و سرعت پیچ را کم می‌کند؛ مهندسان باید سفتی تعلیق و لبهٔ کف را میلی‌متری تنظیم کنند.',
            en: 'Raising ride height cures porpoising instantly at the expense of peak downforce, forcing millimeter-precise suspension compromises.',
          },
        },
      ],
      visual: 'f1-undercut-drs',
      tags: ['f1', 'aerodynamics', 'porpoising'],
      vocab: ['Porpoising', 'Downforce', 'G-Force'],
      sources: ['https://www.fia.com/regulations'],
    },
    {
      id: 'mf-f1-apex-late-entry',
      difficulty: 'senior',
      question: {
        fa: 'چرا رانندگان حرفه‌ای در پیچی که به یک مسیر مستقیم طولانی ختم می‌شود، «Apex دیرهنگام» (Late Apex) انتخاب می‌کنند؟',
        en: 'Why do pro racing drivers deliberately take a Late Apex on corners leading onto a long straightaway?',
      },
      quickAnswer: {
        fa: 'چون سرعت خروج از پیچ روی تمام ثانیه‌های مسیر مستقیمِ بعدی ضرب می‌شود! با ترمزگیری عمیق‌تر و لمس کردن لبهٔ داخلی (Apex) کمی دیرتر، راننده خودرو را زودتر صاف می‌کند و می‌تواند چند دهم ثانیه زودتر پدال گاز را تا انتها فشار دهد (Full Throttle) و تا انتهای مستقیم سرعت بالاتری بگیرد.',
        en: 'Exit speed compounds down the entire following straight! Turning in slightly deeper to clip a Late Apex straightens the car sooner, letting the driver get on 100% throttle tenths of a second earlier and carry higher speed all the way to the next braking zone.',
      },
      steps: [
        {
          title: { fa: 'شیکین (Chicane): فداکردن پیچ اول برای پیچ دوم', en: 'Chicanes: sacrifice entry to nail exit' },
          detail: {
            fa: 'در یک شیکین (دو پیچ متوالی چپ-راست)، راننده عمداً در پیچ اول کمی سرعت فدا می‌کند تا زاویهٔ ایده‌آل برای خروج سریع از پیچ دوم بسازد.',
            en: 'Through an S-shaped Chicane, drivers intentionally compromise turn 1’s line to nail maximum exit drive out of turn 2.',
          },
        },
      ],
      visual: 'f1-undercut-drs',
      tags: ['f1', 'driving-technique', 'apex'],
      vocab: ['Apex', 'Chicane', 'Pole Position'],
      sources: ['https://www.formula1.com/'],
    },
    {
      id: 'mf-f1-gforce-neck-fitness',
      difficulty: 'senior',
      question: {
        fa: 'چرا رانندگان فرمول ۱ گردن‌هایی به‌قطر ورزشکاران رزمی دارند و نیروی ۵ تا ۶ G در ترمز و پیچ چه فشاری می‌آورد؟',
        en: 'Why do F1 drivers have necks as thick as combat athletes, and what does 5–6 G of braking and cornering do to the body?',
      },
      quickAnswer: {
        fa: 'سر انسان همراه با کلاه ایمنی حدود ۶.۵ کیلوگرم وزن دارد؛ تحت نیروی ۵ تا ۶ G هنگام ترمزگیری سنگین یا پیچ‌های سریع، گردن باید وزن معادل ۳۵ تا ۴۰ کیلوگرم را ده‌ها بار در هر دور و به مدت دو ساعت تحمل کند در حالی که ضربان قلب راننده روی ۱۶۰ تا ۱۸۰ تپش در دقیقه است و ۳ کیلوگرم عرق از دست می‌دهد!',
        en: 'A driver’s head plus helmet weighs ~6.5 kg. Under 5–6 G of heavy braking and high-speed cornering, their neck must stabilize ~35–40 kg of effective force dozens of times per lap for two hours at 160–180 bpm while losing ~3 kg of sweat!',
      },
      steps: [
        {
          title: { fa: 'فشار پدال ترمز بالای ۱۳۰ کیلوگرم', en: 'Over 130 kg of leg force on the brake pedal' },
          detail: {
            fa: 'پدال ترمز فرمول ۱ بوستر هیدرولیک کمکیِ خودروهای شهری را ندارد؛ راننده باید با پای چپ بیش از ۱۳۰ کیلوگرم فشار دقیق وارد کند بدون اینکه چرخ‌ها قفل شوند.',
            en: 'Without street-car brake boosters, drivers stomp ~130+ kg with their left leg while finely modulating pedal release to avoid lockups.',
          },
        },
      ],
      visual: 'f1-undercut-drs',
      tags: ['f1', 'fitness', 'g-force'],
      vocab: ['G-Force', 'Hydration (Sweat Rate)'],
      sources: ['https://www.formula1.com/'],
    },
    {
      id: 'mf-track-cycling-keirin',
      difficulty: 'senior',
      question: {
        fa: 'در دوچرخه‌سواری پیست (ولودروم)، چرا در مادهٔ ژاپنی «کیرین» (Keirin) یک موتورسیکلت (Derny) جلوی دوچرخه‌سواران حرکت می‌کند؟',
        en: 'In Olympic Track Cycling’s Japanese-born Keirin event, why does a motorized pacing bike (Derny) lead the racers?',
      },
      quickAnswer: {
        fa: 'در کیرین ۶ تا ۷ اسپرینتر پشت موتور درنی (Derny) که سرعت را به‌تدریج از ۳۰ به ۵۰ کیلومتر بر ساعت می‌رساند قرار می‌گیرند و حق سبقت از موتور را ندارند. ۲.۵ دور مانده به پایان، موتور از پیست خارج می‌شود و یک نبرد نفس‌گیرِ موقعیت‌یابی و اسپرینت بالای ۷۰ کیلومتر بر ساعت برای خط پایان منفجر می‌شود!',
        en: 'In Keirin, 6–7 track sprinters line up behind a motorized Derny that ramps pace from 30 to 50 km/h—no passing it allowed. With 2.5 laps to go the Derny peels off, unleashing a tactical 70+ km/h sprint brawl to the line.',
      },
      steps: [
        {
          title: { fa: 'تفاوت دوچرخهٔ ولودروم: دنده ثابت و بدون ترمز!', en: 'Fixed gear and zero brakes on banked wood' },
          detail: {
            fa: 'دوچرخه‌های پیست یک دندهٔ ثابت (Fixed Gear) دارند و اصلاً ترمز ندارند؛ دوچرخه‌سوار با فشار معکوس پا سرعت را کنترل می‌کند و روی شیب ۴۵ درجهٔ پیچ می‌ماند.',
            en: 'Velodrome bikes are single fixed-gear machines with zero brakes—riders regulate speed with leg resistance and stay pinned to 45° banked turns.',
          },
        },
      ],
      visual: 'f1-undercut-drs',
      tags: ['cycling', 'keirin', 'olympics'],
      vocab: ['Keirin', 'Drafting', 'Photo Finish'],
      sources: ['https://www.uci.org/'],
    },
    {
      id: 'mf-f1-two-compound-rule',
      difficulty: 'senior',
      question: {
        fa: 'چرا در یک گرندپری خشک فرمول ۱ حتی اگر لاستیک سخت (Hard) تا پایان دوام بیاورد، راننده باز هم مجبور است حداقل یک بار به پیت برود؟',
        en: 'In a dry Formula 1 Grand Prix, even if Hard tires could last the whole distance, why MUST every driver still pit at least once?',
      },
      quickAnswer: {
        fa: 'بر اساس مقررات ورزشی FIA، در هر مسابقهٔ خشک هر راننده ملزم است از حداقل دو ترکیب متفاوت لاستیک خشک (مثلاً Medium و Hard، یا Soft و Medium) استفاده کند تا استراتژی پیت‌استاپ زنده بماند. تنها استثنا مسابقهٔ بارانی است (به‌محض استفاده از لاستیک Intermediate یا Wet این الزام لغو می‌شود).',
        en: 'FIA sporting regulations mandate that every driver uses at least two different dry-weather slick compounds during a dry race (forcing at least one pit stop). Only if Intermediate or Wet rain tires are used does the two-compound rule get waived.',
      },
      steps: [
        {
          title: { fa: 'قانون پرچم قرمز (Red Flag) و تعویض مجانی', en: 'The Red Flag “free tire change” loophole' },
          detail: {
            fa: 'اگر مسابقه با پرچم قرمز متوقف شود، تیم‌ها اجازه دارند در پیت‌لین لاستیک را به ترکیب دوم عوض کنند و عملاً الزام دو ترکیب را بدون از دست دادن زمان اجرا کنند.',
            en: 'Under a Red Flag stoppage, teams may fit a second compound in pit lane—satisfying the rule without losing 20 seconds on track.',
          },
        },
      ],
      visual: 'f1-undercut-drs',
      tags: ['f1', 'rules', 'tires'],
      vocab: ['Box Box', 'Undercut (F1)', 'Safety Car (VSC)'],
      sources: ['https://www.fia.com/regulations'],
    },
  ],
};
