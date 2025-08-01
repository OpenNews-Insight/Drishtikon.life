import { useCallback, useEffect, useState } from "react";
import { ApiDataType, INewsArticle, ResponseType } from "@/types";
import { apiService, createRequestUrl } from "@/utils";
import { useEventListener } from "./useEventListener";

export const useCategoryNewsArticles = (
  category: string,
  { pageSize = 11, withPagination = false } = {}
) => {
  const [newsArticles, setNewsArticles] = useState<INewsArticle[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasMore, setHasMore] = useState<boolean>(false);

  const fetchArticles = useCallback(
    async (page = 1) => {
      setIsLoading(true);
      const apiData: ApiDataType = {
        method: "get",
        url: createRequestUrl({
          url: `/${category}/article/`,
          params: {
            page,
            page_size: pageSize,
          },
        }),
      };
      await apiService(apiData, (res: ResponseType) => {
        const results: INewsArticle[] = res?.data?.results ?? [];
        setHasMore(res?.data?.next !== null);

        if (withPagination && page > 1) {
          setNewsArticles((prev) => [...prev, ...results]);
        } else {
          setNewsArticles(results);
        }
        setIsLoading(false);
      });
    },
    [category, pageSize, withPagination]
  );

  useEffect(() => {
    fetchArticles(1);
    if (withPagination) setCurrentPage(1);
  }, [category]);

  const loadMore = useCallback(() => {
    if (!withPagination || !hasMore || isLoading) return;
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchArticles(nextPage);
  }, [withPagination, hasMore, isLoading, currentPage, fetchArticles]);

  useEventListener({
    name: "FETCH-CATEGORIES-ARTICLES",
    callback() {
      fetchArticles(1);
    },
    register: true,
  });

  return {
    newsArticles,
    isLoading,
    hasMore,
    loadMore,
    currentPage,
    refetch: () => fetchArticles(1),
  };
};
