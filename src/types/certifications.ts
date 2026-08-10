export type CertificationDifficulty = "Beginner" | "Intermediate" | "Advanced";

export type CertificationCost = "Free" | "Paid";

export interface CertificationProvider {
  id: string;
  name: string;
  code: string;
  from: string;
  to: string;
}

export interface Certification {
  id: string;
  name: string;
  provider: string;
  description: string;
  duration: string;
  difficulty: CertificationDifficulty;
  cost: CertificationCost;
  costNote?: string;
  tags: string[];
  enrollUrl: string;
}
