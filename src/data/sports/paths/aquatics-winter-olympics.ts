/**
 * Consumed by: src/data/sports/paths/index.ts → /domains/sports/paths/aquatics-winter-olympics
 */
import type { LearningPath } from '../../schema';

export const aquaticsWinterPath: LearningPath = {
  slug: 'aquatics-winter-olympics',
  icon: 'snowflake',
  accent: 'sky',
  title: {
    fa: 'شنا، ورزش‌های آبی و دنیای المپیک زمستانی',
    en: 'Swimming, Aquatics & the Winter Olympics Atlas',
  },
  tagline: {
    fa: 'از استریم‌لاین و غواصی آزاد تا شطرنج روی یخ (کرلینگ)، بیاتلون و پرش‌های چهارگانهٔ اسکیت نمایشی.',
    en: 'From swimming streamlines and freediving to curling chess on ice, biathlon, and figure skating quads.',
  },
  description: {
    fa: 'بسیاری از تماشاگران هنگام المپیک زمستانی یا مسابقات آبی نمی‌دانند چرا ورزشکاران کرلینگ یخ را جارو می‌کشند، در بیاتلون ضربان قلب چطور با تیراندازی کنار می‌آید یا شناگران چرا زیر آب دلفین می‌زنند. این مسیر همه را رمزگشایی می‌کند.',
    en: 'Unlock the hidden physics of water and ice sports: why curling sweepers melt microscopic ice films, how biathletes shoot between heartbeats, and why underwater dolphin kicks beat surface swimming.',
  },
  level: 'beginner',
  totalDuration: { fa: '۶ تا ۸ هفته', en: '6–8 weeks' },
  roles: [
    { fa: 'شناگر و علاقه‌مند ورزش‌های آبی', en: 'Swimmer & Aquatics Enthusiast' },
    { fa: 'تماشاگر آگاه المپیک زمستانی', en: 'Informed Winter Olympics Viewer' },
    { fa: 'پژوهشگر علوم حرکتی آب و یخ', en: 'Water & Ice Movement Learner' },
  ],
  stages: [
    {
      id: 'aquatics-swimming-hydro',
      title: {
        fa: '۱. هیدرودینامیک شنا: استریم‌لاین، فلیپ‌تِرن و دلفین زیر آب',
        en: '1. Swimming Hydrodynamics: Streamline, Flip Turns & Underwater Kicks',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'چگالی آب حدود ۸۰۰ برابر هواست؛ پس در شنا کاهش مقاومت آب مهم‌تر از افزایش زور بازوست. با فاز گرفتن آب (Catch)، محدودیت ۱۵ متری دلفین زیر آب و ترتیب چهار شنای مختلط انفرادی (IM) آشنا می‌شوید.',
        en: 'Water is ~800x denser than air, so cutting drag beats thrashing harder. Master the high-elbow catch, the 15-meter underwater dolphin kick limit, flip turns, and the 4-stroke Individual Medley order.',
      },
      topics: ['Streamline', 'Flip Turn', 'Dolphin Kick', 'Catch Phase', 'Individual Medley'],
      skills: [
        {
          fa: 'تشخیص ترتیب رسمی مختلط انفرادی: پروانه ← کرال پشت ← قورباغه ← کرال سینه',
          en: 'Recall the official IM stroke order: Butterfly → Backstroke → Breaststroke → Freestyle',
        },
        {
          fa: 'درک دلیل قانون ۱۵ متر زیر آب پس از استارت و چرخش‌ها',
          en: 'Explain why World Aquatics caps underwater kicks at 15 meters off each wall',
        },
      ],
      resources: [
        {
          title: { fa: 'قوانین رسمی فدراسیون جهانی ورزش‌های آبی (World Aquatics)', en: 'World Aquatics Competition Regulations' },
          url: 'https://www.worldaquatics.com/rules/competition-regulations',
          type: 'docs',
        },
      ],
      visual: 'training-zones',
    },
    {
      id: 'aquatics-rowing-sailing-apnea',
      title: {
        fa: '۲. واترپلو، قایقرانی، بادبانی و غواصی آزاد (آپنه)',
        en: '2. Water Polo, Rowing, Sailing & Freediving (Apnea)',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'از پا زدن تخم‌مرغی (Eggbeater) در واترپلو و فرماندهی سکاندار (Coxswain) در روئینگ تا حرکت زیگزاگ قایق بادبانی در خلاف جهت باد (Tacking) و رفلکس غواصی پستانداران در آپنه.',
        en: 'From water polo’s eggbeater kick and rowing’s coxswain to sailing upwind via tacking and the mammalian dive reflex that lowers heart rate during breath-hold freediving.',
      },
      topics: ['Eggbeater Kick', 'Coxswain', 'Sculling', 'Tacking', 'Mammalian Dive Reflex', 'Equalization'],
      skills: [
        {
          fa: 'تفکیک روئینگ اسکال (دو پارو) و سوئیپ (یک پارو) و نقش حیاتی سکاندار',
          en: 'Differentiate sculling (two oars) from sweep rowing (one oar) and the coxswain’s tactical role',
        },
        {
          fa: 'آشنایی با ایمنی غواصی آزاد، اکوالایز گوش و ممنوعیت مطلق تمرین تنها در آب',
          en: 'Understand ear equalization and why freedivers never train without a buddy',
        },
      ],
      resources: [
        {
          title: { fa: 'فدراسیون جهانی روئینگ (World Rowing)', en: 'World Rowing Rules & Guides' },
          url: 'https://worldrowing.com/',
          type: 'docs',
        },
        {
          title: { fa: 'فدراسیون جهانی قایقرانی بادبانی (World Sailing)', en: 'World Sailing Racing Rules' },
          url: 'https://www.sailing.org/',
          type: 'docs',
        },
      ],
      visual: 'training-zones',
    },
    {
      id: 'winter-curling-chess',
      title: {
        fa: '۳. کرلینگ: شطرنج روی یخ، همر، خانه و فیزیک جاروکشیدن',
        en: '3. Curling: Chess on Ice, the Hammer, House & Sweeping Physics',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'کرلینگ یکی از تاکتیکی‌ترین ورزش‌های المپیک زمستانی است. یاد می‌گیرید چرا جاروکشیدن یخ یک لایهٔ میکروسکوپی آب می‌سازد که سنگ را صاف‌تر و دورتر می‌برد، و چرا داشتن آخرین سنگ (Hammer) ارزشمندترین دارایی هر راند است.',
        en: 'Curling is pure geometric chess on pebbled ice. Learn how vigorous sweeping warms a microscopic water film to keep a stone straighter and farther, and why holding the last-rock Hammer drives every tactical call.',
      },
      topics: ['Hammer (Curling)', 'House (Curling)', 'Button (Curling)', 'Hog Line', 'Sweeping (Curling)'],
      skills: [
        {
          fa: 'محاسبهٔ امتیاز هر اِند (End): فقط تیمی که نزدیک‌ترین سنگ به Button را دارد امتیاز می‌گیرد',
          en: 'Score any curling end: only the team closest to the Button scores for stones closer than the opponent’s best',
        },
        {
          fa: 'تفاوت سنگ گارد (محافظ)، درآو (نشاندن در خانه) و تیک‌اوت (بیرون‌زدن سنگ حریف)',
          en: 'Distinguish guards, draws into the house, and takeouts',
        },
      ],
      resources: [
        {
          title: { fa: 'قوانین و آموزش فدراسیون جهانی کرلینگ (World Curling)', en: 'World Curling Rules & Beginner Guide' },
          url: 'https://worldcurling.org/rules/',
          type: 'docs',
        },
      ],
      visual: 'curling-house-hammer',
    },
    {
      id: 'winter-biathlon-alpine',
      title: {
        fa: '۴. بیاتلون، اسکی آلپاین و پرش با اسکی (تله‌مارک)',
        en: '4. Biathlon, Alpine Skiing & Ski Jumping (Telemark)',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'در بیاتلون ورزشکار با ضربان ۱۷۵ به میدان تیر می‌رسد و باید ظرف چند ثانیه ضربانش را پایین بیاورد تا به حلقهٔ جریمهٔ ۱۵۰ متری نرود! همچنین تفاوت اسلالوم، سوپر-جی، کاروینگ و فرود زیبای تله‌مارک را یاد می‌گیرید.',
        en: 'Biathletes sprint at 175 bpm then drop heart rate in seconds to avoid the 150 m penalty loop. Also decode alpine slalom vs Super-G, edge carving, and ski jumping’s Telemark landing.',
      },
      topics: ['Biathlon', 'Penalty Loop', 'Prone vs Standing Shooting', 'Carving', 'Slalom', 'Telemark Landing'],
      skills: [
        {
          fa: 'تفاوت تیراندازی درازکش (هدف ۴۵ میلی‌متری) و ایستاده (۱۱۵ میلی‌متری) در بیاتلون',
          en: 'Compare prone (45 mm target) vs standing (115 mm target) shooting in biathlon',
        },
        {
          fa: 'درک داوری پرش با اسکی: ترکیب مسافت پرش، استایل تله‌مارک و جبران باد',
          en: 'Read ski jumping scores combining distance, Telemark style judges, and wind compensation',
        },
      ],
      resources: [
        {
          title: { fa: 'اتحادیه بین‌المللی بیاتلون (IBU)', en: 'International Biathlon Union (IBU)' },
          url: 'https://www.biathlonworld.com/',
          type: 'docs',
        },
        {
          title: { fa: 'فدراسیون جهانی اسکی و اسنوبرد (FIS)', en: 'International Ski & Snowboard Federation (FIS)' },
          url: 'https://www.fis-ski.com/',
          type: 'docs',
        },
      ],
      visual: 'curling-house-hammer',
    },
    {
      id: 'winter-ice-sports',
      title: {
        fa: '۵. هاکی روی یخ، اسکیت نمایشی، شورت‌ترک، لژ و اسکلتون',
        en: '5. Ice Hockey, Figure Skating, Short Track, Luge & Skeleton',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'بفهمید چرا اسکلتون (سر رو به جلو) از لژ (پا رو به جلو) حس متفاوتی دارد، چرا در هاکی روی یخ قانون Icing و Power Play بازی را زیر و رو می‌کند و چرا پرش اکسل در اسکیت نمایشی نیم‌دور اضافه دارد.',
        en: 'Tell head-first Skeleton from feet-first Luge, understand why Ice Hockey’s Icing and Power Play swing momentum, and learn why Figure Skating’s Axel jump always has an extra half-rotation.',
      },
      topics: ['Icing (Ice Hockey)', 'Power Play', 'Triple Axel', 'Quadruple Jump', 'Skeleton', 'Luge', 'Short Track Passing'],
      skills: [
        {
          fa: 'تشخیص خطای Icing و موقعیت ۵ به ۴ در پاورپلی هاکی روی یخ',
          en: 'Spot Icing infractions and 5-on-4 Power Play setups in ice hockey',
        },
        {
          fa: 'تفکیک ۶ پرش اصلی اسکیت نمایشی (به‌ویژه پرش رو به جلوی اکسل)',
          en: 'Identify why the forward-takeoff Axel requires 3.5 rotations for a Triple Axel',
        },
      ],
      resources: [
        {
          title: { fa: 'اتحادیه بین‌المللی اسکیت (ISU)', en: 'International Skating Union (ISU)' },
          url: 'https://www.isu.org/',
          type: 'docs',
        },
        {
          title: { fa: 'فدراسیون جهانی هاکی روی یخ (IIHF)', en: 'International Ice Hockey Federation (IIHF)' },
          url: 'https://www.iihf.com/',
          type: 'docs',
        },
      ],
      visual: 'curling-house-hammer',
    },
  ],
};
