import { useState, useRef, useEffect } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import MessageCircle from "lucide-react/dist/esm/icons/message-circle";
import X from "lucide-react/dist/esm/icons/x";
import Send from "lucide-react/dist/esm/icons/send";
import Bot from "lucide-react/dist/esm/icons/bot";
import User from "lucide-react/dist/esm/icons/user";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/agent/messages" }),
  });

  const isStreaming = status === "streaming" || status === "submitted";

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, status]);

  const handleSend = () => {
    const text = input.trim();
    if (!text || isStreaming) return;
    setInput("");
    sendMessage({ text });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Extract text from message parts
  const getMessageText = (msg: UIMessage) => {
    return msg.parts
      .filter((p): p is Extract<typeof p, { type: "text" }> => p.type === "text")
      .map((p) => p.text)
      .join("");
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-6 right-6 z-[9999] w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 ${
          open
            ? "bg-[#1A1A2E] rotate-0"
            : "bg-gradient-to-br from-[#1E56A0] to-[#0F2B5B] animate-pulse hover:animate-none"
        }`}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white" />
        )}
      </button>

      {/* Chat Panel */}
      <div
        className={`fixed bottom-24 right-6 z-[9998] w-[380px] max-w-[calc(100vw-48px)] rounded-2xl shadow-2xl border border-[#E2E8F0] bg-white flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right ${
          open
            ? "scale-100 opacity-100 pointer-events-auto"
            : "scale-90 opacity-0 pointer-events-none"
        }`}
        style={{ height: "min(520px, calc(100vh - 140px))" }}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0F2B5B] to-[#1E56A0] px-5 py-4 flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-white font-semibold text-sm">Number One Support</p>
            <p className="text-white/60 text-xs">Usually replies instantly</p>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span className="text-white/60 text-xs">Online</span>
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#F8FAFC]">
          {messages.length === 0 && (
            <div className="text-center py-8">
              <div className="w-12 h-12 rounded-full bg-[#1E56A0]/10 flex items-center justify-center mx-auto mb-3">
                <Bot className="w-6 h-6 text-[#1E56A0]" />
              </div>
              <p className="text-[#1A1A2E] font-semibold text-sm">
                Hi! I'm here to help.
              </p>
              <p className="text-[#64748B] text-xs mt-1">
                Ask me about our services, pricing, or MTD compliance.
              </p>
              {/* Quick actions */}
              <div className="flex flex-wrap gap-2 justify-center mt-4">
                {["What's your pricing?", "Tell me about MTD", "How do I switch?"].map(
                  (q) => (
                    <button
                      key={q}
                      onClick={() => {
                        setInput("");
                        sendMessage({ text: q });
                      }}
                      className="text-xs border border-[#1E56A0]/30 text-[#1E56A0] rounded-full px-3 py-1.5 hover:bg-[#1E56A0]/5 transition-colors"
                    >
                      {q}
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          {messages.map((msg) => {
            const text = getMessageText(msg);
            if (!text) return null;
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id}
                className={`flex gap-2 ${isUser ? "justify-end" : "justify-start"}`}
              >
                {!isUser && (
                  <div className="w-7 h-7 rounded-full bg-[#1E56A0]/10 flex items-center justify-center shrink-0 mt-1">
                    <Bot className="w-3.5 h-3.5 text-[#1E56A0]" />
                  </div>
                )}
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    isUser
                      ? "bg-[#1E56A0] text-white rounded-br-md"
                      : "bg-white text-[#1A1A2E] border border-[#E2E8F0] rounded-bl-md shadow-sm"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{text}</p>
                </div>
                {isUser && (
                  <div className="w-7 h-7 rounded-full bg-[#E63946]/10 flex items-center justify-center shrink-0 mt-1">
                    <User className="w-3.5 h-3.5 text-[#E63946]" />
                  </div>
                )}
              </div>
            );
          })}

          {isStreaming && messages[messages.length - 1]?.role !== "assistant" && (
            <div className="flex gap-2 justify-start">
              <div className="w-7 h-7 rounded-full bg-[#1E56A0]/10 flex items-center justify-center shrink-0 mt-1">
                <Bot className="w-3.5 h-3.5 text-[#1E56A0]" />
              </div>
              <div className="bg-white border border-[#E2E8F0] rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-[#94A3B8] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 bg-[#94A3B8] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 bg-[#94A3B8] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="shrink-0 border-t border-[#E2E8F0] bg-white px-4 py-3">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your question..."
              className="flex-1 text-sm text-[#1A1A2E] placeholder:text-[#94A3B8] outline-none bg-[#F8FAFC] rounded-xl px-4 py-2.5 border border-[#E2E8F0] focus:border-[#1E56A0] focus:ring-1 focus:ring-[#1E56A0]/20 transition-all"
              disabled={isStreaming}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isStreaming}
              className="w-10 h-10 rounded-xl bg-[#1E56A0] text-white flex items-center justify-center shrink-0 hover:bg-[#0F2B5B] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <p className="text-[10px] text-[#94A3B8] text-center mt-2">
            Powered by Number One Accounting
          </p>
        </div>
      </div>
    </>
  );
}
