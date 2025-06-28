import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
const MarkDown = ({ string }) => {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        table: ({ node, ...props }) => (
          <div className="overflow-x-auto">
            <table
              className="max-w-full border-collapse border border-gray-300"
              {...props}
            />
          </div>
        ),
        th: ({ node, ...props }) => (
          <th
            className="border border-gray-300 px-4 py-2 bg-gray-100"
            {...props}
          />
        ),
        td: ({ node, ...props }) => (
          <td className="border border-gray-300 px-4 py-2" {...props} />
        ),
        a: ({ node, href, children, ...props }) => {
          if (href && href.startsWith("#citation-")) {
            const citationNumber = href.replace("#citation-", "");
            return (
              <sup id={`citation-ref-${citationNumber}`}>
                <a
                  href={href}
                  {...props}
                  className="text-primary underline me-1"
                  aria-label={`Go to citation ${citationNumber}`}
                >
                  [{children}]
                </a>
              </sup>
            );
          }
          return (
            <a
              href={href}
              {...props}
              className="text-primary underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {children}
            </a>
          );
        },
        sup: ({ node, ...props }) => (
          <sup {...props} className="cursor-pointer text-primary" />
        ),
      }}
    >
      {string}
    </ReactMarkdown>
  );
};

export default MarkDown;
