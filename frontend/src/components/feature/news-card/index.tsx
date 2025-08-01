import React, { FC } from "react";
import { INewsCardProps, ISource } from "@/types";
import { useNavigate } from "react-router-dom";
import {
  categoryColors,
  categoryLabels,
  cn,
  slugify,
  toBengaliNumber,
} from "@/utils";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import BiasMeter from "../Bias/bias-meter";
// import ProxiedImage from "../proxied-image";

const NewsCard: FC<INewsCardProps> = ({
  newsArticle,
  isFeaturedCard,
  showSummary,
  category,
  showImage,
}) => {
  const navigate = useNavigate();
  const { title, _id, info, last_updated, article_image } = newsArticle;

  // const summery = info?.source_summary?.replace(/-/g, "");

  const handleCardClick = () => {
    const dateObj = new Date(last_updated);

    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, "0");
    const day = String(dateObj.getDate()).padStart(2, "0");

    const slug = slugify(title);

    navigate(
      `/article/${year}/${month}/${day}/${encodeURIComponent(slug)}?id=${_id}`
    );
  };

  const handleInteractiveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };
  const maxDisplay = 5;
  const displayedSources = info?.sources?.slice(0, maxDisplay);
  const remainingCount = info?.sources?.length - displayedSources?.length;

  return (
    <Card
      onClick={handleCardClick}
      className="h-full overflow-hidden animate-fade-in shadow-sm bg-card border border-border rounded-2xl hover:shadow-md transition-shadow duration-200 flex flex-col cursor-pointer pb-4"
      role="link"
      tabIndex={0}
      onKeyDown={(e) =>
        (e.key === "Enter" || e.key === " ") && handleCardClick()
      }
    >
      {/* TODO: For later */}
      {/* {article_image && (showImage || isFeaturedCard) && (
        <div className="w-full">
          <ProxiedImage
            src={article_image}
            alt={title}
            className="w-full object-cover object-center select-none aspect-video"
          />
        </div>
      )} */}

      <CardHeader className="pb-2">
        <div className="flex justify-between items-start mb-2">
          <Badge
            className={cn(
              `cursor-pointer px-3 py-1 rounded-full text-sm font-semibold shadow-sm transition-all hover:bg-primary/10 hover:text-primary`,
              "bg-gray-50 text-gray-700 border-gray-200",
              categoryColors[category]
            )}
          >
            {categoryLabels[category]}
          </Badge>
        </div>
        <h3 className="text-lg font-bold leading-tight text-foreground">
          {title}
        </h3>
      </CardHeader>

      <CardContent className="pb-1">
        {/* {summery && (
          <p
            className={cn(
              "text-foreground text-sm leading-relaxed line-clamp-2",
              isFeaturedCard && "line-clamp-6"
            )}
          >
            {summery}
          </p>
        )} */}
        {category !== "sports" && category !== "entertainment" && (
          <>
            <h1 className="text-lg font-semibold mb-2 text-foreground">
              পক্ষপাত
            </h1>
            <div>
              <BiasMeter
                newsArticle={newsArticle}
                isFeaturedCard={isFeaturedCard}
              />
            </div>
          </>
        )}
      </CardContent>

      {isFeaturedCard && info?.sources && (
        <CardFooter
          className="flex flex-col items-start pt-2"
          onClick={handleInteractiveClick}
        >
          <div>
            <h1 className="text-lg font-semibold mb-2 text-foreground">
              সূত্র
            </h1>
            <ul className="space-y-1 w-full">
              {displayedSources?.map((source: ISource, index: number) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <span className="h-3.5 w-3.5 flex-shrink-0 mt-0.5 text-primary">
                    🔗
                  </span>
                  <a
                    href={source?.final_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline flex-grow"
                  >
                    <span className="ml-1 text-foreground">
                      {source.title ? source.title : source?.final_url}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            {remainingCount > 0 && (
              <span className="block mt-3 text-sm font-semibold text-foreground/80 underline">
                আরও {toBengaliNumber(remainingCount)} খবর
              </span>
            )}
          </div>
        </CardFooter>
      )}
    </Card>
  );
};

export default NewsCard;
