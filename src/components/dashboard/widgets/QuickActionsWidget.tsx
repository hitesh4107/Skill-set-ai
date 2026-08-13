import type { ReactNode } from "react";
import DashboardWidget from "../DashboardWidget";
import { BoltIcon, UploadIcon, RefreshIcon, RoadIcon, MicIcon, BadgeIcon, SparkleIcon } from "../icons";

interface QuickAction {
  label: string;
  description: string;
  icon: ReactNode;
  onClick?: () => void;
  href?: string;
  tone?: "primary" | "ghost";
}

interface QuickActionsWidgetProps {
  onReanalyze?: () => void;
  disabledReanalyze?: boolean;
}

export default function QuickActionsWidget({
  onReanalyze,
  disabledReanalyze = false,
}: QuickActionsWidgetProps) {
  const actions: QuickAction[] = [
    {
      label: "Re-run Analysis",
      description: "Refresh all your scores and insights",
      icon: <RefreshIcon className="h-5 w-5" />,
      onClick: onReanalyze,
      tone: "primary",
    },
    {
      label: "Upload New Resume",
      description: "Replace your current resume",
      icon: <UploadIcon className="h-5 w-5" />,
      href: "/upload",
      tone: "ghost",
    },
    {
      label: "View Roadmap",
      description: "30 / 60 / 90-day plan",
      icon: <RoadIcon className="h-5 w-5" />,
      href: "#roadmap",
      tone: "ghost",
    },
    {
      label: "Browse Certifications",
      description: "Cisco, AWS, Google & more",
      icon: <BadgeIcon className="h-5 w-5" />,
      href: "/certifications",
      tone: "ghost",
    },
    {
      label: "Mock Interview",
      description: "Timed practice questions",
      icon: <MicIcon className="h-5 w-5" />,
      href: "/interview-prep",
      tone: "ghost",
    },
    {
      label: "AI Assistant",
      description: "Chat about your career",
      icon: <SparkleIcon className="h-5 w-5" />,
      href: "/chat",
      tone: "ghost",
    },
  ];

  return (
    <DashboardWidget
      title="Quick Actions"
      subtitle="Jump right back in"
      icon={<BoltIcon className="h-5 w-5" />}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {actions.map((action) => {
          const inner = (
            <>
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  action.tone === "primary" ? "bg-primary/15 text-primary" : "bg-white/5 text-secondary"
                }`}
              >
                {action.icon}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-white">{action.label}</span>
                <span className="block truncate text-xs text-secondary">{action.description}</span>
              </span>
            </>
          );

          const classes =
            action.tone === "primary"
              ? "border-primary/30 bg-primary/10 hover:bg-primary/20"
              : "border-white/10 bg-white/5 hover:bg-white/10";

          const disabled = action.label === "Re-run Analysis" && disabledReanalyze;

          if (action.href) {
            return (
              <a
                key={action.label}
                href={action.href}
                className={`flex items-center gap-3 rounded-xl border p-3.5 transition-all ${classes}`}
              >
                {inner}
              </a>
            );
          }

          return (
            <button
              key={action.label}
              onClick={action.onClick}
              disabled={disabled}
              className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all ${classes} disabled:cursor-not-allowed disabled:opacity-50`}
            >
              {inner}
            </button>
          );
        })}
      </div>
    </DashboardWidget>
  );
}
