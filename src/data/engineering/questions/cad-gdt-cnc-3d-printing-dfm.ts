import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Engineering Questions Track 6/8: CAD, GD&T, CNC, 3D Printing & DFM (15 Qs: 5 junior, 5 mid, 5 senior).
 * Consumed by: src/data/engineering/questions/index.ts
 */
export const cadGdtManufacturingQuestions: InterviewField = {
  slug: "cad-gdt-cnc-3d-printing-dfm",
  title: {
    fa: "طراحی CAD، تلرانس GD&T، CNC، چاپ سه‌بعدی و DFM",
    en: "CAD, GD&T Tolerances, CNC, 3D Printing & DFM",
  },
  description: {
    fa: "از مدل‌سازی پارامتریک و انطباق‌های مکانیکی تا تلرانس‌گذاری GD&T، فرزکاری CNC، تزریق پلاستیک، ورق‌کاری و چاپ سه‌بعدی صنعتی.",
    en: "From parametric CAD and mechanical fits to GD&T, CNC machining, injection molding, sheet metal, and industrial 3D printing.",
  },
  icon: "factory",
  accent: "sky",
  questions: [
    {
      id: "eng-cm-01",
      difficulty: "junior",
      tags: ["CAD", "STEP", "STL"],
      question: {
        fa: "تفاوت اساسی فایل «STEP (.stp)» و فایل «STL (.stl)» چیست و چرا هرگز نباید فایل STL را برای تراشکاری CNC به کارگاه فرستاد؟",
        en: "What is the fundamental difference between a STEP file and an STL file, and why should you never send an STL to a CNC machine shop?",
      },
      quickAnswer: {
        fa: "فایل STEP هندسهٔ ریاضی دقیق و پیوسته (NURBS/B-Rep) را ذخیره می‌کند، بنابراین دایره‌ها کاملاً گرد و ابعاد دقیق‌اند (استاندارد CNC و قالب‌سازی). اما فایل STL سطح را به هزاران مثلث تخت تقریب می‌زند—عالی برای چاپ سه‌بعدی، ولی بدون دایرهٔ واقعی و غیرقابل‌استفاده برای برنامه‌ریزی دقیق CAM و اندازه‌گیری.",
        en: "STEP stores exact continuous mathematical geometry (B-Rep/NURBS) with true cylinders and faces—the gold standard for CNC and tooling. STL approximates surfaces as flat triangles, fine for 3D-printing slicers but lacking true curves for CNC CAM programming.",
      },
      steps: [
        {
          title: { fa: "STEP + نقشهٔ دوبعدی PDF با تلرانس", en: "Always pair STEP with a 2D drawing PDF" },
          detail: {
            fa: "فایل STEP ابعاد اسمی را می‌دهد اما رزوه‌ها، تلرانس‌های دقیق، زبری سطح و نوع آنودایز در نقشهٔ مهندسی ۲D مشخص می‌شوند.",
            en: "STEP conveys nominal geometry, while the 2D engineering drawing specifies threads, critical tolerances, Ra finish, and anodizing.",
          },
        },
        {
          title: { fa: "فرمت مدرن 3MF برای چاپ سه‌بعدی", en: "3MF improves on legacy STL" },
          detail: {
            fa: "در چاپ سه‌بعدی مدرن، فرمت 3MF واحد اندازه‌گیری (میلی‌متر)، رنگ و جنس را هم همراه مش ذخیره می‌کند و جلوی خطای مقیاس اینچ/میلی‌متر را می‌گیرد.",
            en: "Modern 3MF files embed units, multi-material metadata, and manifold checks, preventing classic inch-vs-mm STL scaling bugs.",
          },
        },
      ],
      followUps: [
        { fa: "در مدل‌سازی پارامتریک CAD، چرا تعریف روابط «قصد طراحی (Design Intent)» تغییرات بعدی را بدون شکستن مدل ممکن می‌کند؟", en: "How does capturing Design Intent in parametric CAD prevent downstream features from exploding during edits?" },
      ],
      vocab: ["STEP vs STL File", "CAD (Computer-Aided Design)", "Parametric Modeling", "Engineering Drawing"],
    },
    {
      id: "eng-cm-02",
      difficulty: "junior",
      tags: ["Fits", "Clearance", "Press Fit"],
      question: {
        fa: "تفاوت «انطباق لقی (Clearance Fit)»، «انطباق انتقالی (Transition Fit)» و «انطباق تداخلی/پرسی (Interference Fit)» چیست؟",
        en: "How do Clearance Fit, Transition Fit, and Interference (Press) Fit differ in mechanical assemblies?",
      },
      quickAnswer: {
        fa: "در Clearance Fit سوراخ همیشه بزرگ‌تر از محور است تا قطعات آزادانه بچرخند یا به راحتی بازوبسته شوند (مثل پیچ در سوراخ). در Interference Fit محور کمی بزرگ‌تر از سوراخ است (چند ده میکرون) و با پرس یا انقباض حرارتی قفل دائمی می‌شود (مثل یاتاقان یا پین راهنما). Transition Fit دقیقاً بین این دو است برای تراز بسیار دقیق با دست یا ضربهٔ ملایم.",
        en: "Clearance Fit guarantees the hole is always larger than the shaft for free sliding/rotation. Interference (Press) Fit makes the shaft slightly larger so press force or shrink-fitting locks them permanently. Transition Fit sits in between for precision locating.",
      },
      steps: [
        {
          title: { fa: "رمزگشایی نمادهای ISO مثل H7/g6 یا H7/p6", en: "Reading ISO fit codes (H7/g6 vs. H7/p6)" },
          detail: {
            fa: "حرف بزرگ (H7) مربوط به سوراخ و حرف کوچک مربوط به محور است: H7/g6 یک انطباق لغزشی دقیق، H7/k6 انتقالی و H7/p6 انطباق پرسی محکم است.",
            en: "Uppercase (H7) denotes the hole and lowercase the shaft: H7/g6 is precision sliding, H7/k6 transition, and H7/p6 firm press fit.",
          },
        },
        {
          title: { fa: "تست انطباق با چاپ سه‌بعدی", en: "Rule of thumb for 3D-printed fits" },
          detail: {
            fa: "در چاپ FDM به خاطر گسترش پلاستیک، برای حرکت آزاد معمولاً ۰.۲ تا ۰.۳ میلی‌متر لقی روی هر سمت و برای جاخوردن محکم حدود ۰.۰۵ تا ۰.۱ میلی‌متر در نظر می‌گیرند.",
            en: "On FDM printers, dial in ~0.2–0.3 mm radial clearance for free sliding and ~0.05–0.1 mm for snug press fits.",
          },
        },
      ],
      followUps: [
        { fa: "در «انطباق انقباضی (Shrink Fit)»، چطور با گرم کردن چرخ‌دنده و سرد کردن شفت بدون آسیب به سطح، انطباق پرسی بسیار محکم می‌سازند؟", en: "How does thermal shrink-fitting assemble heavy interference fits without scoring mating surfaces?" },
      ],
      visual: "gdt-tolerance-fit-stackup",
      vocab: ["Clearance Fit", "Interference (Press) Fit", "Transition Fit", "Tolerance"],
    },
    {
      id: "eng-cm-03",
      difficulty: "junior",
      tags: ["3D Printing", "FDM", "SLA", "SLS"],
      question: {
        fa: "تفاوت سه فناوری اصلی چاپ سه‌بعدی «FDM»، «SLA (رزینی)» و «SLS (پودر نایلون لیزری)» چیست و هرکدام برای چه کاری بهترین است؟",
        en: "How do FDM, SLA resin printing, and SLS powder sintering compare, and what is each technology best suited for?",
      },
      quickAnswer: {
        fa: "FDM فیلامنت ترموپلاستیک را لایه‌به‌لایه ذوب می‌کند—ارزان‌ترین، سریع‌ترین برای نمونه‌های بزرگ و جیگ‌های کارگاهی. SLA رزین مایع را با نور UV خشک می‌کند—سطح فوق‌العاده صاف و جزئیات میکرومتری برای نمونه‌های ظاهری و دندانپزشکی. SLS پودر نایلون (PA12) را با لیزر ذوب می‌کند—بدون نیاز به ساپورت، استحکام عالی و مناسب قطعات کاربردی پیچیده.",
        en: "FDM melts thermoplastic filament—cheapest and fastest for fixtures and early prototypes. SLA cures liquid UV resin for razor-sharp surface detail and cosmetics. SLS sinters nylon powder (PA12) with a laser—zero support structures needed, strong, and great for complex functional parts.",
      },
      steps: [
        {
          title: { fa: "مزیت بی‌نظیر SLS در هندسه‌های توخالی", en: "Why SLS needs zero supports" },
          detail: {
            fa: "در SLS، پودر ذوب‌نشدهٔ اطراف قطعه خودبه‌خود نقش ساپورت را بازی می‌کند؛ بنابراین می‌توان لولاهای یک‌تکه و کانال‌های داخلی پیچیده چاپ کرد.",
            en: "In SLS, unfused surrounding powder naturally supports overhangs, unlocking print-in-place hinges and internal ducts.",
          },
        },
        {
          title: { fa: "محدودیت شکنندگی رزین‌های SLA", en: "Watch out for SLA brittleness & UV aging" },
          detail: {
            fa: "رزین‌های استاندارد SLA بسیار تردند و زیر نور خورشید تردتر می‌شوند؛ برای قطعات مکانیزم باید رزین‌های مهندسی (Tough/ABS-Like) یا SLS نایلون انتخاب کرد.",
            en: "Standard SLA resins are brittle and degrade under UV; use engineering tough resins or SLS nylon for snap-fits and gears.",
          },
        },
      ],
      followUps: [
        { fa: "در چاپ FDM، چرا جهت قرارگیری قطعه روی صفحه (Build Orientation) استحکام یک قلاب یا براکت را تا ۳ برابر تغییر می‌دهد؟", en: "Why does print orientation on an FDM bed change a bracket's strength by up to 3×?" },
      ],
      vocab: ["3D Printing (FDM)", "SLA / Resin Printing", "SLS (Selective Laser Sintering)", "ABS vs PLA vs PETG"],
    },
    {
      id: "eng-cm-04",
      difficulty: "junior",
      tags: ["CNC", "3-Axis", "5-Axis", "Lathe"],
      question: {
        fa: "تفاوت «تراش (Lathe)»، «فرز CNC سه‌محوره» و «فرز ۵ محوره» چیست و کدام قطعه با کدام دستگاه ارزان‌تر تولید می‌شود؟",
        en: "How do a Lathe, a 3-Axis CNC mill, and a 5-Axis CNC mill differ, and which parts belong on each machine?",
      },
      quickAnswer: {
        fa: "در تراش (Turning)، قطعه می‌چرخد و ابزار ثابت برش می‌زند—سریع‌ترین و ارزان‌ترین روش برای قطعات استوانه‌ای و شفت‌ها. در فرز سه‌محوره، تیغهٔ چرخان (End Mill) در X, Y, Z حرکت می‌کند—اقتصادی‌ترین برای صفحات، بلوک‌ها و حفره‌ها. در ۵ محوره قطعه یا هد در دو محور چرخشی اضافی هم زاویه می‌گیرد تا سطوح پیچیده (مثل پروانهٔ توربین) در یک بار بستن ساخته شود.",
        en: "A Lathe spins the workpiece against a stationary cutter—fastest and cheapest for round shafts and bushings. A 3-axis mill moves a spinning end mill in X/Y/Z—most economical for plates and pockets. A 5-axis mill adds two rotary axes to machine complex angles or impellers in one setup.",
      },
      steps: [
        {
          title: { fa: "هزینهٔ اصلی در CNC: تعداد بار بستن (Setups)", en: "Real CNC cost driver: number of setups" },
          detail: {
            fa: "هر بار که اپراتور مجبور شود قطعه را باز کند، بچرخاند و دوباره صفر بگیرد هزینه و خطای هم‌راستایی بالا می‌رود؛ طراحی قطعه قابل ساخت از ۱ یا ۲ جهت قیمت را نصف می‌کند.",
            en: "Every manual flip and re-zeroing adds labor cost and alignment error; designing features accessible from 1–2 faces slashes cost.",
          },
        },
        {
          title: { fa: "ماشین‌های تراش-فرز (Mill-Turn)", en: "Mill-Turn centers for shafts with flats" },
          detail: {
            fa: "برای شفت‌هایی که علاوه بر سطح استوانه‌ای، سوراخ جانبی یا جای خار دارند، دستگاه Mill-Turn هر دو عملیات را یک‌جا انجام می‌دهد.",
            en: "For shafts needing cross-holes or keyways, live-tooling Mill-Turn centers complete everything in a single clamping.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در فرزکاری CNC، «گوشهٔ داخلی عمودی ۹۰ درجهٔ کاملاً تیز» غیرممکن است و باید شعاع بزرگ‌تر از شعاع تیغه گذاشت؟", en: "Why is a razor-sharp 90° internal vertical pocket corner impossible on a standard CNC mill?" },
      ],
      vocab: ["CNC Machining", "3-Axis vs 5-Axis CNC", "Lathe (Turning)", "End Mill"],
    },
    {
      id: "eng-cm-05",
      difficulty: "junior",
      tags: ["Sheet Metal", "Laser Cutting", "Bending"],
      question: {
        fa: "در طراحی «ورق‌کاری (Sheet Metal)» با برش لیزر و خم‌کاری، چرا باید حداقل فاصلهٔ سوراخ تا خط خم و «شعاع خم (Bend Radius)» را رعایت کرد؟",
        en: "In laser-cut and bent Sheet Metal design, why must you maintain minimum bend radius and hole-to-bend clearance?",
      },
      quickAnswer: {
        fa: "اگر سوراخ یا شیار خیلی نزدیک خط خم باشد (معمولاً کمتر از ۲.۵ تا ۴ برابر ضخامت ورق)، هنگام خم کردن ورق کش می‌آید و سوراخ بیضی و خراب می‌شود. همچنین شعاع خم داخلی حداقل باید برابر ضخامت ورق (R ≥ t) باشد تا بیرون ورق (به‌خصوص در آلومینیوم ۶۰۶۱!) ترک نخورد.",
        en: "Holes placed closer than ~2.5–4× sheet thickness from a bend line stretch into unusable ovals during forming. Keeping inside bend radius at least equal to sheet thickness (R ≥ t) prevents outer-surface cracking—especially in brittle alloys like 6061-T6.",
      },
      steps: [
        {
          title: { fa: "انتخاب آلیاژ خم‌پذیر: آلومینیوم ۵۰۵۲ به‌جای ۶۰۶۱", en: "Pick 5052 aluminum over 6061 for sheet bending" },
          detail: {
            fa: "آلومینیوم ۶۰۶۱-T6 برای CNC عالی است ولی هنگام خم تیز ترک می‌خورد؛ برای جعبه‌های ورق‌کاری‌شده همیشه آلومینیوم ۵۰۵۲-H32 یا فولاد ملایم انتخاب می‌شود.",
            en: "6061-T6 machines cleanly but cracks on tight bends; sheet-metal enclosures almost always specify 5052-H32 aluminum or mild steel.",
          },
        },
        {
          title: { fa: "شیار آزادسازی خم (Bend Relief) و فاکتور K", en: "Bend relief notches and K-factor" },
          detail: {
            fa: "برش کوچک Relief در کنارهٔ لبهٔ خم از پارگی ورق جلوگیری می‌کند، و ضریب K (معمولاً ۰.۳۳ تا ۰.۴۵) طول دقیق ورقِ بازشده (Flat Pattern) را محاسبه می‌کند.",
            en: "Small bend-relief slots prevent edge tearing, while K-factor (typically 0.33–0.45) calculates exact flat-pattern laser lengths.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت مهرهٔ پرسی PEM (PEM Nut) با رزوه کردن مستقیم داخل ورق نازک ۱.۵ میلی‌متری چیست؟", en: "Why do engineers press PEM nuts into 1.5 mm sheet metal instead of tapping threads directly?" },
      ],
      vocab: ["Sheet Metal Bending", "Laser Cutting", "Aluminum 6061", "DFM (Design for Manufacturability)"],
    },
    {
      id: "eng-cm-06",
      difficulty: "mid",
      tags: ["GD&T", "Datum", "Tolerance"],
      question: {
        fa: "چرا تلرانس‌گذاری سنتی (±) برای قطعات دقیق کافی نیست و «GD&T» همراه با «مرجع‌ها (Datums A, B, C)» چه مشکلی را حل می‌کند؟",
        en: "Why are plain ± coordinate tolerances insufficient for precision assemblies, and what problem do GD&T and Datums (A, B, C) solve?",
      },
      quickAnswer: {
        fa: "تلرانس ± یک ناحیهٔ مربعی مبهم می‌سازد و هیچ تضمینی دربارهٔ تختی سطح، عمود بودن سوراخ یا ترتیب قید بستن قطعه نمی‌دهد. GD&T یک زبان نمادین استاندارد (ASME Y14.5 / ISO) است که با تعریف سه مرجع متعامد (Datum A, B, C — قانون ۳-۲-۱) و ناحیهٔ تلرانس استوانه‌ای (True Position)، دقیقاً هدف عملکردی مونتاژ را بدون گران‌کردن بی‌دلیل قطعه بیان می‌کند.",
        en: "Plain ± tolerances create ambiguous square zones and leave flatness, perpendicularity, and inspection fixtures undefined. GD&T establishes a Datum Reference Frame (A, B, C — 3-2-1 locating) and cylindrical True Position zones that match real assembly function—giving machinists ~57% more usable tolerance area without compromising fit.",
      },
      steps: [
        {
          title: { fa: "قانون ۳-۲-۱ در Datum Reference Frame", en: "The 3-2-1 Datum Reference Frame" },
          detail: {
            fa: "مرجع اول (Datum A) با ۳ نقطه قطعه را روی صفحه می‌نشاند (حذف ۳ درجه آزادی)، Datum B با ۲ نقطه چرخش را قفل می‌کند و Datum C با ۱ نقطه آخرین لغزش را می‌بندد.",
            en: "Primary Datum A locks 3 DOFs on a plane (3 points), Secondary Datum B locks 2 DOFs (2 points), and Tertiary Datum C locks the final translation.",
          },
        },
        {
          title: { fa: "تلرانس جایزه (Bonus Tolerance با MMC Ⓜ)", en: "Bonus tolerance with MMC (Ⓜ)" },
          detail: {
            fa: "وقتی سوراخ کمی بزرگ‌تر از حداقل مجاز باشد، فضای آزاد بیشتری برای انحراف مرکزش دارد؛ علامت Ⓜ این جایزهٔ رایگان را به کارگاه می‌دهد و هزینهٔ تولید و ضایعات را پایین می‌آورد.",
            en: "When a clearance hole is machined slightly larger than minimum size, MMC (Ⓜ) grants extra positional bonus tolerance—cutting scrap and cost.",
          },
        },
      ],
      followUps: [
        { fa: "چرا نباید روی تمام ابعاد یک نقشه تلرانس ±۰.۰۱ میلی‌متر گذاشت و چه اثری روی قیمت CNC دارد؟", en: "Why does blindly calling ±0.01 mm across an entire drawing multiply CNC machining cost by 4–10×?" },
      ],
      visual: "gdt-tolerance-fit-stackup",
      vocab: ["GD&T", "Datum", "Tolerance", "Engineering Drawing"],
    },
    {
      id: "eng-cm-07",
      difficulty: "mid",
      tags: ["Tolerance Stack-Up", "RSS", "Worst-Case"],
      question: {
        fa: "«انباشت تلرانس (Tolerance Stack-Up)» چیست و تفاوت تحلیل «بدترین حالت (Worst-Case)» با «آماری (RSS)» در چیست؟",
        en: "What is Tolerance Stack-Up, and when should you use Worst-Case versus Statistical (RSS) analysis?",
      },
      quickAnswer: {
        fa: "وقتی چند قطعه کنار هم مونتاژ می‌شوند (مثل PCB، باتری، فوم و دو نیمهٔ بدنه)، خطای تک‌تک قطعات روی هم جمع می‌شود. در Worst-Case فرض می‌کنیم همهٔ قطعات هم‌زمان در بدترین کران خطا باشند (جمع خطی: Σt) که ۱۰۰٪ ایمن اما گران است؛ در RSS (جذر مجموع مربعات: √Σt²) از واقعیت آماری استفاده می‌کنیم که همهٔ خطاها هم‌زمان در یک جهت رخ نمی‌دهند.",
        en: "When multiple parts stack inside an assembly, individual tolerances accumulate into a total gap variation. Worst-Case sums all tolerances linearly (Σt) for 100% guarantee at higher cost, while RSS (√Σt²) uses statistics to loosen individual part tolerances when stacking many independent parts.",
      },
      steps: [
        {
          title: { fa: "حذف زنجیرهٔ ابعاد در نقشه‌کشی", en: "Avoid chain dimensioning" },
          detail: {
            fa: "به‌جای اندازه‌گذاری زنجیره‌ای از هر سوراخ به سوراخ بعدی (که خطاها را جمع می‌کند)، تمام سوراخ‌ها را مستقیماً نسبت به یک Datum مشترک اندازه‌گذاری کنید.",
            en: "Dimension all holes directly from one shared datum rather than chaining hole-to-hole, preventing needless tolerance accumulation.",
          },
        },
        {
          title: { fa: "کی Worst-Case و کی RSS؟", en: "When to pick Worst-Case vs. RSS" },
          detail: {
            fa: "در قطعات ایمنی بحرانی (پزشکی، ترمز، هوافضا) یا تعداد کم (۲–۳ قطعه) از Worst-Case استفاده کنید؛ در تولید انبوه بالای ۴ قطعه با فرآیند پایدار (Cpk ≥ 1.33) روش RSS بسیار اقتصادی‌تر است.",
            en: "Use Worst-Case for safety-critical or 2–3 part stacks; use RSS/Monte Carlo on high-volume 4+ part stacks with controlled Cpk.",
          },
        },
      ],
      followUps: [
        { fa: "شاخص قابلیت فرآیند Cpk = 1.33 در خط تولید چه معنایی دربارهٔ نرخ قطعات سالم دارد؟", en: "What does a manufacturing process capability index of Cpk = 1.33 tell you about defect rates?" },
      ],
      visual: "gdt-tolerance-fit-stackup",
      vocab: ["Tolerance Stack-Up", "Tolerance", "Datum", "Yield Rate (FPY)"],
    },
    {
      id: "eng-cm-08",
      difficulty: "mid",
      tags: ["Injection Molding", "Draft Angle", "Wall Thickness"],
      question: {
        fa: "سه قانون طلایی طراحی برای «قالب تزریق پلاستیک (Injection Molding)» چیست: ضخامت دیواره یکنواخت، زاویهٔ خروج (Draft Angle) و پرهیز از آندرکات؟",
        en: "Why are Uniform Wall Thickness, Draft Angle, and avoiding Undercuts the three golden rules of Injection Molding DFM?",
      },
      quickAnswer: {
        fa: "۱) ضخامت دیوارهٔ یکنواخت (معمولاً ۱.۵ تا ۳ میلی‌متر) مانع سردشدن نامتقارن، تاب‌برداشتن (Warp) و فرورفتگی سطحی (Sink Marks) می‌شود. ۲) زاویهٔ خروج (۱ تا ۲ درجه روی دیواره‌های عمودی) اجازه می‌دهد قطعه بدون خراش یا گیرکردن از قالب بیرون بیفتد. ۳) حذف آندرکات‌ها از نیاز به اسلایدرهای مکانیکی گران‌قیمت داخل قالب جلوگیری می‌کند.",
        en: "1) Uniform wall thickness (~1.5–3 mm) prevents uneven cooling, warpage, and ugly sink marks. 2) Draft angle (1–2° on vertical walls) lets parts eject cleanly without scraping. 3) Eliminating undercuts avoids expensive mechanical side-actions (sliders) inside the steel mold.",
      },
      steps: [
        {
          title: { fa: "قانون ریب (Rib) برای استحکام بدون سینک مارک", en: "The 50–60% rib thickness rule" },
          detail: {
            fa: "به‌جای ضخیم کردن کل دیواره، از تیغه‌های تقویتی (Rib) با ضخامت ۵۰ تا ۶۰٪ ضخامت دیوارهٔ اصلی استفاده می‌کنند تا هم صلبیت بالا برود هم سطح مقابل گود نشود.",
            en: "Instead of thickening walls, add structural ribs sized at 50–60% of nominal wall thickness to boost stiffness without sink marks.",
          },
        },
        {
          title: { fa: "محل خط جدایش و پین پران", en: "Plan parting line and ejector pins early" },
          detail: {
            fa: "خط جدایش (Parting Line) و رد دایره‌ای پین‌های پران (Ejector Pins) روی قطعه می‌مانند؛ طراح خوب آن‌ها را روی سطوح داخلی و غیرقابل‌دید قرار می‌دهد.",
            en: "Parting lines and circular ejector-pin witness marks are unavoidable—place them on hidden interior faces.",
          },
        },
      ],
      followUps: [
        { fa: "در تولید با تیراژ ۵۰۰ عدد در مقابل ۵۰,۰۰۰ عدد، چه زمانی قالب آلومینیومی نرم یا چاپ SLS به‌صرفه‌تر از قالب فولادی سخت است؟", en: "At 500 units vs. 50,000 units, how does the cost crossover work between SLS, soft aluminum tooling, and hardened steel molds?" },
      ],
      vocab: ["Injection Molding", "Draft Angle", "Wall Thickness", "Undercut"],
    },
    {
      id: "eng-cm-09",
      difficulty: "mid",
      tags: ["CNC", "End Mill", "DFM"],
      question: {
        fa: "چهار خطای رایج طراحی که هزینهٔ فرزکاری «CNC» یک قطعه را بی‌دلیل دو تا سه برابر می‌کند چیست؟",
        en: "What four common CAD mistakes unnecessarily double or triple the CNC machining cost of a part?",
      },
      quickAnswer: {
        fa: "۱) حفره‌های خیلی عمیق و باریک (نسبت عمق به قطر تیغه بیش از ۴:۱ که باعث لرزش Chatter می‌شود). ۲) گوشه‌های داخلی عمودی بدون Fillet بزرگ‌تر از شعاع تیغه. ۳) تلرانس‌های میکرونی روی سطوح غیربحرانی. ۴) حروف برجستهٔ ریز یا سوراخ‌های رزوه‌شدهٔ بیش‌ازحد عمیق (عمق رزوهٔ مفید نهایت ۳ برابر قطر پیچ است).",
        en: "1) Deep narrow pockets (depth >4× end-mill diameter causing chatter). 2) Tight internal pocket corner radii matching or smaller than standard cutters. 3) Tight tolerances blanket-applied to non-mating faces. 4) Overly deep tapped holes (>3× bolt diameter adds zero strength and snaps taps).",
      },
      steps: [
        {
          title: { fa: "قانون شعاع گوشه = ۱.۳ × شعاع تیغه", en: "Corner radius slightly larger than cutter radius" },
          detail: {
            fa: "اگر شعاع گوشهٔ حفره دقیقاً هم‌اندازهٔ تیغه باشد، تیغه ناچار است کاملاً متوقف شود و بپیچد (خطر Chatter)؛ بزرگ‌تر کردن شعاع به اندازهٔ ۰.۵ میلی‌متر اجازهٔ حرکت پیوسته و پرداخت صاف می‌دهد.",
            en: "Making internal corner radii slightly larger than the standard end mill lets the tool arc smoothly without pausing and chattering.",
          },
        },
        {
          title: { fa: "استفاده از Dogbone برای جا دادن قطعهٔ مستطیلی", en: "Use dogbone reliefs for square mating parts" },
          detail: {
            fa: "اگر یک برد PCB مستطیلی باید داخل جیب CNC بنشیند، به جای تقاضای گوشهٔ تیز (که نیاز به EDM گران دارد)، یک برش دایره‌ای Dogbone در گوشه‌ها بگذارید.",
            en: "When a square PCB must seat into a CNC pocket, add corner dogbone reliefs rather than paying for wire EDM.",
          },
        },
      ],
      followUps: [
        { fa: "مفهوم «Feeds and Speeds» (دور اسپیندل و نرخ پیشروی) در CNC چیست و چرا پیشروی خیلی آهسته تیغه را می‌سوزاند؟", en: "In CNC Feeds and Speeds, why can feeding too slowly actually burn and dull an end mill faster?" },
      ],
      vocab: ["CNC Machining", "End Mill", "Feeds and Speeds", "Tapping & Threading"],
    },
    {
      id: "eng-cm-10",
      difficulty: "mid",
      tags: ["Die Casting", "Extrusion", "Manufacturing"],
      question: {
        fa: "تفاوت «اکستروژن آلومینیوم (Extrusion)» و «دایکست (Die Casting)» چیست و هرکدام در چه تیراژ و هندسه‌ای می‌درخشند؟",
        en: "How do Aluminum Extrusion and Die Casting differ in geometry, tooling cost, and ideal production volume?",
      },
      quickAnswer: {
        fa: "اکستروژن شمش آلومینیوم داغ را از قالب دوبعدی رد می‌کند تا پروفیل‌های بسیار بلند با سطح مقطع ثابت (مثل ریل CNC، هیت‌سینک و قاب پنجره) بسازد—هزینهٔ قالب فوق‌العاده ارزان (۱ تا ۳ هزار دلار)! دایکست فلز مذاب را تحت فشار بالا به قالب فولادی سه‌بعدی پیچیده تزریق می‌کند—قالب گران (۲۰ تا ۱۰۰+ هزار دلار) اما هزینهٔ هر قطعه در تیراژ ده‌ها هزارتایی فوق‌العاده پایین.",
        en: "Extrusion pushes heated aluminum through a 2D die to make constant cross-section profiles (heatsinks, frames) with cheap tooling ($1k–$3k). Die Casting injects molten metal under high pressure into complex 3D steel molds—expensive tooling ($20k–$100k+) but rock-bottom unit cost at high volume.",
      },
      steps: [
        {
          title: { fa: "ترکیب هوشمند: اکستروژن + CNC سبک", en: "Smart hybrid: Extrusion + light CNC finishing" },
          detail: {
            fa: "برای بدنهٔ یک دستگاه در تیراژ ۱۰۰۰ عدد، اکستروژن شکل کلی را با قیمت ناچیز می‌دهد و سپس چند دقیقه CNC سوراخ‌های جانبی دقیق را ایجاد می‌کند.",
            en: "At ~1,000 units, extruding the near-net profile and adding a quick CNC pass for cross-holes beats full billet CNC by 5×.",
          },
        },
        {
          title: { fa: "تخلخل در دایکست و نیاز به CNC روی سطوح آب‌بند", en: "Porosity and post-machining in die castings" },
          detail: {
            fa: "قطعات دایکست ممکن است حباب‌های ریز داخلی (Porosity) داشته باشند و تلرانس خام آن‌ها درشت‌تر از CNC است؛ بنابراین نشیمن یاتاقان یا اورینگ همیشه پس از دایکست ماشین‌کاری می‌شود.",
            en: "Die-cast parts have coarser as-cast tolerances and internal porosity, so precision bearing bores and O-ring grooves get secondary CNC machining.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در قطعات آلومینیومی دایکست (آلیاژ A380 با سیلیسیم بالا)، آنودایز تزئینی روشن مثل ۶۰۶۱ خوب از آب درنمی‌آید و معمولاً پودرکوت (Powder Coat) می‌شوند؟", en: "Why are A380 die-cast aluminum parts usually powder-coated instead of bright-anodized?" },
      ],
      vocab: ["Extrusion", "Die Casting", "Tooling Cost", "CNC Machining"],
    },
    {
      id: "eng-cm-11",
      difficulty: "senior",
      tags: ["DFA", "Poka-Yoke", "Assembly"],
      question: {
        fa: "اصول «طراحی برای مونتاژ (DFA)» و «خطاناپذیرسازی (Poka-Yoke)» چگونه زمان مونتاژ و خطای انسانی در کارخانه را به نصف کاهش می‌دهند؟",
        en: "How do Design for Assembly (DFA) and Poka-Yoke (mistake-proofing) cut factory assembly time and human error in half?",
      },
      quickAnswer: {
        fa: "DFA تعداد قطعات را به حداقل می‌رساند، همهٔ پیچ‌ها را هم‌سایز و از یک جهت (معمولاً بالا به پایین) طراحی می‌کند، و از خارهای فنری و پین‌های خودتراز استفاده می‌کند. Poka-Yoke یعنی شکل فیزیکی قطعه یا کانکتور طوری باشد که بستن آن به‌صورت برعکس یا جابه‌جا فیزیکی غیرممکن باشد.",
        en: "DFA minimizes part count, standardizes fasteners to one size/driver, designs top-down Z-axis assembly, and builds in self-locating features. Poka-Yoke geometrically makes installing a cable or part backwards physically impossible.",
      },
      steps: [
        {
          title: { fa: "مثال واقعی Poka-Yoke در سخت‌افزار", en: "Concrete Poka-Yoke examples" },
          detail: {
            fa: "اگر روی یک برد دو کانکتور ۴ پین یکسان باشد، اپراتور خسته بالاخره جای آن‌ها را عوض می‌کند؛ استفاده از یک کانکتور ۴ پین و یک ۵ پین (یا کلیدگذاری رنگی/مکانیکی متفاوت) خطا را به صفر می‌رساند.",
            en: "Two identical 4-pin connectors on one board will eventually be swapped; make one 5-pin or differently keyed so mis-plugging is impossible.",
          },
        },
        {
          title: { fa: "حذف پیچ‌های مخفی و چرخاندن مداوم دستگاه", en: "Eliminate flips and blind screws" },
          detail: {
            fa: "هر بار چرخاندن دستگاه روی خط مونتاژ و عوض کردن سر پیچ‌گوشتی ده‌ها ثانیه به زمان چرخه (Cycle Time) اضافه می‌کند و هزینهٔ مستقیم نیروی کار را بالا می‌برد.",
            en: "Every chassis flip or bit swap adds costly seconds to line cycle time across tens of thousands of units.",
          },
        },
      ],
      followUps: [
        { fa: "نقش «جیگ و فیکسچر (Jig & Fixture)» در تضمین تکرارپذیری مونتاژ و چسب‌کاری روی خط تولید چیست؟", en: "How do custom jigs and fixtures guarantee repeatable alignment and bonding on an assembly line?" },
      ],
      vocab: ["DFA (Design for Assembly)", "DFM (Design for Manufacturability)", "Jig & Fixture", "Yield Rate (FPY)"],
    },
    {
      id: "eng-cm-12",
      difficulty: "senior",
      tags: ["Surface Finish", "Ra", "Sealing"],
      question: {
        fa: "شاخص «زبری سطح (Ra بر حسب میکرومتر)» چه معنایی دارد و چه زمانی پرداخت خیلی صاف می‌تواند باعث نشتی واشر یا گیرپاژ یاتاقان شود؟",
        en: "What does Surface Finish (Ra in µm) measure, and when can making a surface TOO smooth actually cause failure?",
      },
      quickAnswer: {
        fa: "Ra میانگین انحراف میکروسکوپی قله‌ها و دره‌های سطح است: فرز CNC استاندارد حدود ۱.۶ تا ۳.۲ µm، نشیمن اورینگ دینامیک حدود ۰.۴ تا ۰.۸ µm و سطوح سنگ‌خوردهٔ دقیق زیر ۰.۲ µm است. اما در دیوارهٔ سیلندر موتور یا برخی چسب‌کاری‌ها، سطح آینه‌ای بیش‌ازحد صاف روغن یا چسب را نگه نمی‌دارد و نیاز به زبری کنترل‌شده (Cross-Hatch) دارد.",
        en: "Ra is the arithmetic average of microscopic surface peaks and valleys: standard CNC is ~1.6–3.2 µm, O-ring glands ~0.4–0.8 µm, ground bearing journals <0.2 µm. Yet overly mirror-smooth surfaces fail to retain oil film in engine cylinders or mechanical grip for structural adhesives.",
      },
      steps: [
        {
          title: { fa: "اثر هزینهٔ نمایی زبری سطح", en: "Exponential cost of low Ra" },
          detail: {
            fa: "رسیدن از Ra 3.2 µm به 0.4 µm اغلب نیاز به تعویض کامل فرآیند از فرزکاری به سنگ‌زنی (Grinding) یا هونینگ دارد و هزینهٔ قطعه را چند برابر می‌کند.",
            en: "Dropping from Ra 3.2 µm to 0.4 µm often adds secondary grinding or lapping operations, multiplying part cost.",
          },
        },
        {
          title: { fa: "جهت خطوط ماشین‌کاری (Lay) در آب‌بندی", en: "Machining lay direction matters for seals" },
          detail: {
            fa: "در نشیمن اورینگ، خراش‌های شعاعی که از عرض اورینگ رد می‌شوند مسیر نشتی می‌سازند؛ تراشکاری هم‌مرکز (Concentric Lay) بسیار بهتر آب‌بندی می‌کند.",
            en: "Radial tool marks across an O-ring groove create leak channels, whereas concentric turned grooves seal cleanly.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت Ra (میانگین زبری) با Rz (ارتفاع قله تا دره) در تشخیص یک خراش عمیق روی سطح آب‌بند چیست؟", en: "Why do O-ring specs sometimes check Rz (peak-to-valley) in addition to average Ra?" },
      ],
      vocab: ["Surface Finish (Ra)", "Engineering Drawing", "IP Rating (IP67 / IP68)", "Lathe (Turning)"],
    },
    {
      id: "eng-cm-13",
      difficulty: "senior",
      tags: ["Welding", "TIG", "MIG", "Distortion"],
      question: {
        fa: "تفاوت جوشکاری «TIG» و «MIG» چیست و مهندس طراح چطور «اعوجاج حرارتی (Weld Distortion)» در سازه‌های جوش‌خورده را مهار می‌کند؟",
        en: "How do TIG and MIG welding compare, and how do engineers control thermal weld distortion on precision frames?",
      },
      quickAnswer: {
        fa: "جوش MIG با سیم‌جوش خودکار بسیار سریع، اقتصادی و مناسب تولید انبوه فولاد ضخیم است. جوش TIG با الکترود تنگستن و افزودن دستی فیلر، کنترل حرارتی بی‌نظیر و جوش بسیار تمیز و بدون پاشش می‌دهد (ایده‌آل برای آلومینیوم نازک، استیل و دوچرخه). برای مهار اعوجاج، از جوش متقارن، جوش منقطع (Stitch Weld)، فیکسچر صلب و ماشین‌کاری پس از جوش (Post-Weld Machining) استفاده می‌شود.",
        en: "MIG feeds continuous wire for fast, economical production on thicker steel. TIG uses a tungsten electrode for surgical heat control and clean welds on thin aluminum, stainless, and aerospace frames. Control distortion via balanced symmetric welds, stitch welding, rigid fixtures, and post-weld machining.",
      },
      steps: [
        {
          title: { fa: "جوشکاری + تلرانس دقیق = ماشین‌کاری ثانویه", en: "Machine precision datums AFTER welding" },
          detail: {
            fa: "هیچ سازهٔ جوش‌خورده‌ای پس از سرد شدن در محدودهٔ ±۰.۰۵ میلی‌متر صاف نمی‌ماند؛ روی سطوح نشیمن ریل یا یاتاقان ۲ میلی‌متر اضافه (Stock) می‌گذارند و پس از تنش‌گیری (Stress Relief) آن را CNC می‌کنند.",
            en: "Weldments always warp past ±0.05 mm; leave 2 mm machining allowance on rail mounts, stress-relieve, and finish-CNC last.",
          },
        },
        {
          title: { fa: "قانون طلایی: جوش زیادتر = اعوجاج بیشتر", en: "Over-welding increases distortion" },
          detail: {
            fa: "استفاده از جوش‌های منقطع محاسبه‌شده (مثلاً ۳۰ میلی‌متر جوش با فاصلهٔ ۶۰ میلی‌متر) به‌جای جوش سرتاسری، حرارت ورودی و تاب‌برداشتن را به شدت کم می‌کند.",
            en: "Engineered stitch welds cut heat input and warpage dramatically compared to unnecessary continuous beads.",
          },
        },
      ],
      followUps: [
        { fa: "ناحیهٔ متأثر از حرارت (HAZ) کنار خط جوش چیست و چرا شکست خستگی معمولاً درست کنار جوش (نه وسط خود جوش) رخ می‌دهد؟", en: "What is the Heat-Affected Zone (HAZ), and why do welded frames usually crack right at the weld toe?" },
      ],
      vocab: ["Welding (TIG / MIG)", "Jig & Fixture", "Heat Treatment", "CNC Machining"],
    },
    {
      id: "eng-cm-14",
      difficulty: "senior",
      tags: ["GD&T", "Runout", "Shafts"],
      question: {
        fa: "در طراحی شفت‌های دوار دقیق (موتور یا اسپیندل)، تفاوت «هم‌مرکزی (Concentricity)»، «لنگی ساده (Circular Runout)» و «لنگی کل (Total Runout)» چیست؟",
        en: "On a precision rotating shaft or spindle, why do engineers specify Circular or Total Runout instead of Concentricity?",
      },
      quickAnswer: {
        fa: "لنگی ساده (Circular Runout ↗) انحراف هر برش دایره‌ای را هنگام چرخش ۳۶۰ درجهٔ شفت حول محور Datum با یک ساعت اندازه‌گیر (Dial Indicator) چک می‌کند. لنگی کل (Total Runout ↗↗) هم‌زمان کل طول سطح استوانه‌ای را کنترل می‌کند (هم گردی، هم هم‌محوری و هم مخروطی نبودن). از سال ۲۰۱۸ استاندارد ASME عملاً هم‌مرکزی را به نفع Runout و Position کنار گذاشته چون اندازه‌گیری‌اش خیلی سریع‌تر و واقعی‌تر است.",
        en: "Circular Runout checks one cross-section at a time with a dial indicator as the shaft spins around its datum axis. Total Runout sweeps the entire cylinder simultaneously—controlling roundness, coaxiality, and taper together. ASME Y14.5-2018 retired Concentricity in favor of Runout and Position because it inspects faster and reflects real spinning behavior.",
      },
      steps: [
        {
          title: { fa: "تأثیر مستقیم لنگی روی عمر یاتاقان و لرزش", en: "Runout directly drives vibration and bearing wear" },
          detail: {
            fa: "اگر لنگی محل نشیمن چرخ‌دنده یا شفت اسپیندل زیاد باشد، در دورهای بالا نیروی گریز از مرکز نامتعادل ایجاد کرده و یاتاقان‌ها را به سرعت خراب می‌کند.",
            en: "Excessive runout on a high-RPM spindle creates unbalance forces, audible chatter, and premature bearing failure.",
          },
        },
        {
          title: { fa: "تأثیر روی نقشهٔ دو-مرجعی (Datum A-B)", en: "Dual-datum axis (Datum A-B)" },
          detail: {
            fa: "برای شفتی که روی دو یاتاقان می‌چرخد، محور مرجع را با دو نشیمن یاتاقان (A-B) تعریف می‌کنند نه یک سطح کوتاه منفرد.",
            en: "For a shaft supported by two bearings, establish the rotation axis across both journals combined (Datum A-B).",
          },
        },
      ],
      followUps: [
        { fa: "اگر در یک نقشه همزمان هم Profile of a Surface و هم Flatness استفاده شود، هرکدام چه چیزی را کنترل می‌کنند؟", en: "How does Profile of a Surface differ from Flatness when referencing a Datum?" },
      ],
      visual: "gdt-tolerance-fit-stackup",
      vocab: ["GD&T", "Datum", "Bearing", "Lathe (Turning)"],
    },
    {
      id: "eng-cm-15",
      difficulty: "senior",
      tags: ["Injection Molding", "Gate", "Weld Line"],
      question: {
        fa: "در تحلیل جریان قالب تزریق (Moldflow)، «خط جوش پلاستیک (Weld Line)» و «محل گیت (Gate Location)» چطور می‌توانند یک قطعهٔ پلاستیکی را در آزمایش ضربه بشکنند؟",
        en: "In Injection Molding, how do Gate Location and Knit/Weld Lines determine whether a plastic enclosure survives a drop test?",
      },
      quickAnswer: {
        fa: "وقتی پلاستیک مذاب از گیت وارد قالب می‌شود و دور یک سوراخ یا ستون پیچ دو شاخه شده و در پشت آن دوباره به هم می‌رسد، دو جبههٔ کمی سردشده «خط جوش (Weld/Knit Line)» می‌سازند که ممکن است ۳۰ تا ۵۰٪ ضعیف‌تر از بقیهٔ قطعه باشد (به‌خصوص در پلاستیک‌های الیاف‌شیشه‌دار). طراح و قالب‌ساز محل گیت را طوری عوض می‌کنند که خط جوش در ناحیهٔ کم‌تنش و غیرظاهری بیفتد.",
        en: "When molten polymer splits around a hole or boss and reunites downstream, the cooler meeting fronts form a knit/weld line that can be 30–50% weaker (especially with glass-filled resins). Moving the gate shifts weld lines into low-stress, hidden zones.",
      },
      steps: [
        {
          title: { fa: "تزریق از ضخیم‌ترین بخش به سمت بخش نازک", en: "Gate into thicker sections toward thinner ones" },
          detail: {
            fa: "اگر گیت در قسمت نازک باشد، زود منجمد می‌شود و نمی‌توان فشار نگه‌دارنده (Packing Pressure) را به بخش ضخیم‌تر رساند، که باعث حفره و سینک مارک شدید می‌شود.",
            en: "Gating through thin walls freezes prematurely, preventing packing pressure from feeding thicker zones and causing voids.",
          },
        },
        {
          title: { fa: "هواگیری قالب (Venting) برای جلوگیری از سوختگی", en: "Mold venting prevents diesel burn marks" },
          detail: {
            fa: "اگر هوای انتهای مسیر پر شدن نتواند از شیارهای میکرونی Vent خارج شود، فشرده و داغ شده (اثر دیزل) و پلاستیک را سیاه و سوخته و ناقص (Short Shot) می‌کند.",
            en: "Trapped air at last-to-fill pockets compresses hot enough to char resin (burn marks) or block full cavity fill (short shot).",
          },
        },
      ],
      followUps: [
        { fa: "در تست سقوط (Drop Test)، چرا لبه‌های تیز داخلی و ستون‌های پیچ بدون Gusset اولین نقاط ترک‌خوردگی بدنهٔ پلاستیکی‌اند؟", en: "In enclosure drop tests, why do sharp internal bosses without gussets crack first?" },
      ],
      vocab: ["Injection Molding", "Parting Line & Ejector Pin", "Drop & Vibration Test", "Wall Thickness"],
    },
  ],
};
