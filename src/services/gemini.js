import { GoogleGenerativeAI } from "@google/generative-ai";
import aiConfig from "../config/ai";

const genAI = new GoogleGenerativeAI(aiConfig.apiKey);

function getModel() {
  return genAI.getGenerativeModel({ model: aiConfig.model });
}

function cleanJson(text) {
  return text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

function buildPrompt(type, resumeText) {
  const base = `You are an expert career advisor and AI recruitment specialist. Analyze the following resume and return a JSON object. No markdown, no code fences, no explanation — only valid JSON.

Resume:
"""
${resumeText}
"""

`;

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

    skillGap: `${base}Return a JSON object with:
- "currentSkills": array of strings (skills found in resume)
- "inDemandSkills": array of strings (skills trending in the industry for this role)
- "gaps": array of strings (missing skills the candidate should learn)
- "analysis": a string with brief skill gap analysis`,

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

    projects: `${base}Return a JSON object with a single key "recommendedProjects" which is an array of objects, each with:
- "title": string
- "description": string
- "technologies": array of strings
- "difficulty": "beginner" | "intermediate" | "advanced"
- "reason": string (why this project helps the candidate)`,

    certifications: `${base}Return a JSON object with a single key "recommendedCertifications" which is an array of objects, each with:
- "name": string
- "provider": string
- "description": string
- "relevance": string (why it's relevant to this candidate)
- "url": string`,

    roadmap: `${base}Return a JSON object with a single key "roadmap" which is an object with keys "30days", "60days", "90days". Each is an array of objects with:
- "week": string (e.g. "Week 1-2")
- "focus": string
- "actions": array of strings
- "expectedOutcome": string`,

    dsa: `${base}Return a JSON object with a single key "recommendations" which is an object with:
- "topics": array of objects each with "topic" (string), "importance" ("high"|"medium"|"low"), "reason" (string)
- "practicePlan": array of objects each with "week" (string), "topics" (array of strings), "problemsToSolve" (number)
- "resources": array of objects each with "name" (string), "type" (string), "url" (string)`,

    interviewQuestions: `${base}Return a JSON object with a single key "questions" which is an array of objects, each with:
- "category": string (e.g. "Technical", "Behavioral", "HR")
- "question": string
- "expectedAnswer": string
- "preparationTip": string`,
  };

  return prompts[type] || prompts.parseResume;
}

async function generate(type, resumeText) {
  const model = getModel();
  const prompt = buildPrompt(type, resumeText);

  const result = await model.generateContent(prompt);
  const response = result.response;
  const text = response.text().trim();

  return JSON.parse(cleanJson(text));
}

export const GeminiService = {
  parseResume: (resumeText) => generate("parseResume", resumeText),
  generateSummary: (resumeText) => generate("summary", resumeText),
  generateReadiness: (resumeText) => generate("readiness", resumeText),
  generateSkillGap: (resumeText) => generate("skillGap", resumeText),
  generateMissingSkills: (resumeText) => generate("missingSkills", resumeText),
  generateImprovements: (resumeText) => generate("improvements", resumeText),
  generateProjects: (resumeText) => generate("projects", resumeText),
  generateCertifications: (resumeText) => generate("certifications", resumeText),
  generateRoadmap: (resumeText) => generate("roadmap", resumeText),
  generateDSA: (resumeText) => generate("dsa", resumeText),
  generateInterviewQuestions: (resumeText) => generate("interviewQuestions", resumeText),
};
