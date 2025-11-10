import ChatPanel from "@/components/ChatPanel";
import { Button } from "@/components/ui/button";
import type { MessageType } from "@/types";
import { PanelRightClose } from "lucide-react";
import { useState } from "react";
import { useLocation, useParams } from "react-router-dom";

const Project = () => {
  const { projectId } = useParams();
  const location = useLocation();
  const { initialPrompt } = location.state || {};

  const [chatWindowOpen, setChatWindowOpen] = useState(true);

  const toggleChatWindowSize = () => {
    setChatWindowOpen((prev) => !prev);
  };
  const messages: MessageType[] = [
    {
      role: "user",
      content: initialPrompt,
    },
    {
      role: "assistant",
      content:
        "ok i ll calcuate everything and try to work hard and give you ansers",
    },
  ];

  return (
    <section className="h-screen flex flex-col bg-[#0A0A0F] text-white px-4 overflow-hidden overflow-y-hidden">
      <header className="h-10 flex items-center shrink-0">
        <div
          className={`${
            chatWindowOpen ? "w-[30%]" : "w-[10%]"
          } flex items-center justify-between transition-all duration-300 overflow-hidden`}
        >
          <h2 className="font-medium">lovable copy</h2>
          <Button
            onClick={toggleChatWindowSize}
            variant="ghost"
            size="icon"
            className="text-white"
          >
            <PanelRightClose className="w-4 h-4" />
          </Button>
        </div>
        <div
          className={`${
            chatWindowOpen ? "w-[70%]" : "w-full"
          } transition-all duration-300`}
        ></div>
      </header>

      <div className="flex flex-1 max-h-[calc(100%-40px)] overflow-hidden">
        <div
          className={`${
            chatWindowOpen ? "max-w-[30%]" : "max-w-0"
          } w-full transition-all duration-300 overflow-hidden`}
        >
          <ChatPanel messages={messages} />
        </div>

        <div
          className={`${
            chatWindowOpen ? "max-w-[70%]" : "max-w-full"
          } w-full bg-red-600 p-2 transition-all duration-300 overflow-hidden`}
        >
          Main content
        </div>
      </div>
    </section>
  );
};

export default Project;
