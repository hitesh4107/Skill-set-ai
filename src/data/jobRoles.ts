export interface JobRole {
  id: string;
  title: string;
  category: string;
  keySkills: string[];
  description: string;
}

export const JOB_ROLES: JobRole[] = [
  { id: "frontend", title: "Frontend Engineer", category: "Engineering", keySkills: ["React", "JavaScript", "TypeScript", "HTML", "CSS", "Next.js", "Vue.js", "Tailwind"], description: "Build user interfaces and web experiences" },
  { id: "backend", title: "Backend Engineer", category: "Engineering", keySkills: ["Node.js", "Python", "Java", "Go", "REST APIs", "Databases", "Microservices", "PostgreSQL"], description: "Design and build server-side systems" },
  { id: "fullstack", title: "Full-Stack Engineer", category: "Engineering", keySkills: ["React", "Node.js", "TypeScript", "Databases", "REST APIs", "Git", "Cloud", "Testing"], description: "End-to-end web application development" },
  { id: "devops", title: "DevOps Engineer", category: "Engineering", keySkills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform", "Linux", "Jenkins", "Monitoring"], description: "Automate infrastructure and deployments" },
  { id: "data-scientist", title: "Data Scientist", category: "Data", keySkills: ["Python", "SQL", "Machine Learning", "Pandas", "TensorFlow", "Statistics", "R", "Data Visualization"], description: "Extract insights from data with ML models" },
  { id: "data-analyst", title: "Data Analyst", category: "Data", keySkills: ["SQL", "Excel", "Python", "Tableau", "Power BI", "Statistics", "Data Cleaning", "Visualization"], description: "Analyze data to drive business decisions" },
  { id: "ml-engineer", title: "ML Engineer", category: "Data", keySkills: ["Python", "TensorFlow", "PyTorch", "MLOps", "Deep Learning", "NLP", "Computer Vision", "AWS SageMaker"], description: "Build and deploy machine learning systems" },
  { id: "mobile", title: "Mobile Developer", category: "Engineering", keySkills: ["React Native", "Flutter", "Swift", "Kotlin", "iOS", "Android", "TypeScript", "Firebase"], description: "Build native and cross-platform mobile apps" },
  { id: "cloud", title: "Cloud Architect", category: "Infrastructure", keySkills: ["AWS", "Azure", "GCP", "Terraform", "Networking", "Security", "Serverless", "Kubernetes"], description: "Design and manage cloud infrastructure" },
  { id: "security", title: "Security Engineer", category: "Infrastructure", keySkills: ["Cybersecurity", "Penetration Testing", "SIEM", "Network Security", "Encryption", "Compliance", "Incident Response", "Python"], description: "Protect systems from security threats" },
  { id: "qa", title: "QA / SDET Engineer", category: "Quality", keySkills: ["Selenium", "Cypress", "JUnit", "Testing Automation", "API Testing", "Python", "CI/CD", "Postman"], description: "Ensure software quality through automated testing" },
  { id: "product-manager", title: "Product Manager", category: "Product", keySkills: ["Agile", "User Research", "Roadmapping", "Analytics", "SQL", "A/B Testing", "Wireframing", "Stakeholder Management"], description: "Define product vision and drive execution" },
  { id: "ui-ux", title: "UI/UX Designer", category: "Design", keySkills: ["Figma", "User Research", "Wireframing", "Prototyping", "Design Systems", "Usability Testing", "HTML/CSS", "Interaction Design"], description: "Design intuitive and beautiful interfaces" },
  { id: "blockchain", title: "Blockchain Developer", category: "Engineering", keySkills: ["Solidity", "Ethereum", "Smart Contracts", "Web3.js", "Rust", "DeFi", "NFTs", "Cryptography"], description: "Build decentralized applications" },
  { id: "ai-engineer", title: "AI Engineer", category: "Data", keySkills: ["Python", "LLMs", "LangChain", "RAG", "Prompt Engineering", "Embeddings", "Vector Databases", "APIs"], description: "Build AI-powered applications and agents" },
];

export const JOB_CATEGORIES = [...new Set(JOB_ROLES.map((r) => r.category))];
