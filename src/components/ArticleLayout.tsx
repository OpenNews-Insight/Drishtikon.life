import { Sparkles } from "lucide-react";
import BiasSummerise from "./BiasSummerise";
import NewsSpectrumDashboard from "./NewsSpectrumDashboard";

const ArticleLayout = ({ newsData }) => {
  const { title, image, published_at, updated_at, articles, summeriseData } =
    newsData;
  return (
    <article className="w-full space-y-8">
      <nav>
        <span>Published at {published_at}</span> •{" "}
        <span>Last Updated {updated_at}</span>
      </nav>
      <header>
        <h1 className="text-3xl lg:text-4xl font-bold mt-4 leading-tight text-foreground">
          {title}
        </h1>
      </header>
      {image && (
        <div className="w-full aspect-video bg-muted rounded-2xl overflow-hidden">
          <img
            src={image}
            alt={"News Image"}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <BiasSummerise summeriseData={summeriseData} />

      <div className="flex items-center gap-2">
        <Sparkles size={16} className="text-purple-600" />
        <p>Summarised by Drishtikon</p>
      </div>

      <hr className=" mt-8 mb-12 border-border" />
      <section>
        <h3 className="text-2xl font-semibold mb-6">সূত্র</h3>
        <NewsSpectrumDashboard articles={articles} />
      </section>
    </article>
  );
};

export default ArticleLayout;
