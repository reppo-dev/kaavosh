import type { InterviewQuestion } from "../schema";

/**
 * DATA FILE — Curated bilingual interview expansions for Systems & OS (+12 → 20 total)
 * and Game Development (+12 → 20 total).
 * Consumed by: src/data/interview/index.ts.
 */
export const extraSystemsOsQuestions: InterviewQuestion[] = [
  {
    id: "os-user-space-vs-kernel-space-syscalls",
    question: {
      fa: "تفاوت فضای کاربر (User Space) و فضای کرنل (Kernel Space) چیست و هنگام اجرای یک Syscall دقیقاً چه اتفاقی می‌افتد؟",
      en: "What separates User Space from Kernel Space, and what happens mechanically during a System Call?",
    },
    difficulty: "junior",
    tags: ["os", "kernel", "syscall", "linux"],
    quickAnswer: {
      fa: "پردازنده سطوح دسترسی سخت‌افزاری (Ring 3 برای برنامه‌های کاربر و Ring 0 برای کرنل) دارد تا برنامهٔ خراب نتواند مستقیم به سخت‌افزار یا حافظهٔ دیگران دست بزند. در Syscall، CPU با دستور ویژه وارد حالت کرنل می‌شود، ثبات‌ها را ذخیره، مجوزها را بررسی و کار را اجرا کرده و به فضای کاربر برمی‌گردد.",
      en: "CPUs enforce hardware privilege rings (Ring 3 for user apps, Ring 0 for the kernel) to protect hardware and other processes. A syscall traps into Ring 0, saves registers, validates arguments, executes privileged kernel code, and returns to user mode.",
    },
    steps: [
      {
        title: { fa: "چرا Syscallهای بسیار مکرر هزینه دارند؟", en: "Why excessive syscalls hurt throughput" },
        detail: {
          fa: "تغییر مد CPU، بررسی امنیتی (مثل KPTI برای Meltdown) و آلوده‌شدن کش باعث می‌شود خواندن فایل ۱ بایت‌به‌۱ بایت فاجعه‌بار باشد؛ به همین دلیل بافرینگ (Buffered I/O) و vDSO (برای `gettimeofday`) طراحی شده‌اند.",
          en: "Mode transitions and mitigations add overhead — which is why buffered I/O batches small reads/writes and Linux exposes hot read-only calls like `clock_gettime` via vDSO without trapping.",
        },
      },
    ],
    followUps: [
      { fa: "vDSO در لینوکس چطور برخی فراخوانی‌ها مانند خواندن ساعت سیستم را بدون ورود به کرنل انجام می‌دهد؟", en: "How does Linux vDSO serve `clock_gettime` without a full kernel trap?" },
    ],
    visual: "os-memory",
    source: "man7.org",
    sources: ["https://man7.org/linux/man-pages/man2/syscalls.2.html"],
  },
  {
    id: "os-stack-vs-heap-allocation-fragmentation",
    question: {
      fa: "تفاوت حافظهٔ Stack و Heap در سطح سیستم‌عامل چیست و چرا تخصیص روی Stack بسیار سریع‌تر است؟",
      en: "How do Stack and Heap memory differ at the OS level, and why is stack allocation orders of magnitude faster?",
    },
    difficulty: "junior",
    tags: ["os", "memory", "stack", "heap"],
    quickAnswer: {
      fa: "پشته (Stack) فضای پیوسته و خصوصی هر نخ است که تخصیص و آزادسازی در آن فقط با یک دستور جمع/تفریق روی ثبات Stack Pointer انجام می‌شود. هیپ (Heap) فضای پویا و مشترک میان نخ‌هاست که نیازمند مدیریت لیست بلاک‌های آزاد، قفل‌گذاری یا Arena و مقابله با تکه‌تکه‌شدن حافظه (Fragmentation) است.",
      en: "The Stack is a contiguous per-thread region where allocation is a single stack-pointer arithmetic instruction. The Heap is a shared dynamic pool managed by an allocator (`malloc`/jemalloc) dealing with free lists, thread synchronization, and fragmentation.",
    },
    steps: [
      {
        title: { fa: "نحوهٔ دریافت حافظهٔ جدید از کرنل", en: "How allocators grow the heap" },
        detail: {
          fa: "کتابخانهٔ `malloc` برای هر درخواست کوچک Syscall نمی‌زند؛ بلاک‌های بزرگ را با `brk`/`mmap` از کرنل می‌گیرد و درون فضای کاربر خرد و مدیریت می‌کند.",
          en: "User-space allocators request large chunks from the OS via `brk` or `mmap` and carve them into smaller blocks in user space to avoid constant syscalls.",
        },
      },
    ],
    followUps: [
      { fa: "چرا تخصیص‌دهنده‌های مدرن مثل jemalloc و mimalloc برای برنامه‌های چندنخی از glibc پیش‌فرض بهتر عمل می‌کنند؟", en: "How do thread-local caches in jemalloc/mimalloc reduce heap lock contention?" },
    ],
    visual: "os-memory",
    source: "man7.org",
    sources: ["https://man7.org/linux/man-pages/man3/malloc.3.html"],
  },
  {
    id: "os-mutex-vs-semaphore-vs-spinlock",
    question: {
      fa: "تفاوت Mutex، Semaphore و Spinlock چیست و چه زمانی Spinlock انتخاب بهتری (یا بدتری) است؟",
      en: "How do a Mutex, a Semaphore, and a Spinlock differ, and when is a Spinlock better or worse than a blocking Mutex?",
    },
    difficulty: "junior",
    tags: ["os", "concurrency", "mutex", "spinlock"],
    quickAnswer: {
      fa: "Mutex مالکیت انحصاری دارد (فقط همان نخی که قفل را گرفته می‌تواند آزادش کند) و نخ منتظر را می‌خواباند؛ Semaphore شمارنده‌ای برای سیگنال‌دهی یا محدودکردن دسترسی هم‌زمان به N منبع است؛ Spinlock به‌جای خواباندن نخ در حلقه منتظر می‌ماند و فقط برای بخش‌های بحرانی چندنانوثانیه‌ای روی CPU چندهسته‌ای مناسب است.",
      en: "A Mutex enforces exclusive ownership and puts waiting threads to sleep; a Semaphore is a counter signaling availability of N slots without strict ownership; a Spinlock busy-waits in a loop and only wins when hold times are shorter than a context switch on multi-core CPUs.",
    },
    steps: [
      {
        title: { fa: "خطر Spinlock در فضای کاربر", en: "Why user-space spinlocks are risky" },
        detail: {
          fa: "اگر نخ دارندهٔ Spinlock توسط زمان‌بند سیستم‌عامل متوقف (Preempt) شود، نخ‌های دیگر کل زمان CPU خود را صرف چرخش بی‌فایده می‌کنند و باتری و کارایی را می‌سوزانند.",
          en: "If the thread holding a spinlock gets preempted by the OS scheduler, spinning waiters burn 100% CPU doing nothing until the holder is rescheduled.",
        },
      },
    ],
    followUps: [
      { fa: "مکانیزم `futex` در لینوکس چطور حالت سریع بدون Syscall را با خوابیدن ایمن ترکیب می‌کند؟", en: "How does Linux `futex` avoid syscalls in the uncontended fast path?" },
    ],
    visual: "os-memory",
    source: "man7.org",
    sources: ["https://man7.org/linux/man-pages/man2/futex.2.html"],
  },
  {
    id: "os-fork-copy-on-write-zombie-orphan",
    question: {
      fa: "مکانیزم Copy-on-Write در `fork()` لینوکس چطور کار می‌کند و تفاوت Zombie Process با Orphan Process چیست؟",
      en: "How does Copy-on-Write make Linux `fork()` fast, and what separates a Zombie Process from an Orphan Process?",
    },
    difficulty: "mid",
    tags: ["linux", "fork", "cow", "processes"],
    quickAnswer: {
      fa: "در `fork()` کرنل حافظهٔ والد را فوری کپی نمی‌کند، بلکه صفحات هر دو پردازه را فقط‌خواندنی مشترک می‌گذارد و تنها هنگام نوشتن (Copy-on-Write) صفحهٔ تغییریافته را کپی می‌کند. Zombie پردازه‌ای است که تمام شده ولی والد هنوز کد خروجش را با `wait()` نخوانده؛ Orphan پردازه‌ای است که والدش قبل از آن مرده و توسط `init`/PID 1 به سرپرستی گرفته می‌شود.",
      en: "`fork()` shares the parent's memory pages read-only and duplicates a page only when either process writes (Copy-on-Write). A Zombie has exited but still occupies a process-table entry until its parent calls `wait()`; an Orphan's parent exited first and gets reparented to PID 1.",
    },
    steps: [
      {
        title: { fa: "چرا انباشت Zombie Process خطرناک است؟", en: "Why zombie leaks break systems" },
        detail: {
          fa: "پردازهٔ Zombie رم یا CPU مصرف نمی‌کند اما یک شناسه PID را اشغال نگه می‌دارد؛ با انباشت هزاران Zombie، کل جدول PID پر می‌شود و هیچ پردازهٔ جدیدی نمی‌تواند ایجاد شود.",
          en: "Zombies use no RAM/CPU, but each holds a PID slot — leaking thousands exhausts `pid_max` and prevents spawning any new processes or SSH logins.",
        },
      },
    ],
    followUps: [
      { fa: "چرا در کانتینر Docker اجراکردن یک برنامهٔ Node/Python به‌عنوان PID 1 بدون `tini` می‌تواند باعث انباشت Zombie شود؟", en: "Why does running an app directly as PID 1 inside Docker without `--init`/`tini` risk zombie accumulation?" },
    ],
    visual: "os-memory",
    source: "man7.org",
    sources: ["https://man7.org/linux/man-pages/man2/fork.2.html"],
  },
  {
    id: "os-mmap-zero-copy-sendfile",
    question: {
      fa: "نگاشت فایل در حافظه (`mmap`) و انتقال Zero-Copy (مثل `sendfile`) چطور سرعت سرورهای فایل و پایگاه‌داده‌ها را چندبرابر می‌کنند؟",
      en: "How do `mmap` and Zero-Copy transfers (`sendfile`) accelerate file servers and databases compared to standard `read`/`write` loops?",
    },
    difficulty: "mid",
    tags: ["linux", "mmap", "zero-copy", "io"],
    quickAnswer: {
      fa: "در خواندن و ارسال عادی فایل به شبکه، داده ۴ بار بین دیسک، Page Cache کرنل، بافر کاربر و بافر سوکت کپی می‌شود و چند بار تعویض زمینه رخ می‌دهد. `sendfile` داده را مستقیم در کرنل از Page Cache به کارت شبکه می‌فرستد و `mmap` فایل را مستقیم در فضای آدرس برنامه نگاشت می‌کند تا کپی اضافی حذف شود.",
      en: "Traditional `read()` + `write()` copies data across kernel and user buffers multiple times with repeated context switches. `sendfile()` transfers bytes directly from the kernel page cache to the NIC socket buffer (zero user-space copies), powering Nginx and Kafka.",
    },
    steps: [
      {
        title: { fa: "محدودیت `mmap` در دیتابیس‌ها", en: "Caveats of `mmap` in databases" },
        detail: {
          fa: "اگرچه `mmap` کد را ساده می‌کند، کنترل خطای I/O (سیگنال `SIGBUS`) و ترتیب دقیق Flush صفحات برای ACID در آن دشوار است؛ به همین دلیل دیتابیس‌هایی مثل PostgreSQL از `read/write` با Buffer Pool خودشان استفاده می‌کنند.",
          en: "Handling disk I/O errors (`SIGBUS`) and exact dirty-page flush order for ACID durability is hard with `mmap`, which is why PostgreSQL and InnoDB manage explicit buffer pools.",
        },
      },
    ],
    followUps: [
      { fa: "تفاوت Page Cache سیستم‌عامل با `O_DIRECT` چیست و چه زمانی `O_DIRECT` استفاده می‌شود؟", en: "When does a database bypass the OS page cache with `O_DIRECT`?" },
    ],
    visual: "os-memory",
    source: "man7.org",
    sources: ["https://man7.org/linux/man-pages/man2/sendfile.2.html"],
  },
  {
    id: "linux-io-uring-vs-epoll",
    question: {
      fa: "رابط `io_uring` در لینوکس مدرن چه مشکلی از `epoll` را حل می‌کند و چرا برای I/O دیسک و شبکهٔ فوق‌سریع انقلابی است؟",
      en: "What limitations of `epoll` does Linux `io_uring` solve, and why is it a breakthrough for high-throughput disk and network I/O?",
    },
    difficulty: "senior",
    tags: ["linux", "io_uring", "epoll", "async-io"],
    quickAnswer: {
      fa: "`epoll` روی فایل‌های عادی دیسک واقعاً ناهمگام نیست (همیشه آماده گزارش می‌شوند و `read()` نخ را مسدود می‌کند) و برای هر عملیات نیازمند Syscall است. `io_uring` با دو صف حلقوی مشترک میان کاربر و کرنل (SQ و CQ) اجازه می‌دهد ده‌ها عملیات دیسک و شبکه یکجا و حتی با صفر Syscall به‌طور واقعی ناهمگام اجرا شوند.",
      en: "`epoll` does not provide true async I/O for regular disk files and still requires per-operation syscalls. `io_uring` uses shared user/kernel ring buffers (Submission & Completion Queues) to batch true async disk and network operations with minimal or zero syscalls.",
    },
    steps: [
      {
        title: { fa: "معماری Submission و Completion Queue", en: "Shared ring buffers" },
        detail: {
          fa: "برنامه درخواست‌ها را در Submission Queue می‌گذارد و کرنل پس از تکمیل، نتیجه را در Completion Queue می‌نویسد؛ بدون کپی داده و با امکان ثبت بافرهای ثابت (Registered Buffers).",
          en: "Applications enqueue I/O requests into the Submission Queue and reap results from the Completion Queue — supporting pre-registered buffers and files for ultra-low latency.",
        },
      },
    ],
    followUps: [
      { fa: "چرا برخی محیط‌های کانتینری به دلایل امنیتی Syscallهای `io_uring` را در پروفایل seccomp محدود می‌کنند؟", en: "Why do some hardened container runtimes restrict `io_uring` in default seccomp profiles?" },
    ],
    visual: "os-memory",
    source: "kernel.org",
    sources: ["https://kernel.dk/io_uring.pdf"],
  },
  {
    id: "linux-containers-namespaces-cgroups",
    question: {
      fa: "کانتینرهای لینوکس (Docker) واقعاً «ماشین مجازی» نیستند؛ کدام دو قابلیت هستهٔ لینوکس زیرساخت آن‌ها را می‌سازند؟",
      en: "Linux containers are not virtual machines — which two Linux kernel primitives actually power container isolation and resource limits?",
    },
    difficulty: "mid",
    tags: ["linux", "namespaces", "cgroups", "containers"],
    quickAnswer: {
      fa: "کانتینر صرفاً یک پردازهٔ معمولی لینوکس است که با **Namespaces** دیدش ایزوله شده (PID، شبکه، فایل‌سیستم Mount و کاربر مجزا می‌بیند) و با **cgroups** سقف مصرف منابعش (CPU، RAM و I/O) محدود شده است — همه روی یک هستهٔ لینوکس مشترک.",
      en: "A container is just a regular Linux process whose view of the system is isolated by **Namespaces** (PID, net, mount, user, uts) and whose resource usage (CPU, RAM, I/O) is capped by **cgroups**, sharing the host kernel.",
    },
    steps: [
      {
        title: { fa: "لایهٔ امنیتی تکمیلی (seccomp و Capabilities)", en: "Hardening beyond namespaces" },
        detail: {
          fa: "چون هسته مشترک است، Runtimeهایی مثل containerd قابلیت‌های ریشه (Linux Capabilities) را حذف و با `seccomp-bpf` فراخوانی‌های سیستمی خطرناک را مسدود می‌کنند.",
          en: "Because containers share the host kernel, runtimes drop Linux capabilities and enforce `seccomp-bpf` syscall filters to shrink the attack surface.",
        },
      },
    ],
    followUps: [
      { fa: "چه زمانی به‌جای کانتینر معمولی به MicroVMهایی مثل Firecracker یا gVisor نیاز داریم؟", en: "When is a MicroVM (Firecracker) or user-space kernel (gVisor) preferred over standard containers?" },
    ],
    visual: "docker-containers",
    source: "man7.org",
    sources: ["https://man7.org/linux/man-pages/man7/namespaces.7.html"],
  },
  {
    id: "rust-send-sync-arc-mutex-concurrency",
    question: {
      fa: "در Rust دو Trait کلیدی `Send` و `Sync` چه تضمینی در برنامه‌نویسی چندنخی می‌دهند و تفاوت `Rc<RefCell<T>>` با `Arc<Mutex<T>>` چیست؟",
      en: "In Rust, what thread-safety guarantees do `Send` and `Sync` encode, and when do you use `Rc<RefCell<T>>` vs `Arc<Mutex<T>>`?",
    },
    difficulty: "mid",
    tags: ["rust", "concurrency", "send-sync", "memory-safety"],
    quickAnswer: {
      fa: "`Send` یعنی انتقال مالکیت مقدار به نخ دیگر امن است و `Sync` یعنی اشتراک ارجاع فقط‌خواندنی (`&T`) میان چند نخ امن است. `Rc<RefCell<T>>` شمارش ارجاع غیراتمی دارد و فقط تک‌نخی است (ارسالش به نخ دیگر خطای کامپایل می‌دهد)، درحالی‌که `Arc<Mutex<T>>` شمارش اتمی و قفل هم‌زمان برای چندنخی دارد.",
      en: "`Send` means a value can safely move to another thread; `Sync` means `&T` can safely be shared across threads. `Rc<RefCell<T>>` is single-threaded only (rejected at compile time if sent across threads), while `Arc<Mutex<T>>` provides atomic ref-counting and synchronized interior mutability.",
    },
    steps: [
      {
        title: { fa: "ایمنی هم‌روندی بدون هراس (Fearless Concurrency)", en: "Catching data races at compile time" },
        detail: {
          fa: "به‌جای کشف Data Race در ساعت ۳ صبح در تولید، کامپایلر Rust اجازه نمی‌دهد هیچ نوع غیر-`Send` را داخل `std::thread::spawn` بفرستید.",
          en: "Instead of debugging heisenbugs in production, the Rust compiler refuses to compile any thread spawn that moves a non-`Send` type across thread boundaries.",
        },
      },
    ],
    followUps: [
      { fa: "در Rust چرا همچنان ممکن است Deadlock یا Memory Leak رخ دهد با وجود Borrow Checker؟", en: "Why can Rust programs still deadlock or leak memory (`Rc` cycles) despite being memory-safe?" },
    ],
    visual: "os-memory",
    source: "imhq/rust-interview-handbook",
    sources: ["https://doc.rust-lang.org/nomicon/send-and-sync.html"],
  },
  {
    id: "cpp-vtable-virtual-dispatch-cost",
    question: {
      fa: "توابع مجازی (`virtual`) و جدول vtable در C++ زیرپرده چطور کار می‌کنند و چرا در حلقه‌های فوق‌داغ می‌توانند هزینه داشته باشند؟",
      en: "How do C++ `virtual` functions and vtables work under the hood, and what performance cost do they carry in tight loops?",
    },
    difficulty: "mid",
    tags: ["cpp", "vtable", "polymorphism", "performance"],
    quickAnswer: {
      fa: "هر کلاسی که تابع `virtual` دارد یک جدول اشاره‌گر تابع (vtable) دارد و هر شیء یک اشاره‌گر مخفی (`vptr`) به آن نگه می‌دارد. فراخوانی مجازی نیازمند خواندن دو اشاره‌گر غیرمستقیم است، جلوی Inlining کامپایلر را می‌گیرد و اگر نوع اشیا در آرایه متغیر باشد، پیش‌بینی شاخهٔ CPU (Branch Predictor) خطا می‌دهد.",
      en: "Classes with virtual methods get a static vtable of function pointers, and each instance stores a hidden `vptr`. Virtual dispatch adds pointer indirection, blocks compiler inlining, and hurts branch prediction on heterogeneous collections.",
    },
    steps: [
      {
        title: { fa: "جایگزین‌های Zero-Cost در C++ مدرن", en: "Zero-overhead alternatives" },
        detail: {
          fa: "وقتی مجموعهٔ انواع در زمان کامپایل معلوم است، `std::variant` + `std::visit` یا CRTP / Concepts (چندریختی ایستا) اجازهٔ Inlining کامل و حافظهٔ پیوسته را می‌دهند.",
          en: "When types are known at compile time, templates/Concepts, CRTP, or `std::variant` enable full inlining and cache-friendly value layout.",
        },
      },
    ],
    followUps: [
      { fa: "چرا Destructor کلاس پایهٔ دارای تابع مجازی باید همیشه `virtual` باشد؟", en: "Why must a polymorphic base class declare a `virtual` destructor?" },
    ],
    visual: "os-memory",
    source: "isocpp.org",
    sources: ["https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"],
  },
  {
    id: "systems-atomics-memory-ordering-acquire-release",
    question: {
      fa: "در برنامه‌نویسی هم‌روند سطح پایین (C++/Rust)، چرا کامپایلر و CPU دستورها را بازچینی می‌کنند و Memory Ordering (`Acquire`/`Release` در برابر `Relaxed`) چیست؟",
      en: "Why do CPUs and compilers reorder memory operations, and how do `Relaxed`, `Acquire`/`Release`, and `SeqCst` atomic orderings control visibility?",
    },
    difficulty: "senior",
    tags: ["systems", "atomics", "lock-free", "memory-model"],
    quickAnswer: {
      fa: "برای سرعت بیشتر (Store Buffers و Out-of-Order Execution)، CPU و کامپایلر ممکن است ترتیب خواندن و نوشتن متغیرهای مستقل را عوض کنند. `Relaxed` فقط اتمی بودن یک شمارنده را تضمین می‌کند؛ جفت `Release` (هنگام انتشار داده) و `Acquire` (هنگام خواندن) رابطهٔ Happens-Before می‌سازد تا همهٔ نوشتن‌های پیشین به نخ دیگر دیده شوند.",
      en: "Compilers and out-of-order CPUs reorder independent loads/stores for speed. `Relaxed` guarantees only atomicity (good for metrics counters); `Release`/`Acquire` establishes a happens-before barrier so all writes before a release store become visible after an acquire load; `SeqCst` adds a single global total order.",
    },
    steps: [
      {
        title: { fa: "الگوی رایج انتشار پیام بدون قفل", en: "Typical Release/Acquire publish pattern" },
        detail: {
          fa: "نخ تولیدکننده داده را می‌نویسد و سپس پرچم `ready.store(true, Release)` را ست می‌کند؛ نخ مصرف‌کننده پس از دیدن `ready.load(Acquire) == true` تضمینی دارد که کل دادهٔ نوشته‌شده را کامل می‌بیند.",
          en: "Producer writes payload then `ready.store(true, Release)`; once consumer reads `ready.load(Acquire) == true`, all payload writes are guaranteed visible.",
        },
      },
    ],
    followUps: [
      { fa: "مشکل ABA در ساختارهای Lock-Free (مثل پشته با Compare-And-Swap) چیست و چطور حل می‌شود؟", en: "What is the ABA problem in CAS-based lock-free structures, and how do tagged pointers or epoch reclamation solve it?" },
    ],
    visual: "os-memory",
    source: "doc.rust-lang.org",
    sources: ["https://marabos.nl/atomics/memory-ordering.html"],
  },
  {
    id: "os-filesystem-inode-hardlink-symlink-journaling",
    question: {
      fa: "در فایل‌سیستم لینوکس (ext4)، تفاوت inode، Hard Link و Symbolic Link چیست و Journaling چگونه جلوی خراب‌شدن دیسک هنگام قطع برق را می‌گیرد؟",
      en: "In Linux filesystems (ext4), how do inodes, hard links, and symlinks differ, and how does Journaling prevent corruption on power loss?",
    },
    difficulty: "mid",
    tags: ["linux", "filesystem", "inode", "journaling"],
    quickAnswer: {
      fa: "نام فایل فقط در دایرکتوری به شمارهٔ `inode` (نگهدارندهٔ مجوزها، اندازه و آدرس بلوک‌های دیسک) اشاره می‌کند. Hard Link نام دوم برای همان `inode` است (تا شمارنده صفر نشود فایل پاک نمی‌شود)، اما Symlink صرفاً فایلی با مسیر متنی مقصد است. Journaling پیش از تغییر ساختار دیسک، عملیات را در یک لاگ (مثل WAL) می‌نویسد تا پس از قطع برق بازیابی اتمی شود.",
      en: "Directories map filenames to `inode` numbers holding metadata and disk block pointers. A hard link adds another name pointing to the same inode (deleted only when link count hits 0), while a symlink stores a target path string. Journaling logs metadata intent before updating disk blocks so crashes replay cleanly.",
    },
    steps: [
      {
        title: { fa: "چرا بعد از حذف یک فایل لاگ بزرگ، فضای دیسک هنوز آزاد نشده است؟", en: "Deleted file still holding disk space" },
        detail: {
          fa: "تا وقتی یک پردازه فایل را باز (Open File Descriptor) نگه داشته باشد، شمارش ارجاع کرنل به `inode` صفر نمی‌شود و بلوک‌های دیسک فقط پس از بستن فایل یا ریستارت آن سرویس آزاد می‌شوند (`lsof +L1`).",
          en: "If a running daemon still holds an open file descriptor to a deleted log file, the kernel cannot reclaim its disk blocks until the descriptor closes (`lsof +L1`).",
        },
      },
    ],
    followUps: [
      { fa: "چرا `rename()` روی یک فایل‌سیستم واحد اتمی است و چطور برای به‌روزرسانی امن فایل‌های پیکربندی از آن استفاده می‌کنند؟", en: "Why is `rename()` atomic within the same filesystem, and how do apps use write-temp-fsync-rename safely?" },
    ],
    visual: "os-memory",
    source: "man7.org",
    sources: ["https://man7.org/linux/man-pages/man7/inode.7.html"],
  },
  {
    id: "systems-ebpf-observability-profiling",
    question: {
      fa: "فناوری eBPF در هستهٔ لینوکس چیست و چرا ابزارهای مدرن Observability، شبکه (Cilium) و Profiling روی آن ساخته می‌شوند؟",
      en: "What is Linux eBPF, and why are modern observability, networking (Cilium), and low-overhead profilers built on it?",
    },
    difficulty: "senior",
    tags: ["linux", "ebpf", "observability", "kernel"],
    quickAnswer: {
      fa: "eBPF یک ماشین مجازی سندباکس‌شده داخل هستهٔ لینوکس است که اجازه می‌دهد برنامه‌های کوچک تأییدشده توسط Verifier (بدون ریسک کرش کرنل یا نیاز به ماژول کرنل) به رویدادهای شبکه، Syscallها و توابع متصل شوند و با سربار نزدیک به صفر تله‌متری، فایروال و پروفایلینگ اجرا کنند.",
      en: "eBPF runs sandboxed, statically verified bytecode programs inside the Linux kernel triggered by syscalls, network packets, or tracepoints — delivering safe, near-zero-overhead profiling, tracing, and networking without writing risky kernel modules.",
    },
    steps: [
      {
        title: { fa: "نقش کلیدی eBPF Verifier", en: "How the eBPF Verifier guarantees kernel safety" },
        detail: {
          fa: "پیش از بارگذاری برنامه، Verifier ثابت می‌کند که هیچ حلقهٔ بی‌نهایت، دسترسی خارج از محدودهٔ حافظه یا اشاره‌گر نامعتبر وجود ندارد تا پایداری کرنل هرگز به خطر نیفتد.",
          en: "Before loading, the in-kernel Verifier proves termination, bounds-checked memory access, and valid pointer types so user programs cannot panic the kernel.",
        },
      },
    ],
    followUps: [
      { fa: "تفاوت پروفایلینگ مداوم (Continuous Profiling) با eBPF نسبت به ابزارهای قدیمی مثل `strace` چیست؟", en: "Why is `strace` dangerous in production while eBPF tracing stays safe under heavy load?" },
    ],
    visual: "os-memory",
    source: "ebpf.io",
    sources: ["https://ebpf.io/what-is-ebpf/"],
  },
];

export const extraGameDevQuestions: InterviewQuestion[] = [
  {
    id: "gamedev-lerp-slerp-damping-framerate-independent",
    question: {
      fa: "چرا نوشتن `pos = lerp(pos, target, 0.1)` در هر فریم وابسته به نرخ فریم است و فرمول درست میان‌یابی نمایی مستقل از FPS چیست؟",
      en: "Why is `pos = lerp(pos, target, 0.1)` every frame framerate-dependent, and how do you write framerate-independent exponential damping?",
    },
    difficulty: "junior",
    tags: ["game-dev", "math", "lerp", "delta-time"],
    quickAnswer: {
      fa: "اگر هر فریم ۱۰٪ به هدف نزدیک شوید، روی مانیتور ۱۴۴ هرتز بیش از دو برابر سریع‌تر از ۶۰ هرتز به هدف می‌رسید! فرمول صحیح مستقل از نرخ فریم استفاده از `1 - exp(-lambda * dt)` به‌عنوان ضریب `lerp` است (و برای چرخش‌های کواترنیون از `slerp`).",
      en: "Stepping 10% closer every frame converges over twice as fast at 144Hz than at 60Hz. Fix it with framerate-independent exponential decay: `lerp(a, b, 1 - exp(-lambda * dt))`, using `slerp` for smooth quaternion rotations.",
    },
    steps: [
      {
        title: { fa: "کاربرد روزمره در دوربین و انیمیشن", en: "Camera follow & UI smoothing" },
        detail: {
          fa: "این فرمول برای تعقیب نرم دوربین، چرخش تفنگ و انیمیشن نوار سلامت تضمین می‌کند حس بازی (Game Feel) روی موبایل ۳۰ فریم و PC ۲۴۰ فریم یکسان بماند.",
          en: "Using `1 - exp(-lambda * dt)` keeps camera follow, recoil recovery, and HUD smoothing identical across 30fps mobile and 240fps PCs.",
        },
      },
    ],
    followUps: [
      { fa: "تفاوت `Lerp`، `SmoothDamp` و `Spring Physics` برای حرکت دوربین چیست؟", en: "When would you choose spring physics over exponential damping for camera movement?" },
    ],
    visual: "game-loop",
    source: "GuardianOfGods/unity-interview-questions",
    sources: ["https://www.rorydriscoll.com/2016/03/07/frame-rate-independent-damping-using-lerp/"],
  },
  {
    id: "gamedev-culling-frustum-occlusion-lod",
    question: {
      fa: "تکنیک‌های Frustum Culling، Occlusion Culling و LOD چطور بار کارت گرافیک را در جهان‌های سه‌بعدی بزرگ کاهش می‌دهند؟",
      en: "How do Frustum Culling, Occlusion Culling, and Level of Detail (LOD) keep frame rates high in large 3D worlds?",
    },
    difficulty: "junior",
    tags: ["game-dev", "rendering", "optimization", "culling"],
    quickAnswer: {
      fa: "Frustum Culling اشیای بیرون از زاویهٔ دید دوربین را حذف می‌کند؛ Occlusion Culling اشیایی را که پشت دیوار یا ساختمان پنهانند رندر نمی‌کند؛ و LOD برای اشیای دوردست مدل‌های کم‌پلیگون‌تر جایگزین می‌کند تا GPU میلیون‌ها مثلث نامرئی نکشد.",
      en: "Frustum culling skips objects outside the camera view cone; Occlusion culling skips geometry hidden behind walls; LOD swaps distant meshes for lower-polygon versions so the GPU never wastes shading on sub-pixel triangles.",
    },
    steps: [
      {
        title: { fa: "همکاری با Backface Culling و Depth Pre-pass", en: "Reducing pixel overdraw" },
        detail: {
          fa: "چیدن اشیای مات از نزدیک به دور (Front-to-Back) همراه با Early-Z Rejection باعث می‌شود شیدر سنگین پیکسل‌های پنهان اصلاً اجرا نشود.",
          en: "Sorting opaque objects front-to-back lets hardware Early-Z reject hidden fragments before expensive fragment shaders run.",
        },
      },
    ],
    followUps: [
      { fa: "چرا اشیای نیمه‌شفاف (Transparent) را برخلاف اشیای مات باید از دور به نزدیک مرتب و رندر کرد؟", en: "Why must transparent objects be sorted back-to-front instead of front-to-back?" },
    ],
    visual: "game-loop",
    source: "learnopengl.com",
    sources: ["https://learnopengl.com/"],
  },
  {
    id: "gamedev-state-machine-vs-behavior-tree-ai",
    question: {
      fa: "برای هوش مصنوعی دشمنان بازی، چه زمانی ماشین حالت متناهی (FSM) کافی است و چه زمانی درخت رفتار (Behavior Tree) یا GOAP بهتر است؟",
      en: "For game enemy AI, when is a Finite State Machine (FSM) enough, and when should you adopt Behavior Trees or Utility AI?",
    },
    difficulty: "junior",
    tags: ["game-dev", "ai", "fsm", "behavior-tree"],
    quickAnswer: {
      fa: "FSM برای رفتارهای ساده (گشت‌زنی، تعقیب، حمله) سریع و شفاف است اما با زیادشدن حالت‌ها، تعداد گذارها به شکل انفجاری (Spaghetti Transitions) رشد می‌کند. Behavior Tree رفتارها را به‌صورت درختی ماژولار و قابل استفادهٔ مجدد (Sequence، Selector) سازمان می‌دهد و برای دشمنان پیچیده و تیم‌های طراح بازی بسیار خواناتر است.",
      en: "FSMs work great for simple AI (Patrol -> Chase -> Attack) but suffer transition explosion as states grow. Behavior Trees compose reusable Sequence/Selector nodes cleanly for complex enemies, while Utility AI scores competing needs continuously.",
    },
    steps: [
      {
        title: { fa: "حافظهٔ مشترک با Blackboard", en: "Sharing perception via Blackboard" },
        detail: {
          fa: "در Behavior Treeها حسگرها داده‌هایی مثل «آخرین مکان دیده‌شدهٔ بازیکن» یا «سطح سلامت» را در یک Blackboard می‌نویسند تا گره‌های درخت مستقل و بدون وابستگی مستقیم تصمیم بگیرند.",
          en: "Perception systems write facts like `lastKnownPlayerPos` and `lowHealth` into a shared Blackboard so tree nodes stay decoupled and testable.",
        },
      },
    ],
    followUps: [
      { fa: "چطور از فریز شدن فریم وقتی ۱۰۰ دشمن هم‌زمان مسیر A* درخواست می‌کنند جلوگیری می‌کنید؟", en: "How do you time-slice AI pathfinding when 100 agents request routes on the same frame?" },
    ],
    visual: "game-loop",
    source: "gameprogrammingpatterns.com",
    sources: ["https://gameprogrammingpatterns.com/state.html"],
  },
  {
    id: "gamedev-pbr-rendering-albedo-metallic-roughness",
    question: {
      fa: "رندرینگ مبتنی بر فیزیک (PBR) چیست و نقش نقشه‌های Albedo، Normal، Metallic و Roughness در آن کدام است؟",
      en: "What is Physically Based Rendering (PBR), and what do Albedo, Normal, Metallic, and Roughness maps control?",
    },
    difficulty: "mid",
    tags: ["game-dev", "graphics", "pbr", "shaders"],
    quickAnswer: {
      fa: "PBR مدل نورپردازی مبتنی بر بقای انرژی است تا متریال‌ها زیر هر نور (آفتاب، غار، شب) واقعی به نظر برسند: Albedo رنگ پایه بدون سایه، Normal جهت ریزبرجستگی‌ها بدون افزودن پلیگون، Metallic فلزی یا عایق‌بودن سطح، و Roughness میزان زبری و پخش بازتاب نور را تعیین می‌کند.",
      en: "PBR models energy-conserving light interaction so materials look believable under any lighting: Albedo defines unlit base color, Normal fakes micro-surface detail without extra triangles, Metallic distinguishes conductors from dielectrics, and Roughness controls specular spread.",
    },
    steps: [
      {
        title: { fa: "تفاوت Normal Map با Displacement", en: "Normal map vs true geometry" },
        detail: {
          fa: "Normal Map صرفاً بردار نرمال پیکسل را در شیدر تغییر می‌دهد (بسیار ارزان)، اما لبهٔ بیرونی (Silhouette) مدل را تغییر نمی‌دهد.",
          en: "Normal maps perturb per-pixel lighting cheaply without altering the mesh silhouette, unlike tessellation or displacement.",
        },
      },
    ],
    followUps: [
      { fa: "چرا محاسبات نورپردازی شیدر باید در فضای خطی (Linear Space) انجام شود و سپس Gamma Correction روی خروجی اعمال شود؟", en: "Why must PBR lighting math run in linear color space rather than sRGB?" },
    ],
    visual: "game-loop",
    source: "learnopengl.com",
    sources: ["https://learnopengl.com/PBR/Theory"],
  },
  {
    id: "gamedev-forward-vs-deferred-rendering",
    question: {
      fa: "تفاوت پایپلاین Forward Rendering و Deferred Rendering چیست و هرکدام در کدام نوع بازی (موبایل در برابر سه‌بعدی پرنور) برتری دارد؟",
      en: "How do Forward Rendering and Deferred Rendering differ, and which fits mobile/VR vs multi-light 3D scenes?",
    },
    difficulty: "mid",
    tags: ["game-dev", "rendering", "deferred", "gpu"],
    quickAnswer: {
      fa: "در Forward هر شیء به ازای هر منبع نور شید می‌شود (کم‌حافظه، عالی برای شفافیت، MSAA و موبایل/VR، اما با ده‌ها نور کند می‌شود). در Deferred ابتدا اطلاعات هندسه در G-Buffer ذخیره و سپس نورپردازی فقط یک‌بار روی پیکسل‌های مرئی انجام می‌شود (عالی برای صدها نور، اما مصرف پهنای باند بالا و مشکل با اشیای شفاف و MSAA).",
      en: "Forward renders geometry and lighting in one pass (low bandwidth, native MSAA & transparency, ideal for mobile/VR, scales poorly with many lights). Deferred writes surface attributes to a G-Buffer first and shades visible pixels once (great for hundreds of lights, but high bandwidth and requires a forward pass for transparency).",
    },
    steps: [
      {
        title: { fa: "راهکار مدرن Forward+ (Clustered Forward)", en: "Forward+ / Clustered shading" },
        detail: {
          fa: "موتورهای مدرن با تقسیم صفحه به کاشی‌ها/کلاسترهای سه‌بعدی و تعیین فهرست نورهای هر کاشی در Compute Shader، مزایای Forward و پشتیبانی از صدها نور را هم‌زمان می‌گیرند.",
          en: "Clustered Forward bins lights into 3D frustum clusters via compute shaders, combining MSAA/transparency support with hundreds of dynamic lights.",
        },
      },
    ],
    followUps: [
      { fa: "چرا رندرینگ موبایل (Tile-Based Deferred GPUs مثل Apple/Adreno) به مصرف پهنای باند G-Buffer بسیار حساس است؟", en: "Why do mobile tile-based GPUs penalize multi-pass G-Buffer bandwidth heavily?" },
    ],
    visual: "game-loop",
    source: "learnopengl.com",
    sources: ["https://learnopengl.com/Advanced-Lighting/Deferred-Shading"],
  },
  {
    id: "gamedev-gpu-instancing-batching-atlases",
    question: {
      fa: "چطور Draw Callها را با Static/Dynamic Batching، GPU Instancing و Texture Atlas کاهش می‌دهید؟",
      en: "How do Static Batching, GPU Instancing, and Texture Atlases reduce CPU draw-call overhead?",
    },
    difficulty: "mid",
    tags: ["game-dev", "draw-calls", "instancing", "optimization"],
    quickAnswer: {
      fa: "Static Batching مش‌های ساکن هم‌متریال را در یک بافر ترکیب می‌کند؛ GPU Instancing هزاران کپی از یک مش (مثل درخت، چمن یا سنگ) را با ماتریس‌های متفاوت در «یک» Draw Call می‌کشد؛ و Texture Atlas چندین بافت کوچک را در یک تصویر ادغام می‌کند تا تغییر State متریال حذف شود.",
      en: "Static batching merges stationary meshes sharing a material; GPU instancing draws thousands of identical meshes (grass, trees, debris) with per-instance transforms in one draw call; Texture Atlases pack sprites/materials together to avoid state switches.",
    },
    steps: [
      {
        title: { fa: "چه چیزی Batching را می‌شکند؟", en: "Common batch-breakers" },
        detail: {
          fa: "تغییر مستقیم `material.color` روی هر شیء یک نمونهٔ متریال جدید می‌سازد و Batch را می‌شکند؛ در عوض از `MaterialPropertyBlock` یا Instance Buffer استفاده می‌کنند.",
          en: "Mutating per-object material properties clones the material and breaks batching; pass per-instance overrides through uniform/instance buffers instead.",
        },
      },
    ],
    followUps: [
      { fa: "چطور با پروفایلر (مثل RenderDoc یا Unity Profiler) تشخیص می‌دهید بازی CPU-bound است یا GPU-bound؟", en: "How do you diagnose whether a frame drop is CPU-bound vs GPU-bound?" },
    ],
    visual: "game-loop",
    source: "GuardianOfGods/unity-interview-questions",
    sources: ["https://docs.unity3d.com/Manual/DrawCallBatching.html"],
  },
  {
    id: "gamedev-physics-tunneling-ccd-raycast",
    question: {
      fa: "پدیدهٔ Tunneling در فیزیک بازی (ردشدن گلولهٔ سریع از دیوار نازک) چرا رخ می‌دهد و راه‌حل‌های آن کدامند؟",
      en: "Why does physics Tunneling happen (fast bullets passing through thin walls), and how do CCD and Raycasting prevent it?",
    },
    difficulty: "mid",
    tags: ["game-dev", "physics", "ccd", "collision"],
    quickAnswer: {
      fa: "فیزیک گسسته (Discrete) موقعیت اشیا را فقط در لحظات ثابت فریم چک می‌کند؛ اگر گلوله‌ای سریع‌تر از ضخامت دیوار در یک گام زمانی حرکت کند، یک فریم قبل از دیوار و فریم بعد پشت دیوار است و هرگز همپوشانی ثبت نمی‌شود. راه‌حل‌ها شامل تشخیص برخورد پیوسته (CCD / Swept Volume) یا استفاده از Raycast بین موقعیت قبلی و فعلی برای پرتابه‌هاست.",
      en: "Discrete physics tests overlap only at fixed tick snapshots; a fast object can leap completely across a thin wall between ticks. Solve it with Continuous Collision Detection (swept-shape queries), sub-stepping, or raycasting from `prevPos` to `nextPos` for projectiles.",
    },
    steps: [
      {
        title: { fa: "مدیریت هزینهٔ CCD", en: "Keep CCD selective" },
        detail: {
          fa: "فعال‌کردن CCD روی همهٔ اشیا CPU را سنگین می‌کند؛ فقط روی اشیای پرسرعت مثل بازیکن، توپ یا پرتابه‌ها فعال کنید و برای دیوارها ضخامت کافی در Collider بگذارید.",
          en: "Enable CCD selectively on fast-moving bodies (player, projectiles) while keeping static scenery thick enough and running cheap discrete checks for slow props.",
        },
      },
    ],
    followUps: [
      { fa: "تفاوت Colliderهای Primitive (جعبه/کره/کپسول) با Mesh Collider از نظر کارایی و پایداری چیست؟", en: "Why do physics engines prefer compound primitives (capsules/boxes) over concave Mesh Colliders for dynamic bodies?" },
    ],
    visual: "game-loop",
    source: "GuardianOfGods/unity-interview-questions",
    sources: ["https://docs.unity3d.com/Manual/ContinuousCollisionDetection.html"],
  },
  {
    id: "gamedev-event-bus-decoupling-observer",
    question: {
      fa: "چطور سیستم‌های مختلف بازی (آسیب، صدا، UI، اچیومنت) را بدون وابستگی مستقیم و نشت حافظه به هم متصل می‌کنید؟",
      en: "How do you decouple gameplay systems (damage, audio, HUD, achievements) cleanly without causing event-listener memory leaks?",
    },
    difficulty: "mid",
    tags: ["game-dev", "architecture", "observer", "memory"],
    quickAnswer: {
      fa: "با الگوی Observer / Event Bus (یا ScriptableObject Event Channels در Unity و Signals در Godot) سیستم آسیب فقط رویداد `OnPlayerDamaged` منتشر می‌کند و صدا و UI مستقل گوش می‌دهند. برای جلوگیری از نشت حافظه هنگام عوض‌شدن صحنه، لغو اشتراک (Unsubscribe) در چرخهٔ نابودی (`OnDisable`/`OnDestroy`) الزامی است.",
      en: "Use an Event Bus / Signal pattern where combat emits `OnPlayerDamaged` and audio, HUD, and analytics subscribe independently. Always unsubscribe listeners in `OnDisable`/`OnDestroy` so destroyed scene objects aren't pinned in memory.",
    },
    steps: [
      {
        title: { fa: "پرهیز از تخصیص حافظه در رویدادهای هر فریم", en: "Zero-allocation events" },
        detail: {
          fa: "به‌جای ارسال آبجکت‌های جدید روی Heap در هر ضربه، از Structها یا آرگومان‌های مستقیم استفاده کنید تا GC در وسط نبرد فعال نشود.",
          en: "Pass value-type structs rather than allocating fresh event class objects every frame to keep garbage collection silent during combat.",
        },
      },
    ],
    followUps: [
      { fa: "تفاوت الگوی Singleton با Dependency Injection یا Service Locator در بازی‌سازی چیست؟", en: "Why do large game codebases outgrow global Singletons and move toward explicit service registries or DI?" },
    ],
    visual: "game-loop",
    source: "gameprogrammingpatterns.com",
    sources: ["https://gameprogrammingpatterns.com/observer.html"],
  },
  {
    id: "gamedev-memory-streaming-asset-bundles-addressables",
    question: {
      fa: "در بازی‌های موبایل و جهان‌باز با رم محدود، چطور بارگذاری دارایی‌ها (Assets/Textures) را بدون مکث صفحه و کرش OOM مدیریت می‌کنید؟",
      en: "In mobile and open-world games with tight RAM budgets, how do you stream and unload assets without frame hitches or OOM crashes?",
    },
    difficulty: "senior",
    tags: ["game-dev", "memory", "streaming", "assets"],
    quickAnswer: {
      fa: "به‌جای بارگذاری همهٔ مرحله در رم، جهان به سلول‌ها/بخش‌های قابل‌استریم تقسیم می‌شود و دارایی‌ها به‌صورت ناهمگام (Async Addressables / Asset Streaming) با شمارش ارجاع بارگذاری و پس از خروج بازیکن آزاد می‌شوند؛ همچنین بافت‌ها با فرمت‌های فشردهٔ سخت‌افزاری (ASTC/BC7) و Mipmap Streaming ذخیره می‌شوند.",
      en: "Split worlds into streamed sectors loaded asynchronously with reference-counted handles (e.g., Addressables), unload distant cells deterministically, and compress textures into GPU-native formats (ASTC/BC7) with mipmap streaming so VRAM never overflows.",
    },
    steps: [
      {
        title: { fa: "پیش‌گرمایش شیدر (Shader Warmup / PSO Cache)", en: "Preventing shader-compilation stutter" },
        detail: {
          fa: "کامپایل شیدرها در اولین لحظهٔ دیدن یک افکت جدید یکی از بدترین عوامل لگ (Stutter) است؛ با پیش‌بارگذاری PSO Cache در صفحهٔ لودینگ این مکث‌ها حذف می‌شوند.",
          en: "Pre-warm Pipeline State Objects (PSOs) during loading screens so the first explosion or boss spell never triggers a 200ms shader-compile hitch.",
        },
      },
    ],
    followUps: [
      { fa: "چرا PNG/JPEG در رم کارت گرافیک فشرده نمی‌مانند و چرا ASTC یا BC7 استفاده می‌کنیم؟", en: "Why do PNG/JPEG textures decompress to full size in VRAM whereas BC7/ASTC stay compressed on the GPU?" },
    ],
    visual: "game-loop",
    source: "docs.unity3d.com",
    sources: ["https://docs.unity3d.com/Manual/TextureStreaming.html"],
  },
  {
    id: "gamedev-rollback-netcode-vs-delay-based",
    question: {
      fa: "در بازی‌های مبارزه‌ای و رقابتی آنلاین، Rollback Netcode چه برتری بر Delay-Based Netcode دارد و چه نیازمندی فنی سختی تحمیل می‌کند؟",
      en: "In fast-paced competitive games, why does Rollback Netcode beat Delay-Based Netcode, and what strict architectural requirement does it impose?",
    },
    difficulty: "senior",
    tags: ["game-dev", "netcode", "rollback", "multiplayer"],
    quickAnswer: {
      fa: "در Delay-Based هر فریم منتظر بستهٔ حریف می‌ماند و بازی با پینگ بالا کُند و سنگین می‌شود. در Rollback، ورودی بازیکن محلی فوری اجرا و ورودی حریف پیش‌بینی می‌شود و در صورت مغایرت، وضعیت چند فریم عقب رفته و ظرف یک فریم بازشبیه‌سازی می‌شود؛ شرط حیاتی آن شبیه‌سازی کاملاً قطعی (Deterministic) و امکان ذخیره/بازگردانی سریع کل وضعیت بازی است.",
      en: "Delay-based netcode stalls until remote inputs arrive, making controls feel sluggish. Rollback executes local input immediately, predicts remote inputs, and rewinds + re-simulates frames in one tick if a late packet differs — requiring strictly deterministic simulation (fixed-point math) and fast state snapshots.",
    },
    steps: [
      {
        title: { fa: "چرا Floating-Point ساده ممکن است باعث Desync شود؟", en: "Avoiding cross-platform desyncs" },
        detail: {
          fa: "تفاوت گردکردن اعداد اعشاری در پردازنده‌ها و کامپایلرهای مختلف می‌تواند باعث واگرایی دو کلاینت شود؛ به همین دلیل بازی‌های Rollback اغلب از اعداد ممیز ثابت (Fixed-Point) و RNG با Seed همگام استفاده می‌کنند.",
          en: "Cross-CPU floating-point drift causes desyncs, so rollback engines often rely on fixed-point math, deterministic physics, and seeded PRNGs.",
        },
      },
    ],
    followUps: [
      { fa: "چه زمانی معماری Server-Authoritative با Snapshot Interpolation (مثل بازی‌های FPS) بهتر از Rollback است؟", en: "Why do 64-player shooters use server-authoritative snapshot interpolation instead of peer-to-peer rollback?" },
    ],
    visual: "game-loop",
    source: "gafferongames.com",
    sources: ["https://gafferongames.com/post/what_every_programmer_needs_to_know_about_game_networking/"],
  },
  {
    id: "gamedev-save-system-versioning-anti-corruption",
    question: {
      fa: "سیستم ذخیرهٔ بازی (Save System) را چطور طراحی می‌کنید تا در اثر کرش وسط ذخیره خراب نشود و پس از آپدیت‌های بعدی بازی همچنان فایل‌های قدیمی را بخواند؟",
      en: "How do you engineer a game Save System so crashes mid-write never corrupt progress and future game patches stay backward-compatible?",
    },
    difficulty: "mid",
    tags: ["game-dev", "serialization", "save-system", "reliability"],
    quickAnswer: {
      fa: "از الگوی نوشتن اتمی استفاده کنید: ابتدا کل داده با شمارهٔ نسخه (`schemaVersion`) و Checksum در فایل موقت `save.tmp` نوشته و Flush می‌شود، سپس با `rename` جایگزین `save.dat` شده و یک بکاپ قبلی (`save.bak`) نگه داشته می‌شود. هنگام بارگذاری، توابع Migration زنجیره‌ای نسخهٔ قدیمی را به نسخهٔ فعلی ارتقا می‌دهند.",
      en: "Write atomically: serialize a versioned payload (`schemaVersion` + checksum) to `save.tmp`, flush to disk, atomically rename over `save.dat`, and keep `save.bak` as fallback. On load, run sequential schema migrators (`v1 -> v2 -> v3`) to upgrade older saves seamlessly.",
    },
    steps: [
      {
        title: { fa: "جداسازی دادهٔ ذخیره از کلاس‌های موتور", en: "Separate Save DTOs from engine objects" },
        detail: {
          fa: "هرگز اشیای داخلی موتور را مستقیم سریال نکنید؛ DTOهای ساده و مستقل تعریف کنید تا با بازنویسی کد گیم‌پلی فایل‌های ذخیرهٔ بازیکنان نشکند.",
          en: "Serialize plain data transfer structs instead of engine MonoBehaviours/Actors so refactoring gameplay code never breaks player saves.",
        },
      },
    ],
    followUps: [
      { fa: "چطور با تعارض ذخیرهٔ ابری (Cloud Save Conflict) بین دو دستگاه مختلف برخورد می‌کنید؟", en: "How should a game resolve cloud save conflicts between two offline devices?" },
    ],
    visual: "game-loop",
    source: "gameprogrammingpatterns.com",
    sources: ["https://gameprogrammingpatterns.com/"],
  },
  {
    id: "gamedev-data-oriented-soa-vs-aos",
    question: {
      fa: "در بهینه‌سازی کارایی بازی، تفاوت چیدمان حافظهٔ AoS (آرایهٔ ساختارها) با SoA (ساختار آرایه‌ها) چیست؟",
      en: "In Data-Oriented Game Programming, why does Structure of Arrays (SoA) beat Array of Structures (AoS) for hot simulation loops?",
    },
    difficulty: "senior",
    tags: ["game-dev", "dod", "cpu-cache", "ecs"],
    quickAnswer: {
      fa: "در AoS هر شیء همهٔ فیلدهایش (مختصات، نام، آیکون، دیالوگ) را کنار هم دارد، بنابراین حلقهٔ فیزیک هنگام خواندن مختصات، خط کش CPU را با فیلدهای بی‌ربط پر می‌کند. در SoA هر ویژگی در یک آرایهٔ پیوستهٔ جدا (`positions[]`, `velocities[]`) ذخیره می‌شود تا کش CPU و دستورالعمل‌های برداری SIMD حداکثر بهره‌وری را داشته باشند.",
      en: "In AoS, each entity packs cold fields (name, icon, inventory) next to hot physics fields, wasting CPU cache lines. SoA stores each attribute in its own contiguous array (`positions[]`, `velocities[]`), maximizing L1 cache utilization and enabling SIMD vectorization.",
    },
    steps: [
      {
        title: { fa: "ارتباط مستقیم با معماری ECS", en: "Why modern ECS engines use SoA chunks" },
        detail: {
          fa: "موتورهایی مثل Unity DOTS و Bevy دقیقاً با چیدمان Archetype/SoA اجازه می‌دهند صدها هزار موجودیت در ۶۰ فریم بدون افت کارایی شبیه‌سازی شوند.",
          en: "Archetype-based ECS engines like Unity DOTS and Bevy lay out component columns in SoA chunks so hundreds of thousands of entities update cleanly at 60fps.",
        },
      },
    ],
    followUps: [
      { fa: "چه زمانی Data-Oriented Design پیچیدگی غیرضروری اضافه می‌کند و OOP ساده بهتر است؟", en: "Where in a game codebase is plain OOP cleaner than Data-Oriented Design (e.g., UI menus, quests)?" },
    ],
    visual: "os-memory",
    source: "dataorienteddesign.com",
    sources: ["https://www.dataorienteddesign.com/dodbook/"],
  },
];
