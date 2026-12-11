import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Music Questions Track 8/8: Mastering, LUFS, Live Sound & Music Rights (15 Qs: 5 junior, 5 mid, 5 senior).
 * Consumed by: src/data/music/questions/index.ts
 */
export const masteringLiveRightsQuestions: InterviewField = {
  slug: "mastering-lufs-live-music-rights",
  title: {
    fa: "مسترینگ، LUFS، صدابرداری زنده و حقوق نشر موسیقی",
    en: "Mastering, LUFS, Live Sound & Music Rights",
  },
  description: {
    fa: "مسترینگ و لیمیتر، ترو پیک، نرمال‌سازی استریمینگ (LUFS)، پردازش Mid/Side، سیستم PA و مهار فیدبک، و حقوق مستر و پابلیشینگ.",
    en: "Mastering & limiting, True Peak, streaming LUFS normalization, Mid/Side, PA systems & feedback control, and master vs publishing rights.",
  },
  icon: "disc-3",
  accent: "emerald",
  questions: [
    {
      id: "mus-ms-01",
      difficulty: "junior",
      tags: ["Mastering", "Limiter", "Headroom"],
      question: {
        fa: "تفاوت دقیق «میکس (Mixing)» و «مسترینگ (Mastering)» چیست و چه فایلی باید تحویل مهندس مسترینگ بدهیم؟",
        en: "What is the exact difference between Mixing and Mastering, and how should you export a mix for mastering?",
      },
      quickAnswer: {
        fa: "میکس یعنی توازن‌سازی بین ده‌ها ترکِ یک آهنگ؛ مسترینگ آخرین مرحلهٔ کنترل کیفیت، هم‌ترازی تونال و بلندی صدا بین کل آهنگ‌های یک آلبوم، ترجمه روی همهٔ اسپیکرها و آماده‌سازی فرمت‌های انتشار است. فایل میکس را با فرمت WAV (24-bit) بدون لیمیتر روی مستر و با ۳ تا ۶ dB هِدروم تحویل بده.",
        en: "Mixing balances individual tracks inside a song; Mastering applies final tonal polish, album cohesion, loudness, and release formatting across the finished stereo file. Deliver a 24-bit WAV with no brickwall limiter and 3–6 dB of headroom.",
      },
      steps: [
        {
          title: { fa: "مسترینگ معجزه‌گر میکس بد نیست", en: "Mastering polishes—it cannot un-bake a broken mix" },
          detail: {
            fa: "اگر وکال در میکس بیش‌ازحد گُم است یا کیک بی‌جان است، آن را در مرحلهٔ میکس اصلاح کن؛ در فایل استریوی نهایی هر دستکاری روی همهٔ سازها اثر می‌گذارد.",
            en: "Fix buried vocals or weak kicks in the mix—once bounced to stereo, every master tweak affects all instruments together.",
          },
        },
      ],
      visual: "stereo-field-lufs-mastering",
      vocab: ["Mastering", "Limiter", "Headroom", "Bit Depth"],
    },
    {
      id: "mus-ms-02",
      difficulty: "junior",
      tags: ["LUFS", "Loudness Normalization", "Loudness War"],
      question: {
        fa: "واحد «LUFS» چیست و چرا پلتفرم‌هایی مثل اسپاتیفای و اپل موزیک آهنگ‌های بیش‌ازحد فشرده را خودکار کم می‌کنند؟",
        en: "What is LUFS, and why do Spotify and Apple Music automatically turn down hyper-compressed masters?",
      },
      quickAnswer: {
        fa: "LUFS معیار سنجش «بلندی ادراکیِ گوش انسان» (نه صرفاً قلهٔ دیجیتال) است. پلتفرم‌ها برای پایان دادن به «جنگ بلندی صدا (Loudness War)» همهٔ آهنگ‌ها را روی هدف یکسانی (حدود ‎-14 تا ‎-16 LUFS) نرمال می‌کنند؛ پس اگر آهنگی را تا ‎-6 LUFS له کرده باشی، اسپاتیفای ۸ dB صدایش را کم می‌کند و نتیجه از یک مستر دینامیک، خفه‌تر و بی‌جان‌تر شنیده می‌شود!",
        en: "LUFS measures human-perceived loudness rather than raw peaks. Streaming platforms normalize tracks around -14 to -16 LUFS to end the Loudness War—so a crushed -6 LUFS master gets turned down 8 dB and ends up sounding flatter and smaller than a punchy dynamic master.",
      },
      steps: [
        {
          title: { fa: "بلندی هدف را از روی سبک بسنج، نه یک عدد مطلق", en: "Target loudness by genre, not blindly -14 LUFS" },
          detail: {
            fa: "اگرچه نرمال‌سازی حدود ‎-14 LUFS است، بسیاری از آهنگ‌های پاپ/EDM تجاری برای بافت و تراکم دلخواه در حدود ‎-9 تا ‎-11 LUFS مستر می‌شوند—اما بدون دیستورشن و له کردن پانچ.",
            en: "Many commercial pop and EDM tracks still sit around -9 to -11 LUFS for dense character, while jazz and acoustic pieces shine around -14 LUFS.",
          },
        },
      ],
      visual: "stereo-field-lufs-mastering",
      vocab: ["LUFS", "Loudness Normalization", "Loudness War", "Dynamic Range"],
    },
    {
      id: "mus-ms-03",
      difficulty: "junior",
      tags: ["PA System", "FOH (Front of House)", "Stage Monitor"],
      question: {
        fa: "در کنسرت زنده، تفاوت «سیستم PA / FOH» با «مانیتور صحنه (Stage Monitor / IEM)» چیست؟",
        en: "At a live concert, what is the difference between the FOH PA system and Stage Monitors / IEMs?",
      },
      quickAnswer: {
        fa: "سیستم PA (Public Address) که توسط مهندس FOH (روبه‌روی صحنه) کنترل می‌شود، صدای میکس‌شده را برای تماشاگران پخش می‌کند؛ در حالی که مانیتورهای زمین (Wedge) یا ایرمانیتورهای داخل گوش (IEM) میکس‌های اختصاصی هر نوازنده را می‌سازند تا خواننده و بند صدای خودشان را دقیق بشنوند.",
        en: "The PA system mixed from Front of House (FOH) projects the audience’s balanced mix, while Stage Monitors (floor wedges) or In-Ear Monitors (IEMs) deliver custom mixes so each performer hears themselves clearly on stage.",
      },
      steps: [
        {
          title: { fa: "چرا IEMها کیفیت صدای سالن را هم بهتر می‌کنند؟", en: "Why IEMs also clean up the audience mix" },
          detail: {
            fa: "حذف بلندگوهای پرسر‌و‌صدای روی صحنه، نشت صدا به میکروفن خواننده (Stage Bleed) و ریسک سوت فیدبک را به‌شدت کاهش می‌دهد.",
            en: "Replacing loud floor wedges with IEMs dramatically cuts stage volume, mic bleed, and feedback risk.",
          },
        },
      ],
      visual: "eq-frequency-spectrum",
      vocab: ["PA System", "FOH (Front of House)", "Stage Monitor", "In-Ear Monitor (IEM)"],
    },
    {
      id: "mus-ms-04",
      difficulty: "junior",
      tags: ["Audio Feedback", "Cardioid", "Stage Monitor"],
      question: {
        fa: "سوت گوش‌خراش «فیدبک (Audio Feedback)» در کنسرت چرا رخ می‌دهد و سه واکنش فوری برای قطعش چیست؟",
        en: "Why does piercing Audio Feedback happen on stage, and what are the three fastest ways to stop it?",
      },
      quickAnswer: {
        fa: "وقتی صدای خروجی اسپیکر دوباره وارد میکروفن شود و با همان فرکانس دوباره تقویت گردد، یک حلقهٔ تشدید بی‌نهایت (سوت) می‌سازد. واکنش فوری: ۱) کم‌کردن گِین یا فیدر آن کانال؛ ۲) قرار دادن نقطهٔ کورِ پشتِ میکروفن کاردیوئید دقیقاً رو به مانیتور؛ ۳) برش باریک همان فرکانسِ سوت‌زن با EQ.",
        en: "Feedback occurs when speaker output re-enters a microphone in an endless amplification loop. Stop it by: 1) pulling that channel’s gain/fader down; 2) aiming the dead rear null of a cardioid mic at the wedge; 3) notching the ringing frequency with a narrow EQ cut.",
      },
      steps: [
        {
          title: { fa: "هیچ‌وقت سر میکروفن را با کف دست نپوشان!", en: "Never cup the microphone grille" },
          detail: {
            fa: "گرفتن دور توری میکروفن کاردیوئید الگوی جهت‌داری‌اش را نابود کرده و آن را به میکروفن همه‌جهته تبدیل می‌کند که بلافاصله فیدبک می‌زند.",
            en: "Cupping the capsule destroys a cardioid mic’s rear rejection, turning it omnidirectional and triggering instant feedback.",
          },
        },
      ],
      visual: "eq-frequency-spectrum",
      vocab: ["Audio Feedback", "Cardioid", "Stage Monitor", "Ringing Out"],
    },
    {
      id: "mus-ms-05",
      difficulty: "junior",
      tags: ["Master Recording", "Publishing Rights", "Split Sheet"],
      question: {
        fa: "دو کپی‌رایتِ کاملاً جداگانه در هر آهنگ تجاری چیست و چرا «اسپلیت شیت (Split Sheet)» را همان روز استودیو امضا می‌کنند؟",
        en: "What are the two completely separate copyrights inside every released song, and why must you sign a Split Sheet in the studio?",
      },
      quickAnswer: {
        fa: "هر آهنگ دو حق مالکیت دارد: ۱) حقِ «ترکیب و ترانه (Publishing / Composition)» متعلق به آهنگساز و ترانه‌سرا؛ ۲) حقِ «فایل ضبط‌شده (Master Recording)» متعلق به سرمایه‌گذار، ناشر یا هنرمندی که هزینهٔ ضبط را داده. اسپلیت شیت همان روز درصد دقیق هر همکار را مکتوب می‌کند تا پس از هیت شدن آهنگ، دعوای حقوقی و مسدود شدن درآمد پیش نیاید.",
        en: "Every song holds two copyrights: 1) Publishing (underlying melody & lyrics owned by songwriters) and 2) the Master Recording (the specific audio recording owned by the artist/label). Signing a Split Sheet immediately prevents frozen royalties if the song blows up.",
      },
      steps: [
        {
          title: { fa: "تکلیف آهنگساز در برابر پرودیوسر بیت", en: "Agree on songwriting + master points upfront" },
          detail: {
            fa: "معمولاً ۵۰٪ سهم پابلیشینگ به ترانه و ملودی و ۵۰٪ به موسیقی/بیت می‌رسد، ولی در اسپلیت شیت هر توافق شفاف دیگری هم قابل ثبت است.",
            en: "Splits are often 50/50 between lyrics/topline and beat/music, but any mutually agreed percentages work once written and signed.",
          },
        },
      ],
      visual: "circle-of-fifths-harmony",
      vocab: ["Master Recording", "Publishing Rights", "Split Sheet", "Music Distributor"],
    },
    {
      id: "mus-ms-06",
      difficulty: "mid",
      tags: ["True Peak (dBTP)", "Limiter", "Clipping"],
      question: {
        fa: "«ترو پیک (True Peak / dBTP)» چیست و چرا سقف لیمیتر مسترینگ را روی ‎-1.0 dBTP می‌گذاریم نه 0.0 dBFS؟",
        en: "What is True Peak (dBTP), and why do mastering engineers set limiter ceilings to -1.0 dBTP instead of 0.0 dBFS?",
      },
      quickAnswer: {
        fa: "قله‌های واقعیِ موجِ پیوستهٔ آنالوگ می‌توانند «بینِ» دو نمونهٔ دیجیتال (Inter-Sample Peaks) از 0 dBFS بالاتر بزنند! وقتی فایل WAV به فرمت فشردهٔ AAC یا Ogg استریمینگ تبدیل می‌شود، این قله‌های بین‌نمونه‌ای باعث تق‌تق و دیستورشن می‌شوند. گذاشتن سقف روی ‎-1.0 dBTP (با Oversampling) این کلیپ پنهان را کاملاً حذف می‌کند.",
        en: "The reconstructed analog wave between two digital samples (Inter-Sample Peaks) can overshoot 0 dBFS—causing harsh clipping once Spotify/Apple encode your WAV to AAC/Ogg. A -1.0 dBTP True Peak ceiling eliminates codec distortion.",
      },
      steps: [
        {
          title: { fa: "روش Oversampling در لیمیتر", en: "Enable 4x Oversampling on the final limiter" },
          detail: {
            fa: "فعال‌کردن Oversampling باعث می‌شود لیمیتر ۴ برابر دقیق‌تر بین نمونه‌ها را ببیند و قله‌های پنهان را پیش از خروجی مهار کند.",
            en: "4x oversampling lets the limiter detect and catch inter-sample overshoots cleanly before encoding.",
          },
        },
      ],
      visual: "stereo-field-lufs-mastering",
      vocab: ["True Peak (dBTP)", "Limiter", "Clipping", "LUFS"],
    },
    {
      id: "mus-ms-07",
      difficulty: "mid",
      tags: ["Mid/Side Processing", "Stereo Width", "Mono Compatibility"],
      question: {
        fa: "«پردازش Mid/Side (M/S)» در مسترینگ چیست و دو کاربرد طلایی آن کدام‌اند؟",
        en: "What is Mid/Side (M/S) processing in mastering, and what are its two most powerful uses?",
      },
      quickAnswer: {
        fa: "تبدیل سیگنال چپ/راست به دو کانال: Mid (اطلاعات مشترک و مرکزی: کیک، بیس، وکال) و Side (تفاوت چپ و راست: عرض استریو و ریورب). کاربرد ۱: برش فرکانس‌های زیر ۱۰۰–۱۲۰ Hz فقط از کانال Side (Elliptical EQ) تا ساب‌بیس کاملاً متمرکز و مونو شود. کاربرد ۲: افزودن +۱ dB هوای بالای ۱۰ kHz روی Side برای عریض‌تر کردن میکس بدون تیز کردن وکال مرکزی.",
        en: "M/S splits audio into Mid (center sum: kick, bass, vocal) and Side (L−R stereo difference). Two golden uses: high-passing the Side channel below ~110 Hz to anchor sub-bass dead mono, and adding a gentle +1 dB high shelf on the Sides for air without harshing the center vocal.",
      },
      steps: [
        {
          title: { fa: "در زیاد کردن Side افراط نکن", en: "Never boost Side volume excessively" },
          detail: {
            fa: "بالا بردن شدید ولوم Side مرکز آهنگ (کیک و خواننده) را ضعیف می‌کند و در پخش مونو باعث افت شدید انرژی می‌شود.",
            en: "Over-boosting Side gain hollows out the center vocal and kick and causes dramatic level drops on mono playback.",
          },
        },
      ],
      visual: "stereo-field-lufs-mastering",
      vocab: ["Mid/Side Processing", "Stereo Width", "Mono Compatibility", "High-Pass Filter"],
    },
    {
      id: "mus-ms-08",
      difficulty: "mid",
      tags: ["Dithering", "Bit Depth", "Mastering"],
      question: {
        fa: "«دیترینگ (Dithering)» چیست، چه زمانی دقیقاً باید روشن شود و چه زمانی نباید به آن دست زد؟",
        en: "What is Dithering, exactly when must you apply it, and when should you leave it off?",
      },
      quickAnswer: {
        fa: "دیترینگ افزودن یک لایهٔ فوق‌العاده ظریف و نامحسوس از نویز تصادفی در آخرین لحظهٔ کاهش Bit Depth (مثلاً از ۲۴ بیت به ۱۶ بیت برای CD) است تا از دیستورشنِ دندانه‌دارِ خطای کوانتیزاسیون در محوشدن‌های آرام (Fade-out) جلوگیری کند. فقط «یک بار» و صرفاً هنگام کاهش Bit Depth آن را روشن کن؛ در خروجی ۲۴ بیتی لازم نیست.",
        en: "Dithering adds ultra-quiet shaped noise at the final step when reducing Bit Depth (e.g., 24-bit to 16-bit CD) to replace harsh quantization distortion during quiet fade-outs with smooth, inaudible hiss. Apply it once—only when lowering bit depth.",
      },
      steps: [
        {
          title: { fa: "هرگز روی فایل ۲۴ بیتی پیش از مستر دیتر نزن", en: "Never dither mixes sent to a mastering engineer" },
          detail: {
            fa: "دیترینگ تکراری در مراحل میانی فقط کف نویز را بی‌دلیل بالا می‌برد؛ همیشه آخرین پلاگین زنجیرهٔ مستر نهایی است.",
            en: "Repeated dithering stacks noise unnecessarily—keep it strictly as the last process on the final lower-bit-depth export.",
          },
        },
      ],
      visual: "audio-compression-dynamics",
      vocab: ["Dithering", "Bit Depth", "Mastering", "Dynamic Range"],
    },
    {
      id: "mus-ms-09",
      difficulty: "mid",
      tags: ["Soundcheck", "Line Check", "Ringing Out", "DI Box"],
      question: {
        fa: "تفاوت «Line Check»، «Ringing Out» و «Soundcheck» پیش از اجرای زنده چیست و ترتیب درست اجرای آن‌ها کدام است؟",
        en: "How do Line Check, Ringing Out, and Soundcheck differ before a live show, and in what exact order do they happen?",
      },
      quickAnswer: {
        fa: "۱) Line Check (تست کابل‌ها، DI Box و رسیدن سیگنال سالم هر میکروفن به کنسول بدون حضور کل بند)؛ ۲) Ringing Out (بالا بردن آرام ولوم مانیتورها تا مرز فیدبک و برش باریک ۳–۵ فرکانس سوت‌زن با اکولایزر گرافیکی پیش از ورود خواننده)؛ ۳) Soundcheck (اجرای واقعی بند روی صحنه برای تنظیم گِین، میکس سالن و میکس مانیتورها).",
        en: "1) Line Check verifies every mic, cable, and DI box reaches the right mixer channel; 2) Ringing Out gently pushes stage wedges to feedback and notches the top 3–5 ringing frequencies before performers arrive; 3) Soundcheck balances the full band live for both FOH and monitors.",
      },
      steps: [
        {
          title: { fa: "در فستیوال‌های سریع فقط Line Check داری!", en: "Festivals often give you a Line Check only" },
          detail: {
            fa: "اگر بین دو بند فقط ۱۵ دقیقه وقت تعویض صحنه باشد، ذخیره کردن صحنهٔ دیجیتال (Scene) و لیبل‌گذاری شفاف کابل‌ها نجات‌بخش است.",
            en: "With 15-minute festival changeovers, pre-built digital console scenes and clear channel patch lists are lifesavers.",
          },
        },
      ],
      visual: "eq-frequency-spectrum",
      vocab: ["Line Check", "Ringing Out", "Soundcheck", "DI Box"],
    },
    {
      id: "mus-ms-10",
      difficulty: "mid",
      tags: ["PRO (Performing Rights Org)", "Sync Licensing", "Mechanical Royalty"],
      question: {
        fa: "تفاوت درآمد «حق اجرا (PRO)»، «حق مکانیکی (Mechanical)» و «سینک لایسنسینگ (Sync)» در صنعت موسیقی چیست؟",
        en: "What is the difference between PRO performance royalties, Mechanical royalties, and Sync licensing fees?",
      },
      quickAnswer: {
        fa: "۱) حق اجرا (توسط نهادهایی مثل ASCAP/BMI/PRS): هر بار آهنگ در رادیو، کنسرت، تلویزیون، کافه یا استریم پخش عمومی شود. ۲) حق مکانیکی: هر بار نسخه‌ای کپی، دانلود یا استریم تعاملی شود. ۳) سینک (Sync): مجوز جفت‌کردن آهنگ با تصویر (فیلم، سریال، تبلیغ، بازی ویدیویی) که هم مستر و هم پابلیشینگ باید توافق کنند و معمولاً بالاترین پرداخت یکجا را دارد.",
        en: "1) Performance royalties (collected by PROs like ASCAP/BMI) pay for public broadcasts, live venues, and streams; 2) Mechanicals pay for reproductions, downloads, and interactive streams; 3) Sync licenses pair music with film, TV, ads, or games—requiring clearance of both Master and Publishing for lucrative upfront fees.",
      },
      steps: [
        {
          title: { fa: "کد ISRC و فایل Instrumental را آماده نگه دار", en: "Keep ISRC metadata and Instrumental stems ready" },
          detail: {
            fa: "مدیران موسیقی فیلم (Music Supervisors) اغلب چند ساعت قبل از ددلاین، نسخهٔ بی‌کلام (Instrumental) و تایید مالکیت ۱۰۰٪ (One-Stop) می‌خواهند.",
            en: "Music supervisors often ask on tight deadlines for clean Instrumental mixes and quick one-stop clearance.",
          },
        },
      ],
      visual: "circle-of-fifths-harmony",
      vocab: ["PRO (Performing Rights Org)", "Sync Licensing", "Mechanical Royalty", "ISRC Code"],
    },
    {
      id: "mus-ms-11",
      difficulty: "senior",
      tags: ["Crest Factor", "Multiband Compression", "Mastering"],
      question: {
        fa: "«ضریب تاج (Crest Factor)» در مسترینگ چه چیزی را آشکار می‌کند و چرا دو آهنگ با LUFS یکسان یکی کوبنده و دیگری خسته به نظر می‌رسد؟",
        en: "What does Crest Factor reveal during mastering, and why can two tracks at identical LUFS feel punchy vs fatiguing?",
      },
      quickAnswer: {
        fa: "Crest Factor اختلاف بین قله‌های لحظه‌ای (Peak) و میانگین بلندی (RMS) است. آهنگِ بیش‌ازحد فشرده (Crest Factor زیر ۵–۶ dB) شبیه یک آجر بی‌تنفس است و گوش را ظرف یک دقیقه خسته می‌کند؛ اما حفظ Crest Factor سالم (حدود ۸–۱۱ dB در پاپ/راک و ۱۲+ dB در آکوستیک) با کمک Multiband Compression ظریف و کلیپینگ کنترل‌شده، کوبندگی و حیات ضرب را زنده نگه می‌دارد.",
        en: "Crest Factor is the gap between short-term peaks and average RMS loudness. Crushing it below 5–6 dB turns the waveform into a fatiguing brick; preserving ~8–11 dB (or 12+ dB for acoustic) via subtle multiband control keeps transients alive at the exact same LUFS.",
      },
      steps: [
        {
          title: { fa: "با Meterهای PLR / Dynamic Range چک کن", en: "Watch Peak-to-Loudness Ratio (PLR) meters" },
          detail: {
            fa: "اگر هنگام بالا بردن لیمیتر دیدی اسنیر عقب رفت و سنج‌ها پاشیدند، یعنی از حد طبیعی میکست عبور کرده‌ای—برگرد و میکس ساب‌بیس را تمیز کن.",
            en: "The moment the snare loses snap and cymbals hiss under the limiter, back off—excess sub-bass in the mix is usually eating your loudness ceiling.",
          },
        },
      ],
      visual: "stereo-field-lufs-mastering",
      vocab: ["Crest Factor", "Multiband Compression", "LUFS", "Limiter"],
    },
    {
      id: "mus-ms-12",
      difficulty: "senior",
      tags: ["Linear-Phase EQ", "Parametric EQ", "Mastering"],
      question: {
        fa: "تفاوت «Linear-Phase EQ» با اکولایزر عادی (Minimum-Phase) چیست و چه زمانی استفاده از Linear-Phase اشتباه است؟",
        en: "How does a Linear-Phase EQ differ from a standard Minimum-Phase EQ, and when does Linear-Phase actually hurt the sound?",
      },
      quickAnswer: {
        fa: "اکولایزر عادی در نقاط برش کمی تغییر فاز ایجاد می‌کند ولی تاخیر و «پیش‌زنگ (Pre-Ringing)» ندارد. Linear-Phase EQ فاز تمام فرکانس‌ها را هم‌زمان نگه می‌دارد (عالی برای پردازش موازی، مسترینگ ظریف و کراس‌اوورها)، اما در برش‌های عمیق و تیز روی فرکانس‌های بم باعث ایجاد پژواکِ قبل از ضربه (Pre-Ringing) می‌شود که پانچ کیک را شُل می‌کند!",
        en: "Minimum-Phase EQ introduces slight phase shift with zero pre-ringing; Linear-Phase keeps all frequencies phase-aligned (ideal for parallel buses and gentle mastering shelves), yet steep low-end cuts create audible Pre-Ringing smears right before kick transients.",
      },
      steps: [
        {
          title: { fa: "برای کیک و پرکاشن، Minimum-Phase انتخاب کن", en: "Keep steep low cuts in Minimum-Phase" },
          detail: {
            fa: "بگذار Linear-Phase برای شیب‌های نرم و موازی کار کند و برش‌های تند زیر ۱۰۰ Hz را در حالت Minimum-Phase یا Natural-Phase انجام بده.",
            en: "Reserve Linear-Phase for gentle broad shelves or parallel splits; use Minimum-Phase for punchy low-end sculpting.",
          },
        },
      ],
      visual: "eq-frequency-spectrum",
      vocab: ["Linear-Phase EQ", "Parametric EQ", "Mastering", "Crossover"],
    },
    {
      id: "mus-ms-13",
      difficulty: "senior",
      tags: ["Subwoofer", "Crossover", "PA System"],
      question: {
        fa: "در طراحی سیستم صوتی کنسرت، «کراس‌اوور (Crossover)» چه می‌کند و «آرایهٔ ساب‌ووفر کاردیوئید (Cardioid Sub Array)» چرا ساخته می‌شود؟",
        en: "In live sound reinforcement, what does a Crossover do, and why do touring engineers deploy a Cardioid Subwoofer Array?",
      },
      quickAnswer: {
        fa: "کراس‌اوور سیگنال را در نقطهٔ مشخصی (مثلاً ۸۰–۱۰۰ Hz) تفکیک می‌کند تا ساب‌ووفر فقط بم را پخش کند و تاپ‌ها فقط میدرنج و زیر را (راندمان بالاتر و دیستورشن کمتر). چون ساب‌ووفر امواج بم را همه‌جهته پخش می‌کند، مهندسان با چرخاندن یکی از ساب‌ها به عقب و اعمال تاخیر و معکوس‌فاز (Cardioid Sub Array)، بم را روی صحنه خنثی کرده و انرژی را جلو به سمت تماشاگر می‌فرستند!",
        en: "A Crossover splits lows (<80–100 Hz) to subwoofers and mids/highs to tops for clean headroom. Because subs radiate omnidirectionally, flipping one sub backward with calculated delay and polarity inversion (Cardioid Sub Array) cancels stage mud while focusing punch onto the crowd.",
      },
      steps: [
        {
          title: { fa: "هم‌زمان‌سازی زمانی ساب و تاپ (Time Alignment)", en: "Time-align subs with main tops" },
          detail: {
            fa: "اگر ساب‌ها جلوتر از اسپیکرهای آویزان باشند، بدون اعمال چند میلی‌ثانیه Delay روی ساب‌ها، فرکانس نقطهٔ کراس‌اوور در سالن دچار افت فاز می‌شود.",
            en: "Delaying closer subs to match flown main arrays prevents a giant acoustic cancellation dip right at the crossover frequency.",
          },
        },
      ],
      visual: "stereo-field-lufs-mastering",
      vocab: ["Subwoofer", "Crossover", "PA System", "Phase Cancellation"],
    },
    {
      id: "mus-ms-14",
      difficulty: "senior",
      tags: ["ISRC Code", "DDP Image", "Stem", "Mastering"],
      question: {
        fa: "پکیج حرفه‌ایِ تحویل مسترینگ (Deliverables) برای انتشار جهانی شامل چه فایل‌ها و کدهایی است؟",
        en: "What files, stems, and embedded codes make up a complete professional mastering deliverable package?",
      },
      quickAnswer: {
        fa: "۱) مستر اصلی ۲۴-bit/48kHz (یا 96kHz) برای استریمینگ (Apple Digital Masters / Spotify)؛ ۲) نسخهٔ ۱۶-bit/44.1kHz دیترشده و ایمیج DDP (شامل ترتیب ترک‌ها، سکوت بین آهنگ‌ها و کدهای ISRC/CD-Text) برای چاپ CD؛ ۳) نسخه‌های جایگزین: Instrumental، A Cappella، TV Track (بدون وکال اصلی برای اجراهای تلویزیونی) و Clean Edit؛ ۴) در صورت نیاز Stem Mastering یا مستر جداگانهٔ وینیل.",
        en: "1) 24-bit high-res streaming masters; 2) dithered 16-bit/44.1kHz files plus a DDP image with exact track gaps and embedded ISRC/CD-Text for CD pressing; 3) alternates—Instrumental, A Cappella, TV Track, and Clean Edit; 4) dedicated Vinyl master (tamed sibilance and mono lows) if pressing records.",
      },
      steps: [
        {
          title: { fa: "کد ISRC اثر انگشت دائمی ضبط است", en: "Keep one permanent ISRC per recording" },
          detail: {
            fa: "تغییر کد ISRC هنگام تغییر توزیع‌کننده باعث از دست رفتن آمار استریم و پلی‌لیست‌های آهنگ می‌شود؛ همیشه کد اصلی را حفظ و بایگانی کن.",
            en: "Never generate a new ISRC when switching distributors—reusing the original ISRC preserves your stream counts and playlist links.",
          },
        },
      ],
      visual: "stereo-field-lufs-mastering",
      vocab: ["ISRC Code", "DDP Image", "Stem", "Music Distributor"],
    },
    {
      id: "mus-ms-15",
      difficulty: "senior",
      tags: ["Work-for-Hire", "Master Recording", "Publishing Rights"],
      question: {
        fa: "قرارداد «Work-for-Hire (کارِ سفارشی)» چه فرقی با قرارداد سهم (Royalty / Points) دارد و نوازندهٔ استودیویی یا آهنگساز فیلم باید مراقب چه بندی باشد؟",
        en: "How does a Work-for-Hire agreement differ from Royalty Points, and what clause must session players and composers watch closely?",
      },
      quickAnswer: {
        fa: "در Work-for-Hire در ازای دستمزد نقدیِ قطعی (Buyout)، تمام مالکیت قانونی اثر از همان ابتدا متعلق به کارفرماست و هیچ حق تالیف مستری در آینده نداری. با این حال، در ساخت موسیقی فیلم و سریال حتی در قرارداد Work-for-Hire، آهنگسازان حرفه‌ای معمولاً «سهم نویسنده از حق اجرای عمومی (Writer’s Share of PRO)» را برای خود حفظ می‌کنند تا از پخش‌های مکرر تلویزیونی و استریمینگ درآمد بلندمدت داشته باشند.",
        en: "Under Work-for-Hire, a flat upfront fee transfers 100% copyright ownership to the commissioner with zero future master royalties. Even so, experienced film/TV composers negotiate to retain their Writer’s Share of PRO performance royalties so broadcasts keep paying long-term.",
      },
      steps: [
        {
          title: { fa: "نوازندهٔ استودیویی در برابر هم‌آفرین ملودی", en: "Distinguish session performance from co-writing" },
          detail: {
            fa: "نوازنده‌ای که نت نوشته‌شده را می‌نوازد معمولاً Work-for-Hire است؛ اما اگر ریف اصلی یا ملودی کورس را خلق کند، باید پیش از ضبط دربارهٔ سهم پابلیشینگ توافق شود.",
            en: "Playing written parts is standard Work-for-Hire; inventing the signature hook or chorus melody warrants negotiating a publishing split beforehand.",
          },
        },
      ],
      visual: "circle-of-fifths-harmony",
      vocab: ["Work-for-Hire", "Master Recording", "Publishing Rights", "PRO (Performing Rights Org)"],
    },
  ],
};
