import type { FutureJobRole } from './../types/jobs';

export const FUTURISTIC_JOB_ROLES: FutureJobRole[] = [
  {
    id: "foundational-data-engineer",
    title: "Foundational Data Engineer (FDE)",
    category: "AI Infrastructure",
    keySkills: ["Data Engineering", "LLM Ops", "Vector Databases", "Prompt Engineering", "Data Pipeline Architecture"],
    description: "Builds and maintains the data foundations that power AI systems, ensuring high-quality training data and production-ready pipelines.",
    whyNow: "As AI models become more complex, the need for specialized data engineering roles that understand both traditional data engineering and AI-specific requirements has exploded."
  },
  {
    id: "applied-ai-engineer",
    title: "Applied AI Engineer",
    category: "AI Engineering",
    keySkills: ["Python", "ML Frameworks", "API Development", "Model Deployment", "AI Productization"],
    description: "Applies machine learning models to solve real-world business problems by developing production-ready AI solutions.",
    whyNow: "Organizations need engineers who can bridge the gap between theoretical AI research and practical business applications at scale."
  },
  {
    id: "agent-engineer",
    title: "Agent Engineer",
    category: "AI Engineering",
    keySkills: ["LLM Integration", "Agent Frameworks", "Reasoning Systems", "Tool Use", "Autonomous Agents"],
    description: "Designs, builds, and deploys autonomous AI agents that can reason, plan, and execute complex multi-step tasks.",
    whyNow: "With the rise of LLMs and agentic systems, new roles are emerging to create autonomous AI assistants and agents for various domains."
  },
  {
    id: "ai-architect",
    title: "AI Solutions Architect",
    category: "AI Infrastructure",
    keySkills: ["AI System Design", "Cloud Platforms", "Scalability", "Security", "AI Strategy"],
    description: "Designs comprehensive AI solutions architecture, ensuring systems are scalable, secure, and aligned with business objectives.",
    whyNow: "As AI adoption accelerates, organizations need architects who can design robust, enterprise-grade AI systems."
  },
  {
    id: "prompt-engineer-i",
    title: "Prompt Engineering Specialist",
    category: "AI Operations",
    keySkills: ["Prompt Engineering", "Token Optimization", "LLM Evaluation", "Prompt Testing", "Chain-of-Thought"],
    description: "Specializes in optimizing and managing prompts for various AI models to achieve maximum efficiency and accuracy.",
    whyNow: "Prompt engineering has emerged as a critical skill for extracting maximum value from LLMs across all applications."
  },
  {
    id: "rag-developer",
    title: "RAG Developer",
    category: "AI Engineering",
    keySkills: ["Retrieval-Augmented Generation", "Vector Search", "Knowledge Bases", "LLM Integration", "Document Processing"],
    description: "Develops RAG systems that combine large language models with external knowledge sources for accurate, factual responses.",
    whyNow: "RAG is becoming the standard approach for building reliable, factually-accurate AI applications that can cite sources."
  },
  {
    id: "llm-ops-engineer",
    title: "MLOps Engineer (AI)",
    category: "AI Infrastructure",
    keySkills: ["Model Monitoring", "CI/CD for ML", "Feature Stores", "Model Versioning", "A/B Testing"],
    description: "Implements and manages machine learning operations pipelines for AI model deployment and monitoring at scale.",
    whyNow: "Production AI systems need specialized operations expertise to ensure reliability, performance, and ethical behavior."
  },
  {
    id: "computer-vision-engineer",
    title: "Computer Vision Engineer",
    category: "AI Engineering",
    keySkills: ["Computer Vision", "Image Processing", "OpenCV", "PyTorch", "Object Detection"],
    description: "Develops computer vision solutions for image and video analysis, object detection, and visual understanding.",
    whyNow: "Computer vision applications are expanding rapidly in areas like autonomous vehicles, medical imaging, and quality control."
  },
  {
    id: "nlp-engineer",
    title: "NLP Engineer",
    category: "AI Engineering",
    keySkills: ["Natural Language Processing", "Text Processing", "Transformer Models", "Sentiment Analysis", "Information Extraction"],
    description: "Specializes in building systems that can understand, generate, and manipulate human language.",
    whyNow: "With the rise of ChatGPT and conversational AI, NLP expertise is in high demand across all industries."
  },
  {
    id: "ai-product-manager",
    title: "AI Product Manager",
    category: "Product",
    keySkills: ["AI Strategy", "Product Discovery", "Stakeholder Management", "Data-Driven Decisions", "Machine Learning Basics"],
    description: "Defines AI product vision, prioritizes features, and bridges the gap between technical teams and business stakeholders.",
    whyNow: "AI products require specialized product management that understands both user needs and AI capabilities."
  },
  {
    id: "ethics-auditor",
    title: "AI Ethics Auditor",
    category: "AI Governance",
    keySkills: ["AI Ethics", "Bias Detection", "Fairness", "Responsible AI", "Compliance"],
    description: "Evaluates AI systems for ethical implications, bias, fairness, and compliance with regulations.",
    whyNow: "As AI regulations emerge and public scrutiny increases, ethical auditing becomes a critical role."
  },
  {
    id: "voice-ai-engineer",
    title: "Voice AI Engineer",
    category: "AI Engineering",
    keySkills: ["Speech Recognition", "Voice User Interfaces", "ASR", "TTS", "Audio Processing"],
    description: "Develops voice-enabled AI applications, including voice assistants, transcription systems, and audio interfaces.",
    whyNow: "Voice interfaces are becoming the primary way users interact with AI systems in cars, homes, and mobile devices."
  },
  {
    id: "multimodal-ai-engineer",
    title: "Multimodal AI Engineer",
    category: "AI Engineering",
    keySkills: ["Vision-Language Models", "Multimodal Fusion", "Cross-modal Learning", "GPT-4V", "Gemini Pro Vision"],
    description: "Builds AI systems that can understand and generate content across multiple modalities (text, image, audio, video).",
    whyNow: "The next frontier in AI is systems that can process and generate multiple modalities simultaneously."
  },
  {
    id: "personalized-llm-engineer",
    title: "Personalized LLM Engineer",
    category: "AI Engineering",
    keySkills: ["Model Personalization", "Fine-tuning", "User Profiling", "Conversational AI", "LLM Optimization"],
    description: "Creates personalized language model experiences that adapt to individual user preferences and behavior.",
    whyNow: "Users expect AI experiences to be tailored to their specific context, preferences, and communication style."
  },
  {
    id: "ai-security-engineer",
    title: "AI Security Engineer",
    category: "Security",
    keySkills: ["AI Security", "Adversarial ML", "Prompt Injection", "Model Security", "Data Privacy"],
    description: "Secures AI systems against adversarals attacks, prompt injection, and data privacy violations.",
    whyNow: "As AI systems become more critical, securing them against new attack vectors is essential."
  }
];

export const FUTURISTIC_JOB_CATEGORIES = [
  ...new Set(FUTURISTIC_JOB_ROLES.map(r => r.category))
];