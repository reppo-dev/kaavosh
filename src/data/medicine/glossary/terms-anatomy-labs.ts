import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Medicine Glossary (Part 1/6): Anatomy & Organ Systems (18) + Lab Reports & Biomarkers (20) = 38 terms.
 * Consumed by: src/data/medicine/glossary/index.ts & /domains/medicine/glossary.
 */
export const medicineTermsAnatomyLabs: GlossaryTerm[] = [
  /* ───────────── Anatomy & Organ Systems (18) ───────────── */
  {
    term: "Homeostasis",
    fa: "هم‌ایستایی (تعادل درونی بدن)",
    category: "anatomy-body-systems",
    definition: {
      fa: "توانایی بدن در ثابت نگه داشتن شرایط حیاتی درونی (مانند دمای ۳۷ درجه، pH خون و قند خون) در محدودهٔ امن، حتی وقتی محیط بیرون تغییر می‌کند.",
      en: "The body's continuous self-regulation to keep vital internal variables—temperature, blood pH, fluid balance, and glucose—within narrow safe limits.",
    },
    analogy: {
      fa: "مثل ترموستات هوشمند خانه که اگر هوا سرد شود بخاری و اگر گرم شود کولر را روشن می‌کند.",
      en: "Like a smart home thermostat turning heating or cooling on automatically to hold a steady temperature.",
    },
    inConversation: {
      fa: "«لرزیدن در سرما و عرق‌کردن در گرما هر دو ابزارهای هم‌ایستایی برای حفظ دمای هستهٔ بدن هستند.»",
      en: "“Shivering in cold weather and sweating in heat are both homeostasis reflexes protecting core temperature.”",
    },
    related: ["Autonomic Nervous System", "Metabolism", "Hypothermia"],
  },
  {
    term: "Endothelium",
    fa: "اندوتلیوم (لایهٔ درونی رگ‌ها)",
    category: "anatomy-body-systems",
    definition: {
      fa: "لایهٔ تک‌سلولی و بسیار ظریف پوشانندهٔ سطح داخلی تمام رگ‌های خونی که نیتریک اکسید ترشح می‌کند، گشاد و تنگ‌شدن رگ را تنظیم کرده و مانع لخته‌شدن بی‌موقع خون می‌شود.",
      en: "The single-cell inner lining of all blood vessels that regulates vessel dilation via nitric oxide, controls permeability, and prevents abnormal clotting.",
    },
    analogy: {
      fa: "مثل پوشش تفلونِ زنده و هوشمند داخل لوله‌های آب که هم جریان را روان نگه می‌دارد و هم قطر لوله را تنظیم می‌کند.",
      en: "Like a living, responsive Teflon coating inside arteries that keeps blood flowing smoothly and widens vessels on demand.",
    },
    inConversation: {
      fa: "«فشار خون بالا و دخانیات ابتدا به اندوتلیوم آسیب می‌زنند و زمینهٔ رسوب پلاک چربی را فراهم می‌کنند.»",
      en: "“Chronic hypertension and smoking injure the endothelium first, opening the door to arterial plaque.”",
    },
    related: ["Atherosclerosis", "Hypertension", "LDL-C"],
  },
  {
    term: "Lymphatic System",
    fa: "دستگاه لنفاوی",
    category: "anatomy-body-systems",
    definition: {
      fa: "شبکه‌ای از رگ‌ها و غدد لنفاوی در سراسر بدن که مایعات اضافی بافت‌ها را جمع‌آوری و تصفیه می‌کند، چربی‌های جذب‌شده از روده را می‌برد و پایگاه گشتی سلول‌های ایمنی است.",
      en: "A body-wide drainage and surveillance network of vessels and lymph nodes that recycles tissue fluid, transports dietary fats, and houses immune cells.",
    },
    analogy: {
      fa: "مثل شبکهٔ زهکشی شهری که ایستگاه‌های بازرسی امنیتی (غدد لنفاوی) سر راهش کار گذاشته شده‌اند.",
      en: "Like a city's stormwater drainage network fitted with security checkpoints (lymph nodes) along every route.",
    },
    inConversation: {
      fa: "«تورم غدد لنفاوی گردن هنگام گلودرد نشانهٔ فعالیت شدید سیستم ایمنی در دستگاه لنفاوی است.»",
      en: "“Swollen lymph nodes in your neck during a sore throat mean immune cells are actively multiplying in the lymphatic system.”",
    },
    related: ["Innate Immunity", "Adaptive Immunity", "Metastasis"],
  },
  {
    term: "Mitochondria",
    fa: "میتوکندری (نیروگاه سلول)",
    category: "anatomy-body-systems",
    definition: {
      fa: "اندامک‌های درون سلول‌ها که با استفاده از اکسیژن، گلوکز و اسیدهای چرب، مولکول انرژی ATP تولید می‌کنند؛ قلب و عضلات بیشترین تراکم میتوکندری را دارند.",
      en: "Intracellular organelles that convert oxygen, glucose, and fatty acids into ATP energy—densely packed inside heart and skeletal muscle cells.",
    },
    analogy: {
      fa: "مثل نیروگاه‌های برق محلی در هر سلول که سوخت خام را به برق قابل مصرف (ATP) تبدیل می‌کنند.",
      en: "Like miniature power plants inside every cell converting raw fuel into usable electrical currency (ATP).",
    },
    inConversation: {
      fa: "«تمرین هوازی منظم تعداد و کارایی میتوکندری‌ها را در عضلات افزایش می‌دهد.»",
      en: "“Consistent aerobic training increases both mitochondrial density and metabolic efficiency in muscle.”",
    },
    related: ["Metabolism", "Basal Metabolic Rate (BMR)", "Apoptosis"],
  },
  {
    term: "Microvilli",
    fa: "ریزپرزهای روده",
    category: "anatomy-body-systems",
    definition: {
      fa: "برجستگی‌های میکروسکوپی انگشت‌مانند روی سطح سلول‌های رودهٔ باریک که سطح تماس جذب مواد مغذی را ده‌ها برابر بزرگ‌تر می‌کنند.",
      en: "Microscopic finger-like projections coating small-intestine cells that multiply surface area dramatically for nutrient absorption.",
    },
    analogy: {
      fa: "مثل پرزهای یک حولهٔ حمام که نسبت به یک پارچهٔ صاف، آب بسیار بیشتری جذب می‌کند.",
      en: "Like the terry loops on a bath towel soaking up far more water than a flat bedsheet.",
    },
    inConversation: {
      fa: "«در بیماری سلیاک، واکنش ایمنی به گلوتن باعث صاف‌شدن ریزپرزهای روده و سوءجذب آهن و ویتامین‌ها می‌شود.»",
      en: "“In celiac disease, gluten-triggered inflammation flattens intestinal microvilli and impairs nutrient absorption.”",
    },
    related: ["Peristalsis", "Gut Microbiome", "Micronutrients"],
  },
  {
    term: "Peristalsis",
    fa: "حرکات دودی (پریستالسیس)",
    category: "anatomy-body-systems",
    definition: {
      fa: "موج‌های منظم و غیرارادی انقباض عضلات صاف در دیوارهٔ مری، معده و روده‌ها که غذا را حتی برخلاف جاذبه به جلو می‌راند.",
      en: "Rhythmic, involuntary waves of smooth-muscle contraction that propel food and fluid along the esophagus, stomach, and intestines.",
    },
    analogy: {
      fa: "مثل فشردن انتهای تیوپ خمیردندان و حرکت دادن انگشت به سمت جلو برای بیرون راندن محتویات.",
      en: "Like squeezing a tube of toothpaste from bottom to top to push contents steadily forward.",
    },
    inConversation: {
      fa: "«فیبر غذایی حجم مدفوع را مناسب نگه می‌دارد و حرکات دودی روده را تحریک می‌کند.»",
      en: "“Dietary fiber adds bulk that stimulates healthy intestinal peristalsis.”",
    },
    related: ["Microvilli", "Dietary Fiber", "Parasympathetic Nervous System"],
  },
  {
    term: "Nephron",
    fa: "نفرون (واحد تصفیهٔ کلیه)",
    category: "anatomy-body-systems",
    definition: {
      fa: "واحد ساختاری و عملکردی میکروسکوپی در کلیه‌ها (حدود یک میلیون نفرون در هر کلیه) که خون را فیلتر می‌کند، آب و املاح لازم را بازجذب کرده و مواد زائد را به‌صورت ادرار دفع می‌کند.",
      en: "The microscopic filtering unit of the kidney (~1 million per kidney) that filters blood plasma, reabsorbs vital water and electrolytes, and excretes waste.",
    },
    analogy: {
      fa: "مثل یک میلیون کارگاه تصفیهٔ آب ریز که شبانه‌روز خون را پاک و فشار مایعات بدن را تنظیم می‌کنند.",
      en: "Like a million tiny water-treatment plants running 24/7 to clean blood and balance electrolytes.",
    },
    inConversation: {
      fa: "«کنترل فشار خون و قند خون بهترین راه محافظت از نفرون‌ها در برابر افت eGFR است.»",
      en: "“Controlling blood pressure and glucose is the best way to protect nephrons and preserve eGFR.”",
    },
    related: ["eGFR", "Electrolytes", "Hypertension"],
  },
  {
    term: "Alveoli",
    fa: "کیسه‌های هوایی ریه (آلوئول‌ها)",
    category: "anatomy-body-systems",
    definition: {
      fa: "صدها میلیون کیسهٔ هوایی بسیار نازک در انتهای نایژک‌های ریه که در آنجا اکسیژن وارد خون می‌شود و دی‌اکسیدکربن برای بازدم خارج می‌گردد.",
      en: "Hundreds of millions of paper-thin air sacs at the tips of lung airways where oxygen diffuses into blood and carbon dioxide exits.",
    },
    analogy: {
      fa: "مثل خوشه‌های میکروسکوپی انگور که اگر پوستشان را پهن کنی، مساحتی به‌اندازهٔ نصف زمین تنیس می‌سازند.",
      en: "Like microscopic clusters of grapes whose combined surface area would cover half a tennis court.",
    },
    inConversation: {
      fa: "«در ذات‌الریه، جمع‌شدن مایع در آلوئول‌ها تبادل اکسیژن را سخت می‌کند و عدد SpO2 را پایین می‌آورد.»",
      en: "“In pneumonia, fluid inside the alveoli impairs oxygen transfer and can lower SpO2 readings.”",
    },
    related: ["Pulse Oximetry (SpO2)", "Hemoglobin", "Spirometry"],
  },
  {
    term: "Fascia",
    fa: "فاشیا (بافت همبند پوشاننده)",
    category: "anatomy-body-systems",
    definition: {
      fa: "شبکهٔ سه‌بعدی از بافت همبند کلاژنی که عضلات، استخوان‌ها، اعصاب و اندام‌ها را در بر می‌گیرد، نیرو را منتقل می‌کند و لغزش نرم بافت‌ها را ممکن می‌سازد.",
      en: "A continuous three-dimensional web of collagen-rich connective tissue wrapping muscles, bones, nerves, and organs to transmit force and enable glide.",
    },
    analogy: {
      fa: "مثل غشای سفیدرنگ نازکی که پره‌های پرتقال را هم از هم جدا می‌کند و هم یکپارچه کنار هم نگه می‌دارد.",
      en: "Like the white fibrous web inside an orange that separates every segment while holding the whole fruit together.",
    },
    inConversation: {
      fa: "«التهاب فاشیای کف پا (Plantar Fasciitis) عامل شایع درد تیز پاشنه در اولین قدم‌های صبح است.»",
      en: "“Plantar fasciitis is irritation of the thick fascia band under the foot, often felt sharpest on the first morning steps.”",
    },
    related: ["Synovial Joint", "Inflammation", "Homeostasis"],
  },
  {
    term: "Synovial Joint",
    fa: "مفصل سینوویال (مفصل متحرک)",
    category: "anatomy-body-systems",
    definition: {
      fa: "مفاصلی مانند زانو، شانه و لگن که با غضروف صاف و کپسولی پر از مایع لغزندهٔ سینوویال پوشیده شده‌اند تا استخوان‌ها بدون اصطکاک حرکت کنند.",
      en: "Freely movable joints—such as knees, hips, and shoulders—lined with smooth cartilage and lubricated by viscous synovial fluid.",
    },
    analogy: {
      fa: "مثل بلبرینگ روغن‌کاری‌شده‌ای که حرکت سنگین را نرم و بی‌اصطکاک نگه می‌دارد.",
      en: "Like a sealed, oil-lubricated ball bearing that lets heavy loads move smoothly without grinding.",
    },
    inConversation: {
      fa: "«حرکت منظم و بدون ضربه باعث گردش مایع سینوویال و تغذیهٔ غضروف مفصل زانو می‌شود.»",
      en: "“Gentle regular movement circulates synovial fluid, which nourishes joint cartilage.”",
    },
    related: ["Fascia", "Inflammation", "DEXA Scan"],
  },
  {
    term: "Autonomic Nervous System",
    fa: "دستگاه عصبی خودکار",
    category: "anatomy-body-systems",
    definition: {
      fa: "شاخه‌ای از سیستم عصبی که بدون نیاز به فکر آگاهانه، ضربان قلب، فشار خون، تنفس، گوارش و دمای بدن را از طریق دو بال سمپاتیک و پاراسمپاتیک مدیریت می‌کند.",
      en: "The involuntary branch of the nervous system running heart rate, blood pressure, digestion, and breathing automatically via sympathetic and parasympathetic arms.",
    },
    analogy: {
      fa: "مثل خلبان خودکار هواپیما که در پس‌زمینه صدها سیستم حیاتی را هم‌زمان کنترل می‌کند.",
      en: "Like an aircraft autopilot silently managing vital instruments while you focus on the destination.",
    },
    inConversation: {
      fa: "«تغییرپذیری ضربان قلب (HRV) یکی از شاخص‌های کلیدی تعادل دستگاه عصبی خودکار است.»",
      en: "“Heart Rate Variability is a practical window into Autonomic Nervous System balance.”",
    },
    related: ["Sympathetic Nervous System", "Parasympathetic Nervous System", "Heart Rate Variability (HRV)"],
  },
  {
    term: "Sympathetic Nervous System",
    fa: "سیستم عصبی سمپاتیک (جنگ یا گریز)",
    category: "anatomy-body-systems",
    definition: {
      fa: "شاخهٔ پدال گاز دستگاه عصبی خودکار که در زمان خطر، ورزش یا استرس حاد ضربان قلب را بالا می‌برد، راه‌های هوایی را باز می‌کند و انرژی را به عضلات هدایت می‌نماید.",
      en: "The 'fight-or-flight' accelerator arm of the autonomic nervous system that raises heart rate, widens airways, and mobilizes fuel during threat or exertion.",
    },
    analogy: {
      fa: "مثل پدال گاز ماشین که برای سبقت گرفتن یا فرار از خطر فوری دور موتور را بالا می‌برد.",
      en: "Like pressing the gas pedal to accelerate quickly out of danger.",
    },
    inConversation: {
      fa: "«فعال‌ماندن مزمن سیستم سمپاتیک به دلیل استرس مداوم، خواب عمیق و هضم غذا را مختل می‌کند.»",
      en: "“Staying stuck in chronic sympathetic overdrive disrupts deep sleep and digestion.”",
    },
    related: ["Autonomic Nervous System", "Parasympathetic Nervous System", "HPA Axis"],
  },
  {
    term: "Parasympathetic Nervous System",
    fa: "سیستم عصبی پاراسمپاتیک (استراحت و هضم)",
    category: "anatomy-body-systems",
    definition: {
      fa: "شاخهٔ ترمز و ترمیم دستگاه عصبی خودکار که ضربان قلب را آرام می‌کند، گوارش را فعال می‌سازد و بدن را وارد حالت بازسازی، خواب و ریکاوری می‌کند.",
      en: "The 'rest-and-digest' brake arm of the autonomic nervous system that slows heart rate, promotes digestion, and drives cellular recovery.",
    },
    analogy: {
      fa: "مثل پدال ترمز و حالت پارک که اجازه می‌دهد موتور خنک شود و سرویس و سوخت‌گیری انجام بگیرد.",
      en: "Like shifting into cruise and parking in the garage so maintenance and refueling can happen.",
    },
    inConversation: {
      fa: "«بازدم‌های آرام و طولانی عصب واگ را تحریک کرده و سیستم پاراسمپاتیک را فعال می‌کنند.»",
      en: "“Slow, extended exhales stimulate the vagus nerve and shift the body toward parasympathetic tone.”",
    },
    related: ["Autonomic Nervous System", "Vagus Nerve", "Heart Rate Variability (HRV)"],
  },
  {
    term: "Vagus Nerve",
    fa: "عصب واگ (عصب دهم جمجمه‌ای)",
    category: "anatomy-body-systems",
    definition: {
      fa: "بلندترین عصب دستگاه پاراسمپاتیک که از ساقهٔ مغز تا قلب، ریه و روده امتداد دارد و بزرگراه دوطرفهٔ پیام‌رسانی میان مغز و اندام‌های درونی است.",
      en: "The primary highway of the parasympathetic system running from the brainstem to the heart, lungs, and gut, carrying two-way brain-body signals.",
    },
    analogy: {
      fa: "مثل فیبر نوری اصلی میان مرکز فرماندهی (مغز) و قلب و دستگاه گوارش.",
      en: "Like a high-speed fiber-optic trunk line linking headquarters (the brain) with the heart and digestive tract.",
    },
    inConversation: {
      fa: "«بخش بزرگی از ارتباط محور مغز و روده از طریق سیگنال‌های عصب واگ منتقل می‌شود.»",
      en: "“A large share of gut-brain signaling travels straight up the vagus nerve.”",
    },
    related: ["Parasympathetic Nervous System", "Gut Microbiome", "Heart Rate Variability (HRV)"],
  },
  {
    term: "Blood-Brain Barrier",
    fa: "سد خونی-مغزی (BBB)",
    category: "anatomy-body-systems",
    definition: {
      fa: "لایهٔ بسیار فشرده و انتخابی از سلول‌های دیوارهٔ مویرگ‌های مغز که به اکسیژن و گلوکز اجازهٔ عبور می‌دهد اما جلوی ورود بسیاری از سموم، میکروب‌ها و داروهای بزرگ را می‌گیرد.",
      en: "A tightly sealed endothelial shield lining brain capillaries that admits oxygen and glucose while blocking most toxins, microbes, and bulky drugs.",
    },
    analogy: {
      fa: "مثل نگهبانی فوق‌سخت‌گیر در ورودی اتاق سرور که فقط کارت‌های مجاز و کوچک را عبور می‌دهد.",
      en: "Like an ultra-strict VIP security checkpoint letting in only authorized small molecules.",
    },
    inConversation: {
      fa: "«آنتی‌هیستامین‌های نسل جدید طوری طراحی شده‌اند که از سد خونی-مغزی عبور نکنند و خواب‌آلودگی نیاورند.»",
      en: "“Second-generation antihistamines are designed not to cross the blood-brain barrier, avoiding drowsiness.”",
    },
    related: ["Endothelium", "Pharmacokinetics", "Neuron"],
  },
  {
    term: "Hepatic Portal System",
    fa: "سیستم ورید باب کبدی",
    category: "anatomy-body-systems",
    definition: {
      fa: "مسیر خونی اختصاصی که خون غنی از مواد مغذی و داروهای جذب‌شده از روده را پیش از ورود به گردش عمومی، مستقیماً برای پردازش و سم‌زدایی به کبد می‌برد.",
      en: "A dedicated venous route carrying nutrient- and drug-rich blood straight from the digestive tract to the liver before it reaches general circulation.",
    },
    analogy: {
      fa: "مثل گمرک مرکزی بندر که همهٔ محموله‌های وارداتی قبل از توزیع در شهر ابتدا از آنجا بررسی و پالایش می‌شوند.",
      en: "Like a central customs inspection hub where every imported shipment is screened before entering the city.",
    },
    inConversation: {
      fa: "«عبور داروهای خوراکی از سیستم ورید باب کبدی باعث پدیدهٔ متابولیسم عبور اول (First-Pass) می‌شود.»",
      en: "“Oral drugs route through the hepatic portal system first, creating first-pass liver metabolism.”",
    },
    related: ["First-Pass Metabolism", "ALT / AST (Liver Enzymes)", "Bioavailability"],
  },
  {
    term: "Bone Marrow",
    fa: "مغز استخوان",
    category: "anatomy-body-systems",
    definition: {
      fa: "بافت اسفنجی درون استخوان‌های بزرگ (مثل لگن و جناغ) که کارخانهٔ اصلی ساخت گلبول‌های قرمز، گلبول‌های سفید و پلاکت‌های خون است.",
      en: "The spongy tissue inside large bones (pelvis, sternum, femur) that manufactures red blood cells, white blood cells, and platelets.",
    },
    analogy: {
      fa: "مثل ضرابخانه و کارخانهٔ مرکزی که مدام سلول‌های تازهٔ خون را تولید و روانهٔ رگ‌ها می‌کند.",
      en: "Like a central mint continuously stamping out fresh oxygen carriers, immune guards, and clotting cells.",
    },
    inConversation: {
      fa: "«وقتی هر سه ردهٔ CBC هم‌زمان افت کنند، پزشک ممکن است عملکرد مغز استخوان را بررسی کند.»",
      en: "“When red cells, white cells, and platelets all drop together, doctors evaluate bone marrow function.”",
    },
    related: ["Stem Cell", "CBC (Complete Blood Count)", "WBC (White Blood Cells)"],
  },
  {
    term: "Stem Cell",
    fa: "سلول بنیادی",
    category: "anatomy-body-systems",
    definition: {
      fa: "سلول‌های تمایزنیافته‌ای که هم می‌توانند خودشان را تکثیر کنند و هم به انواع تخصصی سلول‌ها (مثل سلول خونی، عصبی یا عضلانی) تبدیل شوند.",
      en: "Unspecialized cells capable of self-renewal and differentiating into specialized cell types such as blood, nerve, or heart cells.",
    },
    analogy: {
      fa: "مثل کارت جوکر در بازی یا کارآموز همه‌فن‌حریفی که می‌تواند بسته به نیاز بدن هر تخصصی بگیرد.",
      en: "Like a biological wildcard that can train into whichever specialist cell a damaged tissue needs.",
    },
    inConversation: {
      fa: "«پیوند سلول‌های بنیادی خونساز برای بازسازی مغز استخوان در برخی سرطان‌های خون به کار می‌رود.»",
      en: "“Hematopoietic stem cell transplants help rebuild healthy bone marrow in certain blood cancers.”",
    },
    related: ["Bone Marrow", "Organoid", "Gene Therapy"],
  },

  /* ───────────── Lab Reports & Biomarkers (20) ───────────── */
  {
    term: "Biomarker",
    fa: "نشانگر زیستی (بیومارکر)",
    category: "lab-blood-panels",
    definition: {
      fa: "یک شاخص عینی و قابل‌اندازه‌گیری در خون، بافت یا تصویربرداری (مانند HbA1c، فشار خون یا CRP) که وضعیت یک فرایند طبیعی، بیماری یا پاسخ به درمان را نشان می‌دهد.",
      en: "An objectively measurable biological signal—from blood tests to scans—indicating normal physiology, disease risk, or treatment response.",
    },
    analogy: {
      fa: "مثل آمپر دما و چراغ فشار روغن در داشبورد خودرو که پیش از خرابی موتور هشدار می‌دهند.",
      en: "Like dashboard gauges measuring oil pressure and engine temperature before a breakdown occurs.",
    },
    inConversation: {
      fa: "«پزشک برای ارزیابی التهاب پنهان عروق، hs-CRP را به‌عنوان نشانگر زیستی تکمیلی درخواست داد.»",
      en: "“The clinician ordered hs-CRP as an additional cardiovascular biomarker.”",
    },
    related: ["HbA1c", "CRP / hs-CRP", "Reference Range"],
  },
  {
    term: "CBC (Complete Blood Count)",
    fa: "شمارش کامل سلول‌های خون (CBC)",
    category: "lab-blood-panels",
    definition: {
      fa: "رایج‌ترین آزمایش پایهٔ خون که سه گروه اصلی سلول‌های خون را می‌سنجد: گلبول‌های قرمز (حمل اکسیژن)، گلبول‌های سفید (ایمنی) و پلاکت‌ها (انعقاد).",
      en: "The foundational blood test counting red blood cells (oxygen), white blood cells (immunity), and platelets (clotting) alongside hemoglobin and cell size.",
    },
    analogy: {
      fa: "مثل آمار سرشماری کامل نیروی کار یک شهر: کامیون‌های باربری (گلبول قرمز)، پلیس (گلبول سفید) و تیم تعمیرات (پلاکت).",
      en: "Like a city workforce census counting delivery trucks (RBCs), security officers (WBCs), and road-repair crews (platelets).",
    },
    inConversation: {
      fa: "«در برگهٔ CBC، پایین‌بودن هموگلوبین همراه با MCV کوچک اغلب سرنخ کم‌خونی فقر آهن است.»",
      en: "“On a CBC, low hemoglobin paired with a low MCV commonly points toward iron-deficiency anemia.”",
    },
    related: ["Hemoglobin", "MCV (Mean Corpuscular Volume)", "WBC (White Blood Cells)"],
  },
  {
    term: "Hemoglobin",
    fa: "هموگلوبین (Hb)",
    category: "lab-blood-panels",
    definition: {
      fa: "پروتئین آهن‌دار درون گلبول‌های قرمز که اکسیژن را در ریه به خود می‌چسباند و به تمام بافت‌های بدن می‌رساند؛ افت آن یعنی کم‌خونی (Anemia).",
      en: "The iron-rich protein inside red blood cells that binds oxygen in the lungs and delivers it throughout the body; low levels define anemia.",
    },
    analogy: {
      fa: "مثل صندلی‌های اکسیژن درون اتوبوس‌های گلبول قرمز که بدون آهن ساخته نمی‌شوند.",
      en: "Like oxygen seats bolted inside red blood cell buses—without iron, you cannot build enough seats.",
    },
    inConversation: {
      fa: "«خستگی مداوم و تنگی نفس در پله‌ها باعث شد پزشک سطح هموگلوبین و فریتین را چک کند.»",
      en: "“Persistent fatigue on stairs prompted a check of hemoglobin and ferritin levels.”",
    },
    related: ["CBC (Complete Blood Count)", "Ferritin", "Pulse Oximetry (SpO2)"],
  },
  {
    term: "Hematocrit",
    fa: "هماتوکریت (Hct)",
    category: "lab-blood-panels",
    definition: {
      fa: "درصدی از حجم کل خون که توسط گلبول‌های قرمز اشغال شده است (معمولاً حدود ۳۶ تا ۵۰ درصد)؛ در کم‌آبی شدید کاذب بالا و در کم‌خونی پایین می‌رود.",
      en: "The percentage of total blood volume occupied by red blood cells; rises with dehydration or altitude adaptation and falls in anemia.",
    },
    analogy: {
      fa: "اگر یک لیوان آب‌میوهٔ طبیعی را بگذاری ته‌نشین شود، نسبت ارتفاع پالپ به کل لیوان همان هماتوکریت است.",
      en: "Like letting orange juice settle and measuring what percentage of the glass is solid pulp versus liquid.",
    },
    inConversation: {
      fa: "«هماتوکریت اندکی بالا بعد از روزه‌داری یا کم‌نوشیدن آب ممکن است فقط نشانهٔ غلیظ‌شدن موقت خون باشد.»",
      en: "“A mildly elevated hematocrit after fasting can simply reflect mild dehydration concentrating the blood.”",
    },
    related: ["Hemoglobin", "CBC (Complete Blood Count)", "Dehydration & ORS"],
  },
  {
    term: "MCV (Mean Corpuscular Volume)",
    fa: "میانگین حجم گلبول قرمز (MCV)",
    category: "lab-blood-panels",
    definition: {
      fa: "اندازهٔ متوسط هر گلبول قرمز؛ کمک می‌کند نوع کم‌خونی را تفکیک کنیم: MCV پایین (گلبول ریز، مثل فقر آهن/تالاسمی) و MCV بالا (گلبول درشت، مثل کمبود B12 یا فولات).",
      en: "Average size of a single red blood cell—a crucial clue separating microcytic anemias (iron deficiency, thalassemia) from macrocytic ones (B12/folate deficiency).",
    },
    analogy: {
      fa: "دانستن فقط «تعداد جعبه‌ها» کافی نیست؛ MCV می‌گوید جعبه‌ها کوچک‌تر از استانداردند یا بادکرده و بیش‌ازحد بزرگ.",
      en: "Counting delivery boxes isn't enough—MCV tells doctors whether the boxes are undersized or oversized.",
    },
    inConversation: {
      fa: "«به‌خاطر MCV بالای ۱۰۰، پزشک آزمایش ویتامین B12 و اسیدفولیک نوشت.»",
      en: "“Because MCV was above 100 fL, the physician checked vitamin B12 and folate.”",
    },
    related: ["CBC (Complete Blood Count)", "Hemoglobin", "Ferritin"],
  },
  {
    term: "Ferritin",
    fa: "فریتین (ذخیرهٔ آهن بدن)",
    category: "lab-blood-panels",
    definition: {
      fa: "پروتئینی که آهن را در سلول‌ها ذخیره می‌کند؛ بهترین شاخص برای سنجش ذخایر خالی یا پر آهن بدن — البته در التهاب حاد می‌تواند به شکل کاذب بالا برود.",
      en: "The primary iron-storage protein and best gauge of iron reserves, though acute inflammation can falsely elevate it as an acute-phase reactant.",
    },
    analogy: {
      fa: "آهن سرم مثل پول نقد توی جیب است که هر ساعت تغییر می‌کند، اما فریتین موجودی واقعی حساب پس‌انداز بانک است.",
      en: "Serum iron is pocket cash fluctuating all day; ferritin is your actual savings account balance.",
    },
    inConversation: {
      fa: "«هموگلوبینش هنوز نرمال بود اما فریتین پایین نشان داد انبار آهنش تقریباً خالی شده است.»",
      en: "“Her hemoglobin was still normal, yet low ferritin revealed nearly empty iron stores.”",
    },
    related: ["Hemoglobin", "MCV (Mean Corpuscular Volume)", "CRP / hs-CRP"],
  },
  {
    term: "Platelets",
    fa: "پلاکت‌ها (PLT)",
    category: "lab-blood-panels",
    definition: {
      fa: "تکه‌های سلولی ریز در خون که به محض بریدگی یا آسیب رگ به هم می‌چسبند و با تشکیل لختهٔ اولیه جلوی خونریزی را می‌گیرند.",
      en: "Tiny cell fragments in blood that rush to vessel injuries, clump together, and trigger clotting to stop bleeding.",
    },
    analogy: {
      fa: "مثل تیم تعمیرات سریع جاده که تا چاله‌ای در آسفالت باز شود، فوری آن را پر و مسدود می‌کنند.",
      en: "Like an emergency patching crew that instantly seals leaks in a punctured pipe.",
    },
    inConversation: {
      fa: "«کبودی‌های بی‌دلیل یا خونریزی طولانی لثه می‌تواند نشانهٔ افت تعداد یا اختلال عملکرد پلاکت‌ها باشد.»",
      en: "“Unexplained bruising or prolonged bleeding can signal low platelet counts or impaired platelet function.”",
    },
    related: ["CBC (Complete Blood Count)", "Bone Marrow", "Deep Vein Thrombosis (DVT)"],
  },
  {
    term: "WBC (White Blood Cells)",
    fa: "گلبول‌های سفید (لکوسیت‌ها)",
    category: "lab-blood-panels",
    definition: {
      fa: "سلول‌های مدافع سیستم ایمنی (شامل نوتروفیل‌ها، لنفوسیت‌ها، مونوسیت‌ها و ائوزینوفیل‌ها) که علیه باکتری‌ها، ویروس‌ها و عوامل بیگانه می‌جنگند.",
      en: "Immune defense cells—neutrophils, lymphocytes, monocytes, eosinophils—that detect and neutralize infections and cellular threats.",
    },
    analogy: {
      fa: "مثل نیروهای تخصصی امداد و امنیت بدن که هر زیرگروهش برای یک نوع تهدید آموزش دیده است.",
      en: "Like specialized emergency responders—neutrophils sprint first to bacteria, while lymphocytes coordinate targeted defense.",
    },
    inConversation: {
      fa: "«بالارفتن نوتروفیل‌ها در برگهٔ WBC اغلب به نفع عفونت باکتریایی است، نه ویروس ساده.»",
      en: "“A jump in neutrophils on the WBC differential often points toward a bacterial rather than viral process.”",
    },
    related: ["CBC (Complete Blood Count)", "Innate Immunity", "Pathogen (Virus vs Bacteria)"],
  },
  {
    term: "HbA1c",
    fa: "هموگلوبین گلیکوزیله (میانگین قند ۳ ماهه)",
    category: "lab-blood-panels",
    definition: {
      fa: "درصدی از هموگلوبین خون که طی حدود ۲ تا ۳ ماه گذشته به قند خون چسبیده است؛ تصویری پایدار و بدون تقلب از وضعیت قند خون، برخلاف یک آزمایش ناشتای لحظه‌ای.",
      en: "Percentage of hemoglobin molecules coated with glucose over the prior 2–3 months—a reliable long-term picture of blood sugar control.",
    },
    analogy: {
      fa: "قند ناشتا مثل یک عکس لحظه‌ای از ترافیک ساعت ۸ صبح است، اما HbA1c معدل کل ترم سه‌ماهه است.",
      en: "Fasting glucose is a single morning snapshot; HbA1c is your three-month semester GPA.",
    },
    inConversation: {
      fa: "«عدد HbA1c بین ۵.۷ تا ۶.۴ درصد در محدودهٔ پیش‌دیابت قرار می‌گیرد و بهترین زمان اصلاح سبک زندگی است.»",
      en: "“An HbA1c between 5.7% and 6.4% sits in the prediabetes zone—the ideal window for lifestyle intervention.”",
    },
    related: ["Fasting Blood Glucose", "Insulin Resistance", "Hemoglobin"],
  },
  {
    term: "Fasting Blood Glucose",
    fa: "قند خون ناشتا (FBS)",
    category: "lab-blood-panels",
    definition: {
      fa: "میزان گلوکز خون پس از ۸ تا ۱۲ ساعت ناشتایی (بدون غذا یا نوشیدنی کالری‌دار) که نشان می‌دهد بدن در حالت پایه چقدر خوب قند را تنظیم می‌کند.",
      en: "Blood sugar measured after an 8–12 hour fast, showing how effectively insulin and liver output regulate baseline glucose.",
    },
    analogy: {
      fa: "مثل سنجش دور آرام (Idle) موتور ماشین وقتی پایت روی پدال گاز نیست.",
      en: "Like checking a car's idle RPM when your foot is completely off the gas pedal.",
    },
    inConversation: {
      fa: "«استرس یا بدخوابی شب قبل آزمایش می‌تواند قند خون ناشتا را به‌طور موقت کمی بالاتر نشان دهد.»",
      en: "“Poor sleep or morning stress can nudge fasting blood glucose slightly higher via cortisol.”",
    },
    related: ["HbA1c", "Insulin", "Insulin Resistance"],
  },
  {
    term: "Lipid Panel",
    fa: "پنل چربی خون",
    category: "lab-blood-panels",
    definition: {
      fa: "مجموعه آزمایش‌های خون شامل کلسترول کل، LDL-C، HDL-C و تری‌گلیسرید که برای برآورد خطر قلبی-عروقی در کنار فشار خون و سبک زندگی تفسیر می‌شود.",
      en: "A blood panel measuring total cholesterol, LDL-C, HDL-C, and triglycerides used alongside blood pressure and history to estimate cardiovascular risk.",
    },
    analogy: {
      fa: "مثل گزارش ترافیک کشتی‌های حامل چربی در بزرگراه رگ‌ها: کدام کشتی‌ها بار را در دیواره رگ جا می‌گذارند و کدام جمع‌آوری می‌کنند.",
      en: "Like a shipping manifest showing which lipoprotein boats deposit cargo into artery walls and which clear it away.",
    },
    inConversation: {
      fa: "«پزشک گفت فقط به کلسترول کل نگاه نکن؛ نسبت تری‌گلیسرید، HDL و به‌خصوص ApoB در پنل چربی مهم‌تر است.»",
      en: "“Don't stare at total cholesterol alone—look at LDL-C, triglycerides, HDL-C, and ideally ApoB.”",
    },
    related: ["LDL-C", "HDL-C", "ApoB", "Triglycerides"],
  },
  {
    term: "LDL-C",
    fa: "کلسترول بد (لیپوپروتئین کم‌چگالی)",
    category: "lab-blood-panels",
    definition: {
      fa: "میزان کلسترول حمل‌شده توسط ذرات LDL؛ تجمع طولانی‌مدت ذرات LDL در دیوارهٔ سرخرگ‌ها محرک اصلی تشکیل پلاک و تنگی عروق (آترواسکلروز) است.",
      en: "Cholesterol mass carried inside low-density lipoprotein particles—chronically high levels drive plaque buildup inside arterial walls.",
    },
    analogy: {
      fa: "مثل کامیون‌های مصالح که اگر تعدادشان در جاده بیش از حد باشد، در دیوارهٔ تونل گیر می‌کنند و راه را تنگ می‌کنند.",
      en: "Like cargo trucks whose excess traffic leads to particles getting trapped inside arterial walls.",
    },
    inConversation: {
      fa: "«هدف مطلوب LDL-C برای یک فرد سالم با کسی که سابقهٔ سکته قلبی دارد کاملاً متفاوت است.»",
      en: "“The target LDL-C for a healthy 30-year-old is far less aggressive than for someone with prior heart disease.”",
    },
    related: ["Lipid Panel", "ApoB", "Atherosclerosis"],
  },
  {
    term: "HDL-C",
    fa: "کلسترول خوب (لیپوپروتئین پرچگالی)",
    category: "lab-blood-panels",
    definition: {
      fa: "کلسترول موجود در ذرات HDL که در انتقال معکوس کلسترول از بافت‌ها به کبد نقش دارد؛ عدد پایین آن اغلب با مقاومت به انسولین و کم‌تحرکی همراه است.",
      en: "Cholesterol carried by high-density lipoproteins involved in reverse cholesterol transport; low HDL-C often tracks with insulin resistance and inactivity.",
    },
    analogy: {
      fa: "مثل خودروهای پاک‌سازی جاده که بارهای اضافی را جمع‌آوری کرده و برای بازیافت به کبد برمی‌گردانند.",
      en: "Like cleanup crews helping shuttle excess cholesterol back to the liver for recycling.",
    },
    inConversation: {
      fa: "«بالابردن مصنوعی HDL-C با دارو نتوانست خطر قلبی را کم کند؛ اما ورزش منظم عملکرد واقعی ذرات HDL را بهتر می‌کند.»",
      en: "“Artificially raising HDL-C with pills didn't cut heart attacks, though exercise improves how HDL actually functions.”",
    },
    related: ["Lipid Panel", "LDL-C", "Triglycerides"],
  },
  {
    term: "ApoB",
    fa: "آپولیپوپروتئین B (تعداد ذرات پلاک‌ساز)",
    category: "lab-blood-panels",
    definition: {
      fa: "پروتئینی که دقیقاً یک نسخه از آن روی هر ذرهٔ پلاک‌ساز (LDL، VLDL و غیره) وجود دارد؛ بنابراین ApoB تعداد واقعی ذرات مخرب عروق را دقیق‌تر از LDL-C می‌شمارد.",
      en: "A structural protein appearing exactly once per atherogenic particle (LDL, VLDL, Lp(a)), making ApoB a more accurate count of plaque-forming particles than LDL-C.",
    },
    analogy: {
      fa: "LDL-C وزن کل بار کامیون‌ها را می‌گوید، اما ApoB تعداد خود کامیون‌ها را می‌شمارد؛ و ترافیک را تعداد کامیون‌ها می‌سازد!",
      en: "LDL-C weighs the cargo inside trucks, while ApoB counts the actual number of trucks jamming the highway.",
    },
    inConversation: {
      fa: "«در افراد با مقاومت به انسولین، ممکن است LDL-C عادی باشد اما ApoB بالا نشان دهد ذرات ریز و پرشمار در خون هست.»",
      en: "“In insulin resistance, LDL-C can look normal while elevated ApoB reveals lots of small, dense atherogenic particles.”",
    },
    related: ["LDL-C", "Lipid Panel", "Atherosclerosis"],
  },
  {
    term: "Triglycerides",
    fa: "تری‌گلیسرید",
    category: "lab-blood-panels",
    definition: {
      fa: "شکل اصلی ذخیره و حمل چربی انرژی‌زا در خون؛ مصرف زیاد قندهای ساده، آرد سفید، الکل و کالری مازاد باعث جهش تری‌گلیسرید می‌شود.",
      en: "The main form of stored and circulating dietary fat energy; elevated levels strongly reflect excess refined carbs, alcohol, or insulin resistance.",
    },
    analogy: {
      fa: "مثل باک سوخت یدکی در خون؛ اگر بیش از نیاز بسازی و نسوزانی، هم در کبد جمع می‌شود و هم به رگ‌ها آسیب می‌زند.",
      en: "Like reserve fuel canisters floating in blood—too many surplus canisters strain both the liver and arteries.",
    },
    inConversation: {
      fa: "«کاهش نوشیدنی‌های شیرین و پیاده‌روی روزانه معمولاً سریع‌ترین اثر را روی پایین‌آوردن تری‌گلیسرید دارد.»",
      en: "“Cutting liquid sugars and adding daily walks often drops triglycerides surprisingly fast.”",
    },
    related: ["Lipid Panel", "Insulin Resistance", "Omega-3 Fatty Acids"],
  },
  {
    term: "CRP / hs-CRP",
    fa: "پروتئین واکنشی C (شاخص التهاب)",
    category: "lab-blood-panels",
    definition: {
      fa: "پروتئینی که کبد در پاسخ به التهاب می‌سازد؛ CRP معمولی التهاب و عفونت حاد را نشان می‌دهد و نسخهٔ فوق‌حساس (hs-CRP) التهاب خفیف و مزمن عروق را می‌سنجد.",
      en: "A liver-produced inflammation marker: standard CRP spikes during acute infection or injury, while high-sensitivity hs-CRP gauges subtle chronic vascular inflammation.",
    },
    analogy: {
      fa: "مثل آژیر دود ساختمان: می‌گوید یک‌جایی آتش یا دود هست، اما خودش نمی‌گوید دقیقاً کدام اتاق!",
      en: "Like a smoke alarm: it confirms fire is present somewhere, even though you still need clues to locate the room.",
    },
    inConversation: {
      fa: "«اگر هنگام آزمایش hs-CRP سرما خورده باشید، عددش موقتاً بالا می‌رود و برای ارزیابی ریسک قلبی قابل اتکا نیست.»",
      en: "“Never interpret hs-CRP for heart risk while you have a cold—an acute infection spikes it temporarily.”",
    },
    related: ["Inflammation", "Biomarker", "Atherosclerosis"],
  },
  {
    term: "TSH",
    fa: "هورمون محرک تیروئید (TSH)",
    category: "lab-blood-panels",
    definition: {
      fa: "هورمونی که هیپوفیز در مغز ترشح می‌کند تا به تیروئید دستور کار بدهد؛ به شکل معکوس عمل می‌کند: TSH بالا یعنی تیروئید کم‌کار است و مغز دارد داد می‌زند تا بیشتر کار کند!",
      en: "Thyroid-Stimulating Hormone released by the pituitary gland; works inversely—high TSH usually means an underactive thyroid (hypothyroidism), while low TSH suggests overactivity.",
    },
    analogy: {
      fa: "مثل صدای مدیر کارخانه: وقتی کارگر (تیروئید) کند کار می‌کند، مدیر بلندتر صدا می‌زند (TSH بالا می‌رود).",
      en: "Like a thermostat calling louder for heat when the furnace (thyroid) is running too cold.",
    },
    inConversation: {
      fa: "«بسیاری از بیماران با دیدن TSH بالا فکر می‌کنند تیروئیدشان پرکار است، در حالی که معمولاً دقیقاً برعکس و کم‌کاری است.»",
      en: "“Patients often mistake high TSH for hyperthyroidism, when it actually means the pituitary is pushing an underactive thyroid.”",
    },
    related: ["Thyroid Hormones (T3/T4)", "Metabolism", "Homeostasis"],
  },
  {
    term: "eGFR",
    fa: "نرخ تخمینی تصفیهٔ کلیوی (eGFR)",
    category: "lab-blood-panels",
    definition: {
      fa: "برآوردی از میزان خونی که کلیه‌ها در هر دقیقه تصفیه می‌کنند (معمولاً بر اساس کراتینین خون، سن و جنس)؛ عدد بالای ۹۰ طبیعی و افت پایدار زیر ۶۰ نشانهٔ ضعف مزمن کلیه است.",
      en: "Estimated Glomerular Filtration Rate calculating how many milliliters of blood the kidneys filter per minute—above 90 is typical, while sustained values below 60 signal chronic kidney disease.",
    },
    analogy: {
      fa: "مثل دبی خروجی یک دستگاه تصفیهٔ آب بر حسب لیتر در دقیقه که نشان می‌دهد فیلترها چقدر باز و سالم‌اند.",
      en: "Like the flow rate of a water filter in liters per minute telling you how clear the membranes remain.",
    },
    inConversation: {
      fa: "«ورزشکاران با تودهٔ عضلانی زیاد ممکن است کراتینین کمی بالاتر داشته باشند و نیاز به بررسی سیستاتین C کنار eGFR باشد.»",
      en: "“Very muscular athletes can have slightly higher creatinine, so clinicians sometimes confirm eGFR with Cystatin C.”",
    },
    related: ["Nephron", "Hypertension", "Reference Range"],
  },
  {
    term: "ALT / AST (Liver Enzymes)",
    fa: "آنزیم‌های کبدی (ALT و AST)",
    category: "lab-blood-panels",
    definition: {
      fa: "آنزیم‌هایی که درون سلول‌های کبد (و در مورد AST در عضلات هم) قرار دارند؛ بالا رفتن آن‌ها در خون نشان می‌دهد تعدادی از سلول‌های کبد دچار فشار، التهاب یا آسیب شده‌اند.",
      en: "Enzymes stored inside liver cells (AST is also in muscle) that leak into the bloodstream when liver cells are stressed by fatty liver, viruses, alcohol, or medications.",
    },
    analogy: {
      fa: "مثل نشت روغن روی زمین پارکینگ: خود آنزیم‌ها کارشان خوب است، اما دیده‌شدن زیادشان بیرون از سلول یعنی دیوارهٔ سلول‌ها نشت کرده است.",
      en: "Like motor oil spotted on the garage floor—the oil belongs inside the engine, so finding it outside signals cell stress.",
    },
    inConversation: {
      fa: "«تمرین سنگین بدنسازی روز قبل آزمایش می‌تواند AST را از منبع عضلانی موقتاً بالا ببرد، در حالی که ALT اختصاصی‌تر برای کبد است.»",
      en: "“Heavy weightlifting can bump AST from muscle breakdown, whereas ALT is much more specific to the liver.”",
    },
    related: ["Hepatic Portal System", "First-Pass Metabolism", "Drug Interaction"],
  },
  {
    term: "Reference Range",
    fa: "بازهٔ مرجع آزمایشگاه",
    category: "lab-blood-panels",
    definition: {
      fa: "محدوده‌ای که ۹۵ درصد افرادِ ظاهراً سالم یک جمعیت در آن قرار می‌گیرند؛ بنابراین ۵ درصد افراد سالم به‌طور طبیعی کمی بیرون از بازه می‌افتند و یک عدد قرمز همیشه به معنی بیماری نیست.",
      en: "The statistical interval covering the middle 95% of a healthy reference population—meaning 5% of healthy people fall slightly outside by chance alone.",
    },
    analogy: {
      fa: "مثل سایز کفش رایج جمعیت بین ۳۶ تا ۴۵: اگر پای کسی ۴۶ باشد غیرمعمول است، اما لزوماً بیمار نیست.",
      en: "Like average shoe sizes: wearing size 13 sits outside the middle 95% without meaning anything is broken.",
    },
    inConversation: {
      fa: "«اگر ۲۰ آزمایش هم‌زمان بدهید، صرفاً از نظر آماری شانس بالایی هست که یکی‌دوتا کمی بیرون از بازهٔ مرجع باشد.»",
      en: "“Run twenty lab markers at once and pure probability makes one mildly out-of-range flag very likely.”",
    },
    related: ["Biomarker", "False Positive / False Negative", "Screening vs Diagnostic Test"],
  },
];
