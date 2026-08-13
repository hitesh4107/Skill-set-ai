import { useCallback, useEffect, useRef, useState } from "react";
import type { ChatMessage, ChatSession } from "../types/chat";
import { chatProvider } from "../services/chat";

const STORAGE_KEY = "skillsetai:chat:sessions";

function uid() {
  return Math.random().toString(36).slice(2, 9) + Date.now().toString(36);
}

function seedSessions(): ChatSession[] {
  const now = Date.now();
  const hoursAgo = (hours: number) => now - hours * 60 * 60 * 1000;
  const daysAgo = (days: number) => now - days * 24 * 60 * 60 * 1000;

  return [
    {
      id: "seed-resume",
      title: "How to improve my resume?",
      updatedAt: hoursAgo(2),
      messages: [
        {
          id: "seed-resume-u",
          role: "user",
          content: "How do I make my resume stand out?",
          createdAt: hoursAgo(2),
        },
        {
          id: "seed-resume-a",
          role: "assistant",
          content:
            "Here's how to make your **resume** stand out:\n\n## 1. Lead with impact\n\nReplace `responsible for` with action verbs + numbers:\n\n```\nBefore:\n- Responsible for the company website\n\nAfter:\n- Rebuilt the marketing site in React, improving load time by 55%\n```\n\n## 2. Match keywords\n\nScan the job description and mirror its exact language for skills and tools.\n\n> A recruiter spends ~7 seconds on the first scan. Put your best achievement above the fold.",
          createdAt: hoursAgo(2) + 1000,
        },
      ],
    },
    {
      id: "seed-interview",
      title: "STAR method for interviews",
      updatedAt: hoursAgo(20),
      messages: [
        {
          id: "seed-interview-u",
          role: "user",
          content: "Tell me the STAR method for interview answers",
          createdAt: hoursAgo(20),
        },
        {
          id: "seed-interview-a",
          role: "assistant",
          content:
            "The **STAR method** is the gold standard for behavioral answers:\n\n- **S**ituation — set the scene\n- **T**ask — what you owned\n- **A**ction — what you did\n- **R**esult — quantified outcome\n\n> Prepare 8–10 stories covering leadership, failure, conflict, and initiative.",
          createdAt: hoursAgo(20) + 900,
        },
      ],
    },
    {
      id: "seed-big-o",
      title: "Explain Big-O notation",
      updatedAt: daysAgo(3),
      messages: [
        {
          id: "seed-big-o-u",
          role: "user",
          content: "Explain Big-O notation simply",
          createdAt: daysAgo(3),
        },
        {
          id: "seed-big-o-a",
          role: "assistant",
          content:
            "Big-O is about **how runtime scales** with input size:\n\n- O(1) — constant, e.g. array lookup\n- O(n) — linear, e.g. a single loop\n- O(n log n) — sorting\n- O(n²) — nested loops\n\nCount nested loops and drop constants to find your answer.",
          createdAt: daysAgo(3) + 800,
        },
      ],
    },
  ];
}

function loadSessions(): ChatSession[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ChatSession[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // fall through to seed
  }
  return seedSessions();
}

export function useChat() {
  const [sessions, setSessions] = useState<ChatSession[]>(loadSessions);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [thinking, setThinking] = useState(false);
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const sessionsRef = useRef(sessions);
  sessionsRef.current = sessions;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    } catch {
      // storage unavailable
    }
  }, [sessions]);

  useEffect(() => {
    if (!activeId && sessions.length > 0) {
      const mostRecent = [...sessions].sort((a, b) => b.updatedAt - a.updatedAt)[0];
      setActiveId(mostRecent.id);
    }
  }, [activeId, sessions]);

  const activeSession = sessions.find((session) => session.id === activeId) ?? null;

  const selectChat = useCallback((id: string) => {
    setActiveId(id);
  }, []);

  const createChat = useCallback(() => {
    const session: ChatSession = {
      id: uid(),
      title: "New Chat",
      messages: [],
      updatedAt: Date.now(),
    };
    setSessions((prev) => [...prev, session]);
    setActiveId(session.id);
    setError(null);
  }, []);

  const deleteChat = useCallback(
    (id: string) => {
      setSessions((prev) => {
        const next = prev.filter((session) => session.id !== id);
        if (activeId === id) {
          const mostRecent = [...next].sort((a, b) => b.updatedAt - a.updatedAt)[0];
          setActiveId(mostRecent?.id ?? null);
        }
        return next;
      });
    },
    [activeId]
  );

  const finishStreaming = useCallback(() => {
    setStreamingId(null);
  }, []);

  const sendMessage = useCallback(
    async (content: string) => {
      const trimmed = content.trim();
      if (!trimmed || thinking) return;

      const current = sessionsRef.current;
      let sessionId = activeId;
      let nextSessions = current;

      if (!sessionId || !current.some((session) => session.id === sessionId)) {
        const session: ChatSession = {
          id: uid(),
          title: trimmed.slice(0, 48),
          messages: [],
          updatedAt: Date.now(),
        };
        nextSessions = [...current, session];
        sessionId = session.id;
        setSessions(nextSessions);
      }

      const userMessage: ChatMessage = {
        id: uid(),
        role: "user",
        content: trimmed,
        createdAt: Date.now(),
      };

      setSessions((prev) =>
        prev.map((session) =>
          session.id === sessionId
            ? {
                ...session,
                messages: [...session.messages, userMessage],
                title: session.messages.length === 0 ? trimmed.slice(0, 48) : session.title,
                updatedAt: Date.now(),
              }
            : session
        )
      );
      setActiveId(sessionId);
      setThinking(true);
      setError(null);

      try {
        const sessionMessages =
          nextSessions.find((session) => session.id === sessionId)?.messages ?? [];
        const reply = await chatProvider.generateReply([...sessionMessages, userMessage]);

        const assistantMessage: ChatMessage = {
          id: uid(),
          role: "assistant",
          content: reply,
          createdAt: Date.now(),
        };
        setSessions((prev) =>
          prev.map((session) =>
            session.id === sessionId
              ? {
                  ...session,
                  messages: [...session.messages, assistantMessage],
                  updatedAt: Date.now(),
                }
              : session
          )
        );
        setStreamingId(assistantMessage.id);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      } finally {
        setThinking(false);
      }
    },
    [activeId, thinking]
  );

  return {
    sessions,
    activeSession,
    thinking,
    streamingId,
    error,
    providerLabel: chatProvider.label,
    selectChat,
    createChat,
    deleteChat,
    sendMessage,
    finishStreaming,
  };
}
