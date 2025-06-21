import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  FC,
} from "react";
import {
  ApiDataType,
  INewsArticle,
  IDiscoveryContextProps,
  IDiscoveryProviderProps,
  TTopicCategory,
  TGroupedNewsArticles,
} from "@/types";
import { apiService, AxiosResponse, createRequestUrl } from "@/utils";

const NewsArticleContext = createContext<IDiscoveryContextProps | null>(null);

export const useNewsArticleDiscovery = () => {
  const context = useContext(NewsArticleContext);
  if (!context) {
    throw new Error(
      "useNewsArticleDiscovery must be used within a DiscoveryProvider"
    );
  }
  return context;
};

export const DiscoveryProvider: FC<IDiscoveryProviderProps> = ({
  children,
}) => {
  const [newsArticle, setNewsArticle] = useState<INewsArticle[]>([]);

  const [groupedNewsArticles, setGroupedNewsArticles] =
    useState<TGroupedNewsArticles | null>(null);
  const [lastRefreshed, setLastRefreshed] = useState<Date | null>(null);

  const [activeCategory, setActiveCategory] = useState<TTopicCategory>("all");

  const [currentPage, setCurrentPage] = useState<number>(1);

  const [language, setLanguage] = useState<string>("bn");

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasMoreArticle, setHasMoreArticle] = useState<boolean>(false);

  // useEffect(() => {
  //   fetchArticlesData();
  // }, [activeCategory, currentPage]);

  useEffect(() => {
    setNewsArticle([]);
    setGroupedNewsArticles(null);
    setCurrentPage(1);
    setHasMoreArticle(false);
    fetchArticlesData(1);
  }, [activeCategory]);

  // const fetchArticlesData = async (page = currentPage) => {
  //   setIsLoading(true);
  //   const apiData: ApiDataType = {
  //     method: "get",
  //     url: createRequestUrl({
  //       url: `/${activeCategory}/article/`,
  //       params: {
  //         page: currentPage,
  //         page_size: 11,
  //         is_grouped_data: activeCategory === "all" ? true : false,
  //         group_data_size: 11,
  //       },
  //     }),
  //   };

  //   await apiService(apiData, (res: AxiosResponse | null | undefined) => {
  //     if (res) {
  //       setHasMoreArticle(res?.data?.next !== null);

  //       const newsArticleResult: INewsArticle[] = res?.data?.results ?? [];

  //       const grpNews: TGroupedNewsArticles | null =
  //         res?.data?.groupedResult ?? null;

  //       setGroupedNewsArticles(grpNews);
  //       setNewsArticle((prev) => [...prev, ...newsArticleResult]);
  //       setLastRefreshed(new Date());
  //     }
  //     setIsLoading(false);
  //   });
  // };

  const fetchArticlesData = async (page = currentPage) => {
    setIsLoading(true);
    const apiData: ApiDataType = {
      method: "get",
      url: createRequestUrl({
        url: `/${activeCategory}/article/`,
        params: {
          page: page,
          page_size: 11,
          is_grouped_data: activeCategory === "all" ? true : false,
          group_data_size: 11,
        },
      }),
    };

    await apiService(apiData, (res: AxiosResponse | null | undefined) => {
      if (res) {
        setHasMoreArticle(res?.data?.next !== null);

        const newsArticleResult: INewsArticle[] = res?.data?.results ?? [];
        const grpNews: TGroupedNewsArticles | null =
          res?.data?.groupedResult ?? null;

        setGroupedNewsArticles(grpNews);

        // If fetching the first page (after category change), replace, else append
        if (page === 1) {
          setNewsArticle(newsArticleResult);
        } else {
          setNewsArticle((prev) => [...prev, ...newsArticleResult]);
        }

        setLastRefreshed(new Date());
      }
      setIsLoading(false);
    });
  };

  const refreshArticleData = () => {
    fetchArticlesData(1);
  };

  const toggleCategory = (category: TTopicCategory) => {
    setActiveCategory(category);
  };

  const loadMoreArticle = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchArticlesData(nextPage);
  };

  const value = {
    newsArticle,
    isLoading,
    lastRefreshed,
    activeCategory,
    hasMoreArticle,
    refreshArticleData,
    toggleCategory,
    loadMoreArticle,
    language,
    setLanguage,
    groupedNewsArticles,
  };

  return (
    <NewsArticleContext.Provider value={value}>
      {children}
    </NewsArticleContext.Provider>
  );
};
