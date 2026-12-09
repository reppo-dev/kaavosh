/**
 * Consumed by: src/data/sports/paths/index.ts → /domains/sports/paths/combat-grappling
 */
import type { LearningPath } from '../../schema';

export const combatGrapplingPath: LearningPath = {
  slug: 'combat-grappling',
  icon: 'swords',
  accent: 'indigo',
  title: {
    fa: 'کشتی، جودو، جوجیتسو و اصول ورزش‌های رزمی',
    en: 'Wrestling, Judo, BJJ & Combat Sports Fundamentals',
  },
  tagline: {
    fa: 'منطق تعادل، اهرم، فاصله و امتیازدهی را در رینگ، تشک کشتی و تاتامی مثل یک داور بفهمید.',
    en: 'Understand balance, leverage, range, and scoring across the ring, wrestling mat, and tatami.',
  },
  description: {
    fa: 'تماشای کشتی، جودو، جوجیتسو یا بوکس بدون دانستن مفهوم برهم‌زدن تعادل (کوزوشی)، دفاع اسپراول یا نبرد گارد شبیه تماشای شطرنج بدون دانستن حرکت مهره‌هاست. این مسیر تمام قواعد اصلی رزمی‌های المپیکی و ترکیبی را شفاف می‌کند.',
    en: 'Watching wrestling, judo, BJJ, or boxing without knowing kuzushi, sprawl defense, or guard battles is like watching chess without knowing how pieces move. Decode Olympic and modern combat sports step by step.',
  },
  level: 'beginner',
  totalDuration: { fa: '۶ تا ۸ هفته', en: '6–8 weeks' },
  roles: [
    { fa: 'علاقه‌مند و تحلیل‌گر ورزش‌های رزمی', en: 'Combat Sports Analyst & Fan' },
    { fa: 'هنرجوی تازه‌کار کشتی و گراپلینگ', en: 'Beginner Grappler & Wrestler' },
    { fa: 'داور و مربی پایهٔ رزمی', en: 'Grassroots Combat Official' },
  ],
  stages: [
    {
      id: 'combat-wrestling-olympic',
      title: {
        fa: '۱. کشتی آزاد و فرنگی: زیرگیری، اسپراول و سالتو',
        en: '1. Freestyle & Greco-Roman Wrestling: Takedowns, Sprawls & Throws',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'تفاوت بنیادین کشتی آزاد (استفاده از پاها) و فرنگی (ممنوعیت تماس زیر کمر) را می‌شناسید و می‌فهمید چرا دفاع اسپراول، بارانداز (Gut Wrench) و سالتو (Suplex) ستون‌های امتیازگیری روی تشک هستند.',
        en: 'Distinguish Freestyle (legs allowed) from Greco-Roman (upper body only), and see why single-leg takedowns, sprawl defense, gut wrenches, and 4-point suplexes decide championship bouts.',
      },
      topics: ['Single Leg Takedown', 'Sprawl', 'Gut Wrench', 'Suplex'],
      skills: [
        {
          fa: 'تشخیص تفاوت امتیازهای ۱، ۲، ۴ و ۵ امتیازی در قوانین اتحادیه جهانی کشتی',
          en: 'Read 1, 2, 4, and 5-point scoring sequences under UWW rules',
        },
        {
          fa: 'درک دلیل اجرای حالت پرتر (خاک) در کشتی فرنگی پس از اخطار کم‌کاری',
          en: 'Understand par terre penalties for passivity in Greco-Roman wrestling',
        },
      ],
      resources: [
        {
          title: { fa: 'قوانین رسمی اتحادیه جهانی کشتی (UWW)', en: 'United World Wrestling Official Rules' },
          url: 'https://uww.org/governance/regulations-wrestling',
          type: 'docs',
        },
      ],
      visual: 'fencing-priority',
    },
    {
      id: 'combat-judo-balance',
      title: {
        fa: '۲. جودو و سومو: هنر کوزوشی، ایپون و وازاری',
        en: '2. Judo & Sumo: Kuzushi, Ippon & Ring-Out Physics',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'در جودو قدرتِ خام بدون برهم‌زدن تعادل (کوزوشی) بی‌اثر است. تفاوت امتیاز کامل ایپون و نیم‌امتیاز وازاری، اخطارهای شیدو و قوانین سنتی دویو (Dohyo) در سومو را فرا می‌گیرید.',
        en: 'In judo, brute strength fails without off-balancing (kuzushi). Learn the four criteria for an instant-win Ippon, Waza-ari, Shido penalties, and Sumo’s lightning-fast dohyo bouts.',
      },
      topics: ['Kuzushi', 'Ippon', 'Waza-ari', 'Dohyo (Sumo)', 'Sambo'],
      skills: [
        {
          fa: 'تشخیص چهار شرط امتیاز ایپون: سرعت، قدرت، کنترل و فرود کامل روی پشت',
          en: 'Verify the four criteria of an Ippon: speed, force, control, and landing largely on the back',
        },
        {
          fa: 'مقایسهٔ قوانین جودو با سامبو (مجازبودن قفل پا در سامبوی ورزشی)',
          en: 'Compare judo rules with Sambo (where leg locks are legal)',
        },
      ],
      resources: [
        {
          title: { fa: 'آکادمی و قوانین فدراسیون جهانی جودو (IJF)', en: 'International Judo Federation Rules' },
          url: 'https://www.ijf.org/ijf/documents/21',
          type: 'docs',
        },
      ],
      visual: 'fencing-priority',
    },
    {
      id: 'combat-bjj-ground',
      title: {
        fa: '۳. جوجیتسو برزیلی (BJJ): سلسله‌مراتب پوزیشن و سابمیشن',
        en: '3. Brazilian Jiu-Jitsu: Positional Hierarchy & Submissions',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'جوجیتسو «شطرنج انسانی روی زمین» است. یاد می‌گیرید چرا گارد (Guard) تنها پوزیشنی است که نفرِ پایین می‌تواند حمله کند، و چطور اهرم‌های مفصلی مثل آرم‌بار و خفه‌کردن‌های خونی مثل Rear Naked Choke بدون زور زیاد حریف را تسلیم می‌کنند.',
        en: 'BJJ is human chess on the mat. Learn why the guard lets the bottom player attack, and how joint levers (armbar) and blood chokes (rear naked choke) neutralize size advantages.',
      },
      topics: ['Guard (BJJ)', 'Rear Naked Choke', 'Armbar', 'Ground and Pound'],
      skills: [
        {
          fa: 'ترتیب سلسله‌مراتب پوزیشن‌ها: گارد ← سایدکنترل ← مونت ← بک‌کنترل',
          en: 'Follow the positional ladder: guard → side control → mount → back control',
        },
        {
          fa: 'تفاوت خفه‌کردن خونی (فشار روی شریان گردن) با فشار روی نای و اهمیت ضربه‌زدن (Tap)',
          en: 'Understand blood choke mechanics and the safety etiquette of tapping early',
        },
      ],
      resources: [
        {
          title: { fa: 'کتابچهٔ قوانین فدراسیون جهانی جوجیتسو (IBJJF)', en: 'IBJJF Official Rule Book' },
          url: 'https://ibjjf.com/books-videos',
          type: 'docs',
        },
      ],
      visual: 'fencing-priority',
    },
    {
      id: 'combat-boxing-striking',
      title: {
        fa: '۴. بوکس، تکواندو و موی‌تای: فاصله، جب، گارد چپ و کلینچ',
        en: '4. Boxing, Taekwondo & Muay Thai: Distance, Jab, Southpaw & Clinch',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'در ورزش‌های ضربه‌ای، پاها قبل از دست‌ها می‌جنگند. نقش ضربهٔ جب در اندازه‌گیری فاصله، چالش تاکتیکی حریف چپ‌گارد (Southpaw)، ضدحمله با Slip، کلینچ موی‌تای و سیستم الکترونیکی ضربات تکواندو را یاد می‌گیرید.',
        en: 'Striking starts with footwork. Master the range-finding jab, the open-stance southpaw puzzle, slip-and-counter timing, Muay Thai clinch control, and electronic scoring in Taekwondo.',
      },
      topics: ['Jab', 'Slip and Counter', 'Southpaw', 'Clinch', 'Roundhouse Kick (Dollyo Chagi)'],
      skills: [
        {
          fa: 'خوانش نبرد پای جلو (Lead-Foot Battle) میان مبارز راست‌گارد و چپ‌گارد',
          en: 'Read the outside lead-foot battle between orthodox and southpaw fighters',
        },
        {
          fa: 'درک سیستم امتیازدهی ۱۰-۹ در بوکس و MMA در برابر امتیازدهی الکترونیکی تکواندو',
          en: 'Compare 10-point-must judging in boxing/MMA with electronic sensors in Taekwondo',
        },
      ],
      resources: [
        {
          title: { fa: 'قوانین رسمی فدراسیون جهانی تکواندو', en: 'World Taekwondo Competition Rules' },
          url: 'https://www.worldtaekwondo.org/rules-wt/rules.html',
          type: 'docs',
        },
      ],
      visual: 'training-zones',
    },
    {
      id: 'combat-forms-safety',
      title: {
        fa: '۵. هنرهای نمایشی (پومسه و تالو)، کلاس‌های وزنی و ایمنی',
        en: '5. Forms (Poomsae & Wushu Taolu), Weight Classes & Athlete Safety',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'همهٔ ورزش‌های رزمی مبارزهٔ تن‌به‌تن نیستند؛ رشته‌هایی مانند پومسهٔ تکواندو و تالوی ووشو بر دقت، انفجار حرکتی و تعادل داوری می‌شوند. همچنین اصول کاهش وزن ایمن و پروتکل ضربهٔ مغزی را می‌شناسید.',
        en: 'Not every martial discipline is full-contact sparring: Poomsae and Wushu Taolu are judged on precision, balance, and explosive form. You also learn weight-cut physiology and concussion protocols.',
      },
      topics: ['Poomsae', 'Wushu Taolu', 'Hydration (Sweat Rate)', 'Fair Play / Sportsmanship'],
      skills: [
        {
          fa: 'درک معیارهای داوری فرم‌های رزمی (دقت تکنیکی در برابر ارائه و ریتم)',
          en: 'Understand martial forms judging (technical accuracy vs presentation)',
        },
        {
          fa: 'شناخت خطرات کم‌آبی شدید در کاهش وزن و قوانین وزن‌کشی روز مسابقه',
          en: 'Recognize dehydration risks in rapid weight cuts and hydration testing',
        },
      ],
      resources: [
        {
          title: { fa: 'فدراسیون بین‌المللی ووشو (IWUF)', en: 'International Wushu Federation (IWUF)' },
          url: 'https://www.iwuf.org/',
          type: 'docs',
        },
      ],
      visual: 'training-zones',
    },
  ],
};
