/**
 * Consumed by: src/data/sports/paths/index.ts → /domains/sports/paths/precision-motorsport
 */
import type { LearningPath } from '../../schema';

export const precisionMotorsportPath: LearningPath = {
  slug: 'precision-motorsport',
  icon: 'gauge',
  accent: 'violet',
  title: {
    fa: 'شمشیربازی، تیراندازی، پنج‌گانه مدرن و استراتژی فرمول ۱',
    en: 'Fencing, Archery, Modern Pentathlon & F1 Race Craft',
  },
  tagline: {
    fa: 'دو دنیای دقت میلی‌متری و سرعت ۳۴۰ کیلومتری: حق تقدم شمشیربازی تا آندرکات و DRS فرمول ۱.',
    en: 'Millimeter precision meets 340 km/h chess: from fencing right-of-way to F1 undercuts and DRS.',
  },
  description: {
    fa: 'چرا در شمشیربازی هر دو چراغ روشن می‌شود اما فقط یک نفر امتیاز می‌گیرد؟ در پنج‌گانه مدرن لیزرران چیست؟ و چرا در فرمول ۱ رانندهٔ عقب‌تر با پیت‌استاپ زودتر (Undercut) از رقیب جلو می‌زند؟ همه را در این مسیر یاد می‌گیرید.',
    en: 'Why do both fencing lights turn on yet only one fencer scores? What is Laser-Run in Modern Pentathlon? How does an F1 Undercut leapfrog a faster rival in the pits? Master precision and motorsport strategy here.',
  },
  level: 'all',
  totalDuration: { fa: '۶ تا ۸ هفته', en: '6–8 weeks' },
  roles: [
    { fa: 'تحلیل‌گر استراتژی فرمول ۱', en: 'Formula 1 Strategy Fan & Analyst' },
    { fa: 'علاقه‌مند شمشیربازی و تیراندازی', en: 'Fencing & Precision Sports Enthusiast' },
    { fa: 'گزارشگر رشته‌های المپیکی', en: 'Olympic Sports Commentator' },
  ],
  stages: [
    {
      id: 'precision-fencing-weapons',
      title: {
        fa: '۱. شمشیربازی: تفاوت فلوره، اپه و سابر + قانون حق تقدم',
        en: '1. Fencing: Foil vs Épée vs Sabre & Right of Way',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'شمشیربازی سه اسلحه با سه منطق کاملاً متفاوت دارد: فلوره (بالاتنه، نوک شمشیر، حق تقدم)، سابر (بالای کمر، ضربه و نوک، حق تقدم برق‌آسا) و اپه (کل بدن، بدون حق تقدم، امتیاز هم‌زمان).',
        en: 'Fencing is really three distinct sports: Foil (torso, point only, priority), Sabre (waist up, cuts & thrusts, lightning priority), and Épée (whole body, no priority, double touches allowed).',
      },
      topics: ['Foil (Fencing)', 'Épée (Fencing)', 'Sabre (Fencing)', 'Right of Way', 'Parry-Riposte', 'Piste'],
      skills: [
        {
          fa: 'خواندن چراغ‌های پیست شمشیربازی (سبز، قرمز و سفیدِ خارج از هدف در فلوره)',
          en: 'Read fencing scoring lights (green, red, and white off-target lights in Foil)',
        },
        {
          fa: 'تشخیص دفاع و پاسخ (Parry-Riposte) برای گرفتن حق تقدم از مهاجم',
          en: 'Spot a Parry-Riposte transferring Right of Way from attacker to defender',
        },
      ],
      resources: [
        {
          title: { fa: 'قوانین رسمی فدراسیون جهانی شمشیربازی (FIE)', en: 'International Fencing Federation (FIE) Rules' },
          url: 'https://fie.org/fie/documents/rules',
          type: 'docs',
        },
      ],
      visual: 'fencing-priority',
    },
    {
      id: 'precision-archery-golf-pentathlon',
      title: {
        fa: '۲. تیراندازی با کمان، گلف و پنج‌گانه مدرن (Laser-Run)',
        en: '2. Archery, Golf & Modern Pentathlon (Laser-Run)',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'تفاوت کمان ریکرو المپیکی و کامپوند قرقره‌ای، اهمیت نقطهٔ لنگر (Anchor Point)، سیستم Par و Handicap در گلف (چطور مبتدی و حرفه‌ای عادلانه رقابت می‌کنند) و ساختار جدید پنج‌گانه مدرن با مسابقه مانع و لیزرران.',
        en: 'Compare Olympic Recurve vs Compound bows, learn how Golf’s Handicap system levels competition between beginners and pros, and follow Modern Pentathlon’s dramatic Laser-Run finale.',
      },
      topics: ['Recurve Bow', 'Compound Bow', 'Anchor Point', 'Modern Pentathlon', 'Laser-Run', 'Handicap'],
      skills: [
        {
          fa: 'درک امتیازدهی ست‌ها در تیراندازی با کمان حذفی (۲ امتیاز هر ست، رسیدن به ۶)',
          en: 'Follow Olympic archery matchplay set scoring (2 points per set, first to 6)',
        },
        {
          fa: 'شناخت پنج مادهٔ پنج‌گانه مدرن (شمشیربازی، شنا، مانع جدید، تیراندازی لیزری و دو)',
          en: 'List the five Modern Pentathlon disciplines including the new Obstacle discipline and Laser-Run',
        },
      ],
      resources: [
        {
          title: { fa: 'فدراسیون جهانی تیراندازی با کمان (World Archery)', en: 'World Archery Rules & Learning' },
          url: 'https://www.worldarchery.sport/',
          type: 'docs',
        },
        {
          title: { fa: 'اتحادیه جهانی پنج‌گانه مدرن (UIPM)', en: 'UIPM Modern Pentathlon Guide' },
          url: 'https://www.uipmworld.org/',
          type: 'docs',
        },
      ],
      visual: 'fencing-priority',
    },
    {
      id: 'f1-aero-driving',
      title: {
        fa: '۳. آیرودینامیک فرمول ۱: داون‌فورس، هوای کثیف و DRS',
        en: '3. Formula 1 Aerodynamics: Downforce, Dirty Air & DRS',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'خودروی فرمول ۱ شبیه بال وارونهٔ هواپیماست که به‌جای پرواز، خود را به آسفالت می‌چسباند! می‌فهمید چرا هوای کثیف (Dirty Air) سبقت‌گرفتن را سخت می‌کند، چطور DRS در فاصلهٔ زیر ۱ ثانیه کمک می‌کند و نیروی ۵G در پیچ‌ها چیست.',
        en: 'An F1 car is an upside-down airplane wing glued to asphalt. Understand why dirty air ruins cornering grip behind a rival, how the 1-second DRS flap restores overtaking, and what 5G braking feels like.',
      },
      topics: ['Downforce', 'Dirty Air', 'DRS (Drag Reduction System)', 'Slipstream', 'Porpoising', 'G-Force'],
      skills: [
        {
          fa: 'درک قانون خط تشخیص DRS (فاصلهٔ کمتر از ۱.۰ ثانیه) و تأثیر اسلیپ‌استریم در مسیر مستقیم',
          en: 'Explain the 1.0-second DRS detection rule and slipstream tow on long straights',
        },
        {
          fa: 'تشخیص نقطهٔ Apex، شیکین و دلیل پدیدهٔ پورپوئیزینگ در خودروهای اثر زمین',
          en: 'Identify corner apexes, chicanes, and ground-effect porpoising',
        },
      ],
      resources: [
        {
          title: { fa: 'مقررات فنی و ورزشی FIA', en: 'FIA Formula 1 Sporting & Technical Regulations' },
          url: 'https://www.fia.com/regulations',
          type: 'docs',
        },
      ],
      visual: 'f1-undercut-drs',
    },
    {
      id: 'f1-tires-pit-strategy',
      title: {
        fa: '۴. استراتژی پیت‌استاپ و لاستیک: آندرکات، اوورکات و Graining',
        en: '4. Tire & Pit Strategy: Undercut, Overcut & Graining',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'بسیاری از گرندپری‌ها روی آسفالت نه، بلکه روی دیوار پیت (Pit Wall) برده می‌شوند. یاد می‌گیرید چطور پیت‌استاپ زودتر (Undercut) با لاستیک تازه، اختلاف ۲ ثانیه‌ای را در یک دور می‌بلعد و چه زمانی Overcut برنده است.',
        en: 'Half of F1 races are won on the pit wall. Learn how an early Undercut on fresh rubber erases a 2-second gap in a single out-lap, when an Overcut beats it, and how tire graining ruins pace.',
      },
      topics: ['Undercut (F1)', 'Overcut (F1)', 'Graining', 'Box Box', 'Safety Car (VSC)'],
      skills: [
        {
          fa: 'تشخیص پنجرهٔ پیت (Pit Window) و مزیت پیت‌استاپ ارزان زیر خودروی ایمنی مجازی (VSC)',
          en: 'Calculate a “cheap pit stop” window under a Safety Car or Virtual Safety Car (VSC)',
        },
        {
          fa: 'تفکیک سه ترکیب لاستیک مسابقه (نرم، متوسط، سخت) و الزام استفاده از دو ترکیب در مسابقه خشک',
          en: 'Explain Soft/Medium/Hard compounds and the mandatory two-compound dry-race rule',
        },
      ],
      resources: [
        {
          title: { fa: 'راهنمای رسمی فرمول ۱ برای تازه‌واردان', en: 'Formula 1 Official Beginner’s Guide' },
          url: 'https://www.formula1.com/',
          type: 'docs',
        },
      ],
      visual: 'f1-undercut-drs',
    },
    {
      id: 'f1-weekend-reading',
      title: {
        fa: '۵. خوانش کامل آخرهفتهٔ مسابقه: تعیین خط، تله‌متری و استوارت‌ها',
        en: '5. Reading a Full Race Weekend: Qualifying, Telemetry & Stewards',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'ساختار Q1 تا Q3، ارزش پول‌پوزیشن در پیست‌های خیابانی مثل موناکو در برابر پیست‌های پرسبقت مثل مونزا، خواندن شکاف‌های زمانی (Interval در برابر Leader) و قوانین محدودیت پیست (Track Limits).',
        en: 'Decode Q1–Q3 knockout qualifying, why Pole Position matters hugely at Monaco vs Monza, live timing towers (Interval vs Leader), and stewards’ track-limits penalties.',
      },
      topics: ['Pole Position', 'Apex', 'Chicane', 'Photo Finish'],
      skills: [
        {
          fa: 'خوانش ستون تایمینگ زنده و تشخیص اینکه چه راننده‌ای در حال مدیریت لاستیک است',
          en: 'Read live timing towers to spot tire management vs push laps',
        },
        {
          fa: 'تفسیر پنالتی‌های ۵ و ۱۰ ثانیه‌ای و قانون «رهاکردن فضای یک خودرو» هنگام سبقت',
          en: 'Interpret 5s/10s time penalties and racing-room rules during wheel-to-wheel overtakes',
        },
      ],
      resources: [
        {
          title: { fa: 'مرکز داده‌ها و گزارش‌های FIA', en: 'FIA Timing & Event Documents' },
          url: 'https://www.fia.com/events/fia-formula-one-world-championship/season-2025/formula-one',
          type: 'docs',
        },
      ],
      visual: 'f1-undercut-drs',
    },
  ],
};
