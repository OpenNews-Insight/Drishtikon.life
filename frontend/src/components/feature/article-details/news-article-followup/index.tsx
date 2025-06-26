import { FC, useEffect, useState } from "react";
import axios from "axios";
import { AnswerHistoryItem, INewsArticleFollowupProps } from "@/types";
import NewsFollowupPanel from "../news-followup-panel;/index.tsx";

const NewsArticleFollowup: FC<INewsArticleFollowupProps> = ({
  newsArticle,
}) => {
  const PERPLEXITY_API_KEY = import.meta.env
    .VITE_APP_PERPLEXITY_API_KEY as string;

  const [panelOpen, setPanelOpen] = useState(false);
  const [answerHistory, setAnswerHistory] = useState<AnswerHistoryItem[]>([]);
  const [answerLoading, setAnswerLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [relatedQuestions, setRelatedQuestions] = useState<string[]>([]);

  useEffect(() => {
    setRelatedQuestions(newsArticle?.info?.recommendations || []);
  }, [newsArticle]);

  const handleSearch = async (overrideQuery?: string) => {
    const currentQuery =
      overrideQuery !== undefined ? overrideQuery : searchQuery;

    setAnswerLoading(true);
    setPanelOpen(true);

    try {
      const context = `
        You are an expert Bangladeshi journalist specializing in Bangla news reporting.
        
        Here are the details of the current news article:
        ${JSON.stringify(newsArticle)}
        
        Instructions:
        - Answer all questions only using the information and context from the above news article.
        - Provide your response in clear, accurate, and professional Bangla.
        - Whenever possible, include important facts, background, and context from the article to enrich your answer.
        - Do not fabricate information or go beyond the content of the article.
        
        Always maintain the tone and style of a reputable Bangladeshi newspaper journalist.
      `;

      const response = await axios.post(
        "https://api.perplexity.ai/chat/completions",
        {
          model: "sonar",
          messages: [
            { role: "system", content: context },
            { role: "user", content: currentQuery },
          ],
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
      const content = data.choices?.[0]?.message?.content || "No answer found.";
      setAnswerHistory((prev) => [
        ...prev,
        {
          aiSearchQuery: currentQuery,
          answer: content,
        },
      ]);
      setRelatedQuestions(data?.related_questions || []);
    } catch (err: any) {
      console.error(err.response?.data || err.message || "Unexpected error");
    } finally {
      setSearchQuery("");
      setAnswerLoading(false);
    }
  };

  return (
    <NewsFollowupPanel
      onSend={handleSearch}
      answerHistory={answerHistory}
      answerLoading={answerLoading}
      panelOpen={panelOpen}
      setPanelOpen={setPanelOpen}
      relatedQuestions={relatedQuestions}
    />
  );
};

export default NewsArticleFollowup;
