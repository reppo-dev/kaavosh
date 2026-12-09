import type { InterviewField } from "../schema";

/**
 * DATA FILE — Game Development interview field.
 * Grounded in GuardianOfGods/unity-interview-questions, Game Programming Patterns,
 * and Unity/Unreal engine architecture documentation.
 * Consumed by: src/data/interview/index.ts
 */
export const gameDevInterview: InterviewField = {
  slug: "game-dev",
  title: { fa: "مصاحبه بازی‌سازی (Game Dev)", en: "Game development interviews" },
  description: {
    fa: "چرخهٔ بازی (Game Loop و Delta Time)، معماری ECS، پایپلاین رندر و شیدرها، Object Pooling، فیزیک و برخورد، Pathfinding و همگام‌سازی بازی‌های آنلاین.",
    en: "Game loops & fixed timestep, Entity-Component-System (ECS), rendering pipeline & shaders, object pooling, physics & collision, A* pathfinding, and multiplayer netcode.",
  },
  icon: "gamepad-2",
  accent: "lime",
  questions: [
    {
      id: "gamedev-game-loop-fixed-timestep-delta-time",
      question: {
        fa: "چرخهٔ بازی (Game Loop) چطور کار می‌کند و چرا فیزیک باید با Fixed Timestep اجرا شود نه `deltaTime` متغیر؟",
        en: "How does a real-time Game Loop work, and why should physics run on a Fixed Timestep rather than raw variable `deltaTime`?",
      },
      difficulty: "junior",
      tags: ["game-loop", "physics", "unity", "unreal"],
      quickAnswer: {
        fa: "چرخهٔ بازی در هر فریم ورودی را می‌خواند، منطق/فیزیک را به‌روزرسانی می‌کند و صحنه را رندر می‌کند. ضرب‌کردن حرکت در `deltaTime` سرعت را از نرخ فریم مستقل می‌کند، اما اگر افت فریم ناگهانی (مثلاً ۲۰۰ms) رخ دهد، فیزیکِ متغیر باعث ردشدن اجسام از دیوار (Tunneling) و نتایج غیرقطعی می‌شود؛ پس فیزیک با گام زمانی ثابت (مثل `FixedUpdate` در ۶۰Hz) و انباشتگر (Accumulator) اجرا می‌شود.",
        en: "Each frame polls input, updates simulation state, and renders to the GPU. Scaling movement by variable `deltaTime` keeps motion frame-rate independent, but large frame spikes break physics stability (causing tunneling and non-determinism). Using a fixed-timestep accumulator (like Unity's `FixedUpdate`) keeps physics deterministic while interpolating visuals smoothly.",
      },
      steps: [
        {
          title: { fa: "الگوی Fix Your Timestep", en: "The accumulator fixed-timestep pattern" },
          detail: {
            fa: "زمان سپری‌شدهٔ فریم به `accumulator` اضافه می‌شود و تا وقتی `accumulator >= FIXED_DT` (مثلاً `1/60s`)، یک گام فیزیک اجرا و کم می‌شود؛ باقی‌مانده برای درون‌یابی (Interpolation) رندر استفاده می‌شود.",
            en: "Add frame time to an accumulator, step physics in fixed `1/60s` slices while draining it, and interpolate rendered positions with the remainder.",
          },
        },
      ],
      followUps: [
        { fa: "در Unity تفاوت `Update`، `FixedUpdate` و `LateUpdate` چیست و دوربین معمولاً در کدام آپدیت می‌شود؟", en: "In Unity, how do `Update`, `FixedUpdate`, and `LateUpdate` differ, and where should camera follow logic live?" },
      ],
      visual: "game-loop",
      source: "GuardianOfGods/unity-interview-questions / Game Programming Patterns",
      sources: ["https://gameprogrammingpatterns.com/game-loop.html"],
    },
    {
      id: "gamedev-ecs-vs-oop-inheritance",
      question: {
        fa: "معماری ECS (Entity-Component-System) چه برتری‌هایی نسبت به ارث‌بری کلاسیک OOP در بازی‌های بزرگ دارد؟",
        en: "Why does Entity-Component-System (ECS) outperform deep OOP inheritance hierarchies in large games?",
      },
      difficulty: "mid",
      tags: ["ecs", "architecture", "performance", "game-dev"],
      quickAnswer: {
        fa: "درخت ارث‌بری OOP وقتی ویژگی‌ها ترکیب می‌شوند (مثلاً دشمنِ پرنده که شنا هم می‌کند) به مشکل الماس و کلاس‌های غول‌پیکر می‌رسد. در ECS هر Entity فقط یک ID است، Componentها داده‌های خالص (Struct) هستند و Systemها منطق را روی آرایه‌های پیوسته از Componentها اجرا می‌کنند — هم ترکیب‌پذیری بی‌نظیر دارد و هم به‌خاطر Data-Oriented Design کش CPU را عالی پر می‌کند.",
        en: "Deep OOP hierarchies crumble under mixed behaviors (e.g. a flying, swimming, destructible turret). ECS separates identity (Entity ID), pure data (Components), and logic (Systems) iterating over contiguous component arrays—giving flexible composition AND massive CPU cache-locality speedups (Data-Oriented Design).",
      },
      steps: [
        {
          title: { fa: "طراحی داده‌محور (SoA در برابر AoS)", en: "Structure of Arrays for cache efficiency" },
          detail: {
            fa: "سیستم حرکت فقط آرایهٔ پیوستهٔ `Position` و `Velocity` را می‌خواند و مجبور نیست داده‌های نامرتبطی مثل انیمیشن یا صدا را وارد کش L1 کند.",
            en: "A MovementSystem streams contiguous `Position` and `Velocity` arrays without polluting L1 cache with unrelated health or audio fields.",
          },
        },
      ],
      followUps: [
        { fa: "چه زمانی معماری ساده‌تر Component-based (مثل MonoBehaviour) از ECS خالص منطقی‌تر است؟", en: "When is classic MonoBehaviour/Actor composition more practical than strict ECS?" },
      ],
      visual: "game-loop",
      source: "Game Programming Patterns / Unity DOTS Docs",
      sources: ["https://gameprogrammingpatterns.com/component.html"],
    },
    {
      id: "gamedev-object-pooling-gc-spikes",
      question: {
        fa: "چرا ساخت و حذف مداوم آبجکت‌ها (مثل گلوله و ذرات) در بازی باعث لگ می‌شود و الگوی Object Pooling چطور آن را رفع می‌کند؟",
        en: "Why does spawning and destroying bullets or particles every frame cause stutter, and how does Object Pooling fix it?",
      },
      difficulty: "junior",
      tags: ["object-pooling", "memory", "gc", "unity"],
      quickAnswer: {
        fa: "فراخوانی مداوم `Instantiate`/`Destroy` در موتورهای با Garbage Collector (مثل C# در Unity) حافظهٔ Heap را پر و تکه‌تکه می‌کند تا جایی که GC برای چند ده میلی‌ثانیه بازی را متوقف کند (GC Spike). در Object Pooling تعدادی نمونه از پیش ساخته و غیرفعال نگهداری می‌شوند؛ هنگام نیاز فعال و بازنشانی شده و پس از اتمام به‌جای حذف، به استخر برمی‌گردند.",
        en: "Repeated `Instantiate`/`Destroy` churns heap memory and fragments allocations, triggering stop-the-world Garbage Collection pauses (GC spikes) that visibly drop frames. Object Pooling pre-allocates reusable instances, activates/resets them on demand, and returns them to the pool when finished—achieving zero runtime allocations.",
      },
      steps: [
        {
          title: { fa: "نکتهٔ مهم در بازگشت به استخر (Reset State)", en: "Always sanitize state on return" },
          detail: {
            fa: "شایع‌ترین باگ Object Pooling فراموش‌کردن صفرکردن سرعت فیزیکی، تایمرها یا افکت‌های قبلی شیء هنگام استفادهٔ مجدد است.",
            en: "The #1 pooling bug is stale state—always reset velocities, timers, and trails before re-activating a pooled object.",
          },
        },
      ],
      followUps: [
        { fa: "علاوه بر Instantiate، چه الگوهایی در C#/Unity ناخواسته حافظهٔ GC تولید می‌کنند (مثل Boxing یا Closure در Update)؟", en: "Besides spawning, what common C#/Unity patterns accidentally allocate GC garbage inside `Update`?" },
      ],
      visual: "game-loop",
      source: "GuardianOfGods/unity-interview-questions / Game Programming Patterns",
      sources: ["https://gameprogrammingpatterns.com/object-pool.html"],
    },
    {
      id: "gamedev-rendering-pipeline-shaders-draw-calls",
      question: {
        fa: "پایپلاین رندر GPU (Vertex تا Fragment Shader) چطور کار می‌کند و چرا کاهش Draw Callها در بهینه‌سازی بازی حیاتی است؟",
        en: "Walk through the GPU rendering pipeline (Vertex to Fragment shaders), and explain why minimizing Draw Calls matters.",
      },
      difficulty: "mid",
      tags: ["graphics", "shaders", "rendering", "gpu"],
      quickAnswer: {
        fa: "CPU مش‌ها و ماتریس‌ها را آماده و دستور Draw Call به GPU می‌فرستد. در GPU ابتدا Vertex Shader مختصات رئوس را از فضای محلی به صفحهٔ نمایش تبدیل می‌کند، Rasterizer مثلث‌ها را به پیکسل‌های کاندید (Fragments) می‌شکند و Fragment/Pixel Shader رنگ نهایی، نور و بافت را محاسبه می‌کند. هر Draw Call سربار ارتباطی CPU→GPU و تغییر State دارد؛ پس با GPU Instancing، Batching و Texture Atlas تعدادشان را کم می‌کنیم.",
        en: "The CPU prepares meshes/materials and issues Draw Calls to the GPU. On the GPU, the Vertex Shader transforms vertices into clip space, the Rasterizer converts triangles into fragments, and the Fragment Shader computes final lighting/texturing. Because each Draw Call adds CPU driver/state-change overhead, engines reduce them via GPU Instancing, static/dynamic batching, and texture atlases.",
      },
      steps: [
        {
          title: { fa: "گلوگاه CPU-bound در برابر GPU-bound", en: "Diagnosing CPU-bound vs GPU-bound frames" },
          detail: {
            fa: "تعداد زیاد Draw Call و اسکریپت سنگین بازی را CPU-bound می‌کند؛ Overdraw زیاد (لایهٔ شفاف روی هم) و Fragment Shader پیچیده روی رزولوشن بالا بازی را GPU-bound می‌کند.",
            en: "Excessive draw calls/physics make a frame CPU-bound; heavy transparent overdraw and complex pixel shaders make it GPU-bound.",
          },
        },
      ],
      followUps: [
        { fa: "Frustum Culling و Occlusion Culling چه تفاوتی دارند؟", en: "How do Frustum Culling and Occlusion Culling save rendering work?" },
      ],
      visual: "game-loop",
      source: "LearnOpenGL / Unity & Unreal Graphics Docs",
      sources: ["https://learnopengl.com/Getting-started/Hello-Triangle"],
    },
    {
      id: "gamedev-collision-broadphase-narrowphase-spatial",
      question: {
        fa: "موتور فیزیک چطور برخورد هزاران جسم را بدون مقایسهٔ `O(N²)` بررسی می‌کند؟ تفاوت Broad Phase و Narrow Phase چیست؟",
        en: "How do game physics engines detect collisions among thousands of objects without `O(N²)` pairwise checks?",
      },
      difficulty: "mid",
      tags: ["physics", "collision", "spatial-partitioning", "algorithms"],
      quickAnswer: {
        fa: "تشخیص برخورد دو مرحله‌ای است: در **Broad Phase** با ساختارهای فضایی مثل **Quadtree/Octree**، **BVH** یا **Spatial Hash Grid** به‌سرعت جفت‌های دور از هم حذف می‌شوند (فقط جعبه‌های سادهٔ AABB هم‌پوشان باقی می‌مانند). سپس **Narrow Phase** فقط روی جفت‌های کاندید آزمایش دقیق هندسی (مثل SAT یا GJK) را برای یافتن نقطه و بردار نرمال برخورد اجرا می‌کند.",
        en: "Collision detection runs in two stages: **Broad Phase** uses spatial partitioning (Quadtree/Octree, BVH, or Spatial Hash Grid) with cheap AABB bounding boxes to discard distant pairs quickly. **Narrow Phase** then runs exact geometric algorithms (SAT, GJK/EPA) only on overlapping candidates to compute contact points and normals.",
      },
      steps: [
        {
          title: { fa: "Continuous Collision Detection (CCD) برای اجسام سریع", en: "Stopping fast bullets from tunneling with CCD" },
          detail: {
            fa: "گلولهٔ خیلی سریع ممکن است بین دو فریم از یک طرف دیوار به طرف دیگر بپرد؛ با Raycast / Swept Volume در طول مسیر حرکت، برخورد دقیقاً شکار می‌شود.",
            en: "Fast projectiles can skip past thin walls between discrete frames; swept volumes or raycasts (CCD) catch mid-step impacts.",
          },
        },
      ],
      followUps: [
        { fa: "چه زمانی Spatial Hash Grid از Quadtree بهتر است؟", en: "When is a uniform Spatial Hash Grid preferable to a Quadtree?" },
      ],
      visual: "game-loop",
      source: "Real-Time Collision Detection / Game Programming Patterns",
      sources: ["https://gameprogrammingpatterns.com/spatial-partition.html"],
    },
    {
      id: "gamedev-astar-navmesh-pathfinding",
      question: {
        fa: "الگوریتم A* در مسیریابی بازی چطور کار می‌کند و چرا در بازی‌های سه‌بعدی مدرن به‌جای Grid از NavMesh استفاده می‌شود؟",
        en: "How does A* pathfinding work in games, and why do 3D games prefer Navigation Meshes (NavMesh) over dense grids?",
      },
      difficulty: "mid",
      tags: ["ai", "pathfinding", "astar", "algorithms"],
      quickAnswer: {
        fa: "الگوریتم A* کوتاه‌ترین مسیر را با کمینه‌کردن `f(n) = g(n) + h(n)` می‌یابد (`g` هزینهٔ واقعی از شروع و `h` تخمین مجاز تا مقصد مثل فاصلهٔ اقلیدسی/منهتن) که بسیار سریع‌تر از Dijkstra است. در محیط سه‌بعدی، Grid حافظهٔ زیادی می‌گیرد و حرکت زاویه‌دار می‌سازد؛ اما NavMesh سطوح قابل‌راهروی نقشه را با چندضلعی‌های محدب کم‌تعداد نمایش می‌دهد که هم حافظهٔ کمتر و هم مسیر طبیعی‌تر می‌دهد.",
        en: "A* expands nodes prioritizing `f(n) = g(n) + h(n)` (actual cost `g` plus admissible heuristic `h`), finding optimal paths far faster than Dijkstra. In 3D worlds, NavMeshes represent walkable space with far fewer convex polygons than a voxel/tile grid, reducing graph size dramatically and producing smooth, natural trajectories.",
      },
      steps: [
        {
          title: { fa: "شرط Admissible بودن تابع تخمین `h(n)`", en: "Why the heuristic must never overestimate" },
          detail: {
            fa: "اگر `h(n)` هرگز از فاصلهٔ واقعی بیشتر تخمین نزند، A* تضمین می‌کند کوتاه‌ترین مسیر ممکن را پیدا کند.",
            en: "An admissible heuristic (never overestimating true remaining cost) guarantees A* returns the optimal shortest path.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت Finite State Machine (FSM) با Behavior Tree برای هوش مصنوعی دشمنان (NPC) چیست؟", en: "Compare Finite State Machines (FSM) vs Behavior Trees for game NPC AI." },
      ],
      visual: "graph-traversal",
      source: "Red Blob Games / Unity & Unreal Navigation Docs",
      sources: ["https://www.redblobgames.com/pathfinding/a-star/introduction.html"],
    },
    {
      id: "gamedev-multiplayer-netcode-prediction-reconciliation",
      question: {
        fa: "در بازی‌های آنلاین چندنفره چطور تاخیر شبکه (Latency) را پنهان می‌کنید و Client-Side Prediction و Server Reconciliation چیستند؟",
        en: "How do multiplayer action games hide network latency using Client-Side Prediction, Server Reconciliation, and Lag Compensation?",
      },
      difficulty: "senior",
      tags: ["netcode", "multiplayer", "networking", "game-dev"],
      quickAnswer: {
        fa: "در مدل Authoritative Server (برای جلوگیری از تقلب)، اگر کلاینت منتظر تایید سرور بماند بازی کند و غیرقابل‌بازی می‌شود. در **Client-Side Prediction** کلاینت حرکت خود را فوراً اجرا کرده و ورودی‌ها را با شمارهٔ تیک به سرور می‌فرستد. وقتی وضعیت رسمی سرور رسید (**Server Reconciliation**)، کلاینت موقعیت را اصلاح کرده و ورودی‌های تاییدنشده را دوباره اجرا می‌کند تا پرش تصویر رخ ندهد.",
        en: "With an Authoritative Server (to stop cheating), waiting a full RTT for movement feels sluggish. **Client-Side Prediction** applies local inputs immediately while buffering them by tick number. When the server's authoritative state arrives, **Server Reconciliation** snaps to it and replays unacknowledged inputs, while other players are rendered smoothly with Entity Interpolation.",
      },
      steps: [
        {
          title: { fa: "چرا بازی‌های اکشن از UDP به‌جای TCP استفاده می‌کنند؟", en: "Why fast-paced netcode uses custom UDP over TCP" },
          detail: {
            fa: "در TCP گم‌شدن یک بسته باعث توقف کل بسته‌های بعدی (Head-of-Line Blocking) می‌شود؛ در بازی شوتر، بستهٔ موقعیت ۲۰۰ میلی‌ثانیه قبل دیگر بی‌ارزش است و فقط جدیدترین وضعیت مهم است.",
            en: "TCP's head-of-line blocking stalls fresh snapshots waiting for obsolete lost packets; custom UDP sends unreliable state updates alongside reliable critical events.",
          },
        },
      ],
      followUps: [
        { fa: "Rollback Netcode در بازی‌های مبارزه‌ای (Fighting Games) چه تفاوتی با Lockstep دارد؟", en: "How does Rollback Netcode improve responsiveness over Delay-Based Lockstep?" },
      ],
      visual: "http-request",
      source: "Gabriel Gambetta — Fast-Paced Multiplayer / Valve Source Networking",
      sources: ["https://www.gabrielgambetta.com/client-server-game-architecture.html"],
    },
    {
      id: "gamedev-math-vectors-dot-cross-quaternions",
      question: {
        fa: "ضرب داخلی (Dot Product)، ضرب خارجی (Cross Product) و Quaternions در بازی‌سازی دقیقاً چه کاربردهایی دارند؟",
        en: "How are Dot Product, Cross Product, and Quaternions used in everyday 3D game programming?",
      },
      difficulty: "junior",
      tags: ["math", "vectors", "quaternions", "3d"],
      quickAnswer: {
        fa: "**Dot Product** زاویهٔ بین دو بردار را می‌سنجد — مثلاً بررسی اینکه آیا بازیکن در میدان دید (FOV) دشمن هست یا شدت نور روی سطح چقدر است. **Cross Product** برداری عمود بر دو بردار می‌دهد (محاسبهٔ Normal سطح و جهت چپ/راست). **Quaternions** چرخش سه‌بعدی را بدون مشکل **Gimbal Lock** (که در زوایای اویلر رخ می‌دهد) و با درون‌یابی نرم (`Slerp`) نمایش می‌دهند.",
        en: "**Dot Product** measures alignment/angle between vectors—used for enemy Field-of-View checks and diffuse lighting. **Cross Product** yields a perpendicular vector—used for surface normals and determining left/right turns. **Quaternions** represent 3D rotations compactly without Euler-angle **Gimbal Lock** and interpolate smoothly via `Slerp`.",
      },
      steps: [
        {
          title: { fa: "تشخیص میدان دید دشمن در یک خط ریاضی", en: "One-line Field-of-View check" },
          detail: {
            fa: "اگر `dot(enemyForward, normalize(playerPos - enemyPos)) > cos(fov / 2)` باشد، بازیکن جلوی چشم دشمن است.",
            en: "If `dot(enemyForward, normalize(toPlayer)) > cos(halfFov)`, the player is inside the enemy's vision cone.",
          },
        },
      ],
      followUps: [
        { fa: "پدیدهٔ Gimbal Lock در زوایای اویلر (Pitch/Yaw/Roll) دقیقاً چیست؟", en: "What is Gimbal Lock in Euler rotations?" },
      ],
      visual: "game-loop",
      source: "3D Math Primer for Graphics and Game Development / Unity Docs",
      sources: ["https://docs.unity3d.com/Manual/QuaternionAndEulerRotationsInUnity.html"],
    },
  ],
};
