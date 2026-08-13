import type { ChatMessage } from "../../types/chat";
import { renderMarkdown } from "../../utils/markdown";
import TypewriterText from "./TypewriterText";

interface ChatBubbleProps {
  message: ChatMessage;
  streaming?: boolean;
  onStreamDone?: () => void;
}

function formatTime(timestamp: number) {
  return new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function ChatBubble({ message, streaming = false, onStreamDone }: ChatBubbleProps) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="flex max-w-[85%] items-end gap-2.5 sm:max-w-[75%]">
          <div className="rounded-2xl rounded-br-sm bg-primary px-4 py-3 shadow-[0_4px_20px_rgba(249,115,22,0.25)]">
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-white">
              {message.content}
            </p>
          </div>
          <span className="mb-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-white">
            {message.content.charAt(0).toUpperCase() || "U"}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start">
      <div className="flex max-w-[85%] items-end gap-2.5 sm:max-w-[80%]">
        <span className="mb-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-amber-500 text-white">
          <span className="text-[11px] font-black">S</span>
        </span>
        <div>
          <div className="rounded-2xl rounded-tl-sm border border-white/10 bg-white/5 px-4 py-3">
            {streaming ? (
              <TypewriterText text={message.content} onDone={onStreamDone} />
            ) : (
              renderMarkdown(message.content)
            )}
          </div>
          <p className="mt-1 pl-1 text-[10px] text-secondary">{formatTime(message.createdAt)}</p>
        </div>
      </div>
    </div>
  );
}
