import type { LearningPath } from "../schema";

/**
 * DATA FILE — Learning Path: Systems Programming & Operating Systems.
 * Consumed by: /paths grid page, /paths/[slug] roadmap page, landing preview.
 */
export const systemsOsPath: LearningPath = {
  slug: "systems-os",
  icon: "cpu",
  accent: "indigo",
  title: { fa: "برنامه‌نویسی سیستمی و سیستم‌عامل", en: "Systems Programming & OS" },
  tagline: {
    fa: "زیر کاپوت کامپیوتر را بشناسید: حافظه، هستهٔ لینوکس، هم‌روندی و سرعت نزدیک به سخت‌افزار",
    en: "Master what happens under the hood: memory, Linux kernel, concurrency, and bare-metal speed",
  },
  description: {
    fa: "اگر می‌خواهید دیتابیس، موتور بازی، ابزارهای زیرساخت، کامپایلر یا سیستم‌های فوق‌سریع بسازید، باید فراتر از فریم‌ورک‌ها بروید. از معماری CPU و C/Rust شروع می‌کنید، سیستم‌عامل و حافظهٔ مجازی را عمیق می‌فهمید و تا شبکهٔ سطح پایین و مهندسی عملکرد پیش می‌روید.",
    en: "Building databases, infrastructure tools, compilers, or ultra-low-latency services requires going beneath high-level frameworks. Start with computer architecture and C/Rust, dive deep into OS memory and concurrency, and finish with Linux `epoll` networking and hardware-aware performance tuning.",
  },
  level: "intermediate",
  totalDuration: { fa: "حدود ۸ تا ۱۲ ماه", en: "About 8–12 months" },
  roles: [
    { fa: "مهندس نرم‌افزار سیستمی", en: "Systems Software Engineer" },
    { fa: "مهندس Rust / C++", en: "Rust / C++ Engineer" },
    { fa: "مهندس زیرساخت و هسته", en: "Infrastructure / Kernel Engineer" },
  ],
  stages: [
    {
      id: "sys-computer-architecture-c",
      title: { fa: "معماری کامپیوتر، باینری و حافظه", en: "Computer architecture & memory layout" },
      duration: { fa: "۵ تا ۶ هفته", en: "5–6 weeks" },
      summary: {
        fa: "بفهمید برنامهٔ شما در حافظه چطور چیده می‌شود: Stack و Heap، اشاره‌گرها، تراز حافظه (Alignment)، خطوط کش L1/L2/L3 و نحوهٔ کار کامپایلر و لینکر.",
        en: "See how code actually lives in RAM: Stack vs Heap, pointers, struct alignment, CPU L1/L2/L3 cache lines, and how compilers and linkers produce binaries.",
      },
      topics: ["Stack & Heap", "Pointers", "CPU Cache", "Assembly", "Linker / ELF"],
      skills: [
        { fa: "نشت حافظه و خطاهای Undefined Behavior را با Valgrind و ASan پیدا کنید", en: "Detect leaks and memory bugs using AddressSanitizer and Valgrind" },
        { fa: "اثر Cache Locality روی سرعت ساختارهای داده را بسنجید", en: "Benchmark how CPU cache locality transforms algorithm speed" },
        { fa: "فرآیند کامپایل تا تولید باینری اجرایی را توضیح دهید", en: "Trace compilation, assembling, linking, and dynamic loading" },
      ],
      resources: [
        { title: { fa: "roadmap.sh زبان Rust", en: "roadmap.sh Rust" }, url: "https://roadmap.sh/rust", type: "roadmap" },
        { title: { fa: "راهنمای C++ Core Guidelines", en: "C++ Core Guidelines" }, url: "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines", type: "docs" },
        { title: { fa: "مقالهٔ حافظه برای برنامه‌نویسان", en: "What Every Programmer Should Know About Memory" }, url: "https://people.freebsd.org/~lstewart/articles/cpumemory.pdf", type: "book" },
      ],
      visual: "array-ops",
    },
    {
      id: "sys-rust-or-modern-cpp",
      title: { fa: "تسلط بر Rust یا C++ مدرن", en: "Mastering Rust or Modern C++" },
      duration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
      summary: {
        fa: "ایمنی حافظه بدون Garbage Collector: در Rust مالکیت، Borrow Checker و Lifetimes، و در C++ مدرن اصل RAII، Smart Pointers و Move Semantics.",
        en: "Achieve memory safety without a GC: master Ownership, Borrow Checker, and Lifetimes in Rust, or RAII, Smart Pointers, and Move Semantics in modern C++.",
      },
      topics: ["Rust Ownership", "Borrow Checker", "RAII", "Smart Pointers", "Zero-Cost Abstractions"],
      skills: [
        { fa: "کد بدون Data Race و Use-After-Free در Rust یا C++ مدرن بنویسید", en: "Write zero-GC code free of use-after-free and data races" },
        { fa: "ابزارهای CLI یا کتابخانهٔ سریع با مدیریت خطای تایپ‌محور بسازید", en: "Build fast CLI utilities and libraries with ergonomic error handling" },
        { fa: "تخصیص‌های اضافی روی Heap را حذف کنید", en: "Eliminate unnecessary heap allocations on hot paths" },
      ],
      resources: [
        { title: { fa: "کتاب رسمی The Rust Programming Language", en: "The Rust Book (official)" }, url: "https://doc.rust-lang.org/book/", type: "book" },
        { title: { fa: "Rustlings — تمرین‌های تعاملی", en: "Rustlings Interactive Exercises" }, url: "https://github.com/rust-lang/rustlings", type: "interactive" },
        { title: { fa: "مرجع cppreference", en: "cppreference.com" }, url: "https://en.cppreference.com/w/", type: "docs" },
      ],
      visual: "os-memory",
    },
    {
      id: "sys-operating-systems-linux",
      title: { fa: "هستهٔ سیستم‌عامل، پردازه‌ها و حافظهٔ مجازی", en: "OS internals, virtual memory & Linux" },
      duration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
      summary: {
        fa: "پردازه‌ها، زمان‌بندی CPU، حافظهٔ مجازی و جدول صفحات (MMU/TLB)، فایل‌سیستم، فراخوانی‌های سیستمی POSIX و مکانیزم‌های ایزوله‌سازی لینوکس (Namespaces و cgroups).",
        en: "Understand processes, CPU scheduling, virtual memory & page tables, file systems, POSIX syscalls, and Linux namespaces/cgroups powering containers.",
      },
      topics: ["Virtual Memory", "Paging / TLB", "Syscalls", "POSIX", "cgroups"],
      skills: [
        { fa: "با `strace` و `perf` فراخوانی‌های سیستمی و گلوگاه برنامه را بررسی کنید", en: "Inspect syscalls and bottlenecks using `strace` and Linux `perf`" },
        { fa: "مکانیزم `fork`، Copy-on-Write و Page Fault را دقیق توضیح دهید", en: "Explain `fork()`, Copy-on-Write, and minor vs major page faults" },
        { fa: "یک شل ساده یا کانتینر مینیمال روی لینوکس پیاده‌سازی کنید", en: "Build a minimal Unix shell or namespace sandbox from scratch" },
      ],
      resources: [
        { title: { fa: "کتاب رایگان OSTEP (سیستم‌عامل)", en: "Operating Systems: Three Easy Pieces (free)" }, url: "https://pages.cs.wisc.edu/~remzi/OSTEP/", type: "book" },
        { title: { fa: "مستندات مدیریت حافظهٔ کرنل لینوکس", en: "Linux Kernel Memory Management" }, url: "https://www.kernel.org/doc/html/latest/admin-guide/mm/concepts.html", type: "docs" },
        { title: { fa: "Build Your Own X", en: "CodeCrafters — Build Your Own X" }, url: "https://github.com/codecrafters-io/build-your-own-x", type: "interactive" },
      ],
      visual: "os-memory",
    },
    {
      id: "sys-concurrency-synchronization",
      title: { fa: "هم‌روندی، قفل‌ها و برنامه‌نویسی Lock-Free", en: "Concurrency, locking & lock-free systems" },
      duration: { fa: "۵ تا ۶ هفته", en: "5–6 weeks" },
      summary: {
        fa: "نخ‌ها، Mutex، RwLock، Semaphore، پیشگیری از Deadlock و False Sharing، عملیات اتمیک (Atomics) و مدل حافظه در پردازنده‌های چندهسته‌ای.",
        en: "Threads, Mutexes, RwLocks, Semaphores, preventing Deadlocks and False Sharing, Atomic CAS operations, and multi-core memory ordering.",
      },
      topics: ["Mutex", "Deadlock", "Atomics", "False Sharing", "Thread Pool"],
      skills: [
        { fa: "قفل‌گذاری با ترتیب ثابت طراحی کنید تا Deadlock ناممکن شود", en: "Design deadlock-free multi-threaded modules with lock ordering" },
        { fa: "یک Thread Pool امن و سریع از صفر پیاده‌سازی کنید", en: "Implement a bounded multi-threaded work queue / thread pool" },
        { fa: "مشکل False Sharing را روی چندهسته‌ای تشخیص داده و رفع کنید", en: "Spot and eliminate cache-line false sharing under contention" },
      ],
      resources: [
        { title: { fa: "کتاب رایگان Rust Atomics and Locks", en: "Rust Atomics and Locks (Mara Bos)" }, url: "https://marabos.nl/atomics/", type: "book" },
        { title: { fa: "فصل هم‌روندی OSTEP", en: "OSTEP Concurrency Chapters" }, url: "https://pages.cs.wisc.edu/~remzi/OSTEP/", type: "book" },
        { title: { fa: "مستندات Tokio Async Runtime", en: "Tokio Official Tutorial" }, url: "https://tokio.rs/tokio/tutorial", type: "docs" },
      ],
      visual: "os-memory",
    },
    {
      id: "sys-networking-storage-engines",
      title: { fa: "شبکهٔ سطح پایین (`epoll`) و موتورهای ذخیره‌سازی", en: "Low-level networking & storage engines" },
      duration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
      summary: {
        fa: "پشت پردهٔ Nginx و Redis: سوکت‌های Non-blocking، `epoll`/`io_uring`، پشتهٔ TCP، و طراحی یک Key-Value Store ماندگار با WAL و LSM-Tree / B-Tree.",
        en: "See how Nginx and Redis work inside: non-blocking sockets, `epoll`/`io_uring`, TCP congestion control, and building a durable Key-Value store with WAL and LSM/B-Trees.",
      },
      topics: ["Sockets", "epoll / io_uring", "TCP/IP", "WAL", "LSM-Tree"],
      skills: [
        { fa: "سرور شبکهٔ Event-driven غیربلاک‌کننده با هزاران اتصال هم‌زمان بسازید", en: "Build a non-blocking event-driven TCP/HTTP server handling thousands of sockets" },
        { fa: "یک موتور ذخیره‌سازی کلید-مقدار با Write-Ahead Log پیاده کنید", en: "Implement a crash-safe key-value storage engine using WAL" },
        { fa: "با Flamegraph و `perf` عملکرد سیستم را به سطح میکروثانیه برسانید", en: "Profile CPU hotspots with Linux `perf` and Flamegraphs" },
      ],
      resources: [
        { title: { fa: "مستندات epoll در لینوکس", en: "Linux epoll(7) Manual" }, url: "https://man7.org/linux/man-pages/man7/epoll.7.html", type: "docs" },
        { title: { fa: "راهنمای شبکهٔ Beej", en: "Beej's Guide to Network Programming" }, url: "https://beej.us/guide/bgnet/", type: "book" },
        { title: { fa: "ابزارهای پروفایلینگ برندان گرگ", en: "Brendan Gregg — Linux Performance" }, url: "https://www.brendangregg.com/linuxperf.html", type: "docs" },
      ],
      visual: "event-loop",
    },
  ],
};
