import { useState } from "react";
import { Scale, Clock, ExternalLink, Plus } from "lucide-react";
import { cn, getNewspaperMetadata } from "@/utils";
import { getNewsByBias, getBiasDistribution, getBiasColor } from "@/utils";

const NewsSpectrumDashboard = ({ articles }) => {
  const [filterType, setFilterType] = useState("all");
  const ARTICLES_PER_PAGE = 5;

  // Separate pagination state for each tab
  const [paginationState, setPaginationState] = useState({
    all: ARTICLES_PER_PAGE,
    left: ARTICLES_PER_PAGE,
    center: ARTICLES_PER_PAGE,
    right: ARTICLES_PER_PAGE,
  });

  // Get filtered articles based on bias
  const filteredArticles = getNewsByBias(articles, filterType);

  // Get bias distribution
  const biasStats = getBiasDistribution(articles);

  const currentVisibleCount = paginationState[filterType];

  // Get articles to display (limited by current tab's visible count)
  const displayedArticles = filteredArticles.slice(0, currentVisibleCount);

  // Check if there are more articles to load for current tab
  const hasMoreArticles = filteredArticles.length > currentVisibleCount;

  // Handle loading more articles
  const handleLoadMore = () => {
    setPaginationState((prev) => ({
      ...prev,
      [filterType]: prev[filterType] + ARTICLES_PER_PAGE,
    }));
  };

  return (
    <div className="w-full max-w-6xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="bg-gray-900 text-white p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">{`${
            biasStats.total || 0
          } Articles`}</h1>
          <div className="flex gap-4 text-sm">
            <button
              onClick={() => setFilterType("all")}
              className={cn(
                "px-3 py-1 rounded transition-colors cursor-pointer",
                filterType === "all"
                  ? "bg-blue-600"
                  : "bg-gray-700 hover:bg-gray-600"
              )}
            >
              All
            </button>
            <button
              onClick={() => setFilterType("left")}
              className={cn(
                "flex items-center gap-1 px-2 py-1 rounded transition-colors cursor-pointer",
                filterType === "left" ? "bg-blue-600" : "hover:bg-gray-800"
              )}
            >
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              Left {biasStats.left.count}
            </button>
            <button
              onClick={() => setFilterType("center")}
              className={cn(
                "flex items-center gap-1 px-2 py-1 rounded transition-colors cursor-pointer",
                filterType === "center" ? "bg-gray-600" : "hover:bg-gray-800"
              )}
            >
              <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
              Center {biasStats.center.count}
            </button>
            <button
              onClick={() => setFilterType("right")}
              className={cn(
                "flex items-center gap-1 px-2 py-1 rounded transition-colors cursor-pointer",
                filterType === "right" ? "bg-red-600" : "hover:bg-gray-800"
              )}
            >
              <span className="w-2 h-2 bg-red-500 rounded-full"></span>
              Right {biasStats.right.count}
            </button>
          </div>
        </div>
      </div>

      {/* Bias Distribution Bar */}
      <div className="p-4 bg-gray-50 border-b">
        <div className="flex items-center gap-4 mb-3">
          <Scale size={20} className="text-gray-600" />
          <h2 className="font-semibold text-gray-800">Bias Distribution</h2>
        </div>
        <div className="flex rounded-lg overflow-hidden h-8 mb-2">
          <div
            className="bg-blue-500 flex items-center justify-center text-white text-sm font-medium"
            style={{ width: `${biasStats.left.percentage}%` }}
          >
            {biasStats.left.percentage > 0 && `L ${biasStats.left.percentage}%`}
          </div>
          <div
            className="bg-gray-400 flex items-center justify-center text-white text-sm font-medium"
            style={{ width: `${biasStats.center.percentage}%` }}
          >
            {biasStats.center.percentage > 0 &&
              `C ${biasStats.center.percentage}%`}
          </div>
          <div
            className="bg-red-500 flex items-center justify-center text-white text-sm font-medium"
            style={{ width: `${biasStats.right.percentage}%` }}
          >
            {biasStats.right.percentage > 0 &&
              `R ${biasStats.right.percentage}%`}
          </div>
        </div>
      </div>

      {/* Article Cards */}
      <div className="p-6">
        {displayedArticles.map((article, index) => {
          const metadata = getNewspaperMetadata(article.newspaper);
          return (
            <div
              key={index}
              className="mb-6 bg-gray-800 text-white rounded-lg p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                    {metadata?.logo ? (
                      <img
                        src={metadata.logo}
                        alt={article.newspaper}
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-xs font-bold">
                        {article.newspaper.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div>
                    <span className="font-medium">{article.newspaper}</span>
                    <div className="flex items-center gap-4 text-sm text-gray-300">
                      <span className="flex items-center gap-2">
                        <span
                          className={cn(
                            "w-2 h-2 rounded-full",
                            getBiasColor(article.bias)
                          )}
                        ></span>
                        <span className="capitalize">{article.bias}</span>
                      </span>
                    </div>
                  </div>
                </div>
                <a
                  href={article.news_src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white"
                >
                  <ExternalLink size={16} />
                </a>
              </div>

              <h3 className="text-lg font-bold mb-2 leading-tight">
                {article.title}
              </h3>

              <div className="text-gray-300 mb-3 leading-relaxed line-clamp-2">
                {article.description}
              </div>

              <div className="flex items-center justify-between text-sm text-gray-400">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {article.created_at}
                  </span>
                  <span>{article.location}</span>
                </div>
                <a
                  href={article.news_src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 underline"
                >
                  Read Full Article
                </a>
              </div>
            </div>
          );
        })}
        {hasMoreArticles && (
          <div className="flex justify-center mt-8">
            <button
              onClick={handleLoadMore}
              className="inline-flex items-center gap-2 px-6 py-3  text-white rounded-lg bg-black transition-colors duration-200 font-medium shadow-md hover:shadow-lg"
            >
              <Plus size={16} />
              Load More Articles
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsSpectrumDashboard;
