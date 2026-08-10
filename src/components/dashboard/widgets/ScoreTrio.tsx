import ProgressRing, { scoreColor } from "../charts/ProgressRing";
import GlassCard from "../GlassCard";
import type { ResumeScores } from "../../../types/analysis";

interface ScoreTrioProps {
  scores: ResumeScores;
}

const ITEMS: Array<{
  key: keyof ResumeScores;
  label: string;
  hint: string;
}> = [
  {
    key: "placementReadiness",
    label: "Placement Readiness",
    hint: "Overall readiness for placements",
  },
  { key: "resumeScore", label: "Resume Score", hint: "Overall resume quality" },
  { key: "atsScore", label: "ATS Score", hint: "Applicant tracking system fit" },
];

export default function ScoreTrio({ scores }: ScoreTrioProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
      {ITEMS.map((item) => {
        const value = scores[item.key];
        return (
          <GlassCard key={item.key} hover className="flex flex-col items-center justify-center text-center">
            <ProgressRing value={value} label={item.label} sublabel="/ 100" />
            <div className="mt-4 flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: scoreColor(value) }}
              />
              <p className="text-xs text-secondary">{item.hint}</p>
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
}
