import { useEffect, useRef, useState, useCallback, FC } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Rnd } from "react-rnd";
import { cn } from "../../../utils";
import PanelModeSelect from "./PanelModeSelect";
import MessagesList from "./MessagesList";
import RelatedQuestions from "./RelatedQuestions";
import FollowUpForm from "./FollowUpForm";
import { useIsMobile } from "@/hooks";
import { AnalysisFollowupPanelProps, Message, PanelModeValue } from "@/types";

const AnalysisFollowupPanel: FC<AnalysisFollowupPanelProps> = ({
  input,
  setInput,
  onSend,
  panelOpen,
  setPanelOpen,
  relatedQuestions = [],
}) => {
  const [activeQuestion, setActiveQuestion] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [panelMode, setPanelMode] = useState<PanelModeValue>("docked");

  const messageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollWrapperRef = useRef<HTMLDivElement | null>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (panelMode === "closed" && panelOpen) {
      setPanelOpen(false);
      setPanelMode("docked");
    }
  }, [panelMode, panelOpen, setPanelOpen]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [panelMode]);

  const closePanel = useCallback(() => {
    setPanelOpen(false);
    setPanelMode("docked");
  }, [setPanelOpen, setPanelMode]);

  const sendMessage = useCallback(
    (query: string) => {
      if (!query.trim()) return;

      setInput("");
      setActiveQuestion(query);

      const message: Message = {
        id: Date.now(),
        aiSearchQuery: query,
        answer: "Loading...",
        loading: true,
        citations: [],
      };

      setMessages((prev) => [...prev, message]);

      setTimeout(() => {
        const lastEl = messageRefs.current[messages.length];
        if (lastEl) {
          lastEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 150);

      onSend(query, (response, citations = []) => {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === message.id
              ? { ...msg, answer: response, citations, loading: false }
              : msg
          )
        );
      });
    },
    [messages.length, onSend, setInput]
  );

  const panelContent = (
    <div className="flex flex-col h-full min-h-0">
      <div
        className={cn(
          "sticky bg-background py-3 px-6 border-b border-border flex items-center justify-between top-0",
          !activeQuestion && "justify-end"
        )}
        style={{ zIndex: 10 }}
      >
        {activeQuestion && (
          <span className="text-primary text-base font-semibold truncate capitalize me-3">
            Q: {activeQuestion}
          </span>
        )}

        <PanelModeSelect panelMode={panelMode} setPanelMode={setPanelMode} />
      </div>

      <div
        ref={scrollWrapperRef}
        className="flex-1 min-h-0 overflow-y-auto px-6 pr-4 py-4 space-y-5 bg-white dark:bg-background scroll-smooth"
      >
        <MessagesList
          messages={messages}
          messageRefs={messageRefs}
          panelMode={panelMode}
        />

        <RelatedQuestions
          relatedQuestions={relatedQuestions}
          onSend={sendMessage}
        />
      </div>

      <FollowUpForm input={input} setInput={setInput} onSend={sendMessage} />
    </div>
  );

  if (!panelOpen || panelMode === "closed") return null;

  if (panelMode === "fullscreen") {
    return (
      <AnimatePresence>
        <motion.div
          className="fixed top-0 left-1 bottom-0 right-1 bg-background/20 backdrop-blur-sm z-[1001]"
          onClick={closePanel}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        />

        <motion.div
          key="ai-panel-fullscreen"
          className="fixed top-0 left-1 bottom-0 right-1 bg-background text-foreground z-[1001] flex flex-col"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{
            opacity: 0,
            scale: 0.95,
            transition: { duration: 0.3, ease: "easeInOut" },
          }}
        >
          {panelContent}
        </motion.div>
      </AnimatePresence>
    );
  }

  if (panelMode === "floating") {
    const defaultWidth = isMobile ? 300 : 600;
    const defaultHeight = isMobile ? 500 : 510;
    const defaultX = isMobile ? 30 : 100;
    const defaultY = 100;

    return (
      <>
        <motion.div
          className="fixed inset-0 bg-background/20 backdrop-blur-sm z-[200]"
          onClick={closePanel}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        />

        <Rnd
          default={{
            x: defaultX,
            y: defaultY,
            width: defaultWidth,
            height: defaultHeight,
          }}
          minWidth={350}
          minHeight={300}
          bounds="window"
          dragHandleClassName="panel-drag-handle"
          enableResizing={{
            top: true,
            right: true,
            bottom: true,
            left: true,
            topRight: true,
            bottomRight: true,
            bottomLeft: true,
            topLeft: true,
          }}
          className="z-[1001] bg-background shadow-xl rounded-lg border border-border fixed flex flex-col overflow-clip h-full"
        >
          {panelContent}
        </Rnd>
      </>
    );
  }

  return (
    <AnimatePresence>
      {panelOpen && panelMode === "docked" && (
        <>
          <motion.div
            className="fixed inset-0 bg-background/20 backdrop-blur-sm z-[200]  "
            onClick={closePanel}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            key="ai-panel-docked"
            initial={{ opacity: 0, scale: 0.95, x: 200 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{
              opacity: 0,
              x: 100,
              y: 200,
              scale: 0.6,
              transition: { duration: 0.4, ease: "easeInOut" },
            }}
            className="fixed right-[2px] top-0 bottom-[1px] w-[90%] sm:w-[50%] max-w-2xl bg-background text-foreground  shadow-xl flex flex-col z-[1001] border-border border-l-2"
          >
            {panelContent}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AnalysisFollowupPanel;
