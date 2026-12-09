import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Medicine Questions Track 6/8: Brain, Sleep & Nervous System (15 Qs: 5/5/5).
 * Consumed by: src/data/medicine/questions/index.ts & /domains/medicine/questions/brain-sleep-nervous-system.
 */
export const brainSleepNervousSystemTrack: InterviewField = {
  slug: "brain-sleep-nervous-system",
  title: {
    fa: "مغز، خواب، استرس و سیستم عصبی",
    en: "Brain, Sleep Architecture & Nervous System",
  },
  description: {
    fa: "۱۵ پرسش واقعی دربارهٔ خواب عمیق و REM، آدنوزین و کافئین، ملاتونین، ریتم شبانه‌روزی، محور استرس HPA، عصب واگ و نوروپلاستیسیتی.",
    en: "15 real-world questions on REM vs deep sleep, adenosine and caffeine, melatonin, circadian rhythm, HPA stress axis, vagus nerve, and neuroplasticity.",
  },
  icon: "brain",
  accent: "violet",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "med-ns-01",
      difficulty: "junior",
      tags: ["Sleep Architecture", "REM"],
      question: {
        fa: "تفاوت «خواب عمیق» (N3) با «خواب REM» چیست و چرا کم کردن خواب از ۸ ساعت به ۵ ساعت بخش REM را نابود می‌کند؟",
        en: "How does Deep Sleep (N3) differ from REM sleep, and why does cutting sleep from 8 hours to 5 hours gut REM?",
      },
      quickAnswer: {
        fa: "خواب عمیق (N3) در نیمهٔ اول شب متمرکز است و مسئول ترمیم جسم، ترشح هورمون رشد و شست‌وشوی سموم مغز است؛ اما خواب REM (رویا، تنظیم هیجان و خلاقیت) بیشتر در ۲ تا ۳ ساعت پایانی شب رخ می‌دهد—پس بیدارشدن زودهنگام سهم عمدهٔ REM شما را قیچی می‌کند.",
        en: "Deep slow-wave sleep (N3) clusters in the first half of the night for physical repair and brain waste clearance, while REM sleep (dreaming, emotional regulation, memory integration) concentrates in the final 2–3 hours—so short sleep disproportionately wipes out REM.",
      },
      steps: [
        {
          title: { fa: "چرخه‌های ۹۰ دقیقه‌ای متغیر", en: "90-minute cycles shift across the night" },
          detail: {
            fa: "هر شب ۴ تا ۵ چرخهٔ ~۹۰ دقیقه‌ای داریم که ترکیب آن‌ها در طول شب از غالبیت N3 به غالبیت REM تغییر می‌کند.",
            en: "You cycle through ~90-minute stages 4–5 times nightly, shifting from deep-heavy early cycles to REM-heavy morning cycles.",
          },
        },
        {
          title: { fa: "چرا بیدارشدن وسط خواب عمیق گیج‌کننده است؟", en: "Sleep inertia explained" },
          detail: {
            fa: "قطع ناگهانی خواب عمیق N3 باعث «اینرسی خواب» (منگی شدید صبحگاهی) تا ۳۰ دقیقه پس از بیدارشدن می‌شود.",
            en: "Waking abruptly out of deep N3 sleep causes heavy grogginess known as sleep inertia.",
          },
        },
      ],
      visual: "sleep-architecture",
      vocab: ["Sleep Architecture", "Deep Sleep (N3 / Slow-Wave)", "REM Sleep", "Circadian Rhythm"],
    },
    {
      id: "med-ns-02",
      difficulty: "junior",
      tags: ["Adenosine", "Caffeine"],
      question: {
        fa: "کافئین دقیقاً در مغز چه می‌کند و چرا پس از تمام شدن اثرش دچار «افت ناگهانی انرژی» (Caffeine Crash) می‌شویم؟",
        en: "How does caffeine work in the brain, and why do we hit a 'caffeine crash' when it wears off?",
      },
      quickAnswer: {
        fa: "در طول بیداری، مادهٔ «آدنوزین» در مغز انباشته می‌شود و فشار خواب می‌سازد. کافئین انرژی جدید تولید نمی‌کند—بلکه یک آنتاگونیست است که موقتاً روی گیرنده‌های آدنوزین می‌نشیند و حس خستگی را پنهان می‌کند؛ وقتی کافئین دفع شد، سیل آدنوزین انباشته‌شده یک‌باره روی گیرنده‌ها هجوم می‌آورد!",
        en: "Throughout waking hours, adenosine builds up in the brain to create sleep pressure. Caffeine doesn't create energy—it acts as an antagonist that blocks adenosine receptors. Once caffeine clears, all the accumulated adenosine floods in at once.",
      },
      steps: [
        {
          title: { fa: "خراب کردن خواب عمیق حتی اگر خوابتان ببرد", en: "Hidden damage to deep sleep" },
          detail: {
            fa: "حتی کسانی که پس از اسپرسوی شبانه سریع به خواب می‌روند، در ثبت نوار مغزی کاهش واضح عمق خواب N3 نشان می‌دهند.",
            en: "Even people who fall asleep easily after evening coffee show reduced slow-wave N3 depth on polysomnography.",
          },
        },
        {
          title: { fa: "قانون نیمه‌عمر ۵ ساعته", en: "Respect the ~5-hour half-life" },
          detail: {
            fa: "قطع مصرف کافئین ۸ تا ۱۰ ساعت پیش از خواب باعث می‌شود بخش اعظم آن پیش از نیمه‌شب پاک شده باشد.",
            en: "Cutting caffeine 8–10 hours before bedtime ensures most of it clears before deep-sleep cycles begin.",
          },
        },
      ],
      visual: "drug-half-life",
      vocab: ["Adenosine", "Antagonist", "Half-Life", "Deep Sleep (N3 / Slow-Wave)"],
    },
    {
      id: "med-ns-03",
      difficulty: "junior",
      tags: ["Melatonin", "Circadian"],
      question: {
        fa: "آیا «ملاتونین» یک قرص خواب‌آور قوی است و چرا نور صبحگاهی از خود قرص ملاتونین مؤثرتر ساعت خواب را تنظیم می‌کند؟",
        en: "Is melatonin a sleeping pill, and why does morning sunlight anchor your sleep clock better than melatonin supplements?",
      },
      quickAnswer: {
        fa: "ملاتونین قرص بیهوشی یا خواب‌آور نیست، بلکه «هورمون تاریکی» است که مثل داور شروع مسابقه به بدن اعلام می‌کند «شب شد!». نور طبیعی صبحگاهی در شبکیه چشم، ساعت مرکزی مغز (SCN) را ریست می‌کند و تایمر ترشح طبیعی ملاتونین را برای ۱۴ تا ۱۶ ساعت بعد کوک می‌کند.",
        en: "Melatonin is not a sedative sleeping pill—it is the 'hormone of darkness' signaling that night has begun. Natural morning daylight hitting the retina resets the brain's master clock and sets a ~14–16 hour timer for natural nighttime melatonin release.",
      },
      steps: [
        {
          title: { fa: "اثر نور آبی و نمایشگرها در شب", en: "Evening light suppresses melatonin" },
          detail: {
            fa: "نور شدید سقف و نمایشگرها در ساعت‌های پایانی شب ترشح طبیعی ملاتونین را به تأخیر می‌اندازد.",
            en: "Bright overhead and screen light late at night delays natural melatonin onset.",
          },
        },
        {
          title: { fa: "کاربرد واقعی مکمل ملاتونین", en: "Where melatonin truly helps" },
          detail: {
            fa: "دوزهای پایین ملاتونین بیشتر برای جت‌لگ (اختلاف ساعت پروازی) یا اختلال تأخیر فاز خواب مفیدند تا بی‌خوابی مزمن، و در بی‌خوابی مزمن CBT-I درمان خط اول است.",
            en: "Low-dose melatonin shines for jet lag or delayed sleep phase, whereas CBT-I is the first-line treatment for chronic insomnia.",
          },
        },
      ],
      vocab: ["Melatonin", "Circadian Rhythm", "Sleep Architecture"],
    },
    {
      id: "med-ns-04",
      difficulty: "junior",
      tags: ["Sympathetic", "Parasympathetic"],
      question: {
        fa: "سیستم عصبی سمپاتیک و پاراسمپاتیک چگونه بدن را بین حالت «جنگ و گریز» و «استراحت و گوارش» جابه‌جا می‌کنند؟",
        en: "How do the sympathetic and parasympathetic nervous systems switch the body between fight-or-flight and rest-and-digest?",
      },
      quickAnswer: {
        fa: "این دو شاخهٔ سیستم عصبی خودمختارند: سمپاتیک هنگام خطر یا هیجان، ضربان قلب، فشار خون و قند را بالا می‌برد و گوارش را متوقف می‌کند؛ پاراسمپاتیک (با فرماندهی عصب واگ) پس از رفع خطر ضربان را آرام کرده و گوارش، ایمنی و ترمیم بافت را فعال می‌سازد.",
        en: "They are the two arms of the autonomic nervous system: sympathetic arousal raises heart rate, blood pressure, and glucose during threat; parasympathetic tone (led by the vagus nerve) slows pulse and restores digestion, immunity, and repair.",
      },
      steps: [
        {
          title: { fa: "یک اهرم مستقیم و ارادی: بازدم طولانی", en: "A direct manual brake: slow exhales" },
          detail: {
            fa: "دم کوتاه‌تر و بازدم آرام و طولانی‌تر (مثل آه فیزیولوژیک) مستقیماً عصب واگ را تحریک کرده و ضربان قلب را در چند ثانیه کاهش می‌دهد.",
            en: "Slow, extended exhalations stimulate vagal nerve traffic to the heart, slowing pulse within seconds.",
          },
        },
        {
          title: { fa: "هر دو شاخه حیاتی هستند", en: "Neither branch is 'bad'" },
          detail: {
            fa: "مشکل وجود سمپاتیک نیست (بدون آن نمی‌توانید بدوید یا واکنش نشان دهید)، بلکه قفل شدن مزمن در حالت سمپاتیک بدون ریکاوری است.",
            en: "Sympathetic activation is essential for exercise and alertness; harm arises when the body stays chronically locked in high alert.",
          },
        },
      ],
      vocab: ["Autonomic Nervous System", "Sympathetic Nervous System", "Parasympathetic Nervous System", "Vagus Nerve"],
    },
    {
      id: "med-ns-05",
      difficulty: "junior",
      tags: ["Neuron", "Synapse"],
      question: {
        fa: "نورون‌ها چگونه بدون تماس فیزیکی مستقیم، در کسری از هزارم ثانیه پیام را در سراسر مغز و بدن منتقل می‌کنند؟",
        en: "How do neurons fire messages across the brain and body in milliseconds without physically touching each other?",
      },
      quickAnswer: {
        fa: "پیام داخل خودِ نورون به‌شکل پالس الکتریکی حرکت می‌کند؛ اما وقتی به شکاف میکروسکوپی «سیناپس» می‌رسد، مولکول‌های شیمیایی (انتقال‌دهنده‌های عصبی مثل دوپامین، سروتونین یا GABA) آزاد می‌شوند، از شکاف می‌گذرند و روی گیرندهٔ نورون بعدی قفل می‌شوند.",
        en: "Signals travel electrically down a neuron's axon, then convert at the microscopic synapse into chemical neurotransmitters (dopamine, serotonin, GABA) that cross the gap and bind receptors on the next neuron.",
      },
      steps: [
        {
          title: { fa: "دوپامین، سروتونین و GABA در یک نگاه", en: "Key chemical messengers" },
          detail: {
            fa: "دوپامین محور انگیزه، یادگیری پاداش و حرکت است؛ سروتونین در خلق، خواب و حرکات روده نقش دارد؛ و GABA اصلی‌ترین ترمز آرام‌بخش مغز است.",
            en: "Dopamine drives motivation, reward learning, and movement; serotonin modulates mood, sleep, and gut motility; GABA is the brain's main inhibitory brake.",
          },
        },
        {
          title: { fa: "ساده‌سازی بیش‌ازحد را کنار بگذارید", en: "Avoid 'one chemical = one emotion'" },
          detail: {
            fa: "مغز یک سوپ شیمیایی ساده نیست—اثر هر انتقال‌دهنده کاملاً به این بستگی دارد که در کدام مدار مغزی آزاد شده باشد.",
            en: "Neurotransmitters don't map 1-to-1 onto single feelings—their effects depend entirely on the specific brain circuit involved.",
          },
        },
      ],
      vocab: ["Neuron", "Synapse", "Neurotransmitter", "Dopamine", "Serotonin", "GABA"],
    },

    /* ── Mid (5) ── */
    {
      id: "med-ns-06",
      difficulty: "mid",
      tags: ["HPA Axis", "Cortisol"],
      question: {
        fa: "محور استرس `HPA` چیست و چرا «کورتیزول» صبح‌ها به‌طور طبیعی بالاست اما بالا ماندنش در نیمه‌شب مشکل‌ساز است؟",
        en: "What is the HPA stress axis, and why is high morning cortisol healthy while high midnight cortisol is harmful?",
      },
      quickAnswer: {
        fa: "محور هیپوتالاموس-هیپوفیز-آدرنال (HPA) زنجیرهٔ هورمونی ترشح کورتیزول است. کورتیزول دشمن ما نیست: اوج طبیعی آن ۳۰ تا ۴۵ دقیقه پس از بیدارشدن (CAR) ما را هوشیار و پرانرژی می‌کند، اما بالا ماندنش در شب به‌خاطر استرس مزمن خواب عمیق، ایمنی و قند خون را مختل می‌کند.",
        en: "The Hypothalamic-Pituitary-Adrenal (HPA) axis drives cortisol release. Cortisol isn't inherently toxic—a natural surge 30–45 minutes after waking energizes you—but staying elevated at night from chronic stress disrupts deep sleep, blood glucose, and immunity.",
      },
      steps: [
        {
          title: { fa: "قوس سالم شبانه‌روزی کورتیزول", en: "The healthy diurnal cortisol slope" },
          detail: {
            fa: "در الگوی سالم، کورتیزول صبح بالاست و تا شب به کمترین حد می‌رسد تا ملاتونین بالا برود.",
            en: "Normally cortisol peaks shortly after waking and declines to a low nadir at bedtime as melatonin rises.",
          },
        },
        {
          title: { fa: "تأثیر روی قند خون و فشار", en: "Metabolic impact of chronic elevation" },
          detail: {
            fa: "کورتیزول مداوم به کبد فرمان آزادسازی گلوکز می‌دهد و در بلندمدت به مقاومت به انسولین و التهاب کمک می‌کند.",
            en: "Persistent cortisol tells the liver to release glucose continuously, nudging insulin resistance upward.",
          },
        },
      ],
      vocab: ["HPA Axis", "Cortisol", "Circadian Rhythm", "Melatonin"],
    },
    {
      id: "med-ns-07",
      difficulty: "mid",
      tags: ["Amygdala", "Prefrontal Cortex"],
      question: {
        fa: "چرا وقتی شدیداً خسته، بی‌خواب یا مضطرب هستیم، ناگهان واکنش‌های تکانشی و احساسی می‌دهیم؟ (آمیگدال در برابر قشر پیش‌پیشانی)",
        en: "Why do sleep deprivation and acute stress make us emotionally reactive and impulsive?",
      },
      quickAnswer: {
        fa: "آمیگدال سامانهٔ هشدار خطر و واکنش هیجانی سریع مغز است، و قشر پیش‌پیشانی (PFC) مدیر منطقی و خویشتن‌دار آن است. مطالعات fMRI نشان می‌دهند کم‌خوابی یا استرس شدید اتصال کنترلی بین PFC و آمیگدال را تضعیف کرده و واکنش‌پذیری آمیگدال را تا ۶۰٪ افزایش می‌دهد.",
        en: "The amygdala is the brain's rapid threat alarm, while the prefrontal cortex (PFC) provides logical top-down restraint. Brain imaging shows sleep loss weakens PFC-to-amygdala control while amplifying amygdala reactivity by up to 60%.",
      },
      steps: [
        {
          title: { fa: "قشر پیش‌پیشانی دیرترین بخش بالغ‌شده است", en: "PFC is energy-intensive" },
          detail: {
            fa: "قشر پیش‌پیشانی پرمصرف‌ترین بخش شناختی مغز است و در کم‌خوابی، افت قند یا استرس شدید، اولین جایی است که کارایی‌اش افت می‌کند.",
            en: "The PFC demands high metabolic focus and is the first executive region to falter under fatigue or overload.",
          },
        },
        {
          title: { fa: "بازگرداندن کنترل منطقی", en: "Restoring top-down balance" },
          detail: {
            fa: "خواب کافی (به‌ویژه REM)، نام‌گذاری دقیق احساسات و تنفس آرام دوباره ترمز قشر پیش‌پیشانی را روی آمیگدال فعال می‌کنند.",
            en: "Adequate REM sleep, affect labeling, and paced breathing re-engage prefrontal regulation over amygdala spikes.",
          },
        },
      ],
      vocab: ["Amygdala", "Prefrontal Cortex", "REM Sleep", "HPA Axis"],
    },
    {
      id: "med-ns-08",
      difficulty: "mid",
      tags: ["Sleep Apnea", "Hypertension"],
      question: {
        fa: "«آپنهٔ خواب» (Sleep Apnea) چیست و چرا فراتر از خروپف ساده، یک علت پنهان فشار خون مقاوم و خستگی شدید روزانه است؟",
        en: "What is obstructive sleep apnea, and why is it a hidden driver of stubborn hypertension and daytime exhaustion?",
      },
      quickAnswer: {
        fa: "در آپنهٔ انسدادی خواب، بافت‌های گلو بارها در طول شب راه هوایی را می‌بندند و تنفس ۱۰ ثانیه یا بیشتر قطع می‌شود؛ هر بار افت اکسیژن (SpO2) باعث جهش ناگهانی آدرنالین و بیدارشدن میکروسکوپی مغز می‌شود—پس فرد ۸ ساعت در تخت می‌ماند اما هرگز خواب ترمیمی نمی‌بیند.",
        en: "In obstructive sleep apnea, throat tissues collapse repeatedly during sleep, pausing breathing for ≥10 seconds. Each oxygen drop triggers an adrenaline surge and micro-arousal—leaving someone exhausted after 8 hours in bed and driving resistant hypertension.",
      },
      steps: [
        {
          title: { fa: "اثر روی افت شبانهٔ فشار خون", en: "Loss of nocturnal blood-pressure dipping" },
          detail: {
            fa: "فشار خون در خواب سالم باید ۱۰ تا ۲۰٪ بیفتد (Nocturnal Dipping)؛ اما در آپنهٔ خواب جهش‌های سمپاتیک این افت محافظتی را از بین می‌برند.",
            en: "Healthy sleep drops blood pressure 10–20% (nocturnal dipping), whereas sleep-apnea sympathetic surges abolish this protective rest.",
          },
        },
        {
          title: { fa: "تشخیص و درمان مؤثر", en: "Diagnosis and CPAP therapy" },
          detail: {
            fa: "تست خواب (پلی‌سومنوگرافی) شدت آپنه را مشخص می‌کند و دستگاه CPAP با فشار هوای ملایم راه هوایی را باز نگه می‌دارد.",
            en: "A sleep study quantifies severity, and CPAP gently splints the airway open all night.",
          },
        },
      ],
      visual: "sleep-architecture",
      vocab: ["Sleep Apnea", "Hypertension", "Nocturnal Dipping", "Pulse Oximetry (SpO2)"],
    },
    {
      id: "med-ns-09",
      difficulty: "mid",
      tags: ["Neuroplasticity", "Learning"],
      question: {
        fa: "آیا «نوروپلاستیسیتی» (انعطاف‌پذیری مغز) بعد از ۲۵ سالگی متوقف می‌شود یا مغز بزرگسال هم سیم‌کشی خود را تغییر می‌دهد؟",
        en: "Does neuroplasticity stop after age 25, or can an adult brain genuinely rewire its circuits?",
      },
      quickAnswer: {
        fa: "نوروپلاستیسیتی تا پایان عمر ادامه دارد! در کودکی یادگیری غیرفعال و سریع‌تر است، اما در بزرگسالی مغز با دو پیش‌شرط «توجه متمرکز همراه با تلاش/خطا» در بیداری و سپس «تثبیت سیناپسی در خواب» مسیرهای عصبی جدید می‌سازد و تقویت می‌کند.",
        en: "Neuroplasticity continues lifelong. While childhood plasticity is more automatic, adult brains rewire reliably through a two-step engine: focused effortful practice (with errors) while awake, followed by synaptic consolidation during sleep.",
      },
      steps: [
        {
          title: { fa: "قانون هِب (Hebbian Learning)", en: "Neurons that fire together wire together" },
          detail: {
            fa: "هر بار مهارتی (زبان، موسیقی، حرکت ورزشی) را با تمرکز تمرین می‌کنید، سیناپس‌های آن مدار قوی‌تر و میلین اطراف آکسون ضخیم‌تر می‌شود.",
            en: "Repeated deliberate practice strengthens active synapses and thickens insulating myelin along the circuit.",
          },
        },
        {
          title: { fa: "نقش ورزش هوازی و BDNF", en: "Aerobic exercise fuels plasticity" },
          detail: {
            fa: "ورزش منظم فاکتور رشد عصبی BDNF را افزایش می‌دهد که مثل کود زیستی به بقای سیناپس‌ها در هیپوکامپ کمک می‌کند.",
            en: "Regular aerobic activity elevates BDNF, supporting synaptic growth in memory regions.",
          },
        },
      ],
      vocab: ["Neuroplasticity", "Synapse", "Neuron", "Sleep Architecture"],
    },
    {
      id: "med-ns-10",
      difficulty: "mid",
      tags: ["Dopamine", "Motivation"],
      question: {
        fa: "چرا در علوم اعصاب می‌گویند دوپامین مولکول «لذت» نیست، بلکه مولکول «انگیزه، انتظار و خطای پیش‌بینی پاداش» است؟",
        en: "Why do neuroscientists call dopamine the molecule of motivation and reward prediction error—not pure pleasure?",
      },
      quickAnswer: {
        fa: "دوپامین نه هنگام لذت بردن از جایزه، بلکه «قبل از رسیدن به آن» و وقتی پاداشی بهتر از انتظار می‌بینیم ترشح می‌شود تا ما را به سمت حرکت و یادگیری هل دهد. به همین دلیل اسکرول نامنظم و پاداش‌های تصادفی بیشتر از لذت‌های ثابت و پیش‌بینی‌پذیر مغز را درگیر نگه می‌دارند.",
        en: "Dopamine spikes in anticipation of a goal and whenever an outcome beats expectation (reward prediction error), driving pursuit and learning rather than passive pleasure—which is why unpredictable variable rewards hook attention so powerfully.",
      },
      steps: [
        {
          title: { fa: "خطای پیش‌بینی پاداش (RPE)", en: "Reward Prediction Error" },
          detail: {
            fa: "اگر پاداشی مطابق انتظار باشد دوپامین ثابت می‌ماند؛ اگر غافلگیرکننده باشد جهش می‌زند و اگر وعده محقق نشود زیر خط پایه سقوط می‌کند.",
            en: "Expected rewards keep dopamine flat, surprises spike it, and disappointed expectations dip it below baseline.",
          },
        },
        {
          title: { fa: "نقش حیاتی در حرکت", en: "Essential for motor control too" },
          detail: {
            fa: "از دست رفتن نورون‌های دوپامینی در جسم سیاه مغز علت اصلی لرزش و کندی حرکت در بیماری پارکینسون است.",
            en: "Loss of dopamine-producing neurons in the substantia nigra underlies the motor symptoms of Parkinson's disease.",
          },
        },
      ],
      vocab: ["Dopamine", "Neurotransmitter", "Synapse", "Prefrontal Cortex"],
    },

    /* ── Senior (5) ── */
    {
      id: "med-ns-11",
      difficulty: "senior",
      tags: ["Glymphatic", "Deep Sleep"],
      question: {
        fa: "سامانهٔ «گلیمفاتیک» (Glymphatic System) مغز در خواب عمیق چگونه کار می‌کند و چرا کم‌خوابی مزمن با ریسک بیماری‌های نورودژنراتیو مرتبط است؟",
        en: "How does the brain's glymphatic clearance system operate during deep sleep, and why is chronic sleep loss linked to neurodegeneration?",
      },
      quickAnswer: {
        fa: "مغز شبکهٔ لنفاوی کلاسیک داخل بافت ندارد؛ در عوض هنگام خواب عمیق موج‌آهسته (N3)، فضای بین سلول‌های مغزی گشادتر می‌شود و مایع مغزی-نخاعی مثل موج شست‌وشو از میان بافت عبور کرده و پروتئین‌های زاید متابولیک (از جمله بتاآمیلوئید و تائو) را پاکسازی می‌کند.",
        en: "The brain parenchyma lacks classic lymphatic vessels; instead, during slow-wave N3 sleep, extracellular channels expand so cerebrospinal fluid flushes metabolic waste—including beta-amyloid and tau proteins—out of neural tissue.",
      },
      steps: [
        {
          title: { fa: "هم‌زمانی با امواج آهستهٔ N3", en: "Coupled to slow-wave oscillations" },
          detail: {
            fa: "پالس‌های منظم جریان خون و مایع مغزی-نخاعی در خواب N3 مانند پمپ شست‌وشوی شبانه عمل می‌کنند.",
            en: "Rhythmic slow-wave CSF pulses during N3 sleep drive bulk clearance.",
          },
        },
        {
          title: { fa: "همبستگی و علیت دوطرفه", en: "Bidirectional relationship" },
          detail: {
            fa: "کم‌خوابی مزمن تجمع پروتئین‌های زاید را تسهیل می‌کند و هم‌زمان تخریب اولیهٔ مراکز خواب در مغز نیز خواب را تکه‌تکه می‌سازد.",
            en: "Chronic poor sleep impairs clearance, while early neurodegeneration itself fragments sleep architecture.",
          },
        },
      ],
      visual: "sleep-architecture",
      vocab: ["Deep Sleep (N3 / Slow-Wave)", "Lymphatic System", "Sleep Architecture", "Blood-Brain Barrier"],
    },
    {
      id: "med-ns-12",
      difficulty: "senior",
      tags: ["Optogenetics", "Neuroscience"],
      question: {
        fa: "فناوری «اپتوژنتیک» (Optogenetics) چگونه به پژوهشگران اجازه می‌دهد نورون‌های مشخصی را با پالس نور روشن و خاموش کنند؟",
        en: "How does optogenetics let neuroscientists switch specific neuron populations on and off with pulses of light?",
      },
      quickAnswer: {
        fa: "پژوهشگران ژن پروتئین‌های حساس به نورِ جلبک‌ها (مثل Channelrhodopsin) را وارد نوع خاصی از نورون‌ها می‌کنند؛ سپس با تاباندن نور آبی یا زرد از فیبر نوری میکروسکوپی، کانال‌های یونی آن نورون‌ها با دقت میلی‌ثانیه‌ای باز یا بسته می‌شوند تا نقش علّی آن مدار در حافظه، خواب یا ترس ثابت شود.",
        en: "Researchers insert light-sensitive algal ion-channel genes (like channelrhodopsin) into one genetically defined neuron type. Delivering millisecond light pulses via micro-optics switches those exact cells on or off to prove causal circuit roles.",
      },
      steps: [
        {
          title: { fa: "عبور از همبستگی به علیت در مغز", en: "Moving from correlation to causality" },
          detail: {
            fa: "برخلاف fMRI که فقط نشان می‌دهد کدام ناحیه روشن شده، اپتوژنتیک ثابت می‌کند که آیا آن مدار واقعاً عامل یک رفتار است یا خیر.",
            en: "Unlike brain scans that show correlation, optogenetics tests whether firing a specific circuit directly causes a behavior.",
          },
        },
        {
          title: { fa: "نخستین کاربردهای انسانی در بینایی", en: "Early clinical translation in vision" },
          detail: {
            fa: "نخستین کارآزمایی‌های انسانی اپتوژنتیک توانسته‌اند بخشی از درک نور و اشیا را به بیماران مبتلا به نابینایی شبکیه‌ای (رتینیت پیگمنتوزا) برگردانند.",
            en: "Early human optogenetics trials have partially restored light and object perception in blind patients with retinitis pigmentosa.",
          },
        },
      ],
      vocab: ["Optogenetics", "Neuron", "Gene Therapy", "Correlation vs Causation"],
    },
    {
      id: "med-ns-13",
      difficulty: "senior",
      tags: ["Gut-Brain Axis", "Vagus Nerve"],
      question: {
        fa: "وقتی می‌گویند «۹۰٪ سروتونین بدن در روده ساخته می‌شود»، آیا سروتونین روده مستقیم وارد مغز می‌شود و خلق را بهتر می‌کند؟",
        en: "Since ~90% of the body's serotonin is produced in the gut, does gut serotonin cross into the brain to boost mood?",
      },
      quickAnswer: {
        fa: "خیر! سروتونین ساخته‌شده در روده نمی‌تواند از «سد خونی-مغزی» عبور کند؛ وظیفهٔ اصلی آن تنظیم حرکات دودی روده (Peristalsis) و هضم است. ارتباط روده و مغز از طریق سیگنال‌های عصب واگ، متابولیت‌های میکروبیوم و مسیرهای ایمنی انجام می‌شود، نه عبور مستقیم سروتونین.",
        en: "No! Gut-derived serotonin cannot cross the blood-brain barrier—it locally regulates gut motility (peristalsis) and digestion. The gut-brain axis communicates instead through vagus-nerve afferents, microbial metabolites, and immune signals.",
      },
      steps: [
        {
          title: { fa: "مغز سروتونین خودش را می‌سازد", en: "The brain synthesizes its own serotonin" },
          detail: {
            fa: "پیش‌ساز اسیدآمینه‌ای آن (تریپتوفان) از سد خونی-مغزی می‌گذرد و نورون‌های هسته‌های رافه در ساقهٔ مغز سروتونین مرکزی را تولید می‌کنند.",
            en: "The amino acid tryptophan crosses the BBB so brainstem raphe neurons can manufacture central serotonin locally.",
          },
        },
        {
          title: { fa: "بزرگراه اطلاعاتی عصب واگ", en: "Vagus nerve is mostly bottom-up" },
          detail: {
            fa: "حدود ۸۰٪ رشته‌های عصب واگ پیام را از احشا و روده «به سمت مغز» می‌فرستند، نه فقط از مغز به پایین!",
            en: "Roughly 80% of vagus-nerve fibers carry sensory status reports upward from the gut and organs to the brain.",
          },
        },
      ],
      vocab: ["Serotonin", "Blood-Brain Barrier", "Vagus Nerve", "Gut Microbiome", "Peristalsis"],
    },
    {
      id: "med-ns-14",
      difficulty: "senior",
      tags: ["GABA", "Sedatives"],
      question: {
        fa: "تفاوت خواب طبیعی با بیهوشی یا خواب ناشی از داروهای آرام‌بخشِ فعال‌کنندهٔ `GABA` (مثل الکل یا برخی خواب‌آورها) چیست؟",
        en: "Why does sedation from alcohol or GABA-enhancing sleeping pills differ biologically from natural restorative sleep?",
      },
      quickAnswer: {
        fa: "الکل و بسیاری از آرام‌بخش‌های GABA قشر مغز را «خاموش و مسکّن» می‌کنند که با معماری فعال خواب فرق دارد: خواب REM را شدیداً سرکوب می‌کنند، در نیمهٔ دوم شب باعث بیداری‌های مکرر (Rebound) می‌شوند و کیفیت تثبیت حافظه را می‌کاهند.",
        en: "Alcohol and many GABAergic sedatives chemically quiet cortical neurons rather than generating natural sleep cycles—they suppress REM sleep, trigger late-night rebound awakenings, and impair memory consolidation.",
      },
      steps: [
        {
          title: { fa: "خواب یک فرآیند فعال است، نه خاموشی ساده", en: "Sleep is an active orchestrated state" },
          detail: {
            fa: "در خواب طبیعی، شبکه‌های مغزی در N3 و REM الگوهای الکتریکی پیچیده‌ای برای بازپخش و تثبیت خاطرات اجرا می‌کنند.",
            en: "Natural N3 and REM feature coordinated electrical oscillations that replay and consolidate memories.",
          },
        },
        {
          title: { fa: "خطر تحمل و وابستگی", en: "Tolerance and withdrawal risks" },
          detail: {
            fa: "مصرف طولانی‌مدت بنزودیازپین‌ها باعث کاهش حساسیت گیرنده‌های GABA می‌شود؛ بنابراین قطع آن‌ها فقط باید تدریجی و تحت نظر پزشک باشد.",
            en: "Chronic benzodiazepine use downregulates GABA receptors, requiring careful medical tapering rather than abrupt cessation.",
          },
        },
      ],
      visual: "sleep-architecture",
      vocab: ["GABA", "Sleep Architecture", "REM Sleep", "Receptor"],
    },
    {
      id: "med-ns-15",
      difficulty: "senior",
      tags: ["Organoid", "Brain Research"],
      question: {
        fa: "«ارگانوئیدهای مغزی» (Brain Organoids) چیستند و چرا در پژوهش بیماری‌های عصبی و داروهای جدید انقلابی ایجاد کرده‌اند؟",
        en: "What are brain organoids, and why are they transforming neurological research and drug screening?",
      },
      quickAnswer: {
        fa: "ارگانوئیدها ساختارهای سه‌بعدی میلی‌متری شبیه بافت اولیهٔ اندام هستند که از سلول‌های بنیادی خود بیمار (iPSCs) در آزمایشگاه رشد داده می‌شوند؛ آن‌ها به پژوهشگران اجازه می‌دهند اثر جهش‌های ژنتیکی، ویروس‌ها و داروهای جدید را روی بافت انسانیِ واقعی آزمایش کنند بدون اینکه فقط به مدل موشی متکی باشند.",
        en: "Organoids are millimeter-scale 3D tissue models self-assembled from patient-derived stem cells (iPSCs). They let scientists study human genetic mutations, viral injury, and drug toxicity directly in human tissue rather than relying solely on mice.",
      },
      steps: [
        {
          title: { fa: "محدودیت‌های واقعی ارگانوئیدها", en: "They are not conscious mini-brains" },
          detail: {
            fa: "برخلاف تیترهای هیجانی، ارگانوئیدهای فعلی رگ خونی کامل، ورودی حسی یا هوشیاری ندارند و بیشتر شبیه بافت مغز جنینی اولیه هستند.",
            en: "Despite sensational headlines, current organoids lack vascular networks, sensory inputs, or consciousness.",
          },
        },
        {
          title: { fa: "پلی به پزشکی شخصی‌سازی‌شده", en: "Personalized drug testing" },
          detail: {
            fa: "ارگانوئیدهای تومور یا رودهٔ بیمار (مثلاً در فیبروز کیستیک) امروز کمک می‌کنند قبل از تجویز دارو، پاسخ بافت همان بیمار بررسی شود.",
            en: "Patient-derived gut and tumor organoids already help predict which drug works best for an individual patient.",
          },
        },
      ],
      vocab: ["Organoid", "Stem Cell", "Mutation", "Neuron"],
    },
  ],
};
