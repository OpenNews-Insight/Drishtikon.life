import React, { FC, useState } from "react";
import { ITopicCardProps } from "@/types";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Link, BarChart } from "lucide-react";
import BiasMeter from "./BiasMeter";
import PoliticalBiasMeter from "./PoliticalBiasMeter";
import { useNavigate } from "react-router-dom";
import { categoryColors, categoryLabels, slugify } from "@/utils";
import { unsplashImages } from "@/constant";

const TopicCard: FC<ITopicCardProps> = ({ topic }) => {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState<boolean>(false);
  const { question, summary, sources, category, bias, politicalBias, id } =
    topic;

  const shortSummary =
    summary.length > 140 ? summary.substring(0, 140).trim() + "..." : summary;

  const categoryStyle =
    categoryColors[category] || "bg-gray-50 text-gray-700 border-gray-200";

  const imageUrl = `https://images.unsplash.com/${
    unsplashImages[parseInt(id, 36) % unsplashImages.length]
  }?auto=format&fit=facearea&w=500&h=220&q=80`;

  const handleCardClick = () => {
    const slug = slugify(question);

    const validSourcesWithDates = sources.filter((s) => s.date);
    const latestDate =
      validSourcesWithDates.length > 0
        ? new Date(
            Math.max(
              ...validSourcesWithDates.map((s) => new Date(s.date).getTime())
            )
          )
        : new Date();

    const year = latestDate.getFullYear();
    const month = latestDate.getMonth() + 1;
    const day = latestDate.getDate();

    navigate(`/news/${year}/${month}/${day}/${slug}?id=${id}`);
  };

  const handleInteractiveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const handleReadMoreClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setExpanded(!expanded);
  };

  return (
    <Card
      onClick={handleCardClick}
      className="h-full overflow-hidden animate-fade-in shadow-sm bg-card border border-border rounded-2xl hover:shadow-md transition-shadow duration-200 flex flex-col cursor-pointer"
      role="link"
      tabIndex={0}
      onKeyDown={(e) =>
        (e.key === "Enter" || e.key === " ") && handleCardClick()
      }
    >
      <div className="w-full h-[124px] overflow-hidden rounded-t-2xl bg-muted relative">
        <img
          src={imageUrl}
          alt={question}
          className="w-full h-full object-cover object-center select-none"
          draggable={false}
        />
      </div>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start mb-1">
          <Badge
            className={`cursor-pointer px-3 py-1 rounded-full text-xs font-semibold shadow-sm transition-all hover:bg-primary/10 hover:text-primary ${categoryStyle} `}
          >
            {categoryLabels[category]}
          </Badge>
        </div>
        <h3 className="text-lg font-bold leading-tight text-foreground">
          {question}
        </h3>
      </CardHeader>
      <CardContent className="pb-1">
        <p className="text-muted-foreground text-[0.97rem] leading-relaxed">
          {expanded ? summary : shortSummary}
        </p>
        {summary.length > 140 && (
          <button
            onClick={handleReadMoreClick}
            className="text-primary text-xs mt-1 font-semibold hover:underline focus:outline-none"
          >
            {expanded ? "কম দেখুন" : "আরো পড়ুন"}
          </button>
        )}

        <div className="flex items-center justify-between mt-4 gap-2">
          <div className="w-1/2">
            <div className="flex items-center gap-2 mb-1">
              <BarChart className="h-4 w-4 text-primary" />
              <span className="text-xs font-medium text-foreground">
                পক্ষপাত
              </span>
            </div>
            <BiasMeter value={bias || 0} />
          </div>
          <div className="w-1/2">
            {politicalBias && <PoliticalBiasMeter bias={politicalBias} />}
          </div>
        </div>
      </CardContent>
      <CardFooter
        className="flex flex-col items-start pt-2"
        onClick={handleInteractiveClick}
      >
        <div className="text-xs font-semibold mb-2 text-foreground/80">
          সূত্র
        </div>
        <ul className="space-y-1 w-full">
          {sources.map((source, index) => (
            <li key={index} className="flex items-start gap-2 text-xs">
              <Link className="h-3.5 w-3.5 flex-shrink-0 mt-0.5 text-primary" />
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline flex-grow"
              >
                {source.title}
                <span className="ml-1 text-muted-foreground">
                  ({source.source})
                </span>
              </a>
            </li>
          ))}
        </ul>
      </CardFooter>
    </Card>
  );
};

export default TopicCard;
