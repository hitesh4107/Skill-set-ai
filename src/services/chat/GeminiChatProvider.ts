import { GoogleGenerativeAI } from "@google/generative-ai";
import aiConfig from "../../config/ai";
import type { ChatMessage, ChatProvider } from "../../types/chat";

const SYSTEM_INSTRUCTION = `You are SkillSetAi's AI Career Assistant. You help students and early-career professionals with:
- Resume writing and ATS optimization
- Interview preparation (behavioral, technical, coding, company-specific)
- DSA and coding problem guidance
- System design
- Career roadmaps, projects, and skill development
- Salary and offer negotiation

Answer conversationally in markdown. Use headings, bullet lists, inline code, and fenced code blocks when they make the answer clearer. Be concise, practical, and encouraging. If asked something outside career guidance, gently steer back to the topic.`;

function toGeminiRole(role: "user" | "assistant"): "user" | "model" {
  return role === "user" ? "user" : "model";
}

export class GeminiChatProvider implements ChatProvider {
  readonly id = "gemini";
  readonly label = "Gemini AI";

  async generateReply(messages: ChatMessage[]): Promise<string> {
    if (!aiConfig.apiKey) {
      throw new Error("Gemini is not configured. Set VITE_GEMINI_API_KEY or switch back to the mock provider.");
    }

    const history = messages.slice(0, -1).map((message) => ({
      role: toGeminiRole(message.role),
      parts: [{ text: message.content }],
    }));
    const lastMessage = messages[messages.length - 1];

    const modelChain = [aiConfig.model, ...(aiConfig.fallbackModels || [])];
    const failures: string[] = [];
    const genAI = new GoogleGenerativeAI(aiConfig.apiKey);

    for (let i = 0; i < modelChain.length; i += 1) {
      const modelId = modelChain[i];
      try {
        const model = genAI.getGenerativeModel({
          model: modelId,
          systemInstruction: SYSTEM_INSTRUCTION,
        });
        const chat = model.startChat({ history });
        const result = await chat.sendMessage(lastMessage.content);
        const text = result.response.text().trim();
        if (!text) throw new Error("Empty response from model.");
        if (i > 0) {
          console.warn(`Gemini chat: primary model failed, using fallback "${modelId}".`);
        }
        return text;
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        failures.push(`${modelId}: ${message}`);
      }
    }

    throw new Error(
      `All Gemini models failed for chat. Tried ${modelChain.length} models. ${failures.join(" | ")}`
    );
  }
}
