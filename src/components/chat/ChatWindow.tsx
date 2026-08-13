import { useEffect, useRef } from "react";
import type { ChatSession } from "../../types/chat";
import { MenuIcon, SparkleIcon } from "../dashboard/icons";
import ChatBubble from "./ChatBubble";
import ChatInput from "./ChatInput";
import SuggestedPrompts from "./SuggestedPrompts";
import TypingIndicator from "./TypingIndicator";

interface ChatWindowProps {
  session: ChatSession | null;
  thinking: boolean;
  streamingId: string | null;
  error: string | null;
  providerLabel: string;
  onSend: (content: string) => void;
  onFinishStreaming: () => void;
  onOpenSidebar: () => void;
}

export default function ChatWindow({
  session,
  thinking,
  streamingId,
  error,
  providerLabel,
  onSend,
  onFinishStreaming,
  onOpenSidebar,
}: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const messages = session?.messages ?? [];
  const empty = messages.length === 0;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, thinking, streamingId]);

  return (
    <div className="flex h-full min-w-0 flex-1 flex-col">
      <header className="flex h-16 shrink-0 items-center gap-3 border-b border-white/10 px-4">
        <button
          onClick={onOpenSidebar}
          className="rounded-lg p-2 text-secondary transition-colors hover:bg-white/10 hover:text-white lg:hidden"
          aria-label="Open chat history"
        >
          <MenuIcon className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <h2 className="truncate text-sm font-semibold text-white">
            {session?.title ?? "New Chat"}
          </h2>
          <p className="text-[11px] text-secondary">
            {messages.length} {messages.length === 1 ? "message" : "messages"}
          </p>
        </div>
        <span className="ml-auto shrink-0 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
          {providerLabel}
        </span>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
        {empty && (
          <div className="mx-auto flex h-full max-w-2xl flex-col items-center justify-center text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-amber-500 text-white shadow-[0_8px_32px_rgba(249,115,22,0.4)]">
              <SparkleIcon className="h-8 w-8" />
            </span>
            <h3 className="mt-5 text-2xl font-bold tracking-tight text-white">
              Your AI Career Assistant
            </h3>
            <p className="mt-2 max-w-md text-sm text-secondary">
              Ask about resumes, interviews, DSA, system design, projects, or anything on your
              path to a job you love.
            </p>
            <div className="mt-8 w-full">
              <SuggestedPrompts onSend={onSend} />
            </div>
          </div>
        )}

        {!empty && (
          <div className="mx-auto max-w-3xl space-y-6">
            {messages.map((message) => (
              <ChatBubble
                key={message.id}
                message={message}
                streaming={streamingId === message.id}
                onStreamDone={onFinishStreaming}
              />
            ))}
            {thinking && <TypingIndicator />}
          </div>
        )}

        {error && (
          <div className="mx-auto mt-4 max-w-3xl">
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <div className="shrink-0 border-t border-white/10 px-4 py-4">
        <ChatInput onSend={onSend} disabled={thinking} />
      </div>
    </div>
  );
}
