import { useEffect, useRef, useState } from "react";
import { renderMarkdown } from "../../utils/markdown";

interface TypewriterTextProps {
  text: string;
  onDone?: () => void;
}

const CHARS_PER_TICK = 3;
const TICK_MS = 14;

export default function TypewriterText({ text, onDone }: TypewriterTextProps) {
  const [visible, setVisible] = useState("");
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index += CHARS_PER_TICK;
      setVisible(text.slice(0, index));
      if (index >= text.length) {
        clearInterval(interval);
        onDoneRef.current?.();
      }
    }, TICK_MS);
    return () => clearInterval(interval);
  }, [text]);

  return <>{renderMarkdown(visible)}</>;
}
