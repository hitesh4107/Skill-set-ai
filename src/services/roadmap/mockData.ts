import { seededRandom } from "../../utils/seededRandom";
import type {
  DailyGoal,
  LeetCodeDifficulty,
  LeetCodePlan,
  RoadmapDuration,
  RoadmapResult,
  RoadmapResource,
  WeekPlan,
  WeekStatus,
} from "../../types/roadmap";

interface WeekTemplate {
  focus: string;
  topics: string[];
  projects: string[];
  videos: RoadmapResource[];
  articles: RoadmapResource[];
  leetcode: LeetCodePlan[];
  interviewQuestions: string[];
}

const TEMPLATES: WeekTemplate[] = [
  {
    focus: "Resume & Core Stack Review",
    topics: ["ATS-friendly resume writing", "Git & GitHub workflow", "JavaScript fundamentals", "STAR method for bullet points"],
    projects: ["Rewrite your resume with quantified STAR achievements", "Publish a polished GitHub profile with pinned projects"],
    videos: [
      { title: "How to Write an ATS-Friendly Resume", source: "YouTube", duration: "14 min" },
      { title: "Git & GitHub Full Course", source: "freeCodeCamp", duration: "45 min" },
    ],
    articles: [
      { title: "The Ultimate ATS Resume Guide", source: "GitHub Blog" },
      { title: "10 Action Verbs That Get You Hired", source: "The Muse" },
    ],
    leetcode: [
      { title: "Two Sum", difficulty: "easy", count: 2 },
      { title: "Valid Parentheses", difficulty: "easy", count: 1 },
    ],
    interviewQuestions: ["Tell me about yourself and your background", "Walk me through your most recent project"],
  },
  {
    focus: "Frontend Deep Dive",
    topics: ["React component architecture", "State management with hooks", "TypeScript basics", "Responsive layout patterns"],
    projects: ["Build a portfolio site with React + Tailwind", "Add dark mode and responsive breakpoints"],
    videos: [
      { title: "React in 2026 — The Complete Guide", source: "YouTube", duration: "6 hr" },
      { title: "TypeScript for Beginners", source: "Academind", duration: "3 hr" },
    ],
    articles: [
      { title: "React Hooks Cheat Sheet", source: "react.dev" },
      { title: "You Might Not Need a State Library", source: "Overreacted" },
    ],
    leetcode: [
      { title: "Climbing Stairs", difficulty: "easy", count: 2 },
      { title: "Merge Two Sorted Lists", difficulty: "easy", count: 1 },
    ],
    interviewQuestions: ["Explain the virtual DOM and reconciliation", "When would you use useMemo vs useCallback?"],
  },
  {
    focus: "Backend & APIs",
    topics: ["REST API design", "Node.js & Express", "Authentication & JWT", "SQL fundamentals"],
    projects: ["Build a RESTful API with Express and JWT auth", "Design and document an API with OpenAPI"],
    videos: [
      { title: "Node.js and Express Full Course", source: "freeCodeCamp", duration: "8 hr" },
      { title: "SQL for Data Science", source: "Coursera", duration: "4 wk" },
    ],
    articles: [
      { title: "Best Practices for REST API Design", source: "Stack Overflow Blog" },
      { title: "JWT in Plain English", source: "freeCodeCamp" },
    ],
    leetcode: [
      { title: "Reverse Linked List", difficulty: "easy", count: 2 },
      { title: "Contains Duplicate", difficulty: "easy", count: 1 },
    ],
    interviewQuestions: ["How would you design a URL shortener API?", "What is the difference between auth and authorization?"],
  },
  {
    focus: "Data Structures & Algorithms I",
    topics: ["Arrays & strings", "Hash maps & sets", "Two pointers", "Sliding window"],
    projects: ["Implement a hash map from scratch in JavaScript"],
    videos: [
      { title: "Data Structures & Algorithms — Arrays and Hash Maps", source: "NeetCode", duration: "2 hr" },
      { title: "Sliding Window Technique", source: "AlgoExpert", duration: "40 min" },
    ],
    articles: [
      { title: "Big-O Notation Cheat Sheet", source: "Big-O Cheat Sheet" },
      { title: "A Complete Guide to the Sliding Window Pattern", source: "HackerRank" },
    ],
    leetcode: [
      { title: "Longest Substring Without Repeating Characters", difficulty: "medium", count: 3 },
      { title: "Container With Most Water", difficulty: "medium", count: 2 },
    ],
    interviewQuestions: ["Can you solve Two Sum in O(n) time?", "Explain how a hash table works under the hood"],
  },
  {
    focus: "Testing & Code Quality",
    topics: ["Unit testing with Jest", "React Testing Library", "GitHub Actions basics", "Code reviews"],
    projects: ["Add unit tests to your portfolio API", "Set up CI with GitHub Actions"],
    videos: [
      { title: "Jest Crash Course", source: "Traversy Media", duration: "40 min" },
      { title: "Testing React Apps", source: "Kent C. Dodds", duration: "1 hr" },
    ],
    articles: [
      { title: "Common Testing Pitfalls", source: "Kent C. Dodds Blog" },
      { title: "What Makes a Great Code Review?", source: "GitLab" },
    ],
    leetcode: [
      { title: "Valid Palindrome", difficulty: "easy", count: 2 },
      { title: "Linked List Cycle", difficulty: "easy", count: 1 },
    ],
    interviewQuestions: ["How do you decide what to unit test?", "Describe your testing strategy for a new feature"],
  },
  {
    focus: "System Design Fundamentals",
    topics: ["Scalability basics", "Caching & CDNs", "Databases & indexing", "Load balancers"],
    projects: ["Sketch a high-level architecture for a chat app"],
    videos: [
      { title: "System Design Interview Basics", source: "Gaurav Sen", duration: "1.5 hr" },
      { title: "Intro to Distributed Systems", source: "Martin Kleppmann", duration: "3 hr" },
    ],
    articles: [
      { title: "Introduction to Distributed Systems", source: "MartinKleppmann.com" },
      { title: "The System Design Primer", source: "GitHub" },
    ],
    leetcode: [
      { title: "Design Twitter (OOP)", difficulty: "medium", count: 1 },
      { title: "LRU Cache", difficulty: "medium", count: 2 },
    ],
    interviewQuestions: ["How would you design Instagram?", "How does a CDN work?"],
  },
  {
    focus: "Full-Stack Integration",
    topics: ["Connecting frontend to backend", "Environment configuration", "Deployment with Vercel/Render", "Error handling"],
    projects: ["Deploy a full-stack app end to end", "Add monitoring and structured logging"],
    videos: [
      { title: "Deploying Full-Stack Apps", source: "YouTube", duration: "50 min" },
      { title: "Frontend + Backend Integration", source: "Web Dev Simplified", duration: "35 min" },
    ],
    articles: [
      { title: "12-Factor App Methodology", source: "12factor.net" },
      { title: "Error Handling in Node.js", source: "MDN" },
    ],
    leetcode: [
      { title: "Product of Array Except Self", difficulty: "medium", count: 2 },
      { title: "House Robber", difficulty: "medium", count: 2 },
    ],
    interviewQuestions: ["Walk through your full application architecture", "How do you handle CORS?"],
  },
  {
    focus: "DevOps & Cloud I",
    topics: ["Docker containers", "Docker Compose", "AWS core services", "CI/CD pipelines"],
    projects: ["Containerize your full-stack app with Docker", "Deploy a container to AWS ECS"],
    videos: [
      { title: "Docker in 1 Hour", source: "TechWorld with Nana", duration: "1 hr" },
      { title: "AWS Essentials", source: "freeCodeCamp", duration: "5 hr" },
    ],
    articles: [
      { title: "Docker Best Practices", source: "Docker Docs" },
      { title: "AWS Services in Plain English", source: "Serverless Guru" },
    ],
    leetcode: [
      { title: "Number of Islands", difficulty: "medium", count: 2 },
      { title: "Kth Largest Element", difficulty: "medium", count: 2 },
    ],
    interviewQuestions: ["What's the difference between Docker and a VM?", "How would you set up CI/CD for a monorepo?"],
  },
  {
    focus: "Data & AI Essentials",
    topics: ["Python for data", "Pandas & NumPy", "Machine learning basics", "Data visualization"],
    projects: ["Build an EDA notebook on a public dataset", "Train a simple classifier with scikit-learn"],
    videos: [
      { title: "Python for Everybody", source: "Coursera", duration: "6 wk" },
      { title: "Machine Learning Crash Course", source: "Google", duration: "3 hr" },
    ],
    articles: [
      { title: "Pandas Tutorial", source: "Kaggle" },
      { title: "An Introduction to ML Pipelines", source: "Google Cloud" },
    ],
    leetcode: [
      { title: "Top K Frequent Elements", difficulty: "medium", count: 2 },
      { title: "Find All Anagrams in a String", difficulty: "medium", count: 2 },
    ],
    interviewQuestions: ["Explain the bias-variance tradeoff", "How do you handle missing data?"],
  },
  {
    focus: "Advanced DSA & Coding Speed",
    topics: ["Trees & graphs", "Dynamic programming patterns", "Recursion mastery", "Mock contest practice"],
    projects: ["Solve 5 medium LeetCode problems in 40 minutes"],
    videos: [
      { title: "Dynamic Programming Patterns", source: "NeetCode", duration: "2 hr" },
      { title: "Graph Algorithms Explained", source: "freeCodeCamp", duration: "1.5 hr" },
    ],
    articles: [
      { title: "DP Patterns Explained", source: "LeetCode Discuss" },
      { title: "Graph Traversal — BFS vs DFS", source: "GeeksforGeeks" },
    ],
    leetcode: [
      { title: "Word Break", difficulty: "medium", count: 3 },
      { title: "Course Schedule", difficulty: "medium", count: 2 },
    ],
    interviewQuestions: ["Solve a medium DP problem out loud", "How do you know when to use BFS vs DFS?"],
  },
  {
    focus: "Mock Interviews & Communication",
    topics: ["Behavioral frameworks (STAR)", "Technical mock interviews", "Whiteboarding practice", "Salary negotiation"],
    projects: ["Complete 3 mock technical interviews"],
    videos: [
      { title: "How to Succeed in a Technical Interview", source: "Pramp", duration: "45 min" },
      { title: "Behavioral Interview Masterclass", source: "Interviewing.io", duration: "1 hr" },
    ],
    articles: [
      { title: "The STAR Method Guide", source: "The Balance" },
      { title: "How to Negotiate Your First Offer", source: "Levels.fyi Blog" },
    ],
    leetcode: [
      { title: "Sliding Window Maximum", difficulty: "hard", count: 2 },
      { title: "Median of Two Sorted Arrays", difficulty: "hard", count: 1 },
    ],
    interviewQuestions: ["Describe a time you failed and what you learned", "Why do you want to work at our company?"],
  },
  {
    focus: "Certifications & Credentials",
    topics: ["AWS Certified Cloud Practitioner prep", "Meta Front-End Developer", "Portfolio case studies", "LinkedIn optimization"],
    projects: ["Finish one certification exam", "Write a detailed project case study"],
    videos: [
      { title: "AWS Cloud Practitioner Full Course", source: "freeCodeCamp", duration: "13 hr" },
      { title: "How to Write Project Case Studies", source: "UX Planet", duration: "20 min" },
    ],
    articles: [
      { title: "AWS CCP Exam Guide", source: "AWS Training" },
      { title: "How to Optimize Your LinkedIn Profile", source: "LinkedIn Blog" },
    ],
    leetcode: [
      { title: "Trapping Rain Water", difficulty: "hard", count: 2 },
      { title: "Word Search II", difficulty: "hard", count: 1 },
    ],
    interviewQuestions: ["What certifications have you pursued and why?", "Talk about a project end to end"],
  },
  {
    focus: "Job Applications & Launch",
    topics: ["Target role research", "Cover letter & resume tailoring", "Application tracking", "Interview loops"],
    projects: ["Apply to 10 target roles with tailored resumes", "Build a job application tracker"],
    videos: [
      { title: "The Complete Job Search Strategy", source: "YouTube", duration: "1 hr" },
      { title: "Acing the Final Interview Loop", source: "Google Career", duration: "30 min" },
    ],
    articles: [
      { title: "How to Cold-Apply Successfully", source: "HN Discussion" },
      { title: "Everything About Tech Interview Loops", source: "Exponent" },
    ],
    leetcode: [
      { title: "Merge K Sorted Lists", difficulty: "hard", count: 2 },
      { title: "Serialize and Deserialize Binary Tree", difficulty: "hard", count: 1 },
    ],
    interviewQuestions: ["Where do you see yourself in 5 years?", "What makes you a strong fit for this role?"],
  },
];

const DURATION_WEEKS: Record<RoadmapDuration, number> = {
  30: 4,
  60: 9,
  90: 13,
};

const STATUS_MAP: WeekStatus[] = ["in-progress", "upcoming", "upcoming", "upcoming"];

function weekLabel(week: number) {
  const start = (week - 1) * 7 + 1;
  const end = week * 7;
  return `Week ${week} · Day ${start}–${Math.min(end, 90)}`;
}

function buildDailyGoals(
  template: WeekTemplate,
  week: number,
  random: () => number
): DailyGoal[] {
  const sources = [
    `Study: ${template.topics[0]}`,
    `Watch: ${template.videos[0].title}`,
    `Read: ${template.articles[0].title}`,
    `Solve ${template.leetcode[0].count}× "${template.leetcode[0].title}" on LeetCode`,
    `Practice: ${template.interviewQuestions[0]}`,
    `Build: ${template.projects[0]}`,
  ];
  return sources.map((goal, index) => ({
    day: (week - 1) * 7 + index + 1,
    goal,
    durationMinutes: 40 + index * 10 + Math.round(random() * 15),
    done: week === 1 && index < 2,
  }));
}

export function buildRoadmap(resumeText: string, duration: RoadmapDuration, targetRole?: string): RoadmapResult {
  const random = seededRandom(`${resumeText || "skillsetai"}-${duration}`);
  const totalWeeks = DURATION_WEEKS[duration];
  const weeks: WeekPlan[] = [];

  for (let index = 0; index < totalWeeks; index += 1) {
    const template = TEMPLATES[index];
    const weekNumber = index + 1;
    const dailyGoals = buildDailyGoals(template, weekNumber, random);

    weeks.push({
      week: weekNumber,
      label: weekLabel(weekNumber),
      focus: template.focus,
      status: STATUS_MAP[index] || "upcoming",
      topics: [...template.topics],
      projects: [...template.projects],
      videos: template.videos.map((video) => ({ ...video })),
      articles: template.articles.map((article) => ({ ...article })),
      leetcode: template.leetcode.map((problem) => ({ ...problem })),
      interviewQuestions: [...template.interviewQuestions],
      dailyGoals,
    });
  }

  const totalDays = Math.min(duration, totalWeeks * 7);

  return {
    duration,
    totalWeeks,
    totalDays,
    summary: `Your ${duration}-day roadmap for ${targetRole || "your career goals"} is ready. It's organized into ${totalWeeks} weekly sprints covering core skills, projects, DSA practice, and interview readiness. Week 1 is your active sprint — check off daily goals to track progress.`,
    weeks,
    generatedAt: new Date().toISOString(),
  };
}

export type { LeetCodeDifficulty };
