import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Medicine Questions Track 4/8: Immunity, Infections & Vaccines (15 Qs: 5/5/5).
 * Consumed by: src/data/medicine/questions/index.ts & /domains/medicine/questions/immunity-infections-vaccines.
 */
export const immunityInfectionsVaccinesTrack: InterviewField = {
  slug: "immunity-infections-vaccines",
  title: {
    fa: "سیستم ایمنی، واکسن‌ها و بیماری‌های عفونی",
    en: "Immunity, Vaccines & Infectious Diseases",
  },
  description: {
    fa: "۱۵ پرسش واقعی دربارهٔ ایمنی ذاتی و اکتسابی، تب، واکسن mRNA، آلرژی و آنافیلاکسی، سپسیس، R0 و بیماری‌های خودایمنی.",
    en: "15 real-world questions on innate vs adaptive immunity, mRNA vaccines, anaphylaxis, sepsis, herd immunity, and autoimmunity.",
  },
  icon: "shield-plus",
  accent: "emerald",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "med-im-01",
      difficulty: "junior",
      tags: ["Innate", "Adaptive"],
      question: {
        fa: "تفاوت «ایمنی ذاتی» و «ایمنی اکتسابی» چیست و چرا در عفونت اول چند روز طول می‌کشد تا کاملاً خوب شویم؟",
        en: "How do innate and adaptive immunity differ, and why does a first-time infection take days to clear?",
      },
      quickAnswer: {
        fa: "ایمنی ذاتی خط اولِ سریع و غیرتخصصی (پوست، تب، ماکروفاژها) است که ظرف دقایق وارد عمل می‌شود؛ اما ایمنی اکتسابی (سلول‌های B و T) ۵ تا ۱۰ روز زمان می‌برد تا آنتی‌بادی اختصاصی بسازد و در عوض خاطرهٔ بلندمدت برای آینده ذخیره می‌کند.",
        en: "Innate immunity is the fast, general first responder (skin, fever, phagocytes) acting within minutes. Adaptive immunity (B-cells and T-cells) takes 5–10 days to engineer precision antibodies on first encounter, but stores lasting memory.",
      },
      steps: [
        {
          title: { fa: "تقسیم کار هوشمندانه", en: "Division of defense labor" },
          detail: {
            fa: "ایمنی ذاتی دشمن را مهار می‌کند تا ایمنی اکتسابی فرصت شناسایی دقیق آنتی‌ژن و تولید انبوه آنتی‌بادی را پیدا کند.",
            en: "Innate defenses buy time while adaptive lymphocytes decode the pathogen's antigen and scale up precision weapons.",
          },
        },
        {
          title: { fa: "مزیت مواجههٔ دوم", en: "The second-encounter speedup" },
          detail: {
            fa: "در برخورد دوم (یا پس از واکسن)، سلول‌های خاطره‌ای ظرف ۲۴ تا ۴۸ ساعت موج عظیم آنتی‌بادی می‌فرستند.",
            en: "On re-exposure (or after vaccination), memory cells surge antibodies within 24–48 hours—often preventing symptoms altogether.",
          },
        },
      ],
      visual: "immune-response",
      vocab: ["Innate Immunity", "Adaptive Immunity", "Antigen", "Antibody (Immunoglobulin)", "B-Cell", "T-Cell"],
    },
    {
      id: "med-im-02",
      difficulty: "junior",
      tags: ["Virus vs Bacteria", "Fever"],
      question: {
        fa: "تفاوت ساختاری ویروس و باکتری چیست و آیا «تب» خود بیماری است یا سلاح دفاعی بدن؟",
        en: "How do viruses and bacteria fundamentally differ, and is a fever the illness itself or a defense tool?",
      },
      quickAnswer: {
        fa: "باکتری یک سلول زندهٔ مستقل است که می‌تواند بیرون از سلول ما تکثیر شود و به آنتی‌بیوتیک پاسخ می‌دهد؛ اما ویروس فقط بستهٔ ژنتیکی است که سلول خود ما را می‌رباید. تب نیز خود بیماری نیست، بلکه تنظیم موقت ترموستات مغز توسط سایتوکاین‌ها برای کند کردن تکثیر میکروب و تقویت سلول‌های ایمنی است.",
        en: "Bacteria are self-contained living cells targeted by antibiotics; viruses are genetic packages that hijack human cells. Fever is not the disease—it is a cytokine-triggered thermostat reset that slows microbes and boosts immune activity.",
      },
      steps: [
        {
          title: { fa: "چه زمانی تب را پایین می‌آوریم؟", en: "Treating comfort vs chasing numbers" },
          detail: {
            fa: "در بیشتر موارد، هدف از تب‌بر ایجاد آسایش بیمار است نه صفر کردن عدد دماسنج—اما تب‌های بسیار بالا، تب نوزادان زیر ۳ ماه یا تب همراه با علائم هشدار نیاز به ارزیابی فوری دارند.",
            en: "Antipyretics mainly ease discomfort rather than curing the infection, though very high fevers, young infants, or red-flag signs require urgent medical care.",
          },
        },
        {
          title: { fa: "چرا آنتی‌بیوتیک روی ویروس اثر ندارد؟", en: "Why antibiotics miss viruses" },
          detail: {
            fa: "آنتی‌بیوتیک‌ها دیواره یا ریبوزوم باکتریایی را می‌زنند که ویروس اصلاً ندارد.",
            en: "Antibiotics attack bacterial cell walls or machinery that viruses simply do not possess.",
          },
        },
      ],
      vocab: ["Pathogen (Virus vs Bacteria)", "Cytokine", "Innate Immunity", "Antibiotic Resistance"],
    },
    {
      id: "med-im-03",
      difficulty: "junior",
      tags: ["mRNA Vaccine", "DNA"],
      question: {
        fa: "آیا واکسن‌های mRNA وارد هستهٔ سلول می‌شوند یا DNA انسان را تغییر می‌دهند؟",
        en: "Can mRNA vaccines enter the cell nucleus or alter human DNA?",
      },
      quickAnswer: {
        fa: "خیر: mRNA در سیتوپلاسم (بیرون از هستهٔ سلول) خوانده می‌شود، دستور ساخت یک پروتئین بی‌خطر سطحی از میکروب را می‌دهد تا سیستم ایمنی تمرین کند، و سپس ظرف چند ساعت تا چند روز توسط آنزیم‌های طبیعی سلول تجزیه و پاک می‌شود.",
        en: "No. mRNA is translated in the cell's cytoplasm (outside the nucleus) to build a harmless surface protein for immune training, then degrades naturally within hours to days without ever touching your DNA.",
      },
      steps: [
        {
          title: { fa: "جریان یک‌طرفهٔ طبیعی", en: "One-way cellular workflow" },
          detail: {
            fa: "سلول‌های انسان روزانه هزاران نسخهٔ mRNA می‌سازند و می‌خوانند و هیچ ماشین برگشت‌دهنده‌ای برای وارد کردن mRNA واکسن به DNA هسته ندارند.",
            en: "Human cells constantly translate mRNA in the cytoplasm and lack machinery to insert vaccine mRNA into nuclear chromosomes.",
          },
        },
        {
          title: { fa: "چرا واکسن mRNA سریع‌تر ساخته می‌شود؟", en: "Why the platform is fast" },
          detail: {
            fa: "به‌جای کشت پرخطر خود ویروس، فقط توالی ژنتیکی قطعهٔ هدف به‌صورت استاندارد سنتز و در پوشش چربی محافظ بسته‌بندی می‌شود.",
            en: "Instead of culturing live pathogens, labs synthesize only the target protein's genetic blueprint inside lipid nanoparticles.",
          },
        },
      ],
      visual: "immune-response",
      vocab: ["Vaccine (mRNA vs Subunit)", "mRNA", "DNA & Double Helix", "Antigen"],
    },
    {
      id: "med-im-04",
      difficulty: "junior",
      tags: ["Allergy", "Anaphylaxis"],
      question: {
        fa: "تفاوت آلرژی معمولی (مثل حساسیت فصلی) با شوک آنافیلاکسی چیست و چرا آنتی‌هیستامین در آنافیلاکسی کافی نیست؟",
        en: "How does a routine seasonal allergy differ from anaphylaxis, and why isn't an oral antihistamine enough for anaphylaxis?",
      },
      quickAnswer: {
        fa: "هر دو توسط آنتی‌بادی IgE و آزادشدن هیستامین آغاز می‌شوند؛ اما در آنافیلاکسی واکنش تمام بدن را ظرف دقایقی دربر می‌گیرد، راه هوایی متورم می‌شود و فشار خون سقوط می‌کند. آنتی‌هیستامین خوراکی خیلی کند است و رگ‌ها و راه‌های هوایی را باز نمی‌کند—درمان فوری فقط تزریق اپی‌نفرین است.",
        en: "Both start with IgE and histamine release, but anaphylaxis erupts system-wide within minutes—swelling airways and collapsing blood pressure. Oral antihistamines act too slowly and cannot reverse airway narrowing or shock; immediate epinephrine is lifesaving.",
      },
      steps: [
        {
          title: { fa: "اپی‌نفرین دقیقاً چه می‌کند؟", en: "How epinephrine rescues the body" },
          detail: {
            fa: "اپی‌نفرین ظرف ثانیه‌ها رگ‌ها را منقبض می‌کند (بالا بردن فشار خون)، برونش‌ها را باز می‌کند و جلوی آزادسازی بیشتر هیستامین را می‌گیرد.",
            en: "Epinephrine rapidly tightens blood vessels to restore pressure, opens constricted airways, and halts further histamine release.",
          },
        },
        {
          title: { fa: "علائم چندارگانی", en: "Multi-system red flags" },
          detail: {
            fa: "کهیر گسترده همراه با خس‌خس سینه، گرفتگی صدا، تورم لب/زبان یا سرگیجهٔ ناگهانی پس از خوردن غذا یا نیش حشره فوریت مطلق است.",
            en: "Hives paired with wheezing, throat tightness, lip swelling, or sudden dizziness after food or a sting is an immediate emergency.",
          },
        },
      ],
      vocab: ["Allergen & IgE", "Anaphylaxis", "Shock (Circulatory)", "Bronchodilator"],
    },
    {
      id: "med-im-05",
      difficulty: "junior",
      tags: ["Incubation", "Contagion"],
      question: {
        fa: "«دورهٔ کمون» (Incubation Period) چیست و چرا برخی بیماری‌ها حتی قبل از شروع اولین سرفه قابل انتقال هستند؟",
        en: "What is an incubation period, and how can someone spread an infection before feeling their first symptom?",
      },
      quickAnswer: {
        fa: "دورهٔ کمون فاصلهٔ بین ورود میکروب به بدن تا بروز نخستین علائم است؛ در بسیاری از ویروس‌های تنفسی، تکثیر ویروس در گلو و بینی ۱ تا ۲ روز پیش از ایجاد تب و سرفه به اوج می‌رسد و باعث انتقال پیش‌علامتی می‌شود.",
        en: "The incubation period is the lag between pathogen exposure and first symptoms. Many respiratory viruses reach high viral loads in the nose and throat 1–2 days before immune symptoms like cough or fever appear, enabling pre-symptomatic spread.",
      },
      steps: [
        {
          title: { fa: "علائم اغلب کار سیستم ایمنی‌اند", en: "Symptoms lag behind viral replication" },
          detail: {
            fa: "آبریزش، تب و گلودرد وقتی ظاهر می‌شوند که سیستم ایمنی ذاتی زنگ خطر سایتوکاین‌ها را به صدا درآورده است.",
            en: "Fever and sore throat arrive only after innate immunity detects the invader and sounds the cytokine alarm.",
          },
        },
        {
          title: { fa: "نقش در سلامت عمومی", en: "Why incubation matters in outbreaks" },
          detail: {
            fa: "هرچه انتقال پیش‌علامتی بیشتر باشد، کنترل شیوع صرفاً با تب‌سنجی در فرودگاه‌ها دشوارتر می‌شود.",
            en: "Substantial pre-symptomatic transmission makes symptom-only screening far less effective during outbreaks.",
          },
        },
      ],
      vocab: ["Incubation Period", "Pathogen (Virus vs Bacteria)", "Cytokine", "Epidemiology"],
    },

    /* ── Mid (5) ── */
    {
      id: "med-im-06",
      difficulty: "mid",
      tags: ["Sepsis", "Emergency"],
      question: {
        fa: "«سپسیس» (Sepsis) چیست و چرا به آن «واکنش خارج از کنترل بدن به عفونت» می‌گویند؟",
        en: "What is sepsis, and why is it defined as the body's dysregulated response to infection rather than just 'blood poisoning'?",
      },
      quickAnswer: {
        fa: "سپسیس زمانی رخ می‌دهد که پاسخ ایمنی و التهابی بدن در برابر یک عفونت (مثلاً ریه، ادراری یا پوستی) از کنترل خارج شود و با نشت رگ‌ها و افت فشار خون، به اندام‌های خود فرد (کلیه، مغز، ریه) آسیب بزند.",
        en: "Sepsis happens when the body's immune and inflammatory response to an infection (lung, urinary, or skin) spirals out of control—causing leaky vessels, plummeting blood pressure, and organ injury.",
      },
      steps: [
        {
          title: { fa: "چرا تشخیص سریع حیاتی است؟", en: "Hours determine survival" },
          detail: {
            fa: "هر ساعت تأخیر در شروع آنتی‌بیوتیک وریدی و مایع‌درمانی در شوک سپتیک خطر مرگ‌ومیر را به‌طور محسوسی بالا می‌برد.",
            en: "In septic shock, every hour of delayed IV antibiotics and fluid resuscitation raises mortality significantly.",
          },
        },
        {
          title: { fa: "نشانه‌های هشدار", en: "Key clinical clues" },
          detail: {
            fa: "عفونت همراه با گیجی ناگهانی، تنفس تند، کاهش ادرار، لرز شدید یا افت فشار خون نیازمند ارجاع فوری به اورژانس است.",
            en: "Infection accompanied by new confusion, rapid breathing, low urine output, or plummeting blood pressure is an emergency.",
          },
        },
      ],
      vocab: ["Sepsis", "Cytokine Storm", "Shock (Circulatory)", "Triage"],
    },
    {
      id: "med-im-07",
      difficulty: "mid",
      tags: ["Herd Immunity", "R0"],
      question: {
        fa: "عدد `R0` چگونه آستانهٔ «ایمنی جمعی» (Herd Immunity) را مشخص می‌کند و چرا برای سرخک خیلی سخت‌تر از آنفولانزاست؟",
        en: "How does R0 determine the herd immunity threshold, and why is measles far harder to contain than seasonal flu?",
      },
      quickAnswer: {
        fa: "آستانهٔ تقریبی ایمنی جمعی برابر `1 - 1/R0` است: برای آنفولانزا با `R0 ≈ 1.5` حدود ۳۳٪ ایمنی کافی است، اما برای سرخک با `R0` حدود ۱۲ تا ۱۸ باید بیش از ۹۲ تا ۹۵٪ جامعه ایمن باشند تا زنجیرهٔ انتقال قطع شود.",
        en: "The approximate herd immunity threshold is 1 - 1/R0. For flu (R0 ~1.5), ~33% immunity slows spread; for measles (R0 ~12–18), over 92–95% of the population must be immune to break transmission chains.",
      },
      steps: [
        {
          title: { fa: "چه کسانی از ایمنی جمعی سود می‌برند؟", en: "Who herd immunity protects" },
          detail: {
            fa: "نوزادان کم‌سن و بیماران شیمی‌درمانی یا نقص ایمنی که نمی‌توانند واکسن بزنند، با سپر ایمنی اطرافیانشان محافظت می‌شوند.",
            en: "Newborns and immunocompromised patients who cannot safely receive vaccines rely on the surrounding immune shield.",
          },
        },
        {
          title: { fa: "R0 عدد ثابت بیولوژیک نیست", en: "R0 depends on context too" },
          detail: {
            fa: "R0 هم به ذات میکروب و هم به تراکم جمعیت، تهویه و رفتارهای اجتماعی بستگی دارد.",
            en: "R0 reflects both pathogen biology and population density, ventilation, and contact rates.",
          },
        },
      ],
      vocab: ["R0 (Basic Reproduction Number)", "Herd Immunity", "Epidemiology", "Endemic vs Epidemic vs Pandemic"],
    },
    {
      id: "med-im-08",
      difficulty: "mid",
      tags: ["Autoimmune", "Inflammation"],
      question: {
        fa: "بیماری «خودایمنی» چگونه شکل می‌گیرد و چرا اغلب درمان آن «تعدیل ایمنی» است نه «تقویت ایمنی»؟",
        en: "How do autoimmune diseases develop, and why do treatments modulate immunity instead of 'boosting' it?",
      },
      quickAnswer: {
        fa: "در بیماری خودایمنی (مثل دیابت نوع ۱، تیروئیدیت هاشیموتو یا آرتریت روماتوئید)، سلول‌های ایمنی تحمل نسبت به بافت خودی را از دست می‌دهند و به آن حمله می‌کنند. «تقویت» کورکورانهٔ ایمنی مثل ریختن بنزین روی آتش خودی است؛ هدف پزشکی، بازگرداندن تعادل و آرام‌کردن شاخهٔ مهاجم است.",
        en: "In autoimmune conditions (type 1 diabetes, Hashimoto's, rheumatoid arthritis), immune cells lose self-tolerance and attack healthy tissues. Blindly 'boosting' immunity worsens friendly fire; therapy focuses on targeted immunomodulation.",
      },
      steps: [
        {
          title: { fa: "ترکیب ژنتیک و محیط", en: "Genetics plus environmental triggers" },
          detail: {
            fa: "استعداد ژنتیکی (مثل ژن‌های HLA) به‌تنهایی کافی نیست و معمولاً محرک‌های محیطی، عفونت‌ها یا هورمون‌ها نقش ماشه دارند.",
            en: "Genetic susceptibility (like HLA variants) interacts with infections, hormones, and environmental factors.",
          },
        },
        {
          title: { fa: "از کورتون‌های کلی تا بیولوژیک‌های دقیق", en: "From broad steroids to targeted biologics" },
          detail: {
            fa: "آنتی‌بادی‌های مونوکلونال جدید فقط یک سایتوکاین التهابی خاص (مثل TNF-α) را مهار می‌کنند تا بقیهٔ دفاع بدن حفظ شود.",
            en: "Modern monoclonal antibodies block one specific inflammatory cytokine rather than shutting down the entire immune system.",
          },
        },
      ],
      vocab: ["Autoimmune Disease", "Inflammation", "Cytokine", "Monoclonal Antibody"],
    },
    {
      id: "med-im-09",
      difficulty: "mid",
      tags: ["Zoonosis", "Pandemic"],
      question: {
        fa: "تفاوت دقیق «بومی» (Endemic)، «همه‌گیر» (Epidemic) و «جهان‌گیر» (Pandemic) چیست و «زئونوز» چه نقشی در شروع آن‌ها دارد؟",
        en: "What distinguishes endemic, epidemic, and pandemic disease—and how does zoonotic spillover spark outbreaks?",
      },
      quickAnswer: {
        fa: "بومی یعنی بیماری با نرخ قابل‌پیش‌بینی در یک منطقه حضور دائمی دارد؛ همه‌گیری یعنی جهش ناگهانی موارد در یک منطقه؛ و جهان‌گیری یعنی گسترش همه‌گیری در چند قاره. بیش از ۶۰٪ بیماری‌های عفونی نوپدید انسان ریشهٔ زئونوز (پرش میکروب از حیوان به انسان) دارند.",
        en: "Endemic means steady predictable presence in a region; epidemic means a sharp regional surge above baseline; pandemic means spread across multiple continents. Over 60% of emerging human infections begin as zoonoses jumping from animals.",
      },
      steps: [
        {
          title: { fa: "بومی به معنی بی‌خطر نیست!", en: "Endemic does not mean mild" },
          detail: {
            fa: "مالاریا و سل در بسیاری از کشورها «بومی» هستند اما همچنان سالانه صدها هزار مرگ ایجاد می‌کنند.",
            en: "Malaria and tuberculosis are endemic in many regions yet remain deadly—endemic describes predictability, not mildness.",
          },
        },
        {
          title: { fa: "رویکرد سلامت واحد (One Health)", en: "The One Health connection" },
          detail: {
            fa: "تخریب زیستگاه حیات‌وحش، تجارت حیوانات و تغییرات اقلیمی (گسترش پشه‌های ناقل) احتمال جهش زئونوز را افزایش می‌دهد.",
            en: "Habitat loss, wildlife trade, and climate-driven vector expansion all increase zoonotic spillover risk.",
          },
        },
      ],
      vocab: ["Endemic vs Epidemic vs Pandemic", "Zoonosis", "Vector-Borne Disease", "Epidemiology"],
    },
    {
      id: "med-im-10",
      difficulty: "mid",
      tags: ["PCR", "Rapid Test"],
      question: {
        fa: "تفاوت تست مولکولی `PCR` با تست سریع آنتی‌ژن در تشخیص عفونت‌های ویروسی چیست؟",
        en: "How does a molecular PCR test differ from a rapid antigen swab in detecting viral infections?",
      },
      quickAnswer: {
        fa: "PCR مادهٔ ژنتیکی ویروس را میلیاردها بار تکثیر می‌کند و حساسیت فوق‌العاده بالایی دارد (حتی مقادیر ناچیز ویروس را در شروع یا پایان عفونت می‌بیند)؛ اما تست سریع آنتی‌ژن پروتئین سطحی ویروس را مستقیم می‌سنجد، سریع و ارزان است و اوج دوران مسری‌بودن را خیلی خوب نشان می‌دهد.",
        en: "PCR amplifies viral genetic material billions of times for ultra-high sensitivity (catching tiny traces early or late). Rapid antigen tests detect surface proteins directly in minutes—best at flagging peak contagiousness.",
      },
      steps: [
        {
          title: { fa: "نکتهٔ مهم PCR پس از بهبودی", en: "Why PCR can stay positive after recovery" },
          detail: {
            fa: "PCR حتی تکه‌های بی‌جان و غیرمسریِ ژنوم ویروس را هم تکثیر می‌کند؛ پس مثبت ماندن آن هفته‌ها بعد همیشه به معنی مسری بودن نیست.",
            en: "PCR amplifies even non-infectious viral RNA fragments, so lingering positivity weeks later doesn't necessarily mean active contagion.",
          },
        },
        {
          title: { fa: "منفیِ تست سریع در روز اول", en: "Negative rapid tests early on" },
          detail: {
            fa: "اگر علامت دارید و تست سریع روز اول منفی بود، تکرار آن ۴۸ ساعت بعد با بالا رفتن بار ویروسی خطای منفی کاذب را کم می‌کند.",
            en: "When symptomatic, repeating a negative rapid antigen test 48 hours later catches rising viral loads.",
          },
        },
      ],
      visual: "diagnostic-matrix",
      vocab: ["PCR Test", "Antigen", "Sensitivity", "Specificity", "False Positive / False Negative"],
    },

    /* ── Senior (5) ── */
    {
      id: "med-im-11",
      difficulty: "senior",
      tags: ["CAR-T", "Immunotherapy"],
      question: {
        fa: "درمان `CAR-T Cell` چگونه سلول‌های ایمنی خود بیمار را به شکارچی سرطان تبدیل می‌کند و مهم‌ترین عارضهٔ آن چیست؟",
        en: "How does CAR-T cell therapy reprogram a patient's own immune cells to hunt cancer, and what is its signature risk?",
      },
      quickAnswer: {
        fa: "سلول‌های T بیمار از خون جدا شده، در آزمایشگاه با مهندسی ژنتیک مجهز به گیرندهٔ اختصاصی تشخیص سلول سرطانی (CAR) می‌شوند و دوباره به بیمار تزریق می‌گردند. چون این سلول‌ها با قدرت عظیم تکثیر می‌شوند، مهم‌ترین عارضهٔ حاد آن‌ها سندرم رهاسازی سایتوکاین (طوفان سایتوکاینی) است.",
        en: "A patient's T-cells are collected, genetically engineered to express a Chimeric Antigen Receptor (CAR) targeting tumor antigens, and re-infused. Their rapid activation can trigger Cytokine Release Syndrome (a cytokine storm), managed closely in specialized centers.",
      },
      steps: [
        {
          title: { fa: "موفقیت چشمگیر در سرطان‌های خون", en: "Breakthrough in blood cancers" },
          detail: {
            fa: "CAR-T در برخی لوسمی‌ها و لنفوم‌های مقاوم به شیمی‌درمانی بهبودی‌های طولانی‌مدت ایجاد کرده است.",
            en: "CAR-T has delivered durable remissions in refractory leukemias, lymphomas, and multiple myeloma.",
          },
        },
        {
          title: { fa: "چالش تومورهای جامد", en: "Solid-tumor hurdles" },
          detail: {
            fa: "نفوذ به ریزمحیط سرکوبگر تومورهای جامد و یافتن آنتی‌ژنی که روی بافت سالم نباشد، مرز پژوهشی امروز این فناوری است.",
            en: "Penetrating solid tumor microenvironments and finding tumor-exclusive antigens remain active research frontiers.",
          },
        },
      ],
      vocab: ["CAR-T Cell Therapy", "T-Cell", "Antigen", "Cytokine Storm"],
    },
    {
      id: "med-im-12",
      difficulty: "senior",
      tags: ["Prion", "Neurodegeneration"],
      question: {
        fa: "«پریون» (Prion) چیست و چرا با همهٔ میکروب‌های شناخته‌شده (باکتری، ویروس، قارچ) فرق دارد؟",
        en: "What is a prion, and why does it break the standard rules of infectious biology?",
      },
      quickAnswer: {
        fa: "پریون هیچ DNA یا RNA ندارد! بلکه یک پروتئین طبیعی مغزی است که به شکل نادرست تا خورده و هر زمان با پروتئین سالم هم‌نوع خود برخورد می‌کند، مثل دومینو آن را هم بدشکل می‌کند و در مغز تجمع‌های اسفنجی کشنده (مثل بیماری CJD) می‌سازد.",
        en: "A prion contains zero DNA or RNA. It is a misfolded version of a normal brain protein that acts like a domino—forcing healthy copies it touches to misfold into toxic aggregates (as in Creutzfeldt-Jakob disease).",
      },
      steps: [
        {
          title: { fa: "مقاومت حیرت‌انگیز به استریل‌سازی", en: "Extreme resistance to sterilization" },
          detail: {
            fa: "پریون‌ها در برابر جوشاندن، الکل و اشعهٔ UV معمولی مقاوم‌اند زیرا مادهٔ ژنتیکی ندارند که با اشعه تخریب شود.",
            en: "Because prions lack nucleic acids, standard boiling, alcohol, and UV radiation fail to destroy them.",
          },
        },
        {
          title: { fa: "پیوند با بیماری‌های شایع‌تر", en: "Insights into broader neurology" },
          detail: {
            fa: "مطالعهٔ مکانیزم بدتاشُدگی پروتئین در پریون‌ها به درک مکانیزم شبه‌پریونی آمیلوئید و تائو در آلزایمر و پارکینسون کمک کرده است.",
            en: "Understanding templated protein misfolding has informed research into amyloid, tau, and alpha-synuclein spread.",
          },
        },
      ],
      vocab: ["Prion", "Neuron", "Pathogen (Virus vs Bacteria)", "Orphan Disease"],
    },
    {
      id: "med-im-13",
      difficulty: "senior",
      tags: ["FMT", "Microbiome"],
      question: {
        fa: "«پیوند میکروبیوتای مدفوع» (FMT) دقیقاً برای چه عفونتی درمان تأییدشده است و چرا نباید آن را راه‌حل همه‌کاره دانست؟",
        en: "For which infection is Fecal Microbiota Transplant (FMT) an established therapy, and why isn't it a cure-all?",
      },
      quickAnswer: {
        fa: "FMT با بازسازی کامل اکوسیستم باکتریایی روده از اهداکنندهٔ غربالگری‌شده، بالای ۸۵ تا ۹۰٪ عفونت‌های مکرر و مقاوم `Clostridioides difficile` (که پس از آنتی‌بیوتیک‌های سنگین رخ می‌دهد) را درمان می‌کند؛ اما برای اکثر بیماری‌های دیگر هنوز پژوهشی است و انتقال ناخواستهٔ میکروب‌های مقاوم خطر واقعی آن است.",
        en: "FMT restores healthy gut microbial ecology from screened donors and cures >85–90% of recurrent, antibiotic-resistant Clostridioides difficile infections. For other conditions it remains investigational, and strict donor screening is essential to prevent transferring resistant pathogens.",
      },
      steps: [
        {
          title: { fa: "منطق اکولوژیک درمان", en: "Ecological competition at work" },
          detail: {
            fa: "به‌جای کشتن بیشتر باکتری‌ها با آنتی‌بیوتیک، جمعیت متنوع باکتری‌های مفید جا و غذای باکتری مهاجم را می‌گیرند.",
            en: "Instead of nuking the gut with more antibiotics, diverse commensal microbes outcompete C. difficile for nutrients and niches.",
          },
        },
        {
          title: { fa: "نسل جدید کپسول‌های استاندارد", en: "Moving toward defined consortia" },
          detail: {
            fa: "پزشکی مدرن در حال جایگزین کردن پیوند خام با کپسول‌های تاییدشدهٔ حاوی ترکیبات دقیق و غربالگری‌شدهٔ میکروبی است.",
            en: "Regulated oral microbiome capsules with standardized, screened bacterial consortia are replacing raw procedures.",
          },
        },
      ],
      vocab: ["Fecal Microbiota Transplant (FMT)", "Gut Microbiome", "Antibiotic Resistance", "Probiotics vs Prebiotics"],
    },
    {
      id: "med-im-14",
      difficulty: "senior",
      tags: ["Psychoneuroimmunology", "Stress"],
      question: {
        fa: "حوزهٔ «سایکونوروایمونولوژی» چگونه توضیح می‌دهد که استرس روانی مزمن واقعاً شانس ابتلا به عفونت یا شعله‌وری التهاب را تغییر می‌دهد؟",
        en: "How does psychoneuroimmunology explain why chronic psychological stress measurably alters infection and inflammation risk?",
      },
      quickAnswer: {
        fa: "مغز و سیستم ایمنی از طریق محور HPA (کورتیزول) و عصب واگ مستقیماً با هم حرف می‌زنند: استرس حاد کوتاه ایمنی را موقتاً آماده می‌کند، اما استرس مزمن ماه‌ها گیرنده‌های کورتیزول سلول‌های ایمنی را بی‌حس می‌کند—نتیجه هم‌زمان تضعیف دفاع ضدویروسی و افزایش التهاب خاموش است.",
        en: "The brain and immune system converse via the HPA axis (cortisol) and the vagus nerve. Brief acute stress primes defense, but months of chronic stress induce glucocorticoid resistance in immune cells—simultaneously weakening antiviral defense and raising chronic inflammation.",
      },
      steps: [
        {
          title: { fa: "آزمایش کلاسیک سرماخوردگی", en: "Classic viral-challenge studies" },
          detail: {
            fa: "در مطالعات کنترل‌شده، داوطلبانی که استرس مزمن یا کم‌خوابی شدید داشتند پس از مواجههٔ یکسان با ویروس سرماخوردگی نرخ ابتلای بسیار بالاتری نشان دادند.",
            en: "Controlled viral-challenge studies showed people under chronic stress or short sleep developed colds at much higher rates after identical exposure.",
          },
        },
        {
          title: { fa: "مسیر دوطرفه", en: "Two-way street" },
          detail: {
            fa: "التهاب بالا و سایتوکاین‌ها نیز برعکس، از طریق مغز باعث «رفتار بیماری» (خلق پایین، خستگی و انزوا) می‌شوند.",
            en: "Conversely, inflammatory cytokines signal the brain to induce 'sickness behavior'—fatigue, low mood, and social withdrawal.",
          },
        },
      ],
      vocab: ["Psychoneuroimmunology", "HPA Axis", "Cortisol", "Vagus Nerve", "Cytokine"],
    },
    {
      id: "med-im-15",
      difficulty: "senior",
      tags: ["NTDs", "Global Health"],
      question: {
        fa: "«بیماری‌های گرمسیری مغفول‌مانده» (NTDs) چرا با وجود درگیر کردن بیش از یک میلیارد نفر، بودجهٔ پژوهشی بسیار کمتری می‌گیرند؟",
        en: "Why do Neglected Tropical Diseases affect over a billion people yet receive a tiny fraction of global pharma R&D?",
      },
      quickAnswer: {
        fa: "این ۲۰ بیماری (مثل لیشمانیوز، شاگاس، دنگ و شیستوزومیازیس) عمدتاً جمعیت‌های کم‌درآمد مناطق گرمسیری را درگیر می‌کنند؛ نبود بازار تجاری سودآور باعث شکاف پژوهشی شده، در حالی که با بهبود آب سالم، کنترل ناقلین (پشه‌ها) و داروهای ارزان پیشگیرانه بار DALY عظیمی قابل حذف است.",
        en: "These ~20 conditions (leishmaniasis, Chagas, dengue, schistosomiasis) primarily affect low-income tropical populations. Weak commercial profit incentives starved R&D, even though clean water, vector control, and low-cost preventive medicines can eliminate massive DALY burdens.",
      },
      steps: [
        {
          title: { fa: "نقش تعیین‌کننده‌های اجتماعی سلامت", en: "Rooted in social determinants" },
          detail: {
            fa: "فاضلاب، مسکن مناسب و کنترل پشه‌ها اغلب از گران‌ترین داروهای بیمارستانی در کاهش شیوع NTDs مؤثرترند.",
            en: "Sanitation, housing, and vector control often outperform hospital care in slashing NTD prevalence.",
          },
        },
        {
          title: { fa: "تغییر جغرافیا با گرمایش زمین", en: "Shifting borders under climate change" },
          detail: {
            fa: "گسترش جغرافیایی پشه‌های Aedes باعث شده تب دنگ و چیکونگونیا به عرض‌های جغرافیایی جدید در اروپا و آمریکا نیز برسند.",
            en: "Warming climates are expanding Aedes mosquito habitats, pushing dengue and chikungunya into temperate zones.",
          },
        },
      ],
      vocab: ["Neglected Tropical Diseases", "Vector-Borne Disease", "Social Determinants of Health", "DALY / QALY"],
    },
  ],
};
