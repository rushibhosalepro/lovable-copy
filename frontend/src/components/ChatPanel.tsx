import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { MessageType } from "@/types";
import { ArrowUp } from "lucide-react";
import type { FC } from "react";
import { useEffect, useRef } from "react";

interface ChatPanelProps {
  messages: MessageType[];
}

const ChatPanel: FC<ChatPanelProps> = ({ messages }) => {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col h-[calc(100%-5px)] bg-[#0A0A0F] text-white">
      {/* messages section */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
        {messages.map((msg, index) => {
          const isUser = msg.role === "user";

          return (
            <div
              key={index}
              className={`flex items-start gap-2 ${
                isUser ? "flex-row-reverse " : ""
              }`}
            >
              <div
                className={`flex flex-col ${
                  isUser ? "items-end" : "items-start"
                } gap-1`}
              >
                <div
                  className={`text-base text-white/80 font-medium over leading-relaxed p-4 rounded-lg relative ${
                    isUser ? "w-fit max-w-[340px] bg-zinc-900" : ""
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* input form */}
      <form className="p-3">
        <div className="relative border border-zinc-500/70 rounded-3xl bg-[#111] p-3 flex flex-col">
          <Textarea
            className="w-full max-h-[35vh] shadow-none bg-transparent text-gray-300 md:text-lg placeholder:text-gray-500 resize-none border-none outline-none focus-visible:ring-0 overflow-hidden p-2 scrollbar-hide"
            placeholder="Ask lovable"
            rows={1}
            autoFocus
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
              }
            }}
          />
          <div className="flex justify-end pt-2">
            <Button
              size="icon"
              className="w-8 h-8 rounded-full bg-gray-600 hover:bg-gray-500 transition"
            >
              <ArrowUp className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ChatPanel;
