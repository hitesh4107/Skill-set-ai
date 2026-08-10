import type { Project } from "../../types/projects";
import GlassCard from "../dashboard/GlassCard";
import { ClockIcon, FolderIcon, GithubIcon, TargetIcon } from "../dashboard/icons";
import {
  DIFFICULTY_STYLES,
  difficultyLabel,
} from "./difficulty";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <GlassCard hover className="flex flex-col">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
          <FolderIcon className="h-5 w-5" />
        </div>
        <span
          className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${DIFFICULTY_STYLES[project.difficulty]}`}
        >
          {difficultyLabel(project.difficulty)}
        </span>
      </div>

      <h3 className="text-base font-semibold text-white">{project.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-secondary">{project.description}</p>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-secondary">
        <span className="inline-flex items-center gap-1.5">
          <ClockIcon className="h-4 w-4 text-primary" />
          {project.estimatedTime}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 flex-1">
        <div>
          <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-secondary">
            Skills Learned
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {project.skillsLearned.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-medium text-zinc-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-secondary">
            Tech Stack
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-primary/10 px-2 py-1 text-[11px] font-medium text-primary"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/5 bg-white/5 p-3">
          <h4 className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-secondary">
            <TargetIcon className="h-3.5 w-3.5 text-primary" />
            Learning Outcome
          </h4>
          <p className="text-xs leading-relaxed text-zinc-300">{project.learningOutcome}</p>
        </div>
      </div>

      <div className="mt-5 border-t border-white/10 pt-4">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary hover:text-white"
        >
          <GithubIcon className="h-4 w-4" />
          View on GitHub
        </a>
      </div>
    </GlassCard>
  );
}
