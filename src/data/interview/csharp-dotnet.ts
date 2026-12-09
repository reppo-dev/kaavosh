import type { InterviewField } from "../schema";

/**
 * DATA FILE — Curated bilingual C# & .NET interview questions (10 questions).
 * Consumed by: /interview hub, /interview/csharp-dotnet page.
 */
export const csharpDotnetInterview: InterviewField = {
  slug: "csharp-dotnet",
  icon: "layers",
  accent: "indigo",
  title: { fa: "مصاحبه سی‌شارپ و دات‌نت (C# / .NET)", en: "C# & .NET Interview" },
  description: {
    fa: "Value vs Reference Type و Boxing، ماشین حالت async/await و ValueTask، تفاوت IEnumerable و IQueryable در LINQ، چرخهٔ عمر DI، حافظهٔ Span<T>، GC و EF Core.",
    en: "Value vs Reference types & boxing, async/await state machines & ValueTask, IEnumerable vs IQueryable (LINQ), DI lifetimes & captive dependencies, Span<T>, GC/LOH, and EF Core.",
  },
  questions: [
    {
      id: "cs-value-vs-reference-types-boxing",
      question: {
        fa: "تفاوت Value Type (`struct`) و Reference Type (`class`) در C# چیست و چرا Boxing و Unboxing در حلقه‌های پرکاربرد به کارایی ضربه می‌زند؟",
        en: "How do Value Types (`struct`) and Reference Types (`class`) differ in C#, and why does Boxing hurt performance in hot loops?",
      },
      difficulty: "junior",
      tags: ["csharp", "dotnet", "memory", "boxing"],
      quickAnswer: {
        fa: "Value Type (`int`, `struct`, `enum`) مستقیماً مقدار را نگه می‌دارد و هنگام انتساب کپی می‌شود (معمولاً روی Stack یا درون شیء والد بدون فشار GC)؛ Reference Type (`class`, `string`, آرایه) روی Heap ساخته می‌شود و ارجاعش منتقل می‌شود. Boxing زمانی است که یک Value Type به `object` یا Interface تبدیل شود و CLR مجبور به تخصیص شیء روی Heap و کپی مقدار شود که فشار GC ایجاد می‌کند.",
        en: "Value types (`struct`, `int`) hold data inline and copy by value (avoiding heap allocations), while reference types (`class`, `string`) live on the GC heap accessed via pointers. Boxing wraps a value type inside a heap-allocated `object` or interface box, adding allocations and GC pressure — avoided via generics (`List<int>` vs `ArrayList`).",
      },
      steps: [
        {
          title: { fa: "استفاده از `readonly struct` و `in` برای پرهیز از کپی مخفی", en: "`readonly struct` to avoid defensive copies" },
          detail: {
            fa: "اگر `struct` بیش از ۱۶ بایت باشد و `readonly` نباشد، فراخوانی متدهای آن از طریق پارامتر `in` می‌تواند باعث کپی دفاعی پنهان توسط کامپایلر شود؛ `readonly struct` این هزینه را حذف می‌کند.",
            en: "Marking immutable structs as `readonly struct` eliminates hidden compiler defensive copies when passed by `in` reference.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت `record class` و `record struct` در C# مدرن چیست؟", en: "When should you choose a `record class` vs a `readonly record struct`?" },
      ],
      visual: "os-memory",
      source: "learn.microsoft.com",
      sources: ["https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/types/boxing-and-unboxing"],
    },
    {
      id: "cs-async-await-statemachine-valuetask",
      question: {
        fa: "`async`/`await` در C# زیرپرده چطور کار می‌کند، چرا `.Result` یا `.Wait()` می‌تواند باعث Deadlock شود و چه زمانی `ValueTask<T>` بهتر از `Task<T>` است؟",
        en: "How does C# `async`/`await` work under the hood, why can `.Result`/`.Wait()` deadlock, and when is `ValueTask<T>` better than `Task<T>`?",
      },
      difficulty: "mid",
      tags: ["csharp", "async-await", "valuetask", "concurrency"],
      quickAnswer: {
        fa: "کامپایلر متد `async` را به یک State Machine تبدیل می‌کند که هنگام انتظار I/O نخ ThreadPool را آزاد کرده و پس از تکمیل ادامهٔ کار را زمان‌بندی می‌کند (هیچ نخ جدیدی برای I/O ساخته نمی‌شود). استفاده از `.Result`/`.Wait()` نخ را مسدود می‌کند و در محیط‌های دارای `SynchronizationContext` باعث Deadlock و در ASP.NET Core باعث Thread Pool Starvation می‌شود. `ValueTask<T>` در مسیرهای داغی که اغلب نتیجه از کش به‌صورت همگام آماده است، تخصیص `Task` روی Heap را حذف می‌کند.",
        en: "The compiler rewrites `async` methods into a state machine that releases the ThreadPool thread during I/O without creating new threads. Blocking with `.Result`/`.Wait()` deadlocks UI synchronization contexts and causes ThreadPool starvation in ASP.NET Core. `ValueTask<T>` eliminates heap `Task` allocations on hot paths that usually complete synchronously (e.g., cache hits).",
      },
      steps: [
        {
          title: { fa: "قوانین حیاتی `ValueTask<T>` و `async void`", en: "`ValueTask` and `async void` rules" },
          detail: {
            fa: "هرگز `async void` ننویسید (مگر Event Handler) چون استثنایش قابل `catch` نیست و پروسه را کرش می‌دهد؛ همچنین یک `ValueTask` را هرگز دوبار `await` نکنید و هم‌زمان به دو مصرف‌کننده ندهید.",
            en: "Avoid `async void` (unhandled exceptions crash the process), and never `await` a `ValueTask<T>` more than once.",
          },
        },
      ],
      followUps: [
        { fa: "در کتابخانه‌های عمومی .NET چرا `ConfigureAwait(false)` مهم است ولی در کد اپلیکیشن ASP.NET Core (که `SynchronizationContext` ندارد) اغلب اختیاری است؟", en: "Why do NuGet libraries call `.ConfigureAwait(false)` while ASP.NET Core apps rarely need it?" },
      ],
      visual: "promise-async",
      source: "learn.microsoft.com",
      sources: ["https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/"],
    },
    {
      id: "cs-ienumerable-vs-iqueryable-linq-deferred",
      question: {
        fa: "تفاوت `IEnumerable<T>` و `IQueryable<T>` در LINQ چیست و ارزیابی معوق (Deferred Execution) چه دام رایجی دارد؟",
        en: "How do `IEnumerable<T>` and `IQueryable<T>` differ in LINQ, and what pitfalls come with Deferred Execution?",
      },
      difficulty: "junior",
      tags: ["csharp", "linq", "ef-core", "sql"],
      quickAnswer: {
        fa: "`IEnumerable<T>` فیلترها را با delegate در حافظهٔ C# اجرا می‌کند؛ اما `IQueryable<T>` درخت عبارت (`Expression<Func<T, bool>>`) می‌سازد تا EF Core آن را به `WHERE`/`ORDER BY` در SQL ترجمه و روی سرور دیتابیس اجرا کند. با Deferred Execution کوئری تا زمان `foreach` یا `ToList()` اجرا نمی‌شود — پس اگر دو بار روی یک `IEnumerable` حلقه بزنید، کوئری یا محاسبه دو بار اجرا می‌شود (Multiple Enumeration).",
        en: "`IEnumerable<T>` executes filters in C# memory via delegates, whereas `IQueryable<T>` builds an `Expression` tree translated by EF Core into server-side SQL (`WHERE`, `TAKE`). Deferred execution delays running the query until materialized (`ToListAsync()`, `foreach`), so iterating twice causes accidental double queries.",
      },
      steps: [
        {
          title: { fa: "فاجعهٔ `.ToList()` زودهنگام قبل از `.Where()`", en: "Avoid premature materialization" },
          detail: {
            fa: "اگر روی `db.Orders` ابتدا `.ToList()` و سپس `.Where(o => o.Total > 100)` بزنید، میلیون‌ها ردیف از دیتابیس به رم سرور دانلود و سپس فیلتر می‌شوند!",
            en: "Calling `.ToList()` before `.Where()` pulls an entire database table into app RAM before filtering.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت `FirstOrDefault` با `SingleOrDefault` در LINQ و اثر آن روی SQL تولیدی (`TOP 1` در برابر `TOP 2`) چیست؟", en: "How do `FirstOrDefaultAsync` and `SingleOrDefaultAsync` differ in generated SQL and semantics?" },
      ],
      visual: "sql-query",
      source: "learn.microsoft.com",
      sources: ["https://learn.microsoft.com/en-us/dotnet/csharp/linq/"],
    },
    {
      id: "dotnet-di-lifetimes-captive-dependency",
      question: {
        fa: "سه طول عمر Dependency Injection در .NET (`Transient`، `Scoped`، `Singleton`) چه تفاوتی دارند و خطای Captive Dependency چیست؟",
        en: "How do .NET DI lifetimes (`Transient`, `Scoped`, `Singleton`) differ, and what is a Captive Dependency bug?",
      },
      difficulty: "junior",
      tags: ["dotnet", "aspnet-core", "di", "architecture"],
      quickAnswer: {
        fa: "`Transient` در هر تزریق یک نمونهٔ جدید می‌سازد؛ `Scoped` یک نمونه به ازای هر درخواست HTTP (مثل `DbContext`)؛ و `Singleton` یک نمونه برای کل عمر اپلیکیشن. Captive Dependency زمانی است که یک سرویس `Scoped` (مثل `DbContext`) داخل یک `Singleton` تزریق شود و تا ابد زنده بماند و میان درخواست‌های هم‌زمان خطا و نشت داده بسازد.",
        en: "`Transient` creates a fresh instance per resolution; `Scoped` creates one per HTTP request (like `DbContext`); `Singleton` lives for the app's lifetime. A Captive Dependency occurs when a `Singleton` injects a `Scoped` service, trapping it for the entire app lifetime and causing concurrency/memory bugs.",
      },
      steps: [
        {
          title: { fa: "استفادهٔ امن از سرویس Scoped داخل BackgroundService", en: "Using Scoped services inside a Singleton worker" },
          detail: {
            fa: "درون `BackgroundService` (که Singleton است)، `IServiceScopeFactory` را تزریق کنید و برای هر واحد کار `using var scope = _scopeFactory.CreateScope()` بسازید.",
            en: "Inject `IServiceScopeFactory` into singletons/background workers and open a fresh `using var scope = factory.CreateScope()` per job.",
          },
        },
      ],
      followUps: [
        { fa: "گزینهٔ `ValidateScopes` در .NET DI چطور خطاهای Captive Dependency را در محیط توسعه همان ابتدای اجرا کشف می‌کند؟", en: "How does ASP.NET Core's `ValidateScopes` catch captive dependencies at startup?" },
      ],
      visual: "http-request",
      source: "learn.microsoft.com",
      sources: ["https://learn.microsoft.com/en-us/dotnet/core/extensions/dependency-injection"],
    },
    {
      id: "cs-idisposable-using-finalizer-gc",
      question: {
        fa: "چه زمانی باید `IDisposable` (یا `IAsyncDisposable`) را پیاده‌سازی کرد، دستور `using` چطور کار می‌کند و چرا نوشتن Finalizer (`~ClassName`) بدون نیاز واقعی به کارایی آسیب می‌زند؟",
        en: "When should a class implement `IDisposable` / `IAsyncDisposable`, and why do unnecessary Finalizers slow down the .NET GC?",
      },
      difficulty: "junior",
      tags: ["csharp", "idisposable", "memory", "gc"],
      quickAnswer: {
        fa: "هر کلاسی که منابع مدیریت‌نشده (فایل، سوکت، اتصال دیتابیس) یا فیلدهای `IDisposable` نگه می‌دارد باید `IDisposable` پیاده‌سازی کند تا بلوک `using` (معادل `try/finally`) آن‌ها را قطعی آزاد کند. Finalizer تنها برای منابع خام OS (وقتی `SafeHandle` ندارید) لازم است چون هر شیء دارای Finalizer حداقل یک نسل بیشتر در صف Finalization زنده می‌ماند تا `GC.SuppressFinalize(this)` صدا زده شود.",
        en: "Implement `IDisposable` (or `IAsyncDisposable`) whenever a type owns unmanaged resources or other disposable fields so `using` cleans them deterministically via `try/finally`. Unnecessary finalizers force objects to survive an extra GC generation on the finalization queue unless `GC.SuppressFinalize(this)` is called.",
      },
      steps: [
        {
          title: { fa: "دام مشهور `using var client = new HttpClient()`", en: "Why you should NOT dispose a new `HttpClient` per request" },
          detail: {
            fa: "ساخت و `Dispose` کردن مداوم `HttpClient` باعث پرشدن سوکت‌ها در حالت `TIME_WAIT` (Socket Exhaustion) می‌شود؛ از `IHttpClientFactory` یا `SocketsHttpHandler` با `PooledConnectionLifetime` استفاده کنید.",
            en: "Creating and disposing `HttpClient` per call causes `TIME_WAIT` socket exhaustion; use `IHttpClientFactory` or a shared `SocketsHttpHandler` with connection lifetime rotation.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت `IHttpClientFactory` با یک `HttpClient` ایستا از نظر به‌روزرسانی تغییرات DNS چیست؟", en: "How does `IHttpClientFactory` avoid stale DNS records while preventing socket exhaustion?" },
      ],
      visual: "os-memory",
      source: "learn.microsoft.com",
      sources: ["https://learn.microsoft.com/en-us/dotnet/fundamentals/networking/http/httpclient-guidelines"],
    },
    {
      id: "cs-span-memory-zero-allocation-parsing",
      question: {
        fa: "`Span<T>` و `ReadOnlySpan<T>` در .NET مدرن چطور پارس کردن رشته و بافرهای شبکه را با «صفر تخصیص حافظه» (Zero-Allocation) انجام می‌دهند و چه محدودیتی دارند؟",
        en: "How do `Span<T>` and `ReadOnlySpan<T>` enable zero-allocation slicing in .NET, and why is `Span<T>` restricted to the stack (`ref struct`)?",
      },
      difficulty: "mid",
      tags: ["csharp", "span", "performance", "zero-allocation"],
      quickAnswer: {
        fa: "`string.Substring()` هر بار یک رشتهٔ جدید روی Heap می‌سازد؛ اما `ReadOnlySpan<char>.Slice()` فقط یک پنجرهٔ `(pointer, length)` روی همان حافظهٔ موجود (آرایه، رشته، `stackalloc` یا حافظهٔ Native) بدون هیچ کپی و تخصیص GC است. چون `Span<T>` یک `ref struct` است، نمی‌تواند فیلد کلاس باشد یا از مرز `await` در متد `async` عبور کند (برای آن از `Memory<T>` استفاده می‌کنند).",
        en: "Unlike `string.Substring()`, `ReadOnlySpan<T>.Slice()` creates a zero-allocation view over arrays, strings, `stackalloc`, or native memory. Because `Span<T>` is a stack-only `ref struct` (for pointer/GC safety), it cannot be stored in class fields or live across `await` boundaries — use `Memory<T>` for async methods.",
      },
      steps: [
        {
          title: { fa: "نقش `ArrayPool<T>.Shared` در کنار `Span<T>`", en: "Pairing `ArrayPool<T>` with `Span<T>`" },
          detail: {
            fa: "در سرورهای پرسرعت ASP.NET Core (Kestrel) بافرها از `ArrayPool<byte>.Shared` قرض گرفته و با `Span<byte>` پارس می‌شوند تا فشار GC نزدیک به صفر شود.",
            en: "High-throughput servers like Kestrel rent buffers from `ArrayPool<byte>.Shared` and parse via `Span<byte>` to stay nearly allocation-free.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در .NET مدرن استفاده از `System.Text.Json` بر پایهٔ `Utf8JsonReader` و `Span<byte>` بسیار سریع‌تر از Newtonsoft.Json است؟", en: "How does `System.Text.Json` leverage `ReadOnlySpan<byte>` to parse UTF-8 directly?" },
      ],
      visual: "array-ops",
      source: "learn.microsoft.com",
      sources: ["https://learn.microsoft.com/en-us/dotnet/standard/memory-and-spans/"],
    },
    {
      id: "dotnet-gc-generations-loh-poh",
      question: {
        fa: "Garbage Collector نسلی در .NET (Gen 0، Gen 1، Gen 2 و Large Object Heap) چطور کار می‌کند و چرا آرایه‌های بزرگ‌تر از ۸۵ کیلوبایت به LOH می‌روند؟",
        en: "How do .NET GC Generations (Gen 0, 1, 2) and the Large Object Heap (LOH) work, and what problems can frequent LOH allocations cause?",
      },
      difficulty: "senior",
      tags: ["dotnet", "gc", "loh", "performance"],
      quickAnswer: {
        fa: "اشیای کوتاه‌عمر در Gen 0 سریع و با فشرده‌سازی جمع می‌شوند؛ اشیای جان‌به‌در‌برده به Gen 1 و سپس Gen 2 می‌روند. اشیای بزرگ‌تر از ۸۵,۰۰۰ بایت مستقیماً در LOH تخصیص می‌یابند که فقط در Gen 2 جمع‌آوری می‌شود و به‌طور پیش‌فرض Compact نمی‌شود، بنابراین تخصیص مداوم بافرهای بزرگ باعث تکه‌تکه‌شدن حافظه (LOH Fragmentation) و مکث‌های سنگین Gen 2 می‌شود.",
        en: "Short-lived objects die cheaply in Gen 0; survivors promote to Gen 1 and Gen 2. Objects >= 85,000 bytes go straight to the Large Object Heap (LOH), which is only collected during full Gen 2 GCs and is not compacted by default — repeated large buffers fragment memory and spike latency unless pooled via `ArrayPool<T>`.",
      },
      steps: [
        {
          title: { fa: "Server GC در برابر Workstation GC", en: "Server GC vs Workstation GC" },
          detail: {
            fa: "ASP.NET Core به‌طور پیش‌فرض از Server GC (یک Heap به ازای هر هستهٔ CPU) برای توان بالا استفاده می‌کند؛ در کانتینرهای کوچک تک‌هسته‌ای یا کم‌رم، Workstation GC یا DATAS (دات‌نت ۹) مصرف رم را کنترل می‌کند.",
            en: "ASP.NET Core defaults to multi-heap Server GC for throughput; on tight memory-constrained containers, DATAS (.NET 9+) or Workstation GC keeps RAM footprints lean.",
          },
        },
      ],
      followUps: [
        { fa: "Pinned Object Heap (POH) در .NET 5+ چه مشکلی را در تعامل با کدهای Native/I/O حل کرد؟", en: "How does the Pinned Object Heap (POH) stop pinned async I/O buffers from fragmenting Gen 0?" },
      ],
      visual: "os-memory",
      source: "learn.microsoft.com",
      sources: ["https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/fundamentals"],
    },
    {
      id: "aspnet-middleware-pipeline-vs-filters",
      question: {
        fa: "پایپلاین Middleware در ASP.NET Core چطور درخواست‌ها را پردازش می‌کند، چرا ترتیب ثبت آن‌ها حیاتی است و چه فرقی با MVC Filters دارند؟",
        en: "How does the ASP.NET Core Middleware pipeline execute, why is registration order critical, and how do Middleware and Filters differ?",
      },
      difficulty: "junior",
      tags: ["aspnet-core", "middleware", "http", "dotnet"],
      quickAnswer: {
        fa: "Middlewareها مثل لایه‌های پیاز دور هم اجرا می‌شوند: هرکدام پیش از `await next(context)` روی درخواست و پس از آن روی پاسخ کار می‌کنند و می‌توانند پاسخ را کوتاه‌مدار (Short-Circuit) کنند. ترتیب حیاتی است (مثلاً ExceptionHandler اول، سپس Routing، CORS، Authentication، Authorization و در آخر Endpoints). فیلترها تنها درون لایهٔ MVC/Endpoint اجرا می‌شوند و به `ModelState` و آرگومان‌های Action دسترسی دارند.",
        en: "Middleware runs as a nested Russian-doll pipeline before and after `await next(context)` and can short-circuit requests. Order is critical (Exception Handling -> HSTS/HTTPS -> Routing -> CORS -> Authentication -> Authorization -> Endpoints). Filters run deeper inside MVC/Endpoint execution with access to action arguments and `ModelState`.",
      },
      steps: [
        {
          title: { fa: "تزریق سرویس `Scoped` به Middleware", en: "Injecting Scoped dependencies into Middleware" },
          detail: {
            fa: "خود کلاس Middleware به شکل Singleton ساخته می‌شود؛ پس سرویس‌های `Scoped` (مثل `DbContext`) باید به‌عنوان پارامتر متد `InvokeAsync(HttpContext ctx, AppDbContext db)` تزریق شوند نه در Constructor.",
            en: "Convention-based middleware is instantiated once as a singleton, so inject `Scoped` services into `InvokeAsync` parameters rather than the constructor (or implement `IMiddleware`).",
          },
        },
      ],
      followUps: [
        { fa: "در ASP.NET Core مدرن، تفاوت Minimal API Endpoint Filters با MVC Action Filters چیست؟", en: "How do Minimal API Endpoint Filters compare to classic MVC Action Filters?" },
      ],
      visual: "http-request",
      source: "learn.microsoft.com",
      sources: ["https://learn.microsoft.com/en-us/aspnet/core/fundamentals/middleware/"],
    },
    {
      id: "efcore-change-tracking-asnotracking-splitquery",
      question: {
        fa: "در Entity Framework Core، Change Tracker چطور کار می‌کند، چه زمانی باید از `.AsNoTracking()` و `.AsSplitQuery()` استفاده کرد و چطور جلوی N+1 را می‌گیرید؟",
        en: "In EF Core, when should you use `.AsNoTracking()`, `.AsSplitQuery()`, and `.Select()` projections to optimize performance?",
      },
      difficulty: "mid",
      tags: ["ef-core", "dotnet", "sql", "performance"],
      quickAnswer: {
        fa: "به‌طور پیش‌فرض EF Core اسنپ‌شات تمام موجودیت‌های خوانده‌شده را برای تشخیص تغییرات در `SaveChanges()` نگه می‌دارد؛ در کوئری‌های فقط‌خواندنی `.AsNoTracking()` (یا بهتر از آن `.Select()` به DTO) مصرف رم و CPU را به‌شدت کاهش می‌دهد. هنگام `.Include()` چند کالکشن هم‌زمان، `.AsSplitQuery()` به‌جای یک `JOIN` با انفجار دکارتی، چند کوئری تمیز می‌زند.",
        en: "EF Core's Change Tracker snapshots queried entities for `SaveChanges()`. For read-only endpoints, `.AsNoTracking()` or direct `.Select()` DTO projections cut RAM/CPU dramatically. When using multiple `.Include()` collections, `.AsSplitQuery()` avoids Cartesian explosion across SQL joins.",
      },
      steps: [
        {
          title: { fa: "عملیات دسته‌ای سریع با `ExecuteUpdateAsync` / `ExecuteDeleteAsync`", en: "Bulk updates without loading entities" },
          detail: {
            fa: "از EF Core 7+ برای ویرایش یا حذف هزاران سطر به‌جای خواندن آن‌ها به حافظه، مستقیماً `ExecuteUpdateAsync()` بزنید تا یک دستور `UPDATE ... WHERE` در SQL اجرا شود.",
            en: "Use `ExecuteUpdateAsync` / `ExecuteDeleteAsync` (EF Core 7+) to run set-based SQL updates directly without hydrating thousands of entities.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت `AsNoTracking()` و `AsNoTrackingWithIdentityResolution()` در گراف‌های دارای ارجاعات مشترک چیست؟", en: "When does `AsNoTrackingWithIdentityResolution()` matter over plain `AsNoTracking()`?" },
      ],
      visual: "sql-join",
      source: "learn.microsoft.com",
      sources: ["https://learn.microsoft.com/en-us/ef/core/performance/efficient-querying"],
    },
    {
      id: "cs-nullable-reference-types-pattern-matching-records",
      question: {
        fa: "قابلیت Nullable Reference Types (`string?`)، `record`ها و Pattern Matching در C# مدرن چطور جلوی `NullReferenceException` و کدهای تکراری را می‌گیرند؟",
        en: "How do Nullable Reference Types (`string?`), `record` types, and Pattern Matching in modern C# prevent `NullReferenceException` and boilerplate?",
      },
      difficulty: "junior",
      tags: ["csharp", "null-safety", "records", "pattern-matching"],
      quickAnswer: {
        fa: "با فعال‌کردن `<Nullable>enable</Nullable>`، کامپایلر تحلیل جریان (Flow Analysis) انجام می‌دهد تا هرجا ممکن است ارجاعی `null` باشد پیش از اجرا هشدار دهد. `record` برابری مبتنی بر مقدار (Value Equality)، عدم تغییرپذیری و `with`-expression برای کپی اصلاح‌شده می‌دهد؛ و Switch Expressions همراه Pattern Matching شاخه‌های داده را ایمن و جامع بررسی می‌کنند.",
        en: "Enabling Nullable Reference Types runs compile-time flow analysis to flag potential `NullReferenceException` paths before runtime. `record` types deliver value equality and non-destructive `with` cloning, while switch expressions with pattern matching make branching concise and exhaustively checked.",
      },
      steps: [
        {
          title: { fa: "نکتهٔ مهم دربارهٔ Nullable در مرزهای API", en: "Compile-time vs runtime nullability" },
          detail: {
            fa: "Nullable Reference Types یک تحلیل زمان کامپایل است؛ در ورودی APIهای عمومی و JSON هنوز باید `ArgumentNullException.ThrowIfNull()` یا اعتبارسنجی مدل داشته باشید.",
            en: "Because NRT is compile-time analysis, always keep runtime boundary checks (`ArgumentNullException.ThrowIfNull`, JSON required properties) at public API edges.",
          },
        },
      ],
      followUps: [
        { fa: "عملگر `required` (C# 11+) چه مشکلی از Object Initializerها را بدون نیاز به Constructorهای طولانی حل کرد؟", en: "How does the C# 11 `required` modifier improve DTO initialization safety?" },
      ],
      visual: "scope-closure",
      source: "learn.microsoft.com",
      sources: ["https://learn.microsoft.com/en-us/dotnet/csharp/nullable-references"],
    },
  ],
};
