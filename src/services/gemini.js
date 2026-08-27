import { GoogleGenerativeAI } from "@google/generative-ai";
import aiConfig from "../config/ai";

const genAI = new GoogleGenerativeAI(aiConfig.apiKey);

function getModel(modelId) {
  return genAI.getGenerativeModel({ model: modelId });
}

function cleanJson(text) {
  return text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

function buildPrompt(type, resumeText, context) {
  const base = `You are an expert career advisor and AI recruitment specialist. Analyze the following resume and return a JSON object. No markdown, no code fences, no explanation — only valid JSON.

Resume:
"""
${resumeText}
"""

`;
  const { duration, targetRole } = context || {};
  const roleContext = targetRole ? `\nThe user is targeting the role of "${targetRole}". Tailor all analysis, recommendations, skill gaps, and plans specifically for this role's requirements and tech stack.\n` : "";

  const prompts = {
    parseResume: `${base}Return a JSON object extracting structured data from the resume:
- "name": string
- "email": string
- "phone": string
- "location": string
- "linkedin": string
- "summary": string
- "skills": array of strings
- "experience": array of objects with "company", "role", "duration", "highlights" (array of strings)
- "education": array of objects with "degree", "institution", "year"
- "projects": array of objects with "name", "description", "technologies" (array of strings)
- "certifications": array of strings
Use empty string or empty array when a field is missing.`,

    summary: `${base}Return a JSON object with a single key "summary" containing a concise professional summary (2-3 sentences) of the candidate based on their resume.`,

    readiness: `${base}Return a JSON object with:
- "score": a number from 0-100 representing placement readiness
- "breakdown": an object with keys "skills" (0-25), "experience" (0-25), "education" (0-25), "projects" (0-25) each with a number and a "note" string
- "strengths": an array of strings
- "weaknesses": an array of strings`,

    missingSkills: `${base}Return a JSON object with a single key "missingSkills" which is an array of objects, each with:
- "skill": string
- "importance": "high" | "medium" | "low"
- "reason": string explaining why this skill matters
- "resource": string (a suggested free resource to learn it)`,

    improvements: `${base}Return a JSON object with a single key "improvements" which is an array of objects, each with:
- "section": string (which resume section to improve)
- "issue": string (what's wrong)
- "suggestion": string (how to fix it)
- "priority": "high" | "medium" | "low"`,

    projects: `${base}${roleContext}Return a single JSON object (no markdown) with this exact shape:
{
  "recommendedProjects": [
    {
      "id": string,
      "title": string,
      "description": string,
      "difficulty": "beginner" | "intermediate" | "advanced",
      "estimatedTime": string,
      "skillsLearned": [string],
      "techStack": [string],
      "githubUrl": string,
      "learningOutcome": string
    }
  ],
  "summary": string
}
Recommend 6-9 portfolio projects tailored to the resume and target role, covering all three difficulty levels. Each project needs at least 3 skillsLearned, 2 techStack items, and a clear learningOutcome.`,

    certifications: `${base}Return a JSON object with a single key "recommendedCertifications" which is an array of objects, each with:
- "name": string
- "provider": string
- "description": string
- "relevance": string (why it's relevant to this candidate)
- "url": string`,

    roadmap: `${base}${roleContext}The user selected a ${duration}-day career roadmap. Return a single JSON object (no markdown) with this exact shape:
{
  "duration": number,
  "totalWeeks": number,
  "totalDays": number,
  "summary": string,
  "weeks": [
    {
      "week": number,
      "label": string (e.g. "Week 1 · Day 1–7"),
      "focus": string,
      "status": "in-progress" | "upcoming" | "locked",
      "topics": [string],
      "projects": [string],
      "videos": [{ "title": string, "source": string, "duration": string }],
      "articles": [{ "title": string, "source": string }],
      "leetcode": [{ "title": string, "difficulty": "easy" | "medium" | "hard", "count": number }],
      "interviewQuestions": [string],
      "dailyGoals": [{ "day": number, "goal": string, "durationMinutes": number, "done": boolean }]
    }
  ]
}
Generate one week per 7 days (${Math.ceil(duration / 7)} weeks). First week should be "in-progress" with 2 daily goals marked done, remaining weeks "upcoming". Each week needs at least 3 topics, 1 project, 2 videos, 2 articles, 2 leetcode problems, 2 interview questions, and 6 daily goals.`,

    dsa: `${base}Return a JSON object with a single key "recommendations" which is an object with:
- "topics": array of objects each with "topic" (string), "importance" ("high"|"medium"|"low"), "reason" (string)
- "practicePlan": array of objects each with "week" (string), "topics" (array of strings), "problemsToSolve" (number)
- "resources": array of objects each with "name" (string), "type" (string), "url" (string)`,

    interviewQuestions: `${base}Return a JSON object with a single key "questions" which is an array of objects, each with:
- "category": string (e.g. "Technical", "Behavioral", "HR")
- "question": string
- "expectedAnswer": string
- "preparationTip": string`,

    fullAnalysis: `${base}${roleContext}Return a single JSON object (no markdown) with this exact shape:
{
  "summary": "string (2-3 sentences overview)",
  "scores": {
    "resumeScore": number 0-100,
    "atsScore": number 0-100,
    "placementReadiness": number 0-100
  },
  "strengths": [{ "text": string, "impact": "high" | "medium" | "low" }],
  "weaknesses": [{ "text": string, "impact": "high" | "medium" | "low" }],
  "missingSkills": [{ "name": string, "importance": "high" | "medium" | "low" }],
  "softSkills": [{ "name": string, "importance": "high" | "medium" | "low" }],
  "technicalSkills": [{ "name": string, "importance": "high" | "medium" | "low" }],
  "improvements": [{ "section": string, "issue": string, "suggestion": string, "priority": "high" | "medium" | "low" }],
  "keywordMatch": [{ "keyword": string, "match": number 0-100, "found": boolean }],
  "industryReadiness": [{ "industry": string, "readiness": number 0-100, "roles": [string], "note": string }]
}
Return arrays with at least 5 items for strengths, weaknesses, and improvements.`,

    skillGap: `${base}${roleContext}Return a single JSON object (no markdown) with this exact shape:
{
  "categories": [{ "id": string, "label": string, "color": string }],
  "skills": [{ "name": string, "category": string, "currentLevel": number 0-100, "industryLevel": number 0-100, "priority": "high" | "medium" | "low", "difficulty": "beginner" | "intermediate" | "advanced", "learningTime": string }],
  "radar": [{ "label": string, "current": number 0-100, "industry": number 0-100 }],
  "missingSkills": [{ "name": string, "category": string, "importance": "high" | "medium" | "low", "difficulty": "beginner" | "intermediate" | "advanced", "learningTime": string, "resources": [string] }],
  "summary": string
}
Compare skills found in the resume against the requirements for the target role. Categories should be like "frontend", "backend", "devops", "data", "mobile", "testing". Include at least 12 skills and 4 missing skills.`,
  };

  return prompts[type] || prompts.parseResume;
}

async function generate(type, resumeText, context) {
  const prompt = buildPrompt(type, resumeText, context);
  const modelChain = [aiConfig.model, ...(aiConfig.fallbackModels || [])];
  const failures = [];

  for (let i = 0; i < modelChain.length; i += 1) {
    const modelId = modelChain[i];
    try {
      const model = getModel(modelId);
      const result = await model.generateContent(prompt);
      const response = result.response;
      const text = response.text().trim();
      const data = JSON.parse(cleanJson(text));

      if (i > 0) {
        console.warn(`Gemini: primary model failed, using fallback "${modelId}".`);
      }
      return data;
    } catch (error) {
      failures.push(`${modelId}: ${error?.message || error}`);
    }
  }

  throw new Error(
    `All Gemini models failed. Tried ${modelChain.length} models. ${failures.join(" | ")}`
  );
}

export const GeminiService = {
  parseResume: (resumeText) => generate("parseResume", resumeText),
  generateSummary: (resumeText) => generate("summary", resumeText),
  generateReadiness: (resumeText) => generate("readiness", resumeText),
  generateSkillGap: (resumeText, targetRole) => generate("skillGap", resumeText, { targetRole }),
  generateMissingSkills: (resumeText) => generate("missingSkills", resumeText),
  generateImprovements: (resumeText) => generate("improvements", resumeText),
  generateProjects: (resumeText, targetRole) => generate("projects", resumeText, { targetRole }),
  generateCertifications: (resumeText) => generate("certifications", resumeText),
  generateRoadmap: (resumeText, duration, targetRole) => generate("roadmap", resumeText, { duration, targetRole }),
  generateDSA: (resumeText) => generate("dsa", resumeText),
  generateInterviewQuestions: (resumeText) => generate("interviewQuestions", resumeText),
  analyzeFull: (resumeText, targetRole) => generate("fullAnalysis", resumeText, { targetRole }),
};
