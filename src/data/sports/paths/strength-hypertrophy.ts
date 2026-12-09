/**
 * Consumed by: src/data/sports/paths/index.ts → /domains/sports/paths/strength-hypertrophy
 */
import type { LearningPath } from '../../schema';

export const strengthHypertrophyPath: LearningPath = {
  slug: 'strength-hypertrophy',
  icon: 'dumbbell',
  accent: 'rose',
  title: {
    fa: 'تمرین قدرتی و عضله‌سازی علمی از صفر',
    en: 'Strength Training & Hypertrophy Science from Zero',
  },
  tagline: {
    fa: 'از ترس ورود به باشگاه تا طراحی برنامهٔ اصولی مبتنی بر اضافه\u200cبار تدریجی، RPE و ریکاوری علمی.',
    en: 'From gym intimidation to programming your own progression with overload, RPE, and recovery science.',
  },
  description: {
    fa: 'بیشتر مبتدی‌ها میان توصیه‌های متناقض فضای مجازی سردرگم می‌شوند. این مسیر اصول ثابت فیزیولوژی عضله، الگوهای حرکتی پایه، تنظیم فشار تمرینی، تغذیهٔ پشتیبان و پیشگیری از آسیب را به زبان ساده آموزش می‌دهد.',
    en: 'Cut through gym-bro contradictions. Master foundational movement patterns, progressive overload, autoregulated intensity (RPE), evidence-based nutrition, and injury-smart periodization.',
  },
  level: 'beginner',
  totalDuration: { fa: '۸ تا ۱۲ هفته', en: '8–12 weeks' },
  roles: [
    { fa: 'ورزشکار قدرتی آگاه', en: 'Informed Strength Trainee' },
    { fa: 'مربی بدنسازی پایه', en: 'Foundational Strength Coach' },
    { fa: 'مربی آمادگی جسمانی', en: 'Fitness & Conditioning Trainer' },
  ],
  stages: [
    {
      id: 'strength-movement-patterns',
      title: {
        fa: '۱. شش الگوی حرکتی پایه و تنفس شکمی',
        en: '1. Six Foundational Movement Patterns & Bracing',
      },
      duration: { fa: '۲ هفته', en: '2 weeks' },
      summary: {
        fa: 'به‌جای حفظ‌کردن نام صد دستگاه، بدن انسان شش الگوی حرکتی اصلی دارد: اسکوات، لولای لگن (ددلیفت)، پرس افقی، پرس عمودی، کشش افقی و کشش عمودی. یاد می‌گیرید چطور با مانور والسالوا و تحرک‌پذیری صحیح از ستون فقرات محافظت کنید.',
        en: 'Instead of memorizing 100 gym machines, master the six core human patterns: squat, hip hinge, horizontal push/pull, and vertical push/pull—backed by core bracing and joint mobility.',
      },
      topics: ['Compound vs Isolation', 'Valsalva Maneuver', 'Mobility vs Flexibility', 'Eccentric vs Concentric'],
      skills: [
        {
          fa: 'تفکیک حرکات چندمفصلی (پایه) و تک‌مفصلی و چیدمان ترتیب صحیح آن‌ها در جلسه',
          en: 'Distinguish compound vs isolation lifts and sequence a workout safely',
        },
        {
          fa: 'اجرای تنفس و سفت‌کردن شکم (Bracing) پیش از شروع تکرار سنگین',
          en: 'Execute diaphragmatic bracing before initiating heavy reps',
        },
        {
          fa: 'کنترل فاز اکسنتریک (پایین‌آوردن وزنه) برای حداکثر ایمنی و تحریک عضله',
          en: 'Control the eccentric lowering phase for safer joints and better stimulus',
        },
      ],
      resources: [
        {
          title: { fa: 'راهنمای علمی تمرین مقاومتی (ACSM)', en: 'ACSM Resistance Training Guidelines' },
          url: 'https://www.acsm.org/education-resources/trending-topics-resources/physical-activity-guidelines',
          type: 'docs',
        },
      ],
      visual: 'progressive-overload',
    },
    {
      id: 'strength-overload-hypertrophy',
      title: {
        fa: '۲. مکانیسم عضله‌سازی و اضافه\u200cبار تدریجی',
        en: '2. Hypertrophy Mechanics & Progressive Overload',
      },
      duration: { fa: '۲ هفته', en: '2 weeks' },
      summary: {
        fa: 'عضله در باشگاه ساخته نمی‌شود، بلکه در باشگاه تحریک و در خواب بازسازی می‌شود. می‌فهمید چطور تنش مکانیکی، حجم تمرینی (تعداد ست مؤثر در هفته) و اضافه\u200cبار تدریجی بدون نیاز به شکست عضلانیِ هرروزه نتیجه می‌دهند.',
        en: 'Muscles are stimulated in the gym and rebuilt at rest. Learn how mechanical tension, weekly effective set volume, and progressive overload drive growth without reckless ego lifting.',
      },
      topics: ['Progressive Overload', 'Hypertrophy', 'One-Rep Max (1RM)', 'DOMS'],
      skills: [
        {
          fa: 'ثبت دفترچهٔ تمرین و اعمال پیشرفت دوگانه (افزایش تکرار، سپس افزایش وزنه)',
          en: 'Log workouts and apply double progression (add reps, then add load)',
        },
        {
          fa: 'درک اینکه کوفتگی عضلانی (DOMS) معیارِ الزاماً درستِ کیفیت تمرین نیست',
          en: 'Recognize why soreness (DOMS) is not a required marker of muscle growth',
        },
        {
          fa: 'تنظیم دامنهٔ ۱۰ تا ۲۰ ستِ مؤثر هفتگی برای هر گروه عضلانی اصلی',
          en: 'Target 10–20 productive weekly sets per major muscle group',
        },
      ],
      resources: [
        {
          title: { fa: 'انجمن ملی قدرت و بدنسازی (NSCA)', en: 'NSCA Essentials & Position Statements' },
          url: 'https://www.nsca.com/education/articles/',
          type: 'docs',
        },
      ],
      visual: 'progressive-overload',
    },
    {
      id: 'strength-rpe-autoregulation',
      title: {
        fa: '۳. مدیریت فشار با RPE و RIR (تنظیم هوشمند شدت)',
        en: '3. Autoregulation with RPE & Reps in Reserve (RIR)',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'توان بدن شما پس از یک شب کم‌خوابی با روزِ پرانرژی یکسان نیست. مقیاس RPE (شدت درک‌شده) و RIR (تکرارِ ذخیره) به شما اجازه می‌دهد وزنهٔ هر روز را هوشمندانه تنظیم کنید و از آسیب‌دیدگی دور بمانید.',
        en: 'Your daily readiness fluctuates with sleep and stress. Learning RPE (Rate of Perceived Exertion) and RIR lets you autoregulate loads intelligently instead of blindly grinding failed reps.',
      },
      topics: ['RPE (Rate of Perceived Exertion)', 'One-Rep Max (1RM)', 'ATP-PC System', 'Plyometrics'],
      skills: [
        {
          fa: 'تخمین دقیق فاصله تا ناتوانی (RIR ۱ تا ۳) در ست‌های اصلی',
          en: 'Accurately gauge 1–3 reps in reserve (RIR) on working sets',
        },
        {
          fa: 'تنظیم زمان استراحت بین ست‌ها (۲ تا ۳ دقیقه برای حرکات پایه) بر اساس سیستم ATP-PC',
          en: 'Match rest periods (2–3 min on compounds) to ATP-PC phosphocreatine recovery',
        },
      ],
      resources: [
        {
          title: { fa: 'پایگاه مقالات فیزیولوژی ورزش (PubMed)', en: 'PubMed Exercise Physiology Index' },
          url: 'https://pubmed.ncbi.nlm.nih.gov/',
          type: 'docs',
        },
      ],
      visual: 'progressive-overload',
    },
    {
      id: 'strength-periodization-deload',
      title: {
        fa: '۴. دوره‌بندی، هفتهٔ دیلود و پیشگیری از بیش‌تمرینی',
        en: '4. Periodization, Deload Weeks & Avoiding Overtraining',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'پیشرفت ورزشی هرگز یک خط صاف رو به بالا نیست؛ بلکه موجی است. یاد می‌گیرید چطور هر ۴ تا ۶ هفته یک هفتهٔ دیلود هوشمند بگذارید تا خستگی عصبی تخلیه شود و جهش جبرانی (Supercompensation) رخ دهد.',
        en: 'Adaptation is never linear—it moves in waves. Program strategic deload weeks every 4–6 weeks to dissipate neural fatigue and unlock supercompensation.',
      },
      topics: ['Periodization', 'Deload Week', 'Overtraining Syndrome', 'HRV (Heart Rate Variability)'],
      skills: [
        {
          fa: 'طراحی یک مزوسیکل ۶ هفته‌ای با افزایش تدریجی حجم و هفتهٔ سبک‌سازی',
          en: 'Build a 6-week mesocycle ramping volume into a structured deload week',
        },
        {
          fa: 'شناسایی نشانه‌های هشدار بیش‌تمرینی: افت خواب، بی‌انگیزگی و افت مداوم رکورد',
          en: 'Spot early overreaching signs: disrupted sleep, persistent fatigue, and falling numbers',
        },
      ],
      resources: [
        {
          title: { fa: 'راهنمای ایمنی و برنامه‌ریزی تمرین (WHO)', en: 'WHO Physical Activity Guidelines' },
          url: 'https://www.who.int/publications/i/item/9789240015128',
          type: 'docs',
        },
      ],
      visual: 'progressive-overload',
    },
    {
      id: 'strength-nutrition-recovery',
      title: {
        fa: '۵. تغذیهٔ ورزشی مبتنی بر شواهد و مکمل‌های ثابت‌شده',
        en: '5. Evidence-Based Sports Nutrition & Proven Supplements',
      },
      duration: { fa: '۲ هفته', en: '2 weeks' },
      summary: {
        fa: 'بازار مکمل‌ها پر از ادعاهای پرزرق‌وبرق است. در این مرحله تمرکز را روی اصولِ ۹۰ درصدی می‌گذارید: تعادل انرژی، توزیع پروتئین برای MPS، خواب، هیدراتاسیون و معدود مکمل‌های دارای شواهد قوی مانند کراتین مونوهیدرات.',
        en: 'Ignore flashy supplement marketing and master the 90% fundamentals: energy balance, protein distribution for muscle protein synthesis (MPS), sleep, hydration, and proven staples like creatine monohydrate.',
      },
      topics: ['Protein Synthesis (MPS)', 'Creatine Monohydrate', 'Electrolytes', 'WADA'],
      skills: [
        {
          fa: 'محاسبهٔ نیاز روزانهٔ پروتئین (۱.۶ تا ۲.۲ گرم به ازای هر کیلو وزن) و توزیع در وعده‌ها',
          en: 'Calculate daily protein needs (1.6–2.2 g/kg) and space servings across the day',
        },
        {
          fa: 'تفکیک مکمل‌های دارای شواهد علمی قوی (کراتین، کافئین) از محصولات بدون پشتوانه',
          en: 'Separate Group A evidence-backed supplements (creatine, caffeine) from hype',
        },
        {
          fa: 'آگاهی از استانداردهای ضددوپینگ وادا (WADA) و ریسک مکمل‌های آلوده',
          en: 'Understand WADA anti-doping rules and third-party batch testing for athletes',
        },
      ],
      resources: [
        {
          title: { fa: 'بیانیه‌های رسمی انجمن بین‌المللی تغذیه ورزشی (ISSN)', en: 'ISSN Position Stands (Sports Nutrition)' },
          url: 'https://www.sportsnutritionsociety.org/',
          type: 'docs',
        },
        {
          title: { fa: 'فهرست استانداردهای ضددوپینگ وادا (WADA)', en: 'WADA Prohibited List & Education' },
          url: 'https://www.wada-ama.org/en/prohibited-list',
          type: 'docs',
        },
      ],
      visual: 'progressive-overload',
    },
  ],
};
