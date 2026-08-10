import { useMemo, useState } from "react";
import { CERTIFICATIONS, CERTIFICATION_PROVIDERS } from "../../data/certifications";
import GlassCard from "../dashboard/GlassCard";
import { BadgeIcon } from "../dashboard/icons";
import CertificationCard from "./CertificationCard";
import ProviderLogo from "./ProviderLogo";

export default function Certifications() {
  const [filter, setFilter] = useState<string>("all");

  const visible = useMemo(() => {
    if (filter === "all") return CERTIFICATIONS;
    return CERTIFICATIONS.filter((cert) => cert.provider === filter);
  }, [filter]);

  const countFor = (providerId: string) =>
    CERTIFICATIONS.filter((cert) => cert.provider === providerId).length;

  return (
    <section className="space-y-8">
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <BadgeIcon className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">Certifications</h2>
            <p className="text-sm text-secondary">
              {CERTIFICATIONS.length} credentials from the world's top training providers.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by provider">
          <button
            role="tab"
            aria-selected={filter === "all"}
            onClick={() => setFilter("all")}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              filter === "all"
                ? "border-primary bg-primary/15 text-primary"
                : "border-white/10 bg-white/5 text-secondary hover:text-white"
            }`}
          >
            All
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                filter === "all" ? "bg-primary/20 text-primary" : "bg-white/10 text-secondary"
              }`}
            >
              {CERTIFICATIONS.length}
            </span>
          </button>

          {CERTIFICATION_PROVIDERS.map((provider) => {
            const active = filter === provider.id;
            return (
              <button
                key={provider.id}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(active ? "all" : provider.id)}
                className={`inline-flex items-center gap-2 rounded-full border py-1 pr-3.5 pl-1 text-xs font-medium transition-colors ${
                  active
                    ? "border-primary bg-primary/15 text-white"
                    : "border-white/10 bg-white/5 text-secondary hover:text-white"
                }`}
              >
                <ProviderLogo provider={provider} size="sm" />
                {provider.name}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                    active ? "bg-primary/20 text-primary" : "bg-white/10 text-secondary"
                  }`}
                >
                  {countFor(provider.id)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {visible.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((cert) => (
            <CertificationCard key={cert.id} certification={cert} />
          ))}
        </div>
      ) : (
        <GlassCard className="p-8 text-center text-sm text-secondary">
          No certifications found for this provider.
        </GlassCard>
      )}
    </section>
  );
}
