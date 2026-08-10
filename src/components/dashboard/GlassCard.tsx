import type { HTMLAttributes, ReactNode } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
  padded?: boolean;
}

export default function GlassCard({
  children,
  hover = false,
  padded = true,
  className = "",
  ...rest
}: GlassCardProps) {
  return (
    <div
      className={[
        "relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl",
        "shadow-[0_8px_32px_rgba(0,0,0,0.35)]",
        hover && "transition-all duration-300 hover:border-primary/30 hover:bg-white/[0.07] hover:shadow-[0_8px_40px_rgba(249,115,22,0.12)] hover:-translate-y-0.5",
        padded && "p-5 sm:p-6",
        className,
      ].join(" ")}
      {...rest}
    >
      {children}
    </div>
  );
}
