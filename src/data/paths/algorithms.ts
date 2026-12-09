import type { LearningPath } from "../schema";

/**
 * DATA FILE — Learning Path: Algorithms & Data Structures (DSA).
 * Consumed by: /paths grid page, /paths/[slug] roadmap page, landing preview.
 */
export const algorithmsPath: LearningPath = {
  slug: "algorithms",
  icon: "terminal",
  accent: "amber",
  title: { fa: "الگوریتم و ساختار داده (DSA)", en: "Algorithms & Data Structures" },
  tagline: {
    fa: "به‌جای حفظ‌کردن هزار مسئله، ۱۵ الگوی طلایی حل مسئله را عمیق یاد بگیرید",
    en: "Master the 15 reusable problem-solving patterns instead of memorizing random puzzles",
  },
  description: {
    fa: "راند کدنویسی و الگوریتم دروازهٔ اصلی مصاحبه‌های شرکت‌های بزرگ فناوری است. این مسیر با تحلیل پیچیدگی Big-O و آرایه/جدول هش شروع می‌شود، با درخت‌ها، هیپ و گراف پیش می‌رود و در نهایت با برنامه‌نویسی پویا (DP) و تمرین هدفمند Grind 75 شما را آمادهٔ مصاحبه می‌کند.",
    en: "The coding & algorithms round is the universal gatekeeper of top tech interviews. Start with Big-O, arrays, and hash maps; advance through trees, heaps, and graphs; and finish with dynamic programming and structured Grind 75 practice.",
  },
  level: "beginner",
  totalDuration: { fa: "حدود ۳ تا ۵ ماه", en: "About 3–5 months" },
  roles: [
    { fa: "آمادگی مصاحبهٔ FAANG / Big Tech", en: "Big Tech Interview Readiness" },
    { fa: "مهندس نرم‌افزار عمومی (SWE)", en: "Software Engineer (SWE)" },
    { fa: "برنامه‌نویس الگوریتمی", en: "Algorithms Engineer" },
  ],
  stages: [
    {
      id: "dsa-bigo-arrays-hashing",
      title: { fa: "پیچیدگی Big-O، آرایه‌ها و جدول هش", en: "Big-O, Arrays & Hash Tables" },
      duration: { fa: "۳ تا ۴ هفته", en: "3–4 weeks" },
      summary: {
        fa: "سنجش زمان و حافظهٔ کد، تبدیل راه‌حل‌های `O(N²)` به `O(N)` با جدول هش، و دو الگوی فوق‌پرکاربرد Two Pointers و Sliding Window.",
        en: "Analyze time and space complexity, collapse `O(N²)` loops into `O(N)` via Hash Tables, and master Two Pointers and Sliding Window.",
      },
      topics: ["Big-O", "Hash Table", "Two Pointers", "Sliding Window", "Prefix Sum"],
      skills: [
        { fa: "پیچیدگی زمانی و فضایی هر الگوریتم را پیش از کدنویسی تخمین بزنید", en: "Estimate time/space complexity before writing a single line" },
        { fa: "مسائل زیرآرایه و زیررشته را با Sliding Window در زمان خطی حل کنید", en: "Solve subarray/substring problems in `O(N)` using Sliding Window" },
        { fa: "با Hash Map و Prefix Sum جست‌وجوهای تکراری را حذف کنید", en: "Eliminate nested loops with Hash Maps and Prefix Sums" },
      ],
      resources: [
        { title: { fa: "Big-O Cheat Sheet", en: "Big-O Complexity Cheat Sheet" }, url: "https://www.bigocheatsheet.com/", type: "docs" },
        { title: { fa: "roadmap.sh ساختار داده و الگوریتم", en: "roadmap.sh Data Structures & Algorithms" }, url: "https://roadmap.sh/datastructures-and-algorithms", type: "roadmap" },
        { title: { fa: "راهنمای الگوریتم Tech Interview Handbook", en: "Tech Interview Handbook — Algorithms" }, url: "https://www.techinterviewhandbook.org/algorithms/study-cheatsheet/", type: "docs" },
      ],
      visual: "array-ops",
    },
    {
      id: "dsa-stacks-queues-linked-search",
      title: { fa: "پشته، صف، لیست پیوندی و جست‌وجوی دودویی", en: "Stacks, Queues, Linked Lists & Binary Search" },
      duration: { fa: "۳ تا ۴ هفته", en: "3–4 weeks" },
      summary: {
        fa: "پشتهٔ یکنواخت (Monotonic Stack)، تکنیک اشاره‌گر تند و کند در لیست پیوندی، و استفاده از جست‌وجوی دودویی روی فضای جواب (Binary Search on Answer).",
        en: "Master Monotonic Stacks, fast/slow pointers on linked lists, and applying Binary Search not just to sorted arrays but to monotonic answer spaces.",
      },
      topics: ["Stack & Queue", "Monotonic Stack", "Linked List", "Binary Search", "Sorting"],
      skills: [
        { fa: "چرخه و میانهٔ لیست پیوندی را با حافظهٔ `O(1)` پیدا کنید", en: "Detect cycles and reverse linked lists in `O(1)` extra space" },
        { fa: "مسائل جست‌وجوی دودویی را بدون حلقهٔ بی‌نهایت و خطای Off-by-one بنویسید", en: "Write bug-free Binary Search templates without off-by-one errors" },
        { fa: "الگوریتم‌های مرتب‌سازی (Merge/Quick Sort) و پایداری آن‌ها را مقایسه کنید", en: "Compare Merge Sort, Quick Sort, and Heap Sort trade-offs" },
      ],
      resources: [
        { title: { fa: "بصری‌سازی الگوریتم‌ها (VisuAlgo)", en: "VisuAlgo — Interactive Visualizations" }, url: "https://visualgo.net/en", type: "interactive" },
        { title: { fa: "تمرین‌های Grind 75", en: "Grind 75 Curated Study Plan" }, url: "https://www.techinterviewhandbook.org/grind75", type: "interactive" },
        { title: { fa: "Big-O Cheat Sheet — مرتب‌سازی", en: "Big-O Sorting Table" }, url: "https://www.bigocheatsheet.com/", type: "docs" },
      ],
      visual: "binary-search",
    },
    {
      id: "dsa-trees-heaps-tries",
      title: { fa: "درخت‌ها (BST)، هیپ (Priority Queue) و Trie", en: "Trees, Heaps & Tries" },
      duration: { fa: "۳ تا ۴ هفته", en: "3–4 weeks" },
      summary: {
        fa: "پیمایش‌های بازگشتی درخت (DFS/BFS)، حل مسائل Top-K و جریان داده با Min/Max Heap، و درخت پیشوندی (Trie) برای Autocomplete.",
        en: "Master recursive tree traversals (DFS/BFS), solve Top-K and median-stream problems with Heaps, and build fast prefix search using Tries.",
      },
      topics: ["Binary Tree", "BST", "Heap / Priority Queue", "Trie", "Recursion"],
      skills: [
        { fa: "مسائل عمق، قطر و LCA درخت را با بازگشت تمیز حل کنید", en: "Solve tree depth, diameter, and LCA problems cleanly with recursion" },
        { fa: "مسائل Top-K و ادغام لیست‌های مرتب را با Heap در `O(N log K)` حل کنید", en: "Solve Top-K and K-way merge problems using Heaps" },
        { fa: "ساختار Trie برای جست‌وجوی سریع پیشوند کلمات پیاده کنید", en: "Implement a Trie for dictionary and autocomplete lookups" },
      ],
      resources: [
        { title: { fa: "VisuAlgo — درخت و هیپ", en: "VisuAlgo — BST & Binary Heap" }, url: "https://visualgo.net/en/heap", type: "interactive" },
        { title: { fa: "CP-Algorithms — ساختارهای داده", en: "CP-Algorithms Data Structures" }, url: "https://cp-algorithms.com/", type: "docs" },
        { title: { fa: "Tech Interview Handbook — Trees", en: "Tech Interview Handbook — Trees" }, url: "https://www.techinterviewhandbook.org/algorithms/tree/", type: "docs" },
      ],
      visual: "heap-sift",
    },
    {
      id: "dsa-graphs-shortest-paths",
      title: { fa: "گراف‌ها، BFS/DFS، ترتیب توپولوژیک و کوتاه‌ترین مسیر", en: "Graphs, BFS/DFS, Topological Sort & Dijkstra" },
      duration: { fa: "۴ تا ۵ هفته", en: "4–5 weeks" },
      summary: {
        fa: "مدل‌سازی مسائل دنیای واقعی به گراف (شبکه، وابستگی پکیج‌ها، نقشه)، تشخیص چرخه، Union-Find (DSU) و الگوریتم Dijkstra.",
        en: "Model real-world networks and dependencies as graphs; master BFS/DFS, cycle detection, Topological Sort, Union-Find (DSU), and Dijkstra's algorithm.",
      },
      topics: ["BFS & DFS", "Topological Sort", "Union-Find", "Dijkstra", "Matrix Graphs"],
      skills: [
        { fa: "مسائل ماتریسی (جزیره‌ها، کوتاه‌ترین مسیر) را با BFS/DFS حل کنید", en: "Solve grid/island and shortest-hop puzzles with BFS/DFS" },
        { fa: "ترتیب اجرای وابستگی‌ها را با Kahn's Topological Sort بیابید", en: "Resolve build/course dependencies with Topological Sort" },
        { fa: "اجزای همبند را با Union-Find (Path Compression) سریع مدیریت کنید", en: "Track dynamic connectivity efficiently using Union-Find" },
      ],
      resources: [
        { title: { fa: "آموزش تعاملی گراف Red Blob Games", en: "Red Blob Games — Graph Search" }, url: "https://www.redblobgames.com/pathfinding/a-star/introduction.html", type: "interactive" },
        { title: { fa: "CP-Algorithms — گراف", en: "CP-Algorithms Graph Algorithms" }, url: "https://cp-algorithms.com/graph/breadth-first-search.html", type: "docs" },
        { title: { fa: "Tech Interview Handbook — Graphs", en: "Tech Interview Handbook — Graphs" }, url: "https://www.techinterviewhandbook.org/algorithms/graph/", type: "docs" },
      ],
      visual: "graph-traversal",
    },
    {
      id: "dsa-dp-backtracking-greedy",
      title: { fa: "برنامه‌نویسی پویا (DP)، Backtracking و حریصانه", en: "Dynamic Programming, Backtracking & Greedy" },
      duration: { fa: "۴ تا ۶ هفته", en: "4–6 weeks" },
      summary: {
        fa: "تبدیل مسائل نمایی به خطی یا چندجمله‌ای با Memoization و Tabulation، الگوی کوله‌پشتی و زیررشته مشترک، و تمرین زمان‌دار مصاحبه.",
        en: "Turn exponential recursion into polynomial solutions via Memoization & Tabulation (Knapsack, LCS, Intervals), master Backtracking, and practice timed mock rounds.",
      },
      topics: ["Dynamic Programming", "Memoization", "Backtracking", "Greedy", "Intervals"],
      skills: [
        { fa: "رابطهٔ بازگشتی (State & Transition) یک مسئلهٔ DP را استخراج کنید", en: "Identify DP state definitions, transitions, and base cases cleanly" },
        { fa: "مسائل جایگشت و ترکیب را با Backtracking و هرس (Pruning) حل کنید", en: "Solve permutations, subsets, and N-Queens via Backtracking" },
        { fa: "در مصاحبهٔ ۴۵ دقیقه‌ای راه‌حل را بلند فکر کنید، کد تمیز بزنید و Edge Case تست کنید", en: "Communicate trade-offs, code cleanly, and dry-run edge cases under 45-minute limits" },
      ],
      resources: [
        { title: { fa: "Grind 75 — برنامهٔ تمرین ساختاریافته", en: "Grind 75 Structured Practice" }, url: "https://www.techinterviewhandbook.org/grind75", type: "interactive" },
        { title: { fa: "CP-Algorithms — برنامه‌نویسی پویا", en: "CP-Algorithms Dynamic Programming" }, url: "https://cp-algorithms.com/dynamic_programming/intro-to-dp.html", type: "docs" },
        { title: { fa: "roadmap.sh ساختار داده و الگوریتم", en: "roadmap.sh DSA" }, url: "https://roadmap.sh/datastructures-and-algorithms", type: "roadmap" },
      ],
      visual: "memoization-dp",
    },
  ],
};
