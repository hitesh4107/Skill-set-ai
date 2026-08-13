import { useState } from "react";
import ChatSidebar from "../components/chat/ChatSidebar";
import ChatWindow from "../components/chat/ChatWindow";
import DashboardHeader from "../components/DashboardHeader";
import { useChat } from "../hooks/useChat";

export default function ChatPage() {
  const {
    sessions,
    activeSession,
    thinking,
    streamingId,
    error,
    providerLabel,
    selectChat,
    createChat,
    deleteChat,
    sendMessage,
    finishStreaming,
  } = useChat();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="dashboard-bg h-screen text-white">
      <DashboardHeader />

      <div className="h-[calc(100dvh-4rem)] px-0 py-4 sm:px-4">
        <div className="relative mx-auto flex h-full max-w-7xl gap-4">
          <aside className="hidden w-72 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl lg:block">
            <ChatSidebar
              sessions={sessions}
              activeId={activeSession?.id ?? null}
              onSelect={selectChat}
              onCreate={createChat}
              onDelete={deleteChat}
            />
          </aside>

          {sidebarOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={() => setSidebarOpen(false)}
              />
              <aside className="absolute top-0 left-0 h-full w-72 overflow-hidden rounded-r-2xl border-r border-white/10 bg-card p-4 shadow-2xl">
                <ChatSidebar
                  sessions={sessions}
                  activeId={activeSession?.id ?? null}
                  onSelect={selectChat}
                  onCreate={createChat}
                  onDelete={deleteChat}
                  onClose={() => setSidebarOpen(false)}
                />
              </aside>
            </div>
          )}

          <main className="min-w-0 flex-1 overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
            <ChatWindow
              session={activeSession}
              thinking={thinking}
              streamingId={streamingId}
              error={error}
              providerLabel={providerLabel}
              onSend={sendMessage}
              onFinishStreaming={finishStreaming}
              onOpenSidebar={() => setSidebarOpen(true)}
            />
          </main>
        </div>
      </div>
    </div>
  );
}
