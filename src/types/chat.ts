export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: number;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  updatedAt: number;
}

export interface ChatProvider {
  readonly id: string;
  readonly label: string;
  generateReply(messages: ChatMessage[]): Promise<string>;
}
