import type { ReactNode } from "react";

interface SectionCardProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
  footer?: ReactNode;
}

export default function SectionCard({
  title,
  subtitle,
  icon,
  children,
  className = "",
  footer,
}: SectionCardProps) {
  return (
    <section
      className={`flex flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5 ${className}`}
    >
      <header className="mb-5 flex items-start gap-3">
        {icon && (
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            {icon}
          </span>
        )}
        <div>
          <h3 className="text-base font-semibold text-white">{title}</h3>
          {subtitle && <p className="mt-0.5 text-xs text-secondary">{subtitle}</p>}
        </div>
      </header>
      <div className="flex-1">{children}</div>
      {footer && <div className="mt-5 pt-4 border-t border-border">{footer}</div>}
    </section>
  );
}
