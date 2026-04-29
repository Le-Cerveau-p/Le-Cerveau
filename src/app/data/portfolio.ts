export type ProjectCategory =
  | "Community Sites"
  | "Communication"
  | "Logistics"
  | "Enterprise Systems"
  | "EdTech"
  | "AI Productivity"
  | "Games & Demos";

export type ProjectStatus = "finished" | "under-development";

export type PortfolioProject = {
  id: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  liveUrl?: string;
  githubUrl?: string;
  description: string;
  overview: string;
  image: string;
  gallery: string[];
  tags: string[];
  stack: string[];
  tools: string[];
  highlights: string[];
};

export type SkillGroup = {
  title: string;
  icon: "code" | "server" | "brain" | "wrench" | "smartphone";
  skills: string[];
};

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "Community Sites",
  "Communication",
  "Logistics",
  "Enterprise Systems",
  "EdTech",
  "AI Productivity",
  "Games & Demos",
];

export const projectStatusMeta: Record<
  ProjectStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  finished: {
    label: "Finished",
    badgeClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    dotClass: "bg-emerald-400",
  },
  "under-development": {
    label: "Under development",
    badgeClass: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    dotClass: "bg-amber-400",
  },
};

export const projects: PortfolioProject[] = [
  {
    id: "beacon",
    title: "Beacon",
    category: "Community Sites",
    status: "finished",
    liveUrl: "https://beaconofdevelopment.org/",
    description:
      "A nonprofit website for the Beacon of Transformative and Inclusive Development Center.",
    overview:
      "Beacon is a polished community-focused website that presents the organization's mission, programs, gallery, and team in a clear and welcoming way. The site was built around storytelling and accessibility so the work reads well on both desktop and mobile screens.",
    image: "/beaconofdevelopment/beaconofdevelopment-org-home.png",
    gallery: [
      "/beaconofdevelopment/beaconofdevelopment-org.png",
      "/beaconofdevelopment/beaconofdevelopment-org-contact.png",
      "/beaconofdevelopment/beaconofdevelopment.org-about.png",
    ],
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Router"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    tools: ["React Router", "Lucide React", "Responsive layout"],
    highlights: [
      "Community-first homepage with clear program sections",
      "Gallery and team presentation for trust-building",
      "Responsive navigation and content layout",
    ],
  },
  {
    id: "chat-go",
    title: "Chat_Go",
    category: "Communication",
    status: "finished",
    description:
      "A real-time chat platform with threads, groups, presence, and file sharing.",
    overview:
      "Chat_Go is a full-stack messaging system designed around fast, real-time communication. The backend uses FastAPI and WebSockets while the frontend handles chat threads, authentication, presence, and rich conversation flows.",
    image: "/chat-go/chat-go-chat.png",
    gallery: [
      "/chat-go/chat-go-online.png",
      "/chat-go/chat-go-login.png",
    ],
    tags: ["FastAPI", "React", "WebSockets", "Python", "Vite"],
    stack: ["FastAPI", "React", "Python", "WebSockets"],
    tools: ["SQLAlchemy", "JWT auth", "Docker"],
    highlights: [
      "Threaded chat UX with group and direct conversations",
      "Presence-aware updates for online users",
      "Authentication and message handling across client and server",
    ],
  },
  {
    id: "dispatch",
    title: "Dispatch",
    category: "Logistics",
    status: "under-development",
    description:
      "A delivery and rider workflow app with Flutter frontend and FastAPI backend.",
    overview:
      "Dispatch is a logistics product that connects riders and users through a mobile-first experience. The Flutter app handles sign-in, dashboards, and rider flows, while the FastAPI backend exposes the API that powers orders and rider operations.",
    image: "/dispatch/dispatch.png",
    gallery: [
      "/dispatch/dispatch-0.png",
      "/dispatch/dispatch-3.png",
      "/dispatch/dispatch-4.png",
    ],
    tags: ["Flutter", "Dart", "FastAPI", "REST", "Mobile UI"],
    stack: ["Flutter", "Dart", "FastAPI"],
    tools: ["HTTP client integration", "Provider", "CORS API"],
    highlights: [
      "Rider and user authentication flows",
      "Mobile-first dashboard and delivery interactions",
      "Backend-backed order and rider endpoints",
    ],
  },
  {
    id: "k-allied",
    title: "K-Allied",
    category: "Enterprise Systems",
    status: "finished",
    liveUrl: "http://k-allied.org/",
    description:
      "A business operations platform with admin, client, and staff workflows.",
    overview:
      "K-Allied is the most feature-heavy project in the folder, with a React frontend and a NestJS backend covering projects, staff, invoices, procurement, messaging, and analytics. It reads like an internal operations suite for managing an organization end to end.",
    image: "/k-allied/k_allied.org.png",
    gallery: [
      "/k-allied/k-allied-org-admin-dashboard.png",
      "/k-allied/k-allied-org-home.png",
      "/k-allied/k-allied-org-contact.png",
    ],
    tags: ["NestJS", "React", "Prisma", "Socket.IO", "PostgreSQL"],
    stack: ["NestJS", "React", "Prisma", "PostgreSQL"],
    tools: ["Socket.IO", "JWT", "AWS S3", "PDF generation"],
    highlights: [
      "Separate admin, client, and staff experiences",
      "Real-time chat and operational workflows",
      "Procurement, invoices, and reporting support",
    ],
  },
  {
    id: "learnedge",
    title: "LearnEdge",
    category: "EdTech",
    status: "finished",
    description:
      "A Python CBT app that loads CSV question banks and grades quizzes.",
    overview:
      "LearnEdge is a lightweight computer-based testing app built in Python with Tkinter. It lets a learner choose a CSV bank, answer multiple-choice questions, and see the final score and answer review at the end.",
    image: "/learnedge/learnedge1-0-1.png",
    gallery: [
      "/learnedge/learnedge1-0-2.png",
      "/learnedge/learnedge1-0-3.png",
    ],
    tags: ["Python", "Tkinter", "Pandas", "CSV"],
    stack: ["Python", "Tkinter", "Pandas"],
    tools: ["CSV question loading", "Score tracking", "Desktop UI"],
    highlights: [
      "Multiple-choice CBT flow with instant progression",
      "CSV-based question bank import",
      "Accuracy tracking for learning feedback",
    ],
  },
  {
    id: "learnedge-2",
    title: "LearnEdge 2.0",
    category: "AI Productivity",
    status: "finished",
    liveUrl: "https://learn-edge-20.vercel.app/",
    description:
      "An AI-powered quiz platform with quiz generation, history, and admin tools.",
    overview:
      "LearnEdge 2.0 expands the original CBT idea into a modern AI-assisted quiz product. The codebase combines a React frontend, multiple backend layers, Supabase storage, and AI services for question generation and answer processing.",
    image: "/learnedge2.0/learnedge2.0.png",
    gallery: [
      "/learnedge2.0/learnedge2.0-create.png",
      "/learnedge2.0/learnedge2.0-history.png",
      "/learnedge2.0/learnedge2.0_.png",
    ],
    tags: ["React", "TypeScript", "Supabase", "Cloudflare Workers", "OpenRouter"],
    stack: ["React", "TypeScript", "Supabase", "Cloudflare Workers"],
    tools: ["FastAPI", "OpenRouter", "Wrangler", "Analytics"],
    highlights: [
      "Quiz creation, player, and history flows",
      "AI-assisted generation and document handling",
      "Cloudflare Workers backend with Supabase Postgres",
    ],
  },
  {
    id: "smart-doc",
    title: "Smart-Doc",
    category: "AI Productivity",
    status: "finished",
    description:
      "A Django-based document assistant with uploads, chat, Q&A, and auth.",
    overview:
      "Smart-Doc is a document-centric assistant built on Django. The project includes account flows, document upload and list views, Q&A screens, and AI-powered document handling backed by OpenAI and file-processing libraries.",
    image: "/smartdoc/smartdoc-1.png",
    gallery: [
      "/smartdoc/smartdoc-2.png",
      "/smartdoc/smartdoc-3.png",
    ],
    tags: ["Django", "OpenAI", "Cloudinary", "PostgreSQL", "HTML"],
    stack: ["Django", "Python", "PostgreSQL"],
    tools: ["OpenAI", "Cloudinary", "django-allauth", "Whitenoise"],
    highlights: [
      "Document upload, listing, and deletion workflows",
      "Account management and password reset flows",
      "AI-backed document and Q&A features",
    ],
  },
  {
    id: "solagape-web",
    title: "Solagape Web",
    category: "Enterprise Systems",
    status: "under-development",
    description:
      "A Flask-based staff and client management portal for contracts and feedback.",
    overview:
      "Solagape Web is a CRUD-heavy operations portal with staff, client, contracts, comments, and feedback models. The Flask app uses SQLAlchemy, authentication, and structured templates to manage a real service workflow.",
    image: "/solagape/solagape-dashboard.png",
    gallery: [
      "/solagape/solagape-login.png",
      "/solagape/solagape-staff-dashboard.png",
    ],
    tags: ["Flask", "SQLAlchemy", "Flask-Login", "WTForms", "PostgreSQL"],
    stack: ["Flask", "SQLAlchemy", "PostgreSQL"],
    tools: ["Flask-Login", "Flask-WTF", "Cloudinary", "Jinja templates"],
    highlights: [
      "Client and staff account management",
      "Contract, comment, and feedback tracking",
      "Authentication-driven CRUD workflows",
    ],
  },
  {
    id: "tic-tac-toe",
    title: "Tic-tac-toe",
    category: "Games & Demos",
    status: "finished",
    description:
      "A console tic-tac-toe game with a manual mode and a simple computer opponent.",
    overview:
      "Tic-tac-toe is a small Python game experiment that demonstrates basic game-loop logic, input validation, winning-combination checks, and a very lightweight computer move helper.",
    image: "/tic-tac-toe/tic-tac-toe-0.png",
    gallery: [
      "/tic-tac-toe/tic-tac-toe-1.png",
      "/tic-tac-toe/tic-tac-toe-2.png",
    ],
    tags: ["Python", "CLI", "Game Logic"],
    stack: ["Python"],
    tools: ["Input validation", "Winning combinations", "Computer move helper"],
    highlights: [
      "Text-based turn-taking and game state tracking",
      "Optional computer opponent mode",
      "Simple but clear loop and win-condition logic",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    icon: "code",
    skills: ["Python", "TypeScript", "JavaScript", "Dart", "SQL"],
  },
  {
    title: "Frontend & Mobile",
    icon: "smartphone",
    skills: ["React", "Vite", "Flutter", "Tailwind CSS", "React Router"],
  },
  {
    title: "Backend",
    icon: "server",
    skills: ["FastAPI", "Flask", "Django", "NestJS", "Socket.IO"],
  },
  {
    title: "Data & AI",
    icon: "brain",
    skills: ["OpenAI", "Supabase", "PostgreSQL", "SQLite", "SQLAlchemy", "Pandas"],
  },
  {
    title: "Tools & Deployment",
    icon: "wrench",
    skills: ["Git", "Docker", "Vercel", "Render", "Cloudflare Workers", "Wrangler"],
  },
];
