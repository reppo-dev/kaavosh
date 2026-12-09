import type { InterviewField } from "../schema";

/**
 * DATA FILE — Curated bilingual Go (Golang) interview questions (10 questions).
 * Consumed by: /interview hub, /interview/golang page.
 */
export const golangInterview: InterviewField = {
  slug: "golang",
  icon: "terminal",
  accent: "cyan",
  title: { fa: "مصاحبه گو (Go / Golang)", en: "Go (Golang) Interview" },
  description: {
    fa: "گوروتین‌ها و زمان‌بند GMP، کانال‌ها و select، Sliceها، Interface و تلهٔ nil، مدیریت context، Escape Analysis، Garbage Collector و هم‌روندی امن.",
    en: "Goroutines & GMP scheduler, channels & select, slice backing arrays, interfaces & typed-nil trap, context cancellation, escape analysis, mutex vs atomic, and error wrapping.",
  },
  questions: [
    {
      id: "go-goroutines-gmp-scheduler-vs-threads",
      question: {
        fa: "چرا می‌توان صدها هزار Goroutine را هم‌زمان در Go اجرا کرد و زمان‌بند GMP در Runtime گو چطور کار می‌کند؟",
        en: "Why can Go spawn hundreds of thousands of Goroutines cheaply, and how does the Go GMP scheduler work?",
      },
      difficulty: "junior",
      tags: ["golang", "goroutines", "scheduler", "concurrency"],
      quickAnswer: {
        fa: "نخ سیستم‌عامل (OS Thread) پشتهٔ ثابت چندمگابایتی و Context Switch گران در کرنل دارد؛ اما Goroutine با پشتهٔ پویای تنها ۲ کیلوبایت شروع می‌شود و در فضای کاربر توسط زمان‌بند Go مالتی‌پلکس می‌شود. در مدل GMP، گوروتین‌ها (G) روی پردازنده‌های منطقی (P به تعداد هسته‌های CPU) با Work-Stealing و روی نخ‌های سیستم‌عامل (M) اجرا می‌شوند.",
        en: "OS threads reserve megabytes of stack and incur kernel context switches; Goroutines start with a ~2 KB growable stack multiplexed in user space. The GMP scheduler maps Goroutines (G) onto Logical Processors (P, bounded by `GOMAXPROCS`) backed by OS threads (M) with per-P local run queues and work-stealing.",
      },
      steps: [
        {
          title: { fa: "چه اتفاقی هنگام مسدودشدن I/O شبکه می‌افتد؟", en: "How Go handles network I/O without blocking OS threads" },
          detail: {
            fa: "شبکه در Go از Netpoller (`epoll`/`kqueue`) استفاده می‌کند؛ وقتی یک Goroutine منتظر سوکت است، فقط G پارک می‌شود و نخ سیستم‌عامل (M) بی‌درنگ Goroutine بعدی را اجرا می‌کند.",
            en: "Network calls park the Goroutine on Go's `epoll`/`kqueue` netpoller while the underlying OS thread immediately picks up another runnable Goroutine.",
          },
        },
      ],
      followUps: [
        { fa: "پیش‌دستی ناهمگام (Asynchronous Preemption از Go 1.14) چطور جلوی قفل‌کردن یک هسته توسط حلقه‌های سنگین بدون فراخوانی تابع را گرفت؟", en: "How did asynchronous preemption (Go 1.14+) stop tight CPU loops from starving other goroutines?" },
      ],
      visual: "os-memory",
      source: "go.dev",
      sources: ["https://go.dev/doc/effective_go#concurrency"],
    },
    {
      id: "go-slice-backing-array-append-gotchas",
      question: {
        fa: "ساختار داخلی `slice` در Go چیست و چرا `append` روی یک زیر-اسلایس می‌تواند ناخواسته اسلایس اصلی را خراب کند (و چطور جلویش را می‌گیرید)؟",
        en: "What is the internal header of a Go `slice`, and why can `append` on a sub-slice silently overwrite the parent slice?",
      },
      difficulty: "junior",
      tags: ["golang", "slices", "memory", "fundamentals"],
      quickAnswer: {
        fa: "اسلایس یک هدر ۳-کلمه‌ای شامل اشاره‌گر به آرایهٔ پشتیبان (Pointer)، طول (`len`) و ظرفیت (`cap`) است. اگر از یک اسلایس زیر-اسلایس بگیرید (`b := a[:2]`)، ظرفیت باقی‌مانده مشترک است؛ پس `append(b, x)` در `a[2]` می‌نویسد مگر اینکه با Full Slice Expression (`a[:2:2]`) ظرفیت را قفل کنید یا از `copy()` استفاده کنید.",
        en: "A slice is a 3-word struct `(ptr, len, cap)` pointing to a backing array. Sub-slicing (`b := a[:2]`) shares remaining capacity, so `append(b, x)` mutates `a[2]` unless you cap capacity with a three-index slice (`a[:2:2]`) or explicitly `copy` into a fresh slice.",
      },
      steps: [
        {
          title: { fa: "نشت حافظه با زیر-اسلایس کوچک از آرایهٔ بزرگ", en: "Preventing backing-array memory leaks" },
          detail: {
            fa: "نگه‌داشتن ۱۰ بایت از یک فایل ۱۰۰ مگابایتی به‌صورت `data[:10]` مانع آزادشدن کل ۱۰۰ مگابایت توسط GC می‌شود؛ آن ۱۰ بایت را به اسلایس جدید کپی (`slices.Clone`) کنید.",
            en: "Retaining a 10-byte sub-slice of a 100 MB buffer pins all 100 MB in memory until copied with `slices.Clone`.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در Go پیش‌تخصیص ظرفیت با `make([]T, 0, n)` هنگام دانستن اندازهٔ تقریبی مهم است؟", en: "How does pre-allocating `make([]T, 0, n)` reduce allocations and GC pressure?" },
      ],
      visual: "array-ops",
      source: "go.dev",
      sources: ["https://go.dev/blog/slices-intro"],
    },
    {
      id: "go-channels-buffered-unbuffered-select",
      question: {
        fa: "تفاوت کانال Unbuffered و Buffered در Go چیست، ارسال یا دریافت روی کانال `nil` یا بسته‌شده چه رفتاری دارد و چه کسی باید کانال را ببندد؟",
        en: "How do unbuffered and buffered channels differ in Go, what happens on `nil` or closed channels, and who should close a channel?",
      },
      difficulty: "junior",
      tags: ["golang", "channels", "select", "concurrency"],
      quickAnswer: {
        fa: "کانال Unbuffered همگام‌سازی مستقیم (Rendezvous) است و فرستنده تا رسیدن گیرنده مسدود می‌ماند؛ Buffered تا پرشدن ظرفیت بدون انتظار می‌پذیرد. خواندن از کانال بسته فوری مقدار صفر (`v, ok := <-ch` با `ok=false`) برمی‌گرداند، نوشتن در کانال بسته Panic می‌دهد و خواندن/نوشتن روی کانال `nil` تا ابد Block می‌شود. همیشه فقط فرستنده (نه گیرنده) کانال را می‌بندد.",
        en: "Unbuffered channels synchronize sender and receiver synchronously; buffered channels queue up to capacity. Receiving from a closed channel returns the zero value (`ok=false`), sending to a closed channel panics, and any op on a `nil` channel blocks forever. Only the sender should close a channel.",
      },
      steps: [
        {
          title: { fa: "جلوگیری از نشت Goroutine (Goroutine Leak)", en: "Preventing goroutine leaks" },
          detail: {
            fa: "اگر فرستنده روی کانال منتظر بماند درحالی‌که گیرنده به‌خاطر Timeout رفته است، آن Goroutine هرگز آزاد نمی‌شود؛ همیشه از `select` با `<-ctx.Done()` یا کانال بافرشدهٔ ۱-ظرفیتی برای سیگنال خروجی استفاده کنید.",
            en: "Always pair channel sends with `select { case ch <- v: case <-ctx.Done(): }` so canceled callers never orphan blocked goroutines.",
          },
        },
      ],
      followUps: [
        { fa: "در یک دستور `select` اگر چند `case` هم‌زمان آماده باشند، Go کدام را انتخاب می‌کند؟", en: "When multiple `select` cases are ready simultaneously, how does Go choose which one runs?" },
      ],
      visual: "message-queue",
      source: "go.dev",
      sources: ["https://go.dev/ref/spec#Channel_types"],
    },
    {
      id: "go-interfaces-typed-nil-trap",
      question: {
        fa: "رابط‌ها (Interfaces) در Go چگونه به‌صورت ضمنی پیاده‌سازی می‌شوند و تلهٔ معروف `typed nil` (`err != nil` وقتی اشاره‌گر `nil` است) چیست؟",
        en: "How do Go interfaces work internally, and why can an interface holding a `nil` pointer still evaluate `err != nil` as true?",
      },
      difficulty: "mid",
      tags: ["golang", "interfaces", "nil-trap", "types"],
      quickAnswer: {
        fa: "در Go هر نوعی که متدهای یک Interface را داشته باشد خودکار آن را پیاده‌سازی می‌کند (نیازی به `implements` نیست). زیرپرده هر Interface یک زوج `(type, value)` است و تنها زمانی `== nil` می‌شود که هر دو بخش `nil` باشند. اگر تابعی `*MyError(nil)` را در خروجی از نوع `error` برگرداند، نوعش `*MyError` است نه `nil`، پس `err != nil` درست ارزیابی می‌شود!",
        en: "Go interfaces are satisfied implicitly and represented internally as a `(concreteType, value)` pair. An interface equals `nil` ONLY when both type and value are `nil`. Returning a typed `nil` pointer (`var e *MyError = nil; return e`) as `error` produces a non-nil interface `(type=*MyError, val=nil)`, causing `err != nil` to be true.",
      },
      steps: [
        {
          title: { fa: "قاعدهٔ طلایی برگشت خطا", en: "Safe error return rule" },
          detail: {
            fa: "توابع همیشه باید نوع بازگشتی `error` داشته باشند و در حالت بدون خطا صراحتاً `return nil` بنویسند، نه متغیر اشاره‌گر سفارشی `var err *CustomErr`.",
            en: "Always declare return type `error` and explicitly `return nil` rather than returning a concrete typed nil pointer.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در Go توصیه می‌شود «رابط‌ها را در سمت مصرف‌کننده (Accept interfaces, return structs)» تعریف کنید؟", en: "Why does idiomatic Go advise 'Accept interfaces, return structs'?" },
      ],
      visual: "scope-closure",
      source: "go.dev",
      sources: ["https://go.dev/doc/faq#nil_error"],
    },
    {
      id: "go-context-cancellation-timeouts-values",
      question: {
        fa: "پکیج `context.Context` در Go چه نقشی در سرویس‌های میکروسرویس دارد و بهترین شیوه‌های استفاده از آن چیست؟",
        en: "What role does `context.Context` play in Go servers, and what are its core best practices?",
      },
      difficulty: "junior",
      tags: ["golang", "context", "timeouts", "http"],
      quickAnswer: {
        fa: "`context.Context` سیگنال لغو درخواست (Cancellation)، مهلت زمانی (Deadline/Timeout) و فرادادهٔ محدود به درخواست (مثل Trace ID) را در تمام زنجیرهٔ فراخوانی‌ها (HTTP -> DB -> gRPC) منتقل می‌کند تا وقتی کاربر درخواست را قطع کرد، کارهای بی‌فایده در بک‌اند فوری متوقف شوند.",
        en: "`context.Context` propagates cancellation signals, deadlines, and request-scoped metadata (like trace IDs) across API boundaries (HTTP -> DB -> gRPC) so abandoned requests abort downstream work immediately.",
      },
      steps: [
        {
          title: { fa: "۳ قانون کلیدی Context", en: "Three strict Context rules" },
          detail: {
            fa: "۱) همیشه `ctx context.Context` را اولین پارامتر تابع بگذارید و هرگز داخل Struct ذخیره نکنید؛ ۲) همیشه `defer cancel()` را پس از `WithTimeout`/`WithCancel` صدا بزنید تا تایمر نشت نکند؛ ۳) از `context.Value` برای پارامترهای اختیاری تابع یا وابستگی‌ها استفاده نکنید.",
            en: "1) Pass `ctx` as the first parameter, never store it in a struct; 2) always `defer cancel()` to avoid timer leaks; 3) never pass required business arguments via `context.Value`.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت `context.WithoutCancel(ctx)` (Go 1.21+) با `context.Background()` برای کارهای پس‌زمینه مثل ارسال ایمیل پس از پاسخ HTTP چیست؟", en: "When should you use `context.WithoutCancel(ctx)` instead of `context.Background()`?" },
      ],
      visual: "http-request",
      source: "go.dev",
      sources: ["https://pkg.go.dev/context"],
    },
    {
      id: "go-error-handling-wrapping-is-as",
      question: {
        fa: "مدیریت خطا در Go چطور طراحی شده و تفاوت `fmt.Errorf(\"... %w\", err)`، `errors.Is` و `errors.As` چیست؟",
        en: "How does idiomatic Go error wrapping work with `%w`, `errors.Is`, and `errors.As`?",
      },
      difficulty: "junior",
      tags: ["golang", "errors", "idioms"],
      quickAnswer: {
        fa: "در Go خطاها مقادیر عادی هستند نه Exception تا جریان کنترل شفاف بماند. با `%w` خطای زیرین را در بافت جدید می‌پیچید (Wrap) تا تاریخچه حفظ شود؛ `errors.Is(err, target)` کل زنجیره را برای تطابق با یک خطای ثابت (مثل `sql.ErrNoRows`) بررسی می‌کند و `errors.As(err, &customErr)` خطای نوع خاص را از زنجیره استخراج می‌کند.",
        en: "Go treats errors as explicit values. Wrapping with `fmt.Errorf(\"load user: %w\", err)` preserves the underlying error chain; `errors.Is` checks if any wrapped error matches a sentinel value (like `sql.ErrNoRows`), and `errors.As` extracts a typed error struct from the chain.",
      },
      steps: [
        {
          title: { fa: "چه زمانی `%v` به‌جای `%w` می‌زنیم؟", en: "When to use `%v` instead of `%w`" },
          detail: {
            fa: "اگر نمی‌خواهید نوع خطای پیاده‌سازی داخلی (مثل درایور دیتابیس) بخشی از API عمومی پکیج شما شود، با `%v` متن را ثبت کنید بدون افشای نوع خطا.",
            en: "Use `%v` at public API boundaries when you want to log context without leaking internal driver error types into your contract.",
          },
        },
      ],
      followUps: [
        { fa: "در Go چه زمانی استفاده از `panic` واقعاً مجاز است و چرا نباید از `panic`/`recover` به‌جای خطاهای عادی استفاده کرد؟", en: "When is `panic` acceptable in Go vs returning an `error`?" },
      ],
      visual: "http-request",
      source: "go.dev",
      sources: ["https://go.dev/blog/go1.13-errors"],
    },
    {
      id: "go-mutex-rwmutex-atomic-race-detector",
      question: {
        fa: "در Go چه زمانی از `sync.Mutex` به‌جای Channel استفاده می‌کنید، تفاوت `RWMutex` با `Mutex` چیست و Race Detector (`-race`) چطور باگ‌ها را می‌گیرد؟",
        en: "When should you use `sync.Mutex` vs channels in Go, when does `sync.RWMutex` help, and how does `go test -race` detect data races?",
      },
      difficulty: "mid",
      tags: ["golang", "mutex", "race-detector", "concurrency"],
      quickAnswer: {
        fa: "از کانال برای هماهنگی مالکیت داده، پایپلاین و صف کار استفاده کنید؛ اما برای محافظت از وضعیت داخلی یک کش یا شمارنده، `sync.Mutex` ساده‌تر و سریع‌تر است. `RWMutex` وقتی خواندن بسیار بیشتر از نوشتن است چند خوانندهٔ هم‌زمان را مجاز می‌کند. اجرای `go test -race` با ابزار ThreadSanitizer هر دسترسی هم‌زمان بدون همگام‌سازی را در تست‌ها کشف می‌کند.",
        en: "Use channels for orchestration, ownership transfer, and pipelines; use `sync.Mutex` for protecting internal shared state like caches. `sync.RWMutex` permits concurrent readers on read-heavy workloads. `go test -race` instruments memory accesses to catch unsynchronized concurrent read/write races in CI.",
      },
      steps: [
        {
          title: { fa: "کپی‌نکردن `sync.Mutex`", en: "Never copy a `sync.Mutex` by value" },
          detail: {
            fa: "هر Struct دارای `sync.Mutex` باید همیشه با اشاره‌گر (`*Cache`) منتقل شود؛ کپی با مقدار قفل را تکثیر کرده و امنیت هم‌روندی را می‌شکند (`go vet` آن را می‌گیرد).",
            en: "Always pass structs containing a `sync.Mutex` by pointer; copying by value duplicates lock state and breaks mutual exclusion.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت `sync.Map` با `map` معمولی + `sync.RWMutex` چیست و چه زمانی `sync.Map` بهتر است؟", en: "When does `sync.Map` actually outperform a plain `map` guarded by `sync.RWMutex`?" },
      ],
      visual: "os-memory",
      source: "go.dev",
      sources: ["https://go.dev/doc/articles/race_detector"],
    },
    {
      id: "go-escape-analysis-stack-heap-gc",
      question: {
        fa: "Escape Analysis در کامپایلر Go چیست، چطور تصمیم می‌گیرد متغیر روی Stack باشد یا Heap و Garbage Collector در Go چگونه Pause Time را زیر ۱ میلی‌ثانیه نگه می‌دارد؟",
        en: "How does Go's Escape Analysis decide Stack vs Heap allocation, and how does Go's concurrent tri-color GC keep pause times sub-millisecond?",
      },
      difficulty: "senior",
      tags: ["golang", "escape-analysis", "gc", "performance"],
      quickAnswer: {
        fa: "در Go برخلاف C، برگرداندن اشاره‌گر به یک متغیر محلی (`return &user`) کاملاً ایمن است؛ کامپایلر با Escape Analysis (`go build -gcflags=-m`) تشخیص می‌دهد عمر متغیر از تابع فراتر می‌رود و خودکار آن را روی Heap می‌گذارد. Go GC یک جمع‌آوری‌کنندهٔ هم‌روند سه‌رنگ (Tri-Color Mark & Sweep) است که تقریباً تمام کارش را موازی با برنامه انجام می‌دهد تا Stop-The-World زیر میلی‌ثانیه بماند.",
        en: "Go's compiler runs Escape Analysis (`go build -gcflags=-m`) to place values on the fast stack whenever their lifetime cannot outlive the function, moving escaping pointers/interfaces to the heap automatically. Go's concurrent tri-color mark-and-sweep GC minimizes Stop-The-World pauses to sub-millisecond latencies.",
      },
      steps: [
        {
          title: { fa: "تنظیم GC در سرویس‌های کانتینری (`GOMEMLIMIT`)", en: "Tuning GC with `GOGC` & `GOMEMLIMIT`" },
          detail: {
            fa: "با تنظیم `GOMEMLIMIT` (از Go 1.19+) روی حدود ۸۰ تا ۹۰٪ سقف رم کانتینر و `sync.Pool` برای بافرهای پرمصرف، از OOMKill شدن پادهای کوبرنتیز جلوگیری می‌کنید.",
            en: "Set `GOMEMLIMIT` to ~85% of container RAM and reuse hot buffers via `sync.Pool` to cut heap churn and prevent Kubernetes OOMKills.",
          },
        },
      ],
      followUps: [
        { fa: "چرا ارسال یک متغیر به `fmt.Println(x)` (که `any` می‌گیرد) اغلب باعث Escape شدن آن به Heap می‌شود؟", en: "Why does boxing a concrete value into an `any` interface frequently trigger a heap escape?" },
      ],
      visual: "os-memory",
      source: "go.dev",
      sources: ["https://go.dev/doc/gc-guide"],
    },
    {
      id: "go-worker-pool-errgroup-bounded-concurrency",
      question: {
        fa: "چطور در Go یک الگوی Bounded Concurrency (یا Worker Pool) با `errgroup` پیاده می‌کنید تا از انفجار تعداد گوروتین‌ها و فشار بیش‌ازحد به دیتابیس جلوگیری شود؟",
        en: "How do you implement Bounded Concurrency (Worker Pool / `errgroup.SetLimit`) in Go to avoid spawning unbounded goroutines?",
      },
      difficulty: "mid",
      tags: ["golang", "worker-pool", "errgroup", "backpressure"],
      quickAnswer: {
        fa: "اگرچه گوروتین ارزان است، ساخت هم‌زمان ۱۰۰ هزار گوروتین برای فراخوانی دیتابیس یا API خارجی باعث تمام‌شدن کانکشن‌ها و File Descriptorها می‌شود. با `errgroup.WithContext(ctx)` و `g.SetLimit(n)` (یا یک کانال سمافور / Worker Pool ثابت) هم‌زمانی را محدود می‌کنید و با اولین خطا، کل گروه لغو می‌شود.",
        en: "Even though goroutines are lightweight, unbounded spawning overwhelms DB pools and sockets. Use `errgroup.WithContext(ctx)` with `g.SetLimit(n)` (or a fixed worker pool) to enforce backpressure and automatically cancel sibling tasks on the first error.",
      },
      steps: [
        {
          title: { fa: "بازگرداندن خطا و بستن تمیز کارگران", en: "Clean shutdown and error propagation" },
          detail: {
            fa: "`errgroup` هم‌زمان نقش `sync.WaitGroup`، محدودکنندهٔ هم‌زمانی و انتقال اولین خطا و لغو `ctx` را بسیار خواناتر و کم‌خطاتر از مدیریت دستی چند کانال انجام می‌دهد.",
            en: "`errgroup` combines `WaitGroup`, bounded concurrency, cancellation on first error, and error return cleanly without manual channel boilerplate.",
          },
        },
      ],
      followUps: [
        { fa: "در Go 1.22 چه تغییر مهمی در متغیر حلقه (`for _, v := range items`) رخ داد که یکی از قدیمی‌ترین باگ‌های گوروتین را حل کرد؟", en: "What changed in Go 1.22 regarding `for` loop variable scoping inside goroutines?" },
      ],
      visual: "message-queue",
      source: "pkg.go.dev",
      sources: ["https://pkg.go.dev/golang.org/x/sync/errgroup"],
    },
    {
      id: "go-defer-lifo-evaluation-named-returns",
      question: {
        fa: "دستور `defer` در Go چه زمانی آرگومان‌هایش را ارزیابی می‌کند، به چه ترتیبی اجرا می‌شود و چه نکته‌ای دربارهٔ `defer` داخل حلقه وجود دارد؟",
        en: "When does Go's `defer` evaluate its arguments, in what order do multiple defers run, and why is `defer` inside a loop dangerous?",
      },
      difficulty: "junior",
      tags: ["golang", "defer", "resources", "fundamentals"],
      quickAnswer: {
        fa: "آرگومان‌های `defer` بلافاصله در لحظهٔ رسیدن به خط `defer` ارزیابی می‌شوند، اما اجرای خود تابع به لحظهٔ خروج از تابع جاری (به ترتیب پشته LIFO — آخرین `defer` اول اجرا می‌شود) موکول می‌گردد. گذاشتن `defer file.Close()` داخل یک حلقهٔ هزارتایی باعث می‌شود فایل‌ها تا پایان کل تابع بسته نشوند و File Descriptor تمام شود.",
        en: "`defer` evaluates arguments immediately when the `defer` statement executes, then runs deferred calls in LIFO order when the surrounding function returns. Putting `defer f.Close()` inside a loop leaks open files until the entire function exits — extract the loop body into a helper function instead.",
      },
      steps: [
        {
          title: { fa: "تعامل `defer` با مقدار بازگشتی نام‌دار (Named Return)", en: "Modifying named return values in `defer`" },
          detail: {
            fa: "یک closure داخل `defer` می‌تواند مقدار بازگشتی نام‌دار (مثل `err`) را پیش از برگشت نهایی تغییر دهد — که برای بستن فایل و ثبت خطای `Close()` یا `recover()` کاربرد دارد.",
            en: "A deferred closure can inspect or wrap a named `err` return value — commonly used to capture `Close()` errors or convert panics via `recover()`.",
          },
        },
      ],
      followUps: [
        { fa: "چرا بستن `resp.Body.Close()` در `http.Client` گو حتی وقتی کد پاسخ ۴۰۰ یا ۵۰۰ است برای بازاستفاده از اتصال TCP (Keep-Alive) ضروری است؟", en: "Why must you drain and close `resp.Body` in Go's `http.Client` to reuse TCP connections?" },
      ],
      visual: "stack-queue",
      source: "go.dev",
      sources: ["https://go.dev/blog/defer-panic-and-recover"],
    },
  ],
};
