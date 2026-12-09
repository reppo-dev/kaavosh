import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Medicine Learning Path 7/8: Brain, Circadian Rhythm, Sleep & Stress Physiology.
 * Consumed by: src/data/medicine/paths/index.ts & /domains/medicine/paths/[slug].
 */
export const neuroscienceSleepStressPath: LearningPath = {
  slug: "neuroscience-sleep-stress",
  icon: "brain",
  accent: "violet",
  title: {
    fa: "مغز، معماری خواب، ساعت زیستی و فیزیولوژی استرس",
    en: "Brain Science, Sleep Architecture, Circadian Rhythm & Stress",
  },
  tagline: {
    fa: "از نورون و دوپامین تا چرخه‌های ۹۰ دقیقه‌ای خواب، آدنوزین، کافئین، محور استرس HPA و نوروپلاستیسیتی",
    en: "From neurons & dopamine to 90-minute sleep cycles, adenosine, caffeine, HPA stress & neuroplasticity",
  },
  description: {
    fa: "خواب و سیستم عصبی زیربنای حافظه، خلق‌وخو، ایمنی و سلامت قلب‌اند. این مسیر مکانیسم علمی مغز بیدار و خوابیده را به زبان ساده باز می‌کند تا بهداشت خواب و مدیریت استرس را ریشه‌ای بفهمید.",
    en: "Sleep and nervous-system health underpin memory, mood, immunity, and heart health. Master the biology of wakefulness, sleep stages, and stress recovery.",
  },
  level: "all",
  totalDuration: { fa: "۳ تا ۵ هفته", en: "3–5 weeks" },
  roles: [
    { fa: "علاقه‌مند علوم اعصاب و خواب", en: "Neuroscience & Sleep Learner" },
    { fa: "دانشجو و متخصص دانش‌محور", en: "Knowledge Worker / Student" },
    { fa: "کارگر شیفتی و مسافر پرپرواز", en: "Shift Worker / Frequent Flyer" },
  ],
  stages: [
    {
      id: "neuro-neurons-transmitters",
      title: { fa: "نورون، سیناپس و انتقال‌دهنده‌های عصبی بدون افسانه‌سازی", en: "Neurons, Synapses & Neurotransmitters Beyond Myths" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "درک واقعی کارکرد دوپامین، سروتونین و گابا در مدارهای مغزی و شناخت سد خونی-مغزی و انعطاف‌پذیری عصبی (نوروپلاستیسیتی).",
        en: "Move past pop-science labels to understand how dopamine, serotonin, GABA, and synaptic neuroplasticity actually operate.",
      },
      topics: ["Neuron", "Synapse", "Dopamine", "Serotonin", "GABA", "Neuroplasticity"],
      skills: [
        { fa: "توضیح تفاوت نقش دوپامین (انگیزه و یادگیری) با گابا (مهار و آرامش)", en: "Contrast dopamine's pursuit/learning role with GABA's calming inhibition" },
      ],
      resources: [
        { title: { fa: "مؤسسهٔ ملی اختلالات عصبی آمریکا (NINDS) — مبانی مغز", en: "NINDS (NIH) — Brain Basics" }, url: "https://www.ninds.nih.gov/health-information/public-education/brain-basics", type: "docs" },
      ],
      visual: "none",
    },
    {
      id: "neuro-circadian-adenosine",
      title: { fa: "دو فرآیند خواب: ساعت شبانه‌روزی (ملاتونین) و فشار خواب (آدنوزین)", en: "Two-Process Sleep: Circadian Clock & Adenosine Pressure" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چگونه نور صبحگاهی ریتم ۲۴ ساعته را کوک می‌کند، آدنوزین در طول روز فشار خواب می‌سازد و نیمه‌عمر ۵ ساعتهٔ کافئین چطور آن را موقتاً می‌پوشاند.",
        en: "See how morning light sets melatonin timing while daytime adenosine builds sleep drive—and how caffeine's 5-hour half-life interacts with both.",
      },
      topics: ["Circadian Rhythm", "Melatonin", "Adenosine", "Half-Life", "Chronopharmacology"],
      skills: [
        { fa: "تنظیم زمان قطع کافئین و الگوی نور صبح/شب بر اساس زیست‌شناسی خواب", en: "Time caffeine cutoff and morning/evening light exposure scientifically" },
      ],
      resources: [
        { title: { fa: "بخش طب خواب دانشکدهٔ پزشکی هاروارد", en: "Harvard Medical School — Sleep & Health Education" }, url: "https://sleep.hms.harvard.edu/education-training/public-education/sleep-and-health-education-program", type: "docs" },
      ],
      visual: "drug-half-life",
    },
    {
      id: "neuro-sleep-architecture",
      title: { fa: "معماری خواب: چرخه‌های ۹۰ دقیقه‌ای، خواب عمیق N3 و REM", en: "Sleep Architecture: N3 Deep Repair, REM & Sleep Apnea" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "مقایسهٔ هیپنوگرام خواب ۸ ساعتهٔ کامل با خواب ناقص ۵ ساعته؛ چرا نیمهٔ اول شب بدن را ترمیم می‌کند و نیمهٔ دوم مغز و هیجانات را، و شناخت نشانه‌های آپنهٔ خواب.",
        en: "Explore the overnight hypnogram: early-night N3 deep tissue repair, late-night REM emotional processing, and spotting obstructive sleep apnea.",
      },
      topics: ["Sleep Architecture", "Deep Sleep (N3)", "REM Sleep", "Sleep Apnea", "Nocturnal Dipping"],
      skills: [
        { fa: "تفسیر اهمیت خواب کافی برای حافظه و شناسایی علائم نیازمند تست خواب", en: "Explain why truncating sleep steals REM and recognize sleep-apnea red flags" },
      ],
      resources: [
        { title: { fa: "NHLBI (NIH) — خواب چیست و چرا حیاتی است؟", en: "NHLBI — Why Is Sleep Important?" }, url: "https://www.nhlbi.nih.gov/health/sleep", type: "docs" },
      ],
      visual: "sleep-architecture",
    },
    {
      id: "neuro-stress-hpa",
      title: { fa: "آمیگدال، قشر پیش‌پیشانی، محور استرس HPA و کورتیزول", en: "Amygdala, Prefrontal Cortex, HPA Axis & Cortisol" },
      duration: { fa: "۵ روز", en: "5 days" },
      summary: {
        fa: "چطور استرس حاد در برابر استرس مزمن بر مغز و بدن اثر می‌گذارد و چرا پیوند ذهن، اعصاب و سیستم ایمنی (روان‌عصب‌ایمنی‌شناسی) کاملاً واقعی و قابل‌سنجش است.",
        en: "Understand acute vs chronic HPA-axis activation, cortisol's healthy daily slope, and measurable psychoneuroimmunology links.",
      },
      topics: ["Amygdala", "Prefrontal Cortex", "HPA Axis", "Cortisol", "Psychoneuroimmunology"],
      skills: [
        { fa: "به‌کارگیری تکنیک‌های تنفسی پاراسمپاتیک و ریتم روزانه برای آرام‌سازی محور استرس", en: "Use parasympathetic breathing and circadian habits to calm stress load" },
      ],
      resources: [
        { title: { fa: "NIMH — درک علمی استرس و سلامت روان", en: "NIMH — I'm So Stressed Out! Fact Sheet" }, url: "https://www.nimh.nih.gov/health/publications/so-stressed-out-fact-sheet", type: "docs" },
      ],
      visual: "none",
    },
    {
      id: "neuro-frontiers-optogenetics",
      title: { fa: "تصویربرداری مغز (MRI) و مرزهای آیندهٔ علوم اعصاب (اپتوژنتیک)", en: "Brain Imaging (MRI) & Modern Neuroscience Frontiers" },
      duration: { fa: "۵ روز", en: "5 days" },
      summary: {
        fa: "چطور MRI بدون اشعه ساختار مغز را می‌بیند، علائم فوری سکتهٔ مغزی (FAST) چیست و تکنیک‌هایی مثل اپتوژنتیک چطور مدارهای عصبی را رمزگشایی می‌کنند.",
        en: "See how radiation-free MRI maps the nervous system, review stroke FAST urgency, and explore frontier tools like optogenetics.",
      },
      topics: ["MRI", "Stroke (Ischemic vs Hemorrhagic)", "FAST", "Optogenetics"],
      skills: [
        { fa: "درک تفاوت کاربرد CT فوری و MRI دقیق در عارضه‌های مغزی", en: "Understand why CT comes first in suspected stroke while MRI adds soft-tissue detail" },
      ],
      resources: [
        { title: { fa: "BrainFacts.org — دایره‌المعارف عمومی علوم اعصاب", en: "BrainFacts.org — Society for Neuroscience Guide" }, url: "https://www.brainfacts.org/", type: "docs" },
      ],
      visual: "none",
    },
  ],
};
