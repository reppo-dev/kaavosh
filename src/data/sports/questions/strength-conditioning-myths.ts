/**
 * Consumed by: src/data/sports/questions/index.ts → /domains/sports/questions/strength-conditioning-myths
 */
import type { InterviewField } from '../../schema';

export const strengthConditioningField: InterviewField = {
  slug: 'strength-conditioning-myths',
  title: {
    fa: 'تمرین قدرتی، بدنسازی و باورهای غلط باشگاه',
    en: 'Strength Training, Conditioning & Gym Myths',
  },
  description: {
    fa: '۱۵ پرسش واقعی و مبتنی بر شواهد علمی دربارهٔ عضله‌سازی، اضافه‌بار، کوفتگی، دیلود، کراتین و طراحی برنامه.',
    en: '15 evidence-based questions clearing up gym myths on hypertrophy, progressive overload, DOMS, deloading, and creatine.',
  },
  icon: 'dumbbell',
  accent: 'rose',
  questions: [
    {
      id: 'str-doms-growth-myth',
      difficulty: 'junior',
      question: {
        fa: 'آیا اگر فردای تمرین بدن‌درد (DOMS) نداشته باشم، یعنی تمرینم بی‌فایده بوده است؟',
        en: 'If I am not sore (DOMS) the day after a workout, does that mean the session was wasted?',
      },
      quickAnswer: {
        fa: 'خیر! کوفتگی تأخیری (DOMS) بیشتر نشانهٔ «جدید بودنِ حرکت» یا کشش شدید در فاز پایین‌آوردن وزنه است، نه معیار قطعی رشد عضله. ورزشکاران باتجربه ممکن است ماه‌ها بدون کوفتگی شدید، رکورد بزنند و عضله بسازند.',
        en: 'No! Delayed Onset Muscle Soreness (DOMS) mostly reflects unfamiliar exercises or heavy eccentric stretching—not growth. Experienced lifters build strength and muscle for months with minimal soreness.',
      },
      steps: [
        {
          title: { fa: 'معیار واقعی: اضافه‌بار در دفترچه تمرین', en: 'Real metric: progression in your logbook' },
          detail: {
            fa: 'اگر طی چند هفته بتوانید همان حرکت را با فرم سالم‌تر، تکرار بیشتر یا وزنهٔ سنگین‌تر بزنید، عضله در حال رشد است حتی بدون ذره‌ای درد.',
            en: 'If you are adding reps, weight, or cleaner control over weeks, adaptation is happening regardless of soreness.',
          },
        },
      ],
      visual: 'progressive-overload',
      tags: ['doms', 'myths', 'hypertrophy'],
      vocab: ['DOMS', 'Hypertrophy', 'Progressive Overload'],
      sources: ['https://www.nsca.com/education/articles/'],
    },
    {
      id: 'str-progressive-overload-ways',
      difficulty: 'junior',
      question: {
        fa: 'آیا «اضافه‌بار تدریجی» (Progressive Overload) فقط یعنی هر هفته وزنه را سنگین‌تر کنیم؟',
        en: 'Does Progressive Overload only mean slapping heavier plates onto the bar every single week?',
      },
      quickAnswer: {
        fa: 'خیر! اضافه‌بار یعنی افزایش تدریجی چالش مکانیکی عضله؛ این کار علاوه بر سنگین‌تر کردن وزنه، می‌تواند با اضافه‌کردن ۱ تا ۲ تکرار، افزایش دامنه حرکت، کنترل آهسته‌تر فاز اکسنتریک یا افزودن یک ست مؤثر در هفته انجام شود.',
        en: 'Not at all! Overload means gradually increasing mechanical demand—which you can do by adding 1–2 reps, deepening range of motion, slowing the eccentric lowering phase, or adding a quality set, not just loading more weight.',
      },
      steps: [
        {
          title: { fa: 'روش پیشرفت دوگانه (Double Progression)', en: 'Double progression for steady gains' },
          detail: {
            fa: 'مثلاً بازهٔ ۸ تا ۱۲ تکرار انتخاب کنید؛ با وزنهٔ ثابت پیش بروید تا هر ۳ ست به ۱۲ تکرار برسد، سپس وزنه را ۲.۵ کیلو بالا ببرید و از ۸ شروع کنید.',
            en: 'Pick an 8–12 rep range: keep the weight constant until you hit 12 clean reps across sets, then add 2.5 kg and start back at 8.',
          },
        },
      ],
      visual: 'progressive-overload',
      tags: ['overload', 'programming'],
      vocab: ['Progressive Overload', 'Eccentric vs Concentric'],
      sources: ['https://www.acsm.org/'],
    },
    {
      id: 'str-compound-vs-isolation',
      difficulty: 'junior',
      question: {
        fa: 'برای یک مبتدی حرکات چندمفصلی (Compound) بهتر است یا تک‌مفصلی (Isolation)؟',
        en: 'Should a beginner prioritize Compound lifts or Isolation machine exercises?',
      },
      quickAnswer: {
        fa: 'اسکلت اصلی برنامه باید حرکات چندمفصلی (مثل اسکوات، پرس سینه، بارفیکس یا زیربغل) باشد چون در زمان کمتر عضلات متعدد و هماهنگی عصبی را تقویت می‌کنند؛ سپس در انتهای جلسه ۱ تا ۲ حرکت تک‌مفصلی برای عضلات کوچک‌تر اضافه کنید.',
        en: 'Build the backbone of each workout around compound lifts (squat, hinge, push, pull) for maximum efficiency and coordination, then finish with 1–2 isolation movements for lagging or smaller muscles.',
      },
      steps: [
        {
          title: { fa: 'قانون ۸۰/۲۰ تمرین در باشگاه', en: 'The 80/20 rule of exercise selection' },
          detail: {
            fa: 'سه تا چهار حرکت پایه حدود ۸۰ درصد نتیجهٔ قدرت و حجم شما را می‌سازد و مانع اتلاف وقت در جلسات ۲ ساعته می‌شود.',
            en: 'Three to four compound patterns deliver ~80% of strength and muscle gains without turning sessions into 2-hour marathons.',
          },
        },
      ],
      visual: 'progressive-overload',
      tags: ['exercises', 'beginners'],
      vocab: ['Compound vs Isolation', 'Hypertrophy'],
      sources: ['https://www.acsm.org/'],
    },
    {
      id: 'str-spot-reduction-myth',
      difficulty: 'junior',
      question: {
        fa: 'آیا با روزی ۵۰۰ درازونشست می‌توان فقط چربی شکم را آب کرد؟',
        en: 'Can doing 500 crunches a day burn belly fat selectively (spot reduction)?',
      },
      quickAnswer: {
        fa: 'خیر؛ چربی‌سوزی موضعی از نظر فیزیولوژیک ممکن نیست. حرکات شکم عضلهٔ شکم را قوی‌تر و برجسته‌تر می‌کنند، اما کاهش چربیِ روی آن تنها از طریق کسری کالری پایدار، تمرین کل بدن و ژنتیکِ ترتیب چربی‌سوزی بدن رخ می‌دهد.',
        en: 'No—spot reduction is a myth. Ab exercises strengthen and thicken abdominal muscles underneath, but losing the fat covering them comes from a sustainable overall calorie deficit and total-body training.',
      },
      steps: [
        {
          title: { fa: 'چربی به‌صورت سیستمی آزاد می‌شود', en: 'Fat mobilizes systemically via hormones' },
          detail: {
            fa: 'هنگام کمبود انرژی، هورمون‌ها اسیدهای چرب را از کل ذخایر بدن آزاد می‌کنند نه فقط از عضله‌ای که در حال منقبض‌شدن است.',
            en: 'Hormonal signals release fatty acids from stores across the whole body rather than strictly above the working muscle.',
          },
        },
      ],
      visual: 'progressive-overload',
      tags: ['myths', 'fat-loss'],
      vocab: ['Compound vs Isolation', 'Protein Synthesis (MPS)'],
      sources: ['https://www.acsm.org/'],
    },
    {
      id: 'str-mobility-vs-flexibility',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت «تحرک‌پذیری» (Mobility) و «انعطاف‌پذیری» (Flexibility) چیست و قبل تمرین کدام لازم است؟',
        en: 'What is the difference between Mobility and Flexibility, and which belongs in a warm-up?',
      },
      quickAnswer: {
        fa: 'انعطاف‌پذیری یعنی چقدر عضله به‌صورت غیرفعال کش می‌آید (مثلاً با کمک دست). تحرک‌پذیری یعنی چقدر می‌توانید مفصل را با قدرت و کنترل فعالِ خودتان در دامنهٔ کامل حرکت دهید. قبل از تمرین باید تحرک‌پذیری پویا کار کنید نه کشش ایستا و طولانی.',
        en: 'Flexibility is passive muscle stretch (pulling your foot with your hand). Mobility is actively controlling a joint through its full range with strength. Warm-ups need dynamic mobility—save long static stretches for after training.',
      },
      steps: [
        {
          title: { fa: 'چرا کشش ایستای طولانی قبل از اسکوات سنگین توصیه نمی‌شود؟', en: 'Why long static stretches before heavy lifts can backfire' },
          detail: {
            fa: 'نگه‌داشتن کشش ایستا بیش از ۶۰ ثانیه پیش از تمرین می‌تواند موقتاً تولید نیروی انفجاری عضله را کمی کاهش دهد.',
            en: 'Holding static stretches beyond 60 seconds right before max lifting can temporarily blunt peak force output.',
          },
        },
      ],
      visual: 'progressive-overload',
      tags: ['mobility', 'warmup'],
      vocab: ['Mobility vs Flexibility', 'Valsalva Maneuver'],
      sources: ['https://www.nsca.com/education/articles/'],
    },
    {
      id: 'str-rpe-rir-how',
      difficulty: 'mid',
      question: {
        fa: 'چطور از مقیاس RPE (۱ تا ۱۰) در تمرین استفاده کنیم و آیا باید هر ست را تا ناتوانی کامل (RPE 10) بزنیم؟',
        en: 'How do you use the 1–10 RPE scale in workouts, and should every set go to absolute muscular failure (RPE 10)?',
      },
      quickAnswer: {
        fa: 'RPE 8 یعنی «می‌توانستم ۲ تکرار دیگر با فرم درست بزنم» (RIR 2). پژوهش‌ها نشان می‌دهند انجام بیشتر ست‌ها در بازهٔ RPE 7 تا 9 (فاصله ۱ تا ۳ تکرار تا ناتوانی) تقریباً همان رشد عضلانی ناتوانی کامل را می‌دهد، ولی خستگی عصبی و ریسک آسیب را به‌شدت کم می‌کند.',
        en: 'RPE 8 means you had 2 solid reps left in the tank (2 RIR). Research shows training mostly at RPE 7–9 (1–3 reps shy of failure) produces virtually identical hypertrophy to RPE 10 with far less fatigue and injury risk.',
      },
      steps: [
        {
          title: { fa: 'کجا ناتوانی کامل امن‌تر است؟', en: 'Where going to failure makes sense' },
          detail: {
            fa: 'در حرکات تک‌مفصلی و دستگاه‌ها (مثل جلو بازو یا نشر جانب) رسیدن به RPE 9.5–10 امن است، اما در اسکوات و ددلیفت سنگین بهتر است ۱ تا ۲ تکرار ذخیره بگذارید.',
            en: 'Pushing to failure on curls or lateral raises is safe; on heavy barbell squats or deadlifts, keeping 1–2 reps in reserve protects technique.',
          },
        },
      ],
      visual: 'progressive-overload',
      tags: ['rpe', 'intensity', 'programming'],
      vocab: ['RPE (Rate of Perceived Exertion)', 'One-Rep Max (1RM)'],
      sources: ['https://www.nsca.com/education/articles/'],
    },
    {
      id: 'str-rep-ranges-hypertrophy',
      difficulty: 'mid',
      question: {
        fa: 'آیا واقعاً فقط بازهٔ ۸ تا ۱۲ تکرار عضله می‌سازد و ۵ تکرار صرفاً قدرتی است؟',
        en: 'Is it true that only 8–12 reps build muscle while 5 reps only build strength?',
      },
      quickAnswer: {
        fa: 'این یک ساده‌سازی قدیمی است. مطالعات جدید نشان می‌دهند اگر ست نزدیک به ناتوانی اجرا شود، هر بازه‌ای از ۵ تا ۳۰ تکرار می‌تواند عضله‌سازی مشابهی ایجاد کند؛ با این حال بازهٔ ۶ تا ۱۵ تکرار عملاً بهترین تعادل میان کارایی زمان، ایمنی مفاصل و تنش مکانیکی است.',
        en: 'That is an outdated oversimplification. Modern trials show any range from 5 to 30 reps builds similar muscle if taken close to failure—though 6–15 reps offers the best practical balance of joint comfort and time efficiency.',
      },
      steps: [
        {
          title: { fa: 'تفاوت ویژهٔ قدرت حداکثری (1RM)', en: 'Why max strength still needs heavier loads' },
          detail: {
            fa: 'برای بالابردن رکورد یک‌تکرار (1RM)، سیستم عصبی باید با وزنه‌های سنگین (۱ تا ۵ تکرار) سازگار شود، ولی برای حجم عضله تنوع تکرار بسیار مفید است.',
            en: 'Peak 1RM strength is load-specific and requires heavy 1–5 rep practice, whereas muscle size responds well across varied rep ranges.',
          },
        },
      ],
      visual: 'progressive-overload',
      tags: ['hypertrophy', 'rep-ranges'],
      vocab: ['Hypertrophy', 'One-Rep Max (1RM)', 'RPE (Rate of Perceived Exertion)'],
      sources: ['https://pubmed.ncbi.nlm.nih.gov/'],
    },
    {
      id: 'str-valsalva-bracing',
      difficulty: 'mid',
      question: {
        fa: 'مانور والسالوا (حبس نفس شکمی) در اسکوات و ددلیفت سنگین چطور از کمر محافظت می‌کند؟',
        en: 'How does the Valsalva Maneuver (breath-hold bracing) protect your spine during heavy squats and deadlifts?',
      },
      quickAnswer: {
        fa: 'با دم عمیق به داخل شکم (نه بالا دادن شانه) و سفت‌کردن ۳۶۰ درجهٔ عضلات میان‌تنه، فشار داخل شکم بالا می‌رود و تنه مانند یک قوطی نوشابهٔ پلمپ‌شده سفت می‌شود تا مهره‌های کمری زیر بار خم نشوند.',
        en: 'Taking a deep diaphragmatic breath and bracing your core 360 degrees spikes intra-abdominal pressure—turning your torso into a sealed pressurized canister that prevents lumbar spine buckling under load.',
      },
      steps: [
        {
          title: { fa: 'چه کسانی باید احتیاط کنند؟', en: 'Who should modify the technique?' },
          detail: {
            fa: 'چون والسالوا لحظه‌ای فشار خون را بالا می‌برد، افراد دارای فشار خون کنترل‌نشده یا بیماری قلبی باید با تنفس پیوسته و زیر نظر پزشک تمرین کنند.',
            en: 'Because brief breath-holds spike blood pressure, lifters with uncontrolled hypertension should exhale through the sticking point under medical guidance.',
          },
        },
      ],
      visual: 'progressive-overload',
      tags: ['technique', 'safety', 'bracing'],
      vocab: ['Valsalva Maneuver', 'Compound vs Isolation'],
      sources: ['https://www.nsca.com/education/articles/'],
    },
    {
      id: 'str-creatine-facts',
      difficulty: 'mid',
      question: {
        fa: 'کراتین مونوهیدرات دقیقاً چه کاری در بدن انجام می‌دهد و آیا نیاز به دورهٔ بارگیری یا قطع مصرف دارد؟',
        en: 'How does Creatine Monohydrate actually work, and do you need to load or cycle off it?',
      },
      quickAnswer: {
        fa: 'کراتین ذخایر فسفوکراتین عضله (سوخت سیستم ATP-PC) را پر می‌کند تا در تلاش‌های انفجاری بتوانید ۱ تا ۲ تکرار بیشتر بزنید. دوز استاندارد ۳ تا ۵ گرم روزانه است؛ نیازی به بارگیری یا قطع دوره‌ای نیست و در افراد سالم یکی از امن‌ترین مکمل‌های پژوهش‌شده در تاریخ است.',
        en: 'Creatine tops up intramuscular phosphocreatine for the ATP-PC system, helping squeeze out 1–2 extra explosive reps. Taking 3–5 g daily requires no loading or cycling and is the most studied, safe ergogenic aid for healthy adults.',
      },
      steps: [
        {
          title: { fa: 'چرا وزن در هفته اول ۱ کیلو بالا می‌رود؟', en: 'Why scale weight bumps ~1 kg initially' },
          detail: {
            fa: 'کراتین آب را به داخل خودِ سلول عضلانی می‌کشد (نه زیر پوست)؛ این آب درون‌سلولی نشانهٔ پرشدن ذخایر است نه چربی.',
            en: 'Creatine draws water inside muscle cells (intracellular hydration), not subcutaneous bloat or body fat.',
          },
        },
      ],
      visual: 'progressive-overload',
      tags: ['supplements', 'creatine', 'atp-pc'],
      vocab: ['Creatine Monohydrate', 'ATP-PC System'],
      sources: ['https://www.sportsnutritionsociety.org/'],
    },
    {
      id: 'str-rest-between-sets',
      difficulty: 'mid',
      question: {
        fa: 'بین ست‌های تمرین قدرتی ۳۰ ثانیه استراحت بهتر است یا ۲ تا ۳ دقیقه؟',
        en: 'Should you rest 30 seconds or 2–3 minutes between strength and hypertrophy sets?',
      },
      quickAnswer: {
        fa: 'برای حرکات پایه و چندمفصلی (اسکوات، پرس، زیربغل) استراحت ۲ تا ۳ دقیقه‌ای برتر است، زیرا به سیستم ATP-PC فرصت بازسازی می‌دهد تا در ست بعدی دوباره وزنهٔ مؤثر بزنید. استراحت ۳۰ ثانیه‌ای ضربان قلب را بالا می‌برد ولی حجم کارِ باکیفیت عضله را کم می‌کند.',
        en: 'For heavy compound lifts, resting 2–3 minutes wins because it lets ATP-PC energy and neural drive rebound so your next set hits full quality. Short 30-second rests elevate heart rate but slash total mechanical tension.',
      },
      steps: [
        {
          title: { fa: 'استراحت در حرکات تک‌مفصلی', en: 'Shorter rests on small isolation lifts' },
          detail: {
            fa: 'در حرکات کوچک‌تر مثل جلو بازو یا ساق پا، ۶۰ تا ۹۰ ثانیه استراحت معمولاً برای بازیابی کامل کافی است.',
            en: 'Smaller single-joint exercises like curls or calf raises usually recover adequately in 60–90 seconds.',
          },
        },
      ],
      visual: 'progressive-overload',
      tags: ['rest', 'atp-pc', 'hypertrophy'],
      vocab: ['ATP-PC System', 'Compound vs Isolation'],
      sources: ['https://www.nsca.com/education/articles/'],
    },
    {
      id: 'str-deload-supercompensation',
      difficulty: 'senior',
      question: {
        fa: 'چرا یک هفته سبک‌کردن تمرین (Deload Week) به‌جای افت، باعث رکوردشکنی در هفتهٔ بعد می‌شود؟',
        en: 'Why does intentionally backing off for a Deload Week lead to stronger PRs the following week?',
      },
      quickAnswer: {
        fa: 'طبق مدل «آمادگی-خستگی» (Fitness-Fatigue)، خستگی تجمعی در تاندون‌ها و سیستم عصبی مرکزی بسیار سریع‌تر از آمادگی عضلانی از بین می‌رود. وقتی یک هفته حجم تمرین را ۴۰ تا ۵۰ درصد کم می‌کنید، خستگی تخلیه می‌شود و قدرت واقعیِ ساخته‌شده آزاد (Supercompensation) می‌گردد.',
        en: 'Under the Fitness-Fatigue model, accumulated neural and joint fatigue decays much faster than muscle fitness. Cutting weekly volume by 40–50% for one week clears fatigue and reveals your hidden strength gains (supercompensation).',
      },
      steps: [
        {
          title: { fa: 'دیلود یعنی سبک‌سازی، نه استراحت مطلق روی مبل', en: 'Deloading means reducing volume, not total bed rest' },
          detail: {
            fa: 'در هفتهٔ دیلود همچنان به باشگاه می‌روید و حرکات را با فرم دقیق ولی نصف تعداد ست‌ها و RPE حدود ۶ اجرا می‌کنید تا مهارت عصبی حفظ شود.',
            en: 'Keep practicing your main lifts at roughly half the sets and ~RPE 6 so technique stays crisp while tissues heal.',
          },
        },
      ],
      visual: 'progressive-overload',
      tags: ['deload', 'periodization', 'recovery'],
      vocab: ['Deload Week', 'Periodization', 'Overtraining Syndrome'],
      sources: ['https://www.nsca.com/education/articles/'],
    },
    {
      id: 'str-plyometrics-power',
      difficulty: 'senior',
      question: {
        fa: 'پلایومتریک (Plyometrics) چه تفاوتی با کاردیوی پرشی دارد و قانون طلایی اجرای آن چیست؟',
        en: 'How does real Plyometric training differ from tiring jump-cardio workouts, and what is its golden rule?',
      },
      quickAnswer: {
        fa: 'پلایومتریک واقعی روی «چرخهٔ کشش-انقباض سریع» (مانند فنر سفت در تاندون آشیل) با حداقل زمان تماس با زمین تمرکز دارد تا توان انفجاری بسازد. قانون طلایی این است که همیشه در ابتدای جلسه و با بدن کاملاً سرحال (تکرار کم ۳ تا ۵، استراحت کامل) انجام شود، نه در حالت خستگی!',
        en: 'True plyometrics train the rapid stretch-shortening cycle (elastic tendon rebound) with minimal ground contact time to build explosive power. Its golden rule: perform low reps (3–5) with full rest at the START of a workout when fresh, never fatigued.',
      },
      steps: [
        {
          title: { fa: 'کیفیت هر پرش مهم‌تر از سوزش پا', en: 'Maximal intent over muscle burn' },
          detail: {
            fa: 'وقتی خسته می‌شوید و زمان تماس پا با زمین طولانی می‌شود، دیگر پلایومتریک نیست بلکه صرفاً تمرین استقامتی پرریسک برای زانوست.',
            en: 'Once fatigue lengthens ground contact time, you stop training elastic power and start loading sloppy impact onto knees.',
          },
        },
      ],
      visual: 'progressive-overload',
      tags: ['plyometrics', 'power', 'athleticism'],
      vocab: ['Plyometrics', 'ATP-PC System'],
      sources: ['https://www.nsca.com/education/articles/'],
    },
    {
      id: 'str-olympic-lifts-snatch-cj',
      difficulty: 'senior',
      question: {
        fa: 'در وزنه‌برداری المپیک تفاوت فنی «یک‌ضرب» (Snatch) و «دوضرب» (Clean and Jerk) چیست و چرا وزن رکورد دوضرب بیشتر است؟',
        en: 'In Olympic weightlifting, what separates the Snatch from the Clean and Jerk, and why are Clean & Jerk weights heavier?',
      },
      quickAnswer: {
        fa: 'در یک‌ضرب (Snatch)، هالتر با گرفتنِ دست باز در یک حرکت پیوسته و انفجاری از زمین مستقیم به بالای سر می‌رود. در دوضرب (Clean & Jerk)، ابتدا هالتر با دست جمع‌تر روی شانه‌ها می‌آید (Clean) و سپس با ضربهٔ پا به بالای سر می‌رود (Jerk)؛ دو مرحله‌ای بودن و اهرم بهتر دست‌ها اجازه می‌دهد وزنه‌ای حدود ۲۰ تا ۲۵ درصد سنگین‌تر جابه‌جا شود.',
        en: 'The Snatch pulls the barbell from floor to locked overhead in one continuous wide-grip motion. The Clean & Jerk splits it into two stages—racking onto the shoulders then driving overhead with a narrower grip—allowing ~20–25% heavier loads.',
      },
      steps: [
        {
          title: { fa: 'وزنه‌برداری ورزش سرعت است نه زورِ کند', en: 'Speed under the bar beats slow grinding' },
          detail: {
            fa: 'وزنه‌بردار هالتر را تا سقف هل نمی‌دهد؛ بلکه با شتاب لگن آن را تا سینه پرتاب می‌کند و در کسری از ثانیه خودش زیر هالتر شیرجه می‌زند.',
            en: 'Lifters do not press the bar overhead slowly—they explode with the hips and drop rapidly underneath into a deep catch.',
          },
        },
      ],
      visual: 'progressive-overload',
      tags: ['weightlifting', 'olympic', 'power'],
      vocab: ['Snatch', 'Clean and Jerk', 'Plyometrics'],
      sources: ['https://iwf.sport/'],
    },
    {
      id: 'str-mps-protein-timing',
      difficulty: 'senior',
      question: {
        fa: 'آیا «پنجرهٔ آنابولیک ۳۰ دقیقه‌ای» بعد از تمرین برای خوردن شیک پروتئین واقعیت دارد؟',
        en: 'Is the legendary “30-minute post-workout anabolic window” for protein shakes actually real?',
      },
      quickAnswer: {
        fa: 'نه به آن سخت‌گیری افسانه‌ای! حساسیت سنتز پروتئین عضلانی (MPS) تا ۲۴ تا ۴۸ ساعت پس از تمرین بالا می‌ماند. مهم‌ترین عامل، کل پروتئین روزانه (۱.۶ تا ۲.۲ گرم به ازای هر کیلو وزن) و توزیع آن در ۳ تا ۵ وعدهٔ ۲۰ تا ۴۰ گرمی در طول روز است.',
        en: 'Not as strict as locker-room lore claims! Muscle protein synthesis (MPS) stays elevated for 24–48 hours post-training. Total daily protein (1.6–2.2 g/kg) distributed across 3–5 meals of 20–40 g matters vastly more than chugging a shake within 30 minutes.',
      },
      steps: [
        {
          title: { fa: 'چه زمانی وعدهٔ بعد تمرین فوری مهم می‌شود؟', en: 'When post-workout timing does matter' },
          detail: {
            fa: 'اگر ناشتا تمرین کرده‌اید یا وعدهٔ قبلی‌تان بیش از ۴ تا ۵ ساعت قبل بوده، خوردن پروتئین طی ۱ تا ۲ ساعت پس از تمرین منطقی و مفید است.',
            en: 'If you trained fasted or ate 5+ hours earlier, getting protein within 1–2 hours after lifting is smart practice.',
          },
        },
      ],
      visual: 'progressive-overload',
      tags: ['nutrition', 'protein', 'mps'],
      vocab: ['Protein Synthesis (MPS)', 'Hypertrophy'],
      sources: ['https://www.sportsnutritionsociety.org/'],
    },
    {
      id: 'str-overtraining-vs-overreaching',
      difficulty: 'senior',
      question: {
        fa: 'از کجا بفهمیم دچار خستگی عادی شده‌ایم یا به سمت «سندرم بیش‌تمرینی» (Overtraining Syndrome) می‌رویم؟',
        en: 'How can an athlete tell normal training fatigue apart from true Overtraining Syndrome?',
      },
      quickAnswer: {
        fa: 'خستگی معمولی یا Overreaching کوتاه‌مدت با چند روز خواب خوب یا یک هفته دیلود برطرف می‌شود. اما بیش‌تمرینی واقعی افت عملکرد مداوم به مدت چند هفته یا ماه همراه با بی‌خوابی، افت شدید HRV، تحریک‌پذیری خلقی و عفونت‌های مکرر است که ریکاوری آن هفته‌ها طول می‌کشد.',
        en: 'Normal fatigue or functional overreaching rebounds within days to a deload week. True Overtraining Syndrome causes weeks or months of declining performance paired with poor sleep, depressed HRV, mood disturbance, and frequent illness.',
      },
      steps: [
        {
          title: { fa: 'رصد روند HRV و ضربان استراحت صبحگاهی', en: 'Tracking morning HRV and resting heart rate' },
          detail: {
            fa: 'اگر میانگین ۷ روزهٔ HRV پیوسته سقوط کند و ضربان استراحت صبحگاهی ۵ تا ۱۰ تپش بالاتر برود، بدن پیامِ روشنِ نیاز به کاهش بار می‌دهد.',
            en: 'A sustained 7-day drop in morning HRV plus a 5–10 bpm jump in resting heart rate signals mounting recovery debt.',
          },
        },
      ],
      visual: 'progressive-overload',
      tags: ['recovery', 'overtraining', 'hrv'],
      vocab: ['Overtraining Syndrome', 'HRV (Heart Rate Variability)', 'Deload Week'],
      sources: ['https://www.acsm.org/'],
    },
  ],
};
