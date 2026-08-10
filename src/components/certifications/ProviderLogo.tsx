import type { CertificationProvider } from "../../types/certifications";

interface ProviderLogoProps {
  provider: CertificationProvider;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZES = {
  sm: { tile: "h-6 w-6", text: "text-[10px]", radius: "rounded-lg" },
  md: { tile: "h-12 w-12", text: "text-sm", radius: "rounded-xl" },
  lg: { tile: "h-16 w-16", text: "text-lg", radius: "rounded-2xl" },
} as const;

export default function ProviderLogo({ provider, size = "md", className = "" }: ProviderLogoProps) {
  const styles = SIZES[size];

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center ${styles.tile} ${styles.radius} ${className}`}
      style={{
        background: `linear-gradient(135deg, ${provider.from}, ${provider.to})`,
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.25), 0 4px 12px ${provider.to}55`,
      }}
      aria-hidden="true"
    >
      <span
        className={`pointer-events-none absolute inset-0 ${styles.radius}`}
        style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.15)" }}
      />
      <span className={`font-black tracking-tight text-white ${styles.text}`}>{provider.code}</span>
    </span>
  );
}
