import {
  FileTextIcon,
  TargetIcon,
  BoltIcon,
  BookIcon,
  BriefcaseIcon,
  ChartLineIcon,
} from "../dashboard/icons";
import type { ReactNode } from "react";

interface Prompt {
  label: string;
  description: string;
  prompt: string;
  icon: ReactNode;
}

const PROMPTS: Prompt[] = [
  {
    label: "Improve my resume",
    description: "Get tips to make your resume ATS-friendly.",
    prompt: "How do I make my resume stand out to recruiters?",
    icon: <FileTextIcon className="h-5 w-5" />,
  },
  {
    label: "Interview prep",
    description: "Learn the STAR method for behavioral answers.",
    prompt: "How do I use the STAR method in interviews?",
    icon: <TargetIcon className="h-5 w-5" />,
  },
  {
    label: "Explain Big-O",
    description: "Simplify time complexity with examples.",
    prompt: "Explain time complexity and Big-O notation simply",
    icon: <BoltIcon className="h-5 w-5" />,
  },
  {
    label: "Cover letter",
    description: "Structure a cover letter that gets read.",
    prompt: "Help me write a strong cover letter",
    icon: <BookIcon className="h-5 w-5" />,
  },
  {
    label: "System design",
    description: "A framework for design questions.",
    prompt: "How should I approach a system design interview question?",
    icon: <ChartLineIcon className="h-5 w-5" />,
  },
  {
    label: "Negotiate salary",
    description: "Playbook for offers and salary talks.",
    prompt: "How do I negotiate my salary offer?",
    icon: <BriefcaseIcon className="h-5 w-5" />,
  },
];

interface SuggestedPromptsProps {
  onSend: (prompt: string) => void;
}

export default function SuggestedPrompts({ onSend }: SuggestedPromptsProps) {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {PROMPTS.map((item) => (
          <button
            key={item.label}
            onClick={() => onSend(item.prompt)}
            className="group flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition-all hover:border-primary/40 hover:bg-white/[0.08]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary transition-colors group-hover:bg-primary/25">
              {item.icon}
            </span>
            <span>
              <span className="block text-sm font-semibold text-white">{item.label}</span>
              <span className="mt-0.5 block text-xs text-secondary">{item.description}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
