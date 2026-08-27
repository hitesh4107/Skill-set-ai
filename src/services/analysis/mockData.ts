import type {
  Improvement,
  IndustryReadiness,
  KeywordMatch,
  Priority,
  ResumeAnalysis,
  ResumeScores,
  Skill,
  Strength,
  Weakness,
} from "../../types/analysis";

const KEYWORDS = [
  "React",
  "Node.js",
  "TypeScript",
  "Python",
  "SQL",
  "AWS",
  "Docker",
  "Kubernetes",
  "GraphQL",
  "Machine Learning",
  "CI/CD",
  "REST APIs",
  "System Design",
  "Agile",
  "Leadership",
];

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function keywordMatches(resumeText: string): KeywordMatch[] {
  const text = resumeText.toLowerCase();
  return KEYWORDS.map((keyword, index) => {
    const found = text.includes(keyword.toLowerCase());
    return {
      keyword,
      match: found ? 88 + (index % 10) : 22 + (index % 14),
      found,
    };
  });
}

function computeScores(resumeText: string): ResumeScores {
  const length = resumeText.trim().length;
  const richness = clamp(Math.floor(length / 250), 0, 18);
  const foundKeywords = KEYWORDS.filter((keyword) =>
    resumeText.toLowerCase().includes(keyword.toLowerCase())
  ).length;
  const keywordCoverage = Math.round((foundKeywords / KEYWORDS.length) * 100);

  const resumeScore = 58 + richness;
  const atsScore = 55 + Math.round(keywordCoverage * 0.4) + Math.floor(richness / 4);
  const placementReadiness = Math.round((resumeScore + atsScore + keywordCoverage) / 3);

  return {
    resumeScore: clamp(resumeScore, 10, 99),
    atsScore: clamp(atsScore, 10, 99),
    placementReadiness: clamp(placementReadiness, 10, 99),
  };
}

function buildAnalysis(resumeText: string, targetRole?: string): ResumeAnalysis {
  const baseStrengths: Array<[string, Priority]> = [
    ["Clear, well-structured work experience section", "high"],
    ["Strong project portfolio with measurable outcomes", "high"],
    ["Good balance of technical and soft skills", "medium"],
    ["Relevant education aligned with target roles", "medium"],
    ["Effective use of action verbs and quantifiable results", "low"],
  ];

  const baseWeaknesses: Array<[string, Priority]> = [
    ["Resume summary is vague and lacks a clear value proposition", "high"],
    ["Limited keywords from the target job description", "high"],
    ["Some roles under-utilize quantifiable impact metrics", "medium"],
    ["Missing links to portfolio, GitHub, or certifications", "medium"],
    ["Formatting may not be ATS-friendly in some sections", "low"],
  ];

  const strengths: Strength[] = baseStrengths.map(([text, impact]) => ({ text, impact }));
  const weaknesses: Weakness[] = baseWeaknesses.map(([text, impact]) => ({ text, impact }));

  const missingSkills: Skill[] = [
    { name: "System Design", importance: "high" },
    { name: "AWS / Cloud Architecture", importance: "high" },
    { name: "Docker & Kubernetes", importance: "medium" },
    { name: "GraphQL", importance: "medium" },
    { name: "CI/CD Pipelines", importance: "medium" },
    { name: "Performance Optimization", importance: "low" },
  ];

  const softSkills: Skill[] = [
    { name: "Communication", importance: "high" },
    { name: "Team Collaboration", importance: "high" },
    { name: "Problem Solving", importance: "high" },
    { name: "Time Management", importance: "medium" },
    { name: "Adaptability", importance: "medium" },
    { name: "Leadership", importance: "low" },
  ];

  const technicalSkills: Skill[] = [
    { name: "JavaScript / TypeScript", importance: "high" },
    { name: "React", importance: "high" },
    { name: "Node.js", importance: "high" },
    { name: "Python", importance: "medium" },
    { name: "SQL", importance: "medium" },
    { name: "REST APIs", importance: "medium" },
  ];

  const improvements: Improvement[] = [
    {
      section: "Summary",
      issue: "Opens with a generic objective instead of a professional summary.",
      suggestion:
        "Rewrite as a 2-3 line value proposition stating years of experience, core stack, and measurable impact.",
      priority: "high",
    },
    {
      section: "Experience",
      issue: "Bullet points list responsibilities rather than achievements.",
      suggestion:
        "Reframe bullets to STAR format and include metrics such as percentages, scale, or time saved.",
      priority: "high",
    },
    {
      section: "Skills",
      issue: "Skills list is generic and not tailored to target roles.",
      suggestion:
        "Mirror keywords from the job description and split skills into technical and soft categories.",
      priority: "medium",
    },
    {
      section: "Projects",
      issue: "Project descriptions lack technical depth and outcomes.",
      suggestion:
        "Add the problem solved, technologies used, and a measurable result or link to live demo/repo.",
      priority: "medium",
    },
    {
      section: "Certifications",
      issue: "No certifications or professional development visible.",
      suggestion:
        "Add relevant certifications and continuous learning to strengthen credibility.",
      priority: "low",
    },
  ];

  const keywordMatch = keywordMatches(resumeText);

  const industryReadiness: IndustryReadiness[] = [
    {
      industry: "Product / SaaS Engineering",
      readiness: 84,
      roles: ["Frontend Engineer", "Full-Stack Developer", "Software Engineer"],
      note: "Strong fit for web product roles given your stack coverage.",
    },
    {
      industry: "Data & AI",
      readiness: 61,
      roles: ["Data Analyst", "ML Engineer (Junior)"],
      note: "Adding Python, SQL depth, and ML fundamentals would improve fit.",
    },
    {
      industry: "Cloud & DevOps",
      readiness: 47,
      roles: ["DevOps Engineer", "Cloud Engineer"],
      note: "Cloud and containerization experience is currently limited.",
    },
  ];

  const scores = computeScores(resumeText);

  const roleLabel = targetRole || "your target role";

  return {
    summary:
      `Your resume shows a solid foundation with relevant experience and a working project portfolio. To increase placement readiness for ${roleLabel}, sharpen the value proposition, quantify achievements, and align skills with in-demand keywords from ${roleLabel} job descriptions.`,
    scores,
    strengths,
    weaknesses,
    missingSkills,
    softSkills,
    technicalSkills,
    improvements,
    keywordMatch,
    industryReadiness,
    generatedAt: new Date().toISOString(),
  };
}

export { buildAnalysis, KEYWORDS };

export type { ResumeAnalysis as MockAnalysis };
