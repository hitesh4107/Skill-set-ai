import type { Certification, CertificationDifficulty } from "../../types/certifications";
import { getProvider } from "../../data/certifications";
import GlassCard from "../dashboard/GlassCard";
import { ArrowRightIcon, ClockIcon, CheckIcon, SparkleIcon } from "../dashboard/icons";
import ProviderLogo from "./ProviderLogo";

export const DIFFICULTY_STYLES: Record<CertificationDifficulty, string> = {
  Beginner: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  Intermediate: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  Advanced: "border-red-500/30 bg-red-500/10 text-red-300",
};

interface CertificationCardProps {
  certification: Certification;
}

export default function CertificationCard({ certification }: CertificationCardProps) {
  const provider = getProvider(certification.provider);
  const isFree = certification.cost === "Free";

  return (
    <GlassCard hover className="flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <ProviderLogo provider={provider} size="md" />
        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
            isFree
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
              : "border-primary/30 bg-primary/10 text-primary"
          }`}
        >
          {isFree ? <CheckIcon className="h-3 w-3" /> : <SparkleIcon className="h-3 w-3" />}
          {certification.cost}
        </span>
      </div>

      <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-secondary">
        {provider.name}
      </p>
      <h3 className="mt-1 text-base font-semibold leading-snug text-white">
        {certification.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-secondary line-clamp-3">
        {certification.description}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-zinc-200">
          <ClockIcon className="h-3.5 w-3.5 text-primary" />
          {certification.duration}
        </span>
        <span
          className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${DIFFICULTY_STYLES[certification.difficulty]}`}
        >
          {certification.difficulty}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {certification.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[10px] font-medium text-zinc-300"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-5">
        {certification.costNote && (
          <p className="mb-3 text-xs text-secondary">{certification.costNote}</p>
        )}
        <a
          href={certification.enrollUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          Enroll Now
          <ArrowRightIcon className="h-4 w-4" />
        </a>
      </div>
    </GlassCard>
  );
}
