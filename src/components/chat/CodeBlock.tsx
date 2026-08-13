import { useState } from "react";
import type { ReactNode } from "react";
import { CheckIcon, CopyIcon } from "../dashboard/icons";

const LANGUAGE_COLORS: Record<string, string> = {
  javascript: "text-amber-300",
  js: "text-amber-300",
  jsx: "text-amber-300",
  typescript: "text-sky-300",
  ts: "text-sky-300",
  tsx: "text-sky-300",
  python: "text-emerald-300",
  py: "text-emerald-300",
  sql: "text-violet-300",
  json: "text-amber-300",
  bash: "text-zinc-300",
  shell: "text-zinc-300",
  css: "text-sky-300",
  html: "text-orange-300",
};

const TOKEN_RE =
  /(\/\/.*|#[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|return|if|else|for|while|class|import|export|from|async|await|def|new|typeof|true|false|null|of|in)\b|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)(?=\()/g;

function highlightCode(code: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;
  let match: RegExpExecArray | null;

  while ((match = TOKEN_RE.exec(code))) {
    const [full, comment, string, keyword, number, fnCall] = match;
    if (match.index > lastIndex) {
      nodes.push(code.slice(lastIndex, match.index));
    }
    if (comment) {
      nodes.push(
        <span key={key++} className="text-zinc-500 italic">
          {comment}
        </span>
      );
    } else if (string) {
      nodes.push(
        <span key={key++} className="text-emerald-300">
          {string}
        </span>
      );
    } else if (keyword) {
      nodes.push(
        <span key={key++} className="text-violet-300">
          {keyword}
        </span>
      );
    } else if (number) {
      nodes.push(
        <span key={key++} className="text-amber-300">
          {number}
        </span>
      );
    } else if (fnCall) {
      nodes.push(
        <span key={key++} className="text-sky-300">
          {fnCall}
        </span>
      );
    }
    lastIndex = match.index + full.length;
  }
  if (lastIndex < code.length) {
    nodes.push(code.slice(lastIndex));
  }

  return nodes;
}

interface CodeBlockProps {
  code: string;
  language?: string;
}

export default function CodeBlock({ code, language = "" }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard unavailable
    }
  };

  const label = language || "text";

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d1017]">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-2">
        <span className={`text-[11px] font-semibold uppercase tracking-wider ${LANGUAGE_COLORS[label] ?? "text-zinc-400"}`}>
          {label}
        </span>
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium text-secondary transition-colors hover:bg-white/10 hover:text-white"
        >
          {copied ? (
            <>
              <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
              Copied
            </>
          ) : (
            <>
              <CopyIcon className="h-3.5 w-3.5" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed text-zinc-100">
        <code>{highlightCode(code)}</code>
      </pre>
    </div>
  );
}
