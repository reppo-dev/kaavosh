import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Design Learning Path 8/8: Architecture, Industrial Design & Vernacular Craft.
 * Consumed by: src/data/design/paths/index.ts & /domains/design/paths/[slug].
 */
export const architectureSpatialIndustrialPath: LearningPath = {
  slug: "architecture-spatial-industrial",
  icon: "ruler",
  accent: "rose",
  title: {
    fa: "معماری، طراحی صنعتی، ارگونومی و خرد اقلیمی بومی",
    en: "Architecture, Industrial Design, Ergonomics & Vernacular Craft",
  },
  tagline: {
    fa: "طراحی فضای زیست و اشیاء ملموس: پلان و مقطع، نورگیری غیرفعال، بادگیر و انگاوا تا CMF، ده اصل رامس و اقتصاد چرخه‌ای",
    en: "Shape real space and physical objects: sections, passive solar, windcatchers, CMF, Dieter Rams, and circular craft",
  },
  description: {
    fa: "از خانه‌های خشتی بادگیردار یزد و اتصالات چوبی بدون میخ ژاپن تا رادیوهای دیتر رامس، قالب‌گیری تزریقی و رابط‌های فضایی XR؛ این مسیر دیدگاه شما را به چگونگی طراحی محیط فیزیکی، نور، ماده و پایداری باز می‌کند.",
    en: "Spanning Persian windcatchers and Japanese timber joinery to Dieter Rams' hardware principles, injection-molding craft, and XR spatial interfaces—understand how physical spaces and objects are conceived and built.",
  },
  level: "intermediate",
  totalDuration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
  roles: [
    { fa: "دانشجو و علاقه‌مند معماری و طراحی داخلی", en: "Architecture & Spatial Design Learner" },
    { fa: "علاقه‌مند طراحی صنعتی و محصول فیزیکی", en: "Industrial & Hardware Product Learner" },
    { fa: "طراح محصول با دید میان‌رشته‌ای", en: "Multidisciplinary Product Designer" },
  ],
  stages: [
    {
      id: "arch-drawings-parti",
      title: { fa: "زبان معماری: پلان، مقطع، نما، مقیاس انسانی و پارتی", en: "Architectural Language: Plan, Section, Elevation & Parti" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "یادگیری خواندن و کشیدن سه ترسیم پایهٔ معماری، درک ایدهٔ مرکزی (Parti)، تنظیم گردش حرکت (سیرکولاسیون) و پیوند بنا با سایت و بافت شهری.",
        en: "Read and sketch plans, sections, and elevations fluently while organizing parti diagrams, circulation paths, and urban site context.",
      },
      topics: ["Plan, Section & Elevation", "Parti (Architectural Concept)", "Scale & Proportion", "Circulation (Architecture)", "Context & Site Analysis"],
      skills: [
        { fa: "خواندن مقطع معماری برای درک ارتفاع سقف، ورود نور و ارتباط طبقات", en: "Read architectural sections to judge ceiling volume, structure, and light" },
        { fa: "خلاصه‌سازی سازمان فضایی هر ساختمان مشهور در یک دیاگرام پارتی سه خطی", en: "Distill complex buildings into a crisp three-stroke parti diagram" },
      ],
      resources: [
        { title: { fa: "آرشیو پروژه‌ها و مقاطع معماری جهان — ArchDaily", en: "ArchDaily — Architectural Plans, Sections & Essays" }, url: "https://www.archdaily.com/", type: "docs" },
      ],
      visual: "architectural-section-light",
    },
    {
      id: "arch-climate-vernacular",
      title: { fa: "نور طبیعی، معماری اقلیمی و نبوغ بومی (بادگیر، حیاط، انگاوا)", en: "Daylighting, Passive Climate & Vernacular Wisdom" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "چگونه زاویهٔ خورشید تابستان و زمستان، پنجرهٔ کلرستوری، جرم حرارتی، حیاط مرکزی و بادگیرهای ایرانی بدون مصرف برق فضا را خنک و نورگیر نگه می‌دارند.",
        en: "Harness solar geometry, clerestory daylighting, thermal mass, Persian windcatchers, central courtyards, and Japanese engawa thresholds.",
      },
      topics: ["Daylighting", "Passive Solar Design", "Cross Ventilation", "Thermal Mass", "Clerestory Window", "Badgir (Windcatcher)", "Courtyard Architecture", "Engawa"],
      skills: [
        { fa: "تحلیل جهت خورشید و سایه‌بان در مقطع برای جلوگیری از گرمای تابستان و جذب نور زمستان", en: "Design summer shading overhangs and winter passive-solar gain in section" },
        { fa: "الهام‌گیری از معماری بومی (بادگیر، مقرنس، حیاط، کیگومی) در طراحی پایدار معاصر", en: "Translate vernacular passive-cooling lessons into modern sustainable design" },
      ],
      resources: [
        { title: { fa: "راهنمای معماری خورشیدی غیرفعال — وزارت انرژی آمریکا", en: "Passive Solar Home Design — U.S. Dept. of Energy" }, url: "https://www.energy.gov/energysaver/passive-solar-homes", type: "docs" },
      ],
      visual: "architectural-section-light",
    },
    {
      id: "ind-ergonomics-rams",
      title: { fa: "طراحی صنعتی، ارگونومی، آنتروپومتری و ده اصل دیتر رامس", en: "Industrial Design, Ergonomics & Dieter Rams' 10 Principles" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "از «فرم از عملکرد پیروی می‌کند» و مکتب باهاوس تا اندازه‌گیری بدن انسان (صدک ۵ تا ۹۵)، بازخورد لمسی و ده اصل ماندگار دیتر رامس برای طراحی اشیاء صادق و بی‌زمان.",
        en: "Connect Bauhaus and Dieter Rams' ten principles with 5th–95th percentile anthropometry and unmistakable tactile feedback.",
      },
      topics: ["Industrial Design", "Ergonomics (Human Factors)", "Anthropometry", "Form Follows Function", "Ten Principles of Good Design", "Tactile Feedback", "Bauhaus"],
      skills: [
        { fa: "ارزیابی اشیاء روزمره بر اساس ده اصل دیتر رامس و خطاهای ارگونومیک", en: "Critique everyday physical products against Rams' 10 principles and ergonomics" },
        { fa: "طراحی دستگیره‌ها، کلیدها و ابعاد بر مبنای بازهٔ آنتروپومتریک واقعی نه میانگین خیالی", en: "Size grips and reach envelopes for 5th–95th percentile human hands" },
      ],
      resources: [
        { title: { fa: "ده اصل طراحی خوب دیتر رامس — Vitsoe", en: "Dieter Rams: Ten Principles for Good Design — Vitsoe" }, url: "https://www.vitsoe.com/gb/about/good-design", type: "docs" },
      ],
      visual: "ux-laws-fitts-hick",
    },
    {
      id: "ind-cmf-manufacturing",
      title: { fa: "ماده و ساخت: CMF، قالب تزریق، زاویهٔ خروج، CAD و رندر PBR", en: "Materials & Making: CMF, Molding, Draft Angles, CAD & PBR" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "چگونه یک طرح زیبا واقعاً در کارخانه ساخته می‌شود؟ شناخت CMF، زاویهٔ خروج قالب (Draft Angle)، پخ در برابر فیلت، تلرانس ساخت و رندر فیزیکی PBR با پراکندگی زیرسطحی.",
        en: "Bridge studio sketches to factory reality: CMF palettes, injection-molding draft angles, chamfers vs fillets, manufacturing tolerances, and PBR rendering.",
      },
      topics: ["CMF (Color, Material, Finish)", "Injection Molding", "Draft Angle", "Chamfer vs Fillet", "Tolerances (Manufacturing)", "CAD & Parametric Modeling", "3D Rendering & PBR"],
      skills: [
        { fa: "تفکیک قطعات قابل تولید انبوه از مدل‌های صرفاً نمایشی بدون Draft Angle و ضخامت یکنواخت", en: "Spot manufacturability red flags like zero draft angles or uneven walls" },
        { fa: "ساخت برد CMF شامل بافت، دوام، تعمیرپذیری و احساس لمسی ماده", en: "Curate a production-ready CMF palette balancing feel, wear, and cost" },
      ],
      resources: [
        { title: { fa: "راهنمای طراحی برای قالب‌گیری تزریقی — Protolabs", en: "Design Guidelines for Injection Molding — Protolabs" }, url: "https://www.protolabs.com/resources/design-tips/designing-for-moldability-fundamental-elements/", type: "docs" },
      ],
      visual: "color-contrast-wcag",
    },
    {
      id: "arch-circular-future",
      title: { fa: "پایداری و آینده: بازکاربری، حق تعمیر، طراحی چرخه‌ای و فضای XR", en: "Circular Craft: Adaptive Reuse, Right to Repair & Spatial XR" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "پیوند خرد کهن (اتصالات چوبی کیگومی و وابی-سابی) با آیندهٔ پایدار (اقتصاد چرخه‌ای، بازکاربری بناها، حق تعمیرپذیری) و مرزهای نوین رابط‌های فضایی XR و راهیابی شهری.",
        en: "Unite ancient repairable craft (Kigumi joinery, Wabi-Sabi) with circular design, adaptive reuse, urban wayfinding, and Spatial XR interfaces.",
      },
      topics: ["Circular Design", "Right to Repair", "Adaptive Reuse", "Japanese Wood Joinery (Kigumi)", "Wayfinding & Signage", "Spatial UI (XR / VisionOS)", "Biophilic Design"],
      skills: [
        { fa: "ارزیابی چرخهٔ عمر یک محصول یا بنا برای حذف چسب‌های غیرقابل بازیافت و افزایش عمر مفید", en: "Audit products and interiors for mono-material repairability and circular reuse" },
        { fa: "طراحی نشانگرهای راهیابی (Wayfinding) و پنجره‌های فضایی هماهنگ با میدان دید انسان", en: "Apply human-scale ergonomics to both public wayfinding and spatial XR UI" },
      ],
      resources: [
        { title: { fa: "راهنمای طراحی برای اقتصاد چرخه‌ای — بنیاد الن مک‌آرتور و IDEO", en: "The Circular Design Guide — Ellen MacArthur Foundation & IDEO" }, url: "https://www.circulardesignguide.com/", type: "docs" },
      ],
      visual: "architectural-section-light",
    },
  ],
};
