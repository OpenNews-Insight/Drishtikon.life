import { useState, useRef, useEffect, FormEvent, RefObject, FC } from "react";
import MarkDown from "@/components/ui/MarkDown";
import { cn } from "@/utils";
import { SidebarCloseIcon, Sparkles } from "lucide-react";
import { NewsFollowupPanelProps } from "@/types";

const NewsFollowupPanel: FC<NewsFollowupPanelProps> = ({
  onSend,
  answerHistory,
  answerLoading,
  panelOpen,
  setPanelOpen,
  relatedQuestions = [],
}) => {
  const [input, setInput] = useState<string>("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (panelOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [panelOpen]);

  const handleInputFocus = () => {
    setPanelOpen(true);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  const handleCloseModal = () => {
    setPanelOpen(false);
  };

  return (
    <>
      {!panelOpen && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-2xl px-4">
          <form
            className="flex bg-white border rounded-full shadow-2xl p-2 w-full border-foreground"
            onSubmit={handleSend}
          >
            <textarea
              ref={inputRef}
              className="flex-1 px-3 py-2 rounded-full focus:outline-none resize-none bg-transparent min-h-[2.5rem] max-h-[5rem] text-sm"
              placeholder="আপনার প্রশ্ন লিখুন…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onFocus={handleInputFocus}
              rows={2}
              maxLength={500}
            />
            <button
              type="submit"
              className="ml-2 px-4 py-2 bg-primary text-white rounded-full font-semibold hover:bg-primary/90 transition disabled:opacity-50"
              disabled={!input.trim()}
            >
              পাঠান
            </button>
          </form>
        </div>
      )}

      {panelOpen && (
        <div className="fixed z-50 flex">
          <div
            className="fixed inset-0 bg-black/40 transition-opacity"
            onClick={handleCloseModal}
            aria-label="Close chat"
          />

          <div
            className={cn(
              "fixed right-0 top-0 h-full w-[90%] sm:w-[50%] bg-white rounded-l-xl shadow-xl p-6 pe-2 flex flex-col transition-transform duration-300 ease-in-out z-50",
              panelOpen && "translate-x-0",
              !panelOpen && "translate-x-full"
            )}
          >
            <button
              className="absolute top-2 right-6 text-foreground hover:text-gray-700"
              onClick={handleCloseModal}
              aria-label="Close"
            >
              <SidebarCloseIcon size={24} />
            </button>

            <div className="mb-4 overflow-y-auto flex-1">
              {answerHistory.length === 0 && (
                <div className="text-foreground py-8">
                  <div className="mb-4 text-center">
                    এই সংবাদটি নিয়ে জানতে চাইলে এখানে লিখুন!
                  </div>
                </div>
              )}

              {answerHistory.map((item, idx) => (
                <div key={idx} className="mb-4">
                  <div className="font-semibold text-primary mb-1">
                    {item.aiSearchQuery}
                  </div>
                  <div className="text-gray-800 whitespace-pre-line">
                    <MarkDown string={item?.answer} />
                  </div>
                </div>
              ))}
              {relatedQuestions?.length > 0 && (
                <div className="flex flex-col gap-2">
                  <div className="flex gap-2 justify-normal items-center">
                    <Sparkles className="w-5 h-5" />
                    <p className="font-bold">সুপারিশকৃত প্রশ্নসমূহ:</p>
                  </div>

                  {relatedQuestions.map((rec, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="px-4 py-1 text-primary transition text-sm text-left border-b me-4 hover:underline"
                      onClick={() => {
                        onSend(rec);
                      }}
                    >
                      {rec}
                    </button>
                  ))}
                </div>
              )}
              {answerLoading && (
                <div className="text-gray-400 text-center">Loading...</div>
              )}
            </div>

            <form
              className="flex bg-white border rounded-full p-2 w-full border-foreground"
              onSubmit={handleSend}
            >
              <textarea
                ref={inputRef}
                className="flex-1 px-3 py-2 rounded-full focus:outline-none resize-none bg-transparent min-h-[2.5rem] max-h-[5rem] text-sm"
                placeholder="আপনার প্রশ্ন লিখুন…"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onFocus={handleInputFocus}
                rows={2}
                maxLength={500}
              />
              <button
                type="submit"
                className="ml-2 px-4 py-2 bg-primary text-white rounded-full font-semibold hover:bg-primary/90 transition disabled:opacity-50"
                disabled={!input.trim()}
              >
                পাঠান
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default NewsFollowupPanel;
