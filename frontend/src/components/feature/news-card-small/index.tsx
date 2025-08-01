import { FC } from "react";
import { INewsCardSmallProps } from "@/types";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { categoryColors, categoryLabels, cn, slugify } from "@/utils";
import BiasMeter from "../Bias/bias-meter";
// import ProxiedImage from "../proxied-image";

const NewsCardSmall: FC<INewsCardSmallProps> = ({ newsArticle, category }) => {
  const navigate = useNavigate();
  const { title, info, _id, last_updated } = newsArticle;

  // const summery = info?.source_summary?.replace(/-/g, "");

  const handleCardClick = () => {
    const dateObj = new Date(last_updated);

    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, "0");
    const day = String(dateObj.getDate()).padStart(2, "0");

    const slug = slugify(title);

    navigate(`/article/${year}/${month}/${day}/${slug}?id=${_id}`);
  };

  return (
    <Card
      onClick={handleCardClick}
      className=" w-full h-full overflow-hidden animate-fade-in shadow-sm bg-card border border-border rounded-2xl hover:shadow-md transition-shadow duration-200 flex items-center justify-between gap-x-4 cursor-pointer pb-5"
      role="link"
      tabIndex={0}
      onKeyDown={(e) =>
        (e.key === "Enter" || e.key === " ") && handleCardClick()
      }
    >
      <div className="flex justify-between items-center gap-5 w-full">
        <div className="flex-grow">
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
          <CardContent className="pb-1 flex w-full justify-between items-center gap-4">
            <div>
              {/* {summery && (
                <p
                  className={cn(
                    "text-foreground text-sm leading-relaxed line-clamp-2"
                  )}
                >
                  {summery}
                </p>
              )} */}

              {category !== "sports" && category !== "entertainment" && (
                <>
                  <BarChart className="h-4 w-4 text-primary" />
                  <span className="text-lg font-semibold text-foreground">
                    পক্ষপাত
                  </span>
                  <div className="max-w-xs">
                    <BiasMeter
                      newsArticle={newsArticle}
                      isFeaturedCard={false}
                    />
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </div>
      </div>
      {/* TODO: For later */}
      {/* {article_image && (
        <div className="me-5 h-[150px] w-[150px]">
          <ProxiedImage
            src={article_image}
            alt={title}
            className="h-[150px] w-[150px] rounded-2xl"
          />
        </div>
      )} */}
    </Card>
  );
};

export default NewsCardSmall;
