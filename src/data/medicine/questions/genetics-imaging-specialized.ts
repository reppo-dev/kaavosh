import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Medicine Questions Track 8/8: Genetics, Imaging & Specialized Medicine (15 Qs: 5/5/5).
 * Consumed by: src/data/medicine/questions/index.ts & /domains/medicine/questions/genetics-imaging-specialized.
 */
export const geneticsImagingSpecializedTrack: InterviewField = {
  slug: "genetics-imaging-specialized",
  title: {
    fa: "ژنتیک، تصویربرداری پزشکی و مرزهای تخصصی",
    en: "Genetics, Medical Imaging & Specialized Frontiers",
  },
  description: {
    fa: "۱۵ پرسش واقعی دربارهٔ MRI در برابر CT، بیوپسی، CRISPR-Cas9، اپی‌ژنتیک، امتیاز پلی‌ژنیک، بیماری‌های نادر و پیوند بیگانه.",
    en: "15 real-world questions on MRI vs CT vs PET, biopsy, CRISPR-Cas9, epigenetics, polygenic risk scores, orphan diseases, and xenotransplantation.",
  },
  icon: "dna",
  accent: "violet",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "med-gi-01",
      difficulty: "junior",
      tags: ["CT vs MRI", "Imaging"],
      question: {
        fa: "تفاوت کاربردی `CT Scan`، `MRI` و `Ultrasound` چیست و چرا پزشک برای هر عضو یکی را انتخاب می‌کند؟",
        en: "How do CT scans, MRI, and Ultrasound differ, and why does a clinician pick one over the others?",
      },
      quickAnswer: {
        fa: "سی‌تی‌اسکن با اشعهٔ X بسیار سریع (چند ثانیه) است و برای اورژانس، خونریزی مغزی، ریه و استخوان عالی است؛ MRI بدون اشعه با میدان مغناطیسی، بافت نرم (مغز، رباط‌ها، دیسک کمر) را با وضوح خارق‌العاده نشان می‌دهد؛ و سونوگرافی بی‌اشعه و زنده برای بارداری، کبد، کیسهٔ صفرا و جریان خون رگ‌ها ایده‌آل است.",
        en: "CT uses rapid X-rays (seconds) ideal for trauma, lung tissue, bone, and acute brain bleeds; MRI uses radiation-free magnets for exquisite soft-tissue detail (brain, ligaments, spinal discs); Ultrasound offers real-time radiation-free imaging for pregnancy, gallbladder, and blood flow.",
      },
      steps: [
        {
          title: { fa: "چه زمانی مادهٔ حاجب (Contrast) تزریق می‌شود؟", en: "Why contrast agents are used" },
          detail: {
            fa: "مادهٔ حاجب رگ‌ها و بافت‌های پرخون (مثل التهاب یا تومور) را در تصویر روشن می‌کند تا از بافت اطراف متمایز شوند.",
            en: "Contrast agents highlight vessels and hypervascular inflammation or tumors so boundaries stand out sharply.",
          },
        },
        {
          title: { fa: "ایمنی فلز در MRI و اشعه در CT", en: "Key safety checks" },
          detail: {
            fa: "پیش از MRI بررسی ایمپلنت‌های فلزی یا پیس‌میکر حیاتی است؛ و در CT همیشه دوز اشعه با منفعت تشخیصی سنجیده می‌شود.",
            en: "MRI requires screening for metallic implants or pacemakers, while CT weighs ionizing radiation against diagnostic necessity.",
          },
        },
      ],
      vocab: ["CT Scan", "MRI", "Ultrasound", "X-Ray (Radiography)", "Contrast Agent"],
    },
    {
      id: "med-gi-02",
      difficulty: "junior",
      tags: ["Biopsy", "Benign vs Malignant"],
      question: {
        fa: "تفاوت تودهٔ «خوش‌خیم» (Benign) و «بدخیم» (Malignant) چیست و چرا تنها راه تشخیص قطعی، «بیوپسی» است؟",
        en: "What separates a benign tumor from a malignant one, and why is a biopsy the only definitive way to tell?",
      },
      quickAnswer: {
        fa: "تودهٔ خوش‌خیم رشد محدود و محصور دارد و به بافت‌های دور دست‌اندازی (متاستاز) نمی‌کند؛ تودهٔ بدخیم (سرطانی) به بافت اطراف تهاجم می‌کند و می‌تواند از راه خون یا لنف به اندام‌های دیگر برود. تصویربرداری فقط «شکل و سایه» را می‌بیند، اما بیوپسی و هیستوپاتولوژی خود سلول‌ها را زیر میکروسکوپ بررسی می‌کند.",
        en: "Benign growths remain localized and do not spread (metastasize), whereas malignant tumors invade nearby tissue and can spread via blood or lymph. Scans show only shadows and shapes; biopsy with histopathology examines the actual cells under a microscope.",
      },
      steps: [
        {
          title: { fa: "بیوپسی فقط بله/خیر نیست", en: "Biopsy guides personalized therapy" },
          detail: {
            fa: "نمونهٔ بیوپسی نوع دقیق سلول، درجهٔ تهاجمی بودن و گیرنده‌های مولکولی آن را مشخص می‌کند تا درمان هدفمند انتخاب شود.",
            en: "Pathology identifies exact cell subtype, grade, and molecular receptors to pick targeted medications.",
          },
        },
        {
          title: { fa: "آیا بیوپسی باعث پخش شدن سرطان می‌شود؟", en: "Debunking the biopsy-spread myth" },
          detail: {
            fa: "با تکنیک‌های استاندارد سوزنی مدرن، خطر پخش شدن سرطان در بیوپسی عملاً ناچیز است و تأخیر در تشخیص بسیار خطرناک‌تر است.",
            en: "With modern needle techniques, seeding risk is negligible—delaying an accurate diagnosis is far more dangerous.",
          },
        },
      ],
      vocab: ["Biopsy", "Histopathology", "Benign vs Malignant", "Metastasis"],
    },
    {
      id: "med-gi-03",
      difficulty: "junior",
      tags: ["DNA", "Gene", "Mutation"],
      question: {
        fa: "رابطهٔ «DNA»، «ژن» و «کروموزوم» چیست و آیا هر «جهش ژنتیکی» (Mutation) به معنی بیماری است؟",
        en: "How do DNA, genes, and chromosomes fit together, and does every genetic mutation cause disease?",
      },
      quickAnswer: {
        fa: "DNA الفبای شیمیایی دستورالعمل حیات است، هر ژن یک دستورپخت مشخص برای ساخت پروتئین است، و کروموزوم‌ها ۴۶ کتاب قطور (۲۳ جفت) حاوی این ژن‌ها هستند. بیشتر جهش‌ها کاملاً بی‌اثر و خنثی‌اند (واریانت‌های عادی انسانی)، برخی مفیدند و فقط بخش کوچکی باعث بیماری می‌شوند.",
        en: "DNA is the chemical alphabet, a gene is a single protein recipe, and chromosomes are the 46 volumes (23 pairs) organizing those recipes. Most mutations are completely harmless neutral variants; only a small subset disrupt protein function.",
      },
      steps: [
        {
          title: { fa: "جهش ارثی در برابر جهش اکتسابی (سوماتیک)", en: "Inherited vs acquired (somatic) mutations" },
          detail: {
            fa: "جهش ارثی در همهٔ سلول‌های بدن از والدین رسیده، اما بیشتر سرطان‌ها ناشی از جهش‌های اکتسابی در طول زندگی در یک بافت خاص (بر اثر سن، دود، UV) هستند.",
            en: "Germline mutations are inherited in every cell, whereas most cancers arise from somatic mutations accumulated in one tissue over a lifetime.",
          },
        },
        {
          title: { fa: "از DNA تا پروتئین", en: "DNA → mRNA → Protein" },
          detail: {
            fa: "نسخهٔ کپی ژن به صورت mRNA از هسته بیرون می‌آید تا ریبوزوم پروتئین مورد نظر را بسازد.",
            en: "Genes are transcribed into messenger RNA (mRNA) so cellular ribosomes can build the encoded protein.",
          },
        },
      ],
      vocab: ["DNA & Double Helix", "Gene", "Chromosome", "Mutation", "mRNA"],
    },
    {
      id: "med-gi-04",
      difficulty: "junior",
      tags: ["Colonoscopy", "Endoscopy"],
      question: {
        fa: "چرا «کولونوسکوپی» هم یک آزمایش غربالگری است و هم یک اقدام «پیشگیرانهٔ واقعی» علیه سرطان روده؟",
        en: "Why is colonoscopy uniquely both a screening test and an actual cancer-prevention procedure?",
      },
      quickAnswer: {
        fa: "برخلاف بسیاری از تست‌ها که فقط بیماری موجود را کشف می‌کنند، پزشک در کولونوسکوپی پولیپ‌های پیش‌سرطانی کوچک را که معمولاً ۱۰ سال زمان می‌برند تا بدخیم شوند، در همان لحظه می‌بیند و برمی‌دارد—یعنی سرطان قبل از تولد حذف می‌شود!",
        en: "Unlike scans that only detect existing cancer, colonoscopy lets the gastroenterologist spot and remove tiny precancerous polyps on the spot—preventing cancer years before it could ever turn malignant.",
      },
      steps: [
        {
          title: { fa: "تفاوت آندوسکوپی و کولونوسکوپی", en: "Upper vs lower scope" },
          detail: {
            fa: "آندوسکوپی فوقانی مری، معده و دوازدهه را می‌بیند؛ کولونوسکوپی کل رودهٔ بزرگ را با دوربین انعطاف‌پذیر بررسی می‌کند.",
            en: "Upper endoscopy examines esophagus and stomach; colonoscopy inspects the entire large intestine.",
          },
        },
        {
          title: { fa: "گزینه‌های غیرتهاجمی مکمل", en: "Non-invasive screening alternatives" },
          detail: {
            fa: "برای افراد با ریسک متوسط، تست سالانهٔ خون مخفی مدفوع (FIT) نیز گزینهٔ غربالگری معتبر است و در صورت مثبت شدن با کولونوسکوپی پیگیری می‌شود.",
            en: "Annual stool FIT tests are also effective for average-risk adults, followed by colonoscopy if positive.",
          },
        },
      ],
      vocab: ["Colonoscopy", "Endoscopy", "Screening vs Diagnostic Test", "Preventive Medicine"],
    },
    {
      id: "med-gi-05",
      difficulty: "junior",
      tags: ["DEXA", "Mammography"],
      question: {
        fa: "اسکن `DEXA` دقیقاً چه چیزی را می‌سنجد و چه تفاوتی با عکس رادیولوژی ساده استخوان دارد؟",
        en: "What does a DEXA scan measure, and why can't a regular X-ray detect early osteoporosis?",
      },
      quickAnswer: {
        fa: "اسکن DEXA با دو پرتو اشعهٔ X بسیار کم‌دوز (کمتر از تابش یک پرواز کوتاه) تراکم معدنی استخوان (BMD) در ستون فقرات و لگن را به‌دقت اندازه‌گیری کرده و به‌صورت `T-Score` گزارش می‌کند؛ در حالی که رادیولوژی ساده تا زمانی که ۳۰ تا ۴۰٪ تودهٔ استخوان از دست نرفته باشد، پوکی را نشان نمی‌دهد.",
        en: "DEXA uses two ultra-low-dose X-ray beams to precisely quantify bone mineral density (BMD) at the hip and spine as a T-score—whereas standard X-rays miss osteoporosis until 30–40% of bone mass is already gone.",
      },
      steps: [
        {
          title: { fa: "خواندن سادهٔ T-Score", en: "Interpreting T-scores" },
          detail: {
            fa: "عدد بالاتر از ۱- طبیعی، بین ۱- تا ۲٫۵- استئوپنی (کاهش تراکم)، و ۲٫۵- یا کمتر به معنی پوکی استخوان است.",
            en: "Above -1.0 is normal, -1.0 to -2.5 is osteopenia, and -2.5 or lower defines osteoporosis.",
          },
        },
        {
          title: { fa: "سنجش ترکیب بدن هم هست", en: "Also measures lean vs fat mass" },
          detail: {
            fa: "اسکن کل بدن DEXA همچنین استاندارد دقیق سنجش تودهٔ عضلانی و چربی احشایی در پزشکی ورزشی است.",
            en: "Whole-body DEXA is also a gold-standard tool for measuring lean muscle mass and visceral fat.",
          },
        },
      ],
      vocab: ["DEXA Scan", "X-Ray (Radiography)", "Spaceflight Osteopenia", "Preventive Medicine"],
    },

    /* ── Mid (5) ── */
    {
      id: "med-gi-06",
      difficulty: "mid",
      tags: ["Dominant vs Recessive", "Carrier"],
      question: {
        fa: "تفاوت وراثت «اتوزومال غالب» و «مغلوب» چیست و «ناقل سالم» (Carrier) در تالاسمی یا فیبروز کیستیک چه معنایی دارد؟",
        en: "How do autosomal dominant and recessive inheritance differ, and what does being a healthy 'carrier' mean?",
      },
      quickAnswer: {
        fa: "برای هر ژن دو نسخه داریم (یکی از مادر، یکی از پدر): در بیماری غالب (مثل هانتینگتون)، یک نسخهٔ معیوب برای بروز بیماری کافی است (شانس انتقال ۵۰٪)؛ اما در بیماری مغلوب (مثل تالاسمی ماژور)، فرد باید هر دو نسخه را معیوب بگیرد و کسی که فقط یک نسخه دارد «ناقل سالم» (Carrier) است.",
        en: "You inherit two copies of each autosomal gene. In dominant conditions, one altered copy causes disease (50% transmission chance). In recessive conditions (like thalassemia major or cystic fibrosis), both copies must be altered—someone with one copy is a healthy carrier.",
      },
      steps: [
        {
          title: { fa: "قانون ۲۵٪ دو ناقل سالم", en: "The 25% rule for two carriers" },
          detail: {
            fa: "اگر هر دو والد ناقل سالم یک ژن مغلوب باشند، در هر بارداری ۲۵٪ احتمال فرزند مبتلا، ۵۰٪ ناقل سالم و ۲۵٪ کاملاً بدون ژن معیوب وجود دارد.",
            en: "When both parents are carriers, each pregnancy carries a 25% chance of an affected child, 50% carrier, and 25% unaffected.",
          },
        },
        {
          title: { fa: "چرا مشاورهٔ ژنتیک پیش از ازدواج مؤثر است؟", en: "Value of carrier screening" },
          detail: {
            fa: "آزمایش‌های سادهٔ غربالگری ناقلی (مانند تالاسمی) به زوج‌ها آگاهی و گزینه‌های پزشکی دقیق پیش از بارداری می‌دهد.",
            en: "Carrier screening empowers couples with clear probabilities and reproductive options before pregnancy.",
          },
        },
      ],
      vocab: ["Autosomal Dominant vs Recessive", "Carrier", "Gene", "Chromosome"],
    },
    {
      id: "med-gi-07",
      difficulty: "mid",
      tags: ["Epigenetics", "Environment"],
      question: {
        fa: "«اپی‌ژنتیک» (Epigenetics) چگونه توضیح می‌دهد دو دوقلوی همسان با DNA صددرصد یکسان ممکن است بیماری‌های کاملاً متفاوتی بگیرند؟",
        en: "How does epigenetics explain why identical twins with 100% identical DNA can develop completely different diseases?",
      },
      quickAnswer: {
        fa: "اپی‌ژنتیک برچسب‌های شیمیایی (مانند متیلاسیون) روی DNA است که بدون تغییر دادن حروف ژن‌ها، مثل کلید دیمر تعیین می‌کنند کدام ژن «روشن» و کدام ژن «خاموش» بماند. تغذیه، سیگار، استرس، ورزش و خواب در طول عمر این برچسب‌ها را در دو دوقلو متفاوت چیدمان می‌کنند.",
        en: "Epigenetics consists of chemical tags (like methylation) layered atop DNA that act as dimmer switches—turning genes up or down without changing the DNA sequence. Smoking, diet, stress, sleep, and exercise diverge these switches over identical twins' lives.",
      },
      steps: [
        {
          title: { fa: "همهٔ سلول‌های شما یک DNA دارند!", en: "Same genome, 200+ cell types" },
          detail: {
            fa: "نورون مغز و سلول کبد شما دقیقاً یک DNA دارند؛ این اپی‌ژنتیک است که ژن‌های کبد را در مغز خاموش نگه می‌دارد.",
            en: "Your liver cell and brain neuron hold the exact same genome—epigenetic switches define their distinct identities.",
          },
        },
        {
          title: { fa: "ژنتیک تفنگ را پر می‌کند، محیط ماشه را می‌کشد", en: "Genes load the gun, environment pulls the trigger" },
          detail: {
            fa: "در بیشتر بیماری‌های مزمن (دیابت نوع ۲، بیماری قلبی)، سبک زندگی بخش بزرگی از بیان ژن‌ها را جهت می‌دهد.",
            en: "For common chronic conditions, lifestyle shapes gene expression far more than fatalistic myths suggest.",
          },
        },
      ],
      vocab: ["Epigenetics", "DNA & Double Helix", "Gene", "Mutation"],
    },
    {
      id: "med-gi-08",
      difficulty: "mid",
      tags: ["PET Scan", "Oncology"],
      question: {
        fa: "اسکن `PET` چگونه با کمک یک قند رادیواکتیو بی‌خطر، فعالیت متابولیک سرطان یا مغز را در تصویر «روشن» می‌کند؟",
        en: "How does a PET scan use a trace radioactive sugar to light up tumors or brain metabolism?",
      },
      quickAnswer: {
        fa: "سلول‌های سرطانی تهاجمی (و بافت‌های شدیداً ملتهب) با سرعت بسیار بالا گلوکز مصرف می‌کنند؛ در PET مقدار ناچیزی گلوکز نشان‌دار (`FDG`) تزریق می‌شود و دوربین نقاطی را که قند را با ولع می‌بلعند روشن می‌کند—و معمولاً همراه با CT (`PET-CT`) مکان دقیق آناتومیک آن‌ها را نشان می‌دهد.",
        en: "Rapidly dividing cancer cells (and intense inflammation) consume glucose aggressively. PET injects a tiny dose of radiolabeled sugar (FDG) and maps where cells gobble it up—usually fused with CT (PET-CT) to pinpoint exact anatomy.",
      },
      steps: [
        {
          title: { fa: "روشن شدن ≠ همیشه سرطان", en: "Bright spots aren't always cancer" },
          detail: {
            fa: "مغز سالم، قلب، عفونت‌های فعال و حتی چربی قهوه‌ای در هوای سرد هم در PET روشن می‌شوند؛ به همین دلیل تفسیر متخصص طب هسته‌ای حیاتی است.",
            en: "Healthy brain, heart, active infections, and healing tissue also light up—requiring expert nuclear-medicine reading.",
          },
        },
        {
          title: { fa: "کاربرد طلایی در مرحله‌بندی و پاسخ به درمان", en: "Staging and tracking response" },
          detail: {
            fa: "PET-CT نشان می‌دهد آیا تومور متاستاز داده یا شیمی‌درمانی توانسته فعالیت متابولیک آن را خاموش کند.",
            en: "PET-CT excels at detecting metastasis and checking whether therapy has shut down tumor metabolism.",
          },
        },
      ],
      vocab: ["PET Scan", "CT Scan", "Metastasis", "Metabolism"],
    },
    {
      id: "med-gi-09",
      difficulty: "mid",
      tags: ["CRISPR", "Gene Therapy"],
      question: {
        fa: "فناوری `CRISPR-Cas9` چطور کار می‌کند و تفاوت آن با «ژن‌درمانی» کلاسیک چیست؟",
        en: "How does CRISPR-Cas9 edit genes, and how does it differ from traditional gene therapy?",
      },
      quickAnswer: {
        fa: "ژن‌درمانی کلاسیک معمولاً یک نسخهٔ سالم از ژن را با ویروس بی‌ضرر به سلول «اضافه» می‌کند بدون آنکه ژن معیوب را دست بزند؛ اما CRISPR-Cas9 مثل قیچی مولکولیِ مجهز به GPS است که دقیقاً به آدرس معیوب DNA می‌رود و آن را ویرایش، خاموش یا اصلاح می‌کند.",
        en: "Classic gene therapy typically adds a working copy of a gene via a harmless viral vector while leaving the original untouched. CRISPR-Cas9 acts like GPS-guided molecular scissors that cut, silence, or edit the exact faulty DNA address.",
      },
      steps: [
        {
          title: { fa: "نخستین درمان تأییدشدهٔ CRISPR در انسان", en: "First approved human CRISPR therapy" },
          detail: {
            fa: "درمان تاییدشدهٔ کم‌خونی داسی‌شکل (Sickle Cell) سلول‌های بنیادی مغز استخوان بیمار را خارج کرده، با CRISPR ژن هموگلوبین جنینی را دوباره روشن می‌کند و برمی‌گرداند.",
            en: "Approved CRISPR therapy for sickle-cell disease edits the patient's own bone-marrow stem cells to reactivate protective fetal hemoglobin.",
          },
        },
        {
          title: { fa: "چالش رساندن به اندام هدف و خطای خارج از هدف", en: "Delivery and off-target safety" },
          detail: {
            fa: "دشوارترین بخش امروز، رساندن امن ابزار ویرایش به بافت‌هایی مثل مغز یا عضله و به صفر رساندن برش‌های ناخواسته (Off-target) است.",
            en: "Safe delivery to solid organs and eliminating off-target edits remain the main engineering frontiers.",
          },
        },
      ],
      vocab: ["CRISPR-Cas9", "Gene Therapy", "Bone Marrow", "Stem Cell", "Hemoglobin"],
    },
    {
      id: "med-gi-10",
      difficulty: "mid",
      tags: ["Polygenic Risk", "WGS"],
      question: {
        fa: "«امتیاز ریسک پلی‌ژنیک» (Polygenic Risk Score) چیست و چرا با تست یک ژنِ پرقدرت (مثل BRCA1) فرق دارد؟",
        en: "What is a Polygenic Risk Score, and how does it differ from testing a single high-impact gene like BRCA1?",
      },
      quickAnswer: {
        fa: "یک جهش تک‌ژنی مثل BRCA1 به‌تنهایی خطر سرطان سینه را چند برابر می‌کند؛ اما بیشتر بیماری‌های شایع (قلب، دیابت نوع ۲، فشار خون) حاصل جمع اثر بسیار ریزِ هزاران تا میلیون‌ها تفاوت ژنتیکی هستند که در یک عدد آماری (PRS) جمع بسته می‌شوند—و فقط «احتمال نسبی» می‌دهند، نه سرنوشت قطعی!",
        en: "A single high-impact mutation like BRCA1 dramatically elevates risk on its own. Most common diseases (heart disease, type 2 diabetes) reflect tiny additive nudges across thousands of variants summed into a Polygenic Risk Score—a statistical probability, never destiny.",
      },
      steps: [
        {
          title: { fa: "محدودیت مهم تنوع جمعیتی", en: "Ancestry gap limitation" },
          detail: {
            fa: "بسیاری از PRSها روی داده‌های جمعیتی اروپایی آموزش دیده‌اند و دقت آن‌ها در سایر جمعیت‌های جهان هنوز در حال بهبود است.",
            en: "Many PRS models were built primarily on European-ancestry biobanks and show lower accuracy in underrepresented populations.",
          },
        },
        {
          title: { fa: "عمل‌گرایی در برابر اضطراب ژنتیکی", en: "Lifestyle still moves the needle" },
          detail: {
            fa: "پژوهش‌ها نشان داده‌اند حتی افرادی با PRS بالای بیماری قلبی، با سبک زندگی سالم و کنترل ApoB و فشار خون، خطر خود را تا ۵۰٪ کاهش می‌دهند.",
            en: "Studies show even people in the top PRS tier for heart disease can cut their actual event risk nearly in half with healthy habits and lipid/BP control.",
          },
        },
      ],
      vocab: ["Polygenic Risk Score", "Genome Sequencing (WGS)", "Mutation", "Preventive Medicine"],
    },

    /* ── Senior (5) ── */
    {
      id: "med-gi-11",
      difficulty: "senior",
      tags: ["Orphan Disease", "Rare Medicine"],
      question: {
        fa: "چرا با اینکه هر «بیماری نادر» (Orphan Disease) جمعیت کمی دارد، در مجموع صدها میلیون نفر در جهان درگیر آن هستند و «اُدیسهٔ تشخیصی» چیست؟",
        en: "Why do rare (orphan) diseases collectively affect hundreds of millions worldwide, and what is the 'diagnostic odyssey'?",
      },
      quickAnswer: {
        fa: "تا امروز بیش از ۷٬۰۰۰ بیماری نادر (اکثراً با ریشهٔ ژنتیکی تک‌ژنی) شناسایی شده؛ پس اگرچه هرکدام نادرند، در مجموع از هر ۱۵ تا ۲۰ انسان یک نفر به یکی از آن‌ها مبتلاست. چون پزشکان عمومی ممکن است در کل عمر حرفه‌ای فقط یک مورد ببینند، بیماران به‌طور میانگین ۵ تا ۷ سال در «ادیسهٔ تشخیصی» بین متخصصان سرگردان می‌مانند.",
        en: "Over 7,000 distinct rare diseases (mostly monogenic) exist—so while each is rare individually, roughly 1 in 15–20 people worldwide lives with one. Because clinicians rarely encounter a given disorder, patients average a 5–7 year 'diagnostic odyssey' across specialists.",
      },
      steps: [
        {
          title: { fa: "نقش توالی‌یابی کل ژنوم (WGS)", en: "Whole-genome sequencing shortens the wait" },
          detail: {
            fa: "استفادهٔ زودهنگام از WGS و توالی‌یابی اگزوم در نوزادان و کودکان با علائم پیچیده، زمان تشخیص را از سال‌ها به چند هفته رسانده است.",
            en: "Early WGS and exome sequencing in complex pediatric cases have compressed years-long searches into weeks.",
          },
        },
        {
          title: { fa: "مشوق‌های داروی یتیم (Orphan Drug)", en: "Why orphan incentives exist" },
          detail: {
            fa: "قوانین بین‌المللی با مشوق‌های پژوهشی و مالی سعی کرده‌اند ساخت درمان برای جمعیت‌های چند هزار نفری را از نظر اقتصادی ممکن سازند.",
            en: "Orphan-drug policies provide R&D incentives so therapies for tiny patient groups actually get developed.",
          },
        },
      ],
      vocab: ["Orphan Disease", "Genome Sequencing (WGS)", "Gene Therapy", "Mutation"],
    },
    {
      id: "med-gi-12",
      difficulty: "senior",
      tags: ["Xenotransplantation", "CRISPR"],
      question: {
        fa: "«پیوند بیگانه» (Xenotransplantation) مثلاً کلیه یا قلب خوک مهندسی‌شده به انسان چگونه از پس‌زدن فوق‌سریع ایمنی جلوگیری می‌کند؟",
        en: "How does modern xenotransplantation (like gene-edited pig kidneys) overcome hyperacute human immune rejection?",
      },
      quickAnswer: {
        fa: "اندام حیوان عادی ظرف دقایقی توسط آنتی‌بادی‌های انسان نابود می‌شود (پس‌زدن فوق‌حاد)؛ اما دانشمندان با CRISPR چند ژن قندی سطح سلول‌های خوک (مثل Alpha-Gal) را حذف کرده و چند ژن محافظ انسانی (ضد لخته و ضد کمپلمان) را اضافه می‌کنند تا سیستم ایمنی انسان اندام را بپذیرد.",
        en: "Unmodified animal organs are destroyed within minutes by preformed human antibodies (hyperacute rejection). Using CRISPR, scientists knock out pig surface sugar genes (like alpha-gal) and insert human protective complement/coagulation genes so the recipient tolerates the graft.",
      },
      steps: [
        {
          title: { fa: "چرا خوک؟", en: "Why pigs?" },
          detail: {
            fa: "اندازه و فیزیولوژی کلیه و قلب خوک بسیار نزدیک به انسان است، و ویروس‌های نهفتهٔ ژنومی خوک (PERVs) نیز با CRISPR غیرفعال می‌شوند.",
            en: "Pig organ size and physiology closely match humans, and CRISPR also inactivates endogenous porcine retroviruses.",
          },
        },
        {
          title: { fa: "چرا این حوزه حیاتی است؟", en: "Solving the global organ shortage" },
          detail: {
            fa: "صدها هزار بیمار نارسایی کلیه و قلب در لیست انتظار پیوندند و نخستین پیوندهای کلیهٔ مهندسی‌شده در بیماران زنده گام تاریخی به سمت حل این کمبود است.",
            en: "Severe global donor-organ shortages make safe, durable xenografts one of transplant medicine's boldest breakthroughs.",
          },
        },
      ],
      vocab: ["Xenotransplantation", "CRISPR-Cas9", "Antibody (Immunoglobulin)", "Adaptive Immunity"],
    },
    {
      id: "med-gi-13",
      difficulty: "senior",
      tags: ["Stem Cells", "Regenerative"],
      question: {
        fa: "تفاوت درمان‌های معتبر «سلول بنیادی» (مثل پیوند مغز استخوان) با کلینیک‌های بدون شواهد «تزریق سلول بنیادی برای همه‌چیز» چیست؟",
        en: "How do proven stem-cell therapies (like bone-marrow transplants) differ from unproven 'stem cell cure-all' clinics?",
      },
      quickAnswer: {
        fa: "پیوند سلول‌های بنیادی خون‌ساز (برای سرطان‌های خون و برخی کم‌خونی‌ها) و پیوندهای خاص قرنیه/پوست ده‌ها سال شواهد RCT و تأییدیهٔ رسمی دارند؛ اما بسیاری از تزریق‌های تجاری گران‌قیمت برای مفاصل، آلزایمر یا جوان‌سازی فاقد کارآزمایی فاز III هستند و حتی خطر عفونت یا رشد تودهٔ ناخواسته دارند.",
        en: "Hematopoietic stem-cell transplants (for blood cancers and marrow failure) and specific corneal/skin grafts have decades of clinical proof. By contrast, commercial cash clinics offering unapproved stem-cell shots for arthritis, Alzheimer's, or anti-aging lack Phase III proof and carry infection or tumor risks.",
      },
      steps: [
        {
          title: { fa: "سلول بنیادی جادوگر نیست", en: "Stem cells need strict guidance" },
          detail: {
            fa: "سلول بنیادیِ تزریق‌شده به‌طور خودکار نمی‌داند چطور غضروف یا نورون سالم بسازد مگر اینکه در محیط و پروتکل دقیق علمی هدایت شود.",
            en: "Injected cells do not magically rebuild damaged cartilage or neurons without tightly engineered differentiation protocols.",
          },
        },
        {
          title: { fa: "نشانهٔ تشخیص کلینیک نامعتبر", en: "Red flags to spot" },
          detail: {
            fa: "وعدهٔ درمان یکسان برای ۱۰ بیماری بی‌ربط، استناد صرف به شهادت مشتریان به جای کارآزمایی منتشرشده، و درخواست هزینهٔ کلان برای «درمان آزمایشی».",
            en: "Promising one injection cures unrelated diseases, citing testimonials instead of trials, and charging huge fees for 'experimental' care.",
          },
        },
      ],
      vocab: ["Stem Cell", "Bone Marrow", "Clinical Trial Phases (I–IV)", "Evidence-Based Medicine (EBM)"],
    },
    {
      id: "med-gi-14",
      difficulty: "senior",
      tags: ["Mammography", "Dense Breasts"],
      question: {
        fa: "در ماموگرافی، چرا «بافت پستان متراکم» (Dense Breasts) هم تشخیص را سخت‌تر می‌کند و هم گاهی نیازمند تصویربرداری تکمیلی است؟",
        en: "In mammography, why does dense breast tissue both make tumors harder to spot and sometimes call for supplemental imaging?",
      },
      quickAnswer: {
        fa: "در ماموگرافی (اشعهٔ X)، بافت چربی «تیره» دیده می‌شود اما هم بافت غددی متراکم و هم توده‌های تومور هر دو «سفید» دیده می‌شوند—مثل پیدا کردن یک گلولهٔ برف در طوفان برف! علاوه بر اثر پوشانندگی، تراکم بالا به‌خودی‌خود یک عامل خطر ملایم مستقل است.",
        en: "On X-ray mammograms, fat looks dark while both dense fibroglandular tissue and tumors look white—like spotting a snowball in a snowstorm. Dense tissue both masks lesions and carries a modestly higher independent baseline risk.",
      },
      steps: [
        {
          title: { fa: "ماموگرافی سه‌بعدی (توموسنتز) و سونو/MRI", en: "3D tomosynthesis and adjunct scans" },
          detail: {
            fa: "ماموگرافی دیجیتال سه‌بعدی لایه‌لایه تصویر می‌گیرد تا اثر هم‌پوشانی را کم کند و در افراد پرخطر با بافت بسیار متراکم، سونوگرافی یا MRI مکمل اضافه می‌شود.",
            en: "3D tomosynthesis slices through overlapping tissue, and high-risk women with extreme density may add ultrasound or MRI.",
          },
        },
        {
          title: { fa: "موازنه با مثبت کاذب", en: "Balancing sensitivity against false positives" },
          detail: {
            fa: "تصویربرداری اضافه حساسیت را بالا می‌برد اما تعداد بیوپسی‌های خوش‌خیم را نیز بیشتر می‌کند—تصمیم آن با ارزیابی ریسک فردی انجام می‌شود.",
            en: "Supplemental imaging raises sensitivity but also increases benign biopsies, so decisions are individualized.",
          },
        },
      ],
      vocab: ["Mammography", "MRI", "Ultrasound", "Sensitivity", "False Positive / False Negative"],
    },
    {
      id: "med-gi-15",
      difficulty: "senior",
      tags: ["Incidentaloma", "Overtesting"],
      question: {
        fa: "«اینسیدنتالوما» (Incidentaloma) در اسکن‌های MRI و CT چیست و چرا «اسکن کل بدن برای افراد سالم» اغلب دردسر بیشتری از سود می‌سازد؟",
        en: "What is an 'incidentaloma' on MRI or CT scans, and why do full-body elective scans for healthy people often cause more harm than good?",
      },
      quickAnswer: {
        fa: "اینسیدنتالوما یک یافتهٔ تصادفی و بی‌آزار (مثل کیست ریز کلیه، ندول خوش‌خیم کبد یا فتق دیسک بی‌درد) است که در بیش از ۳۰ تا ۴۰٪ افراد کاملاً سالم روی اسکن کل بدن دیده می‌شود؛ این یافته‌ها فرد را وارد آبشار پرهزینه و پراسترس تکرار اسکن، اشعه و بیوپسی‌های غیرضروری می‌کنند.",
        en: "An incidentaloma is an unexpected, usually harmless finding (tiny kidney cyst, benign liver spot, painless disc bulge) spotted in 30–40%+ of healthy adults on full-body scans—triggering costly, stressful cascades of follow-up scans and invasive biopsies.",
      },
      steps: [
        {
          title: { fa: "غیرطبیعی روی عکس ≠ علت درد", en: "Scan abnormalities don't always cause pain" },
          detail: {
            fa: "پژوهش‌ها نشان داده‌اند بیش از نیمی از افراد بالای ۴۰ سال بدون هیچ کمردردی، در MRI برآمدگی دیسک دارند—مثل «موهای سفید ستون فقرات»!",
            en: "Over half of pain-free adults over 40 show disc bulges on lumbar MRI—essentially 'gray hair of the spine.'",
          },
        },
        {
          title: { fa: "پزشکی هوشمند = تست هدفمند", en: "Targeted testing beats shotgun scanning" },
          detail: {
            fa: "تصویربرداری وقتی بهترین کارایی را دارد که به یک پرسش بالینی مشخص یا غربالگری ثابت‌شده پاسخ دهد.",
            en: "Imaging delivers its highest value when answering a clear clinical question or proven screening guideline.",
          },
        },
      ],
      vocab: ["MRI", "CT Scan", "Overdiagnosis", "Benign vs Malignant", "Screening vs Diagnostic Test"],
    },
  ],
};
