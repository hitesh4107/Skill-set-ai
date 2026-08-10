import { useState } from "react";
import type { WeekPlan } from "../../types/roadmap";
import GlassCard from "../dashboard/GlassCard";
import {
  CheckIcon,
  ChevronDownIcon,
  DocumentIcon,
  FolderIcon,
  MicIcon,
  PlayIcon,
} from "../dashboard/icons";

interface WeekCardProps {
  plan: WeekPlan;
  expanded: boolean;
  onToggle: () => void;
}

const STATUS_STYLES: Record<WeekPlan["status"], string> = {
  completed: "border-green-500/30 bg-green-500/10 text-green-300",
  "in-progress": "border-primary/40 bg-primary/15 text-primary",
  upcoming: "border-white/10 bg-white/5 text-secondary",
  locked: "border-white/10 bg-white/5 text-secondary/50",
};

const LC_DIFFICULTY: Record<string, string> = {
  easy: "border-green-500/30 bg-green-500/10 text-green-300",
  medium: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  hard: "border-red-500/30 bg-red-500/10 text-red-300",
};

export default function WeekCard({ plan, expanded, onToggle }: WeekCardProps) {
  const [checked, setChecked] = useState<boolean[]>(() =>
    plan.dailyGoals.map((goal) => goal.done)
  );

  const doneCount = checked.filter(Boolean).length;
  const progress = Math.round((doneCount / plan.dailyGoals.length) * 100);
  const isLocked = plan.status === "locked";

  const toggleGoal = (index: number) => {
    setChecked((previous) => previous.map((value, i) => (i === index ? !value : value)));
  };

  return (
    <GlassCard
      className={`transition-colors ${expanded ? "border-primary/30" : ""} ${
        isLocked ? "opacity-70" : ""
      }`}
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center gap-4 text-left"
        aria-expanded={expanded}
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-orange-600 text-base font-bold text-white shadow-lg shadow-primary/20">
          {plan.week}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold text-white">{plan.focus}</h3>
            <span
              className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold capitalize ${STATUS_STYLES[plan.status]}`}
            >
              {plan.status}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-secondary">{plan.label}</p>
        </div>

        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <span className="text-sm font-bold text-white tabular-nums">{progress}%</span>
          <span className="h-2 w-24 overflow-hidden rounded-full bg-white/10">
            <span
              className="block h-full rounded-full bg-gradient-to-r from-primary to-amber-400"
              style={{ width: `${progress}%`, transition: "width 0.4s ease-out" }}
            />
          </span>
        </div>

        <ChevronDownIcon
          className={`h-5 w-5 shrink-0 text-secondary transition-transform ${
            expanded ? "rotate-180" : ""
          }`}
        />
      </button>

      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10 sm:hidden">
        <span
          className="block h-full rounded-full bg-gradient-to-r from-primary to-amber-400"
          style={{ width: `${progress}%`, transition: "width 0.4s ease-out" }}
        />
      </div>

      {expanded && (
        <div className="mt-5 space-y-6 border-t border-white/10 pt-5">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-secondary">
                Topics to Learn
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {plan.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-zinc-200"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-secondary">
                Projects
              </h4>
              <ul className="space-y-2">
                {plan.projects.map((project) => (
                  <li key={project} className="flex items-start gap-2 text-sm text-zinc-200">
                    <FolderIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {project}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-secondary">
                Videos
              </h4>
              <ul className="space-y-2">
                {plan.videos.map((video) => (
                  <li
                    key={video.title}
                    className="flex items-start gap-2 text-sm text-zinc-200"
                  >
                    <PlayIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>
                      {video.title}
                      <span className="block text-[11px] text-secondary">
                        {video.source} · {video.duration}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-secondary">
                Articles
              </h4>
              <ul className="space-y-2">
                {plan.articles.map((article) => (
                  <li
                    key={article.title}
                    className="flex items-start gap-2 text-sm text-zinc-200"
                  >
                    <DocumentIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>
                      {article.title}
                      <span className="block text-[11px] text-secondary">{article.source}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-secondary">
                LeetCode Problems
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {plan.leetcode.map((problem) => (
                  <span
                    key={problem.title}
                    className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs"
                  >
                    <span className="font-medium text-zinc-100">{problem.title}</span>
                    <span
                      className={`ml-2 rounded-full border px-1.5 py-0.5 text-[9px] font-semibold uppercase ${LC_DIFFICULTY[problem.difficulty]}`}
                    >
                      {problem.difficulty}
                    </span>
                    <span className="ml-1.5 text-[10px] text-secondary">×{problem.count}</span>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-secondary">
                Interview Questions
              </h4>
              <ul className="space-y-2">
                {plan.interviewQuestions.map((question) => (
                  <li key={question} className="flex items-start gap-2 text-sm text-zinc-200">
                    <MicIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {question}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-secondary">
                Daily Goals
              </h4>
              <span className="text-xs text-secondary tabular-nums">
                {doneCount}/{plan.dailyGoals.length} done
              </span>
            </div>
            <ul className="space-y-1.5">
              {plan.dailyGoals.map((goal, index) => (
                <li key={goal.day}>
                  <button
                    onClick={() => toggleGoal(index)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                      checked[index]
                        ? "border-green-500/30 bg-green-500/10"
                        : "border-white/5 bg-white/5 hover:border-white/20"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                        checked[index]
                          ? "border-green-500 bg-green-500 text-white"
                          : "border-white/25 text-transparent"
                      }`}
                    >
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <span
                      className={`flex-1 text-sm ${
                        checked[index] ? "text-green-200 line-through" : "text-zinc-200"
                      }`}
                    >
                      {goal.goal}
                    </span>
                    <span className="shrink-0 text-[10px] text-secondary">
                      {goal.durationMinutes}m
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </GlassCard>
  );
}
