import type { ReactNode } from "react";
import GlassCard from "./GlassCard";

interface DashboardWidgetProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function DashboardWidget({
  title,
  subtitle,
  icon,
  action,
  children,
  footer,
  className = "",
  hover = false,
}: DashboardWidgetProps) {
  return (
    <GlassCard className={`flex flex-col ${className}`} hover={hover}>
      <header className="mb-5 flex items-start gap-3">
        {icon && (
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
            {icon}
          </span>
        )}
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-white">{title}</h3>
          {subtitle && <p className="mt-0.5 text-xs text-secondary">{subtitle}</p>}
        </div>
        {action && <div className="ml-auto shrink-0">{action}</div>}
      </header>
      <div className="flex-1">{children}</div>
      {footer && <div className="mt-5 border-t border-white/10 pt-4">{footer}</div>}
    </GlassCard>
  );
}
