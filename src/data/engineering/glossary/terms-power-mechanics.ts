import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Engineering Glossary Batch 2/6: Power Electronics, Motors, Batteries & Mechanics (37 terms).
 * Consumed by: src/data/engineering/glossary/index.ts
 */
export const engineeringTermsPowerMechanics: GlossaryTerm[] = [
  {
    term: "Linear Regulator (LDO)",
    fa: "رگولاتور خطی (LDO)",
    category: "power-motors",
    definition: {
      fa: "آی‌سی ساده‌ای که ولتاژ اضافی را به گرما تبدیل می‌کند تا خروجی بسیار تمیز و کم‌نویز بدهد؛ عالی برای جریان کم، پرمصرف و داغ برای افت ولتاژ زیاد.",
      en: "Low-Dropout linear regulator that burns excess voltage as heat to output ultra-clean DC—great for sensitive low-current circuits, inefficient for big drops.",
    },
    analogy: {
      fa: "مثل کم‌کردن سرعت ماشین با فشردن هم‌زمان گاز و ترمز: نرم است اما داغ می‌شود.",
      en: "Like slowing a car by riding the brakes—smooth output, wasted heat.",
    },
    related: ["Buck Converter", "Thermal Resistance (Rth)", "Electrical Power (Watt)"],
  },
  {
    term: "Buck Converter",
    fa: "مبدل کاهندهٔ سوئیچینگ (Buck)",
    category: "power-motors",
    definition: {
      fa: "منبع تغذیهٔ سوئیچینگ پربازده (۸۵–۹۶٪) که با کلیدزنی سریع MOSFET، سلف و خازن، ولتاژ DC بالا را با گرمای بسیار کم به ولتاژ پایین‌تر تبدیل می‌کند.",
      en: "A high-efficiency (85–96%) step-down DC-DC switching converter using a MOSFET, inductor, and capacitor to lower voltage without burning heat.",
    },
    spotlight: "niche",
    related: ["Linear Regulator (LDO)", "Boost Converter", "Inductor", "MOSFET"],
  },
  {
    term: "Boost Converter",
    fa: "مبدل افزایندهٔ سوئیچینگ (Boost)",
    category: "power-motors",
    definition: {
      fa: "مبدل DC-DC که با ذخیره و رهاسازی انرژی در سلف، ولتاژ پایین باتری (مثلاً ۳٫۷V) را به ولتاژ بالاتر (مثلاً ۵V یا ۱۲V) افزایش می‌دهد.",
      en: "A step-up DC-DC converter that pumps inductor energy to boost a lower input voltage (like 3.7 V Li-Ion) up to 5 V or 12 V.",
    },
    spotlight: "niche",
    related: ["Buck Converter", "Inductor", "Battery Capacity (mAh / Wh)"],
  },
  {
    term: "PWM (Pulse-Width Modulation)",
    fa: "مدولاسیون پهنای پالس (PWM)",
    category: "power-motors",
    definition: {
      fa: "خاموش و روشن کردن بسیار سریع یک سیگنال دیجیتال با نسبت زمان روشن (Duty Cycle) متغیر برای کنترل نرم سرعت موتور یا روشنایی LED با کمترین اتلاف گرما.",
      en: "Rapidly switching a digital pin ON and OFF at varying duty cycles to smoothly control average motor speed or LED brightness efficiently.",
    },
    analogy: {
      fa: "مثل روشن و خاموش کردن چراغ ۱۰۰۰ بار در ثانیه که اگر نصف وقت روشن باشد، چشم ۵۰٪ نور می‌بیند.",
      en: "Like flicking a light switch 1,000 times a second—50% ON time looks like half brightness to human eyes.",
    },
    related: ["H-Bridge", "MOSFET", "LED (Light-Emitting Diode)", "Buck Converter"],
  },
  {
    term: "H-Bridge",
    fa: "مدار پل اچ (H-Bridge)",
    category: "power-motors",
    definition: {
      fa: "چیدمان چهار کلید ترانزیستوری شبیه حرف H که اجازه می‌دهد جهت چرخش یک موتور DC را (ساعتگرد/پادساعتگرد) و ترمز آن را با سیگنال میکروکنترلر کنترل کرد.",
      en: "A four-switch MOSFET circuit arranged like an 'H' that reverses polarity across a DC motor for bidirectional drive and braking.",
    },
    spotlight: "niche",
    related: ["Brushed DC Motor", "MOSFET", "PWM (Pulse-Width Modulation)", "Flyback Diode"],
  },
  {
    term: "Brushed DC Motor",
    fa: "موتور DC جاروبک‌دار",
    category: "power-motors",
    definition: {
      fa: "ساده‌ترین موتور برقی که با اتصال مستقیم باتری می‌چرخد؛ ارزان و کم‌دردسر است اما جاروبک‌های کربنی آن به‌مرور فرسوده می‌شوند و جرقه/نویز می‌سازند.",
      en: "A simple, inexpensive DC motor using mechanical brushes to commute current—easy to drive with an H-Bridge, though brushes wear over time.",
    },
    related: ["Brushless DC Motor (BLDC)", "H-Bridge", "Torque", "Back-EMF"],
  },
  {
    term: "Brushless DC Motor (BLDC)",
    fa: "موتور براشلس (بدون جاروبک)",
    category: "power-motors",
    definition: {
      fa: "موتور سه‌فاز پربازده، پرقدرت و بادوام (در پهپادها، خودروهای برقی و ابزارهای مدرن) که کموتاسیون آن به‌جای جاروبک توسط کنترلر الکترونیکی (ESC) انجام می‌شود.",
      en: "A high-efficiency, long-life electronically commutated motor (drones, EVs, cobots) requiring an electronic speed controller (ESC) instead of brushes.",
    },
    spotlight: "niche",
    related: ["Brushed DC Motor", "Hall-Effect Sensor", "Inverter", "Torque vs Power"],
  },
  {
    term: "Stepper Motor",
    fa: "استپر موتور (موتور پله‌ای)",
    category: "power-motors",
    definition: {
      fa: "موتوری که چرخش را به گام‌های دقیق (معمولاً ۲۰۰ گام یعنی ۱٫۸ درجه) تقسیم می‌کند؛ ایده‌آل برای چاپگر سه‌بعدی و CNC اما در سرعت بالا گشتاورش افت می‌کند.",
      en: "A brushless motor moving in discrete angular steps (often 1.8°)—great for precise open-loop positioning in 3D printers, though torque drops at high RPM.",
    },
    related: ["Servo Motor", "3D Printing (FDM)", "Open-Loop vs Closed-Loop"],
  },
  {
    term: "Servo Motor",
    fa: "سروو موتور",
    category: "power-motors",
    definition: {
      fa: "مجموعهٔ موتور + گیربکس + انکودر/پتانسیومتر + حلقهٔ کنترل بسته که دقیقاً به زاویه یا سرعت فرمان‌داده‌شده می‌رود و در برابر بار خارجی مقاومت می‌کند.",
      en: "A closed-loop actuator combining a motor, feedback sensor, and controller to hold exact commanded angles, speed, or torque.",
    },
    related: ["Stepper Motor", "Rotary Encoder", "PID Controller", "Actuator"],
  },
  {
    term: "Back-EMF",
    fa: "نیروی ضد محرکه (Back-EMF)",
    category: "power-motors",
    definition: {
      fa: "ولتاژی که خود موتورِ در حال چرخش مثل یک ژنراتور در خلاف جهت ولتاژ منبع تولید می‌کند؛ باعث می‌شود جریان موتور در سرعت آزاد کم و هنگام قفل شدن (Stall) بسیار عظیم شود.",
      en: "Voltage generated by a spinning motor opposing its supply—limiting no-load current while explaining why stalled motors draw huge surge current.",
    },
    spotlight: "niche",
    related: ["Brushed DC Motor", "Brushless DC Motor (BLDC)", "Flyback Diode"],
  },
  {
    term: "Battery Capacity (mAh / Wh)",
    fa: "ظرفیت باتری (میلی‌آمپرساعت و وات‌ساعت)",
    category: "power-motors",
    definition: {
      fa: "mAh فقط بار الکتریکی است و بدون دانستن ولتاژ گمراه‌کننده است؛ وات‌ساعت (Wh = V × Ah) معیار واقعی کل انرژی ذخیره‌شده در باتری است.",
      en: "mAh measures charge only; Watt-hours (Wh = V × Ah) measure true total stored energy and allow fair comparison across voltages.",
    },
    related: ["C-Rate", "BMS (Battery Management System)", "Li-Ion vs LiFePO4"],
  },
  {
    term: "C-Rate",
    fa: "نرخ دشارژ و شارژ (C-Rate)",
    category: "power-motors",
    definition: {
      fa: "سرعت شارژ یا تخلیه نسبت به ظرفیت باتری: 1C یعنی تخلیهٔ کامل در ۱ ساعت؛ باتری پهپاد ممکن است 30C (تخلیه در ۲ دقیقه با جریان عظیم) پشتیبانی کند.",
      en: "Charge/discharge current relative to capacity: 1C empties a battery in 1 hour, while a 20C drone pack safely delivers 20× its Ah rating.",
    },
    spotlight: "niche",
    related: ["Battery Capacity (mAh / Wh)", "Thermal Runaway", "Li-Ion vs LiFePO4"],
  },
  {
    term: "BMS (Battery Management System)",
    fa: "سیستم مدیریت باتری (BMS)",
    category: "power-motors",
    definition: {
      fa: "برد محافظ هوشمندی که ولتاژ تک‌تک سلول‌های لیتیومی، دما و جریان را پایش می‌کند، سلول‌ها را بالانس می‌کند و جلوی شارژ بیش‌ازحد یا آتش‌سوزی را می‌گیرد.",
      en: "An electronic controller monitoring cell voltages, temperatures, and currents—balancing cells and preventing overcharge, deep discharge, or thermal runaway.",
    },
    related: ["Li-Ion vs LiFePO4", "Thermal Runaway", "Battery Capacity (mAh / Wh)"],
  },
  {
    term: "Li-Ion vs LiFePO4",
    fa: "باتری لیتیوم-یون در برابر لیتیوم‌آهن‌فسفات",
    category: "power-motors",
    definition: {
      fa: "لیتیوم-یون (NMC) چگالی انرژی بالاتر و وزن کمتری دارد (موبایل و لپ‌تاپ)؛ LiFePO4 کمی سنگین‌تر است اما عمر چرخهٔ ۴ برابر و ایمنی حرارتی فوق‌العاده دارد.",
      en: "Li-Ion (NMC) packs higher energy per kilogram for phones/EVs; LiFePO4 trades slightly lower density for 3,000+ cycles and extreme fire resistance.",
    },
    related: ["BMS (Battery Management System)", "Thermal Runaway", "Battery Capacity (mAh / Wh)"],
  },
  {
    term: "Inverter",
    fa: "اینورتر (مبدل DC به AC)",
    category: "power-motors",
    definition: {
      fa: "مدار الکترونیک قدرتی که برق مستقیم باتری یا پنل خورشیدی را به برق متناوب سینوسی یا سه‌فاز برای موتورها و لوازم خانگی تبدیل می‌کند.",
      en: "A power-electronics stage converting DC (batteries/solar) into AC waveforms for appliances, grids, or variable-speed three-phase motors.",
    },
    related: ["Rectifier", "AC vs DC", "Brushless DC Motor (BLDC)"],
  },
  {
    term: "Rectifier",
    fa: "یکسوساز (مبدل AC به DC)",
    category: "power-motors",
    definition: {
      fa: "آرایش دیودها (مثل پل دیود) که جریان متناوب برق شهر را به جریان یک‌طرفهٔ DC تبدیل می‌کند و با خازن صاف می‌شود.",
      en: "A diode network (such as a full-wave bridge) converting bidirectional AC mains into unidirectional DC before smoothing.",
    },
    related: ["Diode", "AC vs DC", "Inverter", "Transformer"],
  },
  {
    term: "Transformer",
    fa: "ترانسفورماتور (مبدل ولتاژ AC)",
    category: "power-motors",
    definition: {
      fa: "دو سیم‌پیچ روی هستهٔ مغناطیسی که صرفاً با برق AC ولتاژ را به نسبت تعداد دورها بالا یا پایین می‌برد و ایزولاسیون ایمنی ایجاد می‌کند.",
      en: "Magnetically coupled coils that step AC voltage up or down by turns ratio while providing galvanic safety isolation.",
    },
    related: ["AC vs DC", "Inductor", "Rectifier"],
  },
  {
    term: "Fuse & Circuit Breaker",
    fa: "فیوز و کلید مینیاتوری",
    category: "power-motors",
    definition: {
      fa: "ضعیف‌ترین حلقهٔ عمدی مدار که هنگام جریان بیش‌ازحد یا اتصال کوتاه با ذوب‌شدن (فیوز) یا پریدن مکانیکی (بریکر) مدار را پیش از آتش‌سوزی قطع می‌کند.",
      en: "Deliberate weak links that melt (fuse) or trip magnetically/thermally (breaker) during overcurrent before wires ignite.",
    },
    related: ["Short Circuit", "Current", "Creepage & Clearance"],
  },
  {
    term: "Power Factor",
    fa: "ضریب توان (PF)",
    category: "power-motors",
    definition: {
      fa: "نسبت توان واقعی مصرف‌شده (وات) به توان ظاهری (ولت‌آمپر) در مدارهای AC؛ اختلاف فاز ولتاژ و جریان در موتورها ضریب توان را کم و تلفات کابل را زیاد می‌کند.",
      en: "Ratio of real work power (W) to apparent power (VA) in AC systems—inductive motors lag current behind voltage, lowering efficiency.",
    },
    spotlight: "niche",
    related: ["Impedance", "AC vs DC", "Electrical Power (Watt)"],
  },
  {
    term: "Force (Newton)",
    fa: "نیرو (نیوتن)",
    category: "mechanics-statics",
    definition: {
      fa: "کشش یا فشار خطی که باعث شتاب یا تغییر شکل جسم می‌شود (F = m·a)؛ یک نیوتن تقریباً برابر وزن یک سیب کوچک (۱۰۰ گرم) روی زمین است.",
      en: "A linear push or pull that accelerates or deforms mass (F = m·a); 1 Newton is roughly the weight of a small apple (~100 g).",
    },
    related: ["Torque", "Free-Body Diagram (FBD)", "Stress"],
  },
  {
    term: "Torque",
    fa: "گشتاور (نیوتن‌متر)",
    category: "mechanics-statics",
    definition: {
      fa: "نیروی پیچشی یا چرخشی برابر با حاصل‌ضرب نیرو در طول بازوی اهرم (τ = F × r)؛ با واحد نیوتن‌متر (N·m) اندازه‌گیری می‌شود.",
      en: "Rotational twisting force equal to Force × lever arm (τ = F × r), measured in Newton-meters (N·m).",
    },
    analogy: {
      fa: "باز کردن پیچ زنگ‌زده با آچار بلند خیلی راحت‌تر از آچار کوتاه است—بازوی بزرگ‌تر گشتاور را چندبرابر می‌کند.",
      en: "A longer wrench breaks loose a rusty bolt with half the hand force because the lever arm multiplies torque.",
    },
    related: ["Force (Newton)", "Torque vs Power", "Gear Ratio"],
  },
  {
    term: "Power (Mechanical)",
    fa: "توان مکانیکی",
    category: "mechanics-statics",
    definition: {
      fa: "نرخ انجام کار مکانیکی در واحد زمان: در حرکت خطی (نیرو × سرعت) و در چرخش (گشتاور × سرعت زاویه‌ای) با واحد وات یا اسب‌بخار.",
      en: "The rate of doing mechanical work: Force × velocity (linear) or Torque × angular speed (rotational), measured in Watts or Horsepower.",
    },
    related: ["Torque", "Torque vs Power", "Electrical Power (Watt)"],
  },
  {
    term: "Torque vs Power",
    fa: "گشتاور در برابر توان",
    category: "mechanics-statics",
    definition: {
      fa: "گشتاور قدرت کندن از جا و غلبه بر بار سنگین است؛ توان (گشتاور × دور موتور) سرعت انجام کار را تعیین می‌کند. گیربکس گشتاور را بالا می‌برد اما توان را افزایش نمی‌دهد!",
      en: "Torque is raw twisting effort to move heavy loads; Power (Torque × RPM) is how fast work happens. Gears multiply torque at the cost of RPM, keeping power constant.",
    },
    analogy: {
      fa: "تراکتور گشتاور عظیمی دارد تا بار سنگین را بکشد، اما ماشین مسابقه‌ای توان بالا دارد تا با سرعت بسیار زیاد برود.",
      en: "A tractor has massive torque to pull boulders; a race car has high power to sustain top speed.",
    },
    related: ["Torque", "Power (Mechanical)", "Gear Ratio"],
  },
  {
    term: "Free-Body Diagram (FBD)",
    fa: "نمودار جسم آزاد (FBD)",
    category: "mechanics-statics",
    definition: {
      fa: "جدا کردن ذهنی یک قطعه از کل سازه و رسم تمام نیروها و گشتاورهای وارد بر آن با پیکان؛ اولین و حیاتی‌ترین قدم در تحلیل هر سازهٔ مکانیکی.",
      en: "Isolating a single part on paper and drawing every external force and reaction arrow acting on it—the universal first step in mechanics.",
    },
    related: ["Force (Newton)", "Static Equilibrium", "Bending Moment"],
  },
  {
    term: "Static Equilibrium",
    fa: "تعادل استاتیکی",
    category: "mechanics-statics",
    definition: {
      fa: "وضعیتی که مجموع تمام نیروهای وارد به یک سازه (ΣF = 0) و مجموع تمام گشتاورها (ΣM = 0) صفر است تا پل، شاسی یا پایه بی‌حرکت و پایدار بماند.",
      en: "The condition where all forces (ΣF = 0) and moments (ΣM = 0) balance out so a structure stays stationary without accelerating or tipping.",
    },
    related: ["Free-Body Diagram (FBD)", "Center of Mass", "Factor of Safety (FoS)"],
  },
  {
    term: "Center of Mass",
    fa: "مرکز جرم (ثقل)",
    category: "mechanics-statics",
    definition: {
      fa: "نقطهٔ میانگین توزیع جرم یک جسم که وزن کل گویی در آنجا متمرکز است؛ پایین آوردن مرکز جرم پایداری خودرو و ربات را در برابر واژگونی بالا می‌برد.",
      en: "The balance point where a body’s mass averages out—lowering the center of mass makes robots and vehicles far harder to tip over.",
    },
    related: ["Static Equilibrium", "Moment of Inertia", "Free-Body Diagram (FBD)"],
  },
  {
    term: "Moment of Inertia",
    fa: "ممان اینرسی (لختی دورانی)",
    category: "mechanics-statics",
    definition: {
      fa: "مقاومت یک جسم در برابر تغییر سرعت چرخش که به توزیع جرم نسبت به محور وابسته است (I = Σmr²)؛ قرار دادن جرم دور از محور، شتاب چرخش را به‌شدت کند می‌کند.",
      en: "Resistance to angular acceleration depending on how far mass sits from the rotation axis (Σmr²)—keeping mass close to joints speeds up robot arms.",
    },
    spotlight: "niche",
    related: ["Center of Mass", "Torque", "Degrees of Freedom (DOF)"],
  },
  {
    term: "Gear Ratio",
    fa: "نسبت دنده (گیربکس)",
    category: "mechanics-statics",
    definition: {
      fa: "نسبت تعداد دندانهٔ چرخ‌دندهٔ خروجی به ورودی: نسبت ۳:۱ سرعت را یک‌سوم می‌کند اما گشتاور را (منهای اصطکاک) سه‌برابر افزایش می‌دهد.",
      en: "Ratio of driven teeth to driving teeth: a 3:1 reduction cuts RPM to a third while tripling output torque (minus friction losses).",
    },
    inConversation: {
      fa: "«با گیربکس سیاره‌ای ۱۰:۱، موتور کوچک ۵۰۰ گرمی ما به‌راحتی مفصل بازو را بلند می‌کند.»",
      en: "“With a 10:1 planetary gearbox, this compact motor easily lifts the whole arm.”",
    },
    related: ["Torque vs Power", "Backlash", "Harmonic Drive"],
  },
  {
    term: "Backlash",
    fa: "لقی دنده (Backlash)",
    category: "mechanics-statics",
    definition: {
      fa: "فاصلهٔ آزاد کوچک میان دندانه‌های دو چرخ‌دنده که هنگام تغییر جهت چرخش باعث خطای موقعیت و مکث کوتاه می‌شود؛ دشمن دقت در CNC و رباتیک.",
      en: "Clearance play between mating gear teeth causing dead-zone position error whenever rotation reverses—critical to minimize in CNC and robotics.",
    },
    spotlight: "niche",
    related: ["Gear Ratio", "Harmonic Drive", "Lead Screw vs Ball Screw"],
  },
  {
    term: "Bearing",
    fa: "بلبرینگ / یاتاقان",
    category: "mechanics-statics",
    definition: {
      fa: "قطعهٔ مکانیکی که حرکت چرخشی یا خطی را هدایت کرده و اصطکاک لغزشی را به اصطکاک غلتشی ناچیز تبدیل می‌کند تا شفت با کمترین گرما و سایش بچرخد.",
      en: "A precision machine element supporting radial and/or axial loads while replacing high sliding friction with low rolling friction.",
    },
    related: ["Friction (Static vs Kinetic)", "Interference (Press) Fit", "Clearance Fit"],
  },
  {
    term: "Friction (Static vs Kinetic)",
    fa: "اصطکاک ایستایی در برابر جنبشی",
    category: "mechanics-statics",
    definition: {
      fa: "اصطکاک ایستایی (برای شروع حرکت) تقریباً همیشه از اصطکاک جنبشی (در حین حرکت) بزرگ‌تر است؛ همین تفاوت باعث حرکت پرشی (Stick-Slip) در ربات‌ها می‌شود.",
      en: "Static friction resisting initial motion is almost always higher than kinetic sliding friction—creating stick-slip chatter in precision stages.",
    },
    related: ["Bearing", "Force (Newton)", "Surface Finish (Ra)"],
  },
  {
    term: "Belt & Pulley",
    fa: "تسمه و پولی",
    category: "mechanics-statics",
    definition: {
      fa: "سیستم انتقال نیرو در فواصل دورتر از چرخ‌دنده: تسمه‌های تایمینگ دندانه‌دار (GT2) بدون لغزش، بی‌صدا و کم‌هزینه‌اند (محبوب در چاپگرهای سه‌بعدی).",
      en: "Power transmission over spans: toothed timing belts (like GT2) run quietly with near-zero slip and low backlash in 3D printers.",
    },
    related: ["Gear Ratio", "Backlash", "3D Printing (FDM)"],
  },
  {
    term: "Lead Screw vs Ball Screw",
    fa: "لیداسکرو در برابر بال‌اسکرو",
    category: "mechanics-statics",
    definition: {
      fa: "هر دو چرخش را به حرکت خطی تبدیل می‌کنند: لیداسکرو ارزان و خودقفل‌شونده است (اصطکاک بالا)؛ بال‌اسکرو با ساچمه‌های چرخان راندمان ۹۰٪+ و لقی نزدیک صفر برای CNC دارد.",
      en: "Both convert rotation to linear motion: lead screws are affordable and self-locking via sliding threads; ball screws use recirculating balls for >90% efficiency and CNC accuracy.",
    },
    spotlight: "niche",
    related: ["Backlash", "Bearing", "CNC Machining"],
  },
  {
    term: "Linkage & Four-Bar",
    fa: "مکانیزم میله‌بندی (چهارمیله‌ای)",
    category: "mechanics-statics",
    definition: {
      fa: "مجموعه‌ای از میله‌های لولاشده به هم که یک حرکت سادهٔ چرخشی یا خطی را به مسیر پیچیده تبدیل می‌کنند (مثل برف‌پاک‌کن خودرو یا سیستم تعلیق).",
      en: "Pin-jointed rigid links transforming simple rotary input into tailored paths—found in windshield wipers, suspensions, and grippers.",
    },
    related: ["Degrees of Freedom (DOF)", "Cam & Follower", "Forward Kinematics"],
  },
  {
    term: "Degrees of Freedom (DOF)",
    fa: "درجهٔ آزادی (DOF)",
    category: "mechanics-statics",
    definition: {
      fa: "تعداد جهت‌های مستقل حرکت یک جسم یا ربات در فضا: یک جسم آزاد ۶ درجهٔ آزادی دارد (۳ جابه‌جایی X/Y/Z و ۳ چرخش Roll/Pitch/Yaw).",
      en: "The number of independent ways a mechanism can move—a free rigid body in 3D space has 6 DOF (X, Y, Z plus Roll, Pitch, Yaw).",
    },
    related: ["Forward Kinematics", "Inverse Kinematics (IK)", "Linkage & Four-Bar"],
  },
  {
    term: "Harmonic Drive",
    fa: "گیربکس هارمونیک (موج کرنشی)",
    category: "mechanics-statics",
    definition: {
      fa: "گیربکس فوق‌العاده فشرده با نسبت کاهش بالا (۵۰:۱ تا ۱۶۰:۱) و لقی تقریباً صفر با استفاده از پوستهٔ فولادی انعطاف‌پذیر؛ قلب بازوهای رباتیک صنعتی.",
      en: "Ultra-compact strain-wave gear delivering huge reduction ratios (50:1–160:1) with near-zero backlash—standard inside robotic arm joints.",
    },
    spotlight: "niche",
    related: ["Gear Ratio", "Backlash", "Actuator"],
  },
  {
    term: "Cam & Follower",
    fa: "بادامک و پیرو",
    category: "mechanics-statics",
    definition: {
      fa: "دیسک نامتقارن چرخان (بادامک) که پروفیل دقیق آن حرکت رفت‌وبرگشتی زمان‌بندی‌شده‌ای به پیرو می‌دهد (مثل باز و بسته‌کردن سوپاپ موتور خودرو).",
      en: "A profiled rotating lobe (cam) driving a follower into a precise programmed linear or oscillating cycle, such as engine valves.",
    },
    related: ["Linkage & Four-Bar", "Torque", "Friction (Static vs Kinetic)"],
  },
];
