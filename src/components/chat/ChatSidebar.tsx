import { useMemo } from "react";
import type { ChatSession } from "../../types/chat";
import { PlusIcon, SparkleIcon, TrashIcon } from "../dashboard/icons";

function relativeTime(timestamp: number) {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString();
}

interface ChatSidebarProps {
  sessions: ChatSession[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onCreate: () => void;
  onDelete: (id: string) => void;
  onClose?: () => void;
}

export default function ChatSidebar({
  sessions,
  activeId,
  onSelect,
  onCreate,
  onDelete,
  onClose,
}: ChatSidebarProps) {
  const sorted = useMemo(
    () => [...sessions].sort((a, b) => b.updatedAt - a.updatedAt),
    [sessions]
  );

  return (
    <div className="flex h-full flex-col">
      <button
        onClick={onCreate}
        className="flex items-center gap-2 rounded-xl border border-edge bg-surface px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-primary/40 hover:bg-primary/10"
      >
        <PlusIcon className="h-4 w-4 text-primary" />
        New Chat
      </button>

      <div className="mt-6 flex-1 overflow-y-auto">
        <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-wider text-secondary">
          Recent Chats
        </p>
        {sorted.length === 0 ? (
          <p className="px-1 text-xs text-secondary">No chats yet. Start a new one!</p>
        ) : (
          <div className="space-y-1">
            {sorted.map((session) => {
              const active = session.id === activeId;
              return (
                <div
                  key={session.id}
                  onClick={() => {
                    onSelect(session.id);
                    onClose?.();
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelect(session.id);
                      onClose?.();
                    }
                  }}
                  className={`group flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 transition-colors ${
                    active ? "bg-primary/15 text-primary" : "text-secondary hover:bg-surface-strong hover:text-ink"
                  }`}
                >
                  <SparkleIcon
                    className={`h-4 w-4 shrink-0 ${active ? "text-primary" : "text-secondary"}`}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{session.title}</span>
                    <span className="block text-[11px] text-secondary">
                      {relativeTime(session.updatedAt)}
                    </span>
                  </span>
                  <button
                    onClick={(event) => {
                      event.stopPropagation();
                      onDelete(session.id);
                    }}
                    aria-label={`Delete ${session.title}`}
                    className="shrink-0 rounded-lg p-1.5 text-secondary opacity-0 transition-all group-hover:opacity-100 hover:bg-surface-strong hover:text-red-400"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
