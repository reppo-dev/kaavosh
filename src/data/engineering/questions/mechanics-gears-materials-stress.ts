import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Engineering Questions Track 4/8: Mechanics, Gears, Materials & Stress (15 Qs: 5 junior, 5 mid, 5 senior).
 * Consumed by: src/data/engineering/questions/index.ts
 */
export const mechanicsMaterialsStressQuestions: InterviewField = {
  slug: "mechanics-gears-materials-stress",
  title: {
    fa: "مکانیک، چرخ‌دنده‌ها، علم مواد و تحلیل تنش",
    en: "Mechanics, Gears, Materials & Stress Analysis",
  },
  description: {
    fa: "از گشتاور، نسبت دنده و نمودار جسم آزاد تا منحنی تنش-کرنش، مدول یانگ، خستگی، کمانش و انتخاب آلومینیوم، فولاد و پلاستیک.",
    en: "From torque, gear ratios, and free-body diagrams to stress-strain curves, Young's modulus, fatigue, buckling, and material selection.",
  },
  icon: "cog",
  accent: "indigo",
  questions: [
    {
      id: "eng-mm-01",
      difficulty: "junior",
      tags: ["Torque", "Power", "Mechanics"],
      question: {
        fa: "تفاوت شهودی «گشتاور (Torque)» و «توان مکانیکی (Power)» چیست و چرا تراکتور گشتاور عظیم ولی سرعت کم دارد؟",
        en: "What is the intuitive difference between Torque and Mechanical Power, and why does a tractor have huge torque but low speed?",
      },
      quickAnswer: {
        fa: "گشتاور (نیوتن‌متر، τ = F × r) نیروی پیچشی است که جسم را به چرخش درمی‌آورد یا از شیب بالا می‌کشد؛ توان (وات، P = τ × ω) سرعت انجام کار است. دو موتور با توان یکسان می‌توانند یکی با سرعت کم گشتاور عظیم (تراکتور) و دیگری با دور بالا گشتاور کم (خودروی مسابقه‌ای) تولید کنند.",
        en: "Torque (N·m, τ = F × r) is rotational twisting effort; power (W, P = τ × ω) is how fast that work is delivered. Two equal-power engines can trade speed for torque—a tractor gears down for massive pulling torque at slow RPM.",
      },
      steps: [
        {
          title: { fa: "قانون اهرم در آچار", en: "Wrench lever-arm example" },
          detail: {
            fa: "فشار دادن یک آچار نیم‌متری با نیروی ۴۰ نیوتن، ۲۰ نیوتن‌متر گشتاور می‌سازد—دقیقاً معادل ۸۰ نیوتن روی آچار ۲۵ سانتی‌متری.",
            en: "Pushing a 0.5 m wrench with 40 N produces 20 N·m of torque—identical to 80 N on a 0.25 m wrench.",
          },
        },
        {
          title: { fa: "رابطهٔ سریع RPM به وات", en: "Quick RPM-to-Watt conversion" },
          detail: {
            fa: "سرعت زاویه‌ای ω = 2π × RPM / 60 است؛ بنابراین P(W) = τ(N·m) × RPM / 9.549، که برای سایز کردن موتور ربات فوق‌العاده کاربردی است.",
            en: "Since ω = 2π × RPM / 60, P(W) = τ(N·m) × RPM / 9.549—a go-to formula for sizing robot actuators.",
          },
        },
      ],
      followUps: [
        { fa: "چرا موتور خودروی برقی از صفر دور بر دقیقه حداکثر گشتاور را دارد ولی موتور بنزینی نه؟", en: "Why do EV motors deliver peak torque from 0 RPM while gasoline engines must rev up?" },
      ],
      visual: "torque-gear-ratio-mechanics",
      vocab: ["Torque", "Power (Mechanical)", "Torque vs Power", "Force (Newton)"],
    },
    {
      id: "eng-mm-02",
      difficulty: "junior",
      tags: ["Gear Ratio", "Backlash", "Transmission"],
      question: {
        fa: "«نسبت دنده (Gear Ratio)» ۴ به ۱ چه کاری با گشتاور و سرعت خروجی می‌کند و «لقی (Backlash)» چیست؟",
        en: "What does a 4:1 gear reduction do to output torque and speed, and what is gear backlash?",
      },
      quickAnswer: {
        fa: "در کاهش سرعت ۴:۱ (چرخ‌دندهٔ کوچک محرک به بزرگ متحرک)، سرعت خروجی به یک‌چهارم کاهش می‌یابد و در عوض گشتاور (منهای تلفات اصطکاک) نزدیک به ۴ برابر می‌شود. Backlash فضای خالی ریز بین دندانه‌های درگیر است که برای روان‌کاری لازم است اما هنگام تغییر جهت ربات، خطای موقعیت ایجاد می‌کند.",
        en: "A 4:1 reduction cuts output speed to 1/4 while multiplying torque by nearly 4× (minus friction losses). Backlash is the small clearance between mating teeth needed for lubrication, which introduces dead-band positioning error whenever direction reverses.",
      },
      steps: [
        {
          title: { fa: "راندمان گیربکس را لحاظ کن", en: "Always factor in gearbox efficiency" },
          detail: {
            fa: "گیربکس سادهٔ چرخ‌دنده‌ای حدود ۹۰–۹۵٪ راندمان دارد، ولی گیربکس حلزونی (Worm Gear) با وجود نسبت بالا می‌تواند ۴۰–۷۰٪ راندمان داشته باشد و اغلب خودقفل‌شونده است.",
            en: "Spur/planetary stages run ~90–95% efficient per stage, whereas worm gears trade efficiency (40–70%) for high ratios and self-locking.",
          },
        },
        {
          title: { fa: "حذف لقی در بازوهای رباتیک", en: "Zero-backlash robotics drives" },
          detail: {
            fa: "در مفاصل ربات‌های دقیق، از گیربکس Harmonic Drive یا سیکلوئیدی با لقی نزدیک به صفر استفاده می‌شود.",
            en: "Precision robot joints use Harmonic Drives or cycloidal reducers to achieve near-zero backlash.",
          },
        },
      ],
      followUps: [
        { fa: "اگر موتور ربات گیربکس ۱۰:۱ داشته باشد، اینرسی بار از دید موتور چقدر تقسیم می‌شود؟ (مربع نسبت دنده: ۱۰۰ برابر!)", en: "Why does reflected load inertia seen by the motor scale by the square of the gear ratio (N²)?" },
      ],
      visual: "torque-gear-ratio-mechanics",
      vocab: ["Gear Ratio", "Backlash", "Torque", "Harmonic Drive"],
    },
    {
      id: "eng-mm-03",
      difficulty: "junior",
      tags: ["Stress", "Strain", "Young's Modulus"],
      question: {
        fa: "تفاوت «تنش (Stress)»، «کرنش (Strain)» و «مدول یانگ (Young's Modulus)» چیست و چرا تنش به جای نیروی خالص معیار شکست است؟",
        en: "How do Stress, Strain, and Young's Modulus relate, and why does Stress rather than raw Force determine if a part breaks?",
      },
      quickAnswer: {
        fa: "تنش (σ = F / A بر حسب مگاپاسکال) شدت نیرو در واحد سطح مقطع است؛ یک سیم نازک با ۱۰۰ کیلوگرم پاره می‌شود اما میلهٔ کلفت خم به ابرو نمی‌آورد. کرنش (ε = ΔL / L) درصد تغییر طول است و مدول یانگ (E = σ / ε) شیب خطی منحنی یعنی میزان «سختی/صلبیت» ماده است.",
        en: "Stress (σ = F / A, in MPa) is force per unit cross-section—100 kg snaps a thin wire but barely loads a thick bar. Strain (ε = ΔL / L) is fractional stretch, and Young's Modulus (E = σ / ε) measures stiffness.",
      },
      steps: [
        {
          title: { fa: "صلبیت (Stiffness) با استحکام (Strength) فرق دارد", en: "Stiffness is NOT strength" },
          detail: {
            fa: "مدول یانگ فولاد (۲۰۰ GPa) حدود ۳ برابر آلومینیوم (۶۹ GPa) است؛ یعنی دو میلهٔ هم‌اندازه از فولاد معمولی و فولاد فنری زیر بار کم دقیقاً یک‌اندازه خم می‌شوند، اما فولاد فنری خیلی دیرتر تسلیم (Yield) می‌شود.",
            en: "Mild steel and hardened tool steel share the same Young's modulus (~200 GPa) and flex equally at low loads—tool steel just yields at much higher stress.",
          },
        },
        {
          title: { fa: "ناحیهٔ الاستیک در برابر پلاستیک", en: "Elastic vs. plastic deformation" },
          detail: {
            fa: "تا پیش از حد تسلیم (Yield Strength)، قطعه پس از برداشتن بار به شکل اول برمی‌گردد؛ پس از آن تغییرشکل دائمی (خم‌شدگی ماندگار) رخ می‌دهد.",
            en: "Below Yield Strength the part springs back; beyond yield it suffers permanent plastic bending before eventual fracture at UTS.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در بیشتر طراحی‌های مهندسی، حد مجاز را بر اساس Yield Strength می‌گیرند نه Ultimate Tensile Strength (UTS)؟", en: "Why do engineers size structural parts against Yield Strength rather than Ultimate Tensile Strength?" },
      ],
      visual: "stress-strain-materials",
      vocab: ["Stress", "Strain", "Young’s Modulus", "Yield Strength"],
    },
    {
      id: "eng-mm-04",
      difficulty: "junior",
      tags: ["FBD", "Statics", "Equilibrium"],
      question: {
        fa: "«نمودار جسم آزاد (Free-Body Diagram)» چیست و چرا اولین قدم اجباری در حل هر مسئلهٔ مکانیکی است؟",
        en: "What is a Free-Body Diagram (FBD), and why is it the mandatory first step in every mechanical analysis?",
      },
      quickAnswer: {
        fa: "FBD یعنی جدا کردن قطعهٔ موردنظر از بقیهٔ دنیا در ذهن و کشیدن تمام نیروها و گشتاورهای خارجی وارد بر آن (وزن، عکس‌العمل تکیه‌گاه، اصطکاک و بار). سپس با معادلات تعادل استاتیکی (ΣFx=0، ΣFy=0، ΣM=0) نیروهای مجهول روی پیچ‌ها، یاتاقان‌ها و پین‌ها دقیقاً محاسبه می‌شوند.",
        en: "An FBD isolates one body from its surroundings and draws every external force and moment acting on it (gravity, reactions, friction, applied loads). Applying static equilibrium (ΣFx = 0, ΣFy = 0, ΣM = 0) then solves unknown pin, bolt, and bearing loads.",
      },
      steps: [
        {
          title: { fa: "کشف گشتاورهای پنهان", en: "Exposing hidden reaction moments" },
          detail: {
            fa: "یک براکت دیواری نه تنها وزن قطعه را به صورت نیروی برشی تحمل می‌کند بلکه گشتاور خمشی عظیمی به پیچ بالایی وارد می‌کند که فقط با FBD دقیق دیده می‌شود.",
            en: "A cantilevered wall bracket doesn't just carry downward shear—its FBD reveals huge prying tension on the top mounting bolt.",
          },
        },
        {
          title: { fa: "صحت‌سنجی شبیه‌سازی FEA", en: "Sanity-checking FEA simulations" },
          detail: {
            fa: "پیش از اعتماد به رنگ‌های قشنگ نرم‌افزار FEA، مهندس با یک FBD دستی دو دقیقه‌ای مطمئن می‌شود شرایط مرزی و نیروها اشتباه وارد نشده‌اند.",
            en: "Before trusting colorful FEA stress plots, a 2-minute hand FBD confirms your boundary conditions and loads aren't off by 10×.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت تکیه‌گاه لولایی (Pin) با تکیه‌گاه گیردار (Fixed) در انتقال گشتاور چیست؟", en: "How does a pinned joint differ from a fixed cantilevered support in reacting moments?" },
      ],
      vocab: ["Free-Body Diagram (FBD)", "Static Equilibrium", "Force (Newton)", "FEA (Finite Element Analysis)"],
    },
    {
      id: "eng-mm-05",
      difficulty: "junior",
      tags: ["Materials", "Aluminum", "Steel", "Plastics"],
      question: {
        fa: "در ساخت قطعات مهندسی، چه زمانی «آلومینیوم ۶۰۶۱»، «فولاد ضدزنگ ۳۰۴/۳۱۶» یا پلاستیک‌های «PLA / PETG / ABS» را انتخاب کنیم؟",
        en: "When should you pick Aluminum 6061, Stainless Steel 304/316, or 3D-printing plastics (PLA/PETG/ABS)?",
      },
      quickAnswer: {
        fa: "آلومینیوم ۶۰۶۱ سبک، خوش‌تراش، رسانا در گرما و با آنودایز مقاوم به خوردگی است (اسکلت ربات، بدنهٔ CNC). فولاد ۳۰۴/۳۱۶ سه‌برابر صلب‌تر و بسیار مقاوم به زنگ‌زدگی است (۳۱۶ برای آب شور دریا). در چاپ سه‌بعدی: PLA آسان و سفت ولی ضعیف در گرما، PETG متعادل و مقاوم‌تر، و ABS مقاوم به ضربه و گرما (نیازمند محفظهٔ بسته) است.",
        en: "Aluminum 6061 is light, easy to CNC, thermally conductive, and anodizable. Stainless 304/316 brings 3× stiffness and corrosion resistance (316 for marine salt). For FDM: PLA is easy and stiff but melts in hot cars; PETG adds toughness and weather resistance; ABS handles heat and impact.",
      },
      steps: [
        {
          title: { fa: "قانون گرما برای PLA", en: "The hot-car rule for PLA" },
          detail: {
            fa: "دمای انتقال شیشه‌ای PLA فقط حدود ۵۵ تا ۶۰ درجه است؛ قطعه‌ای که روی داشبورد خودرو بماند تاب برمی‌دارد و باید از PETG یا ABS/ASA ساخته شود.",
            en: "PLA softens around 55–60 °C—any part left on a summer car dashboard warps and needs PETG, ABS, or ASA instead.",
          },
        },
        {
          title: { fa: "قفل‌شدگی رزوه‌های استیل (Galling)", en: "Stainless steel thread galling" },
          detail: {
            fa: "پیچ و مهرهٔ استیل ضدزنگ روی هم ممکن است هنگام سفت‌کردن جوش سرد بخورند و قفل شوند؛ استفاده از گریس Anti-Seize یا مهرهٔ برنجی این مشکل را حل می‌کند.",
            en: "Stainless bolts in stainless nuts can cold-weld (gall) when tightened fast; use anti-seize lubricant or dissimilar alloys.",
          },
        },
      ],
      followUps: [
        { fa: "چرا آلومینیوم ۶۰۶۱-T6 پس از جوشکاری در ناحیهٔ جوش به شدت تضعیف می‌شود؟", en: "Why does welding Aluminum 6061-T6 drastically reduce strength in the heat-affected zone?" },
      ],
      vocab: ["Aluminum 6061", "Stainless Steel 304/316", "ABS vs PLA vs PETG", "Anodizing"],
    },
    {
      id: "eng-mm-06",
      difficulty: "mid",
      tags: ["Ductile", "Brittle", "Safety Factor"],
      question: {
        fa: "تفاوت شکست «نرم (Ductile)» و «ترد (Brittle)» چیست و چرا در مهندسی معمولاً از مواد نرم و «ضریب اطمینان (FoS)» استفاده می‌کنیم؟",
        en: "How do Ductile and Brittle failure modes differ, and how do they affect your Factor of Safety (FoS)?",
      },
      quickAnswer: {
        fa: "مادهٔ نرم (مثل فولاد سازه‌ای یا آلومینیوم) پیش از پاره شدن خم می‌شود و هشدار بصری می‌دهد، ولی مادهٔ ترد (مثل شیشه، چدن یا سرامیک) بدون هیچ هشداری ناگهان خرد می‌شود. ضریب اطمینان (نسبت استحکام ماده به بیشترین تنش کاری) حاشیهٔ امن در برابر خطای تولید و بار پیش‌بینی‌نشده است و برای مواد ترد خیلی بزرگ‌تر گرفته می‌شود.",
        en: "Ductile metals bend noticeably before fracturing, giving warning, while brittle materials (glass, cast iron, ceramics) shatter suddenly without warning. Factor of Safety (strength / max working stress) absorbs uncertainty and must be much higher for brittle parts.",
      },
      steps: [
        {
          title: { fa: "ضریب اطمینان در صنایع مختلف", en: "Typical Factors of Safety by industry" },
          detail: {
            fa: "در هوافضا (جایی که هر گرم وزن حیاتی است و تست دقیق است) FoS حدود ۱.۲۵ تا ۱.۵ است؛ در سازه‌های صنعتی عمومی ۲ تا ۳ و در کابل آسانسور بیش از ۸ تا ۱۲ است.",
            en: "Aerospace uses ~1.25–1.5 with rigorous testing to save mass, general machines use 2–3, and elevator cables exceed 8–12.",
          },
        },
        {
          title: { fa: "مساحت زیر نمودار تنش-کرنش = چقرمگی", en: "Area under stress-strain curve = Toughness" },
          detail: {
            fa: "مادهٔ ترد ممکن است استحکام کششی بالا داشته باشد ولی چون کرنش کمی قبل از شکست دارد، انرژی ضربهٔ کمی جذب می‌کند (چقرمگی پایین).",
            en: "A brittle material can have high ultimate strength yet low toughness because it absorbs very little impact energy before snapping.",
          },
        },
      ],
      followUps: [
        { fa: "چگونه سرمای شدید (دمای انتقال نرم به ترد) باعث شکست فاجعه‌بار کشتی‌های فولادی لیبرتی شد؟", en: "How did the ductile-to-brittle transition temperature cause cold-water ship hulls to crack in half?" },
      ],
      visual: "stress-strain-materials",
      vocab: ["Ductile vs Brittle", "Factor of Safety (FoS)", "Ultimate Tensile Strength (UTS)", "Yield Strength"],
    },
    {
      id: "eng-mm-07",
      difficulty: "mid",
      tags: ["Stress Concentration", "Fillet", "Fatigue"],
      question: {
        fa: "«تمرکز تنش (Stress Concentration)» چیست و چرا یک گوشهٔ تیز ۹۰ درجه در شفت یا براکت می‌تواند قطعه را با نصف بار پیش‌بینی‌شده بشکند؟",
        en: "What is Stress Concentration, and why can a sharp 90° internal corner snap a shaft at a fraction of its rated load?",
      },
      quickAnswer: {
        fa: "خطوط نیرو مثل جریان آب در قطعه حرکت می‌کنند؛ وقتی به یک گوشهٔ داخلی تیز، شیار یا سوراخ می‌رسند، متراکم شده و تنش موضعی را ۲ تا ۳ برابر (ضریب Kt) بالا می‌برند. افزودن یک گردی نرم (Fillet) مسیر نیرو را روان کرده و تنش قله را به شدت پایین می‌آورد.",
        en: "Force flows through a part like water; sharp internal corners, notches, or keyways crowd those lines together and multiply local stress by 2–3× (Kt). Adding a generous fillet smooths the load path and slashes peak stress.",
      },
      steps: [
        {
          title: { fa: "درس تاریخی: پنجره‌های مربعی هواپیمای Comet", en: "Historical lesson: de Havilland Comet windows" },
          detail: {
            fa: "در نخستین جت مسافربری دنیا، گوشه‌های تیز پنجره‌های مربعی زیر چرخه‌های مکرر فشار کابین باعث ترک خستگی و متلاشی شدن بدنه شد؛ به همین دلیل همهٔ پنجره‌های هواپیما بیضی‌اند.",
            en: "Square windows on the first jetliner concentrated pressurization fatigue stress at the corners—which is why airplane windows are oval today.",
          },
        },
        {
          title: { fa: "تفاوت Fillet و Chamfer در گوشهٔ داخلی", en: "Fillet vs. Chamfer on internal corners" },
          detail: {
            fa: "پخ (Chamfer) هنوز دو زاویهٔ ۴۵ درجه می‌سازد و برای راهنمای جا زدن پیچ عالی است، اما برای کاهش تمرکز تنش در گوشه‌های داخلی همیشه Fillet بهتر است.",
            en: "Chamfers aid assembly and deburring, whereas smooth fillets are far superior for cutting stress concentrations in loaded corners.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در فرزکاری CNC، ایجاد گوشهٔ داخلی گرد (Fillet) علاوه بر استحکام، هزینهٔ ماشین‌کاری را هم کمتر می‌کند؟", en: "Why do generous internal vertical fillets also make CNC pockets much cheaper to machine?" },
      ],
      vocab: ["Stress Concentration", "Fillet vs Chamfer", "Fatigue & S-N Curve", "CNC Machining"],
    },
    {
      id: "eng-mm-08",
      difficulty: "mid",
      tags: ["Fatigue", "S-N Curve", "Aluminum vs Steel"],
      question: {
        fa: "«خستگی (Fatigue)» چطور قطعه‌ای را زیر حد تسلیم می‌شکند و تفاوت بزرگ فولاد و آلومینیوم در منحنی S-N چیست؟",
        en: "How does Fatigue fracture a part well below its Yield Strength, and how do Steel and Aluminum differ on an S-N curve?",
      },
      quickAnswer: {
        fa: "بارگذاری و باربرداری تکراری (مثل ارتعاش موتور یا لرزش دوچرخه) ریزترک‌های سطحی را در هر چرخه رشد می‌دهد تا جایی که سطح مقطع باقی‌مانده ناگهان می‌شکند. فولاد معمولاً یک «حد دوام (Endurance Limit)» دارد که زیر آن عملاً عمر بی‌نهایت دارد، اما آلومینیوم حد دوام واقعی ندارد و با چرخه‌های کافی بالاخره دچار خستگی می‌شود.",
        en: "Repeated cyclic loading grows microscopic surface cracks each cycle until sudden fracture—well below static yield. Steel exhibits an endurance limit below which it lasts virtually forever, whereas aluminum has no true endurance limit and will eventually fatigue.",
      },
      steps: [
        {
          title: { fa: "اثر زبری سطح و عملیات سطحی", en: "Surface finish governs fatigue life" },
          detail: {
            fa: "ترک خستگی تقریباً همیشه از خراش‌های سطحی شروع می‌شود؛ پرداخت صیقلی، ساچمه‌زنی (Shot Peening) و اجتناب از خط‌انداختن روی قطعه عمر خستگی را چند برابر می‌کند.",
            en: "Fatigue cracks almost always nucleate at surface scratches; smooth Ra finishes and compressive shot peening multiply fatigue life.",
          },
        },
        {
          title: { fa: "عمر طراحی در آلومینیوم (۵×۱۰⁸ سیکل)", en: "Designing aluminum for finite cycles" },
          detail: {
            fa: "برای قطعات آلومینیومی مثل بال هواپیما یا تنهٔ دوچرخه، مهندس تنش کاری را به قدری پایین می‌آورد که عمر قطعه خیلی بیشتر از تعداد چرخه‌های واقعی دوران کارکرد باشد.",
            en: "For aluminum bike frames or aircraft spars, engineers keep cyclic stress low enough that fatigue life far exceeds service life.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در تحلیل شکست یک شفت شکسته، ظاهر «خطوط ساحلی (Beach Marks)» نشانهٔ قطعی خستگی است؟", en: "What do 'beach marks' on a broken shaft's fracture surface tell a failure analyst?" },
      ],
      visual: "stress-strain-materials",
      vocab: ["Fatigue & S-N Curve", "Surface Finish (Ra)", "Aluminum 6061", "Yield Strength"],
    },
    {
      id: "eng-mm-09",
      difficulty: "mid",
      tags: ["Bearings", "Lead Screw", "Ball Screw"],
      question: {
        fa: "تفاوت «پیچ انتقال قدرت (Lead Screw)» و «بال‌اسکرو (Ball Screw)» در تبدیل حرکت دورانی به خطی چیست؟",
        en: "How do a Lead Screw and a Ball Screw compare when converting rotary motor motion into linear travel?",
      },
      quickAnswer: {
        fa: "در Lead Screw مهرهٔ برنزی یا پلاستیکی با اصطکاک لغزشی روی پیچ می‌لغزد؛ ارزان، بی‌صدا و اغلب خودقفل‌شونده (وزن روی محور Z پایین نمی‌افتد) است اما راندمان ۳۰ تا ۵۰٪ دارد. در Ball Screw ساچمه‌های فولادی چرخان اصطکاک غلتشی می‌سازند؛ راندمان بالای ۹۰٪، لقی ناچیز و سرعت بالا دارد اما گران‌تر است و خودقفل نمی‌شود.",
        en: "A Lead Screw slides a bronze/POM nut along threads—cheap, quiet, and often self-locking (ideal for vertical Z-axes), at 30–50% efficiency. A Ball Screw rides on recirculating steel balls for >90% efficiency, near-zero backlash, and high speed, but costs more and can back-drive.",
      },
      steps: [
        {
          title: { fa: "انتخاب درست برای محور Z دستگاه CNC", en: "Safety check on vertical ball screws" },
          detail: {
            fa: "چون بال‌اسکرو اصطکاک بسیار کمی دارد، هنگام قطع برق اسپیندل سنگین می‌تواند با وزن خودش پایین بیفتد؛ بنابراین روی محور عمودی ترمز الکترومغناطیسی می‌گذارند.",
            en: "Because ball screws back-drive easily, heavy vertical CNC heads add a fail-safe electromagnetic brake when power cuts.",
          },
        },
        {
          title: { fa: "نقش یاتاقان‌های تکیه‌گاهی", en: "Supporting axial thrust with bearings" },
          detail: {
            fa: "یاتاقان ساچمه‌ای ساده برای بار شعاعی عالی است، اما بال‌اسکرو نیروی محوری سنگینی وارد می‌کند که نیازمند یاتاقان تماس زاویه‌ای (Angular Contact Bearing) است.",
            en: "Ball screws generate heavy axial thrust, requiring angular-contact thrust bearings rather than plain radial bearings.",
          },
        },
      ],
      followUps: [
        { fa: "در پرینتر سه‌بعدی سریع (CoreXY)، چرا برای محورهای X و Y به‌جای بال‌اسکرو از تسمهٔ تایم GT2 استفاده می‌کنند؟", en: "Why do fast CoreXY 3D printers use GT2 timing belts on X/Y instead of lead screws?" },
      ],
      vocab: ["Lead Screw vs Ball Screw", "Bearing", "Belt & Pulley", "Friction (Static vs Kinetic)"],
    },
    {
      id: "eng-mm-10",
      difficulty: "mid",
      tags: ["Bending", "I-Beam", "Moment of Inertia"],
      question: {
        fa: "چرا یک «تیرآهن I-شکل» یا لولهٔ توخالی در برابر خمش بسیار مقاوم‌تر از یک میلهٔ توپر با دقیقاً همان وزن است؟",
        en: "Why is an I-beam or hollow tube far stiffer in bending than a solid bar of the exact same weight?",
      },
      quickAnswer: {
        fa: "در خمش، بیشترین تنش کششی و فشاری در دورترین لبه‌ها (بالا و پایین مقطع) رخ می‌دهد و مرکز مقطع (تار خنثی) تقریباً هیچ باری نمی‌برد. صلبیت خمشی با ممان اینرسی سطح (I = bh³/12) متناسب است که با توان سوم ارتفاع رشد می‌کند؛ پس بردن جرم به دورترین لبه‌ها با همان وزن استحکام را چندین برابر می‌کند.",
        en: "In bending, peak tension and compression occur at the outer top/bottom surfaces while the neutral axis at the center carries zero stress. Bending stiffness scales with the area moment of inertia (I ∝ h³), so pushing material outward multiplies stiffness without adding weight.",
      },
      steps: [
        {
          title: { fa: "قانون توان سوم ضخامت", en: "The cube law of thickness" },
          detail: {
            fa: "دو برابر کردن ضخامت یک ورق در جهت خمش، وزن را ۲ برابر ولی صلبیت خمشی آن را ۸ برابر (۲³) می‌کند!",
            en: "Doubling a beam's height doubles weight but boosts bending stiffness by 8× (2³)!",
          },
        },
        {
          title: { fa: "لولهٔ توخالی در برابر پیچش", en: "Hollow tubes dominate torsion too" },
          detail: {
            fa: "در شفت‌ها و تنهٔ دوچرخه، لولهٔ توخالی به همین دلیل در برابر هر دو بار خمش و پیچش بهترین نسبت استحکام به وزن را می‌دهد.",
            en: "For drive shafts and bike frames, closed hollow tubes excel simultaneously in bending and torsional stiffness per kilogram.",
          },
        },
      ],
      followUps: [
        { fa: "اگر دیوارهٔ لوله را بیش از حد نازک کنیم، چه نوع شکست ناگهانی (کمانش موضعی) رخ می‌دهد؟", en: "What sudden failure mode occurs if you make a hollow tube's wall too thin?" },
      ],
      vocab: ["Bending Moment", "Moment of Inertia", "Buckling", "Carbon Fiber Composite"],
    },
    {
      id: "eng-mm-11",
      difficulty: "senior",
      tags: ["Buckling", "Euler", "Columns"],
      question: {
        fa: "«کمانش (Buckling)» چیست و چرا یک ستون بلند و نازک ممکن است خیلی پیش از رسیدن به حد تسلیم فشاری ناگهان کج و متلاشی شود؟",
        en: "What is Euler Buckling, and why can a slender column collapse catastrophically well below its compressive yield strength?",
      },
      quickAnswer: {
        fa: "کمانش یک ناپایداری هندسی است نه صرفاً شکست ماده: در ستون بلند زیر فشار، کوچک‌ترین انحراف جانبی گشتاور خمشی می‌سازد که انحراف را بیشتر می‌کند تا ناگهان تا شود. بار بحرانی اویلر برابر Pcr = π²EI / (KL)² است—یعنی فقط به مدول یانگ (E)، شکل مقطع (I) و مربع طول (L²) بستگی دارد، نه به استحکام تسلیم!",
        en: "Buckling is geometric instability rather than material yielding: tiny lateral deflection creates a bending moment that amplifies itself into sudden collapse. Euler's critical load Pcr = π²EI / (KL)² depends on stiffness E, inertia I, and length squared—not yield strength!",
      },
      steps: [
        {
          title: { fa: "تلهٔ رایج: جایگزینی با فولاد پرمقاومت‌تر", en: "Common trap: upgrading to higher-strength steel" },
          detail: {
            fa: "عوض کردن فولاد معمولی با فولاد کروم-مولیبدن گران هیچ کمکی به ستون لاغر در برابر کمانش نمی‌کند چون مدول یانگ هر دو ۲۰۰ GPa است! باید قطر مقطع را بزرگ‌تر یا طول آزاد را با مهاربند کوتاه‌تر کرد.",
            en: "Swapping mild steel for high-strength alloy steel does NOTHING for slender buckling because both share E ≈ 200 GPa; instead increase tube diameter or brace mid-span.",
          },
        },
        {
          title: { fa: "اثر قید انتهایی (ضریب K)", en: "End-constraint multiplier (K)" },
          detail: {
            fa: "ستونی که هر دو سرش گیردار (Fixed–Fixed، K=0.5) باشد، چهار برابر بیشتر از ستون دو سر لولایی (Pin–Pin، K=1) و شانزده برابر ستون یک‌سرآزاد بار کمانشی تحمل می‌کند.",
            en: "A fixed-fixed column (K = 0.5) resists 4× the buckling load of a pin-pin column and 16× a free-end cantilever.",
          },
        },
      ],
      followUps: [
        { fa: "در بال‌اسکروهای بلند، چرا یکی از دو یاتاقان انتهایی را «ثابت» و دیگری را «شناور (Floating)» می‌بندند؟", en: "Why is one end of a long ball screw fixed while the other floats axially?" },
      ],
      vocab: ["Buckling", "Young’s Modulus", "Moment of Inertia", "Yield Strength"],
    },
    {
      id: "eng-mm-12",
      difficulty: "senior",
      tags: ["Bolted Joint", "Preload", "Friction"],
      question: {
        fa: "در یک «اتصال پیچی برشی (Bolted Shear Joint)» بین دو صفحهٔ فلزی، بار اصلی را ساقهٔ پیچ تحمل می‌کند یا اصطکاک بین دو صفحه؟",
        en: "In a properly tightened structural bolted joint, does the bolt shank carry shear directly, or does clamping friction between the plates?",
      },
      quickAnswer: {
        fa: "در طراحی درست مهندسی، پیچ مثل یک فنر کشیده می‌شود (Preload) و دو صفحه را به شدت به هم می‌فشارد تا «اصطکاک استاتیکی بین دو صفحه» بار برشی را منتقل کند. اگر پیش‌بار کم باشد و صفحات بلغزند، پیچ تحت برش رفت‌وبرگشتی قرار گرفته و خیلی سریع دچار شل‌شدگی و شکست خستگی می‌شود.",
        en: "In proper joint design, tightening stretches the bolt like a spring (preload) to clamp the plates so static friction between surfaces carries the shear load. If preload is too low and plates slip, cyclic bending and shear quickly fatigue or loosen the bolt.",
      },
      steps: [
        {
          title: { fa: "چرا ترکمتر (Torque Wrench) کافی اما غیردقیق است؟", en: "Torque vs. actual clamp preload" },
          detail: {
            fa: "حدود ۸۵ تا ۹۰٪ گشتاور آچار صرف غلبه بر اصطکاک رزوه و زیر سر پیچ می‌شود؛ بنابراین روغن‌کاری یا خشکی رزوه می‌تواند پیش‌بار واقعی را با یک گشتاور ثابت تا ±۳۰٪ تغییر دهد.",
            en: "85–90% of tightening torque overcomes thread and head friction, so lubrication changes can swing actual preload by ±30% for the same torque.",
          },
        },
        {
          title: { fa: "چرا برای بارهای دقیق از پین راهنما (Dowel Pin) استفاده می‌کنیم؟", en: "Use dowel pins for precision shear alignment" },
          detail: {
            fa: "سوراخ پیچ همیشه لقی دارد؛ برای تراز دقیق و تحمل بارهای برشی ضربه‌ای، دو پین استوانه‌ای سنگ‌خورده (Dowel Pin) کنار پیچ‌ها می‌گذارند.",
            en: "Bolt holes have clearance; precision assemblies pair clamping bolts with tight-fit hardened dowel pins for alignment and shear.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت چسب رزوه (Loctite)، مهرهٔ نایلونی (Nyloc) و واشر قفلی Nord-Lock در برابر لرزش شدید چیست؟", en: "How do threadlocker, nylon-insert nuts, and wedge-locking washers compare under heavy vibration?" },
      ],
      vocab: ["Friction (Static vs Kinetic)", "Torque", "Fatigue & S-N Curve", "Tapping & Threading"],
    },
    {
      id: "eng-mm-13",
      difficulty: "senior",
      tags: ["Composites", "Carbon Fiber", "Anisotropy"],
      question: {
        fa: "چرا «کامپوزیت فیبر کربن» را ماده‌ای «ناهمسان‌گرد (Anisotropic)» می‌نامند و این ویژگی چه چالش‌هایی در طراحی قطعات می‌سازد؟",
        en: "Why is Carbon Fiber Composite anisotropic, and what unique design pitfalls does that create compared to metals?",
      },
      quickAnswer: {
        fa: "فلزات همسان‌گردند (استحکام در همهٔ جهات یکسان است)، اما فیبر کربن فقط در امتداد رشته‌ها استحکام و صلبیت کششی فوق‌العاده دارد و در جهت عمود بر لایه‌ها (رزین اپوکسی) بسیار ضعیف است. یک سوراخ‌کاری ساده یا ضربهٔ جانبی می‌تواند باعث لایه‌لایه شدن (Delamination) پنهان و شکست ناگهانی شود.",
        en: "Metals are isotropic (same properties in every direction), whereas carbon fiber is ultra-strong along its fiber axes but relies on weak epoxy resin between plies. Poorly oriented layups, drilled bolt holes, or blunt impacts cause hidden delamination and sudden brittle failure.",
      },
      steps: [
        {
          title: { fa: "چیدمان شبه‌همسان‌گرد (0° / ±45° / 90°)", en: "Quasi-isotropic ply layups" },
          detail: {
            fa: "مهندسان لایه‌ها را در زاویه‌های مختلف می‌چینند (۰° برای خمش، ±۴۵° برای پیچش و برش، ۹۰° برای پایداری عرضی) تا قطعه در همهٔ جهات بارگذاری ایمن باشد.",
            en: "Engineers stack 0° plies for bending, ±45° for torsion/shear, and 90° for transverse strength to match real load paths.",
          },
        },
        {
          title: { fa: "خوردگی گالوانیک با آلومینیوم!", en: "Galvanic corrosion against aluminum" },
          detail: {
            fa: "کربن رسانای الکتریکی و بسیار نجیب‌تر از آلومینیوم است؛ تماس مستقیم فیبر کربن با آلومینیوم در حضور رطوبت به سرعت آلومینیوم را می‌خورد و نیازمند یک لایهٔ عایق فایبرگلاس است.",
            en: "Conductive carbon fiber sits far nobler than aluminum; direct contact in moisture rapidly corrodes aluminum unless isolated with a fiberglass ply.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در قطعات چاپ سه‌بعدی FDM نیز به دلیل چسبندگی بین لایه‌ها، رفتار کاملاً ناهمسان‌گرد داریم؟", en: "Why do FDM 3D-printed parts exhibit similar anisotropy across their Z print layers?" },
      ],
      vocab: ["Carbon Fiber Composite", "Ductile vs Brittle", "Aluminum 6061", "3D Printing (FDM)"],
    },
    {
      id: "eng-mm-14",
      difficulty: "senior",
      tags: ["Heat Treatment", "Hardness", "Anodizing"],
      question: {
        fa: "«عملیات حرارتی (Heat Treatment)» و «آنودایز سخت (Type III Anodizing)» چه تغییری در خواص فلز ایجاد می‌کنند و هرکدام کجا به کار می‌روند؟",
        en: "How do steel Heat Treatment and Type III Hard Anodizing alter mechanical properties, and where is each applied?",
      },
      quickAnswer: {
        fa: "عملیات حرارتی (آستنیته‌کردن، کوئنچ سریع و تمپرکردن) ساختار کریستالی فولاد را تغییر می‌دهد تا سختی (Rockwell C) و استحکام تسلیم آن چندین برابر شود (مناسب چرخ‌دنده، شفت و تیغه‌ها). آنودایز سخت لایه‌ای نازک (۲۵–۵۰ میکرومتر) از اکسید آلومینیوم بسیار سخت و مقاوم به سایش روی سطح آلومینیوم رشد می‌دهد.",
        en: "Heat treatment (austenitize, quench, temper) transforms steel's crystal microstructure to multiply hardness (HRC) and yield strength for gears and shafts. Type III Hard Anodizing electrochemically grows a 25–50 µm wear-resistant ceramic aluminum-oxide skin on aluminum parts.",
      },
      steps: [
        {
          title: { fa: "چرا بعد از کوئنچ، «تمپر کردن (Tempering)» حیاتی است؟", en: "Why tempering after quenching is mandatory" },
          detail: {
            fa: "فولاد بلافاصله پس از آب‌دهی (Quench) بسیار سخت اما شکننده مثل شیشه است؛ حرارت‌دهی کنترل‌شدهٔ تمپر، تردی را کم کرده و تعادل بین سختی و چقرمگی می‌سازد.",
            en: "As-quenched martensite is glass-brittle; tempering relieves internal stress to trade a bit of peak hardness for vital toughness.",
          },
        },
        {
          title: { fa: "اثر آنودایز روی تلرانس‌های دقیق", en: "Anodizing changes part dimensions" },
          detail: {
            fa: "نصف ضخامت لایهٔ آنودایز به داخل فلز نفوذ می‌کند و نصف دیگر به بیرون رشد می‌کند؛ در سوراخ‌های با انطباق دقیق یاتاقان باید یا ماسک شوند یا پیش از آنودایز لحاظ گردند.",
            en: "Half of an anodize coating grows outward (~12–25 µm per surface for Type III), so precision bearing bores must be masked or sized accordingly.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت سخت‌کاری سطحی (Case Hardening) با سخت‌کاری عمقی در ساخت چرخ‌دنده‌های سنگین چیست؟", en: "Why are heavy-duty steel gears case-hardened rather than through-hardened?" },
      ],
      vocab: ["Heat Treatment", "Hardness (Rockwell)", "Anodizing", "Interference (Press) Fit"],
    },
    {
      id: "eng-mm-15",
      difficulty: "senior",
      tags: ["FEA", "Mesh", "Singularities"],
      question: {
        fa: "در شبیه‌سازی «تحلیل اجزای محدود (FEA)»، خطر «تکینگی تنش (Stress Singularity)» چیست و چطور مهندس حرفه‌ای نتایج FEA را اعتبارسنجی می‌کند؟",
        en: "In Finite Element Analysis (FEA), what is a Stress Singularity and how does an experienced engineer validate FEA results?",
      },
      quickAnswer: {
        fa: "در یک گوشهٔ داخلی کاملاً تیز یا نقطهٔ قید صلب در مدل CAD، هرچه مش (Mesh) را ریزتر کنید تنش محاسبه‌شده به سمت بی‌نهایت میل می‌کند—این خطای مدل‌سازی است نه واقعیت فیزیکی. مهندس حرفه‌ای با مطالعهٔ همگرایی مش، مقایسه با محاسبهٔ دستی و بررسی قیدهای واقعی (نه صلب مطلق) نتیجه را اعتبارسنجی می‌کند.",
        en: "At a razor-sharp CAD corner or rigid point constraint, refining the mesh drives computed stress toward infinity—a mathematical artifact, not reality. Senior engineers run mesh-convergence studies, add realistic fillets/contacts, and cross-check against hand calculations.",
      },
      steps: [
        {
          title: { fa: "تست همگرایی مش (Mesh Convergence)", en: "Run a mesh convergence study" },
          detail: {
            fa: "اگر با نصف کردن اندازهٔ المان‌ها، تغییرشکل و تنش حداکثری زیر ۵٪ تغییر کرد، مش همگرا شده است؛ اگر تنش مرتب بالا رفت، با تکینگی طرف هستید.",
            en: "If halving element size shifts peak stress by <5%, the mesh has converged; if stress keeps climbing, you have a singularity.",
          },
        },
        {
          title: { fa: "معیار فون میزس برای فلزات نرم", en: "Von Mises criterion for ductile metals" },
          detail: {
            fa: "برای پیش‌بینی تسلیم فلزات نرم از تنش معادل Von Mises استفاده می‌شود، اما برای مواد ترد باید بیشترین تنش اصلی (Maximum Principal Stress) را بررسی کرد.",
            en: "Use Von Mises stress for ductile metal yielding, but Maximum Principal Stress for brittle materials.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در قطعات پلاستیکی نازک، شبیه‌سازی FEA خطی بدون در نظر گرفتن کمانش غیرخطی می‌تواند گمراه‌کننده باشد؟", en: "Why can linear static FEA mislead you on thin-walled plastic enclosures?" },
      ],
      vocab: ["FEA (Finite Element Analysis)", "Stress Concentration", "Ductile vs Brittle", "Free-Body Diagram (FBD)"],
    },
  ],
};
