/**
 * Consumed by: src/data/sports/questions/index.ts → /domains/sports/questions/endurance-physiology-nutrition
 */
import type { InterviewField } from '../../schema';

export const endurancePhysiologyField: InterviewField = {
  slug: 'endurance-physiology-nutrition',
  title: {
    fa: 'فیزیولوژی استقامت، دویدن، تغذیه و ضددوپینگ',
    en: 'Endurance Physiology, Running, Fueling & Anti-Doping',
  },
  description: {
    fa: '۱۵ پرسش کلیدی دربارهٔ Zone 2، VO2 Max، آستانه لاکتات، جلوگیری از Bonking، الکترولیت‌ها و قوانین وادا (WADA).',
    en: '15 key questions covering Zone 2 aerobics, VO2 Max, lactate threshold, preventing bonking, hydration, and WADA anti-doping.',
  },
  icon: 'heart-pulse',
  accent: 'cyan',
  questions: [
    {
      id: 'end-zone2-slow-faster',
      difficulty: 'junior',
      question: {
        fa: 'چرا مربیان استقامتی اصرار دارند برای «سریع‌تر دویدن» باید بیشترِ تمرینات را «کند» (در Zone 2) بدوید؟',
        en: 'Why do endurance coaches insist that to race faster, you must do most of your running slowly in Zone 2?',
      },
      quickAnswer: {
        fa: 'در Zone 2 (شدتی که می‌توانید جملات کامل حرف بزنید، حدود ۶۰ تا ۷۰٪ حداکثر ضربان)، بدن بیشترین رشد میتوکندری و شبکهٔ مویرگی را بدون ایجاد خستگی عصبی و ریسک آسیب تجربه می‌کند؛ همین موتور هوازیِ بزرگ‌تر باعث می‌شود در مسابقه سرعت بالاتری را حفظ کنید.',
        en: 'Conversational Zone 2 (~60–70% max HR) stimulates maximum mitochondrial density, capillary growth, and fat oxidation with minimal injury risk—building a bigger aerobic engine that supports faster race paces.',
      },
      steps: [
        {
          title: { fa: 'تلهٔ منطقهٔ خاکستری (Zone 3 دائمی)', en: 'Escaping the moderate “gray zone” trap' },
          detail: {
            fa: 'اگر هر روز با فشار متوسط-سخت بدوید، آن‌قدر خسته می‌شوید که نه می‌توانید حجم هفتگی بالا ببرید و نه در روز تمرین سرعتی واقعاً سریع بدوید.',
            en: 'Running moderately hard every day leaves you too tired to build weekly mileage and too stale to hit quality speed sessions.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['zone-2', 'running', 'aerobic'],
      vocab: ['Zone 2 Training', 'VO2 Max', 'Lactate Threshold'],
      sources: ['https://worldathletics.org/'],
    },
    {
      id: 'end-vo2max-meaning',
      difficulty: 'junior',
      question: {
        fa: '«VO2 Max» که روی ساعت‌های هوشمند نشان داده می‌شود دقیقاً چیست و چرا برای سلامتی هم مهم است؟',
        en: 'What exactly is the VO2 Max score on sports watches, and why do doctors also care about it?',
      },
      quickAnswer: {
        fa: 'VO2 Max حداکثر حجم اکسیژنی (میلی‌لیتر به ازای هر کیلو وزن در دقیقه) است که قلب، ریه و عضلات شما هنگام فعالیت شدید می‌توانند جذب و مصرف کنند. مانند حجم موتور یک خودرو است و یکی از قوی‌ترین شاخص‌های طول عمر و سلامت قلبی-عروقی محسوب می‌شود.',
        en: 'VO2 Max is the maximum rate of oxygen (ml/kg/min) your heart, lungs, and muscles can utilize during all-out effort. Think of it as aerobic engine displacement—and one of the strongest clinical predictors of longevity.',
      },
      steps: [
        {
          title: { fa: 'چگونه VO2 Max را بالا ببریم؟', en: 'How to raise VO2 Max safely' },
          detail: {
            fa: 'ترکیب حجم پایهٔ Zone 2 همراه با هفته‌ای ۱ جلسه اینتروال ۳ تا ۵ دقیقه‌ای در Zone 5 بهترین محرک افزایش VO2 Max است.',
            en: 'Pair high Zone 2 base mileage with one weekly session of 3–5 minute Zone 5 intervals.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['vo2max', 'physiology'],
      vocab: ['VO2 Max', 'HIIT', 'Zone 2 Training'],
      sources: ['https://www.acsm.org/'],
    },
    {
      id: 'end-bonking-wall',
      difficulty: 'junior',
      question: {
        fa: 'اصطلاح «به دیوار خوردن» یا «Bonking» در ماراتن و دوچرخه‌سواری یعنی چه؟',
        en: 'What happens physiologically when an athlete “hits the wall” or “bonks” in a marathon or long ride?',
      },
      quickAnswer: {
        fa: 'ذخایر گلیکوژن (قندِ آمادهٔ عضلات و کبد) معمولاً حدود ۹۰ تا ۱۲۰ دقیقه فعالیت شدید را پوشش می‌دهند. اگر در مسیر کربوهیدرات نخورید و ذخایر تمام شود، بدن ناگهان مجبور می‌شود صرفاً روی چربیِ کُندتر بچرخد و پاها مثل سرب سنگین می‌شوند و حتی سرگیجه رخ می‌دهد.',
        en: 'Muscle and liver glycogen stores typically power ~90–120 minutes of hard work. If you fail to eat carbs on course and empty the tank, your body is forced onto slower fat metabolism alone—causing sudden lead-leg fatigue and mental fog.',
      },
      steps: [
        {
          title: { fa: 'پیشگیری: زود بخورید قبل از اینکه گرسنه شوید', en: 'Fuel early before hunger strikes' },
          detail: {
            fa: 'در مسابقات بالای ۹۰ دقیقه، از دقیقهٔ ۳۰ هر نیم‌ساعت ژل یا نوشیدنی کربوهیدراتی مصرف کنید؛ وقتی Bonk شروع شود دیگر برای جبران دیر است.',
            en: 'Start taking 30–60+ g carbs per hour from minute 30 onward; once you bonk, digestion lags behind energy demand.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['bonking', 'fueling', 'marathon'],
      vocab: ['Bonking', 'Carb Loading', 'Electrolytes'],
      sources: ['https://worldathletics.org/about-iaaf/documents/health-science'],
    },
    {
      id: 'end-negative-split',
      difficulty: 'junior',
      question: {
        fa: 'چرا تقریباً تمام رکوردهای جهانی ماراتن با استراتژی «Negative Split» ثبت می‌شوند؟',
        en: 'Why are nearly all marathon world records set using a Negative Split strategy?',
      },
      quickAnswer: {
        fa: 'Negative Split یعنی نیمهٔ دوم مسابقه را اندکی سریع‌تر از نیمهٔ اول بدوید. شروعِ بیش از حد سریع (Positive Split) در ۱۰ کیلومتر اول به‌سرعت گلیکوژن را می‌سوزاند و لاکتات بالا می‌برد؛ طوری که هر ۱ ثانیه سودِ اولیه می‌تواند در ۱۰ کیلومتر آخر ۱۰ ثانیه جریمه داشته باشد!',
        en: 'A Negative Split means running the second half slightly faster than the first. Going out too fast burns precious glycogen early and spikes lactate—every second banked too early often costs 10 seconds in the final 10 km.',
      },
      steps: [
        {
          title: { fa: 'انضباط روانی در ۵ کیلومتر اول', en: 'Patience in the first 5 kilometers' },
          detail: {
            fa: 'به خاطر هیجان استارت و تیپرینگ، کیلومترهای اول حسِ بسیار آسانی دارند؛ باید عمداً ترمز بگیرید و به پیس برنامه‌ریزی‌شده پایبند بمانید.',
            en: 'Race adrenaline and tapering make the opening miles feel effortless—discipline yourself to hold target pace.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['pacing', 'marathon', 'strategy'],
      vocab: ['Negative Split', 'Taper', 'Bonking'],
      sources: ['https://worldathletics.org/'],
    },
    {
      id: 'end-electrolytes-water',
      difficulty: 'junior',
      question: {
        fa: 'در تمرین گرم و طولانی، چرا نوشیدنِ صرفاً آبِ زیاد بدون الکترولیت می‌تواند خطرناک باشد؟',
        en: 'During hot, long endurance events, why can chugging plain water without electrolytes actually be dangerous?',
      },
      quickAnswer: {
        fa: 'با عرق‌کردن مقدار زیادی سدیم از دست می‌دهید. اگر ساعت‌ها فقط آب ساده بنوشید، غلظت سدیم خون بیش از حد رقیق می‌شود (هایپوناترمی) که باعث تورم سلولی، سردرد شدید، گیجی و در موارد حاد خطر جانی می‌گردد.',
        en: 'Sweating loses substantial sodium. Drinking large volumes of plain water for hours dilutes blood sodium dangerously (exercise-associated hyponatremia), causing nausea, confusion, and potentially life-threatening swelling.',
      },
      steps: [
        {
          title: { fa: 'محاسبهٔ نرخ تعریق شخصی (Sweat Rate)', en: 'Measure your personal sweat rate' },
          detail: {
            fa: 'پیش و پس از یک ساعت دویدن وزن‌کشی کنید تا بفهمید چقدر مایع از دست می‌دهید و در تمرینات بالای ۶۰ دقیقه در گرما نوشیدنی حاوی سدیم اضافه کنید.',
            en: 'Weigh yourself before and after a 1-hour run to gauge hourly fluid loss, and include sodium on hot sessions over 60 minutes.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['hydration', 'electrolytes', 'safety'],
      vocab: ['Electrolytes', 'Hydration (Sweat Rate)'],
      sources: ['https://www.acsm.org/'],
    },
    {
      id: 'end-lactate-myth',
      difficulty: 'mid',
      question: {
        fa: 'آیا واقعاً «اسید لاکتیک» عامل سوزش و کوفتگی روز بعدِ عضلات است یا این یک باور علمیِ منسوخ است؟',
        en: 'Does “lactic acid” actually cause next-day muscle soreness, or is that an outdated biology myth?',
      },
      quickAnswer: {
        fa: 'یک باور منسوخ است! لاکتات ظرف ۳۰ تا ۶۰ دقیقه پس از پایان تمرین کاملاً از خون پاک می‌شود و در واقع خودش یک سوخت ارزشمند برای قلب و عضلات است. سوزشِ لحظه‌ای ناشی از تجمع یون هیدروژن (اسیدی شدن) است و کوفتگی روز بعد (DOMS) ناشی از ریزآسیب‌های مکانیکی تارهای عضلانی.',
        en: 'Outdated myth! Lactate clears within 30–60 minutes after stopping and actually serves as a valuable recycled fuel. The acute burn comes from hydrogen ion buildup, while next-day soreness (DOMS) stems from microscopic mechanical fiber strain.',
      },
      steps: [
        {
          title: { fa: 'معنای واقعی آستانهٔ لاکتات (LT2)', en: 'What Lactate Threshold (LT2) actually measures' },
          detail: {
            fa: 'آستانهٔ لاکتات سریع‌ترین سرعتی است که بدن می‌تواند لاکتات تولیدشده را هم‌سرعتِ تولید مصرف و پاکسازی کند؛ بالاتر از آن خستگی به‌سرعت تصاعدی می‌شود.',
            en: 'Lactate threshold is the highest pace where lactate clearance still matches production; cross above it and fatigue escalates rapidly.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['lactate', 'physiology', 'myths'],
      vocab: ['Lactate Threshold', 'DOMS'],
      sources: ['https://pubmed.ncbi.nlm.nih.gov/'],
    },
    {
      id: 'end-hiit-vs-zone2',
      difficulty: 'mid',
      question: {
        fa: 'اگر زمان کمی داریم، آیا HIIT می‌تواند کاملاً جایگزین Zone 2 شود؟',
        en: 'If you are short on time, can HIIT completely replace Zone 2 aerobic training?',
      },
      quickAnswer: {
        fa: 'HIIT در زمان کوتاه جهش سریعی در VO2 Max و حساسیت به انسولین می‌دهد، اما سقف پیشرفتش سریع‌تر پر می‌شود و استرس بالایی به مفاصل و سیستم عصبی وارد می‌کند. بهترین نتیجه حتی برای افراد پرمشغله ترکیب است: مثلاً ۲ جلسه Zone 2 + ۱ جلسه HIIT در هفته.',
        en: 'HIIT boosts VO2 Max rapidly in short workouts, but its adaptations plateau sooner and carry high joint and nervous-system cost. Even time-crunched athletes get superior long-term results blending 2 Zone 2 sessions with 1 HIIT session weekly.',
      },
      steps: [
        {
          title: { fa: 'تفاوت سازگاری قلبی و سلولی', en: 'Complementary cardiovascular adaptations' },
          detail: {
            fa: 'تمرینات طولانی Zone 2 حجم حفرهٔ بطن چپ و چگالی مویرگی را می‌سازند؛ HIIT قدرت پمپاژ حداکثری و تحمل شدت بالا را صیقل می‌دهد.',
            en: 'Steady Zone 2 stretches stroke volume and capillary beds, while HIIT sharpens peak cardiac output and high-intensity economy.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['hiit', 'zone-2', 'training'],
      vocab: ['HIIT', 'Zone 2 Training', 'VO2 Max'],
      sources: ['https://www.acsm.org/'],
    },
    {
      id: 'end-cadence-running',
      difficulty: 'mid',
      question: {
        fa: 'آیا همهٔ دوندگان باید حتماً کادنس (گام‌شمار) خود را دقیقاً به ۱۸۰ گام در دقیقه برسانند؟',
        en: 'Does every runner actually need to force their cadence to exactly 180 steps per minute?',
      },
      quickAnswer: {
        fa: 'خیر؛ عدد ۱۸۰ میانگین دوندگان نخبه در سرعت مسابقه بود نه یک قانون جهانی برای همهٔ قدها و سرعت‌ها! اما اگر کادنس شما خیلی پایین (مثلاً زیر ۱۵۵) و همراه با Overstriding (فرود پاشنه جلوتر از مرکز ثقل) است، افزایش تدریجی ۵ تا ۷ درصدی کادنس فشار روی زانو را به‌وضوح کم می‌کند.',
        en: 'No—180 spm was an observation of elites at race pace, not a universal law for every height and speed. However, if your cadence is very low (<155) with heavy overstriding, bumping it up 5–7% noticeably reduces knee-joint braking load.',
      },
      steps: [
        {
          title: { fa: 'فرود زیر مرکز ثقل مهم‌تر از عدد مطلق', en: 'Landing under your hips matters most' },
          detail: {
            fa: 'گام‌های کوتاه‌تر و سریع‌تر باعث می‌شوند پا زیر لگن فرود بیاید و ترمزگیری هر گام کاهش یابد.',
            en: 'Slightly quicker, lighter steps naturally bring footstrike closer beneath your center of mass.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['running', 'biomechanics', 'cadence'],
      vocab: ['Cadence', 'Zone 2 Training'],
      sources: ['https://worldathletics.org/'],
    },
    {
      id: 'end-carb-loading-modern',
      difficulty: 'mid',
      question: {
        fa: '«بارگیری کربوهیدرات» (Carb Loading) صحیح پیش از مسابقه یعنی شب قبل یک بشقاب بزرگ پاستا بخوریم؟',
        en: 'Does proper Carb Loading before a marathon just mean eating one massive pasta dinner the night before?',
      },
      quickAnswer: {
        fa: 'نه! یک وعدهٔ سنگین در شب قبل بیشتر باعث نفخ و بدخوابی می‌شود. بارگیری علمی یعنی طی ۳۶ تا ۴۸ ساعت پیش از مسابقه، هم‌زمان با کاهش تمرین (تیپر)، مصرف کربوهیدرات زودجذب و کم‌فیبر را به حدود ۸ تا ۱۰ گرم به ازای هر کیلو وزن در طول تمام وعده‌ها پخش کنید.',
        en: 'No—one giant pasta feast mostly causes bloating and poor sleep. Modern carb loading spans 36–48 hours pre-race alongside reduced training, spreading 8–10 g/kg/day of low-fiber carbs across meals and drinks.',
      },
      steps: [
        {
          title: { fa: 'کاهش فیبر و چربی سنگین ۲۴ ساعت قبل', en: 'Trim fiber and heavy fats 24 hours out' },
          detail: {
            fa: 'نان سفید، برنج، موز، سیب‌زمینی و نوشیدنی‌های ورزشی جایگزین سالادهای پرفیبر می‌شوند تا معده در روز مسابقه آرام بماند.',
            en: 'Swap heavy salads and fried foods for rice, toast, bananas, and sports drinks to keep your gut calm on race morning.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['nutrition', 'carb-loading', 'marathon'],
      vocab: ['Carb Loading', 'Bonking', 'Taper'],
      sources: ['https://www.sportsnutritionsociety.org/'],
    },
    {
      id: 'end-triathlon-transitions',
      difficulty: 'mid',
      question: {
        fa: 'در ورزش سه‌گانه (ترایاتلون)، چرا به T1 و T2 «رشتهٔ چهارم» می‌گویند و تمرین Brick چیست؟',
        en: 'In Triathlon, why are transitions T1 and T2 called the “fourth discipline,” and what is a Brick workout?',
      },
      quickAnswer: {
        fa: 'زمان تعویض لباس و تجهیزات بین شنا به دوچرخه (T1) و دوچرخه به دویدن (T2) مستقیم روی کرنومتر کل مسابقه حساب می‌شود و می‌تواند دقایق ارزشمندی ببلعد. تمرین Brick یعنی دویدن بلافاصله پس از پیاده‌شدن از دوچرخه تا مغز به حسِ عجیب «پاهای ژله‌ای» در کیلومتر اول عادت کند.',
        en: 'Every second spent changing gear from swim-to-bike (T1) and bike-to-run (T2) stays on the race clock. A “brick workout” stacks a run immediately after cycling so your neuromuscular system adapts to that heavy jelly-leg sensation.',
      },
      steps: [
        {
          title: { fa: 'تکنیک‌های حرفه‌ای در منطقهٔ ترنزیشن', en: 'Pro transition efficiency' },
          detail: {
            fa: 'ورزشکاران حرفه‌ای کفش دوچرخه را از قبل به پدال می‌بندند و بندهای کشی سریع روی کفش دویدن می‌گذارند تا T2 زیر ۳۰ ثانیه طول بکشد.',
            en: 'Pros pre-clip cycling shoes onto pedals and use elastic speed laces to clear T2 in under 30 seconds.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['triathlon', 'transitions'],
      vocab: ['Triathlon (Transition T1/T2)', 'Drafting'],
      sources: ['https://www.triathlon.org/'],
    },
    {
      id: 'end-taper-physics',
      difficulty: 'senior',
      question: {
        fa: 'در دورهٔ «تیپرینگ» (Taper) پیش از مسابقهٔ اصلی، باید حجم تمرین را کم کنیم یا شدت را؟',
        en: 'During a pre-race Taper, should an endurance athlete cut training volume, intensity, or both?',
      },
      quickAnswer: {
        fa: 'قانون علمی تیپر: «حجم را به‌طور چشمگیر (۴۰ تا ۶۰ درصد) کم کنید، اما شدت و سرعت را حفظ کنید!» این کار خستگی عضلانی را می‌شوید، ذخایر گلیکوژن و آنزیم‌های هوازی را به اوج می‌رساند و هم‌زمان تنش عصبی و حسِ سرعت مسابقه را زنده نگه می‌دارد (۲ تا ۳٪ بهبود عملکرد).',
        en: 'The scientific golden rule of tapering: slash volume by 40–60% over 1–3 weeks while maintaining race-pace intensity! This flushes fatigue and boosts glycogen and red-cell freshness without losing neuromuscular sharpness (+2–3% performance).',
      },
      steps: [
        {
          title: { fa: 'مقابله با «جنون تیپر» (Taper Tantrums)', en: 'Handling taper anxiety' },
          detail: {
            fa: 'احساس سنگینی پا یا نگرانی از افت آمادگی در هفتهٔ آخر کاملاً طبیعی است؛ مقاومت کنید و تمرینِ جبرانی اضافه نکنید.',
            en: 'Feeling sluggish or anxious about losing fitness in race week is normal—never add panic workouts.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['taper', 'peaking', 'periodization'],
      vocab: ['Taper', 'Periodization', 'Negative Split'],
      sources: ['https://pubmed.ncbi.nlm.nih.gov/'],
    },
    {
      id: 'end-wada-bio-passport',
      difficulty: 'senior',
      question: {
        fa: '«گذرنامهٔ بیولوژیکی ورزشکار» (Biological Passport) در سیستم وادا (WADA) چطور دوپینگ را بدون کشف مستقیم مادهٔ ممنوعه تشخیص می‌دهد؟',
        en: 'How does WADA’s Athlete Biological Passport catch doping even when no banned substance is directly detected?',
      },
      quickAnswer: {
        fa: 'به‌جای جست‌وجوی یک داروی خاص (که ممکن است سریع از بدن دفع شود)، گذرنامهٔ بیولوژیکی طی سال‌ها خط پایهٔ طبیعیِ شاخص‌های خون (مثل هموگلوبین و رتیکولوسیت‌ها) و استروئیدهای خود ورزشکار را ثبت می‌کند. اگر جهش غیرطبیعی و غیرقابل‌توجیهی در نمودار شخصی او دیده شود، خودش مدرک تخلف دوپینگ است.',
        en: 'Instead of hunting for a fleeting drug molecule, the Biological Passport tracks an athlete’s personal blood and steroid baseline over years. Statistically impossible shifts in hemoglobin or reticulocyte profiles flag blood doping indirectly.',
      },
      steps: [
        {
          title: { fa: 'معافیت درمانی TUE چیست؟', en: 'How Therapeutic Use Exemptions (TUE) work' },
          detail: {
            fa: 'اگر ورزشکاری بیماری واقعی (مثلاً آسم یا دیابت نوع ۱) دارد، پیش از مصرف داروی کنترل‌شده باید مجوز رسمی و پزشکیِ TUE بگیرد تا تخلف محسوب نشود.',
            en: 'Athletes with documented medical conditions (e.g., asthma or type 1 diabetes) must secure a vetted TUE before using restricted medications.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['wada', 'anti-doping', 'ethics'],
      vocab: ['WADA', 'Biological Passport', 'TUE (Therapeutic Use Exemption)'],
      sources: ['https://www.wada-ama.org/en/what-we-do/athlete-biological-passport'],
    },
    {
      id: 'end-fosbury-center-mass',
      difficulty: 'senior',
      question: {
        fa: 'چرا تکنیک «فاسبوری فلاپ» (پرش به پشت) در پرش ارتفاع تمام رکوردها را شکست و یک راز فیزیکی شگفت‌انگیز دارد؟',
        en: 'Why did the backward Fosbury Flop revolutionize high jump, and what surprising physics trick powers it?',
      },
      quickAnswer: {
        fa: 'وقتی بدن به شکل قوس از پشت روی میله خم می‌شود، «مرکز ثقل» (Center of Mass) بدن ورزشکار در واقع از زیرِ میله عبور می‌کند در حالی که تک‌تک اعضای بدنش به نوبت از بالای میله رد می‌شوند! این یعنی با همان نیروی پرش، می‌توان میله‌ای ۱۵ تا ۲۰ سانتی‌متر بالاتر را رد کرد.',
        en: 'By arching backward over the bar, the jumper’s mathematical Center of Mass actually passes UNDERNEATH the crossbar while each body segment clears over top in sequence—yielding 15–20 cm more clearance from the same jump impulse.',
      },
      steps: [
        {
          title: { fa: 'دویدن قوسی J-شکل برای تبدیل سرعت به چرخش', en: 'The J-curve approach converts speed into rotation' },
          detail: {
            fa: 'ورزشکار روی مسیر قوسی به سمت میله می‌دود تا نیروی گریز از مرکز هنگام پرش، بدن را خودکار به حالت افقی پشت‌به‌میله بچرخاند.',
            en: 'Running a curved J-approach builds lean so planting the takeoff foot automatically rotates the jumper onto their back over the bar.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['athletics', 'physics', 'high-jump'],
      vocab: ['Fosbury Flop', 'Triple Jump', 'Decathlon'],
      sources: ['https://worldathletics.org/'],
    },
    {
      id: 'end-decathlon-scoring',
      difficulty: 'senior',
      question: {
        fa: 'چرا به برندهٔ «ده‌گانه» (Decathlon) المپیک لقب «بزرگ‌ترین ورزشکار جهان» می‌دهند و امتیاز آن چطور حساب می‌شود؟',
        en: 'Why is the Olympic Decathlon champion called the “World’s Greatest Athlete,” and how are the 10 events scored?',
      },
      quickAnswer: {
        fa: 'ورزشکار طی ۲ روز پیاپی ۱۰ مادهٔ کاملاً متضاد (از سرعت انفجاری ۱۰۰ متر و پرتاب وزنه تا پرش با نیزه و دوی ۱۵۰۰ متر) را اجرا می‌کند. هر زمان یا مسافت با فرمول استانداردِ امتیازدهی فدراسیون جهانی دوومیدانی به امتیاز عددی تبدیل می‌شود و مجموع بالاتر برنده است (رکوردهای جهان بالای ۹۰۰۰ امتیاز).',
        en: 'Across two grueling days, athletes tackle 10 opposing demands—from 100 m sprint and shot put to pole vault and 1500 m. Each mark converts via World Athletics tables into points (9,000+ is world-record territory), rewarding balanced mastery over one specialty.',
      },
      steps: [
        {
          title: { fa: 'چالش فیزیولوژیک متضاد', en: 'Balancing opposing physiological traits' },
          detail: {
            fa: 'تودهٔ عضلانی زیاد برای پرتاب دیسک و وزنه کمک می‌کند، اما در پرش ارتفاع و ۱۵۰۰ متر بار اضافه می‌شود؛ هنر ده‌گانه یافتن تعادل طلایی است.',
            en: 'Extra muscle aids shot put and discus yet penalizes high jump and the 1500 m—making balanced body composition crucial.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['athletics', 'decathlon', 'olympics'],
      vocab: ['Decathlon', 'Steeplechase', 'Photo Finish'],
      sources: ['https://worldathletics.org/'],
    },
    {
      id: 'end-fartlek-swedish',
      difficulty: 'senior',
      question: {
        fa: '«فارتلک» (Fartlek) چه تفاوتی با تمرین اینتروال کلاسیک در پیست دارد و چه مزایای روانی و بدنی می‌سازد؟',
        en: 'How does Swedish Fartlek (“speed play”) differ from structured track intervals, and why do elites still use it?',
      },
      quickAnswer: {
        fa: 'در اینتروال پیست، مسافت و زمان استراحت ثابت است (مثلاً ۸×۴۰۰ متر با ۹۰ ثانیه ایستادن). در فارتلک، دونده روی جاده یا طبیعت، سرعتش را آزادانه بین دویدن سریع و جاگینگِ پیوسته (بدون توقف کامل) عوض می‌کند؛ این کار به بدن یاد می‌دهد لاکتات را «در حال حرکت» پاکسازی کند، دقیقاً مثل تغییر ریتم در یک مسابقه واقعی.',
        en: 'Track intervals prescribe rigid distances and standing recoveries. Fartlek blends continuous surges and active float recoveries over rolling terrain—teaching muscles to clear lactate while still moving, mimicking real race surges.',
      },
      steps: [
        {
          title: { fa: 'نمونه فارتلک معروف مونا (Mona Fartlek)', en: 'Classic Mona Fartlek workout' },
          detail: {
            fa: '۲۰ دقیقه پیوسته شامل دو بار ۹۰ ثانیه تند، چهار بار ۶۰ ثانیه، چهار بار ۳۰ ثانیه و چهار بار ۱۵ ثانیه با زمان‌های برابرِ دویدنِ نرم میان آن‌ها.',
            en: '20 continuous minutes: 2×90s, 4×60s, 4×30s, 4×15s hard with equal-time steady float jogging in between.',
          },
        },
      ],
      visual: 'training-zones',
      tags: ['fartlek', 'running', 'lactate'],
      vocab: ['Fartlek', 'Lactate Threshold', 'HIIT'],
      sources: ['https://worldathletics.org/'],
    },
  ],
};
