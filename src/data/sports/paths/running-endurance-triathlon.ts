/**
 * Consumed by: src/data/sports/paths/index.ts → /domains/sports/paths/running-endurance-triathlon
 */
import type { LearningPath } from '../../schema';

export const runningEndurancePath: LearningPath = {
  slug: 'running-endurance-triathlon',
  icon: 'heart-pulse',
  accent: 'cyan',
  title: {
    fa: 'دویدن، دوچرخه‌سواری و علم ورزش‌های استقامتی',
    en: 'Running, Cycling & Endurance Sports Science',
  },
  tagline: {
    fa: 'بفهمید چرا کند دویدن در Zone 2 شما را سریع‌تر می‌کند و چطور بدون «دیوار خوردن» مسابقه را تمام کنید.',
    en: 'Discover why slow Zone 2 miles make you faster and how to pace races without bonking.',
  },
  description: {
    fa: 'از اولین ۵ کیلومتر تا درک تاکتیک پلوتون تور دو فرانس و سه‌گانه (ترایاتلون): این مسیر سیستم‌های انرژی، نواحی ضربان قلب، آستانهٔ لاکتات، FTP دوچرخه‌سواری و تغذیهٔ حین مسابقه را یکجا پوشش می‌دهد.',
    en: 'From your first 5K to Tour de France peloton tactics and triathlon transitions: master aerobic energy systems, heart-rate zones, lactate threshold, cycling FTP, and race-day fueling.',
  },
  level: 'all',
  totalDuration: { fa: '۸ تا ۱۰ هفته', en: '8–10 weeks' },
  roles: [
    { fa: 'دوندهٔ جاده و تریل', en: 'Road & Trail Runner' },
    { fa: 'دوچرخه‌سوار استقامتی', en: 'Endurance Cyclist' },
    { fa: 'ورزشکار سه‌گانه (ترایاتلون)', en: 'Triathlete' },
  ],
  stages: [
    {
      id: 'endurance-aerobic-base',
      title: {
        fa: '۱. پایهٔ هوازی، Zone 2 و اصل ۸۰/۲۰',
        en: '1. Aerobic Base, Zone 2 & the 80/20 Polarized Rule',
      },
      duration: { fa: '۲ هفته', en: '2 weeks' },
      summary: {
        fa: 'بزرگ‌ترین اشتباه مبتدی‌های استقامتی این است که هر جلسه را با فشار متوسط-بالا (منطقهٔ خاکستری) می‌دوند. یاد می‌گیرید چرا ۸۰ درصد حجم تمرینی قهرمانان جهان در Zone 2 آسان انجام می‌شود تا میتوکندری و مویرگ‌ها تکثیر شوند.',
        en: 'Most beginners get stuck in the moderate “gray zone” every session. Learn why elite endurance athletes spend ~80% of volume in conversational Zone 2 to expand mitochondrial density and fat oxidation.',
      },
      topics: ['Zone 2 Training', 'VO2 Max', 'Cadence', 'HRV (Heart Rate Variability)'],
      skills: [
        {
          fa: 'تنظیم ۵ ناحیهٔ ضربان قلب و استفاده از تست مکالمه برای تشخیص Zone 2',
          en: 'Set up 5 heart-rate zones and verify Zone 2 with the talk test',
        },
        {
          fa: 'افزایش ایمن کادنس (گام‌شمار) برای کاهش فشار ضربه‌ای روی زانو',
          en: 'Optimize running cadence to soften braking forces on joints',
        },
      ],
      resources: [
        {
          title: { fa: 'منابع آموزشی فدراسیون جهانی دوومیدانی', en: 'World Athletics Coaching Hub' },
          url: 'https://worldathletics.org/',
          type: 'docs',
        },
      ],
      visual: 'training-zones',
    },
    {
      id: 'endurance-threshold-hiit',
      title: {
        fa: '۲. آستانهٔ لاکتات، فارتلک و تمرینات VO2 Max',
        en: '2. Lactate Threshold, Fartlek & VO2 Max Intervals',
      },
      duration: { fa: '۲ هفته', en: '2 weeks' },
      summary: {
        fa: 'وقتی پایهٔ هوازی ساخته شد، نوبت ۲۰ درصدِ باکیفیت است. تفاوت تمرین تمپو (در مرز آستانهٔ لاکتات)، فارتلک بازیگوشانهٔ سوئدی و اینتروال‌های شدید HIIT را برای بالابردن سقف اکسیژن مصرفی می‌شناسید.',
        en: 'Once the aerobic base is laid, sharpen the 20% quality work: threshold tempo runs, Swedish fartlek surges, and Zone 5 HIIT intervals that lift your VO2 Max ceiling.',
      },
      topics: ['Lactate Threshold', 'HIIT', 'Fartlek', 'VO2 Max'],
      skills: [
        {
          fa: 'تفاوت میان سرعتِ آستانهٔ لاکتات (قابل تحمل حدود ۱ ساعت) و سرعت VO2 Max',
          en: 'Differentiate lactate threshold pace (~60 min sustainable) from VO2 Max reps',
        },
        {
          fa: 'طراحی یک جلسهٔ فارتلک یا اینتروال هفتگی بدون تخریب جلسات آسان',
          en: 'Schedule one threshold or interval session per week without burning out',
        },
      ],
      resources: [
        {
          title: { fa: 'مقالات علمی فیزیولوژی استقامت (ACSM)', en: 'ACSM Endurance Physiology Resources' },
          url: 'https://www.acsm.org/',
          type: 'docs',
        },
      ],
      visual: 'training-zones',
    },
    {
      id: 'endurance-cycling-tactics',
      title: {
        fa: '۳. دوچرخه‌سواری جاده و پیست: درفتینگ، پلوتون و FTP',
        en: '3. Road & Track Cycling: Drafting, Peloton & FTP',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'دوچرخه‌سواری جاده شطرنجی روی چرخ‌ها با سرعت ۴۵ کیلومتر در ساعت است. با آیرودینامیک درفتینگ (تا ۳۰٪ صرفه‌جویی توان)، شکل‌گیری اشلون در باد جانبی، نقش خادم (Domestique) و شاخص توان آستانه (FTP) آشنا می‌شوید.',
        en: 'Road cycling is high-speed chess on wheels. Understand aerodynamic drafting (up to 30% energy savings), crosswind echelons, domestique teamwork, Keirin track pacing, and power training with FTP.',
      },
      topics: ['Peloton', 'Drafting', 'Echelon', 'Domestique', 'FTP (Functional Threshold Power)', 'Keirin'],
      skills: [
        {
          fa: 'خوانش تاکتیک تیمی مسابقات گرندتور و چرایی تشکیل اشلون در باد جانبی',
          en: 'Read Grand Tour peloton tactics and how crosswinds split races into echelons',
        },
        {
          fa: 'درک نسبت وات به کیلوگرم (W/kg) و تست ۲۰ دقیقه‌ای FTP',
          en: 'Interpret watts-per-kilogram (W/kg) and 20-minute FTP testing',
        },
      ],
      resources: [
        {
          title: { fa: 'اتحادیه جهانی دوچرخه‌سواری (UCI)', en: 'Union Cycliste Internationale (UCI)' },
          url: 'https://www.uci.org/',
          type: 'docs',
        },
      ],
      visual: 'training-zones',
    },
    {
      id: 'endurance-track-triathlon',
      title: {
        fa: '۴. دوومیدانی پیست، سه‌گانه و ترنزیشن‌های T1 و T2',
        en: '4. Track Events, Triathlon & T1/T2 Transitions',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'در ورزش‌های ترکیبی مثل سه‌گانه، انتقال سریع از شنا به دوچرخه (T1) و دوچرخه به دویدن (T2) خود «رشتهٔ چهارم» محسوب می‌شود. همچنین قوانین پرش‌ها، دوی بامانع استیپل‌چیس و ده‌گانه (Decathlon) را یاد می‌گیرید.',
        en: 'In triathlon, transitions T1 and T2 are called the fourth discipline. You also decode track-and-field events from steeplechase water jumps and triple jump phases to the 10-event decathlon.',
      },
      topics: ['Triathlon (Transition T1/T2)', 'Steeplechase', 'Decathlon', 'Fosbury Flop', 'Triple Jump'],
      skills: [
        {
          fa: 'آشنایی با مسافت‌های اسپرینت، المپیک و آیرون‌من و تمرین بریک (Brick Workout)',
          en: 'Compare Sprint, Olympic, and Ironman distances and run brick workouts',
        },
        {
          fa: 'درک شیوهٔ امتیازدهی ده‌گانه و مکانیسم پرش ارتفاع فاسبوری فلاپ',
          en: 'Understand decathlon scoring tables and Fosbury Flop center-of-mass physics',
        },
      ],
      resources: [
        {
          title: { fa: 'فدراسیون جهانی سه‌گانه (World Triathlon)', en: 'World Triathlon Rules & Education' },
          url: 'https://www.triathlon.org/',
          type: 'docs',
        },
      ],
      visual: 'training-zones',
    },
    {
      id: 'endurance-pacing-fueling',
      title: {
        fa: '۵. پیسینگ مسابقه، تیپرینگ و جلوگیری از Bonking',
        en: '5. Race Pacing, Tapering & Preventing the Bonk',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'هیچ چیز تلخ‌تر از «به دیوار خوردن» در کیلومتر ۳۲ ماراتن نیست. یاد می‌گیرید چطور با استراتژی Negative Split، بارگیری کربوهیدرات، محاسبهٔ نرخ تعریق، الکترولیت‌ها و تیپر ۲ هفته‌ای در روز مسابقه در اوج باشید.',
        en: 'Nothing hurts like hitting the wall at kilometer 32. Master negative-split pacing, carb loading, sweat-rate hydration, electrolytes, and a crisp 2-week taper so you peak on race morning.',
      },
      topics: ['Negative Split', 'Bonking', 'Carb Loading', 'Hydration (Sweat Rate)', 'Taper'],
      skills: [
        {
          fa: 'طراحی برنامهٔ مصرف ۳۰ تا ۹۰ گرم کربوهیدرات در ساعت برای مسابقات بالای ۹۰ دقیقه',
          en: 'Plan 30–90 g/hour carbohydrate intake for events lasting over 90 minutes',
        },
        {
          fa: 'اجرای استراتژی Negative Split (نیمهٔ دوم سریع‌تر از نیمهٔ اول) در روز مسابقه',
          en: 'Execute a disciplined negative-split pacing plan on race day',
        },
      ],
      resources: [
        {
          title: { fa: 'مرکز دانش فدراسیون جهانی دوومیدانی', en: 'World Athletics Nutrition & Endurance Guides' },
          url: 'https://worldathletics.org/about-iaaf/documents/health-science',
          type: 'docs',
        },
      ],
      visual: 'training-zones',
    },
  ],
};
