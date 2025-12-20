import { Send } from "lucide-react";

import { actions, MessageRole } from "../constants_";
import { useAiAssistant } from "../hooks_/useAiAssistant";
import type { AiMessage } from "../types_";
import TypingText from "./TypingText";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "~/components/ui/sheet";
import { Spinner } from "~/components/ui/spinner";

type AiAssistantProps = {
  trigger: (controls: { open: () => void }) => React.ReactNode;
  conversations: AiMessage[];
};

function AiAssistant({ trigger, conversations }: AiAssistantProps) {
  const {
    closeAssistant,
    input,
    isInputDisabled,
    loading,
    messages,
    open,

    openAssistant,
    sendMessage,
    setInput,
    typedMessageIds,
    handleAssistantTypingComplete,
  } = useAiAssistant({
    initialMessages: conversations,
  });

  return (
    <>
      {trigger({ open: () => openAssistant() })}

      <Sheet
        onOpenChange={(val) => {
          if (!val) return closeAssistant();
          openAssistant();
        }}
        open={open}
      >
        <SheetContent className="w-[380px] p-0" side="right">
          <div className="flex flex-col h-full">
            <SheetHeader className="px-4 py-3 border-b">
              <SheetTitle>AI Assistant</SheetTitle>
            </SheetHeader>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {messages.map((msg, index) => {
                const isAssistant = msg.role === MessageRole.Assistant;
                const isLastMessage = index === messages.length - 1;
                const hasTyped = typedMessageIds.has(msg.id);

                return (
                  <div
                    className={`flex ${
                      isAssistant ? "justify-start" : "justify-end"
                    }`}
                    key={msg.id}
                  >
                    <div
                      className={`max-w-[85%] rounded-lg px-3 py-2 text-sm leading-relaxed ${
                        isAssistant
                          ? "bg-muted text-foreground"
                          : "bg-primary text-primary-foreground"
                      }`}
                    >
                      <p className="mb-1 text-xs font-medium opacity-70">
                        {isAssistant ? "AI Assistant" : "You"}
                      </p>

                      <p className="w-full">
                        {isAssistant && isLastMessage && !hasTyped ? (
                          <TypingText
                            onComplete={() =>
                              handleAssistantTypingComplete(msg.id)
                            }
                            text={msg.content}
                          />
                        ) : (
                          msg.content
                        )}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="px-4 py-3 border-t space-y-3">
              <form
                className="flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
              >
                <Input
                  disabled={isInputDisabled || loading}
                  onChange={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    setInput(e.target.value);
                  }}
                  placeholder="Ask me anything..."
                  value={input}
                />
                <Button
                  disabled={!input || isInputDisabled}
                  onClick={sendMessage}
                  size="icon"
                >
                  {loading ? <Spinner /> : <Send className="w-4 h-4" />}
                </Button>
              </form>

              {/* Contextual Actions */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">
                  Contextual Actions
                </p>

                {actions.map((action) => (
                  <Button
                    className="w-full justify-start gap-2"
                    key={action.id}
                    onClick={action.onClick}
                    variant="outline"
                  >
                    {action.icon}
                    {action.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

export default AiAssistant;
