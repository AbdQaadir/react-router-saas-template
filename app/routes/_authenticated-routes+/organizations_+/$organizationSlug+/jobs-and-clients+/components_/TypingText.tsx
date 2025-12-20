import { useEffect, useState } from "react";

type TypingTextProps = {
  text: string;
  onComplete?: () => void;
  onTyping?: () => void;
  speed?: number;
};

function TypingText({ text, speed = 20, onComplete }: TypingTextProps) {
  const [visibleText, setVisibleText] = useState("");

  useEffect(() => {
    let index = 0;
    setVisibleText("");

    const interval = setInterval(() => {
      index++;
      setVisibleText(text.slice(0, index));

      if (index >= text.length) {
        clearInterval(interval);
        onComplete?.();
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, onComplete]);

  return <>{visibleText}</>;
}

export default TypingText;
