/**
 * Consumed by: src/data/sports/paths/index.ts → /domains/sports/paths/lesser-known-sports
 */
import type { LearningPath } from '../../schema';

export const lesserKnownSportsPath: LearningPath = {
  slug: 'lesser-known-sports',
  icon: 'compass',
  accent: 'lime',
  title: {
    fa: 'راهنمای جامع ورزش‌های خاص، المپیکی جدید و کمترشناخته‌شده',
    en: 'Explorer’s Guide to Lesser-Known, New Olympic & ARISF Sports',
  },
  tagline: {
    fa: 'از سنگ‌نوردی و جهت‌یابی در جنگل تا کبدی، سپک‌تاکرا، کرفبال، های‌آلای و هاکی زیر آب!',
    en: 'From sport climbing and forest orienteering to Kabaddi, Sepak Takraw, Korfball, Jai Alai & Underwater Hockey!',
  },
  description: {
    fa: 'دنیای ورزش بسیار بزرگ‌تر از فوتبال و بسکتبال است. این مسیر اختصاصی شما را با ده‌ها رشتهٔ شگفت‌انگیز که در بازی‌های جهانی (World Games)، فهرست ARISF و المپیک‌های جدید می‌درخشند آشنا می‌کند تا در هر جمعی زبانِ آن‌ها را بلد باشید.',
    en: 'The sports universe reaches far beyond mainstream broadcasts. This signature Kaavosh path unlocks thrilling World Games, ARISF, and newer Olympic sports so you can speak their language anywhere.',
  },
  level: 'all',
  totalDuration: { fa: '۵ تا ۷ هفته', en: '5–7 weeks' },
  roles: [
    { fa: 'کاوشگر رشته‌های خاص و جهانی', en: 'World Sports Explorer' },
    { fa: 'روزنامه‌نگار و تولیدکننده محتوای ورزشی', en: 'Sports Journalist & Creator' },
    { fa: 'ورزشکار ماجراجو و چندرشته‌ای', en: 'Multi-Sport Adventurer' },
  ],
  stages: [
    {
      id: 'niche-climbing-grades',
      title: {
        fa: '۱. سنگ‌نوردی ورزشی: بولدرینگ، سرطناب، درجات V و سیستم انرژی',
        en: '1. Sport Climbing: Bouldering, Lead, V-Grades & Energy Systems',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'سنگ‌نوردی یکی از جذاب‌ترین رشته‌های جدید المپیک است. تفاوت بولدرینگ (دیوار کوتاه، تشک و حل معما بدون طناب)، سرطناب (استقامت روی دیوار ۱۵ متری و کلیپ‌زدن) و سرعت را در کنار اصطلاحات Crux، Flash، Onsight و Dyno یاد می‌گیرید.',
        en: 'Sport climbing took the Olympics by storm. Learn Bouldering (short rope-free puzzles on V-grades), Lead (15 m endurance clipping quickdraws), Speed, and insider lingo like Crux, Onsight, Flash, and Dyno.',
      },
      topics: ['Bouldering (V-Scale)', 'Lead Climbing (Clip)', 'Crux', 'Flash vs Onsight', 'Dyno (Climbing)'],
      skills: [
        {
          fa: 'تفاوت Onsight (صعود در تلاش اول بدون دیدن فیلم) با Flash (با دیدن راهنما/بتا)',
          en: 'Distinguish an Onsight send (zero prior beta) from a Flash send',
        },
        {
          fa: 'خوانش درجه‌بندی بولدرینگ (V0 تا V17) و سیستم فرانسوی سرطناب (5a تا 9c)',
          en: 'Read V-scale bouldering grades and French sport-climbing grades',
        },
      ],
      resources: [
        {
          title: { fa: 'فدراسیون جهانی سنگ‌نوردی ورزشی (IFSC)', en: 'International Federation of Sport Climbing (IFSC)' },
          url: 'https://www.ifsc-climbing.org/',
          type: 'docs',
        },
      ],
      visual: 'climbing-grades-energy',
    },
    {
      id: 'niche-orienteering-navigation',
      title: {
        fa: '۲. جهت‌یابی ورزشی (Orienteering): دویدن و نقشه‌خوانی در جنگل',
        en: '2. Orienteering: High-Speed Map & Compass Racing in the Wild',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'در جهت‌یابی، سریع‌ترین دونده لزوماً برنده نیست؛ کسی برنده است که با نقشهٔ توپوگرافی، قطب‌نما و انتخاب «نقطهٔ حمله» (Attack Point) پرچم‌های کنترلی نارنجی‌سفید را در کوتاه‌ترین زمان پیدا کند.',
        en: 'In orienteering, the fastest runner often loses to the sharpest navigator. Learn topographic map symbols, compass bearings, thumbing the map, and choosing clean Attack Points to punch every control flag.',
      },
      topics: ['Orienteering (Control Flag)', 'Attack Point'],
      skills: [
        {
          fa: 'انتخاب نقطهٔ حملهٔ مطمئن (تقاطع مسیر یا صخرهٔ شاخص) پیش از ورود به منطقهٔ پرچم',
          en: 'Pick a clear Attack Point before diving into fine terrain for a control flag',
        },
        {
          fa: 'درک مفهوم «شست روی نقشه» و تفکیک خطوط تراز (پستی و بلندی زمین)',
          en: 'Read contour lines and use map-thumbing to stay oriented at running speed',
        },
      ],
      resources: [
        {
          title: { fa: 'فدراسیون بین‌المللی جهت‌یابی (IOF)', en: 'International Orienteering Federation (IOF)' },
          url: 'https://orienteering.sport/',
          type: 'docs',
        },
      ],
      visual: 'climbing-grades-energy',
    },
    {
      id: 'niche-asian-heritage',
      title: {
        fa: '۳. شگفتی‌های آسیا و جهان: کبدی، سپک‌تاکرا و های‌آلای',
        en: '3. Global Thrills: Kabaddi, Sepak Takraw & Jai Alai',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'سپک‌تاکرا شبیه والیبال آکروباتیک با پا و توپ حصیری است، کبدی نبرد نفس‌گیر لمس و فرار با زمزمهٔ بدون نفس (Cant) است و پلوتا باسکا (های‌آلای) با توپ ۳۰۰ کیلومتر بر ساعتی سریع‌ترین ورزش توپی جهان محسوب می‌شود.',
        en: 'Sepak Takraw is acrobatic kick-volleyball, Kabaddi is breath-holding tag-meets-wrestling with a continuous Cant, and Basque Jai Alai launches balls over 300 km/h from woven baskets.',
      },
      topics: ['Kabaddi (Cant)', 'Sepak Takraw', 'Pelota Vasca (Jai Alai)', 'Padel (Glass Wall)'],
      skills: [
        {
          fa: 'درک قانون Cant (تکرار مداوم کلمهٔ کبدی بدون نفس‌کشیدن) و امتیاز Super Tackle',
          en: 'Understand the breathless Kabaddi Cant rule and 2-point Super Tackles',
        },
        {
          fa: 'آشنایی با ریشه‌های فرهنگی و قوانین پایهٔ سپک‌تاکرا و پلوتا باسکا',
          en: 'Explain the court, ball, and scoring of Sepak Takraw and Pelota Vasca',
        },
      ],
      resources: [
        {
          title: { fa: 'انجمن بازی‌های جهانی (IWGA — The World Games)', en: 'International World Games Association (IWGA)' },
          url: 'https://www.theworldgames.org/sports',
          type: 'docs',
        },
      ],
      visual: 'climbing-grades-energy',
    },
    {
      id: 'niche-team-innovation',
      title: {
        fa: '۴. ورزش‌های تیمی خلاقانه: کرفبال، آلتیمیت فریزبی، لاکراس و هاکی زیر آب',
        en: '4. Inventive Team Sports: Korfball, Ultimate, Lacrosse & Underwater Hockey',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'کرفبال تنها ورزش تیمی کاملاً مختلطِ رسمی جهان است؛ آلتیمیت فریزبی حتی در جام جهانی بدون داور و با «روح بازی» اداره می‌شود؛ و در هاکی زیر آب (اکتوپوش) بازیکنان با اسنورکل و فین در کف استخر پک سربی را به گل می‌رسانند!',
        en: 'Korfball is the world’s flagship mixed-gender team sport; Ultimate Frisbee self-officiates at World Championships via Spirit of the Game; and Underwater Hockey battles on the bottom of a pool on held breath!',
      },
      topics: ['Korfball', 'Ultimate Frisbee (Spirit of the Game)', 'Disc Golf (Hyzer)', 'Lacrosse (Cradling)', 'Underwater Hockey (Octopush)', 'Floorball'],
      skills: [
        {
          fa: 'توضیح قانون یارگیری هم‌جنس و ممنوعیت شوت در حالت دفاع‌شده در کرفبال',
          en: 'Explain Korfball’s same-gender marking and defended-shot rule',
        },
        {
          fa: 'درک نقش «روح بازی» در آلتیمیت، حرکت Cradling در لاکراس و چرخش Hyzer در دیسک‌گلف',
          en: 'Describe Spirit of the Game in Ultimate, cradling in Lacrosse, and Hyzer angles in Disc Golf',
        },
      ],
      resources: [
        {
          title: { fa: 'فدراسیون جهانی کرفبال (IKF)', en: 'International Korfball Federation (IKF)' },
          url: 'https://korfball.sport/',
          type: 'docs',
        },
        {
          title: { fa: 'فدراسیون جهانی دیسک پرنده (WFDF)', en: 'World Flying Disc Federation (WFDF)' },
          url: 'https://wfdf.sport/',
          type: 'docs',
        },
      ],
      visual: 'curling-house-hammer',
    },
    {
      id: 'niche-equestrian-mind-heritage',
      title: {
        fa: '۵. سوارکاری، چوگان، طناب‌کشی و ورزش‌های فکری (شطرنج و بریج)',
        en: '5. Equestrian, Polo, Tug of War & Mind Sports (Chess & Bridge)',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'از اصالت ایرانیِ چوگان و سه‌گانهٔ سوارکاری (Eventing و درساژ) تا رشتهٔ کهن المپیکی طناب‌کشی و ورزش‌های فکری شناخته‌شده در IOC مانند شطرنج (سیستم Elo) و بریج تکراری (حذف کامل شانس در ورق).',
        en: 'From ancient Persian Polo and Olympic Equestrian Eventing/Dressage to Tug of War (an original Olympic sport!) and IOC-recognized mind sports: Chess Elo ratings and luck-free Duplicate Bridge.',
      },
      topics: ['Dressage', 'Eventing', 'Polo (Chukka)', 'Chop', 'Tug of War', 'Elo Rating', 'Duplicate Bridge'],
      skills: [
        {
          fa: 'درک چگونگی حذف عنصر شانس در بریج تکراری (Duplicate Bridge) و محاسبهٔ ریتینگ Elo',
          en: 'Explain how Duplicate Bridge eliminates card luck and how Elo rating tracks skill',
        },
        {
          fa: 'شناخت ساختار چوکاها در چوگان، سه مادهٔ اونتینگ سوارکاری و تاکتیک طناب‌کشی حرفه‌ای',
          en: 'Identify Polo chukkas, Eventing’s three phases, and technical Tug of War strategy',
        },
      ],
      resources: [
        {
          title: { fa: 'فدراسیون بین‌المللی سوارکاری (FEI)', en: 'Fédération Équestre Internationale (FEI)' },
          url: 'https://www.fei.org/',
          type: 'docs',
        },
        {
          title: { fa: 'فدراسیون جهانی شطرنج (FIDE)', en: 'International Chess Federation (FIDE)' },
          url: 'https://www.fide.com/',
          type: 'docs',
        },
      ],
      visual: 'climbing-grades-energy',
    },
  ],
};
