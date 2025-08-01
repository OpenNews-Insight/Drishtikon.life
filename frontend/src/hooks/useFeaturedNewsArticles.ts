import { ApiDataType, INewsArticle, ResponseType } from "@/types";
import { apiService, createRequestUrl } from "@/utils";
import { useCallback, useEffect, useState } from "react";
import { useEventListener } from "./useEventListener";

const useFeaturedNewsArticles = () => {
  const [featuredNewsArticles, setFeaturedNewsArticles] = useState<
    INewsArticle[]
  >([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchFeaturedNews = useCallback(async () => {
    setIsLoading(true);
    try {
      const apiData: ApiDataType = {
        method: "get",
        url: createRequestUrl({ url: `/featured-article/` }),
      };
      await apiService(apiData, (res: ResponseType) => {
        if (res) {
          const apiresult: INewsArticle[] = res.data.results ?? [];
          setFeaturedNewsArticles(apiresult);
        } else {
          setFeaturedNewsArticles([]);
        }
      });
    } catch (err) {
      setFeaturedNewsArticles([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFeaturedNews();
  }, [fetchFeaturedNews]);

  useEventListener({
    name: "FETCH-FEATURED-ARTICLE",
    callback() {
      fetchFeaturedNews();
    },
    register: true,
  });

  return {
    featuredNewsArticles,
    isLoading,
    refetch: fetchFeaturedNews,
  };
};

export default useFeaturedNewsArticles;
