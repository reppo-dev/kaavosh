import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Music Learning Path 7/8: Mixing Engineering: Balance, EQ, Compression & Depth (5 stages).
 * Consumed by: src/data/music/paths/index.ts
 */
export const mixingEqCompressionPath: LearningPath = {
  slug: "mixing-eq-compression-depth",
  icon: "sliders-horizontal",
  accent: "cyan",
  title: {
    fa: "مهندسی میکس: بالانس، اکولایزر، کمپرسور و عمق فضا",
    en: "Mixing Engineering: Balance, EQ, Dynamics & Depth",
  },
  tagline: {
    fa: "چطور ده‌ها ترک شلوغ و گِل‌آلود را به یک میکس شفاف، سه‌بعدی و پرانرژی تبدیل کنید",
    en: "Transform cluttered multi-tracks into clear, punchy, three-dimensional mixes that translate everywhere",
  },
  description: {
    fa: "روش مرحله‌به‌مرحلهٔ مهندسان میکس حرفه‌ای: ابتدا بالانس خام و پن، سپس پاک‌سازی طیف و رفع مسکینگ با EQ، کنترل پانچ با کمپرسور و سایدچین، و ساخت عمق با ریورب، دیلی و اتومیشن.",
    en: "A disciplined pro mixing system: static fader balance and panning first, subtractive EQ and unmasking, purposeful compression and sidechaining, then reverb depth and final automation.",
  },
  level: "intermediate",
  totalDuration: { fa: "۸ تا ۱۲ هفته", en: "8–12 weeks" },
  roles: [
    { fa: "مهندس میکس (Mixing Engineer)", en: "Mixing Engineer" },
    { fa: "پرودیوسر خودکفا", en: "Self-Mixing Producer" },
    { fa: "مهندس صدای پادکست و رسانه", en: "Broadcast Audio Mixer" },
  ],
  stages: [
    {
      id: "static-mix-gain-panning",
      title: { fa: "میکس ایستا: گین‌استیجینگ، بالانس فیدر و پن کردن", en: "Static Mix: Gain Staging, Fader Balance & Panning" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "۸۰ درصد کیفیت یک میکس قبل از باز کردن حتی یک پلاگین تعیین می‌شود: مرتب‌سازی باس‌ها، گین‌استیجینگ سالم، بالانس ولوم در حالت مونو و چیدمان شفاف چپ-مرکز-راست.",
        en: "Achieve 80% of a pro mix before inserting a single plugin: clean gain staging, mono volume balancing, and bold L-C-R panning decisions.",
      },
      topics: ["Gain Staging", "Panning", "Track & Bus", "Mono Compatibility", "Reference Track"],
      skills: [
        { fa: "رسیدن به میکس خام شفاف و پرانرژی فقط با فیدر ولوم و پیچ پن", en: "Build an exciting, clear static mix using only volume faders and panning" },
        { fa: "انتخاب سلسله‌مراتب واضح (چه عنصری در این لحظه ستارهٔ میکس است)", en: "Establish clear focal hierarchy so every bar has one undeniable lead element" },
      ],
      resources: [
        { title: { fa: "راهنمای جامع اصول میکس — iZotope Learn", en: "Principles of Mixing — iZotope Learn" }, url: "https://www.izotope.com/en/learn/mixing.html", type: "docs" },
      ],
      visual: "stereo-field-lufs-mastering",
    },
    {
      id: "eq-spectrum-unmasking",
      title: { fa: "نقشهٔ فرکانسی، اکولایزر کاهشی و رفع پوشش (Masking)", en: "Frequency Spectrum, Subtractive EQ & Unmasking" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "یاد می‌گیرید هر محدودهٔ طیف (ساب، پانچ، گِل ۲۰۰–۴۰۰ هرتز، حضور ۲–۵ کیلو، هوا) چه حسی دارد و چگونه با های‌پس و برش‌های هوشمند برای کیک، بیس و وکال جا باز کنید.",
        en: "Map every frequency band from sub-bass to airy sparkle, clear low-end mud with high-pass filters, and carve complementary pockets to end frequency masking.",
      },
      topics: ["EQ (Equalization)", "High-Pass Filter", "Parametric EQ", "Q Factor", "Frequency Masking"],
      skills: [
        { fa: "تشخیص و رفع گنگی (250 Hz)، صدای قوطی (500 Hz) و تیزی گوش‌خراش (3 kHz)", en: "Diagnose mud, boxiness, and harshness by ear and fix them cleanly" },
        { fa: "جدا کردن شفاف کیک از بیس و گیتار از آواز بدون نازک کردن صدا", en: "Separate kick from bass and instruments from vocals without thinning tone" },
      ],
      resources: [
        { title: { fa: "راهنمای اکولایزر و نقشهٔ فرکانس‌ها — Sound On Sound", en: "EQ Techniques & Frequency Guide — Sound On Sound" }, url: "https://www.soundonsound.com/techniques/eq-tips-tricks", type: "docs" },
      ],
      visual: "eq-frequency-spectrum",
    },
    {
      id: "compression-attack-release-glue",
      title: { fa: "تسلط واقعی بر کمپرسور: آستانه، نسبت، اتک و ریلیز", en: "Mastering Compression: Threshold, Ratio, Attack & Release" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "بالاخره «شنیدن» کمپرسور را یاد می‌گیرید: چطور اتک کند پانچ اسنیر را بیرون می‌کشد، اتک سریع آواز را به جلو می‌آورد و ریلیز هماهنگ با تمپو باعث تنفس زندهٔ میکس می‌شود.",
        en: "Train your ears to actually hear compression: slow attack for drum punch, fast attack for upfront vocals, tempo-timed release, and honest makeup gain.",
      },
      topics: ["Compressor", "Threshold", "Compression Ratio", "Attack & Release", "Makeup Gain"],
      skills: [
        { fa: "تنظیم هدفمند کمپرسور برای سه هدف متفاوت: یکنواختی، پانچ یا چسبندگی باس", en: "Dial compression purposefully for leveling, transient punch, or bus glue" },
        { fa: "استفاده از ترنزینت‌شیپر، نویزگیت و دی‌اسر برای کنترل دقیق جزئیات", en: "Pair transient shapers, gates, and de-essers cleanly in a vocal/drum chain" },
      ],
      resources: [
        { title: { fa: "آموزش شنیدن و تنظیم کمپرسور — Sound On Sound", en: "Compression Made Easy — Sound On Sound" }, url: "https://www.soundonsound.com/techniques/compression-made-easy", type: "docs" },
      ],
      visual: "audio-compression-dynamics",
    },
    {
      id: "parallel-sidechain-saturation",
      title: { fa: "کمپرشن موازی، سایدچین، سچوریشن و ترجمه در موبایل", en: "Parallel Compression, Sidechain & Analog Saturation" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "تکنیک‌های حرفه‌ایِ بزرگ‌کردن میکس بدون از دست دادن داینامیک: کمپرشن موازی روی درام و وکال، سایدچین دقیق کیک-بیس و سچوریشن گرم برای شنیده شدن بیس روی اسپیکرهای کوچک.",
        en: "Add massive weight and warmth without squashing life: New York parallel drum buses, tight kick-to-bass sidechaining, and harmonic saturation for phone translation.",
      },
      topics: ["Parallel Compression", "Sidechain Compression", "Saturation", "Transient Shaper", "De-Esser"],
      skills: [
        { fa: "ساخت درام‌باس حجیم با ترکیب سیگنال خشک و باس موازیِ فشرده", en: "Blend dry drums with a crushed parallel bus for huge stadium punch" },
        { fa: "افزودن هارمونیک‌های گرم به بیس و وکال برای حضور قوی در هر اسپیکری", en: "Use subtle tape/tube saturation so mixes translate onto earbuds and phones" },
      ],
      resources: [
        { title: { fa: "راهنمای کمپرشن موازی و سایدچین — iZotope", en: "Parallel & Sidechain Compression — iZotope" }, url: "https://www.izotope.com/en/learn/parallel-compression.html", type: "docs" },
      ],
      visual: "audio-compression-dynamics",
    },
    {
      id: "depth-reverb-delay-automation",
      title: { fa: "عمق سه‌بعدی با ریورب، دیلی، EQ افکت‌ها و اتومیشن نهایی", en: "3D Depth with Reverb, Delay, Wet EQ & Final Automation" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "ساختن بُعد جلو و عقب در میکس بدون خیس و گِل‌آلود شدن: روش Abbey Road EQ روی ریورب، تنظیم Pre-Delay، دیلی‌های تمیز و اتومیشن جمله‌به‌جملهٔ وکال برای رسیدن به حس نهایی رکورد حرفه‌ای.",
        en: "Build front-to-back depth without washing out clarity: Abbey Road reverb EQ, pre-delay separation, tempo-synced delays, and ride-the-fader vocal automation.",
      },
      topics: ["Reverb", "Delay", "Send / Return", "Automation", "Stereo Width"],
      skills: [
        { fa: "طراحی ۳ لایهٔ عمق (نزدیک، میانی، دور) با ریورب و دیلی روی Send/Return", en: "Place instruments across front, middle, and back depth planes cleanly" },
        { fa: "بستن میکس با هدروم سالم ۶- دسی‌بل و تأیید نهایی روی هدفون، اسپیکر و مونو", en: "Print a clean, dynamic mix with -6 dBFS headroom ready for mastering" },
      ],
      resources: [
        { title: { fa: "آموزش استفادهٔ حرفه‌ای از ریورب و دیلی — Sound On Sound", en: "Using Reverb Like a Pro — Sound On Sound" }, url: "https://www.soundonsound.com/techniques/using-reverb-pro", type: "docs" },
      ],
      visual: "stereo-field-lufs-mastering",
    },
  ],
};
