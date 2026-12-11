import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Engineering Glossary Batch 3/6: Materials Strength, Thermodynamics & Fluid Mechanics (36 terms).
 * Consumed by: src/data/engineering/glossary/index.ts
 */
export const engineeringTermsMaterialsThermal: GlossaryTerm[] = [
  {
    term: "Stress",
    fa: "تنش مکانیکی (σ = F / A)",
    category: "materials-strength",
    definition: {
      fa: "میزان نیروی داخلی توزیع‌شده در واحد سطح مقطع ماده (با واحد پاسکال یا MPa)؛ تعیین می‌کند که آیا قطعه زیر بار تحمل می‌آورد یا نه.",
      en: "Internal force intensity spread over cross-sectional area (σ = F / A, measured in Pascals or MPa) governing whether a part survives load.",
    },
    analogy: {
      fa: "همان وزن بدن روی کفش برفی پهن تنش کمی دارد، اما روی پاشنهٔ سوزنی تنش عظیمی ایجاد می‌کند.",
      en: "Same body weight: snowshoes create tiny stress, a stiletto heel creates massive stress.",
    },
    related: ["Strain", "Yield Strength", "Force (Newton)"],
  },
  {
    term: "Strain",
    fa: "کرنش (تغییر طول نسبی)",
    category: "materials-strength",
    definition: {
      fa: "نسبت تغییر طول قطعه به طول اولیهٔ آن (ε = ΔL / L)؛ کمیتی بی‌بعد که میزان کش‌آمدن یا فشرده‌شدن ماده را نشان می‌دهد.",
      en: "Dimensionless measure of deformation equal to change in length divided by original length (ε = ΔL / L).",
    },
    related: ["Stress", "Young’s Modulus", "Strain Gauge / Load Cell"],
  },
  {
    term: "Young’s Modulus",
    fa: "مدول یانگ (سختی الاستیک)",
    category: "materials-strength",
    definition: {
      fa: "شیب بخش خطی نمودار تنش-کرنش (E = σ/ε) که «سختی» (Stiffness) ماده را می‌سنجد؛ فولاد (۲۰۰ GPa) حدود ۳ برابر آلومینیوم (۶۹ GPa) در برابر خمش مقاومت دارد.",
      en: "Slope of the linear stress-strain curve measuring stiffness—steel (~200 GPa) deflects roughly 3× less than aluminum (~69 GPa) under the same load.",
    },
    related: ["Stress", "Strain", "Yield Strength", "Aluminum 6061"],
  },
  {
    term: "Yield Strength",
    fa: "تنش تسلیم",
    category: "materials-strength",
    definition: {
      fa: "مرز تنشی که ماده از تغییر شکل موقت (الاستیک) وارد تغییر شکل دائمی (پلاستیک) می‌شود و دیگر به شکل اول برنمی‌گردد؛ مبنای اصلی طراحی سازه.",
      en: "The stress threshold where a material stops springing back elastically and permanently bends—the primary design limit for structural parts.",
    },
    related: ["Stress", "Ultimate Tensile Strength (UTS)", "Factor of Safety (FoS)"],
  },
  {
    term: "Ultimate Tensile Strength (UTS)",
    fa: "استحکام کششی نهایی (UTS)",
    category: "materials-strength",
    definition: {
      fa: "حداکثر تنشی که ماده پیش از گردن‌شدگی و پاره‌شدن می‌تواند تحمل کند؛ همیشه پس از تنش تسلیم در مواد شکل‌پذیر رخ می‌دهد.",
      en: "The peak engineering stress a material sustains before necking down and fracturing.",
    },
    related: ["Yield Strength", "Ductile vs Brittle", "Stress"],
  },
  {
    term: "Ductile vs Brittle",
    fa: "شکل‌پذیر در برابر ترد",
    category: "materials-strength",
    definition: {
      fa: "مواد شکل‌پذیر (فولاد نرم، آلومینیوم) قبل از شکستن خم می‌شوند و هشدار می‌دهند؛ مواد ترد (شیشه، چدن، سرامیک) ناگهانی و بدون خم‌شدن می‌شکنند.",
      en: "Ductile metals bend visibly and absorb energy before breaking; brittle ceramics, glass, or cast iron shatter abruptly with zero warning.",
    },
    related: ["Yield Strength", "Ultimate Tensile Strength (UTS)", "Hardness (Rockwell)"],
  },
  {
    term: "Fatigue & S-N Curve",
    fa: "خستگی فلزات و منحنی S-N",
    category: "materials-strength",
    definition: {
      fa: "شکست تدریجی قطعه در اثر میلیون‌ها چرخهٔ بارگذاری تکراریِ بسیار کمتر از تنش تسلیم؛ عامل اصلی شکست قطعات چرخان و بال هواپیما.",
      en: "Progressive crack growth and failure under repeated cyclic loads well below Yield Strength—mapped by Stress vs Cycles (S-N) curves.",
    },
    spotlight: "niche",
    related: ["Stress Concentration", "Fillet vs Chamfer", "Yield Strength"],
  },
  {
    term: "Factor of Safety (FoS)",
    fa: "ضریب اطمینان (FoS)",
    category: "materials-strength",
    definition: {
      fa: "نسبت استحکام ماده به حداکثر تنش کاری مورد انتظار: FoS = 2 یعنی قطعه تا ۲ برابر بار واقعی دوام می‌آورد (در هوافضا ۱٫۲۵–۱٫۵، در آسانسور ۱۰+).",
      en: "Ratio of material strength to maximum expected load stress—covering material variability, wear, and surprise shocks.",
    },
    related: ["Yield Strength", "FEA (Finite Element Analysis)", "Static Equilibrium"],
  },
  {
    term: "Stress Concentration",
    fa: "تمرکز تنش",
    category: "materials-strength",
    definition: {
      fa: "انباشت ناگهانی تنش در گوشه‌های تیز ۹۰ درجه، شیارها یا سوراخ‌ها که می‌تواند تنش موضعی را ۳ برابر کرده و ترک خستگی را استارت بزند.",
      en: "Local spikes in stress around sharp inside corners, notches, or holes—easily relieved by adding generous fillets.",
    },
    spotlight: "niche",
    related: ["Fillet vs Chamfer", "Fatigue & S-N Curve", "Stress"],
  },
  {
    term: "Bending Moment",
    fa: "لنگر خمشی",
    category: "materials-strength",
    definition: {
      fa: "واکنش داخلی تیر در برابر نیروی خم‌کننده که یک سمت آن را می‌کشد (کشش) و سمت دیگر را می‌فشارد؛ دلیل اصلی استفاده از پروفیل تیرآهن I-Beam.",
      en: "Internal bending torque creating tension on one face of a beam and compression on the other—explaining why I-beams put material at top and bottom.",
    },
    related: ["Free-Body Diagram (FBD)", "Stress", "Buckling"],
  },
  {
    term: "Buckling",
    fa: "کمانش (ناپایداری ستون)",
    category: "materials-strength",
    definition: {
      fa: "خم‌شدن ناگهانی و فاجعه‌بار یک ستون یا میلهٔ باریک زیر بار فشاری، بسیار پیش از رسیدن ماده به تنش تسلیم واقعی (مثل فشار دادن نی پلاستیکی از دو سر).",
      en: "Sudden sideways collapse of a slender column under compression well below its yield stress—like squeezing a drinking straw end-to-end.",
    },
    related: ["Bending Moment", "Young’s Modulus", "Wall Thickness"],
  },
  {
    term: "Hardness (Rockwell)",
    fa: "سختی سطحی (راکول)",
    category: "materials-strength",
    definition: {
      fa: "مقاومت سطح ماده در برابر فرورفتگی، خراش و سایش (مثلاً 60 HRC برای مته و چرخ‌دندهٔ فولادی)؛ سختی بالا معمولاً با تردی بیشتر همراه است.",
      en: "Resistance to surface indentation and wear (e.g. Rockwell HRC scale)—higher hardness resists abrasion but typically lowers toughness.",
    },
    related: ["Heat Treatment", "Ductile vs Brittle", "Stainless Steel 304/316"],
  },
  {
    term: "Anodizing",
    fa: "آنودایز کردن آلومینیوم",
    category: "materials-strength",
    definition: {
      fa: "فرآیند الکتروشیمیایی که یک لایهٔ اکسید آلومینیوم سخت، مقاوم به خوردگی، عایق برق و رنگ‌پذیر (مثل بدنهٔ مک‌بوک) روی سطح قطعه می‌رویاند.",
      en: "Electrochemical conversion growing a hard, corrosion-resistant, electrically insulating, dyeable oxide layer directly out of aluminum.",
    },
    related: ["Aluminum 6061", "Surface Finish (Ra)", "CNC Machining"],
  },
  {
    term: "Heat Treatment",
    fa: "عملیات حرارتی فلزات",
    category: "materials-strength",
    definition: {
      fa: "گرم‌کردن و سردکردن کنترل‌شدهٔ آلیاژها (آنیل برای نرمی، کوئنچ برای سختی بالا و تمپر برای تعادل چقرمگی) جهت تغییر ریزساختار و خواص مکانیکی.",
      en: "Controlled heating and cooling cycles (annealing, quenching, tempering) that tailor grain structure for target hardness and toughness.",
    },
    related: ["Hardness (Rockwell)", "Yield Strength", "Aluminum 6061"],
  },
  {
    term: "Aluminum 6061",
    fa: "آلومینیوم ۶۰۶۱ (T6)",
    category: "materials-strength",
    definition: {
      fa: "پرکاربردترین آلیاژ مهندسی دنیا برای ماشین‌کاری CNC، رباتیک و شاسی: سبک (یک‌سوم وزن فولاد)، خوش‌تراش، ضدزنگ و عالی برای آنودایز.",
      en: "The go-to structural aluminum alloy (especially 6061-T6): one-third steel’s weight, crisp CNC machinability, weldable, and great for anodizing.",
    },
    related: ["Anodizing", "CNC Machining", "Stainless Steel 304/316", "Young’s Modulus"],
  },
  {
    term: "Stainless Steel 304/316",
    fa: "فولاد ضدزنگ ۳۰۴ و ۳۱۶",
    category: "materials-strength",
    definition: {
      fa: "فولادهای حاوی کروم مقاوم به زنگ‌زدگی: ۳۰۴ استاندارد صنعتی عمومی است و ۳۱۶ با افزودن مولیبدن در برابر آب شور دریا و مواد شیمیایی مقاوم می‌ماند.",
      en: "Corrosion-resistant chromium steels: 304 handles general environments while 316 adds molybdenum to resist salt water and marine chlorides.",
    },
    related: ["Aluminum 6061", "Hardness (Rockwell)", "Welding (TIG / MIG)"],
  },
  {
    term: "ABS vs PLA vs PETG",
    fa: "پلاستیک‌های چاپ سه‌بعدی (PLA / PETG / ABS)",
    category: "materials-strength",
    definition: {
      fa: "PLA آسان‌چاپ و سفت ولی حساس به گرماست (>۵۵°C)؛ PETG تعادل عالیِ چقرمگی و چاپ راحت دارد؛ ABS مقاوم به گرما و ضربه است (لگو) ولی نیاز به محفظهٔ گرم دارد.",
      en: "PLA prints effortlessly yet softens in hot cars; PETG balances toughness and ease; ABS handles heat and impact (Lego) but warps without an enclosure.",
    },
    related: ["3D Printing (FDM)", "Injection Molding", "Wall Thickness"],
  },
  {
    term: "Carbon Fiber Composite",
    fa: "کامپوزیت فیبر کربن",
    category: "materials-strength",
    definition: {
      fa: "الیاف کربنِ فوق‌العاده سفت و سبک در بستر رزین اپوکسی؛ نسبت استحکام به وزن بی‌رقیبی دارد اما خواص آن جهت‌دار (آنیزوتروپ) و در برابر ضربهٔ نقطه‌ای ترد است.",
      en: "High-modulus carbon filaments embedded in epoxy resin—unmatched stiffness-to-weight ratio, though directional and brittle under sharp impacts.",
    },
    related: ["Young’s Modulus", "Ductile vs Brittle", "Aluminum 6061"],
  },
  {
    term: "First Law of Thermodynamics",
    fa: "قانون اول ترمودینامیک (پایستگی انرژی)",
    category: "thermodynamics-fluids",
    definition: {
      fa: "انرژی نه به وجود می‌آید و نه نابود می‌شود، فقط شکل عوض می‌کند: هر واتِ برق تلف‌شده در تراشه یا موتور دقیقاً به همان مقدار گرما تبدیل می‌شود.",
      en: "Energy is conserved: every Watt of electrical or frictional inefficiency inside a chip or motor inevitably turns into heat that must be removed.",
    },
    related: ["Second Law & Entropy", "Electrical Power (Watt)", "Thermal Resistance (Rth)"],
  },
  {
    term: "Second Law & Entropy",
    fa: "قانون دوم و آنتروپی",
    category: "thermodynamics-fluids",
    definition: {
      fa: "گرما به‌طور طبیعی فقط از جسم داغ به سرد می‌رود و هیچ موتور گرمایی راندمان ۱۰۰٪ ندارد؛ بی‌نظمی (آنتروپی) در سیستم‌های واقعی همواره افزایش می‌یابد.",
      en: "Heat spontaneously flows only from hot to cold, and no heat engine can reach 100% efficiency because entropy always rises.",
    },
    related: ["First Law of Thermodynamics", "Conduction", "Convection"],
  },
  {
    term: "Conduction",
    fa: "انتقال حرارت رسانشی",
    category: "thermodynamics-fluids",
    definition: {
      fa: "انتقال مستقیم گرما از طریق تماس جامدات (مثلاً از تراشهٔ CPU به خمیر سیلیکون و کف مسی هیت‌سینک)؛ مس و آلومینیوم رساناهای عالی و پلاستیک عایق است.",
      en: "Direct heat flow through touching solids (chip die → thermal paste → copper baseplate), governed by material thermal conductivity (W/m·K).",
    },
    related: ["Convection", "Radiation (Thermal)", "Thermal Interface Material (TIM)"],
  },
  {
    term: "Convection",
    fa: "انتقال حرارت همرفتی",
    category: "thermodynamics-fluids",
    definition: {
      fa: "انتقال گرما از سطح جامد به سیال متحرک (هوا یا آب): همرفت طبیعی (بالا رفتن هوای گرم) یا همرفت اجباری با فن و پمپ که دفع گرما را ۵ تا ۱۰ برابر می‌کند.",
      en: "Heat carried away from a surface by moving air or liquid—forced convection with fans or pumps multiplies cooling capacity 5–10× over still air.",
    },
    related: ["Conduction", "Heatsink", "Laminar vs Turbulent Flow"],
  },
  {
    term: "Radiation (Thermal)",
    fa: "انتقال حرارت تابشی",
    category: "thermodynamics-fluids",
    definition: {
      fa: "دفع گرما به شکل امواج مادون‌قرمز بدون نیاز به هوا؛ در دماهای خیلی بالا و در خلاء فضا (ماهواره‌ها) تنها روش دفع حرارت است.",
      en: "Infrared electromagnetic heat emission requiring no medium—dominant at high temperatures and the only cooling path in the vacuum of space.",
    },
    related: ["Conduction", "Convection", "Heatsink"],
  },
  {
    term: "Thermal Resistance (Rth)",
    fa: "مقاومت حرارتی (°C/W)",
    category: "thermodynamics-fluids",
    definition: {
      fa: "معادلِ حرارتی قانون اهم (ΔT = P × Rth): نشان می‌دهد به ازای هر ۱ وات گرما، دمای قطعه چند درجه سانتی‌گراد بالاتر از محیط می‌رود.",
      en: "Thermal Ohm’s Law (ΔT = Power × Rth, in °C/W): tells you exactly how many degrees hotter a chip runs per Watt of dissipated heat.",
    },
    spotlight: "niche",
    related: ["Heatsink", "Thermal Interface Material (TIM)", "Ohm’s Law", "Thermal Runaway"],
  },
  {
    term: "Heatsink",
    fa: "هیت‌سینک (گرماگیر)",
    category: "thermodynamics-fluids",
    definition: {
      fa: "قطعهٔ فلزی پره‌دار (آلومینیوم یا مس) که سطح تماس با هوا را ده‌ها برابر می‌کند تا مقاومت حرارتی کاهش یافته و قطعات الکترونیکی خنک بمانند.",
      en: "A finned aluminum or copper block multiplying surface area exposed to airflow to lower thermal resistance and keep semiconductors cool.",
    },
    related: ["Thermal Resistance (Rth)", "Convection", "Thermal Interface Material (TIM)", "Extrusion"],
  },
  {
    term: "Thermal Interface Material (TIM)",
    fa: "خمیر و پد حرارتی (TIM)",
    category: "thermodynamics-fluids",
    definition: {
      fa: "خمیر یا پد سیلیکونی رسانا که حفره‌های میکروسکوپی هوا میان تراشه و هیت‌سینک را پر می‌کند؛ چون هوا عایق حرارتی شدیدی است، حتی لایهٔ نازک TIM دما را ۲۰+ درجه پایین می‌آورد.",
      en: "Thermal paste or gap pad displacing microscopic insulating air pockets between chip and heatsink—dropping junction temperatures dramatically.",
    },
    related: ["Conduction", "Heatsink", "Thermal Resistance (Rth)"],
  },
  {
    term: "Thermal Runaway",
    fa: "فرار حرارتی",
    category: "thermodynamics-fluids",
    definition: {
      fa: "چرخهٔ خودتقویت‌شوندهٔ خطرناکی که افزایش دما باعث واکنش یا جریان بیشتر و تولید گرمای بیشتر می‌شود تا انفجار باتری یا سوختن ترانزیستور.",
      en: "A destructive positive feedback loop where rising temperature increases heat generation (common in damaged Li-Ion cells) until fire or failure.",
    },
    related: ["BMS (Battery Management System)", "Li-Ion vs LiFePO4", "Thermal Resistance (Rth)"],
  },
  {
    term: "Heat Pipe",
    fa: "لولهٔ حرارتی (Heat Pipe)",
    category: "thermodynamics-fluids",
    definition: {
      fa: "لولهٔ مسی مهروموم‌شده حاوی سیال کم‌جوش که در سر داغ تبخیر و در سر خنک میعان می‌شود و گرما را ده‌ها برابر سریع‌تر از مس جامد جابه‌جا می‌کند (در لپ‌تاپ‌ها).",
      en: "A sealed copper tube using two-phase evaporation and condensation to transfer heat orders of magnitude faster than solid copper.",
    },
    spotlight: "niche",
    related: ["Heatsink", "Conduction", "Convection"],
  },
  {
    term: "Specific Heat Capacity",
    fa: "ظرفیت گرمایی ویژه",
    category: "thermodynamics-fluids",
    definition: {
      fa: "مقدار انرژی لازم برای ۱ درجه گرم‌کردن یک کیلوگرم از یک ماده؛ ظرفیت گرمایی عظیم آب باعث شده بهترین سیال برای سیستم‌های خنک‌کاری مایع باشد.",
      en: "Energy needed to raise 1 kg of a substance by 1°C—water’s huge heat capacity makes liquid cooling vastly outperform air.",
    },
    related: ["First Law of Thermodynamics", "Convection", "Heat Pipe"],
  },
  {
    term: "Pressure (Pascal / Bar)",
    fa: "فشار سیال (پاسکال و بار)",
    category: "thermodynamics-fluids",
    definition: {
      fa: "نیروی عمودی سیال در واحد سطح (P = F/A): یک بار تقریباً برابر فشار جو زمین (۱۰۰ کیلوپاسکال یا ۱۴٫۵ PSI) است.",
      en: "Force per unit area exerted by a fluid (P = F/A); 1 Bar ≈ 100 kPa ≈ 14.5 PSI ≈ sea-level atmospheric pressure.",
    },
    related: ["Hydraulic System", "Pneumatic System", "Bernoulli’s Principle"],
  },
  {
    term: "Bernoulli’s Principle",
    fa: "اصل برنولی",
    category: "thermodynamics-fluids",
    definition: {
      fa: "در جریان سیال پیوسته، هر جا سرعت جریان بالا برود فشار استاتیکی افت می‌کند؛ پایهٔ کارکرد بال هواپیما، اسپری رنگ و دبی‌سنج ونتوری.",
      en: "Where steady fluid flow accelerates, static pressure drops—explaining airfoil lift, carburetors, and Venturi flow meters.",
    },
    related: ["Pressure (Pascal / Bar)", "Laminar vs Turbulent Flow", "Cavitation"],
  },
  {
    term: "Reynolds Number",
    fa: "عدد رینولدز (Re)",
    category: "thermodynamics-fluids",
    definition: {
      fa: "عدد بی‌بعدی (نسبت نیروهای اینرسی به ویسکوزیته) که پیش‌بینی می‌کند جریان سیال در لوله یا روی بال، آرام (لمینار) خواهد بود یا آشفته (توربولنت).",
      en: "Dimensionless ratio of inertial to viscous forces predicting whether fluid flow stays smooth (laminar) or breaks into eddies (turbulent).",
    },
    spotlight: "niche",
    related: ["Laminar vs Turbulent Flow", "Bernoulli’s Principle", "Convection"],
  },
  {
    term: "Laminar vs Turbulent Flow",
    fa: "جریان آرام (لمینار) در برابر آشفته",
    category: "thermodynamics-fluids",
    definition: {
      fa: "جریان لمینار لایه‌لایه، صاف و کم‌اصطکاک است؛ جریان توربولنت گردابی و پرمخلوط است که اصطکاک را بالا می‌برد اما انتقال حرارت در رادیاتور را بسیار بهتر می‌کند.",
      en: "Laminar flow glides in smooth parallel layers with low drag; turbulent eddies increase drag yet dramatically boost mixing and heat transfer.",
    },
    related: ["Reynolds Number", "Convection", "Bernoulli’s Principle"],
  },
  {
    term: "Hydraulic System",
    fa: "سیستم هیدرولیک (روغن پرفشار)",
    category: "thermodynamics-fluids",
    definition: {
      fa: "انتقال نیروی عظیم و دقیق با سیال تراکم‌ناپذیر (روغن) در فشارهای ۱۰۰ تا ۳۰۰ بار (بیل مکانیکی، پرس صنعتی، ترمز خودرو).",
      en: "High-force actuation using incompressible oil at 100–300+ Bar—delivering massive power density in excavators, presses, and brakes.",
    },
    related: ["Pneumatic System", "Pressure (Pascal / Bar)", "Actuator"],
  },
  {
    term: "Pneumatic System",
    fa: "سیستم پنوماتیک (هوای فشرده)",
    category: "thermodynamics-fluids",
    definition: {
      fa: "سیستم عملگر سریع، تمیز و ارزان با هوای فشرده (معمولاً ۶ تا ۸ بار) در خطوط بسته‌بندی و کارخانه‌ها؛ چون هوا تراکم‌پذیر است دقت موقعیت میانی ندارد.",
      en: "Fast, clean, low-cost actuation powered by compressed air (~6–8 Bar) for factory pick-and-place, though air compressibility limits mid-stroke precision.",
    },
    related: ["Hydraulic System", "Pressure (Pascal / Bar)", "Actuator"],
  },
  {
    term: "Cavitation",
    fa: "کاویتاسیون (حباب‌زایی مخرب)",
    category: "thermodynamics-fluids",
    definition: {
      fa: "تشکیل و ترکیدن ناگهانی حباب‌های بخار در مایع هنگام افت فشار زیر فشار بخار (مثلاً پشت پرهٔ پمپ یا پروانهٔ کشتی) که موج ضربه‌ای ایجاد کرده و فلز را می‌خورد.",
      en: "Vapor bubbles forming when local liquid pressure dips below vapor pressure and violently imploding—pitting pump impellers and propellers.",
    },
    spotlight: "niche",
    related: ["Bernoulli’s Principle", "Pressure (Pascal / Bar)", "Hydraulic System"],
  },
];
