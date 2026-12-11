import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Music Learning Path 8/8: Mastering, Streaming Loudness, Live Sound & Music Rights (5 stages).
 * Consumed by: src/data/music/paths/index.ts
 */
export const masteringLiveReleasePath: LearningPath = {
  slug: "mastering-loudness-live-release",
  icon: "disc-3",
  accent: "emerald",
  title: {
    fa: "مسترینگ، استاندارد استریم (LUFS)، اجرای زنده و حقوق موسیقی",
    en: "Mastering, Streaming Loudness, Live Sound & Music Rights",
  },
  tagline: {
    fa: "از مسترینگ تمیز و استانداردهای اسپاتیفای تا صدابرداری بی‌فیدبک کنسرت و حفظ کامل حقوق و درآمد اثر",
    en: "Master tracks cleanly for streaming, run feedback-free live sound, and protect your copyrights and royalties",
  },
  description: {
    fa: "مسیر حرفه‌ای از لحظهٔ پایان میکس تا پخش جهانی و روی صحنه رفتن: مسترینگ M/S و لیمیتر، منطق واقعی LUFS و True Peak، معماری PA و IEM در اجرا، و نقشهٔ شفاف حقوق مستر، پابلیشینگ و سینک.",
    en: "Bridge the gap from finished mix to worldwide release and live stage: Mid/Side mastering, true LUFS/dBTP targets, live PA/IEM workflow, and master/publishing/sync royalty literacy.",
  },
  level: "all",
  totalDuration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
  roles: [
    { fa: "مهندس مسترینگ و انتشار", en: "Mastering & Release Engineer" },
    { fa: "مهندس صدای زنده (FOH)", en: "Live Sound / FOH Engineer" },
    { fa: "هنرمند و ناشر مستقل", en: "Independent Artist & Label Owner" },
  ],
  stages: [
    {
      id: "mastering-tonal-ms-balance",
      title: { fa: "زنجیرهٔ مسترینگ، EQ ظریف، پردازش M/S و چک رفرنس", en: "Mastering Chain, Subtle EQ, Mid/Side & Referencing" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "نگاه مهندس مسترینگ: تغییرات کوچک ۰.۵ تا ۱.۵ دسی‌بلی با اکولایزر، متمرکز کردن ساب‌بیس در کانال Mid، کنترل همبستگی فاز و مقایسهٔ هم‌ولوم با ترک‌های مرجع.",
        en: "Adopt a mastering mindset: surgical 0.5–1.5 dB tonal shifts, mono-centered low end via Mid/Side EQ, phase correlation checks, and level-matched referencing.",
      },
      topics: ["Mastering", "Mid/Side Processing", "Linear-Phase EQ", "Phase Correlation", "Reference Track"],
      skills: [
        { fa: "متعادل‌سازی طیف نهایی و تمیز کردن ساب‌بیس کانال Side زیر ۱۰۰ هرتز", en: "Center sub-bass with M/S EQ while preserving lush stereo highs" },
        { fa: "استفادهٔ هوشمندانه از کمپرسور چندبانده بدون از بین بردن حس میکس", en: "Apply subtle multiband control only where specific bands flare up" },
      ],
      resources: [
        { title: { fa: "راهنمای کامل مسترینگ — iZotope Mastering Guide", en: "Mastering Audio Guide — iZotope Learn" }, url: "https://www.izotope.com/en/learn/mastering.html", type: "docs" },
      ],
      visual: "eq-frequency-spectrum",
    },
    {
      id: "lufs-true-peak-limiting",
      title: { fa: "لیمیتر، بلندی LUFS، قلهٔ واقعی (dBTP) و هم‌ترازی استریم", en: "Limiting, LUFS, True Peak & Streaming Normalization" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "پایان دادن به افسانه‌های اشتباه دربارهٔ ۱۴- LUFS: چگونه بلندی رقابتی، ضریب قله (Crest Factor) زنده و سقف ۱- dBTP را برای اسپاتیفای، اپل موزیک و یوتیوب تنظیم کنید.",
        en: "Bust the '-14 LUFS myth': balance competitive loudness, healthy crest factor, -1.0 dBTP ceilings, and clean dithering for streaming and CD delivery.",
      },
      topics: ["Limiter", "LUFS", "True Peak (dBTP)", "Loudness Normalization", "Dithering"],
      skills: [
        { fa: "تنظیم لیمیتر با حفظ پانچ درام و جلوگیری از اعوجاج انکودرهای استریم", en: "Set True Peak ceilings and limiter ceilings without crushing transients" },
        { fa: "تحویل استاندارد WAV ۲۴بیتی، ۱۶بیتی دیترشده و DDP برای آلبوم", en: "Deliver verified streaming masters and error-free DDP images" },
      ],
      resources: [
        { title: { fa: "مستندات رسمی هم‌ترازی بلندی — Spotify for Artists", en: "Loudness Normalization — Spotify for Artists" }, url: "https://support.spotify.com/us/artists/article/loudness-normalization/", type: "docs" },
      ],
      visual: "stereo-field-lufs-mastering",
    },
    {
      id: "live-sound-pa-foh-monitors",
      title: { fa: "صدابرداری زنده: معماری PA، میز FOH، مانیتور صحنه و IEM", en: "Live Sound: PA Systems, FOH, Stage Wedges & IEMs" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "تفاوت دنیای استودیو با صحنهٔ زنده: تقسیم فرکانس با کراس‌اوور و ساب‌ووفر، مدیریت ساندچک و لاین‌چک، چیدمان وج‌ها و مزایای عظیم مانیتورینگ داخل گوشی (IEM).",
        en: "Master live-venue signal flow: subwoofer crossovers, fast festival line checks, disciplined soundchecks, clean stage wedges, and wireless IEM setups.",
      },
      topics: ["PA System", "FOH (Front of House)", "Stage Monitor", "In-Ear Monitor (IEM)", "Subwoofer"],
      skills: [
        { fa: "تنظیم استیج‌پلات و لیست کانال (Input List) حرفه‌ای پیش از رسیدن به سالن", en: "Write clear stage plots and channel lists that make soundchecks fly" },
        { fa: "مدیریت بالانس FOH و کاهش صدای اضافی روی صحنه برای وضوح سالن", en: "Control stage bleed and align PA crossovers for tight live clarity" },
      ],
      resources: [
        { title: { fa: "راهنمای صدابرداری زنده — Yamaha Pro Audio", en: "Live Sound Guides — Shure Audio Institute" }, url: "https://www.shure.com/en-US/performance-production/louder", type: "docs" },
      ],
      visual: "eq-frequency-spectrum",
    },
    {
      id: "feedback-control-ringing-out",
      title: { fa: "مهار فیدبک صوتی، Ringing Out و عیب‌یابی آنی روی صحنه", en: "Preventing Feedback, Ringing Out & Live Troubleshooting" },
      duration: { fa: "۱ هفته", en: "1 week" },
      summary: {
        fa: "فیزیک حلقهٔ فیدبک، زاویه‌گذاری دقیق میکروفون کاردیوید نسبت به مانیتور، شکار فرکانس‌های سوت با Ringing Out و چک‌لیست نجات در ۵ ثانیه وسط اجرا.",
        en: "Stop live howling before doors open using polar-pattern geometry, surgical ringing-out notches, and rapid mid-show fault diagnosis.",
      },
      topics: ["Audio Feedback", "Ringing Out", "Soundcheck", "Line Check", "Crossover"],
      skills: [
        { fa: "اجرای اصولی Ringing Out با ۲ تا ۳ برش باریک بدون خراب کردن صدای خواننده", en: "Ring out stage monitors cleanly with narrow EQ cuts to boost headroom" },
        { fa: "عیب‌یابی سریع قطع صدا، نویز برق (Ground Hum) و تداخل بی‌سیم روی صحنه", en: "Troubleshoot dead lines, DI ground lifts, and sudden feedback calmly" },
      ],
      resources: [
        { title: { fa: "راهنمای مهار فیدبک در صدای زنده — Sound On Sound", en: "Preventing Live Feedback — Sound On Sound" }, url: "https://www.soundonsound.com/techniques/how-prevent-feedback", type: "docs" },
      ],
      visual: "audio-compression-dynamics",
    },
    {
      id: "music-copyrights-royalties-release",
      title: { fa: "حقوق موسیقی: مستر، پابلیشینگ، PRO، اسپلیت‌شیت و سینک", en: "Music Rights: Masters, Publishing, PROs, Splits & Sync" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "نقشهٔ کامل مالکیت و درآمد موسیقی مدرن: تفکیک دو حق‌تکثیر مستر و پابلیشینگ، ثبت کد ISRC و عضویت در PRO، امضای اسپلیت‌شیت با همکاران و آماده‌سازی ترک برای Sync فیلم و بازی.",
        en: "Demystify music’s two copyrights—Master vs Publishing—plus ISRC registration, PRO & mechanical royalties, collaborator split sheets, and sync licensing readiness.",
      },
      topics: ["Master Recording", "Publishing Rights", "PRO (Performing Rights Org)", "Split Sheet", "Sync Licensing"],
      skills: [
        { fa: "ثبت صحیح متادیتا، ISRC و اسپلیت‌شیت پیش از انتشار در پخش‌کنندهٔ دیجیتال", en: "Register ISRC codes, PRO splits, and distributor metadata before release day" },
        { fa: "تفکیک قراردادهای Work-for-Hire از شراکت پابلیشینگ و آماده‌سازی استم‌های Sync", en: "Distinguish work-for-hire fees from publishing splits and prep one-stop sync files" },
      ],
      resources: [
        { title: { fa: "راهنمای رسمی حقوق و حق‌التألیف موسیقی — The MLC", en: "How Music Royalties Work — The MLC" }, url: "https://www.themlc.com/how-it-works", type: "docs" },
      ],
      visual: "stereo-field-lufs-mastering",
    },
  ],
};
