import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Glossary terms for Python, Go, Java/Spring, C#/.NET & Game Dev depth (25 terms).
 */
export const languagesEcosystemsTerms: GlossaryTerm[] = [
  {
    term: "Python Decorator",
    fa: "دکوریتور پایتون",
    category: "fundamentals",
    definition: {
      fa: "تابعی که یک تابع یا کلاس دیگر را می‌گیرد و بدون تغییر کد داخلی آن، رفتار اضافی (مثل لاگ‌گیری، کش یا بررسی مجوز) به آن می‌افزاید و با علامت @ نوشته می‌شود.",
      en: "A higher-order callable applied with @syntax that wraps a function or class to add cross-cutting behavior — such as logging, caching, or authorization — without mutating its body.",
    },
    analogy: {
      fa: "مثل قاب محافظ روی گوشی: کارکرد اصلی گوشی دست نمی‌خورد ولی یک لایهٔ اضافه مثل ضدضربه یا نگه‌دارنده دور آن قرار می‌گیرد.",
      en: "Like snapping a protective case onto a phone: the core device stays untouched while gaining extra capabilities around it.",
    },
    related: ["Function", "Python Generator"],
  },
  {
    term: "Python Generator",
    fa: "ژنراتور پایتون",
    category: "fundamentals",
    definition: {
      fa: "تابعی با کلیدواژهٔ yield که به‌جای ساختن کل لیست در حافظه، عناصر را تنبلانه (Lazy) یکی‌یکی در زمان نیاز تولید می‌کند و حافظهٔ O(1) مصرف می‌کند.",
      en: "A function using yield that produces items lazily one at a time on demand instead of materializing an entire list in memory, keeping memory overhead O(1).",
    },
    analogy: {
      fa: "مثل دستگاه نوبت‌دهی که هر بار یک بلیت چاپ می‌کند به‌جای اینکه اول صبح یک میلیون بلیت چاپ کند و روی میز بریزد.",
      en: "Like a ticket dispenser printing one number whenever someone pulls, rather than printing a million tickets upfront.",
    },
    related: ["Python Decorator", "Memory Management"],
  },
  {
    term: "asyncio",
    fa: "هم‌روندی ناهمگام پایتون",
    category: "backend",
    definition: {
      fa: "کتابخانهٔ استاندارد پایتون برای نوشتن کد هم‌روند I/O-bound با async/await روی یک Event Loop تک‌رشته‌ای؛ برای هزاران درخواست هم‌زمان شبکه عالی است اما کارهای سنگین CPU را مسدود می‌کند.",
      en: "Python's standard-library event loop for single-threaded cooperative multitasking with async/await — ideal for thousands of concurrent network I/O operations, though CPU-heavy code must be offloaded.",
    },
    analogy: {
      fa: "مثل آشپزی که تا آب روی اجاق بجوشد بیکار نمی‌ایستد و سالاد خرد می‌کند، اما فقط یک جفت دست دارد پس کارهای سنگین باید به نیروی کمکی سپرده شوند.",
      en: "Like a single chef chopping salad while water boils — juggling many waiting tasks smoothly, while offloading heavy grinding to a helper.",
    },
    related: ["GIL (Global Interpreter Lock)", "FastAPI"],
  },
  {
    term: "Pydantic",
    fa: "اعتبارسنجی دادهٔ پایدنتیک",
    category: "backend",
    definition: {
      fa: "کتابخانهٔ محبوب پایتون (با هستهٔ Rust در نسخهٔ ۲) که از Type Hintها برای اعتبارسنجی، تبدیل نوع و سریال‌سازی JSON در زمان اجرا استفاده می‌کند و ستون فقرات FastAPI است.",
      en: "A widely used Python library (powered by a Rust core in v2) that turns standard type hints into fast runtime data validation, parsing, and JSON serialization — forming the backbone of FastAPI.",
    },
    analogy: {
      fa: "مثل فرم‌پذیرش دقیق فرودگاه که قبل از ورود مسافر، مطمئن می‌شود تاریخ، شماره گذرنامه و مقصد همگی قالب درست دارند.",
      en: "Like an automated border checkpoint verifying every field's format and types before data ever reaches your business logic.",
    },
    related: ["FastAPI", "API"],
  },
  {
    term: "Goroutine",
    fa: "گوروتین در Go",
    category: "backend",
    definition: {
      fa: "واحد اجرای فوق‌سبک در زبان Go که توسط زمان‌بند GMP روی تعداد محدودی نخ سیستم‌عامل مالتی‌پلکس می‌شود، تنها با حدود ۲ کیلوبایت پشتهٔ پویا شروع می‌شود و اجرای صدها هزار کار هم‌زمان را ساده می‌کند.",
      en: "An ultra-lightweight concurrent execution unit in Go multiplexed onto OS threads by the GMP runtime scheduler, starting with a ~2 KB growable stack so programs can spawn hundreds of thousands cheaply.",
    },
    analogy: {
      fa: "مثل صدها پروندهٔ سبک روی میز چند کارمند ماهر: به‌جای استخدام صد هزار کارمند (OS Thread)، همان چند کارمند سریع بین پرونده‌ها جابه‌جا می‌شوند.",
      en: "Like hundreds of lightweight folders handled by a small pool of skilled workers instead of hiring a separate employee per task.",
    },
    related: ["Go Channel", "Concurrency vs Parallelism"],
  },
  {
    term: "Go Channel",
    fa: "کانال ارتباطی Go",
    category: "backend",
    definition: {
      fa: "لولهٔ امن و تایپ‌شده در Go برای ارسال و دریافت پیام و همگام‌سازی میان گوروتین‌ها؛ بازتاب شعار معروف Go: «حافظه را با ارتباط به اشتراک بگذارید، نه ارتباط را با حافظهٔ مشترک».",
      en: "A typed, concurrency-safe conduit in Go for passing values and synchronizing between goroutines — embodying Go's maxim: 'Share memory by communicating, don't communicate by sharing memory.'",
    },
    analogy: {
      fa: "مثل لولهٔ پنوماتیک نامه بین دو بخش شرکت: هم پیام را منتقل می‌کند و هم لحظهٔ تحویل دو طرف را با هم هماهنگ می‌کند.",
      en: "Like a pneumatic tube between desks: it both transfers the payload and coordinates the handoff between sender and receiver.",
    },
    related: ["Goroutine", "Race Condition"],
  },
  {
    term: "Escape Analysis",
    fa: "تحلیل فرار حافظه در کامپایلر",
    category: "fundamentals",
    definition: {
      fa: "فاز تحلیل ایستا در کامپایلرهایی مانند Go و JVM که بررسی می‌کند آیا ارجاع به یک متغیر از محدودهٔ تابع خارج می‌شود یا نه؛ اگر فرار نکند روی Stack سریع تخصیص می‌یابد و فشار GC کم می‌شود.",
      en: "A compiler optimization pass (used in Go, JVM, etc.) determining whether a value's lifetime outlives its function frame; non-escaping values stay on the fast stack instead of allocating on the GC-managed heap.",
    },
    analogy: {
      fa: "مثل تصمیم اینکه یادداشت کوتاه را روی میز کناری بنویسید و بعد از جلسه دور بیندازید (Stack)، یا بایگانی رسمی کنید تا بعداً تیم بایگانی تمیزش کند (Heap).",
      en: "Like deciding whether a scratch note stays on your desk and vanishes after the call (stack) or must be filed in the archive for later cleanup (heap).",
    },
    related: ["Garbage Collection", "Memory Management"],
  },
  {
    term: "Go Context",
    fa: "بستر لغو و زمان‌بندی Go",
    category: "backend",
    definition: {
      fa: "نوع context.Context در Go که مهلت زمانی (Deadline/Timeout)، سیگنال لغو (Cancellation) و داده‌های محدود به درخواست را در تمام لایه‌های تماس از HTTP تا دیتابیس منتشر می‌کند.",
      en: "Go's standard context.Context carrier that propagates cancellation signals, deadlines/timeouts, and request-scoped metadata across API boundaries and goroutine trees.",
    },
    analogy: {
      fa: "مثل سوت پایان داور که به‌محض لغو درخواست کاربر، هم‌زمان به تمام کارگران درگیر خبر می‌دهد کار اضافی را متوقف کنند.",
      en: "Like a referee's whistle heard across the whole field so every downstream query and goroutine stops immediately when a client cancels or times out.",
    },
    related: ["Goroutine", "Structured Concurrency"],
  },
  {
    term: "Spring Boot",
    fa: "فریم‌ورک اسپرینگ بوت جاوا",
    category: "backend",
    definition: {
      fa: "فریم‌ورک پیشرو در اکوسیستم جاوا که با پیکربندی خودکار (Auto-Configuration)، سرور وب توکار و تزریق وابستگی، ساخت سرویس‌های بک‌اند و میکروسرویس‌های آمادهٔ تولید را سریع می‌کند.",
      en: "Java's flagship backend framework built on Spring that eliminates boilerplate through auto-configuration, embedded web servers, dependency injection, and production-ready observability.",
    },
    analogy: {
      fa: "مثل کارگاه مجهزی که برق، تهویه و میز کارش از پیش آماده شده تا شما مستقیم سراغ ساخت محصول اصلی بروید.",
      en: "Like a pre-wired workshop with power, tooling, and safety checks ready out of the box so you focus on building your product.",
    },
    related: ["Bean Scope", "JPA & Hibernate"],
  },
  {
    term: "Virtual Threads (Project Loom)",
    fa: "نخ‌های مجازی جاوا",
    category: "backend",
    definition: {
      fa: "نخ‌های سبک مدیریت‌شده توسط JVM (از Java 21) که هنگام عملیات I/O مسدودکننده، خودکار از نخ سیستم‌عامل جدا می‌شوند تا میلیون‌ها درخواست هم‌زمان با کد سادهٔ مسدودکننده اجرا شوند.",
      en: "Lightweight JVM-managed threads introduced in Java 21 that automatically unmount from OS carrier threads on blocking I/O, letting straightforward blocking code scale to millions of concurrent requests.",
    },
    analogy: {
      fa: "مثل چند صندوقدار حرفه‌ای که هر وقت مشتری منتظر تایید کارت بانک است، پرونده‌اش را کنار می‌گذارند و مشتری بعدی را راه می‌اندازند.",
      en: "Like bank tellers who seamlessly pause a waiting customer's file and serve the next person without hiring an extra teller per customer.",
    },
    related: ["JVM", "Goroutine"],
  },
  {
    term: "JPA & Hibernate",
    fa: "لایهٔ ماندگاری جاوا و هایبرنت",
    category: "database",
    definition: {
      fa: "JPA استاندارد نگاشت اشیای جاوا به جداول رابطه‌ای است و Hibernate محبوب‌ترین پیاده‌سازی آن که Entityها، کش سطح اول، Lazy Loading و تولید SQL را مدیریت می‌کند.",
      en: "JPA is Java's standard ORM specification and Hibernate is its dominant implementation, managing entity lifecycles, first-level caching, lazy loading, and SQL generation.",
    },
    analogy: {
      fa: "JPA مثل دفترچهٔ مقررات رانندگی و Hibernate مثل خود ماشین است که طبق آن مقررات اشیای جاوا را به سطرهای دیتابیس ترجمه می‌کند.",
      en: "JPA is the official rulebook while Hibernate is the engine implementing it to translate Java objects to and from relational rows.",
    },
    related: ["ORM", "N+1 Problem"],
  },
  {
    term: "G1GC & ZGC",
    fa: "جمع‌آورنده‌های زبالهٔ مدرن JVM",
    category: "fundamentals",
    definition: {
      fa: "دو الگوریتم مدرن Garbage Collection در JVM: G1GC حافظه را به ناحیه‌ها تقسیم کرده و تعادل میان توان عملیاتی و مکث کوتاه می‌سازد، و ZGC با مکث‌های زیر یک میلی‌ثانیه برای Heapهای بسیار بزرگ طراحی شده است.",
      en: "Two modern JVM garbage collectors: G1GC splits the heap into regions to balance throughput and predictable pauses, while Generational ZGC achieves sub-millisecond pauses even on multi-gigabyte heaps.",
    },
    analogy: {
      fa: "مثل نظافتچی‌های حرفه‌ای که به‌جای تعطیل‌کردن کل فروشگاه برای تمیزکاری، بخش‌به‌بخش و در حین کار مشتری‌ها محیط را مرتب می‌کنند.",
      en: "Like janitors cleaning one aisle at a time while the store stays open, instead of shutting the entire building down.",
    },
    related: ["JVM", "Garbage Collection"],
  },
  {
    term: "Bean Scope",
    fa: "دامنهٔ عمر Bean در اسپرینگ",
    category: "backend",
    definition: {
      fa: "تعیین می‌کند کانتینر Spring چه تعداد نمونه از یک شیء (Bean) بسازد و چقدر نگه دارد: Singleton (پیش‌فرض، یک نمونهٔ مشترک)، Prototype (هر بار نمونهٔ جدید)، Request یا Session.",
      en: "Defines how many instances of a Spring-managed bean the IoC container creates and how long they live — most commonly Singleton (default shared instance), Prototype (new per request), Request, or Session.",
    },
    analogy: {
      fa: "Singleton مثل یک دستگاه پرینتر مشترک در طبقه است، اما Prototype مثل یک لیوان یک‌بارمصرف اختصاصی برای هر نفر.",
      en: "Singleton is one shared office printer for everyone; Prototype is a fresh disposable cup handed out each time.",
    },
    related: ["Spring Boot", "Middleware"],
  },
  {
    term: "LINQ",
    fa: "زبان پرس‌وجوی یکپارچه در C#",
    category: "fundamentals",
    definition: {
      fa: "قابلیت یکپارچه در C# و .NET برای نوشتن پرس‌وجوهای تایپ‌امن (مثل Where، Select، GroupBy) با یک نحو واحد روی مجموعه‌های حافظه، دیتابیس (EF Core) و XML.",
      en: "Language Integrated Query in C# and .NET — a unified, type-safe syntax (Where, Select, GroupBy) for querying in-memory collections, SQL databases via EF Core, and structured data.",
    },
    analogy: {
      fa: "مثل یک ریموت کنترل واحد که هم تلویزیون، هم کولر و هم سیستم صوتی را با همان دکمه‌های آشنا کنترل می‌کند.",
      en: "Like one universal query language that works identically whether you're filtering an in-memory list or a remote SQL table.",
    },
    related: ["IQueryable vs IEnumerable", "Entity Framework Core"],
  },
  {
    term: "IQueryable vs IEnumerable",
    fa: "تفاوت کوئری سمت سرور و حافظه در .NET",
    category: "backend",
    definition: {
      fa: "IEnumerable فیلترها را پس از خواندن داده در حافظهٔ اپلیکیشن اجرا می‌کند، اما IQueryable درخت عبارت (Expression Tree) می‌سازد تا فیلتر به SQL ترجمه شود و در دیتابیس اجرا گردد.",
      en: "IEnumerable executes LINQ filters in application memory after fetching rows, whereas IQueryable captures an expression tree so the provider translates filters into SQL executed on the database server.",
    },
    analogy: {
      fa: "IEnumerable یعنی کل انبار را بیاورید خانه و آنجا پنج کالا جدا کنید؛ IQueryable یعنی لیست دقیق همان پنج کالا را به انباردار بدهید تا فقط آن‌ها را بفرستد.",
      en: "IEnumerable hauls the whole warehouse home before sorting; IQueryable sends the filter to the warehouse so only matching items ship.",
    },
    related: ["LINQ", "Entity Framework Core"],
  },
  {
    term: "Span<T>",
    fa: "پنجرهٔ حافظهٔ بدون تخصیص در C#",
    category: "fundamentals",
    definition: {
      fa: "ساختار ref struct در .NET که نمای ایمن و بدون تخصیص حافظه (Zero-Allocation) روی بخشی از آرایه، رشته یا حافظهٔ Stack فراهم می‌کند و کارایی پارس‌کردن و پردازش بافر را چشمگیر بالا می‌برد.",
      en: "A stack-only ref struct in .NET providing a type-safe, zero-allocation slice over contiguous memory (arrays, strings, or stack buffers) to eliminate GC pressure in hot paths.",
    },
    analogy: {
      fa: "مثل گذاشتن دو نشانگر کتاب روی چند صفحه از یک کتاب به‌جای فتوکپی‌کردن آن صفحات در یک دفتر جدید.",
      en: "Like placing two bookmarks around a paragraph instead of photocopying those pages into a brand-new notebook.",
    },
    related: ["Memory Management", "Garbage Collection"],
  },
  {
    term: "Entity Framework Core",
    fa: "ORM رسمی دات‌نت (EF Core)",
    category: "database",
    definition: {
      fa: "فریم‌ورک مدرن ORM مایکروسافت برای .NET که با DbContext، Migrationها، Change Tracking و ترجمهٔ کوئری‌های LINQ به SQL کار با پایگاه‌داده‌های رابطه‌ای را ساده می‌کند.",
      en: "Microsoft's modern cross-platform ORM for .NET featuring DbContext, schema migrations, change tracking, and LINQ-to-SQL translation.",
    },
    analogy: {
      fa: "مثل حسابداری که تغییرات روی فرم‌های C# شما را زیر نظر دارد و در لحظهٔ ذخیره، دقیق‌ترین دستورات SQL را برای دیتابیس ارسال می‌کند.",
      en: "Like an accountant tracking edits on your C# models and emitting the exact SQL updates when you call SaveChanges.",
    },
    related: ["ORM", "IQueryable vs IEnumerable"],
  },
  {
    term: "ValueTask",
    fa: "تسک کم‌هزینهٔ C# در مسیر همگام",
    category: "fundamentals",
    definition: {
      fa: "ساختار مقداری در C# برای متدهای async که بیشتر مواقع پاسخ را فوری از کش یا بافر آماده برمی‌گردانند؛ از تخصیص شیء Task روی Heap در مسیر پرسرعت جلوگیری می‌کند.",
      en: "A value-type alternative to Task<T> in C# for hot-path async methods that frequently complete synchronously (e.g., cache hits), avoiding unnecessary heap allocations.",
    },
    analogy: {
      fa: "اگر کتاب دم دست باشد همان‌جا تحویل می‌دهند بدون آنکه قبض رسید (Task) چاپ کنند؛ فقط وقتی باید از انبار بیاید قبض صادر می‌شود.",
      en: "If the item is right on the counter, it's handed over without printing a claim ticket (heap Task); a ticket is allocated only when waiting is actually needed.",
    },
    related: ["Span<T>", "Boxing & Unboxing"],
  },
  {
    term: "Boxing & Unboxing",
    fa: "بسته‌بندی نوع مقداری روی Heap",
    category: "fundamentals",
    definition: {
      fa: "تبدیل یک نوع مقداری (مثل int در C# یا Java) به شیء ارجاعی روی Heap (Boxing) و بازکردن مجدد آن (Unboxing)؛ در حلقه‌های پرتکرار باعث تخصیص اضافی و فشار روی GC می‌شود.",
      en: "Wrapping a stack value type (like int) inside a heap-allocated reference object (boxing) and extracting it back (unboxing) — a common hidden source of GC pressure in tight loops.",
    },
    analogy: {
      fa: "مثل گذاشتن هر سکه در یک جعبهٔ کادویی جداگانه فقط برای اینکه کنار بسته‌های بزرگ جا بگیرد و بعد دوباره بازکردن تک‌تک جعبه‌ها.",
      en: "Like gift-wrapping every single coin in its own box just to store it in an object crate, then unwrapping it to spend it.",
    },
    related: ["Garbage Collection", "Large Object Heap (LOH)"],
  },
  {
    term: "Large Object Heap (LOH)",
    fa: "بخش اشیای بزرگ حافظه در .NET",
    category: "fundamentals",
    definition: {
      fa: "بخش ویژه‌ای از حافظهٔ .NET برای اشیای بزرگ‌تر از ۸۵ کیلوبایت (مثل آرایه‌های بزرگ) که به‌طور پیش‌فرض فشرده‌سازی نمی‌شود و فقط در Gen 2 جمع‌آوری می‌شود؛ استفاده از ArrayPool از تکه‌تکه‌شدنش جلوگیری می‌کند.",
      en: "A specialized .NET GC heap segment for objects 85 KB or larger (such as big byte arrays) collected only during full Gen 2 sweeps and not compacted by default — mitigated with ArrayPool<T>.",
    },
    analogy: {
      fa: "مثل پارکینگ مخصوص کامیون‌ها: اگر کامیون‌های مختلف مدام بیایند و بروند، جاهای خالی پراکنده می‌ماند و جابه‌جایی آن‌ها بسیار پرهزینه است.",
      en: "Like a heavy-truck parking lot: constantly allocating and discarding huge buffers leaves fragmented gaps that are expensive to reorganize.",
    },
    related: ["Garbage Collection", "Span<T>"],
  },
  {
    term: "ASP.NET Core Middleware",
    fa: "خط لولهٔ میان‌افزار ASP.NET Core",
    category: "backend",
    definition: {
      fa: "زنجیره‌ای مرتب از کامپوننت‌ها در ASP.NET Core که هر درخواست HTTP به‌ترتیب از آن‌ها عبور می‌کند و پاسخ در مسیر برگشت دوباره از همان‌ها می‌گذرد؛ ترتیب ثبت آن‌ها برای احراز هویت و CORS حیاتی است.",
      en: "An ordered request/response pipeline in ASP.NET Core where each component inspects or transforms the HTTP context before calling next() and again on the way back — making registration order critical.",
    },
    analogy: {
      fa: "مثل چند لایه گیت ورودی و خروجی که مسافر هنگام ورود از ۱ تا ۵ رد می‌شود و موقع خروج از ۵ تا ۱ برمی‌گردد.",
      en: "Like nested security gates you pass through in order 1-to-5 on entry and reverse 5-to-1 on the way out.",
    },
    related: ["Middleware", "Endpoint"],
  },
  {
    term: "Structured Concurrency",
    fa: "هم‌روندی ساختاریافته",
    category: "fundamentals",
    definition: {
      fa: "الگوی مدرن هم‌روندی (در Python TaskGroup، Go errgroup، Kotlin Coroutines و Java) که عمر تمام کارهای فرزند را به یک بلوک والد محدود می‌کند تا هیچ تسک یتیم یا نشت منبعی باقی نماند.",
      en: "A modern concurrency model (Python TaskGroup, Go errgroup, Kotlin scopes, Java) tying child task lifetimes to a lexical parent scope so errors propagate cleanly and no background tasks leak.",
    },
    analogy: {
      fa: "مثل یک تیم ماموریت که رهبر تیم قبل از ترک محل مطمئن می‌شود همهٔ اعضا برگشته‌اند یا در صورت خطای یکی، بقیه هم متوقف می‌شوند.",
      en: "Like a squad leader who never leaves a scope until every spawned worker has finished or been cleanly cancelled on failure.",
    },
    related: ["Go Context", "asyncio"],
  },
  {
    term: "Data-Oriented Design",
    fa: "طراحی داده‌محور برای کش CPU",
    category: "systems-gamedev",
    definition: {
      fa: "رویکرد معماری در بازی‌سازی و سیستم‌های پرسرعت که داده‌ها را بر اساس الگوی دسترسی واقعی در آرایه‌های پیوسته (Struct of Arrays) می‌چیند تا Cache Miss پردازنده به حداقل برسد.",
      en: "A performance-first architecture popular in game engines and systems software that lays data out contiguously (Struct of Arrays) around real access patterns to maximize CPU cache hits.",
    },
    analogy: {
      fa: "مثل چیدن تمام پیچ‌های هم‌سایز در یک کشوی کنار دست به‌جای اینکه برای هر پیچ به یک جعبهٔ متفاوت در اتاق دیگر بروید.",
      en: "Like packing all screws of the same size in one tray within arm's reach instead of walking across the room for each item.",
    },
    related: ["Entity-Component-System (ECS)", "Memory Management"],
  },
  {
    term: "PBR (Physically Based Rendering)",
    fa: "رندرینگ مبتنی بر فیزیک",
    category: "systems-gamedev",
    definition: {
      fa: "مدل سایه‌زنی استاندارد بازی‌های مدرن که واکنش نور با سطح را با پارامترهای فیزیکی مثل Albedo، Metallic و Roughness و اصل پایستگی انرژی شبیه‌سازی می‌کند تا متریال در هر نوری طبیعی دیده شود.",
      en: "The modern game-graphics shading model simulating light-surface interaction using physical parameters (albedo, metallic, roughness) and energy conservation so materials look realistic under any lighting.",
    },
    analogy: {
      fa: "به‌جای نقاشی‌کردن سایه روی جسم، جنس واقعی سطح (فلز صیقلی یا چوب مات) را تعریف می‌کنید تا زیر هر چراغی طبیعی رفتار کند.",
      en: "Instead of painting fake highlights onto a texture, you describe real surface properties so metal and matte wood react naturally to any light.",
    },
    related: ["Shader", "Deferred Rendering"],
  },
  {
    term: "Deferred Rendering",
    fa: "رندرینگ معوق در گرافیک بازی",
    category: "systems-gamedev",
    definition: {
      fa: "تکنیک رندرینگ دوگذره که در گذر اول هندسه و ویژگی‌های سطح را در G-Buffer ذخیره می‌کند و در گذر دوم نورپردازی را فقط برای پیکسل‌های قابل‌دیدن حساب می‌کند؛ برای صحنه‌های پرنور عالی است اما روی شفافیت محدودیت دارد.",
      en: "A two-pass rendering pipeline that writes visible geometry attributes into a G-Buffer first and computes lighting per screen pixel second — scaling cleanly to hundreds of dynamic lights, though transparent objects still need a forward pass.",
    },
    analogy: {
      fa: "اول یک عکس از تمام سطوح قابل‌دیدن صحنه می‌گیرید و بعد چراغ‌ها را فقط روی همان سطوحی می‌تابانید که پشت دیوار پنهان نشده‌اند.",
      en: "First record only the surfaces actually visible to the camera, then calculate lighting once for those visible pixels instead of occluded objects behind walls.",
    },
    related: ["PBR (Physically Based Rendering)", "Shader"],
  },
];
