import { ChangeEvent, FC, FormEvent } from "react";
import AutoResizeTextarea from "@/components/ui/AutoResizeTextarea";
import { FollowUpFormProps } from "@/types";

const FollowUpForm: FC<FollowUpFormProps> = ({ input, setInput, onSend }) => {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSend(input.trim());
  };

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  return (
    <div className="flex justify-center items-center w-full bg-background">
      <form
        onSubmit={handleSubmit}
        className="flex items-end bg-white border border-border shadow-xl rounded-3xl p-2 m-4 w-full max-w-2xl"
      >
        <AutoResizeTextarea
          value={input}
          onChange={handleChange}
          className="flex-grow bg-transparent px-3 py-2 rounded text-foreground focus:outline-none resize-none max-h-[300px] scrollbar-hide"
          placeholder="আপনার প্রশ্ন লিখুন…"
        />
        <button
          type="submit"
          className="ml-2 px-4 py-2 bg-primary text-white rounded-full font-semibold hover:bg-primary/90 transition disabled:opacity-50 h-max"
          disabled={!input.trim()}
        >
          পাঠান
        </button>
      </form>
    </div>
  );
};

export default FollowUpForm;
