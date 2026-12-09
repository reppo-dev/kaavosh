import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Design Glossary Shard 2/6: Color Theory & Light (18) + UX Research & IA (18) = 36 terms.
 * Consumed by: src/data/design/glossary/index.ts
 */
export const termsColorUx: GlossaryTerm[] = [
  /* ── Color Theory & Light (18) ── */
  {
    term: "Hue, Saturation & Lightness (HSL)",
    fa: "فام، اشباع و روشنایی (HSL)",
    category: "color-theory-light",
    definition: {
      fa: "مدل شهودی توصیف رنگ: فام (Hue) نام رنگ روی چرخه (قرمز، آبی…)، اشباع (Saturation) شدت خلوص یا خاکستری‌بودن آن، و روشنایی (Lightness) میزان نزدیکی آن به سفید یا سیاه است.",
      en: "An intuitive color model splitting any shade into Hue (angle on the color wheel), Saturation (vividness vs gray), and Lightness (dark to bright).",
    },
    analogy: {
      fa: "فام طعم شربت است، اشباع غلظت آن، و روشنایی مقدار نور اتاقی که لیوان در آن قرار دارد.",
      en: "Hue is the flavor, saturation is its concentration, and lightness is how brightly the room is lit.",
    },
    inConversation: {
      fa: "«برای ساخت طیف رنگی تمیز، فام را ثابت نگه داشتیم و با اشباع و روشنایی پله‌های ۵۰ تا ۹۰۰ را ساختیم.»",
      en: "“Holding hue steady while stepping saturation and lightness creates a cohesive shade ramp.”",
    },
    related: ["OKLCH Color Space", "Tint, Shade & Tone", "Color Harmony"],
  },
  {
    term: "OKLCH Color Space",
    fa: "فضای رنگی ادراکی OKLCH",
    category: "color-theory-light",
    spotlight: "niche",
    definition: {
      fa: "مدل رنگی مدرن و «ادراکاً یکنواخت» در CSS که برخلاف HSL، دو رنگ با عدد روشنایی یکسان (مثلاً زرد و آبی) واقعاً در چشم انسان هم‌روشنایی و با کنتراست قابل‌پیش‌بینی دیده می‌شوند.",
      en: "A modern perceptually uniform CSS color space (Lightness, Chroma, Hue) where two colors sharing the same lightness truly look equally bright to human vision.",
    },
    analogy: {
      fa: "در HSL، آبی ۵۰٪ خیلی تیره و زرد ۵۰٪ کورکننده است؛ OKLCH مثل ترازوی کالیبره‌شده بر اساس چشم واقعی انسان است.",
      en: "In HSL, 50% yellow blinds you while 50% blue looks dark—OKLCH calibrates lightness to actual human eyes.",
    },
    inConversation: {
      fa: "«در Tailwind v4 پالت رنگ روی OKLCH تعریف شده تا کنتراست بین رنگ‌های مختلف سیستم طراحی قابل‌پیش‌بینی باشد.»",
      en: "“Moving our design tokens to OKLCH made WCAG contrast consistent across every accent hue.”",
    },
    related: ["Hue, Saturation & Lightness (HSL)", "Color Contrast Ratio", "Gamut (sRGB vs Display P3)"],
  },
  {
    term: "Color Harmony",
    fa: "هارمونی رنگ (مکمل، هم‌جوار و سه‌گانه)",
    category: "color-theory-light",
    definition: {
      fa: "الگوهای هندسی روی چرخهٔ رنگ (تک‌رنگ، هم‌جوار، مکمل و مکمل تفکیک‌شده) برای ترکیب رنگ‌هایی که کنار هم دلنشین، متعادل یا پرانرژی به نظر می‌رسند.",
      en: "Geometric relationships on the color wheel (monochromatic, analogous, complementary, triadic) used to pair hues that feel balanced or dynamic.",
    },
    analogy: {
      fa: "مثل آکوردهای موسیقی؛ برخی نت‌ها کنار هم آرامش می‌دهند (هم‌جوار) و برخی تنش و هیجان می‌سازند (مکمل).",
      en: "Like musical chords—analogous hues hum calmly while complements spark high-energy contrast.",
    },
    inConversation: {
      fa: "«رنگ آبی برند را با نارنجی مکملِ کم‌اشباع جفت کردیم تا دکمهٔ هشدار بدون زنندگی به چشم بیاید.»",
      en: "“Pairing brand blue with a muted complementary amber creates harmony without visual vibration.”",
    },
    related: ["60-30-10 Rule", "Hue, Saturation & Lightness (HSL)", "Warm vs Cool Colors"],
  },
  {
    term: "60-30-10 Rule",
    fa: "قانون رنگ ۶۰-۳۰-۱۰",
    category: "color-theory-light",
    definition: {
      fa: "قاعدهٔ کلاسیک تعادل رنگ در طراحی داخلی و UI: ۶۰٪ رنگ خنثی و پس‌زمینه، ۳۰٪ رنگ ثانویهٔ ساختاری، و فقط ۱۰٪ رنگ تاکیدی (Accent) برای دکمه‌ها و نکات مهم.",
      en: "A timeless proportion rule: 60% calm neutral canvas, 30% supporting surface/secondary tone, and 10% bold accent reserved for key actions.",
    },
    analogy: {
      fa: "مثل کت‌وشلوار سرمه‌ای (۶۰٪)، پیراهن سفید (۳۰٪) و کراوات زرشکی (۱۰٪)؛ اگر تمام لباس زرشکی شود ظرافت از بین می‌رود.",
      en: "Like a charcoal suit (60%), crisp shirt (30%), and one vivid tie (10%)—overusing the accent kills focus.",
    },
    inConversation: {
      fa: "«وقتی ۱۰ درصد رنگ برند فقط روی دکمهٔ اصلی و لینک فعال می‌نشیند، مسیر چشم فوراً روشن می‌شود.»",
      en: "“Disciplining the accent color to 10% made the primary CTA stand out immediately.”",
    },
    related: ["Color Harmony", "Visual Hierarchy", "Semantic Color Token"],
  },
  {
    term: "RGB vs CMYK",
    fa: "مدل نوری RGB در برابر مدل چاپی CMYK",
    category: "color-theory-light",
    definition: {
      fa: "RGB مدل افزایشی نور برای نمایشگرهاست (قرمز، سبز، آبی که با هم سفید می‌سازند) و CMYK مدل کاهشی جوهر برای چاپ است (فیروزه‌ای، سرخابی، زرد، مشکی).",
      en: "RGB is additive light emitted by screens (combining to white), while CMYK is subtractive ink on paper (cyan, magenta, yellow, black).",
    },
    analogy: {
      fa: "RGB مثل سه پروژکتور رنگی روی دیوار تاریک است؛ CMYK مثل مخلوط کردن آبرنگ روی کاغذ سفید.",
      en: "RGB mixes colored spotlights in a dark room; CMYK layers translucent inks onto white paper.",
    },
    inConversation: {
      fa: "«سبز نئونی RGB در چاپ CMYK کدر می‌شود؛ قبل از ارسال به چاپخانه حتماً خروجی CMYK و پروفایل کاغذ را چک کن.»",
      en: "“Neon RGB blues dull in CMYK print—always soft-proof before sending files to press.”",
    },
    related: ["Pantone / Spot Color", "Gamut (sRGB vs Display P3)", "Bleed, Trim & Safe Zone"],
  },
  {
    term: "Pantone / Spot Color",
    fa: "رنگ ساختگی / پنتون (Spot Color)",
    category: "color-theory-light",
    spotlight: "niche",
    definition: {
      fa: "جوهر از پیش مخلوط‌شده با کد استاندارد جهانی (مثل Pantone) که به‌جای ترکیب نقطه‌ای چهار رنگ CMYK، دقیقاً با همان فرمول روی کاغذ چاپ می‌شود تا رنگ لوگو در همهٔ چاپخانه‌های دنیا یکسان بماند.",
      en: "A pre-mixed standardized ink formula printed on its own dedicated plate—guaranteeing exact brand color consistency across printers worldwide.",
    },
    analogy: {
      fa: "CMYK مثل ترکیب کردن چهار قوطی رنگ در محل است؛ پنتون مثل سفارش دادن یک سطل رنگ کارخانه‌ای با کد دقیق.",
      en: "CMYK mixes four inks on the fly; a spot color opens one factory-calibrated can of exact pigment.",
    },
    inConversation: {
      fa: "«رنگ نارنجی اختصاصی بسته‌بندی را به‌صورت Spot Color پنتون چاپ می‌کنیم تا در تیراژهای مختلف تغییر رنگ ندهد.»",
      en: "“We print the signature packaging orange as a Pantone spot ink so every batch matches identically.”",
    },
    related: ["RGB vs CMYK", "Risograph Printing", "Brand Guidelines"],
  },
  {
    term: "Color Contrast Ratio",
    fa: "نسبت کنتراست رنگی",
    category: "color-theory-light",
    definition: {
      fa: "نسبت ریاضی روشنایی بین متن و پس‌زمینه از ۱:۱ (نامرئی) تا ۲۱:۱ (سیاه روی سفید)؛ استاندارد WCAG AA حداقل ۴.۵:۱ را برای متن عادی و ۳:۱ را برای متن درشت و آیکون‌ها الزامی می‌کند.",
      en: "The luminance ratio between foreground and background from 1:1 to 21:1—WCAG AA requires at least 4.5:1 for normal text and 3:1 for large text/UI icons.",
    },
    analogy: {
      fa: "مثل خواندن تابلوی خیابان زیر آفتاب ظهر؛ متن خاکستری روشن روی سفید روی مانیتور استودیو قشنگ است اما در خیابان ناخواناست.",
      en: "Pale gray text on white looks chic on a studio display, yet disappears completely in outdoor sunlight.",
    },
    inConversation: {
      fa: "«کنتراست متن توضیح زیرکارت ۲.۸:۱ بود؛ با تیره‌کردن رنگ به ۵.۴:۱ استاندارد WCAG AA پاس شد.»",
      en: "“Bumping muted caption gray from 2.8:1 to 5.4:1 cleared WCAG AA effortlessly.”",
    },
    related: ["WCAG (A / AA / AAA)", "OKLCH Color Space", "Color Blindness (CVD)"],
  },
  {
    term: "Simultaneous Contrast",
    fa: "کنتراست هم‌زمان",
    category: "color-theory-light",
    definition: {
      fa: "پدیدهٔ ادراکی که در آن یک رنگ واحد، بسته به رنگ پس‌زمینهٔ اطرافش، روشن‌تر، تیره‌تر یا حتی با ته‌رنگ متفاوتی در چشم دیده می‌شود.",
      en: "An optical phenomenon where the exact same color looks noticeably lighter, darker, or shifted in hue depending on the colors surrounding it.",
    },
    analogy: {
      fa: "یک مربع خاکستری روی پس‌زمینهٔ مشکی روشن به نظر می‌رسد و دقیقاً همان مربع روی پس‌زمینهٔ سفید، تیره دیده می‌شود.",
      en: "An identical mid-gray square appears pale on black and charcoal on white.",
    },
    inConversation: {
      fa: "«در تم تاریک به‌خاطر کنتراست هم‌زمان، همان رنگ آبی برند باید کمی روشن‌تر و کم‌اشباع‌تر شود تا چشم را نزند.»",
      en: "“Because of simultaneous contrast, our dark-mode brand blue needs slightly higher lightness and lower saturation.”",
    },
    related: ["Dark Mode Elevation", "Color Contrast Ratio", "Hue, Saturation & Lightness (HSL)"],
  },
  {
    term: "Warm vs Cool Colors",
    fa: "رنگ‌های گرم در برابر سرد",
    category: "color-theory-light",
    definition: {
      fa: "رنگ‌های گرم (قرمز، نارنجی، زرد) حس انرژی، نزدیکی، اشتها و فوریت القا می‌کنند و در چشم «جلوتر» می‌آیند؛ رنگ‌های سرد (آبی، سبز، بنفش) حس آرامش، اعتماد و عمق پس‌زمینه می‌سازند.",
      en: "Warm hues (red, orange, yellow) feel energetic, urgent, and advancing, while cool hues (blue, teal, violet) evoke calm, trust, and spatial depth.",
    },
    analogy: {
      fa: "نور شومینه و غروب آفتاب (گرم) در برابر سایهٔ کوهستان و دریا (سرد).",
      en: "Fireside sunset glow versus cool alpine lake water.",
    },
    inConversation: {
      fa: "«پس‌زمینهٔ کاغذی گرم‌تر به جای سفیدِ یخی باعث می‌شود مطالعهٔ طولانی دانشنامه آرامش‌بخش‌تر باشد.»",
      en: "“Shifting the canvas from sterile ice-white to a warm off-white made reading far more inviting.”",
    },
    related: ["Color Temperature (Kelvin)", "Color Harmony", "Simultaneous Contrast"],
  },
  {
    term: "Tint, Shade & Tone",
    fa: "تینت، شید و تون (مشتقات رنگ)",
    category: "color-theory-light",
    definition: {
      fa: "تینت افزودن سفید به رنگ خالص (پاستلی)، شید افزودن سیاه (تیره‌کردن)، و تون افزودن خاکستری (ملایم و پیچیده‌تر کردن رنگ) است.",
      en: "Tints add white to a pure hue, shades add black, and tones add gray to soften harshness and create sophisticated palettes.",
    },
    analogy: {
      fa: "مثل نقاشی با گواش: سفید رنگ را شیری (Tint)، سیاه آن را شبانه (Shade) و خاکستری آن را پخته و آرام (Tone) می‌کند.",
      en: "Like mixing paint: white lightens (tint), black deepens (shade), and gray matures (tone).",
    },
    inConversation: {
      fa: "«به جای استفاده از رنگ‌های ۱۰۰٪ خام، با تون‌های کمی خاکستری‌شده پالتی حرفه‌ای‌تر ساختیم.»",
      en: "“Desaturating raw primaries into subtle tones gave the UI an editorial feel.”",
    },
    related: ["Hue, Saturation & Lightness (HSL)", "Semantic Color Token", "Color Harmony"],
  },
  {
    term: "Color Temperature (Kelvin)",
    fa: "دمای رنگ (کلوین)",
    category: "color-theory-light",
    definition: {
      fa: "معیار سنجش گرمی یا سردی منابع نوری در معماری، عکاسی و نمایشگر بر حسب کلوین (K): حدود ۲۷۰۰K نور گرم شمع و خانه، ۴۰۰۰K نور اداری خنثی، و ۶۵۰۰K نور روز سرد.",
      en: "A Kelvin scale measuring light warmth in architecture, photography, and displays: ~2700K cozy warm glow, 4000K neutral workspace, 6500K cool daylight.",
    },
    analogy: {
      fa: "کافهٔ صمیمی با نور ۲۷۰۰ کلوین آرامش می‌دهد، اما بیمارستان و آتلیه با نور ۴۰۰۰–۵۰۰۰ کلوین دقت دیداری می‌سازد.",
      en: "A cozy café glows at 2700K while an operating room or studio runs crisp 5000K.",
    },
    inConversation: {
      fa: "«ترکیب نور سقفی ۶۵۰۰ کلوین با آباژور ۲۷۰۰ کلوین، فضای نشیمن را ناهمگون و خسته‌کننده می‌کند.»",
      en: "“Mixing 6500K overhead LEDs with 2700K warm lamps creates clashing light temperatures.”",
    },
    related: ["Warm vs Cool Colors", "Daylighting", "Metamerism"],
  },
  {
    term: "Gamut (sRGB vs Display P3)",
    fa: "گسترهٔ رنگی (گاموت sRGB و P3)",
    category: "color-theory-light",
    definition: {
      fa: "مجموعهٔ تمام رنگ‌هایی که یک نمایشگر یا چاپگر قادر به تولید آن است؛ Display P3 حدود ۲۵٪ رنگ‌های زنده‌تر و اشباع‌تر نسبت به استاندارد قدیمی sRGB پوشش می‌دهد.",
      en: "The total spectrum of colors a screen or printer can reproduce—modern Display P3 covers ~25% more vivid colors than legacy sRGB.",
    },
    analogy: {
      fa: "sRGB مثل جعبهٔ مدادرنگی ۲۴ رنگ است و Display P3 مثل جعبهٔ ۴۸ رنگ با قرمزها و سبزهای زنده‌تر.",
      en: "sRGB is a classic 24-crayon box; Display P3 upgrades you to a wider set of vibrant pigments.",
    },
    inConversation: {
      fa: "«با تعریف رنگ در OKLCH، نمایشگرهای P3 رنگ زنده‌تر می‌گیرند و مرورگرهای قدیمی خودکار به sRGB برمی‌گردند.»",
      en: "“Wide-gamut OKLCH colors shine on P3 screens while gracefully falling back on sRGB monitors.”",
    },
    related: ["OKLCH Color Space", "RGB vs CMYK", "Pantone / Spot Color"],
  },
  {
    term: "Semantic Color Token",
    fa: "توکن رنگی معنایی",
    category: "color-theory-light",
    definition: {
      fa: "نام‌گذاری رنگ‌ها بر اساس «نقش و کاربرد» (مثل `bg-surface`، `text-danger`، `border-subtle`) به جای نام ظاهری رنگ (`blue-500`) تا تغییر تم روشن و تاریک خودکار و بی‌خطا شود.",
      en: "Naming colors by functional intent (`bg-card`, `text-danger`, `border-line`) instead of literal hue names (`gray-200`), enabling seamless light/dark theming.",
    },
    analogy: {
      fa: "مثل نوشتن «لباس کار» به جای «پیراهن آبی»؛ اگر یونیفرم شرکت عوض شود، همهٔ دستورها همچنان درست کار می‌کنند.",
      en: "Like labeling a role 'Primary Action' instead of 'Blue 600' so rebranding or dark mode swaps cleanly.",
    },
    inConversation: {
      fa: "«چون همهٔ کارت‌ها از توکن معنایی `bg-card` استفاده می‌کنند، افزودن تم تاریک بدون دست‌زدن به تک‌تک کامپوننت‌ها انجام شد.»",
      en: "“Semantic tokens let us ship dark mode across 40 screens without editing component CSS.”",
    },
    related: ["Primitive vs Semantic Token", "Design Token", "Dark Mode Elevation"],
  },
  {
    term: "Dark Mode Elevation",
    fa: "ارتفاع و لایه‌بندی در تم تاریک",
    category: "color-theory-light",
    definition: {
      fa: "در تم روشن، سطوح بالاتر با «سایه» مشخص می‌شوند؛ اما در تم تاریک سایه به سختی دیده می‌شود، بنابراین هرچه لایه (کارت، منو، دیالوگ) به کاربر نزدیک‌تر باشد، سطح آن کمی «روشن‌تر» و با حاشیهٔ ظریف‌تر طراحی می‌شود.",
      en: "Because drop shadows barely show on dark backgrounds, dark-mode UI communicates depth by making elevated surfaces (cards, popovers, modals) progressively lighter.",
    },
    analogy: {
      fa: "مثل اشیایی که زیر نور ماه به منبع نور نزدیک‌ترند—سطوح بالاتر کمی نور بیشتری بازتاب می‌دهند.",
      en: "Like surfaces closer to an overhead light in a dim room catching slightly more glow.",
    },
    inConversation: {
      fa: "«در تم تاریک از مشکی مطلق `#000` پرهیز کردیم و سه پلهٔ خاکستری-سرمه‌ای تیره برای پس‌زمینه، کارت و مودال ساختیم.»",
      en: "“Instead of pure `#000` with invisible shadows, we stepped dark surfaces slightly lighter per elevation level.”",
    },
    related: ["Elevation & Shadow", "Simultaneous Contrast", "Semantic Color Token"],
  },
  {
    term: "Color Blindness (CVD)",
    fa: "نقص دید رنگی (کوررنگی)",
    category: "color-theory-light",
    definition: {
      fa: "تفاوت ژنتیکی در سلول‌های مخروطی چشم (شایع‌ترین آن قرمز-سبز در حدود ۱ از ۱۲ مرد) که باعث می‌شود هرگز نباید اطلاعات حیاتی (خطا، سود/زیان، نمودار) را «فقط» با رنگ منتقل کرد.",
      en: "Color Vision Deficiency (most commonly red-green, affecting ~8% of men), requiring designers never to rely on color alone without icons, labels, or patterns.",
    },
    analogy: {
      fa: "چراغ راهنمایی هم رنگ دارد (قرمز/سبز) و هم «موقعیت ثابت» (بالا/پایین) تا بدون تشخیص رنگ هم امن باشد.",
      en: "Traffic lights pair color with fixed top-to-bottom position so drivers never depend on hue alone.",
    },
    inConversation: {
      fa: "«در فرم ثبت‌نام کنار حاشیهٔ قرمز، آیکون هشدار و متن خطای شفاف گذاشتیم تا برای کاربران CVD کاملاً روشن باشد.»",
      en: "“Pairing red error borders with an explicit icon and helper message makes validation accessible for CVD.”",
    },
    related: ["Color Contrast Ratio", "WCAG (A / AA / AAA)", "Inclusive Design"],
  },
  {
    term: "Metamerism",
    fa: "متامریسم (تغییر رنگ زیر نورهای مختلف)",
    category: "color-theory-light",
    spotlight: "niche",
    definition: {
      fa: "پدیده‌ای در چاپ، مد و طراحی داخلی که در آن دو رنگ زیر یک نور (مثلاً فروشگاه) کاملاً همرنگ دیده می‌شوند اما زیر نور خورشید یا لامپ خانه کاملاً متفاوت به نظر می‌رسند.",
      en: "An optical effect in print, fashion, and CMF design where two materials match identically under one light source (store LEDs) yet clash noticeably in natural sunlight.",
    },
    analogy: {
      fa: "خرید دو تکه لباس هم‌رنگ زیر نور مغازه و دیدن این که در خیابان یکی سرمه‌ای و دیگری مشکی است!",
      en: "Buying matching pants and a jacket under mall fluorescent lights only to discover outdoors they're different shades.",
    },
    inConversation: {
      fa: "«در طراحی صنعتی (CMF)، قطعات پلاستیکی و فلزی خودرو را زیر اتاقک نور استاندارد چک می‌کنند تا دچار متامریسم نشوند.»",
      en: "“CMF engineers test painted metal and molded plastic inside D65 light booths to catch metamerism early.”",
    },
    related: ["Color Temperature (Kelvin)", "CMF (Color, Material, Finish)", "Pantone / Spot Color"],
  },
  {
    term: "Chromatic Aberration",
    fa: "انحراف رنگی (کروماتیک اَبِریشن)",
    category: "color-theory-light",
    definition: {
      fa: "خطای اپتیکی لنز دوربین که لبه‌های پرکنتراست را با حاشیهٔ نازک بنفش یا فیروزه‌ای نشان می‌دهد و گاهی به‌عمد در گرافیک و بازی برای حس سینمایی یا سایبرپانک بازسازی می‌شود.",
      en: "An optical lens artifact fringing high-contrast edges in cyan and magenta—corrected in photography, or intentionally stylized in motion graphics and games.",
    },
    analogy: {
      fa: "مثل منشور شیشه‌ای که نور سفید را در لبه‌ها اندکی به رنگین‌کمان می‌شکند.",
      en: "Like a prism slightly splitting white light into red and blue fringes around sharp edges.",
    },
    inConversation: {
      fa: "«کمی Chromatic Aberration در لحظهٔ برخورد بازی حس ضربه می‌دهد، اما روی متن UI خوانایی را نابود می‌کند.»",
      en: "“Subtle chromatic aberration works in cinema transitions, but ruins legibility on interface copy.”",
    },
    related: ["3D Rendering & PBR", "Color Contrast Ratio", "Gamut (sRGB vs Display P3)"],
  },
  {
    term: "Gradient Banding",
    fa: "پله‌پله شدن طیف رنگی (بندینگ)",
    category: "color-theory-light",
    definition: {
      fa: "ظاهر شدن نوارهای پله‌ای ناخوشایند در پس‌زمینه‌های گرادیان (به‌ویژه در رنگ‌های تیرهٔ ۸-بیتی) که طراحان با افزودن مقدار ناچیزی بافت نویز (Dithering) آن را کاملاً نرم می‌کنند.",
      en: "Visible stair-stepped stripes across smooth gradients (especially dark 8-bit tones), typically eliminated by adding subtle film grain or dithering.",
    },
    analogy: {
      fa: "مثل پله‌های یک رمپ با تعداد پلهٔ کم به جای یک سطح شیب‌دار کاملاً صیقلی.",
      en: "Like seeing individual contour lines on a map instead of a smooth mountain slope.",
    },
    inConversation: {
      fa: "«با اضافه کردن ۲ درصد نویز ظریف روی گرادیان تیره، مشکل Banding کاملاً ناپدید شد.»",
      en: "“Layering 2% fine noise dithering over the dark hero gradient completely fixed color banding.”",
    },
    related: ["Dark Mode Elevation", "OKLCH Color Space", "Gamut (sRGB vs Display P3)"],
  },

  /* ── UX Research & Info Architecture (18) ── */
  {
    term: "User Experience (UX)",
    fa: "تجربهٔ کاربری (UX)",
    category: "ux-research-ia",
    definition: {
      fa: "مجموع تمام احساسات، سهولت‌ها، اصطکاک‌ها و ارزشی که یک انسان پیش، حین و پس از تعامل با یک محصول دیجیتال یا فیزیکی تجربه می‌کند—فراتر از صرفاً ظاهر دکمه‌ها (UI).",
      en: "The holistic quality of a person's end-to-end interaction with a product or service—spanning clarity, speed, emotion, and usefulness far beyond surface aesthetics.",
    },
    analogy: {
      fa: "UI شکل قاشق و بشقاب است؛ UX کل تجربهٔ رزرو میز، طعم غذا، نور سالن و صورت‌حساب بی‌دردسر است.",
      en: "UI is the saddle, stirrups, and reins; UX is the entire feeling of riding the horse.",
    },
    inConversation: {
      fa: "«صفحهٔ پرداخت زیبا بود اما چون ۳ بار کد تایید را پاک می‌کرد، تجربهٔ کاربری افتضاح داشت.»",
      en: "“The checkout looked sleek, yet wiping the user's form on error ruined the UX.”",
    },
    related: ["User Research", "Usability Testing", "Service Blueprint"],
  },
  {
    term: "User Research",
    fa: "تحقیق کاربری",
    category: "ux-research-ia",
    definition: {
      fa: "مطالعهٔ نظام‌مند رفتارها، نیازها، محدودیت‌ها و زبان واقعی کاربران (با مصاحبه، مشاهده و داده) تا طراحی بر پایهٔ واقعیت انجام شود نه حدس و سلیقهٔ اعضای تیم.",
      en: "Systematic investigation of real users' goals, habits, language, and pain points so design decisions rest on evidence rather than internal opinions.",
    },
    analogy: {
      fa: "مثل معاینهٔ دقیق قبل از نوشتن نسخه؛ بدون شناخت مشکل واقعی، حتی زیباترین راه‌حل هم بی‌فایده است.",
      en: "Like surveying the terrain before building a bridge—beautiful engineering in the wrong spot helps nobody.",
    },
    inConversation: {
      fa: "«پنج مصاحبهٔ تحقیق کاربری نشان داد کاربران اصلاً دنبال فیلتر پیشرفته نیستند؛ دنبال مقایسهٔ دو گزینه کنار هم‌اند.»",
      en: "“Five user research interviews revealed people wanted side-by-side comparison, not more filters.”",
    },
    related: ["Contextual Inquiry", "Usability Testing", "Jobs To Be Done (JTBD)"],
  },
  {
    term: "Usability Testing",
    fa: "آزمون کاربردپذیری",
    category: "ux-research-ia",
    definition: {
      fa: "دادن یک کار واقعی به کاربر روی محصول یا پروتوتایپ و «تماشای بی‌مداخلهٔ» مسیر انجام آن تا مشخص شود دقیقاً کجا مکث می‌کند، گیج می‌شود یا شکست می‌خورد.",
      en: "Observing real users attempt realistic tasks on a prototype or live product—without coaching—to uncover friction, confusion, and broken flows.",
    },
    analogy: {
      fa: "مثل تست جاده‌ای خودرو پیش از فروش؛ روی کاغذ همه چیز عالی است اما روی آسفالت صداهای پنهان شنیده می‌شود.",
      en: "Like watching someone assemble flat-pack furniture silently to see where the instructions actually fail.",
    },
    inConversation: {
      fa: "«طبق یافتهٔ یاکوب نیلسن، تست کاربردپذیری با فقط ۵ کاربر حدود ۸۵٪ مشکلات اصلی رابط را آشکار می‌کند.»",
      en: "“Testing our prototype with just five users exposed four critical navigation bottlenecks.”",
    },
    related: ["Think-Aloud Protocol", "Task Success Rate", "Prototype"],
  },
  {
    term: "Information Architecture (IA)",
    fa: "معماری اطلاعات (IA)",
    category: "ux-research-ia",
    definition: {
      fa: "هنر و علم دسته‌بندی، برچسب‌گذاری و ساختاردهی منوها و صفحات یک سایت یا اپلیکیشن طوری که کاربر همیشه بداند کجاست و چیز مورد نظرش را کجا پیدا کند.",
      en: "The structural discipline of organizing, labeling, and connecting content so people effortlessly understand where they are and where to find what they need.",
    },
    analogy: {
      fa: "مثل چیدمان راهروها و تابلوهای یک کتابخانه یا سوپرمارکت بزرگ تا بدون پرسیدن، مستقیم سر قفسهٔ درست بروی.",
      en: "Like supermarket aisle signage—good IA lets you find olive oil in seconds without asking staff.",
    },
    inConversation: {
      fa: "«قبل از طراحی یک صفحه در Figma، اول معماری اطلاعات و درخت منوهای کاوش را روی کاغذ تثبیت کردیم.»",
      en: "“Before drawing a single screen, we validated the information architecture via tree testing.”",
    },
    related: ["Card Sorting", "Tree Testing", "Breadcrumb Navigation"],
  },
  {
    term: "User Persona",
    fa: "پرسونای کاربری",
    category: "ux-research-ia",
    definition: {
      fa: "نمایندهٔ کهن‌الگویی و مبتنی بر پژوهش از یک بخش کلیدی مخاطبان (اهداف، چالش‌ها، محدودیت زمان و سطح دانش)—نه صرفاً یک بیوگرافی خیالی با اسم و عکس استوک.",
      en: "A research-backed archetype summarizing a key user segment's goals, constraints, and behaviors—keeping teams focused on real needs rather than themselves.",
    },
    analogy: {
      fa: "مثل مانکن خیاطی که اندازهٔ واقعی مشتری روی آن ثبت شده تا لباس بر اساس بدن واقعی دوخته شود.",
      en: "Like a tailor's calibrated dress form ensuring clothes fit real shoppers rather than the designer.",
    },
    inConversation: {
      fa: "«پرسونای مبتدی مطلق ما وقت ندارد ده صفحه مقدمه بخواند؛ باید ظرف ۳۰ ثانیه معنای واژه را بفهمد.»",
      en: "“Our time-pressed beginner persona needs a 30-second plain answer before any deep technical dive.”",
    },
    related: ["Jobs To Be Done (JTBD)", "User Research", "User Journey Map"],
  },
  {
    term: "Jobs To Be Done (JTBD)",
    fa: "چارچوب «کارِ مورد نظر کاربر» (JTBD)",
    category: "ux-research-ia",
    definition: {
      fa: "دیدگاهی که می‌گوید کاربران یک محصول را صرفاً به‌خاطر ویژگی‌هایش نمی‌خرند، بلکه آن را برای انجام یک «کار و پیشرفت مشخص در زندگی» استخدام می‌کنند.",
      en: "A research framework focusing on the underlying real-world progress a person is 'hiring' a product to achieve, rather than demographic labels.",
    },
    analogy: {
      fa: "هیچ‌کس واقعاً «دریل ۶ میلی‌متری» نمی‌خواهد؛ او «یک سوراخ ۶ میلی‌متری روی دیوار برای آویزان کردن تابلو» می‌خواهد!",
      en: "People don't want a quarter-inch drill—they want a quarter-inch hole in the wall.",
    },
    inConversation: {
      fa: "«کار اصلی (JTBD) کاربر کاوش این است که پیش از جلسه یا کلاس جدید، زبان اهالی آن رشته را سریع بفهمد.»",
      en: "“The core JTBD isn't memorizing flashcards—it's walking into a new field without feeling like an outsider.”",
    },
    related: ["User Persona", "User Research", "Mental Model"],
  },
  {
    term: "User Journey Map",
    fa: "نقشهٔ سفر کاربر",
    category: "ux-research-ia",
    definition: {
      fa: "نمودار زمانیِ گام‌به‌گام از تمام نقاط تماس، کارها، افکار و فرازوفرود احساسی کاربر از لحظهٔ کشف نیاز تا رسیدن به هدف و پس از آن.",
      en: "A chronological visual timeline capturing a user's actions, touchpoints, emotions, and pain points from initial awareness through goal completion.",
    },
    analogy: {
      fa: "مثل خط داستان یک سفر از جست‌وجوی بلیط تا تحویل چمدان که دقیقاً نشان می‌دهد اضطراب مسافر در کدام ایستگاه اوج می‌گیرد.",
      en: "Like mapping an airline trip from booking to baggage claim to pinpoint where frustration spikes.",
    },
    inConversation: {
      fa: "«نقشهٔ سفر نشان داد بیشترین ریزش نه در ثبت‌نام، بلکه در مرحلهٔ انتخاب اولین مسیر رخ می‌دهد.»",
      en: "“The journey map exposed that user anxiety peaked right after signup on the blank dashboard.”",
    },
    related: ["Service Blueprint", "Onboarding Flow", "User Research"],
  },
  {
    term: "Service Blueprint",
    fa: "طرح کلان سرویس (Service Blueprint)",
    category: "ux-research-ia",
    definition: {
      fa: "نسخهٔ عمیق‌تر نقشهٔ سفر کاربر که علاوه بر آنچه مشتری می‌بیند (صحنهٔ جلو)، فرآیندهای پشت‌پردهٔ کارکنان، سیستم‌ها و سیاست‌های سازمان را هم زیر «خط دید» به آن وصل می‌کند.",
      en: "An operational map extending a User Journey below the 'line of visibility' to align frontstage user steps with backstage staff, APIs, and internal policies.",
    },
    analogy: {
      fa: "در تئاتر، نقشهٔ سفر تجربهٔ تماشاگر است؛ Service Blueprint هم‌زمان حرکات بازیگران روی صحنه و تیم نور و دکور پشت صحنه را هماهنگ می‌کند.",
      en: "In a restaurant, a journey map tracks the diner; a service blueprint connects the dining room to kitchen prep and supply deliveries.",
    },
    inConversation: {
      fa: "«تاخیر ارسال پیامک مشکل UI نبود؛ در Service Blueprint دیدیم گره در صف تایید تیم پشتیبانی پشت صحنه است.»",
      en: "“Our service blueprint revealed that slow approvals came from a manual backstage handoff, not the app UI.”",
    },
    related: ["User Journey Map", "User Experience (UX)", "Contextual Inquiry"],
  },
  {
    term: "Mental Model",
    fa: "مدل ذهنی کاربر",
    category: "ux-research-ia",
    definition: {
      fa: "تصور و انتظاری که کاربر بر اساس تجربه‌های قبلی زندگی دربارهٔ نحوهٔ کار کردن یک سیستم در ذهن خود ساخته است؛ همسویی طراحی با مدل ذهنی، یادگیری را بی‌اصطکاک می‌کند.",
      en: "What a user already believes about how a system should work based on past experiences—aligning UI with mental models slashes learning curves.",
    },
    analogy: {
      fa: "آیکون سبد خرید و پوشهٔ فایل از مدل ذهنی دنیای واقعی قرض گرفته شدند تا هیچ‌کس نیاز به راهنما نداشته باشد.",
      en: "Digital shopping carts and trash cans borrow real-world mental models so actions feel obvious.",
    },
    inConversation: {
      fa: "«مدل ذهنی تیم فنی بر پایهٔ جداول دیتابیس بود، اما مدل ذهنی کاربران بر پایهٔ پروژه‌هاست.»",
      en: "“Our navigation mirrored internal database tables instead of the customer's mental model.”",
    },
    related: ["Jakob's Law", "Affordance", "Information Architecture (IA)"],
  },
  {
    term: "Card Sorting",
    fa: "مرتب‌سازی کارت (Card Sorting)",
    category: "ux-research-ia",
    definition: {
      fa: "روش تحقیق معماری اطلاعات که در آن از کاربران خواسته می‌شود کارت‌های موضوعات سایت را به روش دلخواه خود (باز) یا در دسته‌های از پیش تعیین‌شده (بسته) گروه‌بندی کنند.",
      en: "An IA research method where participants organize topic cards into groups that make sense to them—revealing natural menu categories and labels.",
    },
    analogy: {
      fa: "مثل اینکه ۵۰ کالا را روی میز بریزی و ببینی خود مشتریان چطور آن‌ها را در قفسه‌ها می‌چینند.",
      en: "Like handing shoppers 50 grocery items and watching how they naturally group them into aisles.",
    },
    inConversation: {
      fa: "«نتیجهٔ Card Sorting نشان داد کاربران «مالیات» را زیر «مالی شخصی» جست‌وجو می‌کنند نه زیر «حقوق».»",
      en: "“Open card sorting showed users expected billing settings inside Workspace rather than Profile.”",
    },
    related: ["Information Architecture (IA)", "Tree Testing", "Mental Model"],
  },
  {
    term: "Tree Testing",
    fa: "آزمون درختی منو (Tree Testing)",
    category: "ux-research-ia",
    definition: {
      fa: "تست خالص ساختار منو بدون هیچ رنگ، آیکون یا طراحی بصری؛ کاربر فقط از روی متن شاخه‌های درخت سایت سعی می‌کند پاسخ یک وظیفه را پیدا کند.",
      en: "Evaluating a site's hierarchy stripped of all visual design—participants navigate a plain text menu tree to prove labels and structure work on their own.",
    },
    analogy: {
      fa: "مثل تست کردن فهرست مطالب یک کتاب پیش از چاپ عکس‌ها و صفحه‌آرایی.",
      en: "Like testing a book's table of contents before designing the cover or illustrations.",
    },
    inConversation: {
      fa: "«بعد از Card Sorting، با Tree Testing نرخ پیدا کردن مستقیم بخش «درخواست بازگشت وجه» را از ۵۲٪ به ۹۱٪ رساندیم.»",
      en: "“Tree testing confirmed our revised menu lifted first-click findability from 52% to 91%.”",
    },
    related: ["Card Sorting", "Information Architecture (IA)", "Task Success Rate"],
  },
  {
    term: "Heuristic Evaluation",
    fa: "ارزیابی اکتشافی (هیوریستیک)",
    category: "ux-research-ia",
    definition: {
      fa: "بازبینی تخصصی رابط کاربری بر اساس ۱۰ اصل شناخته‌شدهٔ کاربردپذیری (مانند اصول یاکوب نیلسن: شفافیت وضعیت سیستم، پیشگیری از خطا، کنترل کاربر و ثبات) برای شکار سریع اشکالات واضح.",
      en: "An expert inspection of an interface against established usability principles (such as Nielsen's 10 Heuristics) to spot glaring UX flaws rapidly.",
    },
    analogy: {
      fa: "مثل چک‌لیست ایمنی خلبان پیش از پرواز؛ جایگزین تست با مسافر واقعی نیست اما خطاهای بدیهی را سریع می‌گیرد.",
      en: "Like a building inspector's safety checklist—fast at catching obvious defects before user trials.",
    },
    inConversation: {
      fa: "«یک ارزیابی هیوریستیک دوساعته نشان داد هیچ پیام تأییدی پس از ذخیرهٔ تنظیمات به کاربر نشان داده نمی‌شود.»",
      en: "“A quick heuristic review flagged missing system-status feedback after form submission.”",
    },
    related: ["Feedback & System Status", "Error Prevention", "Usability Testing"],
  },
  {
    term: "Think-Aloud Protocol",
    fa: "پروتکل بلند فکر کردن",
    category: "ux-research-ia",
    definition: {
      fa: "تکنیک اصلی آزمون کاربردپذیری که از شرکت‌کننده خواسته می‌شود حین کار با رابط، تمام افکار، تردیدها و انتظاراتش را با صدای بلند بیان کند تا «چرایی» رفتار او روشن شود.",
      en: "A usability testing technique asking participants to verbalize their thoughts, expectations, and confusion continuously while completing tasks.",
    },
    analogy: {
      fa: "مثل روشن کردن زیرنویس زنده روی ذهن کاربر حین کار با اپلیکیشن.",
      en: "Like turning on live closed-captions for what a user expects to happen before every click.",
    },
    inConversation: {
      fa: "«با پروتکل بلند فکر کردن فهمیدیم کاربر فکر می‌کرد آیکون چرخ‌دنده برای فیلتر است نه تنظیمات!»",
      en: "“Think-aloud commentary revealed the user thought the gear icon opened search filters.”",
    },
    related: ["Usability Testing", "Mental Model", "User Research"],
  },
  {
    term: "Contextual Inquiry",
    fa: "مشاهدهٔ میدانی در بافت واقعی",
    category: "ux-research-ia",
    definition: {
      fa: "حضور پژوهشگر در محیط واقعی کار یا زندگی کاربر (مثل انبار، مطب یا آشپزخانه) و مشاهدهٔ نحوهٔ کار واقعی او همراه با پرسش در لحظه—چون افراد در مصاحبه بسیاری از ترفندهای روزمره‌شان را فراموش می‌کنند.",
      en: "Observing and interviewing users inside their actual workplace or home environment to uncover workarounds, sticky notes, and interruptions interviews miss.",
    },
    analogy: {
      fa: "مثل نشستن کنار سرآشپز در شلوغی شام به جای پرسیدن «آشپزخانه چطور کار می‌کند؟» در یک اتاق جلسهٔ آرام.",
      en: "Watching a nurse during a busy shift reveals constraints a conference-room interview never surfaces.",
    },
    inConversation: {
      fa: "«در Contextual Inquiry دیدیم کاربران روی مانیتور برگهٔ یادداشت کدهای تکراری چسبانده‌اند—این خودش بزرگ‌ترین سرنخ طراحی بود.»",
      en: "“Contextual inquiry spotted yellow sticky notes taped to monitors—proving our app lacked quick templates.”",
    },
    related: ["User Research", "Service Blueprint", "Usability Testing"],
  },
  {
    term: "Task Success Rate",
    fa: "نرخ موفقیت در انجام وظیفه",
    category: "ux-research-ia",
    definition: {
      fa: "ساده‌ترین و صریح‌ترین شاخص کمی در آزمون کاربردپذیری: چند درصد از کاربران توانستند یک وظیفهٔ مشخص (مثل تغییر رمز یا ثبت سفارش) را کامل و بدون کمک انجام دهند.",
      en: "The foundational quantitative usability metric measuring the percentage of participants who complete a defined task independently and accurately.",
    },
    analogy: {
      fa: "مثل نمرهٔ قبولی در آزمون عملی رانندگی؛ ظاهر خودرو هرچقدر زیبا باشد اگر نتواند پارک کند، ناکام است.",
      en: "The bottom-line pass/fail score of an interface: did the person actually finish what they came to do?",
    },
    inConversation: {
      fa: "«پس از ساده‌سازی فرم آدرس، نرخ موفقیت انجام وظیفه از ۶۴٪ به ۹۶٪ رسید.»",
      en: "“Simplifying the address flow raised task success rate from 64% to 96%.”",
    },
    related: ["Usability Testing", "System Usability Scale (SUS)", "Tree Testing"],
  },
  {
    term: "System Usability Scale (SUS)",
    fa: "مقیاس استاندارد کاربردپذیری (SUS)",
    category: "ux-research-ia",
    definition: {
      fa: "پرسشنامهٔ سریع ۱۰ سوالی و استاندارد جهانی که پس از آزمون کاربری نمره‌ای از ۰ تا ۱۰۰ تولید می‌کند؛ نمرهٔ میانگین صنعت ۶۸ است و بالای ۸۰ تجربهٔ عالی محسوب می‌شود.",
      en: "A standardized 10-question post-test survey scoring perceived usability from 0 to 100—where 68 is the industry average and 80+ signals excellence.",
    },
    analogy: {
      fa: "مثل دماسنج استاندارد تجربهٔ کاربری که اجازه می‌دهد نسخهٔ جدید را منصفانه با نسخهٔ قبلی مقایسه کنی.",
      en: "Like a standardized thermometer letting you benchmark redesign improvements over time.",
    },
    inConversation: {
      fa: "«نمرهٔ SUS داشبورد جدید از ۵۸ به ۸۳ جهش کرد.»",
      en: "“Our redesigned workspace lifted the System Usability Scale score from 58 to 83.”",
    },
    related: ["Task Success Rate", "Usability Testing", "User Experience (UX)"],
  },
  {
    term: "Survivorship & Confirmation Bias",
    fa: "سوگیری بقا و سوگیری تأیید در پژوهش",
    category: "ux-research-ia",
    definition: {
      fa: "سوگیری تأیید یعنی پرسیدن سوال‌های جهت‌دار برای شنیدن تعریف از طرح خودمان؛ سوگیری بقا یعنی فقط گوش دادن به کاربران فعلی و نادیده گرفتن کسانی که از محصول ناامید شده و رفته‌اند.",
      en: "Confirmation bias seeks feedback that validates our design via leading questions; survivorship bias listens only to active users while ignoring everyone who churned.",
    },
    analogy: {
      fa: "پرسیدن «این دکمهٔ جدید خیلی راحت‌تر شده، نه؟» مثل قاضی‌ای است که جواب دلخواه را در دهان شاهد می‌گذارد.",
      en: "Asking 'Don't you love this cleaner layout?' guarantees polite lies instead of actionable truth.",
    },
    inConversation: {
      fa: "«برای جلوگیری از سوگیری تأیید، به جای پرسیدن «آیا خوشت آمد؟» بپرس «آخرین بار چطور این کار را انجام دادی؟».»",
      en: "“Avoid confirmation bias by asking about past real behavior instead of hypothetical praise.”",
    },
    related: ["User Research", "Usability Testing", "A/B Testing (Design)"],
  },
  {
    term: "A/B Testing (Design)",
    fa: "آزمون A/B در طراحی",
    category: "ux-research-ia",
    definition: {
      fa: "نمایش تصادفی دو نسخهٔ متفاوت از یک صفحه یا دکمه (A و B) به دو گروه هم‌اندازه از کاربران واقعی برای سنجش آماری اینکه کدام نسخه نرخ تبدیل یا تکمیل کار بهتری دارد.",
      en: "Randomly splitting live traffic between two design variations (A vs B) to measure statistically which performs better on a defined goal.",
    },
    analogy: {
      fa: "مثل قرار دادن دو ویترین متفاوت در دو شعبهٔ مشابه و شمارش اینکه کدام ویترین مشتری بیشتری جذب می‌کند.",
      en: "Like testing two storefront headlines simultaneously to see which actually brings more people inside.",
    },
    inConversation: {
      fa: "«آزمون A/B می‌گوید کدام نسخه بیشتر کلیک می‌گیرد، اما تحقیق کاربری می‌گوید «چرا»!»",
      en: "“A/B testing tells you what won; qualitative usability testing tells you why.”",
    },
    related: ["Usability Testing", "Survivorship & Confirmation Bias", "Dark Pattern (Deceptive UX)"],
  },
];
