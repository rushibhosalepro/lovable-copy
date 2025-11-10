import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { generateMsgId } from "@/utilts";
import axios from "axios";
import { ArrowUp, Paperclip, Plus } from "lucide-react";
import { useState } from "react";

import { useNavigate } from "react-router-dom";

const Home = () => {
  const [prompt, setPrompt] = useState<string>("");
  const navigate = useNavigate();
  const generateProject = async () => {
    try {
      if (prompt === "") return;
      const usrMsgId = generateMsgId("umsg");
      const aiMsgId = generateMsgId("aimsg");
      const response = await axios.post("http://localhost:3002/projects", {
        description: prompt,
        initial_message: {
          id: usrMsgId,
          message: prompt,
          ai_message_id: aiMsgId,
          files: [],
        },

        prompt,
      });
      if (response.status === 201) {
        return navigate(`/projects/${response.data.id}`, {
          state: { initialPrompt: prompt },
        });
      }
    } catch (error) {}
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#0A0A0F] text-white flex flex-col">
      <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-4">
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold">Lovable.copy</span>
        </div>
      </nav>
      <section className="flex flex-col items-center justify-center flex-1 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-3 leading-tight">
          Build something{" "}
          <span className="bg-linear-to-r from-purple-400 via-pink-500 to-orange-400 bg-clip-text text-transparent">
            💜 Lovable.copy
          </span>
        </h1>
        <p className="text-gray-400 text-xl mb-12">
          Create apps and websites by chatting with AI
        </p>

        <Card className="w-full max-w-3xl rounded-3xl border border-white/10 bg-[#111] p-0 backdrop-blur-md shadow-2xl">
          <div className="flex flex-col gap-3 p-4">
            <Textarea
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  generateProject();
                }
              }}
              value={prompt}
              onChange={(e) => {
                setPrompt(e.target.value);
              }}
              placeholder="Ask lovable.copy to create a blog"
              className="min-h-24 resize-none md:text-base border-none bg-transparent text-white placeholder:text-gray-500 focus-visible:ring-0"
            />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="rounded-full text-gray-400 hover:text-white hover:bg-white/10"
                >
                  <Plus className="h-5 w-5" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  className="rounded-full text-gray-400 hover:text-white hover:bg-white/10 px-3"
                >
                  <Paperclip className="h-4 w-4 mr-1" />
                  Attach
                </Button>
              </div>

              <Button
                onClick={generateProject}
                size="icon"
                disabled={prompt === ""}
                className="rounded-full bg-gray-500 text-white "
              >
                <ArrowUp className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </Card>
      </section>
    </main>
  );
};

export default Home;
