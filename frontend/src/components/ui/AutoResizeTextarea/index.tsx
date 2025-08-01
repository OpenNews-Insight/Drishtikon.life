import { AutoResizeTextareaProps } from "@/types";
import { useEffect, useRef, FC } from "react";

const AutoResizeTextarea: FC<AutoResizeTextareaProps> = ({
  value,
  onChange,
  onKeyDown,
  disabled,
  className = "",
  ...props
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      const scrollHeight = textareaRef.current.scrollHeight;
      const newHeight = Math.min(Math.max(scrollHeight, 30), 200);
      textareaRef.current.style.height = `${newHeight}px`;
    }
  }, [value]);

  return (
    <textarea
      ref={textareaRef}
      rows={1}
      value={value}
      onChange={onChange}
      onKeyDown={onKeyDown}
      disabled={disabled}
      placeholder="আপনার প্রশ্ন লিখুন…"
      className={`${className} resize-none overflow-auto min-h-[30px]`}
      {...props}
    />
  );
};

export default AutoResizeTextarea;
