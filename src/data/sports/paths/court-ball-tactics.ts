/**
 * Consumed by: src/data/sports/paths/index.ts → /domains/sports/paths/court-ball-tactics
 */
import type { LearningPath } from '../../schema';

export const courtBallTacticsPath: LearningPath = {
  slug: 'court-ball-tactics',
  icon: 'target',
  accent: 'amber',
  title: {
    fa: 'هوش بازی در بسکتبال، والیبال و ورزش‌های راکتی',
    en: 'Game IQ in Basketball, Volleyball & Racquet Sports',
  },
  tagline: {
    fa: 'از پیک‌اند‌رول و دفاع سوئیچ تا پایپ والیبال، سرویس‌های تنیس و کنترل نقطهٔ T در اسکواش.',
    en: 'From basketball pick-and-roll reads to volleyball pipe attacks, tennis spin geometry, and squash T-control.',
  },
  description: {
    fa: 'ورزش‌های سالنی و راکتی سرعت تصمیم‌گیری فوق‌العاده‌ای دارند. در این مسیر زبان مشترکِ تاکتیک‌های زمین‌های کوچک را می‌آموزید: چطور بسکتبال، والیبال، هندبال، تنیس، بدمینتون، اسکواش و پدل با هندسه و زمان‌بندی بازی می‌کنند.',
    en: 'Court sports happen in split seconds. Learn the shared geometric grammar behind basketball, volleyball, handball, tennis, badminton, squash, and padel so every rally suddenly makes sense.',
  },
  level: 'beginner',
  totalDuration: { fa: '۶ تا ۸ هفته', en: '6–8 weeks' },
  roles: [
    { fa: 'تماشاگر حرفه‌ای ورزش‌های سالنی', en: 'Analytical Court-Sports Fan' },
    { fa: 'بازیکن باشگاهی و دانشگاهی', en: 'Club & Collegiate Athlete' },
    { fa: 'مربی ورزش‌های راکتی و توپی', en: 'Court Sports Coach' },
  ],
  stages: [
    {
      id: 'court-basketball-pnr',
      title: {
        fa: '۱. بسکتبال مدرن: پیک‌اند‌رول، اسپیسینگ و واکنش دفاع',
        en: '1. Modern Basketball: Pick-and-Roll, Spacing & Defensive Coverages',
      },
      duration: { fa: '۲ هفته', en: '2 weeks' },
      summary: {
        fa: 'پیک‌اند‌رول (اسکرین و حرکت به سبد) قلب تپندهٔ بسکتبال مدرن است. یاد می‌گیرید صاحب توپ در نیم‌ثانیه چطور دفاعِ Drop، Switch یا Hedge را می‌خواند و چرا شات‌کلاک ۲۴ ثانیه‌ای ریتم کل بازی را می‌سازد.',
        en: 'The pick-and-roll is the heartbeat of modern basketball. Learn how ball-handlers read Drop, Switch, and Hedge coverages in half a second, and how the 24-second shot clock dictates tempo.',
      },
      topics: ['Pick and Roll', 'Switch Defense', 'Zone Defense', 'Shot Clock', 'Eurostep'],
      skills: [
        {
          fa: 'تشخیص واکنش دفاع در پیک‌اند‌رول (Drop در برابر Switch) هنگام تماشای بازی',
          en: 'Read Drop vs Switch pick-and-roll coverages live during a game',
        },
        {
          fa: 'درک تفاوت دفاع نفر به نفر و دفاع منطقه‌ای ۲-۳ در برابر تیم‌های شوت‌زن',
          en: 'Understand man-to-man vs 2-3 zone defense trade-offs against 3-point shooters',
        },
      ],
      resources: [
        {
          title: { fa: 'کتابخانهٔ مربیگری فدراسیون جهانی بسکتبال (FIBA)', en: 'FIBA World Association of Basketball Coaches' },
          url: 'https://wabc.fiba.com/',
          type: 'docs',
        },
      ],
      visual: 'basketball-pick-roll',
    },
    {
      id: 'court-volleyball-system',
      title: {
        fa: '۲. والیبال پیشرفته: چرخش، لیبرو و حملهٔ پایپ',
        en: '2. Modern Volleyball: Rotations, Libero & the Pipe Attack',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'در والیبال هر شش بازیکن می‌چرخند اما نقش‌های تخصصی‌شان حفظ می‌شود. می‌فهمید چطور پاسور با ترکیب حملهٔ سرعتی (Quick Set) و حملهٔ خط عقب (Pipe)، مدافعان روی تور حریف را دوپاره می‌کند.',
        en: 'Volleyball players rotate around the court yet specialize by role. See how setters pair middle quick sets with back-row pipe attacks to freeze opposing blockers, anchored by the libero.',
      },
      topics: ['Libero', 'Pipe Attack', 'Quick Set', 'Float Serve'],
      skills: [
        {
          fa: 'درک قوانین اختصاصی لیبرو (عدم حمله بالای تور و پیراهن متفاوت)',
          en: 'Explain the libero’s special substitution and attack-line rules',
        },
        {
          fa: 'دلیل نوسان غیرقابل‌پیش‌بینی سرویس موجی (Float Serve) در هوا',
          en: 'Understand the aerodynamics behind an unpredictable float serve',
        },
      ],
      resources: [
        {
          title: { fa: 'قوانین رسمی فدراسیون جهانی والیبال (FIVB)', en: 'FIVB Official Volleyball Rules' },
          url: 'https://www.fivb.com/volleyball/the-game/official-volleyball-rules/',
          type: 'docs',
        },
      ],
      visual: 'basketball-pick-roll',
    },
    {
      id: 'court-handball-rugby',
      title: {
        fa: '۳. هندبال و راگبی: فست‌بریک، بازی منفعل و اسکرام',
        en: '3. Handball & Rugby: Fast Breaks, Passive Play & Scrums',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'هندبال یکی از سریع‌ترین ورزش‌های تیمی جهان است که در آن قانون «بازی منفعل» اجازهٔ وقت‌کشی نمی‌دهد. همچنین در کنار آن با منطق منحصربه‌فرد راگبی (پاس فقط رو به عقب، راک، مال و اسکرام) آشنا می‌شوید.',
        en: 'Handball enforces relentless tempo with its passive-play warning and Kempa aerial finishes. Alongside it, decode rugby’s counter-intuitive rules: backward passes, rucks, mauls, and scrums.',
      },
      topics: ['Fast Break', 'Kempa Trick', 'Passive Play', 'Scrum', 'Try', 'Ruck'],
      skills: [
        {
          fa: 'تشخیص علامت دست داور برای بازی منفعل (حداکثر ۴ پاس باقی‌مانده) در هندبال',
          en: 'Spot the referee’s raised-arm passive play warning in handball',
        },
        {
          fa: 'تفکیک راک (توپ روی زمین) از مال (توپ در دست) در مسابقات راگبی',
          en: 'Distinguish a rugby ruck (ball on ground) from a maul (ball held upright)',
        },
      ],
      resources: [
        {
          title: { fa: 'قوانین رسمی فدراسیون جهانی هندبال (IHF)', en: 'IHF Rules of the Game' },
          url: 'https://www.ihf.info/regulations-documents/rules-of-the-game',
          type: 'docs',
        },
        {
          title: { fa: 'گذرنامهٔ قوانین راگبی جهانی (World Rugby)', en: 'World Rugby Laws Passport' },
          url: 'https://passport.world.rugby/laws-of-the-game/',
          type: 'interactive',
        },
      ],
      visual: 'basketball-pick-roll',
    },
    {
      id: 'court-tennis-badminton',
      title: {
        fa: '۴. تنیس و بدمینتون: امتیازدهی، چرخش توپ و هندسهٔ رالی',
        en: '4. Tennis & Badminton: Scoring, Spin Physics & Rally Geometry',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'از چرایی اعداد ۱۵-۳۰-۴۰ و Deuce تا اثر مگنوس در تاپ‌اسپین و اسلایس: یاد می‌گیرید چطور بازیکنان تنیس با کم‌کردن خطای غیرمجبور (Unforced Error) و بدمینتون‌بازان با ترکیب Clear و Jump Smash رالی را مدیریت می‌کنند.',
        en: 'From 15-30-40 and Deuce to Magnus-effect topspin and slice: learn how tennis players manage unforced errors and how badminton rallies stretch opponents with deep clears and jump smashes.',
      },
      topics: ['Deuce', 'Break Point', 'Topspin', 'Slice', 'Unforced Error', 'Jump Smash'],
      skills: [
        {
          fa: 'تحلیل اهمیت برک‌پوینت و تفاوت بازی روی خاک رس، چمن و هاردکورت',
          en: 'Analyze break-point leverage and how clay, grass, and hard courts alter bounce',
        },
        {
          fa: 'تفسیر خطای غیرمجبور در آمار مسابقه و نقش Hawk-Eye در قضاوت خطوط',
          en: 'Read unforced error stats and understand Hawk-Eye line-calling precision',
        },
      ],
      resources: [
        {
          title: { fa: 'قوانین رسمی فدراسیون جهانی تنیس (ITF)', en: 'ITF Official Rules of Tennis' },
          url: 'https://www.itftennis.com/en/about-us/governance/rules-and-regulations/',
          type: 'docs',
        },
        {
          title: { fa: 'منابع آموزشی فدراسیون جهانی بدمینتون (BWF)', en: 'BWF Shuttle Time Coaching' },
          url: 'https://bwfshuttletime.com/',
          type: 'course',
        },
      ],
      visual: 'basketball-pick-roll',
    },
    {
      id: 'court-squash-padel-tt',
      title: {
        fa: '۵. اسکواش، پدل و تنیس روی میز: بازی با دیوار و اسپین',
        en: '5. Squash, Padel & Table Tennis: Wall Geometry & Spin Mastery',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'در اسکواش و پدل، دیوارها دشمن نیستند بلکه بخشی از زمین‌اند! با مرکز کنترل T و ضربهٔ Boast در اسکواش، باندخا و ویبورا در پدل، و لوپ‌درایو در تنیس روی میز آشنا می‌شوید.',
        en: 'In squash and padel, the walls are your allies. Master T-control and boast angles in squash, the defensive bandeja and vibora in padel, and explosive loop drives in table tennis.',
      },
      topics: ['The T (Squash)', 'Boast', 'Nick Shot', 'Bandeja', 'Vibora', 'Loop Drive'],
      skills: [
        {
          fa: 'درک دلیل بازگشت فوری بازیکن اسکواش به نقطهٔ T پس از هر ضربه',
          en: 'Explain why squash players fight relentlessly to own the T',
        },
        {
          fa: 'تفکیک باندخا (کنترلی) و ویبورا (تهاجمی و چرخشی) برای حفظ موقعیت روی تور در پدل',
          en: 'Contrast padel’s bandeja vs vibora to keep control of the net',
        },
      ],
      resources: [
        {
          title: { fa: 'قوانین فدراسیون جهانی اسکواش (WSF)', en: 'World Squash Federation Rules' },
          url: 'https://www.worldsquash.org/rules-of-squash/',
          type: 'docs',
        },
        {
          title: { fa: 'فدراسیون بین‌المللی پدل (FIP)', en: 'International Padel Federation (FIP)' },
          url: 'https://www.padelfip.com/',
          type: 'docs',
        },
      ],
      visual: 'basketball-pick-roll',
    },
  ],
};
