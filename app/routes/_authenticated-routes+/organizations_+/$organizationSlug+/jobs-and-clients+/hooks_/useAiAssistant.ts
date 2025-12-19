import { useCallback, useState } from "react";

import { MessageRole } from "../constants_";
import type { AiMessage } from "../types_";
import { getRandomAiResponse } from "../utils_";

type UseAiAssistantOptions = {
  initialMessages: AiMessage[];
};

export function useAiAssistant({ initialMessages }: UseAiAssistantOptions) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<AiMessage[]>(initialMessages);

  const [typedMessageIds, setTypedMessageIds] = useState<Set<string>>(
    () => new Set(initialMessages.map((m) => m.id)),
  );

  const [loading, setLoading] = useState(false);
  const [isInputDisabled, setIsInputDisabled] = useState(false);

  const openAssistant = () => setOpen(true);
  const closeAssistant = () => setOpen(false);

  const simulateAiResponse = useCallback(() => {
    setLoading(true);
    setIsInputDisabled(true);

    setTimeout(() => {
      const response = getRandomAiResponse();

      const aiMessageId = `m${Date.now() + 1}`;

      setMessages((prev) => {
        return [
          ...prev,
          {
            content: response,
            id: aiMessageId,
            role: MessageRole.Assistant,
          },
        ];
      });

      setLoading(false);
      setIsInputDisabled(false);
    }, 1200);
  }, []);

  const sendMessage = useCallback(() => {
    if (!input.trim()) return;

    const userMessageId = `m${Date.now()}`;

    setMessages((prev) => [
      ...prev,
      { content: input, id: userMessageId, role: MessageRole.User },
    ]);
    setInput("");
    simulateAiResponse();
  }, [input, simulateAiResponse]);

  const handleAssistantTypingComplete = (messageId: string) => {
    setTypedMessageIds((prev) => {
      const next = new Set(prev);
      next.add(messageId);
      return next;
    });

    setIsInputDisabled(false);
    setLoading(false);
  };

  return {
    closeAssistant,
    handleAssistantTypingComplete,
    input,
    isInputDisabled,
    loading,
    messages,
    open,

    // actions
    openAssistant,
    sendMessage,
    setInput,
    typedMessageIds,
  };
}
