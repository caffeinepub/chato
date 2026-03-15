import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { detectIntent, generateId } from "@/utils/chatbot";
import type { ChatMessage } from "@/utils/chatbot";
import { Leaf, MessageCircle, Send, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "bot",
  content:
    "Welcome to Chato. Whether you are looking to source organic matcha for your business or discover it for yourself, we are happy to assist you. How can we help you today?",
  timestamp: new Date(),
};

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messageCount = messages.length;

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll on message/typing changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messageCount, isTyping]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const sendMessage = () => {
    const text = inputValue.trim();
    if (!text || isTyping) return;

    const userMsg: ChatMessage = {
      id: generateId(),
      role: "user",
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      const response = detectIntent(text);
      const botMsg: ChatMessage = {
        id: generateId(),
        role: "bot",
        content: response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 800);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="w-[360px] max-w-[calc(100vw-3rem)] bg-background border border-border shadow-chat overflow-hidden flex flex-col"
            style={{ height: "520px" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-primary">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 bg-primary-foreground/20 flex items-center justify-center">
                  <Leaf className="w-3.5 h-3.5 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-primary-foreground font-body font-medium text-sm">
                    Chato Assistant
                  </p>
                  <p className="text-primary-foreground/70 font-body text-xs">
                    here to help
                  </p>
                </div>
              </div>
              <Button
                data-ocid="chatbot.close_button"
                size="icon"
                variant="ghost"
                className="w-7 h-7 text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground"
                onClick={() => setIsOpen(false)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 px-4 py-3" ref={scrollRef as any}>
              <div className="flex flex-col gap-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {msg.role === "bot" && (
                      <div className="w-6 h-6 bg-accent flex items-center justify-center mr-2 mt-1 shrink-0">
                        <Leaf className="w-3 h-3 text-primary" />
                      </div>
                    )}
                    <div
                      className={`${
                        msg.role === "bot"
                          ? "chat-bubble-bot"
                          : "chat-bubble-user"
                      } whitespace-pre-wrap leading-relaxed font-body`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}

                {/* Typing indicator */}
                <AnimatePresence>
                  {isTyping && (
                    <motion.div
                      data-ocid="chatbot.loading_state"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="flex justify-start"
                    >
                      <div className="w-6 h-6 bg-accent flex items-center justify-center mr-2 mt-1 shrink-0">
                        <Leaf className="w-3 h-3 text-primary" />
                      </div>
                      <div className="chat-bubble-bot flex items-center gap-1.5 py-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-dot-pulse [animation-delay:0ms]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-dot-pulse [animation-delay:200ms]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-dot-pulse [animation-delay:400ms]" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollArea>

            {/* Input Area */}
            <div className="px-4 py-3 border-t border-border bg-card">
              <div className="flex gap-2">
                <Input
                  ref={inputRef}
                  data-ocid="chatbot.input"
                  placeholder="Type your question..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isTyping}
                  className="flex-1 text-sm rounded-none border-border focus-visible:ring-primary font-body"
                />
                <Button
                  data-ocid="chatbot.submit_button"
                  size="icon"
                  className="shrink-0 bg-primary hover:bg-primary/90 rounded-none"
                  onClick={sendMessage}
                  disabled={!inputValue.trim() || isTyping}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-muted-foreground font-body text-xs mt-2 text-center">
                Press Enter to send
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        data-ocid="chatbot.toggle_button"
        onClick={() => setIsOpen((v) => !v)}
        className="w-13 h-13 w-[52px] h-[52px] bg-primary text-primary-foreground shadow-chat flex items-center justify-center"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="w-5 h-5" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <MessageCircle className="w-5 h-5" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
