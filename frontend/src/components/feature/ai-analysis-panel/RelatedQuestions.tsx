import { RelatedQuestionsProps } from "@/types";
import { Lightbulb, Sparkles } from "lucide-react";
import { FC } from "react";

const RelatedQuestions: FC<RelatedQuestionsProps> = ({
  relatedQuestions,
  onSend,
}) => {
  if (!Array.isArray(relatedQuestions) || relatedQuestions.length === 0) {
    return null;
  }

  return (
    <div className="pt-5">
      <div className="flex items-center gap-2 mb-3 text-foreground text-base font-semibold">
        <Lightbulb className="text-primary" size={22} />
        সুপারিশকৃত প্রশ্নসমূহ:
      </div>
      <div className="grid gap-2 sm:grid-cols-1 md:grid-cols-2 place-items-center">
        {relatedQuestions.map((rec, idx) => (
          <button
            key={idx}
            onClick={() => onSend(rec)}
            className="group flex gap-2 items-start text-left w-full bg-white dark:bg-gray-900 border border-border rounded-lg p-3 text-sm text-foreground hover:shadow-md transition hover:border-primary hover:ring-1 hover:ring-primary shadow-lg"
            type="button"
          >
            <Sparkles className="w-4 h-4 text-primary mt-1" />
            <span className="leading-snug">{rec}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default RelatedQuestions;
