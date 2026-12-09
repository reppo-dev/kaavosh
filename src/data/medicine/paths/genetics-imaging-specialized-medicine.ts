import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Medicine Learning Path 8/8: Genetics, Imaging & Rare/Precision/Extreme Medicine.
 * Consumed by: src/data/medicine/paths/index.ts & /domains/medicine/paths/[slug].
 */
export const geneticsImagingSpecializedMedicinePath: LearningPath = {
  slug: "genetics-imaging-specialized-medicine",
  icon: "dna",
  accent: "violet",
  title: {
    fa: "ژنتیک، تصویربرداری پزشکی و حوزه‌های تخصصی و کمترشناخته‌شده",
    en: "Genetics, Medical Imaging & Specialized/Extreme Medicine",
  },
  tagline: {
    fa: "از X-Ray، CT و MRI تا DNA، اپی‌ژنتیک، CRISPR، بیوپسی مایع، طب فضایی، غواصی، کوهستان و بیماری‌های نادر",
    en: "From CT & MRI to DNA, epigenetics, CRISPR, liquid biopsy, space/dive/mountain medicine & orphan diseases",
  },
  description: {
    fa: "کاوشی شگفت‌انگیز در فناوری‌های تشخیصی مدرن، پزشکی دقیق ژنتیکی و شاخه‌های خاص پزشکی که کمتر در کتاب‌های عمومی توضیح داده می‌شوند — از ویرایش ژن و ارگانوئیدها تا فیزیولوژی انسان در فضا، اعماق دریا و قله‌های بلند.",
    en: "Explore modern imaging, genomic medicine, and fascinating lesser-known subspecialties—from CRISPR, organoids, and liquid biopsies to aviation, diving, high-altitude, and tropical medicine.",
  },
  level: "all",
  totalDuration: { fa: "۴ تا ۶ هفته", en: "4–6 weeks" },
  roles: [
    { fa: "کاوشگر پزشکی مدرن و فناوری زیستی", en: "Biotech & Precision-Medicine Explorer" },
    { fa: "دانشجوی ژنتیک و علوم زیستی", en: "Genetics / Bioengineering Student" },
    { fa: "کوهنورد، غواص و علاقه‌مند طب محیط‌های خاص", en: "Extreme-Environment Enthusiast" },
  ],
  stages: [
    {
      id: "spec-imaging-toolkit",
      title: { fa: "جعبه ابزار تصویربرداری: X-Ray، CT، MRI، سونوگرافی، PET و DEXA", en: "Medical Imaging Toolkit: X-Ray, CT, MRI, Ultrasound, PET & DEXA" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "هر دستگاه چه فیزیکی دارد، کدام‌یک پرتو یونیزان دارد و کدام ندارد، مادهٔ حاجب دقیقاً چه می‌کند و چه زمانی بیوپسی حرف آخر را می‌زند.",
        en: "Compare ionizing vs radiation-free imaging modalities, understand contrast dyes, and see why histopathology biopsy stays the definitive word.",
      },
      topics: ["X-Ray", "CT Scan", "MRI", "Ultrasound", "PET Scan", "DEXA Scan", "Biopsy"],
      skills: [
        { fa: "تشخیص علت انتخاب MRI به‌جای CT یا سونوگرافی در سناریوهای مختلف", en: "Explain why clinicians pick ultrasound, CT, MRI, or PET for different organs" },
      ],
      resources: [
        { title: { fa: "RadiologyInfo.org — راهنمای تصویربرداری برای بیماران", en: "RadiologyInfo.org — Imaging Modalities Guide" }, url: "https://www.radiologyinfo.org/en", type: "docs" },
      ],
      visual: "diagnostic-matrix",
    },
    {
      id: "spec-genetics-epigenetics",
      title: { fa: "DNA، ژن، کروموزوم، توارث غالب/مغلوب و اپی‌ژنتیک", en: "DNA, Inheritance Patterns, Epigenetics & Polygenic Scores" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "فهم زبان مشاورهٔ ژنتیک: ناقل سالم یعنی چه، چرا امتیاز خطر چندژنی سرنوشت قطعی نیست و اپی‌ژنتیک و تلومرها چه نقشی در سلامت دارند.",
        en: "Understand carrier status, dominant vs recessive inheritance, epigenetic gene switching, telomeres, and probabilistic polygenic risk scores.",
      },
      topics: ["DNA & Double Helix", "Autosomal Dominant vs Recessive", "Carrier", "Epigenetics", "Polygenic Risk Score"],
      skills: [
        { fa: "خوانش آگاهانهٔ مفاهیم تست‌های ژنتیکی و تفکیک خطر نسبی از سرنوشت قطعی", en: "Interpret genetic risk concepts without falling for genetic determinism" },
      ],
      resources: [
        { title: { fa: "مؤسسهٔ ملی تحقیقات ژنوم انسان (NHGRI — NIH)", en: "NHGRI (NIH) — Genetics Fact Sheets" }, url: "https://www.genome.gov/about-genomics/fact-sheets", type: "docs" },
      ],
      visual: "none",
    },
    {
      id: "spec-crispr-precision",
      title: { fa: "پزشکی دقیق: CRISPR-Cas9، ژن‌درمانی، بیوپسی مایع و ارگانوئید", en: "Precision Medicine: CRISPR, Gene Therapy, Liquid Biopsy & Organoids" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "از ویرایش ژن و پیوند عضو بین‌گونه‌ای (زنوترانسپلنت) تا ردیابی DNA تومور در خون و پرورش مینی‌اندام‌های آزمایشگاهی برای انتخاب داروی شخصی.",
        en: "Dive into CRISPR editing, ctDNA liquid biopsies, patient-derived organoids, CAR-T living drugs, and CRISPR xenotransplantation.",
      },
      topics: ["CRISPR-Cas9", "Gene Therapy", "Liquid Biopsy", "Organoid", "Xenotransplantation"],
      skills: [
        { fa: "توضیح مکانیسم پایهٔ CRISPR و تفاوت بیوپسی مایع با بیوپسی بافتی سنتی", en: "Explain how CRISPR edits DNA and how liquid biopsy complements tissue biopsy" },
      ],
      resources: [
        { title: { fa: "MedlinePlus Genetics — راهنمای ژن‌درمانی و ویرایش ژن", en: "MedlinePlus Genetics — Gene Therapy & Editing" }, url: "https://medlineplus.gov/genetics/understanding/therapy/", type: "docs" },
      ],
      visual: "clinical-trial-funnel",
    },
    {
      id: "spec-extreme-environments",
      title: { fa: "پزشکی محیط‌های خاص: ارتفاع، غواصی، هوانوردی و فضا", en: "Extreme-Environment Medicine: Altitude, Diving, Aviation & Space" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "در ارتفاع ۴۰۰۰ متر، عمق ۳۰ متر دریا، شتاب ۷G جت جنگنده یا بی‌وزنی ایستگاه فضایی دقیقاً چه بلایی سر اکسیژن، نیتروژن، خون و استخوان انسان می‌آید؟",
        en: "Discover how high altitude (AMS), scuba depth (decompression sickness), hyperbaric oxygen, pilot G-LOC, and spaceflight osteopenia challenge human physiology.",
      },
      topics: ["Acute Mountain Sickness (AMS)", "Decompression Sickness", "Hyperbaric Oxygen Therapy", "G-LOC", "Spaceflight Osteopenia"],
      skills: [
        { fa: "شناخت قواعد ایمنی صعود به ارتفاع و غواصی و کاربردهای علمی اکسیژن پرفشار", en: "Understand acclimatization rules, scuba safety stops, and evidence-based HBOT" },
      ],
      resources: [
        { title: { fa: "برنامهٔ پژوهش انسان ناسا (طب فضایی)", en: "NASA Human Research Program — Human Body in Space" }, url: "https://www.nasa.gov/humans-in-space/the-human-body-in-space/", type: "docs" },
      ],
      visual: "oxygen-hemoglobin",
    },
    {
      id: "spec-orphan-tropical-ethics",
      title: { fa: "بیماری‌های نادر، پریون‌ها، بیماری‌های گرمسیری مغفول و سلامت جهانی", en: "Orphan Diseases, Prions, Neglected Tropical Diseases & Global Health" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "آشنایی با دنیای شگفت‌انگیز بیماری‌های نادر، پروتئین‌های پریونی، بیماری‌های منتقله توسط ناقل (مثل سالک و دنگی) و نقش عوامل اجتماعی سلامت و مراقبت تسکینی.",
        en: "Explore rare orphan conditions, infectious misfolded prions, vector-borne neglected tropical diseases, and global social determinants of health.",
      },
      topics: ["Orphan Disease", "Prion", "Neglected Tropical Diseases", "Vector-Borne Disease", "Palliative Care"],
      skills: [
        { fa: "درک گسترهٔ جهانی بیماری‌های نادر و گرمسیری و تفکیک مراقبت تسکینی از هاسپیس", en: "Appreciate global rare/tropical health challenges and distinguish palliative care from hospice" },
      ],
      resources: [
        { title: { fa: "سازمان جهانی بهداشت — بیماری‌های گرمسیری مغفول (NTDs)", en: "WHO — Neglected Tropical Diseases" }, url: "https://www.who.int/health-topics/neglected-tropical-diseases", type: "docs" },
      ],
      visual: "none",
    },
  ],
};
