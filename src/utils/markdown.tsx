import type { ReactNode } from "react";
import CodeBlock from "../components/chat/CodeBlock";

const INLINE_RE = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*]+\*)|(\[[^\]]+\]\([^)]+\))/g;

export function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;
  let match: RegExpExecArray | null;

  while ((match = INLINE_RE.exec(text))) {
    const [full, code, bold, italic, link] = match;
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    if (code) {
      nodes.push(
        <code key={key++} className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.85em] text-primary">
          {code.slice(1, -1)}
        </code>
      );
    } else if (bold) {
      nodes.push(
        <strong key={key++} className="font-semibold text-white">
          {renderInline(bold.slice(2, -2))}
        </strong>
      );
    } else if (italic) {
      nodes.push(<em key={key++}>{renderInline(italic.slice(1, -1))}</em>);
    } else if (link) {
      const inner = /\[([^\]]+)\]\(([^)]+)\)/.exec(link);
      if (inner) {
        nodes.push(
          <a
            key={key++}
            href={inner[2]}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-primary underline underline-offset-2 hover:text-primary-hover"
          >
            {inner[1]}
          </a>
        );
      }
    }
    lastIndex = match.index + full.length;
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

function isListLine(line: string, ordered: boolean) {
  return ordered ? /^\s*\d+\.\s+/.test(line) : /^\s*[-*+]\s+/.test(line);
}

export function renderMarkdown(markdown: string): ReactNode {
  const lines = markdown.split("\n");
  const blocks: ReactNode[] = [];
  let key = 0;
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim().startsWith("```")) {
      const language = line.trim().slice(3).trim().split(/\s+/)[0] || "";
      i += 1;
      const codeLines: string[] = [];
      while (i < lines.length && lines[i].trim() !== "```") {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push(<CodeBlock key={key++} code={codeLines.join("\n")} language={language} />);
      continue;
    }

    if (/^\s*$/.test(line)) {
      i += 1;
      continue;
    }

    const heading = /^(#{1,4})\s+(.+)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      const classes: Record<number, string> = {
        1: "text-xl font-bold text-white",
        2: "text-lg font-semibold text-white",
        3: "text-base font-semibold text-white",
        4: "text-sm font-semibold text-white",
      };
      blocks.push(
        <p key={key++} className={classes[level] ?? classes[4]}>
          {renderInline(heading[2])}
        </p>
      );
      i += 1;
      continue;
    }

    if (isListLine(line, false)) {
      const items: string[] = [];
      while (i < lines.length && isListLine(lines[i], false)) {
        items.push(lines[i].replace(/^\s*[-*+]\s+/, ""));
        i += 1;
      }
      blocks.push(
        <ul key={key++} className="my-1 list-disc space-y-1.5 pl-5 text-sm text-zinc-200">
          {items.map((item, index) => (
            <li key={index}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    if (isListLine(line, true)) {
      const items: string[] = [];
      while (i < lines.length && isListLine(lines[i], true)) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ""));
        i += 1;
      }
      blocks.push(
        <ol key={key++} className="my-1 list-decimal space-y-1.5 pl-5 text-sm text-zinc-200">
          {items.map((item, index) => (
            <li key={index}>{renderInline(item)}</li>
          ))}
        </ol>
      );
      continue;
    }

    if (/^\s*>\s?/.test(line)) {
      const quoted: string[] = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        quoted.push(lines[i].replace(/^\s*>\s?/, ""));
        i += 1;
      }
      blocks.push(
        <blockquote
          key={key++}
          className="border-l-2 border-primary/60 py-0.5 pr-2 pl-3 text-sm text-zinc-300 italic"
        >
          {renderInline(quoted.join(" "))}
        </blockquote>
      );
      continue;
    }

    const paragraph: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("```") &&
      !/^#{1,4}\s/.test(lines[i]) &&
      !isListLine(lines[i], false) &&
      !isListLine(lines[i], true) &&
      !/^\s*>/.test(lines[i])
    ) {
      paragraph.push(lines[i].trim());
      i += 1;
    }
    if (paragraph.length > 0) {
      blocks.push(
        <p key={key++} className="text-sm leading-relaxed text-zinc-200">
          {renderInline(paragraph.join(" "))}
        </p>
      );
    } else {
      blocks.push(
        <p key={key++} className="text-sm leading-relaxed text-zinc-200">
          {line}
        </p>
      );
      i += 1;
    }
  }

  return <div className="space-y-2.5">{blocks}</div>;
}
