import type { Project, ProjectDifficulty } from "../../types/projects";

interface SeedProject extends Omit<Project, "id" | "githubUrl"> {
  slug: string;
  githubTemplate: string;
}

type RankedProject = SeedProject & { overlap: number };

const SEED_PROJECTS: SeedProject[] = [
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio Website",
    description:
      "Build a modern, responsive portfolio that showcases your resume, projects, and contact links — the first thing recruiters see.",
    difficulty: "beginner",
    estimatedTime: "1–2 weeks",
    skillsLearned: ["React basics", "Responsive design", "Git & GitHub", "Deployment"],
    techStack: ["React", "Tailwind CSS", "Vite", "Vercel"],
    learningOutcome:
      "Ship a live, recruiter-ready site and learn the full flow from code to deployment.",
    githubTemplate: "https://github.com/vercel/next.js/tree/canary/examples/portfolio",
  },
  {
    slug: "weather-dashboard",
    title: "Weather Dashboard",
    description:
      "Fetch live weather from a public API, render forecasts, and persist searched cities across sessions.",
    difficulty: "beginner",
    estimatedTime: "1 week",
    skillsLearned: ["API integration", "Async JavaScript", "localStorage", "Data rendering"],
    techStack: ["JavaScript", "OpenWeather API", "CSS Grid", "localStorage"],
    learningOutcome:
      "Comfortably consume REST APIs and manage async state in a real application.",
    githubTemplate: "https://github.com/JS-Challenges/weather-app",
  },
  {
    slug: "todo-app",
    title: "Todo App with Persistence",
    description:
      "A CRUD todo application with filters, drag-to-reorder, and localStorage persistence.",
    difficulty: "beginner",
    estimatedTime: "3–5 days",
    skillsLearned: ["React hooks", "State management", "CRUD patterns", "Clean components"],
    techStack: ["React", "Vite", "Tailwind CSS", "localStorage"],
    learningOutcome:
      "Master component state, lifting state up, and writing reusable, readable components.",
    githubTemplate: "https://github.com/reactjs/react.dev/tree/main/src",
  },
  {
    slug: "ai-resume-analyzer",
    title: "AI Resume Analyzer",
    description:
      "Send a resume to an LLM API, parse the response, and render scores, skills, and improvements.",
    difficulty: "intermediate",
    estimatedTime: "2–3 weeks",
    skillsLearned: ["Prompt engineering", "LLM API integration", "JSON handling", "Loading states"],
    techStack: ["React", "Node.js", "Gemini API", "Tailwind CSS"],
    learningOutcome:
      "Build a polished AI-powered product and learn to handle streaming, errors, and loading UX.",
    githubTemplate: "https://github.com/vercel/next.js/tree/canary/examples",
  },
  {
    slug: "ecommerce-storefront",
    title: "E-commerce Storefront",
    description:
      "A full storefront with product catalog, cart, checkout flow, and an admin dashboard for inventory.",
    difficulty: "intermediate",
    estimatedTime: "3–4 weeks",
    skillsLearned: ["Full-stack architecture", "Auth & sessions", "Payments", "Database design"],
    techStack: ["Next.js", "PostgreSQL", "Stripe", "Tailwind CSS"],
    learningOutcome:
      "Experience building a real product end-to-end with payments, auth, and persistent data.",
    githubTemplate: "https://github.com/vercel/next.js/tree/canary/examples/with-stripe",
  },
  {
    slug: "realtime-chat-dashboard",
    title: "Real-time Chat Dashboard",
    description:
      "A chat application with live messaging, typing indicators, and an analytics dashboard of messages.",
    difficulty: "intermediate",
    estimatedTime: "2–3 weeks",
    skillsLearned: ["WebSockets", "Real-time events", "Charts & analytics", "Concurrency"],
    techStack: ["WebSockets", "React", "Node.js", "Recharts"],
    learningOutcome:
      "Understand real-time architecture and how to stream and visualize live data.",
    githubTemplate: "https://github.com/socketio/socket.io/tree/main/examples",
  },
  {
    slug: "ci-cd-pipeline",
    title: "DevOps CI/CD Pipeline",
    description:
      "Containerize an application and automate build, test, and deploy with a modern CI/CD pipeline.",
    difficulty: "advanced",
    estimatedTime: "2–3 weeks",
    skillsLearned: ["Docker", "CI/CD automation", "Cloud deployment", "Infrastructure as code"],
    techStack: ["Docker", "GitHub Actions", "AWS ECS", "Terraform"],
    learningOutcome:
      "Automate a full delivery pipeline and deploy production-ready infrastructure.",
    githubTemplate: "https://github.com/actions/starter-workflows",
  },
  {
    slug: "ml-sentiment-classifier",
    title: "ML Sentiment Classifier",
    description:
      "Train a model to classify product reviews as positive or negative, then serve it behind an API.",
    difficulty: "advanced",
    estimatedTime: "3–4 weeks",
    skillsLearned: ["Machine learning", "Model evaluation", "Data pipelines", "API serving"],
    techStack: ["Python", "scikit-learn", "Pandas", "FastAPI"],
    learningOutcome:
      "Go from raw dataset to a deployed ML API with proper evaluation and preprocessing.",
    githubTemplate: "https://github.com/fastapi/fastapi/tree/master/docs_src",
  },
  {
    slug: "url-shortener",
    title: "Distributed URL Shortener",
    description:
      "Design and build a scalable URL shortener with caching, rate limiting, and analytics.",
    difficulty: "advanced",
    estimatedTime: "3 weeks",
    skillsLearned: ["System design", "Caching", "Load balancing", "Database sharding"],
    techStack: ["Node.js", "Redis", "PostgreSQL", "NGINX"],
    learningOutcome:
      "Apply core system design patterns and scale a service beyond a single instance.",
    githubTemplate: "https://github.com/nodejs/node/tree/main/lib",
  },
];

export function buildRecommendedProjects(resumeText: string, targetRole?: string): Project[] {
  const normalized = resumeText.toLowerCase();
  const roleLower = targetRole?.toLowerCase() || "";

  const boosted: RankedProject[] = SEED_PROJECTS.map((project) => {
    const overlap = project.skillsLearned.filter((skill) =>
      normalized.includes(skill.toLowerCase())
    ).length;
    const roleBoost = roleLower && (
      project.techStack.some((t) => roleLower.includes(t.toLowerCase())) ||
      project.skillsLearned.some((s) => roleLower.includes(s.toLowerCase()))
    ) ? 2 : 0;
    return { ...project, overlap: overlap + roleBoost };
  });

  const ranked = boosted.sort(
    (a, b) =>
      (b.overlap - a.overlap) * 2 + (a.difficulty === "beginner" ? 1 : 0) ||
      b.overlap - a.overlap
  );

  return ranked.map((project) => ({
    id: project.slug,
    title: project.title,
    description: project.description,
    difficulty: project.difficulty,
    estimatedTime: project.estimatedTime,
    skillsLearned: [...project.skillsLearned],
    techStack: [...project.techStack],
    githubUrl: project.githubTemplate,
    learningOutcome: project.learningOutcome,
  }));
}

export function difficultyRank(difficulty: ProjectDifficulty): number {
  return difficulty === "beginner" ? 0 : difficulty === "intermediate" ? 1 : 2;
}
