import type { ChatProvider } from "../../types/chat";
import { MockChatProvider } from "./MockChatProvider";
import { GeminiChatProvider } from "./GeminiChatProvider";
import { isGeminiConfigured } from "../../config/ai";

const DEFAULT_PROVIDER = "mock";

function resolveProvider(): ChatProvider {
  const providerId = import.meta.env.VITE_CHAT_PROVIDER || DEFAULT_PROVIDER;

  if (providerId === "gemini" && isGeminiConfigured) {
    return new GeminiChatProvider();
  }

  if (providerId === "gemini") {
    console.warn(
      "AI Assistant: VITE_CHAT_PROVIDER=gemini but no VITE_GEMINI_API_KEY set. Falling back to the mock provider."
    );
  }

  return new MockChatProvider();
}

export const chatProvider = resolveProvider();
