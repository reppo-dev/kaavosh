import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Medicine Glossary (Part 3/6): Immunity, Vaccines & Pathogens (18) + Brain, Sleep & Nervous System (18) = 36 terms.
 * Consumed by: src/data/medicine/glossary/index.ts & /domains/medicine/glossary.
 */
export const medicineTermsImmuneNeuro: GlossaryTerm[] = [
  /* ───────────── Immunity, Vaccines & Pathogens (18) ───────────── */
  {
    term: "Innate Immunity",
    fa: "ایمنی ذاتی (خط دفاع فوری)",
    category: "immunology-infectious",
    definition: {
      fa: "خط دفاع نخست و سریع بدن از بدو تولد (پوست، اسید معده، نوتروفیل‌ها و ماکروفاژها) که ظرف چند دقیقه به هر مهاجمی واکنش نشان می‌دهد اما حافظهٔ اختصاصی نمی‌سازد.",
      en: "The body's rapid, built-in first line of defense—skin, mucus, stomach acid, neutrophils, and macrophages—that responds within minutes without antigen-specific memory.",
    },
    analogy: {
      fa: "مثل حصار، دروازه و گشت‌های نگهبانی فوری که هر غریبه‌ای را همان لحظه متوقف می‌کنند، بی‌آنکه قبلاً عکسش را دیده باشند.",
      en: "Like castle walls and immediate patrol guards who challenge any intruder on sight.",
    },
    inConversation: {
      fa: "«قرمزی و گرمای فوری اطراف یک خراش پوستی نشانهٔ فعال‌شدن ایمنی ذاتی است.»",
      en: "“Immediate redness and warmth around a cut are classic signs of innate immunity swinging into action.”",
    },
    related: ["Adaptive Immunity", "Inflammation", "WBC (White Blood Cells)"],
  },
  {
    term: "Adaptive Immunity",
    fa: "ایمنی اکتسابی (دفاع هدفمند و باحافظه)",
    category: "immunology-infectious",
    definition: {
      fa: "شاخهٔ هوشمند سیستم ایمنی (سلول‌های T و B) که چند روز زمان می‌برد تا سلاح دقیق (آنتی‌بادی) برای یک میکروب خاص بسازد، اما پس از آن سال‌ها حافظهٔ ایمنی نگه می‌دارد.",
      en: "The precision branch of immunity (T-cells and B-cells) that takes days to build custom antibodies on first exposure, then remembers the pathogen for rapid future defense.",
    },
    analogy: {
      fa: "مثل تیم کارآگاهان ویژه که چهرهٔ مجرم را ثبت می‌کنند و در ورود دوم، پیش از آنکه کاری بکند دستگیرش می‌کنند.",
      en: "Like an elite intelligence unit that archives mugshots so repeat intruders are neutralized before causing harm.",
    },
    inConversation: {
      fa: "«واکسن‌ها ایمنی اکتسابی را به‌صورت امن تمرین می‌دهند تا بدون تجربهٔ بیماری شدید، حافظهٔ ایمنی شکل بگیرد.»",
      en: "“Vaccines safely train adaptive immunity so memory cells are ready without enduring severe infection.”",
    },
    related: ["Innate Immunity", "Antibody (Immunoglobulin)", "T-Cell", "B-Cell"],
  },
  {
    term: "Antigen",
    fa: "آنتی‌ژن (نشانک شناسایی مهاجم)",
    category: "immunology-infectious",
    definition: {
      fa: "هر مولکول یا قطعهٔ پروتئینی روی سطح ویروس، باکتری یا گردهٔ گیاه که سیستم ایمنی آن را «غریبه» تشخیص می‌دهد و علیه آن آنتی‌بادی می‌سازد.",
      en: "Any distinctive surface molecule on a microbe, vaccine, or allergen that the immune system recognizes as foreign and targets.",
    },
    analogy: {
      fa: "مثل پلاک یا یونیفرم اختصاصی روی بدنهٔ مهاجم که نگهبانان ایمنی از روی آن دشمن را می‌شناسند.",
      en: "Like a distinct barcode or uniform patch that tells immune cells exactly who entered the building.",
    },
    inConversation: {
      fa: "«تست‌های سریع خانگی (Rapid Test) دنبال خود آنتی‌ژن ویروس در نمونهٔ بینی می‌گردند.»",
      en: "“Rapid at-home swab tests look directly for viral antigens rather than antibodies.”",
    },
    related: ["Antibody (Immunoglobulin)", "Adaptive Immunity", "Vaccine (mRNA vs Subunit)"],
  },
  {
    term: "Antibody (Immunoglobulin)",
    fa: "آنتی‌بادی (پادتن)",
    category: "immunology-infectious",
    definition: {
      fa: "پروتئین‌های Yشکل ساخته‌شده توسط سلول‌های B که دقیقاً به آنتی‌ژن یک مهاجم می‌چسبند، آن را خنثی کرده و برای بلعیده‌شدن توسط سلول‌های ایمنی علامت‌گذاری می‌کنند.",
      en: "Y-shaped proteins produced by B-cells that lock specifically onto matching antigens to neutralize pathogens or flag them for destruction.",
    },
    analogy: {
      fa: "مثل دستبندهای هوشمند با برچسب نئونی که به دست ویروس بسته می‌شوند تا نه بتواند وارد سلول شود و نه پنهان بماند.",
      en: "Like precision handcuffs that both block a virus from entering cells and tag it for cleanup.",
    },
    inConversation: {
      fa: "«در آزمایش سرولوژی، IgM معمولاً نشانهٔ عفونت تازه و IgG نشانهٔ ایمنی یا مواجههٔ قدیمی‌تر است.»",
      en: "“In blood serology, IgM typically indicates recent exposure while IgG reflects longer-lasting immunity.”",
    },
    related: ["Antigen", "B-Cell", "Monoclonal Antibody"],
  },
  {
    term: "T-Cell",
    fa: "سلول T (لنفوسیت T)",
    category: "immunology-infectious",
    definition: {
      fa: "گروهی کلیدی از گلبول‌های سفید ایمنی اکتسابی: سلول‌های T کمکی (CD4) فرماندهی و هماهنگی ایمنی را بر عهده دارند و سلول‌های T کشنده (CD8) سلول‌های آلوده به ویروس یا سرطانی را حذف می‌کنند.",
      en: "Core adaptive immune lymphocytes: Helper T-cells coordinate the overall response, while Killer T-cells destroy virus-infected or cancerous body cells.",
    },
    analogy: {
      fa: "آنتی‌بادی مهاجمان آزاد در خیابان را می‌گیرد، اما سلول‌های T کشنده مثل تیم عملیات داخل ساختمان، خانه‌های آلوده‌شده را پاکسازی می‌کنند.",
      en: "Antibodies catch invaders in open streets; Killer T-cells clear out cells already hijacked from within.",
    },
    inConversation: {
      fa: "«حتی وقتی سطح آنتی‌بادی خون بعد از ماه‌ها کم می‌شود، سلول‌های T خاطره‌ای همچنان از بیماری شدید جلوگیری می‌کنند.»",
      en: "“Even as circulating antibodies wane over months, memory T-cells continue protecting against severe disease.”",
    },
    related: ["B-Cell", "Adaptive Immunity", "CAR-T Cell Therapy"],
  },
  {
    term: "B-Cell",
    fa: "سلول B (کارخانهٔ آنتی‌بادی)",
    category: "immunology-infectious",
    definition: {
      fa: "لنفوسیت‌های تولیدکنندهٔ آنتی‌بادی که پس از شناسایی آنتی‌بادی منطبق با مهاجم، تکثیر شده و به پلاسماسل‌های ترشح‌کنندهٔ آنتی‌بادی و سلول‌های B خاطره‌ای تبدیل می‌شوند.",
      en: "Adaptive lymphocytes responsible for manufacturing antibodies and storing long-term humoral memory after infection or vaccination.",
    },
    analogy: {
      fa: "مثل کارگاه چاپ سه‌بعدی که به‌محض پیدا کردن طرح دقیق قفل دشمن، میلیون‌ها کلید خنثی‌کننده (آنتی‌بادی) تولید می‌کند.",
      en: "Like a 3D-printing factory that mass-produces matching antibodies once it discovers the right blueprint.",
    },
    inConversation: {
      fa: "«سلول‌های B خاطره‌ای در مغز استخوان و غدد لنفاوی می‌مانند تا در مواجههٔ بعدی ظرف چند ساعت آنتی‌بادی بسازند.»",
      en: "“Memory B-cells stand ready in lymph nodes to ramp up antibody output within hours of re-exposure.”",
    },
    related: ["Antibody (Immunoglobulin)", "T-Cell", "Adaptive Immunity"],
  },
  {
    term: "Cytokine",
    fa: "سایتوکاین (پیام‌رسان ایمنی)",
    category: "immunology-infectious",
    definition: {
      fa: "پروتئین‌های پیام‌رسان کوچکی که سلول‌های ایمنی برای فراخواندن نیروهای کمکی، ایجاد تب و تنظیم شدت التهاب به یکدیگر ارسال می‌کنند.",
      en: "Small signaling proteins secreted by immune cells to summon reinforcements, trigger fever, and coordinate the intensity of inflammation.",
    },
    analogy: {
      fa: "مثل پیام‌های بی‌سیم میان نیروهای امدادی برای اعلام محل حادثه و درخواست نیروی بیشتر.",
      en: "Like radio dispatches immune cells broadcast to call backup to an infection site.",
    },
    inConversation: {
      fa: "«بدن‌درد و خستگی هنگام آنفولانزا اغلب نتیجهٔ سایتوکاین‌های خود بدن برای استراحت‌دادن به شماست، نه فقط خود ویروس.»",
      en: "“Aches and fatigue during flu are largely driven by your own cytokines signaling you to rest and conserve energy.”",
    },
    related: ["Cytokine Storm", "Inflammation", "Innate Immunity"],
  },
  {
    term: "Cytokine Storm",
    fa: "طوفان سایتوکاینی",
    category: "immunology-infectious",
    definition: {
      fa: "واکنش بیش‌ازحد و خارج از کنترل سیستم ایمنی که در آن سیل سایتوکاین‌ها به‌جای مهار عفونت، به بافت‌های سالم خود بدن (مثل ریه و رگ‌ها) آسیب جدی می‌زند.",
      en: "A dangerous hyper-inflammatory feedback loop where excessive cytokine release damages healthy organs and blood vessels rather than resolving infection.",
    },
    analogy: {
      fa: "مثل تیم آتش‌نشانی که برای خاموش‌کردن یک آتش کوچک در آشپزخانه، کل ساختمان را با آب پرفشار غرق و تخریب می‌کند.",
      en: "Like firefighters flooding and collapsing an entire building to put out a stove fire.",
    },
    inConversation: {
      fa: "«در موارد شدید سپسیس یا برخی عفونت‌های تنفسی، داروهای تعدیل‌کنندهٔ ایمنی برای مهار طوفان سایتوکاینی به کار می‌روند.»",
      en: "“In severe hyper-inflammatory illness, targeted immunomodulators are used to calm a cytokine storm.”",
    },
    related: ["Cytokine", "Sepsis", "Inflammation"],
  },
  {
    term: "Inflammation",
    fa: "التهاب (حاد در برابر مزمن)",
    category: "immunology-infectious",
    definition: {
      fa: "پاسخ محافظتی بدن به آسیب یا عفونت (قرمزی، گرما، تورم، درد) برای ترمیم بافت؛ التهاب حاد نجات‌بخش است اما التهاب مزمنِ کم‌شدت و خاموش به رگ‌ها و اندام‌ها آسیب می‌رساند.",
      en: "The body's protective healing response to injury or infection; acute inflammation repairs tissue, whereas persistent low-grade chronic inflammation promotes disease.",
    },
    analogy: {
      fa: "التهاب حاد مثل تیم تعمیراتی است که چند روز خیابان را می‌بندد و ترمیم می‌کند؛ التهاب مزمن یعنی سال‌ها خیابان بسته بماند و شهر فرسوده شود.",
      en: "Acute inflammation is a quick road-repair crew; chronic inflammation is permanent gridlock tearing up the pavement.",
    },
    inConversation: {
      fa: "«خواب کافی، تحرک منظم و رژیم پرفیبر از مؤثرترین راه‌های کاهش التهاب مزمنِ خاموش هستند.»",
      en: "“Consistent sleep, movement, and fiber-rich diets help quiet chronic low-grade inflammation.”",
    },
    related: ["CRP / hs-CRP", "Innate Immunity", "Cytokine"],
  },
  {
    term: "Autoimmune Disease",
    fa: "بیماری خودایمنی",
    category: "immunology-infectious",
    definition: {
      fa: "وضعیتی که در آن سیستم ایمنی به‌اشتباه بافت‌های سالم خود بدن (مثل مفصل در آرتریت روماتوئید، تیروئید در هاشیموتو یا پانکراس در دیابت نوع ۱) را دشمن تلقی کرده و به آن حمله می‌کند.",
      en: "A condition where the immune system mistakenly loses self-tolerance and attacks healthy tissues—such as joints, thyroid, gut lining, or insulin-producing cells.",
    },
    analogy: {
      fa: "مثل «آتش خودی» که سامانهٔ دفاعی اشتباهاً به ساختمان‌های خودی شلیک می‌کند.",
      en: "Like friendly fire where the security system misidentifies its own residents as intruders.",
    },
    inConversation: {
      fa: "«تشخیص بیماری‌های خودایمنی معمولاً ترکیبی از علائم بالینی و اتوآنتی‌بادی‌های اختصاصی خون است.»",
      en: "“Autoimmune diagnoses combine clinical patterns with specific autoantibody blood tests.”",
    },
    related: ["Adaptive Immunity", "Inflammation", "Monoclonal Antibody"],
  },
  {
    term: "Allergen & IgE",
    fa: "آلرژن و آنتی‌بادی IgE (حساسیت)",
    category: "immunology-infectious",
    definition: {
      fa: "آلرژن مادهٔ معمولاً بی‌ضرری (مثل گردهٔ گل یا بادام‌زمینی) است که در افراد مستعد باعث تولید آنتی‌بادی IgE و آزادشدن هیستامین (عطسه، خارش یا کهیر) می‌شود.",
      en: "An allergen is an ordinarily harmless substance (pollen, peanuts) that triggers IgE antibodies and histamine release in sensitized people.",
    },
    analogy: {
      fa: "مثل آژیر دزدگیری که آن‌قدر حساس تنظیم شده که با عبور یک گربه یا باد ملایم هم به صدا درمی‌آید.",
      en: "Like a car alarm tuned so sensitively that a falling leaf sets off the siren.",
    },
    inConversation: {
      fa: "«آنتی‌هیستامین‌ها گیرنده‌های هیستامین را می‌بندند تا عطسه و آبریزش ناشی از واکنش IgE آرام شود.»",
      en: "“Antihistamines block histamine receptors to calm sneezing and hives triggered by IgE.”",
    },
    related: ["Anaphylaxis", "Antibody (Immunoglobulin)", "Antagonist"],
  },
  {
    term: "Anaphylaxis",
    fa: "آنافیلاکسی (شوک حساسیتی حاد)",
    category: "immunology-infectious",
    definition: {
      fa: "واکنش آلرژیک شدید، سریع و تهدیدکنندهٔ حیات که هم‌زمان راه هوایی را متورم می‌کند و فشار خون را می‌اندازد؛ درمان نجات‌بخش و فوری آن تزریق عضلانی اپی‌نفرین (آدرنالین) است.",
      en: "A severe, rapid, life-threatening allergic reaction causing airway swelling and sudden blood-pressure collapse—requiring immediate intramuscular epinephrine.",
    },
    analogy: {
      fa: "مثل واکنش زنجیره‌ای آژیرهای کل ساختمان که هم‌زمان درهای خروجی را می‌بندد و برق را قطع می‌کند؛ اپی‌نفرین کلید ریست فوری است.",
      en: "Like an all-systems allergic emergency closing airways and dropping pressure—epinephrine is the immediate reset switch.",
    },
    inConversation: {
      fa: "«در آنافیلاکسی، آنتی‌هیستامین خوراکی کافی نیست و تزریق فوری اپی‌نفرین در عضلهٔ ران اولویت اول است.»",
      en: "“Oral antihistamines never replace immediate epinephrine in suspected anaphylaxis.”",
    },
    related: ["Allergen & IgE", "Shock (Circulatory)", "Triage"],
  },
  {
    term: "Vaccine (mRNA vs Subunit)",
    fa: "واکسن (mRNA در برابر زیرواحدی)",
    category: "immunology-infectious",
    definition: {
      fa: "ابزار ایمن آموزش سیستم ایمنی پیش از مواجهه با بیماری؛ واکسن زیرواحدی یک قطعهٔ بی‌خطر از پروتئین میکروب را ارائه می‌دهد و واکسن mRNA دستور موقت ساخت آن قطعه را به سلول می‌دهد (و هرگز وارد DNA نمی‌شود).",
      en: "A safe training tool for adaptive immunity: subunit vaccines deliver a harmless protein piece, while mRNA vaccines deliver temporary instructions to make that piece (never entering cell DNA).",
    },
    analogy: {
      fa: "واکسن زیرواحدی مثل نشان‌دادن عکس آمادهٔ مجرم به پلیس است؛ واکسن mRNA مثل فرستادن دستور چاپ یک‌بارمصرف آن عکس که بلافاصله بعد از چاپ پاک می‌شود.",
      en: "Subunit vaccines hand police a printed wanted poster; mRNA vaccines send a self-destructing blueprint to print one locally.",
    },
    inConversation: {
      fa: "«تب خفیف ۲۴ ساعته بعد از واکسن نشانهٔ بیمارشدن نیست، بلکه علامت فعال‌شدن و یادگیری سیستم ایمنی است.»",
      en: "“A mild one-day fever after vaccination isn't infection—it's proof your immune system is actively learning.”",
    },
    related: ["Adaptive Immunity", "Antigen", "mRNA", "Herd Immunity"],
  },
  {
    term: "Herd Immunity",
    fa: "ایمنی جمعی",
    category: "immunology-infectious",
    definition: {
      fa: "محافظت غیرمستقیم از افراد آسیب‌پذیر (مثل نوزادان یا بیماران نقص ایمنی) زمانی که درصد کافی از جامعه مصون شده‌اند و زنجیرهٔ انتقال میکروب قطع می‌شود.",
      en: "Indirect protection of vulnerable individuals when enough of a population is immune that a contagious pathogen cannot sustain chains of transmission.",
    },
    analogy: {
      fa: "مثل درختان مرطوب و نسوز در جنگل: وقتی اکثریت درخت‌ها آتش نگیرند، شعله به چند درخت خشک وسط جنگل نمی‌رسد.",
      en: "Like firebreaks in a forest—when most trees cannot burn, sparks fizzle out before reaching vulnerable ones.",
    },
    inConversation: {
      fa: "«چون سرخک R0 بسیار بالایی دارد، برای ایمنی جمعی به پوشش واکسیناسیون حدود ۹۵ درصد نیاز است.»",
      en: "“Because measles has such a high R0, herd immunity requires around 95% population coverage.”",
    },
    related: ["R0 (Basic Reproduction Number)", "Vaccine (mRNA vs Subunit)", "Epidemiology"],
  },
  {
    term: "Incubation Period",
    fa: "دورهٔ کمون (نهفتگی بیماری)",
    category: "immunology-infectious",
    definition: {
      fa: "فاصلهٔ زمانی میان ورود میکروب به بدن تا ظاهرشدن اولین علائم بیماری؛ در برخی عفونت‌ها فرد حتی یک تا دو روز پیش از شروع علائم می‌تواند ناقل باشد.",
      en: "The time elapsed between initial exposure to a pathogen and the first noticeable symptoms—sometimes including a pre-symptomatic contagious window.",
    },
    analogy: {
      fa: "مثل فاصلهٔ بین کاشتن بذر در خاک تا زمانی که اولین جوانه از زمین بیرون می‌زند.",
      en: "Like the quiet days between planting a seed and seeing the first sprout break soil.",
    },
    inConversation: {
      fa: "«دورهٔ کمون آنفولانزا معمولاً ۱ تا ۴ روز است، اما برای برخی بیماری‌ها ممکن است تا دو هفته طول بکشد.»",
      en: "“Influenza has a short 1–4 day incubation period, whereas other infections can take two weeks.”",
    },
    related: ["Pathogen (Virus vs Bacteria)", "R0 (Basic Reproduction Number)", "Epidemiology"],
  },
  {
    term: "R0 (Basic Reproduction Number)",
    fa: "عدد تکثیر پایه (R0)",
    category: "immunology-infectious",
    definition: {
      fa: "میانگین تعداد افرادی که یک فرد مبتلا در جمعیتی کاملاً بی‌دفاع آلوده می‌کند؛ R0 بالای ۱ یعنی شیوع رشد می‌کند و پایین‌تر از ۱ یعنی همه‌گیری خاموش می‌شود.",
      en: "Average number of people one infected person passes a disease to in a fully susceptible population—above 1 grows an outbreak, below 1 shrinks it.",
    },
    analogy: {
      fa: "مثل نرخ پخش یک ویدیو: اگر هر بیننده آن را به کمتر از یک نفر بفرستد، موج سریع می‌خوابد؛ اگر به سه نفر بفرستد، نمایی پخش می‌شود.",
      en: "Like viral sharing: if every viewer shares with fewer than one person, the trend dies out; above one, it multiplies.",
    },
    inConversation: {
      fa: "«واکسیناسیون، تهویه و شست‌وشوی دست عدد تکثیر مؤثر (Rt) را به زیر ۱ می‌رسانند.»",
      en: "“Ventilation, hygiene, and vaccination push the effective reproduction number below 1.”",
    },
    related: ["Herd Immunity", "Endemic vs Epidemic vs Pandemic", "Epidemiology"],
  },
  {
    term: "Sepsis",
    fa: "سپسیس (پاسخ ویرانگر بدن به عفونت)",
    category: "immunology-infectious",
    definition: {
      fa: "اورژانس پزشکی تهدیدکنندهٔ حیات که در آن پاسخ التهابی بدن به یک عفونت از کنترل خارج شده و به بافت‌ها و اندام‌های خود فرد آسیب می‌زند؛ درمان سریع با آنتی‌بیوتیک و مایعات حیاتی است.",
      en: "A life-threatening medical emergency caused by a dysregulated immune response to infection that injures the body's own organs—requiring rapid antibiotics and fluids.",
    },
    analogy: {
      fa: "مثل واکنش دفاعی افراطی بدن که هنگام جنگ با یک عفونت موضعی، فشار کل شبکهٔ خون‌رسانی را می‌اندازد.",
      en: "Like an emergency defense overreaction that drops circulation pressure and starves vital organs.",
    },
    inConversation: {
      fa: "«تب یا افت دما همراه با گیجی ناگهانی، تنفس تند و ضربان بالا از علائم هشدار سپسیس هستند.»",
      en: "“Fever or hypothermia combined with confusion, rapid breathing, and fast pulse are red flags for sepsis.”",
    },
    related: ["Cytokine Storm", "Shock (Circulatory)", "Triage"],
  },
  {
    term: "Pathogen (Virus vs Bacteria)",
    fa: "پاتوژن (تفاوت ویروس و باکتری)",
    category: "immunology-infectious",
    definition: {
      fa: "عامل بیماری‌زا؛ باکتری‌ها سلول‌های زنده و مستقلی هستند که بسیاری‌شان مفیدند و نوع بیماری‌زایشان به آنتی‌بیوتیک پاسخ می‌دهد، اما ویروس‌ها بسته‌های ژنتیکی غیرسلولی‌اند که به آنتی‌بیوتیک پاسخ نمی‌دهند.",
      en: "A disease-causing microbe: bacteria are self-contained living cells treatable by antibiotics, whereas viruses hijack host cells and are completely unaffected by antibiotics.",
    },
    analogy: {
      fa: "باکتری مثل یک کارگاه مستقل است که می‌توانی درش را ببندی؛ ویروس مثل یک فلش‌مموری حاوی کد است که کامپیوتر سلول خودت را برای کپی‌گرفتن به کار می‌گیرد.",
      en: "Bacteria are independent workshops; viruses are rogue USB sticks that hijack your own cellular machinery to copy themselves.",
    },
    inConversation: {
      fa: "«بیش از ۹۰ درصد سرماخوردگی‌ها و گلودردهای حاد ویروسی‌اند، نه باکتریایی.»",
      en: "“Over 90% of common colds are caused by viral pathogens, so antibiotics won't speed recovery.”",
    },
    related: ["Antibiotic Resistance", "PCR Test", "Zoonosis"],
  },

  /* ───────────── Brain, Sleep & Nervous System (18) ───────────── */
  {
    term: "Neuron",
    fa: "نورون (سلول عصبی)",
    category: "neuroscience-sleep-mental",
    definition: {
      fa: "واحد پردازشی و پیام‌رسان سیستم عصبی که سیگنال‌های الکتریکی (پتانسیل عمل) را در طول آکسون خود با سرعتی تا ۱۲۰ متر بر ثانیه منتقل می‌کند.",
      en: "The core signaling cell of the nervous system that transmits electrical impulses down its axon and relays chemical messages across synapses.",
    },
    analogy: {
      fa: "مثل یک سیم هوشمند در مدار کامپیوتر که پیام‌های الکتریکی را دریافت، پردازش و به ایستگاه بعدی مخابره می‌کند.",
      en: "Like a smart wire in a living processor that receives, integrates, and fires electrical signals.",
    },
    inConversation: {
      fa: "«مغز انسان حدود ۸۶ میلیارد نورون دارد که از طریق تریلیون‌ها سیناپس با هم گفتگو می‌کنند.»",
      en: "“Roughly 86 billion neurons communicate across trillions of synapses inside the human brain.”",
    },
    related: ["Synapse", "Neurotransmitter", "Neuroplasticity"],
  },
  {
    term: "Synapse",
    fa: "سیناپس (محل اتصال دو نورون)",
    category: "neuroscience-sleep-mental",
    definition: {
      fa: "شکاف میکروسکوپی میان دو نورون که در آن سیگنال الکتریکی به پیام شیمیایی (انتقال‌دهندهٔ عصبی) تبدیل می‌شود و از یک سلول به سلول بعدی می‌پرد.",
      en: "The microscopic junction between two neurons where an electrical spike triggers chemical neurotransmitter release to communicate with the next cell.",
    },
    analogy: {
      fa: "مثل اسکلهٔ کوچکی در دو سوی رودخانه که قایق‌های پیام‌رسان (انتقال‌دهنده‌های عصبی) مسافران را از این سو به آن سو می‌برند.",
      en: "Like a tiny ferry crossing where chemical boats carry messages from one neuron's dock to the next.",
    },
    inConversation: {
      fa: "«بخش بزرگی از داروهای اعصاب با تنظیم غلظت انتقال‌دهنده‌ها در فضای سیناپس عمل می‌کنند.»",
      en: "“Many neurological and psychiatric medications work by tuning neurotransmitter levels inside the synapse.”",
    },
    related: ["Neuron", "Neurotransmitter", "Receptor"],
  },
  {
    term: "Neurotransmitter",
    fa: "انتقال‌دهندهٔ عصبی (نوروترنسمیتر)",
    category: "neuroscience-sleep-mental",
    definition: {
      fa: "مولکول‌های پیام‌رسان شیمیایی (مانند دوپامین، سروتونین، گابا و گلوتامات) که در سیناپس آزاد می‌شوند تا نورون بعدی را تحریک یا آرام کنند.",
      en: "Chemical messengers—such as dopamine, serotonin, GABA, and glutamate—released across synapses to excite or calm neighboring neurons.",
    },
    analogy: {
      fa: "مثل نامه‌های رمزگذاری‌شده‌ای که برخی روی پاکتشان نوشته «فوری فعال شو!» و برخی نوشته «آرام بگیر و ترمز کن».",
      en: "Like coded memos telling the next neuron either 'fire faster' or 'slow down and quiet down'.",
    },
    inConversation: {
      fa: "«برخلاف ساده‌سازی‌های رایج، هر انتقال‌دهندهٔ عصبی بسته به ناحیهٔ مغز و نوع گیرنده چندین نقش متفاوت دارد.»",
      en: "“Contrary to pop-science myths, each neurotransmitter serves multiple distinct roles depending on the brain circuit.”",
    },
    related: ["Synapse", "Dopamine", "Serotonin", "GABA"],
  },
  {
    term: "Dopamine",
    fa: "دوپامین (مسیر انگیزه، یادگیری و حرکت)",
    category: "neuroscience-sleep-mental",
    definition: {
      fa: "انتقال‌دهندهٔ عصبی کلیدی در انگیزه، پیش‌بینی پاداش، یادگیری از خطا و کنترل حرکت روان؛ بیشتر مولکول «میل و حرکت به سوی هدف» است تا صرفاً لذت لحظه‌ای.",
      en: "A neuromodulator driving motivation, reward prediction, motor control, and habit learning—more about wanting and pursuit than passive pleasure.",
    },
    analogy: {
      fa: "مثل سوخت انگیزه که تو را از روی مبل بلند می‌کند و به سمت هدف حرکت می‌دهد، نه صرفاً جایزهٔ آخر خط.",
      en: "Like the drive motor that gets you chasing a goal and learning what predicts success.",
    },
    inConversation: {
      fa: "«در بیماری پارکینسون، کاهش تدریجی نورون‌های تولیدکنندهٔ دوپامین در ناحیهٔ حرکتی مغز باعث لرزش و کندی حرکت می‌شود.»",
      en: "“In Parkinson's disease, gradual loss of dopamine-producing neurons in motor circuits causes tremor and slowness.”",
    },
    related: ["Neurotransmitter", "Prefrontal Cortex", "Synapse"],
  },
  {
    term: "Serotonin",
    fa: "سروتونین",
    category: "neuroscience-sleep-mental",
    definition: {
      fa: "پیام‌رسان شیمیایی که در مغز به تنظیم خلق‌وخو، اضطراب و چرخهٔ خواب کمک می‌کند و جالب‌تر آنکه حدود ۹۰ درصد آن در دستگاه گوارش برای تنظیم حرکات روده ساخته می‌شود.",
      en: "A chemical messenger stabilizing mood, anxiety, and sleep in the brain, while ~90% of the body's serotonin is actually produced in the gut to coordinate digestion.",
    },
    analogy: {
      fa: "مثل تنظیم‌کنندهٔ تعادل عاطفی و ریتم درونی که هم به آرامش مغز و هم به نظم دستگاه گوارش کمک می‌کند.",
      en: "Like a mood-and-rhythm stabilizer working both in brain circuits and along the digestive tract.",
    },
    inConversation: {
      fa: "«داروهای SSRI بازجذب سروتونین در سیناپس را کند می‌کنند تا سیگنال آن در مدارهای خلقی قوی‌تر شود.»",
      en: "“SSRIs slow serotonin reuptake in the synapse to enhance signaling across mood circuits.”",
    },
    related: ["Neurotransmitter", "Gut Microbiome", "Melatonin"],
  },
  {
    term: "GABA",
    fa: "گابا (اصلی‌ترین ترمز آرام‌بخش مغز)",
    category: "neuroscience-sleep-mental",
    definition: {
      fa: "مهم‌ترین انتقال‌دهندهٔ عصبی مهاری در مغز که شلیک بیش‌ازحد نورون‌ها را آرام می‌کند، جلوی تشنج را می‌گیرد و برای آرامش و شروع خواب ضروری است.",
      en: "The brain's primary inhibitory neurotransmitter that quiets overactive neural firing, prevents seizures, and promotes calm and sleep onset.",
    },
    analogy: {
      fa: "مثل پدال ترمز و دکمهٔ کم‌کردن صدا در استودیوی شلوغ مغز تا فکرها و اعصاب آرام بگیرند.",
      en: "Like the volume dimmer and brake pedal keeping neural chatter calm and controlled.",
    },
    inConversation: {
      fa: "«بسیاری از داروهای ضدتشنج و آرام‌بخش با تقویت اثر گیرنده‌های GABA فعالیت عصبی را مهار می‌کنند.»",
      en: "“Many anti-seizure and sedative medications act by boosting signaling at GABA receptors.”",
    },
    related: ["Neurotransmitter", "Neuron", "Sleep Architecture"],
  },
  {
    term: "Neuroplasticity",
    fa: "انعطاف‌پذیری عصبی (نوروپلاستیسیتی)",
    category: "neuroscience-sleep-mental",
    definition: {
      fa: "توانایی مادام‌العمر مغز در تقویت، تضعیف و سیم‌کشی مجدد ارتباطات سیناپسی در پاسخ به یادگیری، تمرین مهارت جدید یا توانبخشی پس از آسیب.",
      en: "The brain's lifelong capacity to strengthen, prune, and rewire synaptic connections in response to learning, practice, or recovery after injury.",
    },
    analogy: {
      fa: "مثل ساخته‌شدن یک کورهٔ راه در چمنزار: هرچه بیشتر از مسیر تازه‌ای قدم بزنی، مسیر پهن‌تر و هموارتر می‌شود.",
      en: "Like walking a trail through grass—repeated practice turns a faint footpath into a paved highway.",
    },
    inConversation: {
      fa: "«خواب عمیق و REM نقش کلیدی در تثبیت تغییرات نوروپلاستیسیتی پس از یک روز یادگیری دارند.»",
      en: "“Deep sleep and REM consolidate the synaptic rewiring initiated by daytime neuroplasticity.”",
    },
    related: ["Synapse", "REM Sleep", "Prefrontal Cortex"],
  },
  {
    term: "Circadian Rhythm",
    fa: "ریتم شبانه‌روزی (ساعت زیستی)",
    category: "neuroscience-sleep-mental",
    definition: {
      fa: "ساعت درونی تقریباً ۲۴ ساعتهٔ بدن (به‌رهبری هستهٔ SCN در مغز) که با نور صبحگاهی تنظیم می‌شود و زمان خواب، ترشح کورتیزول، دمای بدن و حساسیت به انسولین را هماهنگ می‌کند.",
      en: "The body's ~24-hour internal biological clock synchronized primarily by morning light, timing sleep, cortisol peaks, body temperature, and insulin sensitivity.",
    },
    analogy: {
      fa: "مثل رهبر ارکستر بدن که به همهٔ اندام‌ها (از کبد تا مغز) می‌گوید الان وقت بیداری و هضم است یا وقت تعمیر شبانه.",
      en: "Like a master orchestra conductor telling every organ when to run daytime operations versus nighttime repair.",
    },
    inConversation: {
      fa: "«دریافت نور طبیعی در یک ساعت اول بیداری و کم‌کردن نور آبی شب، بهترین تنظیم‌کنندهٔ ریتم شبانه‌روزی است.»",
      en: "“Morning sunlight and dim evening lighting are the strongest anchors for a healthy circadian rhythm.”",
    },
    related: ["Melatonin", "Cortisol", "Chronopharmacology"],
  },
  {
    term: "Melatonin",
    fa: "ملاتونین (هورمون تاریکی)",
    category: "neuroscience-sleep-mental",
    definition: {
      fa: "هورمونی که غدهٔ پینه‌آل در تاریکی شب ترشح می‌کند تا به بدن پیام «شب شروع شد» بدهد؛ ملاتونین زمان‌بندی خواب را اعلام می‌کند، نه این‌که مثل قرص خواب بیهوش کند.",
      en: "The hormone of darkness secreted by the pineal gland to signal biological nighttime—acting as a sleep timing cue rather than a heavy sedative.",
    },
    analogy: {
      fa: "ملاتونین داور شروع مسابقهٔ خواب است که سوت آغاز را می‌زند، اما خودش دونده نیست!",
      en: "Melatonin is the race starter firing the starting pistol for sleep, not the runner carrying you across the finish line.",
    },
    inConversation: {
      fa: "«ملاتونین برای تنظیم پرواززدگی (Jet Lag) یا شیفت کاری بسیار کاربردی‌تر از درمان بی‌خوابی مزمن است.»",
      en: "“Melatonin works far better for shifting jet lag or circadian timing than as a generic sleeping pill.”",
    },
    related: ["Circadian Rhythm", "Adenosine", "Sleep Architecture"],
  },
  {
    term: "Adenosine",
    fa: "آدنوزین (فشار خواب)",
    category: "neuroscience-sleep-mental",
    definition: {
      fa: "مولکولی که از لحظهٔ بیداری به‌تدریج در مغز انباشته می‌شود و «فشار خواب» می‌سازد؛ در طول خواب پاکسازی می‌شود و کافئین با مسدودکردن گیرنده‌های آن موقتاً خستگی را پنهان می‌کند.",
      en: "A metabolic byproduct that builds up in the brain across waking hours to create sleep pressure—cleared during sleep and temporarily masked by caffeine.",
    },
    analogy: {
      fa: "مثل شن‌های ساعت شنی بیداری: هر ساعت بیشتر جمع می‌شود تا سنگینی‌اش چشمانت را ببندد؛ کافئین فقط روی ساعت شنی پارچه می‌اندازد اما شن‌ها همچنان جمع می‌شوند!",
      en: "Like sand piling up in a wakefulness hourglass; caffeine puts a blindfold over the glass, causing a crash once it wears off.",
    },
    inConversation: {
      fa: "«خوردن قهوهٔ عصرگاهی گیرنده‌های آدنوزین را تا شب مسدود نگه می‌دارد و عمق خواب شبانه را کم می‌کند.»",
      en: "“Late-afternoon caffeine keeps blocking adenosine receptors at bedtime, reducing deep sleep.”",
    },
    related: ["Antagonist", "Half-Life", "Deep Sleep (N3 / Slow-Wave)"],
  },
  {
    term: "REM Sleep",
    fa: "خواب REM (حرکت سریع چشم و رویا)",
    category: "neuroscience-sleep-mental",
    definition: {
      fa: "مرحلهٔ فعال خواب همراه با رویاهای زنده و قفل موقت عضلات بدن (آتونی) که در نیمهٔ دوم شب سهم بیشتری دارد و برای پردازش هیجانات، خلاقیت و حافظهٔ مهارتی حیاتی است.",
      en: "Rapid Eye Movement sleep featuring vivid dreaming and temporary muscle paralysis—concentrated in the second half of the night and vital for emotional regulation and memory.",
    },
    analogy: {
      fa: "مثل جلسهٔ تراپی شبانه و مرتب‌سازی پوشه‌های خلاقیت در مغز که بیشتر در ۲ ساعت آخر خواب کامل می‌شود.",
      en: "Like overnight emotional therapy and creative file-linking that happens heaviest during your final two hours of sleep.",
    },
    inConversation: {
      fa: "«وقتی خواب ۸ ساعته را به ۵ ساعت کم می‌کنی، بیشترین ضرر متوجه چرخه‌های REM ساعات پایانی صبح است.»",
      en: "“Cutting an 8-hour night down to 5 hours disproportionately wipes out late-morning REM sleep.”",
    },
    related: ["Sleep Architecture", "Deep Sleep (N3 / Slow-Wave)", "Neuroplasticity"],
  },
  {
    term: "Deep Sleep (N3 / Slow-Wave)",
    fa: "خواب عمیق (موج آهسته / N3)",
    category: "neuroscience-sleep-mental",
    definition: {
      fa: "عمیق‌ترین مرحلهٔ خواب غیرREM که بیشتر در نیمهٔ اول شب رخ می‌دهد؛ هورمون رشد ترشح می‌شود، بافت‌ها ترمیم می‌شوند و سیستم گلیمفاتیک مواد زائد مغز را شست‌وشو می‌دهد.",
      en: "The deepest non-REM slow-wave stage concentrated in early night cycles—driving tissue repair, growth-hormone release, and glymphatic waste clearance in the brain.",
    },
    analogy: {
      fa: "مثل شیفت نظافت و تعمیرات سنگین شبانه در شهر مغز و بدن.",
      en: "Like the heavy-duty overnight street-sweeping and structural repair crew for both brain and muscles.",
    },
    inConversation: {
      fa: "«مصرف الکل قبل خواب شاید سریع خوابتان کند، اما خواب عمیق و REM را به‌شدت تکه‌تکه می‌کند.»",
      en: "“Nightcap alcohol sedates you quickly yet fragments deep slow-wave and REM sleep.”",
    },
    related: ["Sleep Architecture", "REM Sleep", "Adenosine"],
  },
  {
    term: "Sleep Architecture",
    fa: "معماری خواب (چرخه‌های ۹۰ دقیقه‌ای)",
    category: "neuroscience-sleep-mental",
    definition: {
      fa: "ساختار و توالی منظم مراحل خواب (سبک N1/N2، عمیق N3 و REM) در چرخه‌های حدود ۹۰ دقیقه‌ای؛ اوایل شب خواب عمیق غالب است و نزدیک صبح REM غالب می‌شود.",
      en: "The repeating ~90-minute structural pattern of N1, N2, Deep N3, and REM sleep across the night—front-loaded with deep sleep and back-loaded with REM.",
    },
    analogy: {
      fa: "مثل یک برنامهٔ سرویس چندمرحله‌ای که هر بخشش در نوبت خاص خودش انجام می‌شود و حذف ساعات اول یا آخر هرکدام آسیب متفاوتی می‌زند.",
      en: "Like a multi-stage maintenance blueprint where early cycles repair the body and late cycles fine-tune the mind.",
    },
    inConversation: {
      fa: "«در تست خواب (پلی‌سومنوگرافی)، نمودار هیپنوگرام کل معماری خواب بیمار را در طول شب ترسیم می‌کند.»",
      en: "“An overnight sleep study plots a hypnogram to visualize a patient's full sleep architecture.”",
    },
    related: ["Deep Sleep (N3 / Slow-Wave)", "REM Sleep", "Sleep Apnea"],
  },
  {
    term: "Sleep Apnea",
    fa: "آپنهٔ خواب (وقفهٔ تنفسی در خواب)",
    category: "neuroscience-sleep-mental",
    definition: {
      fa: "اختلال شایعی که در آن راه هوایی فوقانی بارها در خواب مسدود می‌شود، اکسیژن خون می‌افتد و مغز برای نفس‌کشیدن بیداری‌های کوتاه ناخودآگاه ایجاد می‌کند؛ با خروپف بلند و خواب‌آلودگی روزانه همراه است.",
      en: "Repeated pauses in breathing during sleep—most often from upper-airway collapse—causing oxygen dips, fragmented sleep, daytime fatigue, and elevated blood pressure.",
    },
    analogy: {
      fa: "مثل این‌که هر چند دقیقه یک‌بار کسی شانه‌ات را تکان بدهد تا نفس بکشی؛ صبح ۸ ساعت در تخت بوده‌ای اما انگار اصلاً نخوابیده‌ای.",
      en: "Like being nudged awake dozens of times an hour to breathe—spending 8 hours in bed yet waking exhausted.",
    },
    inConversation: {
      fa: "«آپنهٔ خواب درمان‌نشده یکی از علل پنهان و بسیار مهم فشار خون مقاوم به درمان است.»",
      en: "“Untreated sleep apnea is a major hidden driver of resistant hypertension.”",
    },
    related: ["Sleep Architecture", "Pulse Oximetry (SpO2)", "Hypertension"],
  },
  {
    term: "Amygdala",
    fa: "آمیگدال (مرکز هشدار خطر و هیجان)",
    category: "neuroscience-sleep-mental",
    definition: {
      fa: "ساختار بادامی‌شکل در عمق مغز که تهدیدها را در کسری از ثانیه اسکن می‌کند و در صورت حس خطر، واکنش ترس، اضطراب و محور استرس را روشن می‌سازد.",
      en: "An almond-shaped deep brain hub that rapidly scans for threat, processes intense emotion, and triggers the fight-or-flight stress cascade.",
    },
    analogy: {
      fa: "مثل سیستم دزدگیر فوق‌سریع مغز که اول آژیر می‌کشد و بعد از قشر پیش‌پیشانی می‌پرسد آیا واقعاً ماری در کار بوده یا فقط یک طناب!",
      en: "Like a hair-trigger smoke detector that sounds the alarm first and lets the rational brain inspect later.",
    },
    inConversation: {
      fa: "«کم‌خوابی ارتباط مهاری میان قشر پیش‌پیشانی و آمیگدال را ضعیف کرده و واکنش‌پذیری هیجانی را بالا می‌برد.»",
      en: "“Sleep loss weakens prefrontal braking on the amygdala, amplifying emotional reactivity.”",
    },
    related: ["Prefrontal Cortex", "HPA Axis", "Sympathetic Nervous System"],
  },
  {
    term: "Prefrontal Cortex",
    fa: "قشر پیش‌پیشانی (مرکز تصمیم و خودکنترلی)",
    category: "neuroscience-sleep-mental",
    definition: {
      fa: "بخش جلویی مغز درست پشت پیشانی که مسئول برنامه‌ریزی بلندمدت، تمرکز، تفکر منطقی و مهار تکانه‌های لحظه‌ای است؛ آخرین بخش مغز است که در حدود ۲۵ سالگی کامل بالغ می‌شود.",
      en: "The brain's executive-control headquarters behind the forehead governing planning, focus, logical judgment, and impulse regulation.",
    },
    analogy: {
      fa: "مثل مدیرعامل آرام و دوراندیش مغز که هنگام هیجان‌زدگی آمیگدال تصمیم منطقی می‌گیرد.",
      en: "Like the calm CEO stepping in to balance short-term impulses against long-term goals.",
    },
    inConversation: {
      fa: "«استرس حاد و خستگی شدید کارایی قشر پیش‌پیشانی را کم کرده و تصمیم‌گیری را تکانشی‌تر می‌کند.»",
      en: "“Acute stress and fatigue temporarily impair prefrontal cortex executive control.”",
    },
    related: ["Amygdala", "Dopamine", "Neuroplasticity"],
  },
  {
    term: "HPA Axis",
    fa: "محور استرس HPA (هیپوتالاموس-هیپوفیز-فوق‌کلیه)",
    category: "neuroscience-sleep-mental",
    definition: {
      fa: "زنجیرهٔ هورمونی سه‌مرحله‌ای از مغز تا غدد فوق‌کلیه که در پاسخ به استرس جسمی یا روانی دستور ترشح کورتیزول را صادر می‌کند و سپس با بازخورد منفی خودش را خاموش می‌سازد.",
      en: "The three-step neuroendocrine command chain (Hypothalamus–Pituitary–Adrenal) coordinating cortisol release under stress and shutting itself down via negative feedback.",
    },
    analogy: {
      fa: "مثل سلسله‌مراتب فرماندهی نظامی از ستاد کل (هیپوتالاموس) تا فرمانده میدانی (غدهٔ فوق‌کلیه) برای اعزام تدارکات انرژی.",
      en: "Like a three-tier chain of command dispatching emergency fuel supplies during a crisis.",
    },
    inConversation: {
      fa: "«تنظیم خواب و فعالیت بدنی منظم کمک می‌کند محور HPA پس از استرس روزانه سریع‌تر به خط پایه برگردد.»",
      en: "“Consistent sleep and exercise help the HPA axis return smoothly to baseline after daily stressors.”",
    },
    related: ["Cortisol", "Amygdala", "Psychoneuroimmunology"],
  },
  {
    term: "Cortisol",
    fa: "کورتیزول (هورمون بیداری و استرس)",
    category: "neuroscience-sleep-mental",
    definition: {
      fa: "هورمون استروئیدی غدد فوق‌کلیه که صبح‌ها به‌طور طبیعی اوج می‌گیرد تا شما را هوشیار کند و قند انرژی فراهم آورد؛ اما بالاماندن مزمن آن در شب خواب، ایمنی و قند خون را مختل می‌کند.",
      en: "An adrenal steroid hormone that naturally peaks in the morning to wake you and mobilize fuel, while chronically elevated nighttime levels disrupt sleep, glucose, and immunity.",
    },
    analogy: {
      fa: "مثل قهوهٔ طبیعی صبحگاهی و ژنراتور اضطراری بدن: در زمان درست نجات‌بخش است، اما روشن‌ماندن دائمی‌اش موتور را فرسوده می‌کند.",
      en: "Like the body's morning alarm and emergency generator—vital in short bursts, wearing if left running all night.",
    },
    inConversation: {
      fa: "«کورتیزول دشمن نیست؛ منحنی سالم آن یعنی صبح بالا برای انرژی و نیمه‌شب پایین برای خواب عمیق.»",
      en: "“Cortisol isn't inherently bad—healthy physiology means a brisk morning peak and a low midnight trough.”",
    },
    related: ["HPA Axis", "Circadian Rhythm", "Fasting Blood Glucose"],
  },
];
