import type { LearningPath } from "../schema";

/**
 * DATA FILE — Learning Path: Game Development.
 * Consumed by: /paths grid page, /paths/[slug] roadmap page, landing preview.
 */
export const gameDevPath: LearningPath = {
  slug: "game-dev",
  icon: "gamepad-2",
  accent: "lime",
  title: { fa: "بازی‌سازی (Game Dev)", en: "Game Development" },
  tagline: {
    fa: "ریاضی، فیزیک، گرافیک و معماری بی‌درنگ را به تجربه‌های ۶۰ فریم زنده تبدیل کنید",
    en: "Turn math, physics, shaders, and real-time architecture into fluid 60 FPS worlds",
  },
  description: {
    fa: "بازی‌سازی تلفیق مهندسی عملکرد بالا و طراحی تعاملی است. از ریاضی برداری و چرخهٔ فریم بازی شروع می‌کنید، روی یک موتور حرفه‌ای (Unity، Unreal یا Godot) مسلط می‌شوید، معماری ECS و شیدرهای GPU را یاد می‌گیرید و تا هوش مصنوعی بازی و شبکهٔ چندنفره پیش می‌روید.",
    en: "Game engineering combines real-time performance with interactive craft. Start with vector math and the game loop, master an engine (Unity, Unreal, or Godot), learn ECS and GPU shaders, and advance into pathfinding AI, profiling, and multiplayer netcode.",
  },
  level: "beginner",
  totalDuration: { fa: "حدود ۸ تا ۱۲ ماه", en: "About 8–12 months" },
  roles: [
    { fa: "برنامه‌نویس گیم‌پلی (Gameplay)", en: "Gameplay Programmer" },
    { fa: "برنامه‌نویس موتور و گرافیک", en: "Graphics / Engine Programmer" },
    { fa: "توسعه‌دهنده Unity / Unreal", en: "Unity / Unreal Developer" },
  ],
  stages: [
    {
      id: "gd-math-gameloop",
      title: { fa: "ریاضی بازی و چرخهٔ فریم (Game Loop)", en: "Game math & the real-time loop" },
      duration: { fa: "۴ تا ۶ هفته", en: "4–6 weeks" },
      summary: {
        fa: "بردارها، ضرب داخلی و خارجی، ماتریس‌های تبدیل، Quaternions و ساخت چرخهٔ بازی با Fixed Timestep برای حرکت نرم و مستقل از نرخ فریم.",
        en: "Master vectors, dot & cross products, transformation matrices, quaternions, and fixed-timestep game loops for smooth frame-rate-independent motion.",
      },
      topics: ["Vectors", "Dot / Cross", "Quaternions", "Game Loop", "Delta Time"],
      skills: [
        { fa: "میدان دید دشمن، حرکت دوربین و پرتابه‌ها را با بردار محاسبه کنید", en: "Compute FOV cones, camera tracking, and trajectories with vector math" },
        { fa: "چرخهٔ بازی با گام فیزیک ثابت (Fixed Timestep) پیاده کنید", en: "Implement a deterministic fixed-timestep game loop" },
        { fa: "یک بازی دوبعدی کامل (مثل Pong یا Breakout) بدون موتور یا با Godot بسازید", en: "Ship a complete small 2D arcade game from scratch" },
      ],
      resources: [
        { title: { fa: "roadmap.sh بازی‌سازی", en: "roadmap.sh Game Developer" }, url: "https://roadmap.sh/game-developer", type: "roadmap" },
        { title: { fa: "کتاب رایگان Game Programming Patterns", en: "Game Programming Patterns (free)" }, url: "https://gameprogrammingpatterns.com/", type: "book" },
        { title: { fa: "مستندات Godot Engine", en: "Godot Official Docs" }, url: "https://docs.godotengine.org/en/stable/", type: "docs" },
      ],
      visual: "game-loop",
    },
    {
      id: "gd-engine-architecture-ecs",
      title: { fa: "موتور بازی، معماری ECS و Object Pooling", en: "Game engines, ECS & Object Pooling" },
      duration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
      summary: {
        fa: "کار حرفه‌ای با Unity (C#) یا Unreal (C++)، چرخهٔ حیات آبجکت‌ها، معماری ترکیب‌محور/ECS، ماشین حالت (FSM) و مدیریت حافظه بدون GC Spike.",
        en: "Master Unity (C#) or Unreal (C++), scene/actor lifecycles, Entity-Component-System (ECS), state machines, and zero-spike Object Pooling.",
      },
      topics: ["Unity / Unreal", "C# / C++", "ECS", "Object Pooling", "FSM"],
      skills: [
        { fa: "سیستم استخر اشیا برای گلوله‌ها و ذرات بدون فشار به GC بسازید", en: "Build reusable Object Pools eliminating frame-time GC spikes" },
        { fa: "حالت‌های کاراکتر و انیمیشن را با FSM تمیز مدیریت کنید", en: "Architect clean player and enemy behaviors with FSMs" },
        { fa: "رویدادها و UI بازی را با Event Bus از منطق جدا کنید", en: "Decouple HUD, audio, and gameplay via typed event buses" },
      ],
      resources: [
        { title: { fa: "آموزش رسمی Unity Learn", en: "Unity Learn (official)" }, url: "https://learn.unity.com/", type: "course" },
        { title: { fa: "مستندات Unreal Engine", en: "Unreal Engine Documentation" }, url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/", type: "docs" },
        { title: { fa: "الگوی Object Pool", en: "Game Programming Patterns — Object Pool" }, url: "https://gameprogrammingpatterns.com/object-pool.html", type: "book" },
      ],
      visual: "game-loop",
    },
    {
      id: "gd-physics-ai-pathfinding",
      title: { fa: "فیزیک، برخورد و هوش مصنوعی بازی (A*)", en: "Physics, collisions & game AI (A*)" },
      duration: { fa: "۵ تا ۶ هفته", en: "5–6 weeks" },
      summary: {
        fa: "تشخیص برخورد دومرحله‌ای (Broad/Narrow Phase)، Quadtree و Spatial Hashing، الگوریتم A* روی NavMesh و Behavior Tree برای دشمنان هوشمند.",
        en: "Two-phase collision detection (Broad/Narrow), Quadtrees & Spatial Hashing, A* over NavMeshes, and Behavior Trees for believable NPCs.",
      },
      topics: ["AABB / Raycast", "Quadtree", "A* Pathfinding", "NavMesh", "Behavior Trees"],
      skills: [
        { fa: "برخوردهای سریع را با Raycast/CCD بدون عبور از دیوار پیاده کنید", en: "Prevent tunneling on fast projectiles using raycasts and CCD" },
        { fa: "الگوریتم A* و مسیریابی NavMesh را برای NPCها تنظیم کنید", en: "Implement A* and NavMesh pathfinding for game AI agents" },
        { fa: "درخت رفتار (Behavior Tree) برای گشت‌زنی و تعقیب طراحی کنید", en: "Build modular patrol/chase/cover NPC behaviors" },
      ],
      resources: [
        { title: { fa: "آموزش تعاملی A* در Red Blob Games", en: "Red Blob Games — A* Pathfinding" }, url: "https://www.redblobgames.com/pathfinding/a-star/introduction.html", type: "interactive" },
        { title: { fa: "الگوی Spatial Partition", en: "Spatial Partition Pattern" }, url: "https://gameprogrammingpatterns.com/spatial-partition.html", type: "book" },
        { title: { fa: "مستندات فیزیک Unity", en: "Unity Physics Manual" }, url: "https://docs.unity3d.com/Manual/PhysicsSection.html", type: "docs" },
      ],
      visual: "graph-traversal",
    },
    {
      id: "gd-graphics-shaders-optimization",
      title: { fa: "پایپلاین گرافیکی، شیدرها و بهینه‌سازی ۶۰ فریم", en: "Rendering pipeline, shaders & profiling" },
      duration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
      summary: {
        fa: "نحوهٔ کار Vertex و Fragment Shader، نورپردازی PBR، کاهش Draw Call با Instancing و Batching، و پروفایلینگ CPU/GPU با RenderDoc.",
        en: "Understand Vertex & Fragment shaders, PBR lighting, minimizing Draw Calls via GPU Instancing & batching, and profiling frames with RenderDoc.",
      },
      topics: ["GLSL / HLSL", "Shaders", "Draw Calls", "Culling", "RenderDoc"],
      skills: [
        { fa: "شیدرهای سفارشی (آب، حاشیه، افکت ضربه) بنویسید", en: "Author custom Vertex/Fragment shaders for gameplay effects" },
        { fa: "گلوگاه CPU-bound را از GPU-bound در پروفایلر تفکیک کنید", en: "Profile and separate CPU-bound vs GPU-bound frame bottlenecks" },
        { fa: "با Frustum/Occlusion Culling و LOD نرخ فریم ثابت بگیرید", en: "Stabilize 60 FPS using culling, LODs, and GPU instancing" },
      ],
      resources: [
        { title: { fa: "آموزش رایگان LearnOpenGL", en: "LearnOpenGL (free book)" }, url: "https://learnopengl.com/", type: "book" },
        { title: { fa: "کتاب شیدرها (The Book of Shaders)", en: "The Book of Shaders" }, url: "https://thebookofshaders.com/", type: "interactive" },
        { title: { fa: "مستندات ابزار RenderDoc", en: "RenderDoc Frame Debugger" }, url: "https://renderdoc.org/docs/", type: "docs" },
      ],
      visual: "game-loop",
    },
    {
      id: "gd-multiplayer-netcode-shipping",
      title: { fa: "شبکهٔ چندنفره (Netcode) و انتشار بازی", en: "Multiplayer netcode & shipping" },
      duration: { fa: "۵ تا ۷ هفته", en: "5–7 weeks" },
      summary: {
        fa: "معماری سرور مرجع (Authoritative Server)، UDP سفارشی، پیش‌بینی سمت کلاینت (Prediction)، همگام‌سازی و آماده‌سازی بیلد برای Steam/Mobile.",
        en: "Build cheat-resistant Authoritative Servers, custom UDP snapshots, Client-Side Prediction & Reconciliation, plus Steam/Mobile build pipelines.",
      },
      topics: ["Netcode", "UDP", "Prediction", "Reconciliation", "Steam / Mobile"],
      skills: [
        { fa: "همگام‌سازی موقعیت بازیکنان را با Interpolation نرم پیاده کنید", en: "Implement smooth entity interpolation over real network jitter" },
        { fa: "منطق حساس (آسیب، امتیاز) را سمت سرور مرجع اعتبارسنجی کنید", en: "Keep damage and inventory checks server-authoritative" },
        { fa: "بازی کامل و تست‌شده را در itch.io یا Steam منتشر کنید", en: "Package, optimize assets, and ship a playable build to players" },
      ],
      resources: [
        { title: { fa: "مقالات شبکهٔ بازی گابریل گامبتا", en: "Fast-Paced Multiplayer Architecture" }, url: "https://www.gabrielgambetta.com/client-server-game-architecture.html", type: "docs" },
        { title: { fa: "مستندات شبکهٔ گام‌به‌گام Glenn Fiedler", en: "Gaffer On Games — Networking" }, url: "https://gafferongames.com/", type: "docs" },
        { title: { fa: "roadmap.sh بازی‌سازی", en: "roadmap.sh Game Developer" }, url: "https://roadmap.sh/game-developer", type: "roadmap" },
      ],
      visual: "http-request",
    },
  ],
};
