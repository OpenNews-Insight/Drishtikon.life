import { Sparkles } from "lucide-react";
import { IArticleLeftSideLayoutProps } from "@/types";
import { FC } from "react";
import { formatBengaliDateTime } from "@/utils";
import BiasSummerise from "@/components/feature/article-details/article-left-side-layout/bias-summerise/index";
import NewsSourceDashboard from "./news-source-dashboard";
// import ProxiedImage from "../../proxied-image";

const ArticleLeftSideLayout: FC<IArticleLeftSideLayoutProps> = ({
  newsArticle,
}) => {
  if (!newsArticle) return;
  const { title, info, last_updated } = newsArticle;
  return (
    <article className="w-full space-y-8">
      <nav>
        <span>প্রকাশ: {formatBengaliDateTime(last_updated)}</span>
      </nav>
      <header>
        <h1 className="text-3xl lg:text-4xl font-bold mt-4 leading-tight text-foreground">
          {title}
        </h1>
      </header>
      {/* TODO: For later */}
      {/* {article_image && (
        <div className="w-full aspect-video bg-muted rounded-2xl overflow-hidden">
          <ProxiedImage
            src={article_image}
            alt="News Thumbnail"
            className="w-full h-full object-cover"
          />
        </div>
      )} */}

      <BiasSummerise summaryData={info?.bias_summary} />

      <div className="flex items-center gap-2">
        <Sparkles size={16} className="text-purple-600" />
        <p>দৃষ্টিকোণ - এর সংক্ষিপ্তসার</p>
      </div>

      <hr className=" mt-8 mb-12 border-border" />
      {info?.sources?.length > 0 && (
        <section>
          <h3 className="text-2xl font-semibold mb-6">সূত্র</h3>
          <NewsSourceDashboard sources={info?.sources} />
        </section>
      )}
    </article>
  );
};

export default ArticleLeftSideLayout;
