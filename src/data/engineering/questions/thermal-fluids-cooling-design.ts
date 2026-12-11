import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Engineering Questions Track 5/8: Thermodynamics, Fluids & Thermal Cooling Design (15 Qs: 5 junior, 5 mid, 5 senior).
 * Consumed by: src/data/engineering/questions/index.ts
 */
export const thermalFluidsCoolingQuestions: InterviewField = {
  slug: "thermal-fluids-cooling-design",
  title: {
    fa: "ترمودینامیک، مکانیک سیالات و طراحی خنک‌کاری",
    en: "Thermodynamics, Fluid Mechanics & Cooling Design",
  },
  description: {
    fa: "از سه روش انتقال حرارت و مقاومت حرارتی هیت‌سینک تا لوله‌های حرارتی، اصل برنولی، عدد رینولدز، هیدرولیک و کاویتاسیون.",
    en: "From conduction/convection/radiation and heatsink thermal stacks to heat pipes, Bernoulli's principle, Reynolds number, hydraulics, and cavitation.",
  },
  icon: "fan",
  accent: "cyan",
  questions: [
    {
      id: "eng-tf-01",
      difficulty: "junior",
      tags: ["Conduction", "Convection", "Radiation"],
      question: {
        fa: "تفاوت سه مکانیزم انتقال حرارت «رسانش (Conduction)»، «همرفت (Convection)» و «تابش (Radiation)» چیست و هرکدام در خنک‌کاری یک کامپیوتر چه نقشی دارند؟",
        en: "How do Conduction, Convection, and Radiation differ, and how does each cool a computer processor?",
      },
      quickAnswer: {
        fa: "رسانش انتقال گرما از طریق تماس مستقیم جامدات است (تراشه ← خمیر سیلیکون ← پایهٔ هیت‌سینک). همرفت انتقال گرما توسط حرکت سیال مثل هوا یا آب است (فن هوا را از میان پره‌های هیت‌سینک می‌راند). تابش امواج مادون‌قرمز است که حتی در خلأ فضا کار می‌کند و برای قطعات داغ بدون فن قابل توجه است.",
        en: "Conduction moves heat through direct solid contact (CPU die → thermal paste → heatsink base). Convection carries heat away via moving fluid like air or water (fan blowing across fins). Radiation emits infrared waves—even across the vacuum of space.",
      },
      steps: [
        {
          title: { fa: "قانون فوریه در رسانش", en: "Fourier's law in conduction" },
          detail: {
            fa: "مس (۴۰۰ W/m·K) تقریباً دو برابر آلومینیوم (۲۰۵ W/m·K) و حدود ۲۲ برابر فولاد ضدزنگ گرما را سریع‌تر منتقل می‌کند.",
            en: "Copper (~400 W/m·K) conducts heat nearly 2× faster than aluminum (~205 W/m·K) and ~22× faster than stainless steel.",
          },
        },
        {
          title: { fa: "همرفت طبیعی در برابر اجباری", en: "Natural vs. forced convection" },
          detail: {
            fa: "افزودن حتی یک فن آرام (همرفت اجباری) ضریب انتقال حرارت سطح هیت‌سینک را ۵ تا ۱۰ برابر همرفت طبیعی افزایش می‌دهد.",
            en: "Adding even a gentle fan (forced convection) multiplies convective heat transfer 5–10× over passive natural convection.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در ماهواره‌های فضایی که هیچ هوایی برای همرفت نیست، تنها راه دفع گرما تابش با رادیاتورهای بزرگ است؟", en: "Why must spacecraft reject all waste heat solely through infrared radiators?" },
      ],
      visual: "heat-transfer-thermal-stack",
      vocab: ["Conduction", "Convection", "Radiation (Thermal)", "Heatsink"],
    },
    {
      id: "eng-tf-02",
      difficulty: "junior",
      tags: ["Thermodynamics", "Entropy", "Efficiency"],
      question: {
        fa: "«قانون اول» و «قانون دوم ترمودینامیک» به زبان ساده چه می‌گویند و چرا هیچ موتور حرارتی راندمان ۱۰۰٪ ندارد؟",
        en: "What do the First and Second Laws of Thermodynamics state in plain terms, and why can no heat engine ever hit 100% efficiency?",
      },
      quickAnswer: {
        fa: "قانون اول بقای انرژی است: انرژی نه خلق می‌شود نه نابود، فقط شکل عوض می‌کند (شیمیایی ← گرما + کار). قانون دوم (آنتروپی) جهت طبیعی فرآیندها را تعیین می‌کند: گرما خودبه‌خود فقط از جسم گرم به سرد می‌رود و بخشی از گرما همیشه ناگزیر به محیط سرد دفع می‌شود (سقف راندمان کارنو = 1 − Tcold/Thot).",
        en: "The First Law is conservation of energy (energy only converts forms). The Second Law (entropy) dictates direction: heat flows spontaneously only from hot to cold, forcing every heat engine to reject waste heat to a cold sink (Carnot ceiling η = 1 − Tcold/Thot).",
      },
      steps: [
        {
          title: { fa: "چرا کولر با درِ باز اتاق را خنک نمی‌کند؟", en: "Why an open fridge heats the kitchen" },
          detail: {
            fa: "یخچال یا کولر پمپ حرارتی است که با مصرف برق گرما را از داخل به رادیاتور پشتی می‌برد؛ اگر در یخچال باز باشد، کل گرمای برداشته‌شده به‌علاوهٔ برق کمپرسور داخل اتاق می‌ماند!",
            en: "A fridge pumps heat out of its box plus electrical compressor work into the back coils—leaving the door open nets extra heat in the room.",
          },
        },
        {
          title: { fa: "راندمان خودروی بنزینی در برابر برقی", en: "Gasoline vs. EV thermal efficiency" },
          detail: {
            fa: "موتور احتراق داخلی محدود به قانون کارنو است و فقط ۲۵ تا ۴۰٪ انرژی سوخت را به چرخ می‌رساند، ولی موتور الکتریکی محدودیت کارنو ندارد و به بالای ۹۰٪ می‌رسد.",
            en: "Combustion engines are Carnot-limited (~25–40% efficient), whereas electric motors convert electricity to torque directly at >90%.",
          },
        },
      ],
      followUps: [
        { fa: "چطور یک پمپ حرارتی (Heat Pump) می‌تواند با مصرف ۱ کیلووات برق، ۳ کیلووات گرما وارد خانه کند بدون آنکه قانون اول را نقض کند؟", en: "How can a heat pump deliver 3 kW of indoor heat from 1 kW of electricity without violating energy conservation?" },
      ],
      vocab: ["First Law of Thermodynamics", "Second Law & Entropy", "Specific Heat Capacity", "Electrical Power (Watt)"],
    },
    {
      id: "eng-tf-03",
      difficulty: "junior",
      tags: ["TIM", "Thermal Paste", "Heatsink"],
      question: {
        fa: "چرا بین تراشه (CPU/MOSFET) و هیت‌سینک حتماً باید «خمیر یا پد حرارتی (TIM)» زد و چرا زیاد زدن خمیر خودش مشکل‌ساز است؟",
        en: "Why must you apply a Thermal Interface Material (TIM) between a chip and heatsink, and why is too much paste counterproductive?",
      },
      quickAnswer: {
        fa: "در مقیاس میکرومتری، حتی صیقلی‌ترین سطوح فلزی پر از پستی‌وبلندی‌های میکروسکوپی هستند که با هوا پر می‌شوند و هوا عایق حرارتی وحشتناکی (۰.۰۲۶ W/m·K) است. TIM این حفره‌های هوا را با ماده‌ای بسیار رساناتر پر می‌کند؛ اما چون خودش از مس و آلومینیوم ضعیف‌تر است، باید یک لایهٔ فوق‌العاده نازک باشد.",
        en: "Microscopically, even polished metal faces are rough and trap insulating air pockets (0.026 W/m·K). TIM fills those voids with a much more conductive compound—but since TIM still conducts far worse than aluminum or copper, the bond line must stay paper-thin.",
      },
      steps: [
        {
          title: { fa: "خمیر حرارتی در برابر پد سیلیکونی", en: "Thermal paste vs. gap pads" },
          detail: {
            fa: "برای سطوح تخت با فشار بالا (مثل CPU) خمیر نازک بهترین است؛ اما روی یک برد با قطعات هم‌ارتفاع‌نبوده (مثل VRM و حافظه)، پدهای نرم Gap Pad فاصله‌های ۱ تا ۳ میلی‌متری را پر می‌کنند.",
            en: "Thin paste excels on flat high-pressure dies (CPUs), while compliant gap pads bridge 1–3 mm height tolerances across board VRMs and RAM.",
          },
        },
        {
          title: { fa: "ایزولاسیون الکتریکی در ماسفت‌های TO-220", en: "Electrical isolation on TO-220 MOSFETs" },
          detail: {
            fa: "پشت فلزی بسیاری از ماسفت‌ها به پایهٔ درین (ولتاژ بالا) وصل است؛ اگر چند ماسفت به یک هیت‌سینک مشترک بسته شوند، پد سیلیکونی یا میکا عایق الکتریکی الزامی است.",
            en: "A TO-220 metal tab is often live at Drain voltage; mounting multiple FETs to one heatsink requires an electrically insulating silicone or mica pad.",
          },
        },
      ],
      followUps: [
        { fa: "اثر «Pump-Out» در خمیرهای حرارتی لپ‌تاپ پس از صدها چرخهٔ داغ و سرد شدن چیست؟", en: "What is thermal paste 'pump-out' over repeated laptop heating/cooling cycles?" },
      ],
      visual: "heat-transfer-thermal-stack",
      vocab: ["Thermal Interface Material (TIM)", "Heatsink", "Conduction", "Thermal Resistance (Rth)"],
    },
    {
      id: "eng-tf-04",
      difficulty: "junior",
      tags: ["Pressure", "Hydraulics", "Pneumatics"],
      question: {
        fa: "تفاوت سیستم «هیدرولیک (روغن)» و «پنوماتیک (هوای فشرده)» چیست و چرا بیل مکانیکی هیدرولیکی است ولی ابزارهای کارخانه اغلب پنوماتیکی‌اند؟",
        en: "How do Hydraulic and Pneumatic systems differ, and why do excavators use hydraulics while factory grippers often use pneumatics?",
      },
      quickAnswer: {
        fa: "روغن هیدرولیک عملاً تراکم‌ناپذیر است و در فشارهای بسیار بالا (۱۵۰ تا ۳۵۰ بار) نیروهای ده‌تنی با موقعیت‌دهی صلب تولید می‌کند (اصل پاسکال). هوای فشردهٔ پنوماتیک تراکم‌پذیر است و در فشار ۶ تا ۸ بار کار می‌کند—ارزان، تمیز، بسیار سریع و ایمن در برابر نشتی، که برای جک‌های سریع خط مونتاژ ایده‌آل است.",
        en: "Hydraulic oil is practically incompressible and runs at 150–350 bar to generate multi-ton rigid force via Pascal's Law. Pneumatic air is compressible at 6–8 bar—clean, fast, cheap, and leak-tolerant for rapid factory pick-and-place cylinders.",
      },
      steps: [
        {
          title: { fa: "تکثیر نیرو با اصل پاسکال", en: "Force multiplication via Pascal's Law" },
          detail: {
            fa: "چون فشار در سیال بسته یکسان است (P = F/A)، اعمال ۱۰۰ نیوتن روی پیستون ۱ سانتی‌مترمربعی می‌تواند ۱۰۰۰ نیوتن روی پیستون ۱۰ سانتی‌مترمربعی تولید کند (به بهای حرکت یک‌دهم).",
            en: "Because enclosed pressure is uniform (P = F/A), 100 N on a 1 cm² piston outputs 1,000 N on a 10 cm² piston (at 1/10th the stroke).",
          },
        },
        {
          title: { fa: "اثر فنری هوا در پنوماتیک", en: "Spongy compliance of compressed air" },
          detail: {
            fa: "تراکم‌پذیری هوا باعث می‌شود نگه داشتن دقیق یک سیلندر پنوماتیکی در وسط کورس زیر بار متغیر دشوار باشد؛ معمولاً از ابتدا تا انتهای کورس (End-to-End) کار می‌کند.",
            en: "Air's springiness makes holding precise mid-stroke positions under changing loads hard, so pneumatics usually run hard-stop to hard-stop.",
          },
        },
      ],
      followUps: [
        { fa: "چرا هوای فشردهٔ کارخانه پیش از ورود به شیرهای پنوماتیکی باید از واحد مراقبت (فیلتر، رگولاتور و رطوبت‌گیر) عبور کند؟", en: "Why must factory compressed air pass through an FRL (filter, regulator, lubricator) unit?" },
      ],
      vocab: ["Hydraulic System", "Pneumatic System", "Pressure (Pascal / Bar)", "Actuator"],
    },
    {
      id: "eng-tf-05",
      difficulty: "junior",
      tags: ["Bernoulli", "Fluid Flow", "Venturi"],
      question: {
        fa: "«اصل برنولی (Bernoulli’s Principle)» چه رابطه‌ای بین سرعت و فشار سیال برقرار می‌کند و در چه ابزارهای واقعی دیده می‌شود؟",
        en: "What relationship does Bernoulli's Principle establish between fluid speed and pressure, and where do engineers harness it?",
      },
      quickAnswer: {
        fa: "در امتداد یک خط جریانِ سیال کم‌اصطکاک، هرجا سرعت سیال افزایش یابد (مثل عبور از گلویی تنگ ونتوری)، فشار استاتیک آن کاهش می‌یابد—این همان بقای انرژی بین انرژی فشاری و انرژی جنبشی است. این اصل در کاربراتور، اسپری رنگ، دبی‌سنج ونتوری و بخشی از نیروی برا (Lift) بال هواپیما عمل می‌کند.",
        en: "Along a streamline in low-viscosity flow, higher fluid velocity drops static pressure (P + ½ρv² + ρgh = constant)—energy conservation between pressure and kinetic energy. Engineers use it in Venturi flowmeters, atomizers, and wing aerodynamics.",
      },
      steps: [
        {
          title: { fa: "پیتوت تیوب در هواپیما", en: "Pitot tube airspeed sensing" },
          detail: {
            fa: "لولهٔ پیتوت اختلاف بین فشار سکون (جایی که سرعت هوا صفر می‌شود) و فشار استاتیک کنار بدنه را می‌سنجد تا سرعت دقیق پرواز را محاسبه کند.",
            en: "A Pitot tube compares stagnation pressure at its nose against static port pressure to compute exact airspeed.",
          },
        },
        {
          title: { fa: "محدودیت اصل برنولی ساده", en: "When simple Bernoulli breaks down" },
          detail: {
            fa: "در لوله‌های بلند با اصطکاک دیواره، سرعت‌های مافوق‌صوت (تراکم‌پذیر) یا وجود پمپ/توربین، باید افت فشار اصطکاکی و کار پمپ را به معادله اضافه کرد.",
            en: "Long rough pipes, pumps, or compressible supersonic flows require adding friction head loss and shaft work terms.",
          },
        },
      ],
      followUps: [
        { fa: "در یک دبی‌سنج ونتوری، چرا بخش خروجی (دیفیوزر) را با زاویهٔ ملایم باز می‌کنند تا افت فشار دائمی کم بماند؟", en: "Why does a Venturi meter flare back gently downstream instead of expanding abruptly?" },
      ],
      vocab: ["Bernoulli’s Principle", "Pressure (Pascal / Bar)", "Laminar vs Turbulent Flow", "Reynolds Number"],
    },
    {
      id: "eng-tf-06",
      difficulty: "mid",
      tags: ["Thermal Resistance", "Rth", "Junction Temp"],
      question: {
        fa: "«مقاومت حرارتی (Rth بر حسب °C/W)» چگونه شبیه قانون اهم عمل می‌کند و دمای هستهٔ یک تراشه (Tj) چطور از روی آن حساب می‌شود؟",
        en: "How does Thermal Resistance (Rth in °C/W) mirror Ohm's Law, and how do you calculate a chip's junction temperature Tj?",
      },
      quickAnswer: {
        fa: "دقیقاً مثل V = I × R، در حرارت داریم ΔT = P × Rth! توان تلف‌شده (وات) مثل جریان، اختلاف دما مثل ولتاژ و مقاومت حرارتی مثل مقاومت الکتریکی است. پس دمای هسته برابر Tj = Tambient + P × (RθJC + RθCS + RθSA) است که باید زیر حداکثر مجاز (معمولاً ۱۲۵ تا ۱۵۰°C) بماند.",
        en: "Just like V = I × R, heat follows ΔT = P × Rth: power (W) acts like current, temperature difference like voltage, and thermal resistance like Ohms. Junction temperature equals Tj = Tambient + P × (RθJC + RθCS + RθSA) and must stay below Tj(max).",
      },
      steps: [
        {
          title: { fa: "مثال عددی سریع", en: "Quick worked calculation" },
          detail: {
            fa: "اگر ماسفتی ۱۰ وات تلف کند با RθJC=1.5، TIM=0.5 و هیت‌سینک RθSA=4 °C/W در دمای محیط ۴۰°C، دمای هسته می‌شود 40 + 10 × 6 = 100°C (ایمن، با ۲۵ درجه حاشیه).",
            en: "At 10 W with RθJC=1.5, RθCS=0.5, and RθSA=4 °C/W in 40 °C ambient, Tj = 40 + 10 × 6 = 100 °C—safely below 125 °C.",
          },
        },
        {
          title: { fa: "گلوگاه واقعی را پیدا کن", en: "Optimize the biggest resistor in the stack" },
          detail: {
            fa: "اگر RθSA هیت‌سینک ۱۰ °C/W باشد، خرید خمیر حرارتی فوق‌گران که RθCS را از ۰.۵ به ۰.۳ می‌آورد فقط ۲ درجه کمک می‌کند—بهبود هیت‌سینک یا جریان هوا اثر واقعی دارد.",
            en: "When the heatsink is 10 °C/W, exotic thermal paste shaving 0.2 °C/W barely helps—upgrade heatsink area or airflow first.",
          },
        },
      ],
      followUps: [
        { fa: "چگونه «ویاهای حرارتی (Thermal Vias)» زیر پد مرکزی تراشه‌های QFN گرما را به لایه‌های مسی داخلی PCB منتقل می‌کنند؟", en: "How do thermal via arrays beneath a QFN exposed pad lower PCB thermal resistance?" },
      ],
      visual: "heat-transfer-thermal-stack",
      vocab: ["Thermal Resistance (Rth)", "Heatsink", "Thermal Interface Material (TIM)", "Ohm’s Law"],
    },
    {
      id: "eng-tf-07",
      difficulty: "mid",
      tags: ["Heat Pipe", "Vapor Chamber", "Phase Change"],
      question: {
        fa: "«لولهٔ حرارتی (Heat Pipe)» چطور می‌تواند گرما را ده‌ها برابر سریع‌تر از یک میلهٔ مسی توپر جابه‌جا کند؟",
        en: "How can a hollow Heat Pipe move heat tens of times more effectively than a solid copper bar of the same size?",
      },
      quickAnswer: {
        fa: "داخل لولهٔ مسیِ خلأشده مقدار کمی مایع (معمولاً آب خالص در فشار پایین) و یک فتیلهٔ متخلخل (Wick) وجود دارد. در سر داغ مایع بخار می‌شود و گرمای نهان تبخیر عظیمی جذب می‌کند، بخار با سرعت صوت به سر سرد می‌رود و تقطیر می‌شود، و سپس مایع با خاصیت مویینگی فتیله به سر داغ برمی‌گردد.",
        en: "A sealed evacuated copper tube holds a tiny charge of water and a porous wick. Heat boils liquid at the hot end (absorbing huge latent heat), vapor races to the cool end to condense, and capillary action wicks the liquid straight back.",
      },
      steps: [
        {
          title: { fa: "فشار پایین = نقطهٔ جوش پایین", en: "Low internal pressure lowers boiling point" },
          detail: {
            fa: "چون داخل لوله خلأ نسبی است، آب به جای ۱۰۰ درجه در همان ۳۰ تا ۵۰ درجه شروع به تبخیر می‌کند و حتی روی تراشه‌های لپ‌تاپ بلافاصله فعال می‌شود.",
            en: "Partial vacuum lets water boil at 30–50 °C instead of 100 °C, engaging immediately on laptop CPUs.",
          },
        },
        {
          title: { fa: "محدودیت خشک‌شدن (Dry-Out) و جاذبه", en: "Wick dry-out and orientation limits" },
          detail: {
            fa: "اگر گرما از ظرفیت پمپاژ فتیله بیشتر شود یا سر داغ بالای سر سرد قرار گیرد (خلاف جاذبه)، فتیله خشک شده و عملکرد لوله ناگهان سقوط می‌کند.",
            en: "Exceeding capillary pumping capacity—especially fighting gravity with the evaporator above the condenser—causes wick dry-out.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت «محفظهٔ بخار (Vapor Chamber)» در گوشی‌های پرچم‌دار با لولهٔ حرارتی معمولی چیست؟", en: "How does a flat smartphone Vapor Chamber extend the heat-pipe concept into two dimensions?" },
      ],
      visual: "heat-transfer-thermal-stack",
      vocab: ["Heat Pipe", "Conduction", "Heatsink", "Specific Heat Capacity"],
    },
    {
      id: "eng-tf-08",
      difficulty: "mid",
      tags: ["Reynolds Number", "Laminar", "Turbulent"],
      question: {
        fa: "«عدد رینولدز (Reynolds Number)» چیست و چه تفاوتی بین «جریان آرام (Laminar)» و «جریان آشفته (Turbulent)» ایجاد می‌کند؟",
        en: "What does the Reynolds Number measure, and how do Laminar and Turbulent flows behave differently?",
      },
      quickAnswer: {
        fa: "عدد رینولدز (Re = ρvD / μ) نسبت نیروهای اینرسی به نیروهای ویسکوزیته است. در Re پایین (زیر ۲۳۰۰ در لوله)، جریان آرام و لایه‌لایه است با افت فشار کم و انتقال حرارت کند؛ در Re بالا (بالای ۴۰۰۰)، گردابه‌های آشفته تشکیل می‌شوند که اصطکاک لوله را بیشتر اما انتقال حرارت را به شدت افزایش می‌دهند.",
        en: "Reynolds number (Re = ρvD / μ) compares inertial forces to viscous forces. Low Re (<2,300 in pipes) yields smooth laminar layers with low drag; high Re (>4,000) forms swirling turbulent eddies that raise friction loss while strongly boosting heat transfer.",
      },
      steps: [
        {
          title: { fa: "چرا توپ گلف فرورفتگی (Dimple) دارد؟", en: "Why golf balls have dimples" },
          detail: {
            fa: "فرورفتگی‌ها لایهٔ مرزی را عمداً آشفته می‌کنند تا جریان دیرتر از پشت توپ جدا شود؛ در نتیجه ناحیهٔ مکش پشت توپ کوچک‌تر و پسا (Drag) تقریباً نصف می‌شود!",
            en: "Dimples trip the boundary layer turbulent so airflow stays attached longer around the back, cutting pressure drag nearly in half.",
          },
        },
        {
          title: { fa: "کاربرد در مبدل‌های حرارتی و خنک‌کاری مایع", en: "Turbulence in liquid cold plates" },
          detail: {
            fa: "در بلوک‌های خنک‌کنندهٔ آبی CPU، میکروپره‌ها (Micro-Fins) جریان را آشفته می‌کنند تا لایهٔ مرزی حرارتی شکسته شود و گرما سریع‌تر به آب منتقل گردد.",
            en: "Liquid CPU cold plates use micro-fins to break the insulating laminar boundary layer and pull heat rapidly into coolant.",
          },
        },
      ],
      followUps: [
        { fa: "چگونه عدد رینولدز اجازه می‌دهد مدل کوچک‌شدهٔ یک هواپیما یا خودرو را در تونل باد تست کنیم؟", en: "How does matching Reynolds number let wind tunnels predict full-scale aircraft behavior using scaled models?" },
      ],
      vocab: ["Reynolds Number", "Laminar vs Turbulent Flow", "Convection", "Bernoulli’s Principle"],
    },
    {
      id: "eng-tf-09",
      difficulty: "mid",
      tags: ["Cavitation", "Pumps", "Propellers"],
      question: {
        fa: "«کاویتاسیون (Cavitation)» در پمپ‌ها و پروانهٔ کشتی چگونه رخ می‌دهد و چرا مثل چکش‌های میکروسکوپی فلز را می‌خورد؟",
        en: "How does Cavitation happen inside pumps or boat propellers, and why does it pit solid stainless steel like micro-hammers?",
      },
      quickAnswer: {
        fa: "وقتی سرعت مایع در ورودی پمپ یا نوک پروانه زیاد شود، طبق برنولی فشار موضعی به زیر «فشار بخار» مایع می‌افتد و حباب‌های بخار در دمای محیط می‌جوشند. به محض ورود حباب به ناحیهٔ پرفشار، حباب با موج ضربه‌ای مافوق‌صوت و میکروجت‌های هزاران باری منفجر (Implode) شده و سطح فلز را سوراخ‌سوراخ می‌کند.",
        en: "When fast flow drops local static pressure below the liquid's vapor pressure, vapor bubbles boil even in cold water. Swept into higher pressure, those bubbles violently implode with supersonic shockwaves and micro-jets that pit and erode solid metal impellers.",
      },
      steps: [
        {
          title: { fa: "نشانهٔ صوتی: صدای ریگ و شن در پمپ", en: "Audible signature: pumping gravel" },
          detail: {
            fa: "پمپی که دچار کاویتاسیون شده صدایی شبیه پمپ کردن سنگ‌ریزه می‌دهد، لرزش شدید دارد و دبی و فشار خروجی آن افت می‌کند.",
            en: "A cavitating pump sounds like it is rattling marbles or gravel while vibrating heavily and losing head pressure.",
          },
        },
        {
          title: { fa: "پیشگیری با NPSH کافی", en: "Preventing cavitation via NPSH margin" },
          detail: {
            fa: "برای جلوگیری، همیشه باید فشار ورودی موجود (NPSHa) بالاتر از نیاز پمپ (NPSHr) باشد: پمپ را پایین‌تر از مخزن بگذارید، لولهٔ مکش را قطور و کوتاه کنید و شیر کنترلی را فقط روی خروجی (نه ورودی!) ببندید.",
            en: "Keep Net Positive Suction Head available (NPSHa) above required (NPSHr): use wide short suction pipes and never throttle the pump inlet.",
          },
        },
      ],
      followUps: [
        { fa: "چرا پمپ کردن آب داغ ۸۰ درجه بسیار راحت‌تر از آب سرد ۲۰ درجه دچار کاویتاسیون می‌شود؟", en: "Why does pumping 80 °C hot water cavitate far more easily than 20 °C cold water?" },
      ],
      vocab: ["Cavitation", "Bernoulli’s Principle", "Pressure (Pascal / Bar)", "Hydraulic System"],
    },
    {
      id: "eng-tf-10",
      difficulty: "mid",
      tags: ["Specific Heat", "Thermal Mass", "Transient"],
      question: {
        fa: "«ظرفیت گرمایی ویژه (Specific Heat Capacity)» چیست و چرا یک هیت‌سینک سنگین می‌تواند پالس‌های کوتاه توان بالا را بدون فن تحمل کند؟",
        en: "What is Specific Heat Capacity, and how does thermal mass help absorb short high-power bursts without a fan?",
      },
      quickAnswer: {
        fa: "ظرفیت گرمایی ویژه (J/kg·K) انرژی لازم برای بالا بردن دمای ۱ کیلوگرم از ماده به اندازهٔ ۱ درجه است (آب ۴۱۸۴، آلومینیوم ۹۰۰، مس ۳۸۵). جرم حرارتی (Cth = m × c) مثل یک خازن بزرگ گرما عمل می‌کند و در پالس‌های کوتاه (مثل شتاب‌گیری کوتاه یا بوست ۱۰ ثانیه‌ای CPU) دما را پیش از رسیدن به حالت پایدار پایین نگه می‌دارد.",
        en: "Specific heat capacity (J/kg·K) is the energy required to raise 1 kg by 1 °C (water 4,184, aluminum 900, copper 385). Thermal mass (m × c) acts like a thermal capacitor, soaking up short power bursts before steady-state cooling even kicks in.",
      },
      steps: [
        {
          title: { fa: "چرا آب بهترین خنک‌کنندهٔ مایع است؟", en: "Why water dominates liquid cooling" },
          detail: {
            fa: "آب یکی از بالاترین ظرفیت‌های گرمایی ویژه در طبیعت را دارد؛ یعنی با دبی نسبتاً کم می‌تواند کیلووات‌ها گرما را با تغییر دمای ناچیز از موتور یا دیتاسنتر خارج کند.",
            en: "Water's huge specific heat lets a compact loop haul away kilowatts with only a few degrees of temperature rise.",
          },
        },
        {
          title: { fa: "قیاس مدار RC حرارتی", en: "The thermal RC time constant" },
          detail: {
            fa: "در شبیه‌سازی گذرا، ترکیب مقاومت حرارتی و جرم حرارتی (τ = Rth × Cth) تعیین می‌کند چقدر طول می‌کشد تا یک دستگاه پس از روشن شدن به دمای نهایی برسد.",
            en: "Just like electrical RC circuits, τ = Rth × Cth sets how slowly an enclosure warms up after power-on.",
          },
        },
      ],
      followUps: [
        { fa: "اگر مس رسانش حرارتی بهتری دارد اما ظرفیت گرمایی ویژهٔ آلومینیوم (بر واحد جرم) بیش از دو برابر مس است، چرا در هیت‌سینک‌های ترکیبی پایه مسی و پره‌ها آلومینیومی‌اند؟", en: "Why do hybrid heatsinks pair a copper base with aluminum fins?" },
      ],
      vocab: ["Specific Heat Capacity", "Heatsink", "Thermal Resistance (Rth)", "RC Time Constant"],
    },
    {
      id: "eng-tf-11",
      difficulty: "senior",
      tags: ["Fan Curve", "Static Pressure", "Impedance"],
      question: {
        fa: "در انتخاب فن خنک‌کننده برای یک محفظهٔ متراکم با پره‌های ریز (مثل رادیاتور یا سرور 1U)، چرا عدد «CFM آزاد» گمراه‌کننده است و باید «منحنی P-Q (فشار استاتیک در برابر دبی)» را خواند؟",
        en: "When cooling a dense finned heatsink or 1U server, why is free-air CFM misleading and how do you use the fan P-Q curve?",
      },
      quickAnswer: {
        fa: "حداکثر CFM فقط وقتی به دست می‌آید که هیچ مانعی جلوی فن نباشد (فشار صفر). محفظهٔ متراکم مقاومت هوایی (System Impedance) سهموی ایجاد می‌کند؛ نقطهٔ کار واقعی تقاطع منحنی فن با منحنی امپدانس سیستم است. فن‌های فشار-استاتیک بالا (یا بلوئر سانتریفیوژ) در مقابل پره‌های متراکم جریان واقعی خیلی بیشتری نسبت به فن‌های صرفاً پر-CFM می‌دهند.",
        en: "Max CFM only occurs at zero back-pressure. Dense fins create a quadratic system impedance curve; true airflow sits where the fan P-Q curve intersects system impedance. High-static-pressure fans or centrifugal blowers deliver far more real airflow through tight fins than high-CFM open-case fans.",
      },
      steps: [
        {
          title: { fa: "پرهیز از ناحیهٔ استال فن (Stall Region)", en: "Stay out of the fan stall knee" },
          detail: {
            fa: "در وسط منحنی بسیاری از فن‌های محوری یک افت ناپایدار (Stall Knee) وجود دارد که اگر نقطهٔ کار در آن بیفتد، نویز صوتی به شدت بالا می‌رود و خنک‌کاری افت می‌کند.",
            en: "Operating an axial fan inside its mid-curve aerodynamic stall knee causes loud surging noise and unstable cooling.",
          },
        },
        {
          title: { fa: "دو فن موازی در برابر دو فن سری", en: "Parallel vs. series fan arrays" },
          detail: {
            fa: "دو فن موازی دبی (CFM) را در فشار کم دو برابر می‌کنند؛ دو فن سری (پشت‌سرهم) فشار استاتیک را برای غلبه بر رادیاتورهای بسیار متراکم بالا می‌برند.",
            en: "Parallel fans double airflow in open enclosures; series (push-pull) fans boost static pressure to push through high-impedance cores.",
          },
        },
      ],
      followUps: [
        { fa: "قوانین شباهت فن (Fan Affinity Laws) دربارهٔ رابطهٔ سرعت چرخش (RPM) با دبی، فشار و توان مصرفی چه می‌گویند؟", en: "According to the Fan Affinity Laws, how do airflow, static pressure, and power scale with fan RPM?" },
      ],
      vocab: ["Convection", "Heatsink", "Pressure (Pascal / Bar)", "Impedance"],
    },
    {
      id: "eng-tf-12",
      difficulty: "senior",
      tags: ["Thermal Cycling", "CTE Mismatch", "Reliability"],
      question: {
        fa: "«عدم تطابق ضریب انبساط حرارتی (CTE Mismatch)» در چرخه‌های دمایی چطور باعث ترک‌خوردن لحیم‌های BGA و خرابی بردهای خودرویی می‌شود؟",
        en: "How does Coefficient of Thermal Expansion (CTE) mismatch crack BGA solder balls during thermal cycling?",
      },
      quickAnswer: {
        fa: "تراشهٔ سیلیکونی (CTE ~3 ppm/°C) روی برد فایبرگلاس FR-4 (CTE ~14–17 ppm/°C) لحیم می‌شود. در هر بار گرم و سرد شدن (مثلاً زمستان −۴۰°C تا زیر کاپوت +۱۲۵°C)، برد بسیار بیشتر از تراشه منبسط و منقبض می‌شود و کرنش برشی عظیمی به توپک‌های لحیم گوشه‌ای (بیشترین فاصله از مرکز خنثی، DNP) وارد کرده و باعث خستگی لحیم می‌شود.",
        en: "Silicon dies (CTE ~3 ppm/°C) solder onto FR-4 PCBs (CTE ~14–17 ppm/°C). Across repeated −40 °C to +125 °C cycles, differential expansion shears corner solder balls—farthest from the neutral point (DNP)—until thermal fatigue cracks open.",
      },
      steps: [
        {
          title: { fa: "راهکار Underfill و انتخاب پکیج", en: "Underfill epoxy and package compliance" },
          detail: {
            fa: "تزریق رزین Underfill زیر BGA تنش برشی را از توپک‌های لحیم پخش می‌کند؛ همچنین استفاده از قطعات با پایه‌های انعطاف‌پذیر (Gull-Wing) یا پایهٔ برد سرامیکی عمر حرارتی را به شدت افزایش می‌دهد.",
            en: "Capillary underfill distributes shear loads across the whole die footprint, while gull-wing leads flex elastically to absorb CTE mismatch.",
          },
        },
        {
          title: { fa: "مدل کافین-منسون در تست تسریع‌شده", en: "Accelerated thermal cycling tests" },
          detail: {
            fa: "با افزایش ΔT در اتاقک Thermal Cycling می‌توان ۱۰ سال کارکرد خودرویی را ظرف چند هفته با هزار چرخهٔ تند شبیه‌سازی و اثبات کرد.",
            en: "Widening ΔT in an environmental chamber lets engineers verify 10 years of automotive reliability in weeks.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در تست چرخهٔ حرارتی، زمان مکث (Dwell Time) در دمای بالا برای مدل کردن خزش قلع (Solder Creep) مهم است؟", en: "Why does hot dwell time matter for capturing solder creep during thermal cycling tests?" },
      ],
      vocab: ["Thermal Cycling", "Reflow Soldering", "Fatigue & S-N Curve", "MTBF"],
    },
    {
      id: "eng-tf-13",
      difficulty: "senior",
      tags: ["Heatsink", "Fin Spacing", "Natural Convection"],
      question: {
        fa: "در طراحی هیت‌سینک بدون فن (همرفت طبیعی)، چرا اضافه کردن پره‌های خیلی زیاد و نزدیک به هم می‌تواند عملکرد خنک‌کاری را بدتر کند؟",
        en: "In a passive natural-convection heatsink, why can packing fins too tightly actually make cooling worse?",
      },
      quickAnswer: {
        fa: "در همرفت طبیعی، جریان هوا فقط با شناوری ضعیف هوای گرم به سمت بالا حرکت می‌کند و کنار هر پره یک «لایهٔ مرزی حرارتی» تشکیل می‌شود. اگر فاصلهٔ بین پره‌ها کمتر از دو برابر ضخامت لایهٔ مرزی (معمولاً زیر ۶ تا ۱۰ میلی‌متر) باشد، لایه‌های مرزی به هم می‌چسبند و مسیر هوا خفه (Choked) می‌شود.",
        en: "Passive cooling relies on weak buoyancy-driven airflow, and each fin grows a thermal boundary layer. If fin spacing falls below twice that boundary layer (~6–10 mm), adjacent layers merge and choke off airflow completely.",
      },
      steps: [
        {
          title: { fa: "جهت نصب پره‌ها حیاتی است", en: "Fin orientation makes or breaks passive cooling" },
          detail: {
            fa: "در همرفت طبیعی، پره‌ها باید حتماً عمودی باشند تا اثر دودکش (Chimney Effect) هوای سرد را از پایین بکشد و هوای گرم را از بالا بیرون بدهد؛ نصب افقی راندمان را ۳۰ تا ۵۰٪ می‌کاهد.",
            en: "Passive fins must run vertically so rising warm air draws cool air from below; horizontal fins trap hot air and cut performance 30–50%.",
          },
        },
        {
          title: { fa: "نقش آنودایز سیاه در خنک‌کاری بدون فن", en: "Black anodizing boosts passive radiation" },
          detail: {
            fa: "آلومینیوم خام ضریب گسیل (Emissivity) زیر ۰.۱ دارد، ولی آنودایز (حتی بی‌رنگ یا سیاه) Emissivity را به بالای ۰.۸۵ می‌رساند و در همرفت طبیعی تا ۲۵٪ دفع حرارت تابشی اضافه می‌کند.",
            en: "Bare aluminum has emissivity <0.1, whereas anodized finishes jump to >0.85—adding up to 25% extra radiative cooling in passive enclosures.",
          },
        },
      ],
      followUps: [
        { fa: "راندمان پره (Fin Efficiency) چیست و چرا بسیار بلند و نازک کردن پره‌ها بازده نزولی دارد؟", en: "What is Fin Efficiency, and why do ultra-tall, paper-thin fins stop conducting heat to their tips?" },
      ],
      visual: "heat-transfer-thermal-stack",
      vocab: ["Heatsink", "Convection", "Radiation (Thermal)", "Anodizing"],
    },
    {
      id: "eng-tf-14",
      difficulty: "senior",
      tags: ["Sealed Enclosure", "IP67", "Cooling"],
      question: {
        fa: "چطور یک دستگاه الکترونیکی ضدآب و ضدغبار (IP67، بدون هیچ سوراخ فن) با تلفات ۴۰ وات را خنک نگه می‌داریم؟",
        en: "How do you cool a 40 W IP67 waterproof sealed electronics box that cannot have any air vents or intake fans?",
      },
      quickAnswer: {
        fa: "باید از «مسیر رسانش مستقیم به بدنهٔ فلزی (Conduction-Cooled Chassis)» استفاده کرد: تمام قطعات پرمصرف (CPU، رگولاتورها) از طریق Gap Pad یا بلوک آلومینیومی مستقیم به بدنهٔ آلومینیومی دایکست/اکسترود متصل می‌شوند تا کل پوستهٔ بیرونی دستگاه با پره‌های خارجی تبدیل به یک هیت‌سینک بزرگ شود.",
        en: "Use conduction cooling straight to the enclosure: thermally couple every hot IC via gap pads or machined pedestals directly to a die-cast/extruded aluminum housing with external fins, turning the entire waterproof chassis into the heatsink.",
      },
      steps: [
        {
          title: { fa: "پرهیز از گیر افتادن هوای داغ داخلی", en: "Eliminate internal stagnant air gaps" },
          detail: {
            fa: "هوای محبوس داخل جعبهٔ پلاستیکی بدترین عایق است؛ اگر بدنه فلزی نباشد یا قطعات به دیواره نچسبند، دمای داخلی به سرعت از حد مجاز خازن‌های الکترولیتی و باتری رد می‌شود.",
            en: "Trapped air inside a sealed plastic box acts like a thermos; metal walls plus direct thermal coupling are essential to protect caps and batteries.",
          },
        },
        {
          title: { fa: "شیر تنفس گورتکس (Pressure Equalization Vent)", en: "Add an ePTFE breather vent" },
          detail: {
            fa: "گرم و سرد شدن جعبهٔ کاملاً مهروموم اختلاف فشار می‌سازد که واشر IP67 را خراب و رطوبت را به داخل می‌کشد؛ یک ممبران ePTFE اجازهٔ تعادل فشار هوا را می‌دهد اما آب را مسدود می‌کند.",
            en: "Temperature swings create pressure differentials that pump moisture past seals; an IP67 ePTFE membrane equalizes air pressure while blocking water.",
          },
        },
      ],
      followUps: [
        { fa: "برای محیط‌های بیرونی آفتابی، چرا رنگ بدنهٔ سفید یا روشن (جذب خورشیدی کم اما گسیل مادون‌قرمز بالا) از بدنهٔ سیاه خنک‌تر می‌ماند؟", en: "Why does a white painted outdoor enclosure stay cooler in direct sunlight than a black anodized one?" },
      ],
      vocab: ["IP Rating (IP67 / IP68)", "Conduction", "Thermal Interface Material (TIM)", "Die Casting"],
    },
    {
      id: "eng-tf-15",
      difficulty: "senior",
      tags: ["Fluid Dynamics", "Pipe Loss", "Darcy-Weisbach"],
      question: {
        fa: "در طراحی سیستم خنک‌کاری مایع یا لوله‌کشی صنعتی، چرا نصف کردن قطر لوله افت فشار را ۳۲ برابر (یا ۱۶ برابر) بدتر می‌کند و اثر «زانویی‌های تیز» چیست؟",
        en: "In a liquid cooling loop or industrial pipe, why does halving tube diameter drastically explode pressure drop, and how do sharp 90° elbows hurt?",
      },
      quickAnswer: {
        fa: "در جریان آرام (پوازی)، افت فشار با توان چهارم قطر نسبت عکس دارد (ΔP ∝ 1/D⁴ → نصف کردن قطر = ۱۶ برابر افت فشار) و در جریان آشفته (دارسی-ویسباخ) با توان پنجم قطر (۱/D⁵ → ۳۲ برابر!). زانویی‌های ۹۰ درجهٔ تیز نیز جدایش جریان و گردابه (Minor Losses) می‌سازند که معادل مترها لولهٔ مستقیم افت فشار تحمیل می‌کنند.",
        en: "In laminar flow (Poiseuille), pressure drop scales as 1/D⁴ (16× worse when diameter halves); in turbulent flow (Darcy-Weisbach) it scales as 1/D⁵ (32× worse!). Sharp 90° elbows trigger flow separation and eddies equivalent to meters of straight pipe.",
      },
      steps: [
        {
          title: { fa: "قانون سرانگشتی طراحی مسیر سیال", en: "Low-loss routing rules" },
          detail: {
            fa: "بزرگ‌ترین قطر ممکن برای شیلنگ، خم‌های نرم با شعاع بزرگ (Swept Bends) و حذف تبدیل‌های ناگهانی، نیاز به پمپ پرمصرف و پرصدا را از بین می‌برد.",
            en: "Maximizing inner diameter, using wide-radius swept bends, and avoiding abrupt contractions slashes pump power and noise.",
          },
        },
        {
          title: { fa: "توازن دبی در شاخه‌های موازی", en: "Flow balancing in parallel branches" },
          detail: {
            fa: "در خنک‌کاری چند ماژول به‌صورت موازی، سیال همیشه مسیر کم‌مقاومت‌تر را انتخاب می‌کند؛ استفاده از منیفولد متقارن (Reverse-Return) یا اوریفیس تنظیم‌کننده مانع داغ شدن ماژول آخر می‌شود.",
            en: "Fluid favors the lowest-resistance branch; reverse-return manifolds or balancing orifices keep parallel modules equally cooled.",
          },
        },
      ],
      followUps: [
        { fa: "در حلقهٔ خنک‌کاری آبی با رادیاتور آلومینیومی و بلوک مسی، چرا افزودن بازدارندهٔ خوردگی به مایع الزامی است؟", en: "Why must a mixed copper-and-aluminum liquid cooling loop include corrosion inhibitors?" },
      ],
      vocab: ["Laminar vs Turbulent Flow", "Reynolds Number", "Pressure (Pascal / Bar)", "Hydraulic System"],
    },
  ],
};
