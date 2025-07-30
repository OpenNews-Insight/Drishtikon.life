import {
  useEffect,
  useState,
  KeyboardEvent,
  FormEvent,
  ChangeEvent,
  FC,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tooltip } from "@mui/material";
import { MessageCircle } from "lucide-react";
import AnalysisFollowupPanel from "../ai-analysis-panel";
import AutoResizeTextarea from "@/components/ui/AutoResizeTextarea";
import axios from "axios";
import { cn } from "@/utils";
import { INewsArticleFollowupProps, PerplexityResponse } from "@/types";

const AnalysisFollowup: FC<INewsArticleFollowupProps> = ({ newsArticle }) => {
  const PERPLEXITY_API_KEY = import.meta.env
    .VITE_APP_PERPLEXITY_API_KEY as string;

  const [animKey, setAnimKey] = useState<number>(0);
  const [panelOpen, setPanelOpen] = useState<boolean>(false);
  const [showInputBar, setShowInputBar] = useState<boolean>(true);
  const [animateOut, setAnimateOut] = useState<boolean>(false);
  const [relatedQuestions, setRelatedQuestions] = useState<string[]>([]);
  const [input, setInput] = useState<string>("");
  const [inputFocused, setInputFocused] = useState<boolean>(false);

  useEffect(() => {
    setAnimKey((key) => key + 1);
    setShowInputBar(false);
    setAnimateOut(false);
    const timeoutId = setTimeout(() => setShowInputBar(true), 50);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    setRelatedQuestions(newsArticle?.info?.recommendations || []);
  }, [newsArticle]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "/") {
        e.preventDefault();
        setPanelOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown as any);
    return () => window.removeEventListener("keydown", onKeyDown as any);
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout | undefined;
    let animateTimeout: NodeJS.Timeout | undefined;

    if (!inputFocused && showInputBar && !panelOpen) {
      timer = setTimeout(() => {
        setAnimateOut(true);
        animateTimeout = setTimeout(() => {
          setShowInputBar(false);
          setAnimateOut(false);
        }, 600);
      }, 3000);
    }

    return () => {
      if (timer) clearTimeout(timer);
      if (animateTimeout) clearTimeout(animateTimeout);
    };
  }, [inputFocused, showInputBar, panelOpen]);

  const handleQuickSend = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim()) return;
    setPanelOpen(true);
  };

  const handleSearch = async (
    query: string,
    returnAnswer: (answer: string, citations?: any) => void
  ) => {
    if (!query) return;

    setPanelOpen(true);

    const systemPrompt = `
You are an expert Bangladeshi journalist specializing in Bangla news reporting.

Here are the details of the current news article:
${JSON.stringify(newsArticle)}

Instructions:
- Answer all questions only using the information and context from the above news article.
- Provide your response in clear, accurate, and professional Bangla.
- Whenever possible, include important facts, background, and context from the article to enrich your answer.
- Do not fabricate information or go beyond the content of the article.

Always maintain the tone and style of a reputable Bangladeshi newspaper journalist.
`.trim();

    const messages = [
      { role: "system", content: systemPrompt },
      { role: "user", content: query },
    ];

    try {
      const response = await axios.post<PerplexityResponse>(
        "https://api.perplexity.ai/chat/completions",
        {
          model: "sonar",
          messages,
          max_tokens: 2500,
          temperature: 0.5,
          return_related_questions: true,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${PERPLEXITY_API_KEY}`,
          },
        }
      );

      const data = response.data;
      const citations = data?.citations;
      const answer =
        data?.choices?.[0]?.message?.content ?? "No answer generated.";

      returnAnswer(answer, citations);
      setRelatedQuestions(data.related_questions || []);
    } catch (err) {
      console.error(err?.response?.data ?? err.message ?? "Unexpected error");
      returnAnswer(" Failed to generate answer. Please try again later.");
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {!panelOpen && showInputBar && (
          <motion.div
            key={`input-bar-${animKey}`}
            initial={{ opacity: 0, scale: 0.9, y: -1000 }}
            animate={
              animateOut
                ? {
                    opacity: 0,
                    scale: 0,
                    x: 1000,
                    y: 10,
                    transition: { duration: 1.0, ease: "easeInOut" },
                  }
                : {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    transition: { duration: 1.3, ease: "easeInOut" },
                  }
            }
            className="fixed bottom-[18px] z-[1200] w-screen px-2"
          >
            <div className="flex justify-center items-center w-full z-[1200]">
              <div className="w-full max-w-2xl flex flex-col">
                <motion.form
                  key={`form-${animKey}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.6 }}
                  onSubmit={handleQuickSend}
                  className="flex items-end bg-background border-border border-2 rounded-lg shadow-2xl  p-2 w-full"
                >
                  <AutoResizeTextarea
                    value={input}
                    onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                      setInput(e.target.value)
                    }
                    onKeyDown={(e: KeyboardEvent<HTMLTextAreaElement>) =>
                      e.key === "Enter" &&
                      !e.shiftKey &&
                      handleQuickSend(e as any)
                    }
                    onFocus={() => setInputFocused(true)}
                    onBlur={() => setInputFocused(false)}
                    className="flex-grow bg-transparent px-3 py-2 rounded text-foreground focus:outline-none resize-none max-h-[300px] scrollbar-hide"
                  />
                  <button
                    type="submit"
                    className="ml-2 px-4 py-2 bg-primary text-white rounded-full font-semibold hover:bg-primary/90 transition h-max"
                    disabled={!input.trim()}
                  >
                    পাঠান
                  </button>
                </motion.form>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!panelOpen && (
        <Tooltip
          title="সহায়ক খুলতে ব্যবহার করুন (Ctrl + /)"
          arrow
          placement="top"
        >
          <motion.button
            onClick={() => setPanelOpen(true)}
            title="সহায়ক খুলতে ব্যবহার করুন (Ctrl + /)"
            aria-label="এআই সহায়ক চ্যাট প্যানেল খুলুন"
            className={cn(
              "fixed z-[1000] bottom-5 right-5 flex items-center justify-center",
              "w-14 h-14 rounded-full shadow-lg",
              "bg-gradient-to-tr from-primary to-primaryDark",
              "text-white",
              "ring-2 ring-primary/70 focus:ring-primary/90 focus:outline-none",
              "hover:brightness-110 active:scale-95 transition duration-200 ease-in-out",
              "focus-visible:ring-4",
              "cursor-pointer",
              "bg-white/20 backdrop-blur-md"
            )}
            whileTap={{ scale: 0.9 }}
          >
            <MessageCircle size={23} className="drop-shadow-md" />
          </motion.button>
        </Tooltip>
      )}

      <AnalysisFollowupPanel
        input={input}
        setInput={setInput}
        onSend={handleSearch}
        panelOpen={panelOpen}
        setPanelOpen={setPanelOpen}
        relatedQuestions={relatedQuestions}
      />
    </>
  );
};

export default AnalysisFollowup;
