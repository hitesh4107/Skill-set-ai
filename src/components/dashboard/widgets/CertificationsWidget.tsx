import DashboardWidget from "../DashboardWidget";
import { BadgeIcon } from "../icons";
import type { CertificationItem } from "../../../hooks/useDashboardData";

interface CertificationsWidgetProps {
  certifications: CertificationItem[];
}

export default function CertificationsWidget({ certifications }: CertificationsWidgetProps) {
  return (
    <DashboardWidget
      title="Upcoming Certifications"
      subtitle="Credentials to boost credibility"
      icon={<BadgeIcon className="h-5 w-5" />}
    >
      <ul className="space-y-3">
        {certifications.slice(0, 4).map((cert) => (
          <li key={cert.name}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-ink">{cert.name}</p>
                <p className="mt-0.5 text-xs text-secondary">
                  {cert.provider} · {cert.eta}
                </p>
              </div>
              <span className="shrink-0 text-sm font-bold text-ink tabular-nums">
                {cert.progress}%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-strong">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary to-amber-400"
                style={{ width: `${cert.progress}%`, transition: "width 0.8s ease-out" }}
              />
            </div>
          </li>
        ))}
      </ul>
    </DashboardWidget>
  );
}
