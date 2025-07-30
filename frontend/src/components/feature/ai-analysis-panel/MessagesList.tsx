import { FC } from "react";

import { Lightbulb } from "lucide-react";
import { MessagesListProps } from "@/types";
import { cn } from "@/utils";
import MarkDown from "@/components/ui/MarkDown";

const MessagesList: FC<MessagesListProps> = ({
  messages,
  messageRefs,
  panelMode,
}) => {
  return (
    <>
      {messages?.length === 0 ? (
        <div
          className={cn(
            "flex flex-col items-center justify-center",
            "mt-14 px-6 py-8 rounded-lg",
            "bg-gray-50 dark:bg-gray-800",
            "text-gray-700 dark:text-gray-300",
            "max-w-md mx-auto",
            "shadow-md"
          )}
          role="alert"
          aria-live="polite"
        >
          <Lightbulb className="w-10 h-10 mb-3 text-yellow-400" />
          <h3 className="text-lg font-semibold mb-1">
            কোনো কথোপকথন শুরু হয়নি
          </h3>
          <p className="text-center text-sm opacity-70 max-w-xs">
            আপনার যেকোনো সংবাদ, বিষয় বা প্রশ্ন বাংলায় লিখুন। আমাদের AI সহকারী
            বিস্তারিত উত্তর এবং প্রাসঙ্গিক তথ্য দেবে।
          </p>
        </div>
      ) : (
        messages.map((msg, idx) => (
          <div
            key={msg.id}
            className="mb-6"
            ref={(el) => {
              if (messageRefs.current) {
                messageRefs.current[idx] = el;
              }
            }}
          >
            <div className="mb-2 text-right">
              <div
                className={cn(
                  "inline-block max-w-[90%] bg-primary text-white px-4 py-3 rounded-xl",
                  "text-base font-semibold capitalize",
                  panelMode === "fullscreen" && "max-w-6xl"
                )}
              >
                {msg.aiSearchQuery}
              </div>
            </div>

            <div className="text-left">
              <div
                className={cn(
                  "max-w-[90%] bg-input border border-border px-4 py-3 rounded-xl",
                  "text-sm text-text-base",
                  panelMode === "fullscreen" && "max-w-6xl"
                )}
              >
                {msg.loading ? (
                  <div className="font-semibold animate-pulse flex justify-center items-center h-20">
                    এআই চিন্তা করছে...
                  </div>
                ) : (
                  <MarkDown string={msg.answer} />
                )}
              </div>

              {msg.citations && msg.citations.length > 0 && (
                <div className="mt-4 border-t border-border pt-2 text-sm text-gray-600 dark:text-gray-400 px-6">
                  <p className="font-semibold my-3">তথ্যসূত্র:</p>
                  <ul className="list-disc list-outside space-y-1">
                    {msg.citations.map((citation, i) => (
                      <li key={i}>
                        <a
                          href={citation}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary underline hover:text-primary/80 transition break-words truncate line-clamp-1"
                        >
                          {citation}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ))
      )}
    </>
  );
};

export default MessagesList;
