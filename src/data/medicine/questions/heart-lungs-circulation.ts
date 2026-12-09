import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Medicine Questions Track 3/8: Heart, Lungs & Circulation (15 Qs: 5/5/5).
 * Consumed by: src/data/medicine/questions/index.ts & /domains/medicine/questions/heart-lungs-circulation.
 */
export const heartLungsCirculationTrack: InterviewField = {
  slug: "heart-lungs-circulation",
  title: {
    fa: "قلب، ریه، فشار خون و گردش اکسیژن",
    en: "Heart, Lungs, Blood Pressure & Oxygen Flow",
  },
  description: {
    fa: "۱۵ پرسش واقعی دربارهٔ فشار سیستولیک/دیاستولیک، ECG، آریتمی، کسر جهشی، پالس‌اکسیمتر، سکته و طب ارتفاع و غواصی.",
    en: "15 real-world questions on blood pressure, ECG, ejection fraction, SpO2, stroke signs, clots, and high-altitude/diving physiology.",
  },
  icon: "heart-pulse",
  accent: "rose",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "med-cr-01",
      difficulty: "junior",
      tags: ["Blood Pressure", "Hypertension"],
      question: {
        fa: "در عدد فشار خون مثلاً «۱۲۰ روی ۸۰»، عدد بالایی و عدد پایینی دقیقاً چه اتفاقی را در قلب و رگ‌ها نشان می‌دهند؟",
        en: "In a blood pressure reading like 120/80 mmHg, what do the top and bottom numbers actually measure?",
      },
      quickAnswer: {
        fa: "عدد بالایی (سیستولیک = ۱۲۰) حداکثر فشار خون بر دیوارهٔ سرخرگ‌ها هنگام انقباض و پمپاژ بطن چپ است؛ عدد پایینی (دیاستولیک = ۸۰) حداقل فشار باقی‌مانده در رگ‌ها هنگام استراحت و پرشدن قلب بین دو ضربان است.",
        en: "The top number (systolic, 120) is peak arterial pressure as the left ventricle contracts; the bottom number (diastolic, 80) is the resting pressure inside arteries while the heart relaxes and refills between beats.",
      },
      steps: [
        {
          title: { fa: "چرا فشار خون بالا «قاتل خاموش» است؟", en: "Why hypertension is silent" },
          detail: {
            fa: "فشار بالا سال‌ها بدون سردرد یا علامت آشکار به اندوتلیوم رگ‌ها، کلیه‌ها و مغز آسیب می‌زند؛ تنها راه کشف آن اندازه‌گیری اصولی است.",
            en: "Sustained high pressure silently wears down arterial endothelium, kidneys, and brain vessels for years without symptoms.",
          },
        },
        {
          title: { fa: "قانون اندازه‌گیری درست در خانه", en: "Measuring accurately at home" },
          detail: {
            fa: "۵ دقیقه آرام بنشینید، پاها روی زمین و غیرضربدری، بازو هم‌سطح قلب، و ۳۰ دقیقه قبل قهوه یا ورزش نداشته باشید.",
            en: "Sit quietly for 5 minutes with feet flat, arm supported at heart level, and no caffeine or exercise in the prior 30 minutes.",
          },
        },
      ],
      visual: "cardiac-cycle",
      vocab: ["Systolic Blood Pressure", "Diastolic Blood Pressure", "Hypertension", "Endothelium"],
    },
    {
      id: "med-cr-02",
      difficulty: "junior",
      tags: ["SpO2", "Alveoli"],
      question: {
        fa: "دستگاه پالس‌اکسیمتر انگشتی (SpO2) چگونه بدون خون‌گیری درصد اکسیژن خون را می‌خواند و عدد طبیعی چیست؟",
        en: "How does a fingertip pulse oximeter measure blood oxygen without drawing blood, and what is a typical reading?",
      },
      quickAnswer: {
        fa: "پالس‌اکسیمتر دو طول‌موج نور قرمز و مادون‌قرمز از انگشت می‌تاباند؛ هموگلوبین اکسیژن‌دار و بی‌اکسیژن این دو نور را متفاوت جذب می‌کنند و دستگاه درصد اشباع اکسیژن (در فرد سالم در سطح دریا معمولاً ۹۵ تا ۱۰۰٪) را محاسبه می‌کند.",
        en: "It shines red and infrared light through your finger. Oxygenated and deoxygenated hemoglobin absorb these wavelengths differently, letting the sensor estimate saturation—typically 95–100% at sea level.",
      },
      steps: [
        {
          title: { fa: "عوامل خطا در خوانش", en: "What fools a pulse oximeter" },
          detail: {
            fa: "دست‌های خیلی سرد (انقباض رگ)، لاک ناخن تیره، حرکت انگشت و حتی مسمومیت با مونوکسید کربن (که عدد کاذبِ بالا می‌دهد) دقت دستگاه را مختل می‌کنند.",
            en: "Cold fingers, dark nail polish, motion, and carbon monoxide poisoning (which mimics bright-red oxyhemoglobin) can distort readings.",
          },
        },
        {
          title: { fa: "محل واقعی تبادل گاز", en: "Where oxygen enters the blood" },
          detail: {
            fa: "در ریه‌ها، اکسیژن از طریق میلیون‌ها کیسهٔ هوایی (آلوئول) وارد مویرگ‌ها شده و سوار هموگلوبین می‌شود.",
            en: "Inside the lungs, oxygen diffuses across millions of thin-walled alveoli straight onto red-cell hemoglobin.",
          },
        },
      ],
      visual: "oxygen-hemoglobin",
      vocab: ["Pulse Oximetry (SpO2)", "Hemoglobin", "Alveoli"],
    },
    {
      id: "med-cr-03",
      difficulty: "junior",
      tags: ["Stroke", "FAST"],
      question: {
        fa: "کد هشدار `FAST` برای تشخیص فوری سکتهٔ مغزی چه می‌گوید و چرا هر دقیقه تأخیر میلیون‌ها نورون را از دست می‌دهد؟",
        en: "What does the FAST acronym stand for in stroke recognition, and why is emergency speed so critical?",
      },
      quickAnswer: {
        fa: "`F` (Face: افتادگی یک سمت صورت)، `A` (Arm: ضعف یا افتادن یک دست)، `S` (Speech: لکنت یا نامفهوم شدن گفتار) و `T` (Time: تماس فوری با اورژانس و ثبت ساعت شروع علائم). در سکتهٔ ایسکمیک، پنجرهٔ طلایی داروهای حل‌کنندهٔ لخته فقط چند ساعت محدود است.",
        en: "Face drooping, Arm weakness, Speech slurring, and Time to call emergency services immediately while noting symptom onset. In ischemic stroke, clot-busting medications and thrombectomy have strict hour-limited windows.",
      },
      steps: [
        {
          title: { fa: "دو نوع کاملاً متفاوت سکته", en: "Two opposite stroke mechanisms" },
          detail: {
            fa: "حدود ۸۵٪ سکته‌ها ایسکمیک (انسداد رگ با لخته) و ۱۵٪ هموراژیک (پارگی رگ و خونریزی) هستند؛ تا پیش از سی‌تی‌اسکن مغز، هرگز نباید آسپیرین خودسرانه داد!",
            en: "Roughly 85% are ischemic (clot) and 15% hemorrhagic (bleed)—never give aspirin before a brain CT scan rules out bleeding.",
          },
        },
        {
          title: { fa: "زمان = بافت مغز", en: "Time is brain" },
          detail: {
            fa: "هر دقیقه قطع خون‌رسانی کامل به ناحیهٔ ایسکمیک مغز می‌تواند حدود ۱٫۹ میلیون نورون را تخریب کند.",
            en: "Every minute of untreated large-vessel ischemia costs roughly 1.9 million neurons.",
          },
        },
      ],
      vocab: ["FAST (Stroke Signs)", "Stroke (Ischemic vs Hemorrhagic)", "Ischemia", "CT Scan", "Neuron"],
    },
    {
      id: "med-cr-04",
      difficulty: "junior",
      tags: ["CPR", "AED"],
      question: {
        fa: "در ایست قلبی ناگهانی، نقش CPR (ماساژ قلبی) در برابر دستگاه شوک خودکار (AED) چیست؟",
        en: "In sudden cardiac arrest, how do chest compressions (CPR) and an automated defibrillator (AED) work together?",
      },
      quickAnswer: {
        fa: "ماساژ قفسهٔ سینه (CPR) قلب را دوباره «روشن» نمی‌کند، بلکه مثل یک پمپ دستی موقت خون اکسیژن‌دار را به مغز می‌رساند تا زنده بماند؛ دستگاه AED است که ریتم آشفتهٔ کشنده را تشخیص می‌دهد و با یک شوک کنترل‌شده ریتم قلب را ریست می‌کند.",
        en: "CPR does not usually restart a fibrillating heart—it manually pumps oxygenated blood to keep the brain alive. The AED analyzes the chaotic rhythm and delivers a controlled shock to reset the heart's electrical pacemaker.",
      },
      steps: [
        {
          title: { fa: "ایمنی دستگاه AED برای افراد عادی", en: "AEDs will not shock a normal rhythm" },
          detail: {
            fa: "AED راهنمای صوتی مرحله‌به‌مرحله دارد و فقط زمانی اجازهٔ شوک می‌دهد که ریتم قابل‌شوک (مثل فیبریلاسیون بطنی) تشخیص دهد.",
            en: "AEDs give step-by-step voice prompts and physically refuse to shock unless a shockable arrhythmia is detected.",
          },
        },
        {
          title: { fa: "کیفیت ماساژ در اولویت است", en: "Push hard and fast" },
          detail: {
            fa: "فشار عمقی ۵ تا ۶ سانتی‌متر با ریتم ۱۰۰ تا ۱۲۰ بار در دقیقه و حداقل وقفه، شانس بقا را چند برابر می‌کند.",
            en: "Compressing 5–6 cm deep at 100–120 beats per minute with minimal pauses dramatically improves survival.",
          },
        },
      ],
      vocab: ["CPR (Cardiopulmonary Resuscitation)", "AED (Defibrillator)", "Arrhythmia", "Ischemia"],
    },
    {
      id: "med-cr-05",
      difficulty: "junior",
      tags: ["ECG", "Heart Attack"],
      question: {
        fa: "تفاوت سادهٔ «سکتهٔ قلبی» (Heart Attack) با «ایست قلبی» (Cardiac Arrest) چیست؟",
        en: "What is the practical difference between a heart attack and cardiac arrest?",
      },
      quickAnswer: {
        fa: "سکتهٔ قلبی یک مشکل «لوله‌کشی» است (بسته شدن سرخرگ کرونری و نرسیدن خون به بخشی از عضلهٔ قلب، در حالی که فرد معمولاً هوشیار است)؛ ایست قلبی یک مشکل «برق‌کشی» است (قطع ناگهانی تپش مؤثر قلب و بیهوشی فوری).",
        en: "A heart attack is a plumbing problem (a blocked coronary artery starving heart muscle of blood while the person is usually awake); cardiac arrest is an electrical problem (the heart abruptly stops pumping and the person collapses).",
      },
      steps: [
        {
          title: { fa: "ارتباط دو پدیده", en: "How one can trigger the other" },
          detail: {
            fa: "سکتهٔ قلبی درمان‌نشده می‌تواند باعث آسیب الکتریکی و منجر به ایست قلبی شود، اما هر ایست قلبی ناشی از سکته نیست.",
            en: "An untreated heart attack can destabilize heart electricity into cardiac arrest, though arrhythmias can also strike independently.",
          },
        },
        {
          title: { fa: "ابزار تشخیصی سریع", en: "First-line diagnostic tool" },
          detail: {
            fa: "نوار قلب (ECG) در چند دقیقه امواج الکتریکی قلب را ثبت کرده و بسیاری از سکته‌های حاد و آریتمی‌ها را آشکار می‌کند.",
            en: "An ECG records electrical waves within minutes to reveal acute myocardial infarction or dangerous arrhythmias.",
          },
        },
      ],
      vocab: ["Myocardial Infarction", "ECG (Electrocardiogram)", "Arrhythmia", "Atherosclerosis"],
    },

    /* ── Mid (5) ── */
    {
      id: "med-cr-06",
      difficulty: "mid",
      tags: ["Ejection Fraction", "Heart Failure"],
      question: {
        fa: "«کسر جهشی» (Ejection Fraction) در اکوکاردیوگرافی چیست و چرا عدد ۱۰۰٪ هدف نیست؟",
        en: "What does Ejection Fraction mean on an echocardiogram, and why isn't 100% the normal target?",
      },
      quickAnswer: {
        fa: "کسر جهشی درصدی از خونِ داخل بطن چپ است که با هر ضربان به بیرون پمپ می‌شود؛ عدد طبیعی حدود ۵۵ تا ۷۰٪ است زیرا مقداری خون همیشه برای حفظ کشش و ساختار در بطن می‌ماند. افت آن زیر ۴۰٪ نشان‌دهندهٔ ضعف پمپاژ (نارسایی قلبی با EF کاهش‌یافته) است.",
        en: "Ejection fraction is the percentage of blood pumped out of the left ventricle each beat. Normal is roughly 55–70% because some blood always remains in the chamber; below 40% signals weakened systolic pumping.",
      },
      steps: [
        {
          title: { fa: "نارسایی قلبی با EF نرمال (HFpEF)", en: "Heart failure with preserved EF" },
          detail: {
            fa: "نکتهٔ مهم این است که گاهی EF نرمال است اما دیوارهٔ قلب سفت شده و هنگام استراحت خوب پُر نمی‌شود—پس EF به‌تنهایی کل داستان قلب نیست.",
            en: "A stiff heart can struggle to fill during diastole even with normal EF—so EF alone never tells the entire cardiac story.",
          },
        },
        {
          title: { fa: "نقش سونوگرافی قلب", en: "Measured non-invasively" },
          detail: {
            fa: "اکوکاردیوگرافی با امواج فراصوت (Ultrasound) بدون اشعه، حرکت دریچه‌ها و دیوارهٔ قلب را زنده نشان می‌دهد.",
            en: "Echocardiography uses radiation-free ultrasound to watch valves and chamber walls pump in real time.",
          },
        },
      ],
      visual: "cardiac-cycle",
      vocab: ["Ejection Fraction", "Ultrasound", "Systolic Blood Pressure", "Diastolic Blood Pressure"],
    },
    {
      id: "med-cr-07",
      difficulty: "mid",
      tags: ["AFib", "Stroke Prevention"],
      question: {
        fa: "چرا «فیبریلاسیون دهلیزی» (AFib) با اینکه بسیاری اوقات درد قفسهٔ سینه ندارد، خطر سکتهٔ مغزی را چند برابر می‌کند؟",
        en: "Why does Atrial Fibrillation multiply stroke risk even when it causes no chest pain?",
      },
      quickAnswer: {
        fa: "در AFib دهلیزهای قلب به‌جای انقباض منظم، صرفاً می‌لرزند؛ خون داخل گوشک دهلیز چپ راکد می‌ماند و لخته تشکیل می‌دهد. اگر این لخته کنده شود و به سمت شریان‌های مغز برود، باعث سکتهٔ مغزی ایسکمیک می‌شود.",
        en: "In AFib, the heart's upper chambers quiver chaotically instead of squeezing smoothly. Blood pools in the left atrial appendage and forms clots—which can travel upward to block a brain artery.",
      },
      steps: [
        {
          title: { fa: "چرا ضدانعقادها تجویز می‌شوند؟", en: "Why anticoagulants prevent strokes" },
          detail: {
            fa: "پزشکان با امتیازهای استاندارد ریسک (مثل CHA2DS2-VASc) تصمیم می‌گیرند چه کسی برای پیشگیری از لخته به داروی ضدانعقاد نیاز دارد.",
            en: "Clinicians use risk scores to identify which AFib patients benefit from anticoagulant medication to prevent clot formation.",
          },
        },
        {
          title: { fa: "تشخیص با ECG یا ساعت هوشمند", en: "Detection via ECG" },
          detail: {
            fa: "تپش نامنظم، تنگی نفس یا هشدار ECG ساعت هوشمند نیازمند تأیید با نوار قلب ۱۲ اشتقاقی استاندارد است.",
            en: "Smartwatch alerts or irregular pulse palpitations should always be confirmed with a clinical 12-lead ECG.",
          },
        },
      ],
      vocab: ["Atrial Fibrillation", "Arrhythmia", "ECG (Electrocardiogram)", "Stroke (Ischemic vs Hemorrhagic)"],
    },
    {
      id: "med-cr-08",
      difficulty: "mid",
      tags: ["DVT", "Pulmonary Embolism"],
      question: {
        fa: "ارتباط بین لختهٔ سیاهرگ پا (DVT) در پروازهای طولانی با آمبولی ریه (PE) چیست؟",
        en: "How does a Deep Vein Thrombosis (DVT) in the leg after a long flight lead to a Pulmonary Embolism?",
      },
      quickAnswer: {
        fa: "بی‌حرکتی طولانی، کم‌آبی یا جراحی می‌تواند باعث تشکیل لخته در سیاهرگ‌های عمقی ساق پا (DVT) شود؛ اگر تکه‌ای از این لخته جدا شود، از راه سیاهرگ‌ها به سمت راست قلب رفته و مستقیم وارد سرخرگ‌های ریه می‌شود و جریان خون ریه را مسدود می‌کند (آمبولی ریه).",
        en: "Prolonged immobility, dehydration, or surgery can form a clot in a deep leg vein (DVT). If a piece breaks free, it rides veins through the right heart and lodges in lung arteries—blocking pulmonary blood flow (Pulmonary Embolism).",
      },
      steps: [
        {
          title: { fa: "علائم هشدار کلاسیک", en: "Classic warning signs" },
          detail: {
            fa: "تورم، گرمی و درد یک‌طرفه در ساق پا نشانهٔ احتمالی DVT است؛ تنگی نفس ناگهانی، درد تیز سینه با دم عمیق و تپش قلب هشدار اورژانسی آمبولی ریه هستند.",
            en: "One-sided calf swelling, warmth, and pain suggest DVT; sudden shortness of breath and sharp chest pain on inhalation demand emergency evaluation.",
          },
        },
        {
          title: { fa: "پیشگیری ساده در سفرهای طولانی", en: "Simple travel prevention" },
          detail: {
            fa: "راه رفتن دوره‌ای، حرکت دادن مچ پاها (پمپ عضلانی ساق) و نوشیدن آب کافی جریان سیاهرگی را فعال نگه می‌دارد.",
            en: "Periodic walking, calf-pump ankle flexes, and steady hydration keep venous blood moving.",
          },
        },
      ],
      vocab: ["Deep Vein Thrombosis (DVT)", "Pulmonary Embolism", "Ultrasound", "CT Scan"],
    },
    {
      id: "med-cr-09",
      difficulty: "mid",
      tags: ["Spirometry", "Asthma"],
      question: {
        fa: "تست «اسپیرومتری» چگونه آسم و COPD را از هم و از بیماری‌های محدودکنندهٔ ریه جدا می‌کند؟",
        en: "How does spirometry distinguish obstructive airway diseases (like asthma and COPD) from restrictive lung conditions?",
      },
      quickAnswer: {
        fa: "اسپیرومتری حجم کل هوای بازدمی (`FVC`) و حجم خارج‌شده در ثانیهٔ اول (`FEV1`) را می‌سنجد: در بیماری‌های انسدادی (آسم/COPD) نسبت `FEV1/FVC` می‌افتد چون هوا در لوله‌های تنگ گیر می‌کند؛ در آسم پس از اسپری گشادکنندهٔ برونش این عدد به‌وضوح بهبود می‌یابد.",
        en: "Spirometry compares forced vital capacity (FVC) against air exhaled in the first second (FEV1). A reduced FEV1/FVC ratio reveals airway obstruction; significant rebound after an inhaled bronchodilator points strongly toward asthma.",
      },
      steps: [
        {
          title: { fa: "انسدادی در برابر محدودکننده", en: "Obstructive vs restrictive patterns" },
          detail: {
            fa: "در الگوی انسدادی، خروج هوا کُند است؛ در الگوی محدودکننده (مثل فیبروز ریه)، کل ظرفیت دم ریه کوچک شده اما نسبت تخلیه در ثانیهٔ اول حفظ می‌شود.",
            en: "Obstructive disease slows airflow out, whereas restrictive disease reduces total lung expansion while preserving the FEV1/FVC ratio.",
          },
        },
        {
          title: { fa: "تست برگشت‌پذیری با برونکودیلاتور", en: "Bronchodilator reversibility check" },
          detail: {
            fa: "تکرار تست ۱۵ دقیقه پس از استنشاق گشادکننده نشان می‌دهد تنگی راه‌های هوایی چقدر برگشت‌پذیر است.",
            en: "Repeating spirometry 15 minutes after a bronchodilator quantifies airway reversibility.",
          },
        },
      ],
      vocab: ["Spirometry", "Bronchodilator", "Alveoli", "Agonist"],
    },
    {
      id: "med-cr-10",
      difficulty: "mid",
      tags: ["Orthostatic Hypotension", "HRV"],
      question: {
        fa: "چرا گاهی وقتی سریع از روی مبل یا تخت بلند می‌شویم، چشممان سیاهی می‌رود و سرگیجه می‌گیریم؟",
        en: "Why do we sometimes feel brief lightheadedness or tunnel vision when standing up quickly?",
      },
      quickAnswer: {
        fa: "به دلیل «افت فشار خون وضعیتی» (Orthostatic Hypotension): با بلندشدن ناگهانی، جاذبه حدود نیم لیتر خون را به پاها می‌کشد؛ اگر سیستم عصبی سمپاتیک یک ثانیه دیرتر رگ‌ها را منقبض کند، فشار خون مغز لحظه‌ای افت می‌کند.",
        en: "Orthostatic hypotension: standing abruptly pulls roughly half a liter of blood toward the legs under gravity. If the sympathetic nervous system lags by a beat in tightening blood vessels, brain perfusion dips momentarily.",
      },
      steps: [
        {
          title: { fa: "محرک‌های شایع و بی‌خطر", en: "Common reversible triggers" },
          detail: {
            fa: "کم‌آبی، گرما، افت قند، ایستادن پس از خواب طولانی و شروع برخی داروهای فشار خون شایع‌ترین علت‌ها هستند.",
            en: "Dehydration, heat, prolonged bed rest, and blood-pressure medication adjustments are the most frequent culprits.",
          },
        },
        {
          title: { fa: "نقش رفلکس بارورسپتور", en: "The baroreceptor reflex" },
          detail: {
            fa: "حسگرهای فشار در شریان کاروتید گردن بلافاصله به ساقهٔ مغز پیام می‌دهند تا ضربان قلب و انقباض رگ‌ها را بالا ببرد.",
            en: "Pressure sensors in neck arteries alert the brainstem to raise heart rate and vessel tone within seconds.",
          },
        },
      ],
      vocab: ["Orthostatic Hypotension", "Sympathetic Nervous System", "Autonomic Nervous System", "Dehydration & ORS"],
    },

    /* ── Senior (5) ── */
    {
      id: "med-cr-11",
      difficulty: "senior",
      tags: ["Bohr Effect", "Oxygen Curve"],
      question: {
        fa: "چرا هموگلوبین در ریه به اکسیژن «سفت می‌چسبد» اما وقتی به عضلهٔ در حال دویدن می‌رسد اکسیژن را «راحت رها می‌کند»؟",
        en: "How does hemoglobin grip oxygen tightly inside the lungs yet release it generously inside a sprinting muscle?",
      },
      quickAnswer: {
        fa: "به لطف شکل S-مانند منحنی اشباع اکسیژن-هموگلوبین و «اثر بور» (Bohr Effect): عضلهٔ فعال گرما، دی‌اکسیدکربن و اسید (pH پایین‌تر) تولید می‌کند که منحنی را به راست شیفت می‌دهد و میل هموگلوبین به اکسیژن را کم می‌کند تا دقیقاً همان‌جا اکسیژن تخلیه شود!",
        en: "Thanks to the sigmoidal oxygen-hemoglobin curve and the Bohr effect: active muscle generates heat, CO2, and acidity (lower pH), shifting the curve rightward so hemoglobin lowers its grip and unloads oxygen right where demand is highest.",
      },
      steps: [
        {
          title: { fa: "فلات محافظ در ریه", en: "Protective plateau in the lungs" },
          detail: {
            fa: "بخش بالایی منحنی صاف است؛ یعنی حتی در ارتفاع متوسط، هموگلوبین همچنان بیش از ۹۰٪ اکسیژن بارگیری می‌کند.",
            en: "The flat upper plateau means hemoglobin still loads >90% oxygen even when alveolar oxygen dips moderately.",
          },
        },
        {
          title: { fa: "شیب تند در بافت‌ها", en: "Steep unloading zone in tissues" },
          detail: {
            fa: "در فشارهای پایین‌ترِ مویرگ‌های عضله، یک افت کوچک اکسیژن یا pH حجم عظیمی اکسیژن آزاد می‌کند.",
            en: "In the steep mid-curve range of capillaries, tiny drops in oxygen pressure or pH release massive oxygen payloads.",
          },
        },
      ],
      visual: "oxygen-hemoglobin",
      vocab: ["Hemoglobin", "Pulse Oximetry (SpO2)", "Alveoli", "Homeostasis"],
    },
    {
      id: "med-cr-12",
      difficulty: "senior",
      tags: ["HRV", "Autonomic"],
      question: {
        fa: "چرا «تغییرپذیری ضربان قلب بالا» (HRV) نشانهٔ سلامت و ریکاوری بهتر است، نه بی‌نظمی قلبی؟",
        en: "Why is a higher Heart Rate Variability (HRV) a sign of cardiovascular resilience rather than an arrhythmia?",
      },
      quickAnswer: {
        fa: "HRV نوسان سالم چند ده میلی‌ثانیه‌ای بین ضربان‌های متوالی در ریتم منظم سینوسی است (ضربان با دم تندتر و با بازدم کُندتر می‌شود)؛ HRV بالاتر نشان می‌دهد عصب واگ و سیستم پاراسمپاتیک به‌خوبی انعطاف‌پذیر و فعال هستند.",
        en: "HRV measures healthy millisecond-scale timing variations between normal sinus beats (speeding up slightly on inhale, slowing on exhale). Higher HRV reflects responsive vagus-nerve parasympathetic control, not chaotic arrhythmia.",
      },
      steps: [
        {
          title: { fa: "تفاوت HRV با آریتمی", en: "HRV is not AFib" },
          detail: {
            fa: "HRV فقط روی ضربان‌های طبیعیِ هدایت‌شده توسط گره سینوسی معنی دارد؛ افت ناگهانی HRV نسبت به پایهٔ شخصی اغلب از بیماری، کم‌خوابی یا استرس خبر می‌دهد.",
            en: "HRV applies strictly to normal sinus rhythm—a sudden drop below your personal baseline flags illness, poor sleep, or overload.",
          },
        },
        {
          title: { fa: "مقایسهٔ شخصی، نه رقابتی", en: "Track your own baseline" },
          detail: {
            fa: "عدد خام HRV به‌شدت وابسته به سن و ژنتیک است؛ بنابراین فقط روند آن نسبت به میانگین خودتان ارزشمند است.",
            en: "Baseline HRV varies hugely with age and genetics, so only longitudinal trends against your own baseline matter.",
          },
        },
      ],
      vocab: ["Heart Rate Variability (HRV)", "Vagus Nerve", "Parasympathetic Nervous System", "Arrhythmia"],
    },
    {
      id: "med-cr-13",
      difficulty: "senior",
      tags: ["Altitude Medicine", "AMS"],
      question: {
        fa: "بیماری حاد کوهستان (AMS) چرا در ارتفاع بالای ۲۵۰۰ متر رخ می‌دهد و چرا درصد اکسیژن هوا در قلهٔ اورست هم همان ۲۱٪ است؟",
        en: "Why does Acute Mountain Sickness strike above 2,500 meters even though air on Mount Everest is still 21% oxygen?",
      },
      quickAnswer: {
        fa: "درصد اکسیژن تغییر نمی‌کند، بلکه «فشار اتمسفری» افت می‌کند؛ پس در هر دم مولکول‌های اکسیژن بسیار کمتری به آلوئول‌ها می‌رسند (هیپوکسی هیپوباریک) و بدن برای جبران دچار افزایش تهویه، سردرد و در موارد شدید ادم مغزی یا ریوی می‌شود.",
        en: "Oxygen remains 21%, but total barometric pressure drops steeply—meaning far fewer oxygen molecules enter the alveoli per breath (hypobaric hypoxia). Rapid ascent outpaces acclimatization, risking headache or dangerous cerebral/pulmonary edema.",
      },
      steps: [
        {
          title: { fa: "قانون طلایی طب کوهستان", en: "The golden rule of altitude medicine" },
          detail: {
            fa: "صعود تدریجی («بالا برو، پایین بخواب») به کلیه و مغز فرصت هم‌هوایی می‌دهد؛ و در علائم شدید (گیجی، تنگی نفس در استراحت)، فرود فوری تنها درمان قطعی است.",
            en: "Gradual ascent ('climb high, sleep low') allows acclimatization; for severe symptoms (confusion or rest dyspnea), immediate descent is mandatory.",
          },
        },
        {
          title: { fa: "هم‌هوایی خونی در طول هفته", en: "Red-cell adaptation over weeks" },
          detail: {
            fa: "کلیه‌ها هورمون اریتروپویتین ترشح می‌کنند تا مغز استخوان گلبول قرمز و هموگلوبین بیشتری بسازد.",
            en: "Kidneys release erythropoietin to stimulate bone-marrow hemoglobin production over days to weeks.",
          },
        },
      ],
      visual: "oxygen-hemoglobin",
      vocab: ["Acute Mountain Sickness (AMS)", "Alveoli", "Hemoglobin", "Pulse Oximetry (SpO2)"],
    },
    {
      id: "med-cr-14",
      difficulty: "senior",
      tags: ["Diving Medicine", "Hyperbaric"],
      question: {
        fa: "بیماری کاهش فشار در غواصی (The Bends) چگونه رخ می‌دهد و چرا اتاق اکسیژن پرفشار (Hyperbaric) آن را درمان می‌کند؟",
        en: "How does Decompression Sickness occur during scuba diving, and how does Hyperbaric Oxygen Therapy treat it?",
      },
      quickAnswer: {
        fa: "در عمق آب تحت فشار بالا، گاز نیتروژن زیادی در خون و بافت‌ها حل می‌شود؛ اگر غواص خیلی سریع بالا بیاید، نیتروژن مثل باز کردن درِ نوشابه به‌شکل حباب در مفاصل و رگ‌ها بیرون می‌زند. اتاق پرفشار دوباره حباب‌ها را فشرده و حل می‌کند و با اکسیژن خالص نیتروژن را می‌شوید.",
        en: "Under high underwater pressure, excess nitrogen dissolves into blood and tissues. Surfacing too fast releases it as gas bubbles (like uncapping a soda) inside joints and vessels. Hyperbaric chambers re-compress bubbles and flush nitrogen out with 100% oxygen.",
      },
      steps: [
        {
          title: { fa: "قانون هنری در فیزیولوژی", en: "Henry's Law in action" },
          detail: {
            fa: "هرچه فشار محیط بیشتر باشد، گاز بیشتری در مایع حل می‌شود؛ به همین دلیل توقف‌های کاهش فشار (Decompression Stops) حیاتی‌اند.",
            en: "Gas solubility rises with pressure—making slow ascents and safety stops essential to exhale nitrogen gradually.",
          },
        },
        {
          title: { fa: "کاربردهای واقعی در برابر ادعاهای اغراق‌آمیز", en: "Evidence-based hyperbaric uses" },
          detail: {
            fa: "اتاق هایپرباریک علاوه بر غواصی، برای مسمومیت شدید مونوکسید کربن و برخی زخم‌های مقاوم دیابتی شواهد قوی دارد، نه همهٔ ادعاهای ضدپیری.",
            en: "Beyond diving bends, hyperbaric therapy is well-evidenced for carbon monoxide poisoning and select non-healing wounds—not unproven anti-aging claims.",
          },
        },
      ],
      vocab: ["Decompression Sickness", "Hyperbaric Oxygen Therapy", "Ischemia"],
    },
    {
      id: "med-cr-15",
      difficulty: "senior",
      tags: ["Aviation Medicine", "G-LOC"],
      question: {
        fa: "در طب هوافضا، چرا خلبانان جنگنده در مانورهای سنگین دچار `G-LOC` (بیهوشی ناشی از شتاب) می‌شوند و فضانوردان چرا دچار پوکی استخوان می‌گردند؟",
        en: "In aerospace medicine, why do fighter pilots risk G-LOC during tight turns, and why do astronauts lose bone mass in orbit?",
      },
      quickAnswer: {
        fa: "در شتاب بالای روبه‌پایین (+Gz)، خون آن‌قدر سنگین می‌شود که قلب نمی‌تواند آن را به مغز برساند و ظرف چند ثانیه بیهوشی (G-LOC) رخ می‌دهد؛ برعکس، در بی‌وزنی فضا نبودن فشار جاذبه روی استخوان‌ها پیام بازسازی استخوانی را خاموش می‌کند و باعث استئوپنی فضایی می‌شود.",
        en: "Under high +Gz acceleration, blood pools heavily in the legs faster than the heart can perfuse the brain, causing blackout within seconds (G-LOC). Conversely, microgravity removes mechanical loading on the skeleton, shutting down bone-building signals (spaceflight osteopenia).",
      },
      steps: [
        {
          title: { fa: "لباس ضدشتاب (G-Suit) و مانور تنفسی", en: "Countermeasures against G-LOC" },
          detail: {
            fa: "کیسه‌های بادی لباس خلبان پاها و شکم را می‌فشارند و مانور تنفسی-عضلانی فشار خون شریانی به مغز را بالا نگه می‌دارد.",
            en: "Inflatable G-suits compress legs/abdomen while anti-G straining maneuvers sustain arterial pressure to the brain.",
          },
        },
        {
          title: { fa: "درس فضانوردان برای زمین", en: "What orbit teaches Earth medicine" },
          detail: {
            fa: "فضانوردان برای جلوگیری از تحلیل استخوان، روزانه ۲ ساعت تمرین مقاومتی انجام می‌دهند—همان منطقی که در زمین با اسکن DEXA برای پیشگیری از پوکی استخوان پیگیری می‌شود.",
            en: "Astronauts perform 2 hours of daily resistance exercise to preserve bone density—the same loading principle monitored on Earth via DEXA scans.",
          },
        },
      ],
      vocab: ["G-LOC (Aviation Medicine)", "Spaceflight Osteopenia", "DEXA Scan", "Orthostatic Hypotension"],
    },
  ],
};
