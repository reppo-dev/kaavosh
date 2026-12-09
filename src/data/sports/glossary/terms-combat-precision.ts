import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Sports Glossary Batch 3 (36 terms):
 *  - combat-grappling: Wrestling, Judo, BJJ, Boxing, Taekwondo, MMA, Sumo & Sambo (20 terms)
 *  - precision-fencing: Fencing, Archery, Shooting, Modern Pentathlon & Golf (16 terms)
 * Consumed by: src/data/sports/glossary/index.ts
 */
export const sportsCombatPrecisionTerms: GlossaryTerm[] = [
  /* ──────────────────────── Combat & Grappling (20) ──────────────────────── */
  {
    term: "Ippon",
    fa: "ایپون (امتیاز کامل و پیروزی فوری در جودو)",
    category: "combat-grappling",
    definition: {
      fa: "بالاترین امتیاز در جودو که مسابقه را در همان لحظه تمام می‌کند: پرتاب حریف با کنترل، سرعت و قدرت روی پشت، نگه‌داشتن ۲۰ ثانیه‌ای روی تشک (Osaekomi) یا تسلیم کردن با قفل و خفه‌کردن.",
      en: "Judo's highest score that ends the bout immediately—achieved via a clean throw landing the opponent squarely on their back with force and control, a 20-second pin, or submission.",
    },
    analogy: {
      fa: "معادل ناک‌اوت در بوکس یا ضربهٔ فنی در کشتی؛ حتی اگر تا ثانیهٔ آخر عقب باشی، یک ایپون همه‌چیز را تمام می‌کند.",
      en: "Judo's instant knockout: you can trail the entire match and still win on the spot with one clean throw.",
    },
    inConversation: {
      fa: "«در ثانیهٔ ۱۲ با یک فن اوچی‌ماتا (Uchi Mata) تمیز ایپون گرفت و به فینال رفت.»",
      en: "“He scored a clean ippon with a textbook Uchi Mata just twelve seconds into the bout.”",
    },
    related: ["Waza-ari", "Kuzushi", "Suplex"],
    spotlight: "olympic-summer",
  },
  {
    term: "Waza-ari",
    fa: "وازاآری (نیم‌امتیاز در جودو و کاراته)",
    category: "combat-grappling",
    definition: {
      fa: "امتیاز درجه دوم در جودو زمانی که پرتاب حریف یکی از شرط‌های ایپون (قدرت، سرعت یا فرود کامل روی پشت) را کم دارد؛ دو وازاآری برابر با یک ایپون (Waza-ari-awasete-ippon) است.",
      en: "Judo's second-highest score when a throw lacks one element of a full ippon (or a 10–19s hold); two waza-ari combine to win the match.",
    },
    analogy: {
      fa: "مثل نصف امتیاز کامل — یک کارت زردِ امتیازدار که دومی‌اش مسابقه را می‌بندد.",
      en: "Halfway to an instant win—two waza-ari equal a full ippon.",
    },
    inConversation: {
      fa: "«داور ابتدا ایپون داد اما پس از بازبینی ویدیویی به وازاآری تغییر داد چون شانهٔ دوم حریف نچسبید.»",
      en: "“Video review downgraded the ippon to waza-ari because the opponent rolled onto their side.”",
    },
    related: ["Ippon", "Kuzushi", "Guard (BJJ)"],
    spotlight: "olympic-summer",
  },
  {
    term: "Kuzushi",
    fa: "کوزوشی (برهم‌زدن تعادل حریف در جودو)",
    category: "combat-grappling",
    definition: {
      fa: "اولین و مهم‌ترین گام هر فن در جودو و جوجیتسو: خارج کردن مرکز ثقل حریف از بالای پاهایش با کشش یا هل دادن پیش از ورود به فن پرتابی.",
      en: "The foundational first phase of any judo throw: off-balancing an opponent so their center of gravity shifts outside their base of support before attacking.",
    },
    analogy: {
      fa: "تلاش برای بلند کردن یخچالِ صاف سنگین است، اما اگر اول ۵ درجه کجش کنی با یک دست می‌چرخد.",
      en: "Trying to lift a planted opponent takes brute strength; tilting them 5 degrees off-balance lets gravity do the work.",
    },
    inConversation: {
      fa: "«فنت فقط وقتی جواب می‌دهد که اول کوزوشی واقعی بسازی؛ بدون برهم‌زدن تعادل، حریف دفاع می‌کند.»",
      en: "“The throw failed because you skipped kuzushi—off-balance them before turning in.”",
    },
    related: ["Ippon", "Waza-ari", "Single Leg Takedown"],
    spotlight: "olympic-summer",
  },
  {
    term: "Single Leg Takedown",
    fa: "زیر یک‌خم (کشتی و MMA)",
    category: "combat-grappling",
    definition: {
      fa: "بنیادی‌ترین فن خاک‌کردن در کشتی آزاد و MMA: تغییر سطح سریع، گرفتن یک پای حریف با هر دو دست و به هم زدن تعادل پای تکیه‌گاه برای بردن او به خاک.",
      en: "Wrestling and MMA's fundamental takedown—dropping level swiftly, isolating one of the opponent's legs, and driving or tripping them to the mat.",
    },
    analogy: {
      fa: "مثل برداشتن یکی از دو پایهٔ صندلی؛ فرد روی یک پا مجبور به تسلیم در برابر جاذبه می‌شود.",
      en: "Remove one leg of a tripod and the structure falls—especially when your head stays pressed inside.",
    },
    inConversation: {
      fa: "«با فریب دست بالا، ناگهان زیر یک‌خم زد و ۲ امتیاز خاک گرفت.»",
      en: "“He faked a collar tie, shot a clean single leg takedown, and scored two points.”",
    },
    related: ["Sprawl", "Gut Wrench", "Suplex"],
  },
  {
    term: "Sprawl",
    fa: "اسپرال (دفاع در برابر زیرگیری)",
    category: "combat-grappling",
    definition: {
      fa: "واکنش دفاعی سریع در کشتی و MMA هنگام زیرگیری حریف: پرتاب سریع پاها به عقب و فشار سنگین لگن و سینه روی پشت شانه‌های مهاجم تا دستش به پا نرسد.",
      en: "The primary takedown defense in wrestling and MMA—whipping both legs straight back while driving hips heavily down onto the attacker's shoulders.",
    },
    analogy: {
      fa: "مثل کشیدن ناگهانی مچ پا از دست کسی که خم شده و همزمان گذاشتن یک کیسه شن روی شانه‌اش.",
      en: "Like yanking your legs out of reach while dropping your full bodyweight onto the shooter's back.",
    },
    inConversation: {
      fa: "«با یک اسپرال عالی زیرگیری را خنثی کرد و خودش پشت حریف رفت.»",
      en: "“A lightning-fast sprawl stuffed the shot and spun him straight behind for two points.”",
    },
    related: ["Single Leg Takedown", "Guard (BJJ)", "Ground and Pound"],
  },
  {
    term: "Suplex",
    fa: "سالتو (سوپلکس در کشتی فرنگی و آزاد)",
    category: "combat-grappling",
    definition: {
      fa: "فن پرتابی تماشایی و پرارزش (۴ یا ۵ امتیازی در کشتی فرنگی) که کشتی‌گیر کمر یا سینهٔ حریف را قفل می‌کند و با قوس دادن کمر به عقب، او را از روی سر خود به تشک می‌کوبد.",
      en: "A dramatic high-amplitude wrestling throw (worth 4–5 points in Greco-Roman) locking the opponent's torso and arching backward to launch them over one's head.",
    },
    analogy: {
      fa: "مثل پل زدن انفجاری با کل وزن حریف در هوا — یکی از تماشایی‌ترین حرکات المپیک.",
      en: "Turning your entire spine into a catapult—the signature 5-point highlight of Greco-Roman wrestling.",
    },
    inConversation: {
      fa: "«با یک سالتوی ۵ امتیازی در کشتی فرنگی سالن را منفجر کرد.»",
      en: "“He launched a massive five-point Greco-Roman suplex right in the center of the mat.”",
    },
    related: ["Gut Wrench", "Single Leg Takedown", "Ippon"],
    spotlight: "olympic-summer",
  },
  {
    term: "Gut Wrench",
    fa: "بارانداز (کشتی)",
    category: "combat-grappling",
    definition: {
      fa: "فن خاک‌کشی کلاسیک و پربازده در کشتی آزاد و فرنگی: قفل کردن دست‌ها دور کمر حریفِ روی شکم (Par Terre) و چرخاندن او از پهلو روی شانه‌ها برای گرفتن ۲ امتیاز پیاپی.",
      en: "A classic wrestling par-terre technique locking hands tightly around a prone opponent's waist and rolling them across their back for repeated 2-point exposures.",
    },
    analogy: {
      fa: "مثل بستن کمربند ایمنی دور یک بشکه و غلتاندن پیاپی آن روی تشک تا امتیاز فنی (۱۰–۰) کامل شود.",
      en: "Like cinching a belt around an opponent's core and rolling them repeatedly to rack up a technical fall.",
    },
    inConversation: {
      fa: "«پس از یک خاک ساده، سه بارانداز پشت سر هم اجرا کرد و مسابقه را با اختلاف عالی برد.»",
      en: "“One takedown followed by three consecutive gut wrenches ended the bout by technical superiority.”",
    },
    related: ["Suplex", "Single Leg Takedown", "Sprawl"],
  },
  {
    term: "Guard (BJJ)",
    fa: "گارد (جوجیتسو برزیلی)",
    category: "combat-grappling",
    definition: {
      fa: "وضعیت هوشمندانه‌ای در BJJ و MMA که مبارز روی پشت خود قرار دارد اما با پاها و لگنش حریف بالایی را مهار کرده و هم‌زمان می‌تواند حملهٔ تسلیمی (مثل آرم‌بار) یا برگرداندن (Sweep) اجرا کند.",
      en: "A foundational BJJ position where the bottom grappler uses their legs to control an opponent above—turning being on one's back into an active offensive platform.",
    },
    analogy: {
      fa: "برعکس کشتی که روی پشت بودن یعنی شکست، در جوجیتسو پاهای تو حکم دو سپر و دو بازوی اضافه را دارند.",
      en: "In wrestling, being on your back is danger; in BJJ, a closed or open guard turns your legs into traps and levers.",
    },
    inConversation: {
      fa: "«از داخل کلوزد گارد یک مثلث (Triangle Choke) بست و حریف را مجبور به تپ‌اوت کرد.»",
      en: "“From closed guard she locked up a tight triangle choke to force the tap.”",
    },
    related: ["Rear Naked Choke", "Armbar", "Ground and Pound"],
  },
  {
    term: "Rear Naked Choke",
    fa: "خفه‌کردن از پشت (RNC)",
    category: "combat-grappling",
    definition: {
      fa: "پربازده‌ترین فن تسلیم در جوجیتسو و MMA که پس از گرفتن پشت حریف (Back Control)، ساعد زیر چانه قرار می‌گیرد و با فشار روی سرخرگ‌های کاروتید دو طرف گردن، حریف را وادار به تپ‌اوت می‌کند.",
      en: "MMA and BJJ's highest-percentage submission—applied from back control by squeezing both carotid arteries with the bicep and forearm without needing a gi collar.",
    },
    analogy: {
      fa: "کیش‌ومات نهایی روی زمین؛ چون حریف پشت به توست نه می‌تواند ضربه بزند و نه مسیر خروج را ببیند.",
      en: "Grappling's ultimate checkmate: once back hooks are in and the arm slips under the chin, escape is nearly impossible.",
    },
    inConversation: {
      fa: "«وقتی حریف برای دفاع از ضربات روی شکم چرخید، فوری پشتش را گرفت و Rear Naked Choke بست.»",
      en: "“He gave up his back trying to stand up and got caught in a clean rear naked choke.”",
    },
    related: ["Guard (BJJ)", "Armbar", "Ground and Pound"],
  },
  {
    term: "Armbar",
    fa: "قفل آرنج (آرم‌بار)",
    category: "combat-grappling",
    definition: {
      fa: "فن تسلیمی در جودو، BJJ و سامبو که کل بدن و لگن روی مفصل آرنج حریف اهرم می‌شود تا بازو بیش از حد طبیعی باز شود و حریف برای جلوگیری از آسیب تسلیم (Tap) کند.",
      en: "A joint-lock submission in judo, BJJ, and Sambo using both legs and hip leverage to hyperextend an opponent's elbow joint until they tap.",
    },
    analogy: {
      fa: "مثل استفاده از هر دو پا و وزن کل لگن در برابر قدرت فقط یک دست حریف — فیزیک اهرم همیشه برنده است.",
      en: "Pure mechanical advantage: pitting your hips and both legs against one isolated arm.",
    },
    inConversation: {
      fa: "«به‌محض اینکه حریف دستش را روی سینه دراز کرد، لگنش را چرخاند و آرم‌بار گرفت.»",
      en: "“The instant he overextended his arm from top position, she pivoted into an armbar.”",
    },
    related: ["Guard (BJJ)", "Rear Naked Choke", "Sambo"],
  },
  {
    term: "Ground and Pound",
    fa: "گراند اند پاند (ضربه‌زنی روی زمین در MMA)",
    category: "combat-grappling",
    definition: {
      fa: "استراتژی کلیدی در MMA: بردن حریف به خاک، گرفتن موقعیت مسلط (مثل Mount یا Half Guard) و وارد کردن ضربات مشت و آرنج کنترل‌شده تا داور مسابقه را متوقف کند یا حریف برای فرار پشت بدهد.",
      en: "An MMA strategy combining wrestling control with top-position punches and elbows to finish the bout or force openings for a submission.",
    },
    analogy: {
      fa: "پل میان کشتی و بوکس: کنترل موقعیت روی زمین برای بی‌دفاع کردن حریف زیر باران ضربات کوتاه.",
      en: "The bridge between wrestling and striking—using gravity and top control to land unanswered strikes.",
    },
    inConversation: {
      fa: "«با گراند اند پاند سنگین از پوزیشن Mount، داور در راند دوم TKO اعلام کرد.»",
      en: "“Unanswered ground and pound from full mount forced a second-round TKO stoppage.”",
    },
    related: ["Guard (BJJ)", "Rear Naked Choke", "Sprawl"],
  },
  {
    term: "Jab",
    fa: "جب (ضربهٔ مستقیم دست جلو در بوکس)",
    category: "combat-grappling",
    definition: {
      fa: "سریع‌ترین و پرتکرارترین ضربه در بوکس و کیک‌بوکسینگ با دست جلویی؛ برای سنجش فاصله، شکستن ریتم حریف، پوشاندن دید او و آماده‌سازی ضربهٔ سنگین دست عقب.",
      en: "Boxing's quickest straight lead-hand punch—used to measure range, disrupt opponent timing, score clean points, and set up power shots.",
    },
    analogy: {
      fa: "مثل خط‌کش لیزری و سپر بوکسور در یک حرکت — مربی‌ها می‌گویند «هرکس جب را ببرد، راند را می‌برد».",
      en: "A boxer's rangefinder and shield combined—controlling distance without exposing your chin.",
    },
    inConversation: {
      fa: "«سه راند اول فقط پشت جب تیزش حرکت کرد و اجازه نداد حریف وارد فاصلهٔ نزدیک شود.»",
      en: "“He controlled the entire fight behind a stiff jab, never letting the brawler step inside.”",
    },
    related: ["Slip and Counter", "Southpaw", "Clinch"],
  },
  {
    term: "Slip and Counter",
    fa: "اسلیپ و ضدحمله (بوکس)",
    category: "combat-grappling",
    definition: {
      fa: "انحراف ظریف سر و شانه به کنار برای رد کردن مشت مستقیم حریف به اندازهٔ چند سانتی‌متر و پاسخ فوری با ضربهٔ هوک یا آپرکات در لحظه‌ای که گارد حریف باز شده است.",
      en: "Subtly rotating the head and torso just outside an incoming straight punch and immediately firing back while the attacker is off-balance.",
    },
    analogy: {
      fa: "مثل اینکه فقط چند سانتی‌متر سر را کج کنی تا باد مشت از کنار گوشت رد شود و همان لحظه پاسخ بدهی.",
      en: "Missing a punch by two inches loads your hips like a coiled spring for an instant counter.",
    },
    inConversation: {
      fa: "«اسلیپ به بیرونِ جب و هوک چپ متقابلش دقیقاً روی چانه نشست.»",
      en: "“A crisp slip outside the jab followed by a counter left hook dropped his opponent.”",
    },
    related: ["Jab", "Southpaw", "Parry-Riposte"],
  },
  {
    term: "Southpaw",
    fa: "ساوت‌پا (گارد چپ‌دست در بوکس و MMA)",
    category: "combat-grappling",
    definition: {
      fa: "استقرار مبارزهٔ چپ‌دست که دست و پای راست جلو و دست قدرتی چپ عقب قرار می‌گیرد؛ در برابر گارد راست‌دست (Orthodox) زاویه‌های غیرمعمول و نبرد حیاتی روی پای بیرونی می‌سازد.",
      en: "A left-handed fighting stance placing the right foot and lead hand forward with the power left hand behind—creating tricky mirror angles against orthodox fighters.",
    },
    analogy: {
      fa: "مثل نوشتن با دست چپ در کلاسی که همه راست‌دست‌اند — حریف‌ها کمتر به این زاویه عادت دارند.",
      en: "A mirror-image geometry puzzle: whoever wins the outside lead-foot battle controls the power lane.",
    },
    inConversation: {
      fa: "«مقابل یک بوکسور ساوت‌پا، حتماً پای چپت را بیرون پای راست او نگه دار.»",
      en: "“Against a southpaw, fight to keep your lead foot outside theirs to line up your straight right.”",
    },
    related: ["Jab", "Slip and Counter", "Clinch"],
  },
  {
    term: "Clinch",
    fa: "کلینچ (قفل فاصلهٔ صفر)",
    category: "combat-grappling",
    definition: {
      fa: "چسبیدن و قفل کردن دست‌ها یا گردن حریف در فاصلهٔ بسیار نزدیک؛ در بوکس برای توقف حملات حریف و نفس‌گرفتن، و در موی‌تای یک میدان نبرد فعال برای زدن زانو و آرنج.",
      en: "Close-range chest-to-chest tie-up: used in boxing to smother punches and reset, and weaponized in Muay Thai as a tactical arena for knees, elbows, and sweeps.",
    },
    analogy: {
      fa: "وقتی فاصله آن‌قدر کم می‌شود که مشت دیگر شتاب نمی‌گیرد، مبارزه به شطرنج گردن و زانو تبدیل می‌شود.",
      en: "Too close to punch—in boxing it pauses the storm; in Muay Thai the plum clinch starts a brand-new storm.",
    },
    inConversation: {
      fa: "«در موی‌تای با کلینچ گردن تعادل حریف را ریخت و سه زانوی متوالی زد.»",
      en: "“He locked the Thai clinch, broke her posture, and landed three sharp knees.”",
    },
    related: ["Jab", "Southpaw", "Single Leg Takedown"],
  },
  {
    term: "Roundhouse Kick (Dollyo Chagi)",
    fa: "ضربهٔ پای چرخشی (دولیو چاگی)",
    category: "combat-grappling",
    definition: {
      fa: "سریع‌ترین و پرتکرارترین لگد در تکواندو، کاراته، کیک‌بوکسینگ و MMA که با چرخش کامل پای تکیه‌گاه و پرتاب شلاقی لگن، روی پا یا ساق به پهلو یا سر حریف برخورد می‌کند.",
      en: "The staple rotational kick in Taekwondo, Muay Thai, and MMA—pivoting the base foot and whipping the hip so the instep or shin strikes horizontally.",
    },
    analogy: {
      fa: "مثل چرخاندن چوب بیسبال با موتورِ لگن — بدون چرخاندن پای زیرین، نه قدرت دارد و نه سرعت.",
      en: "Turning your leg into a baseball bat powered by full hip torque rather than just the knee.",
    },
    inConversation: {
      fa: "«در تکواندو المپیک، ضربهٔ چرخشی به سر ۳ امتیاز و اگر چرخش کامل پشتی باشد ۵ امتیاز دارد.»",
      en: "“In Olympic Taekwondo, a clean head kick scores 3 points—or 5 with a spinning turn.”",
    },
    related: ["Clinch", "Waza-ari", "Wushu Taolu"],
  },
  {
    term: "Dohyo (Sumo)",
    fa: "دوهیو (رینگ خاکی سومو)",
    category: "combat-grappling",
    definition: {
      fa: "دایرهٔ مبارزهٔ سومو به قطر ۴.۵۵ متر ساخته‌شده از خاک رس فشرده و حلقه‌ای از طناب برنج (Tawara) روی سکوی مرتفع؛ اولین کشتی‌گیری که پایش بیرون حلقه برود یا هر عضوی جز کف پا به خاک بخورد بازنده است.",
      en: "Sumo's 4.55-meter circular clay ring bordered by woven rice-straw bales; stepping outside the ring or touching the clay with anything other than the soles of the feet loses instantly.",
    },
    analogy: {
      fa: "مبارزه‌ای که اغلب در کمتر از ۵ ثانیه تمام می‌شود اما در آن هر سانتی‌متر از لبهٔ طناب حکم پرتگاه را دارد.",
      en: "A tiny 4.55m stage where explosive 5-second collisions turn one millimeter over the straw rope into instant defeat.",
    },
    inConversation: {
      fa: "«در لحظهٔ برخورد اولیه (Tachiai)، حریف را با فشار مستقیم از دوهیو بیرون راند.»",
      en: "“An explosive tachiai charge drove his opponent straight out of the dohyo in four seconds.”",
    },
    related: ["Kuzushi", "Sambo", "Wushu Taolu"],
    spotlight: "arisf",
  },
  {
    term: "Sambo",
    fa: "سامبو (ورزش رزمی-کشتی روسی)",
    category: "combat-grappling",
    definition: {
      fa: "هنر رزمی و ورزشی بین‌المللی (عضو ARISF) که پرتاب‌های جودو و کشتی را با قفل‌های پای پیشرفته ترکیب می‌کند؛ ورزشکاران کت کتانی (Kurtka)، شورت و کفش نرم می‌پوشند و در دو شاخهٔ ورزشی و رزمی رقابت می‌کنند.",
      en: "An ARISF-recognized grappling and combat sport fusing judo/wrestling throws with sophisticated leg locks—competed in a belted jacket (kurtka), shorts, and soft wrestling shoes.",
    },
    analogy: {
      fa: "مثل ترکیب کشتی آزاد، جودو و قفل‌های مچ پا — بسیاری از قهرمانان بزرگ MMA از سامبو آمده‌اند.",
      en: "Where judo throws meet wrestling pace and elite leg locks—the base system behind numerous MMA champions.",
    },
    inConversation: {
      fa: "«برخلاف جودو، در سامبو ورزشی قفل پا (Leg Lock) مجاز اما خفه‌کردن ممنوع است.»",
      en: "“Unlike judo, Sport Sambo permits leg locks while disallowing chokes—whereas Combat Sambo allows strikes too.”",
    },
    related: ["Armbar", "Ippon", "Dohyo (Sumo)"],
    spotlight: "arisf",
  },
  {
    term: "Wushu Taolu",
    fa: "ووشو تالو (اجرای فرم‌های نمایشی-رزمی)",
    category: "combat-grappling",
    definition: {
      fa: "شاخهٔ فرم و حرکات آکروباتیک در ورزش ووشو (عضو ARISF) که ورزشکار ترکیبی از ضربات سنتی چینی، پرش‌های چرخشی ۷۲۰ درجه و کار با سلاح (شمشیر، نیزه، چوب) را برای داوران اجرا می‌کند؛ در مقابل شاخهٔ مبارزه‌ای ساندآ (Sanda).",
      en: "Wushu's choreographed martial forms discipline (ARISF), blending explosive Chinese martial sequences, aerial twists, and weapon routines—contrasted with full-contact Sanda sparring.",
    },
    analogy: {
      fa: "مثل ژیمناستیک هنریِ مسلح با دقت رزمی و ریتم انفجاری — هر لغزش کوچک روی فرود امتیاز کم می‌کند.",
      en: "Martial gymnastics judged on power, balance, weapon velocity, and crisp aerial landings.",
    },
    inConversation: {
      fa: "«در بخش تالو چانگ‌چوان، فرود پرش چرخشی بدون کوچک‌ترین لرزش بالاترین نمرهٔ سختی را گرفت.»",
      en: "“Sticking the aerial twist into a flat split earned full difficulty credit in Wushu Taolu.”",
    },
    related: ["Roundhouse Kick (Dollyo Chagi)", "Sambo", "Dohyo (Sumo)"],
    spotlight: "arisf",
  },
  {
    term: "Poomsae",
    fa: "پومسه (فرم‌های استاندارد تکواندو)",
    category: "combat-grappling",
    definition: {
      fa: "مجموعه‌ای از الگوهای ازپیش‌تعیین‌شدهٔ دفاع و حمله در تکواندو که به‌صورت انفرادی یا تیمی مقابل حریف فرضی اجرا شده و بر اساس دقت، تعادل، قدرت و ریتم امتیازدهی می‌شود.",
      en: "Standardized Taekwondo forms simulating combat against imaginary opponents, judged in competitions on technical accuracy, balance, explosive power, and presentation.",
    },
    analogy: {
      fa: "مثل اجرای یک قطعهٔ کلاسیک موسیقی بدون نت اشتباه — هر زاویهٔ مچ پا و دست دقیقاً مشخص است.",
      en: "Like performing a classical solo piece where every stance angle and tempo transition is graded.",
    },
    inConversation: {
      fa: "«علاوه بر مبارزه (کیوروگی)، پومسه یکی از پرمدال‌ترین رشته‌های بازی‌های آسیایی است.»",
      en: "“Alongside Olympic Kyorugi sparring, Poomsae is a major standalone medal discipline at the Asian Games.”",
    },
    related: ["Roundhouse Kick (Dollyo Chagi)", "Wushu Taolu", "Ippon"],
  },

  /* ──────────────────────── Fencing, Archery & Precision (16) ──────────────────────── */
  {
    term: "Right of Way",
    fa: "حق تقدم حمله (اولویت در شمشیربازی)",
    category: "precision-fencing",
    definition: {
      fa: "قانون کلیدی داوری در فلوره و سابر زمانی که هر دو چراغ هم‌زمان روشن می‌شوند: امتیاز فقط به شمشیربازی می‌رسد که اول حمله را آغاز کرده یا حملهٔ حریف را با دفاع (Parry) خنثی کرده است.",
      en: "The decisive priority rule in Foil and Sabre when both fencers score simultaneously: the point goes to whoever initiated the attack or successfully parried and riposted.",
    },
    analogy: {
      fa: "مثل حق تقدم در چهارراه؛ اگر دو ماشین هم‌زمان رد شوند، کسی برنده است که چراغ سبز داشته، نه کسی که وسط حملهٔ دیگری پریده است.",
      en: "Like right-of-way at an intersection: if both lights flash together, the fencer who held tactical priority wins the touch.",
    },
    inConversation: {
      fa: "«هر دو چراغ روشن شد، اما داور به دلیل حق تقدم (Right of Way) امتیاز را به حملهٔ سمت چپ داد.»",
      en: "“Both lights went off, but the referee awarded the touch on right of way to the fencer on the left.”",
    },
    related: ["Foil (Fencing)", "Sabre (Fencing)", "Épée (Fencing)", "Parry-Riposte"],
    spotlight: "olympic-summer",
  },
  {
    term: "Foil (Fencing)",
    fa: "فلوره (اسلحهٔ تنه‌محور شمشیربازی)",
    category: "precision-fencing",
    definition: {
      fa: "سبک‌ترین اسلحهٔ شمشیربازی المپیک با ضربات نوک‌زن (Thrust) که تنها بالاتنه (جلیقهٔ فلزی Lamé بدون دست و سر) هدف معتبر است و از قانون حق تقدم پیروی می‌کند.",
      en: "Fencing's lightweight thrusting weapon where only the torso (metallic lamé vest—no arms, legs, or head) is valid target and Right of Way governs simultaneous hits.",
    },
    analogy: {
      fa: "مثل شطرنج نقطه‌زنی روی جلیقه: ضربه به دست یا ماسک چراغ سفید (Off-Target) روشن می‌کند و امتیاز ندارد.",
      en: "Precision point-fencing aimed strictly at vital torso space—off-target hits light up white and halt the bout.",
    },
    inConversation: {
      fa: "«در فلوره باید با نوک اسلحه حداقل ۵۰۰ گرم فشار روی جلیقهٔ حریف وارد کنی تا چراغ رنگی روشن شود.»",
      en: "“A foil tip requires 500 grams of pressure on the opponent's lamé torso to register a valid light.”",
    },
    related: ["Right of Way", "Épée (Fencing)", "Sabre (Fencing)", "Parry-Riposte"],
    spotlight: "olympic-summer",
  },
  {
    term: "Épée (Fencing)",
    fa: "اپه (اسلحهٔ تمام‌بدن شمشیربازی)",
    category: "precision-fencing",
    definition: {
      fa: "سنگین‌ترین اسلحهٔ نوک‌زن شمشیربازی که تمام بدن از نوک پا تا ماسک هدف معتبر است و قانون حق تقدم ندارد — هرکس زودتر بزند امتیاز می‌گیرد و اگر فاصله زیر ۴۰ میلی‌ثانیه باشد هر دو امتیاز می‌گیرند (Double Touch).",
      en: "Fencing's dueling thrust weapon where the entire body from mask to toe is valid target with NO Right of Way—simultaneous hits within 40 milliseconds award both fencers a point.",
    },
    analogy: {
      fa: "نزدیک‌ترین اسلحه به دوئل تاریخی واقعی: حتی زدن مچ دست یا پنجهٔ پای حریف یک امتیاز کامل است.",
      en: "Closest to a real historical duel: patience rules because even a single toe-touch counts and double hits happen.",
    },
    inConversation: {
      fa: "«چون در اپه حق تقدم وجود ندارد، هر دو شمشیرباز صبورانه دنبال خطای فاصله در مچ دست هستند.»",
      en: "“With no right of way in épée, fencers patiently snipe at exposed wrists and ankles.”",
    },
    related: ["Foil (Fencing)", "Sabre (Fencing)", "Right of Way", "Modern Pentathlon"],
    spotlight: "olympic-summer",
  },
  {
    term: "Sabre (Fencing)",
    fa: "سابر (اسلحهٔ برشی و پرسرعت شمشیربازی)",
    category: "precision-fencing",
    definition: {
      fa: "سریع‌ترین اسلحهٔ شمشیربازی که هم با نوک و هم با لبهٔ تیغه می‌توان ضربه زد؛ تمام بخش بالای کمر (سر، دست‌ها و تنه) هدف معتبر است و قانون حق تقدم دارد.",
      en: "Fencing's fastest slashing-and-thrusting weapon where the entire body above the waist (including mask and arms) is valid target under Right of Way rules.",
    },
    analogy: {
      fa: "ریشه در شمشیر سوارهٔ نظامی دارد (به همین دلیل زیر کمر هدف نیست) — بسیاری از امتیازهایش در کمتر از یک ثانیه رقم می‌خورد!",
      en: "Rooted in cavalry swords (explaining why legs don't count)—exchanges explode off the line in under a second.",
    },
    inConversation: {
      fa: "«در سابر به دلیل سرعت برق‌آسا، تصمیم اول روی خط شروع (Off the Line) کل مسابقه را می‌سازد.»",
      en: "“Sabre bouts unfold so fast that split-second preparation right off the line decides most touches.”",
    },
    related: ["Right of Way", "Foil (Fencing)", "Épée (Fencing)", "Lunge (Fencing)"],
    spotlight: "olympic-summer",
  },
  {
    term: "Parry-Riposte",
    fa: "دفاع و پاسخ فوری (پری-ریپوست)",
    category: "precision-fencing",
    definition: {
      fa: "الگوی طلایی دفاع به حمله در شمشیربازی: منحرف کردن تیغهٔ حریف با تیغهٔ خود (Parry) برای گرفتن حق تقدم و بلافاصله فرستادن ضربهٔ برگشتی (Riposte).",
      en: "Fencing's classic defense-to-offense sequence: deflecting an incoming blade with your own (parry) to seize Right of Way and immediately striking back (riposte).",
    },
    analogy: {
      fa: "مثل رد کردن مشت در بوکس (اسلیپ) و پاسخ دادن در یک حرکت پیوسته.",
      en: "Like catching a punch on your shield and firing back before the attacker can recover.",
    },
    inConversation: {
      fa: "«با پری شماره ۴ تیغه را منحرف کرد و با یک ریپوست مستقیم امتیاز پانزدهم را زد.»",
      en: "“A crisp parry-four deflected the lunge and opened a clean riposte for the winning touch.”",
    },
    related: ["Right of Way", "Lunge (Fencing)", "Fleche"],
    spotlight: "olympic-summer",
  },
  {
    term: "Lunge (Fencing)",
    fa: "لانژ (حملهٔ گام بلند شمشیربازی)",
    category: "precision-fencing",
    definition: {
      fa: "اصلی‌ترین حرکت تهاجمی شمشیربازی: دراز کردن بازوی مسلح و پرتاب انفجاری پای جلو در حالی که پای عقب مثل فنر بدن را روی پیست به جلو شلیک می‌کند.",
      en: "Fencing's primary attacking footwork—extending the sword arm while explosively driving forward off the back leg to close distance in a fraction of a second.",
    },
    analogy: {
      fa: "مثل شلیک فنر روی خط مستقیم؛ نکتهٔ کلیدی این است که اول دست باز شود و بعد پا حرکت کند.",
      en: "A coiled horizontal spring: hand extends first to claim priority, then the back leg launches you across the piste.",
    },
    inConversation: {
      fa: "«قبل از لانژ حتماً دستت را کامل باز کن تا حق تقدم حمله را به حریف ندهی.»",
      en: "“Extend your arm before your lunge lands or you'll surrender right of way on a counter.”",
    },
    related: ["Parry-Riposte", "Fleche", "Piste"],
    spotlight: "olympic-summer",
  },
  {
    term: "Fleche",
    fa: "فلش (حملهٔ دویدنی در شمشیربازی)",
    category: "precision-fencing",
    definition: {
      fa: "حملهٔ غافلگیرکننده و تمام‌عیار در اپه و فلوره که شمشیرباز وزن خود را به جلو می‌اندازد و با عبور دادن پای عقب از جلوی پای جلو، مثل پیکان به سمت حریف می‌دود (در سابر ممنوع است).",
      en: "French for 'arrow'—an explosive running attack in épée and foil where the fencer crosses their back foot ahead of the front foot to blitz past the opponent (banned in sabre).",
    },
    analogy: {
      fa: "مثل «همه یا هیچ» در بازی: اگر ضربه‌ات بنشیند شاهکار است، اما اگر حریف دفاع کند بی‌دفاع از کنارش رد می‌شوی.",
      en: "An all-or-nothing blitz across the strip—deadly when timed cleanly, exposed if parried.",
    },
    inConversation: {
      fa: "«در اپه زمانی که فاصله را دقیق سنجید، با یک فلش برق‌آسا حریف را غافلگیر کرد.»",
      en: "“Spotting a drop in guard, she launched a surprise flèche across the piste.”",
    },
    related: ["Lunge (Fencing)", "Épée (Fencing)", "Piste"],
    spotlight: "niche",
  },
  {
    term: "Piste",
    fa: "پیست شمشیربازی (مسیر ۱۴ متری)",
    category: "precision-fencing",
    definition: {
      fa: "مسیر باریک و فلزی مسابقهٔ شمشیربازی به طول ۱۴ متر و عرض ۱.۵ تا ۲ متر که رسانای الکتریسیته است تا ضربات به کف زمین به اشتباه امتیاز ثبت نشوند؛ خروج از انتهای پیست امتیاز حریف است.",
      en: "The 14-meter-long, 1.5–2m-wide conductive metallic fencing strip grounded so floor hits don't register; retreating off the rear boundary line awards a point to the opponent.",
    },
    analogy: {
      fa: "یک راهروی ۱۴ متری بدون راه فرار به چپ و راست؛ کل نبرد روی یک محور یک‌بعدی فاصله‌سنجی می‌چرخد.",
      en: "A one-dimensional 14-meter hallway where footwork distance and timing are everything.",
    },
    inConversation: {
      fa: "«تا دو متر آخر پیست عقب رفته بود و یک قدم دیگر مساوی با از دست دادن امتیاز بود.»",
      en: "“Backed into the final two-meter warning zone of the piste, one more step meant conceding a touch.”",
    },
    related: ["Lunge (Fencing)", "Fleche", "Right of Way"],
    spotlight: "olympic-summer",
  },
  {
    term: "Modern Pentathlon",
    fa: "پنج‌گانهٔ مدرن (المپیک)",
    category: "precision-fencing",
    definition: {
      fa: "یکی از منحصربه‌فردترین و کمترشناخته‌شده‌ترین ورزش‌های المپیک با طراحی پیر دو کوبرتن: یک ورزشکار باید هم‌زمان در پنج رشتهٔ کاملاً متفاوت شمشیربازی (اپه)، شنای ۲۰۰ متر، دو با موانع، تیراندازی لیزری و دو صحرانوردی رقابت کند.",
      en: "One of the Olympics' most eclectic all-round tests (created by Baron de Coubertin): one athlete competes across Épée Fencing, 200m Swimming, Obstacle Course, and Laser-Run.",
    },
    analogy: {
      fa: "مثل آزمون مأمور همه‌فن‌حریف قرن نوزدهم — از ۲۰۰۸ به بعد بخش دو و تیراندازی در «لیزر-ران» ترکیب شده و پس از پاریس ۲۰۲۴ اسب‌سواری جای خود را به مسیر موانع داد.",
      en: "Designed as the ultimate complete athlete test—combining pool speed, épée nerves, ninja-style obstacles, and shooting under fatigue.",
    },
    inConversation: {
      fa: "«در پنج‌گانهٔ مدرن، برنده در آخرین بخش یعنی Laser-Run با استارت تعقیبی مشخص می‌شود.»",
      en: "“Modern Pentathlon culminates in a handicap-start Laser-Run where first across the line wins gold.”",
    },
    related: ["Laser-Run", "Épée (Fencing)", "Biathlon"],
    spotlight: "olympic-summer",
  },
  {
    term: "Laser-Run",
    fa: "لیزر-ران (دو و تیراندازی لیزری)",
    category: "precision-fencing",
    definition: {
      fa: "بخش فینال هیجان‌انگیز پنج‌گانهٔ مدرن: پنج دور دو ۶۰۰ متری در ترکیب با چهار نوبت تیراندازی با تپانچهٔ لیزری بی‌خطر به ۵ هدف سبز در حداکثر ۵۰ ثانیه؛ هرکس اول از خط پایان بگذرد قهرمان است.",
      en: "The dramatic finale of Modern Pentathlon: five 600m running laps interspersed with four laser-pistol shooting stops where athletes must hit 5 targets within 50 seconds.",
    },
    analogy: {
      fa: "نسخهٔ تابستانی بیاتلون اما با تپانچهٔ لیزریِ بدون گلوله و شروع تعقیبیِ بر اساس امتیاز رشته‌های قبلی.",
      en: "Summer's fast-paced cousin of biathlon—sprinting with a laser pistol where steady hands overtake faster runners.",
    },
    inConversation: {
      fa: "«با وجود شروع از رتبهٔ ششم، چهار سری تیراندازی زیر ۹ ثانیه در لیزر-ران او را به مدال طلا رساند.»",
      en: "“Starting sixth in the Laser-Run, four sub-9-second shooting splits catapulted her to gold.”",
    },
    related: ["Modern Pentathlon", "Biathlon", "Bullseye (X-Ring)"],
    spotlight: "niche",
  },
  {
    term: "Recurve Bow",
    fa: "کمان ریکرو (کمان المپیکی)",
    category: "precision-fencing",
    definition: {
      fa: "تنها نوع کمان حاضر در بازی‌های المپیک که سر شاخه‌هایش رو به جلو خمیده شده تا انرژی بیشتری ذخیره کند و بدون قرقره و عدسی بزرگنمایی صرفاً با قدرت پشت و دقت کماندار کشیده می‌شود.",
      en: "The only bow style used in the Olympic Games—featuring tips that curve away from the archer to store extra energy, drawn purely by back tension without pulleys or magnifying lenses.",
    },
    analogy: {
      fa: "برخلاف کمان کامپوند (قرقره‌دار) که در انتهای کشش سبک می‌شود، در ریکرو باید کل ۲۰ کیلو فشار را هنگام نشانه رفتن روی ۷۰ متر با عضلات کمر نگه داری.",
      en: "Unlike compound bows that relieve draw weight via cams, recurve archers hold full 40–50 lb tension steady while aiming 70 meters away.",
    },
    inConversation: {
      fa: "«در ریکرو المپیک، کمانداران از فاصلهٔ ۷۰ متری به دایرهٔ ۱۰ امتیازی به قطر ۱۲.۲ سانتی‌متر شلیک می‌کنند.»",
      en: "“Olympic recurve archers shoot 70 meters at a 12.2-centimeter 10-ring—roughly the width of a CD.”",
    },
    related: ["Compound Bow", "Bullseye (X-Ring)", "Anchor Point"],
    spotlight: "olympic-summer",
  },
  {
    term: "Compound Bow",
    fa: "کمان کامپوند (قرقره‌دار)",
    category: "precision-fencing",
    definition: {
      fa: "کمان مدرن مجهز به سیستم قرقره‌ها و کابل (Cam System) که با مکانیسم Let-Off تا ۸۰٪ از فشار نگه‌داشتن زه را کم می‌کند و همراه با عدسی و ماشهٔ رهاساز دقتی فوق‌العاده از ۵۰ متر می‌سازد.",
      en: "A modern pulley-and-cam bow whose mechanical let-off reduces holding weight by up to 80%, paired with a magnified scope and mechanical release aid for laser-like accuracy.",
    },
    analogy: {
      fa: "مثل دندهٔ کمکی در دوچرخه؛ کمک می‌کند هنگام نشانه‌گیری دستت نلرزد و به همین دلیل رقابت کامپوند بازی «میلی‌مترها» است.",
      en: "Mechanical leverage lets compound archers hold rock-steady—meaning matches are often decided by inner X-rings.",
    },
    inConversation: {
      fa: "«در مسابقات کمان کامپوند، امتیاز کامل ۱۵۰ از ۱۵۰ غیرعادی نیست و برنده با تعداد X مشخص می‌شود.»",
      en: "“In elite compound archery, perfect 150s happen regularly and tiebreakers come down to X-count.”",
    },
    related: ["Recurve Bow", "Bullseye (X-Ring)", "Anchor Point"],
    spotlight: "niche",
  },
  {
    term: "Anchor Point",
    fa: "نقطهٔ تکیه‌گاه (کمانداری)",
    category: "precision-fencing",
    definition: {
      fa: "نقطهٔ ثابت و تکراری روی فک یا چانه که دستِ کشندهٔ زه در هر تیراندازی دقیقاً روی آن قفل می‌شود تا طول کشش و خط دید در تمام پرتاب‌ها یکسان بماند.",
      en: "The exact, repeatable facial reference point (usually under the jaw) where the archer's drawing hand locks on every shot to keep draw length and sight alignment identical.",
    },
    analogy: {
      fa: "مثل سه‌پایهٔ دوربین عکاسی؛ اگر نقطهٔ تماس روی چانه فقط ۲ میلی‌متر جابه‌جا شود، تیر در ۷۰ متر ۱۰ سانتی‌متر منحرف می‌شود.",
      en: "Your human tripod mount—shifting the anchor by 2 millimeters moves the arrow by centimeters at 70 meters.",
    },
    inConversation: {
      fa: "«تمام تیرها یکدست بالا رفتند چون نقطهٔ تکیه‌گاه زیر چانه‌ات کمی پایین آمده بود.»",
      en: "“Your group drifted high because your anchor point slipped slightly below your jawline.”",
    },
    related: ["Recurve Bow", "Compound Bow", "Bullseye (X-Ring)"],
  },
  {
    term: "Bullseye (X-Ring)",
    fa: "خال مرکزی / حلقهٔ X",
    category: "precision-fencing",
    definition: {
      fa: "داخلی‌ترین دایره در میانهٔ حلقهٔ ۱۰ امتیازی در تیراندازی و کمانداری؛ امتیاز عددی آن همان ۱۰ است اما در صورت تساوی امتیاز کل، تعداد X برنده را مشخص می‌کند (و در تیراندازی فینال تا دهم امتیاز مثل ۱۰.۹ ثبت می‌شود).",
      en: "The innermost center ring inside the 10-zone in archery and target shooting—worth 10 points (or up to 10.9 in decimal finals) and serving as the primary tiebreaker.",
    },
    analogy: {
      fa: "نقطهٔ «دهِ واقعی» در دل ده؛ نشان می‌دهد تیر نه لب مرز بلکه دقیقاً در قلب هدف نشسته است.",
      en: "The bullseye inside the bullseye—proving dead-center repeatability when scores are tied.",
    },
    inConversation: {
      fa: "«در تیراندازی تفنگ بادی ۱۰ متر، نمرهٔ ۱۰.۹ یعنی اصابت با خطای کمتر از نصف میلی‌متر.»",
      en: "“In 10m air rifle, scoring a 10.9 means hitting a 0.5-millimeter dot from ten meters away.”",
    },
    related: ["Recurve Bow", "Compound Bow", "Prone vs Standing Shooting"],
  },
  {
    term: "Birdie / Eagle / Par",
    fa: "بردی، ایگل و پار (امتیازدهی گلف)",
    category: "precision-fencing",
    definition: {
      fa: "سیستم استاندارد امتیازدهی در گلف و دیسک‌گلف: «پار» تعداد ضربهٔ استاندارد هر چاله است (مثلاً ۴)، یک ضربه کمتر «بردی» (-1)، دو ضربه کمتر «ایگل» (-2) و یک ضربه بیشتر «بوگی» (+1) نام دارد.",
      en: "The scoring scale of golf and disc golf: Par is the expected strokes for a hole, Birdie is 1 under par (-1), Eagle is 2 under (-2), and Bogey is 1 over (+1).",
    },
    analogy: {
      fa: "مثل بودجهٔ ضربه برای هر مرحله — برعکس بیشتر ورزش‌ها، در گلف «عدد منفی‌تر» یعنی عملکرد بهتر!",
      en: "A stroke budget per hole—unlike most sports, going further below zero (-12) wins the tournament.",
    },
    inConversation: {
      fa: "«با یک پات هشت‌متری در چالهٔ هجدهم بردی زد و با امتیاز ۱۳ زیر پار قهرمان شد.»",
      en: "“Draining an 8-meter birdie putt on 18 secured the title at 13 under par.”",
    },
    related: ["Disc Golf (Hyzer)", "Bullseye (X-Ring)", "Handicap"],
  },
  {
    term: "Handicap",
    fa: "هندیکپ (امتیاز توازن سطح)",
    category: "precision-fencing",
    definition: {
      fa: "شاخص عددی در گلف، بولینگ، چوگان و برخی مسابقات دوی تعقیبی که اختلاف سطح دو بازیکن مبتدی و حرفه‌ای را جبران می‌کند تا بتوانند رقابت عادلانه داشته باشند.",
      en: "A numerical rating of a player's skill level (in golf, polo, or bowling) that adjusts scores so beginners and seasoned players can compete fairly head-to-head.",
    },
    analogy: {
      fa: "مثل دادن ۱۰ متر آوانس به دوندهٔ تازه‌کار تا هر دو برای شکستن رکورد شخصی خود بجنگند.",
      en: "A built-in equalizer allowing players of wildly different abilities to enjoy a genuinely competitive match.",
    },
    inConversation: {
      fa: "«هندیکپ او در گلف به ۶ رسیده؛ یعنی به‌طور میانگین فقط ۶ ضربه بیشتر از پار زمین می‌زند.»",
      en: "“He plays off a 6 handicap—averaging roughly six strokes over course par.”",
    },
    related: ["Birdie / Eagle / Par", "Elo Rating", "Laser-Run"],
  },
];
