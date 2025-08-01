import { useCallback, useEffect, useState } from "react";
import { ApiDataType, INewsArticle } from "@/types";
import { AxiosResponse, apiService, createRequestUrl } from "@/utils";
import { useEventListener } from "./useEventListener";

export const useNewsArticleDetails = (id: string | null) => {
  const [isLoading, setIsLoading] = useState(true);
  const [newsArticle, setNewsArticle] = useState<INewsArticle | null>(null);

  const fetchArticle = useCallback(async () => {
    if (!id) return;
    setIsLoading(true);
    const apiData: ApiDataType = {
      method: "get",
      url: createRequestUrl({ url: `/article/${id}` }),
    };
    await apiService(apiData, (res: AxiosResponse | null | undefined) => {
      if (res?.data?.result) {
        setNewsArticle(res.data.result);
      } else {
        setNewsArticle(null);
      }
      setIsLoading(false);
    });
  }, [id]);

  useEffect(() => {
    fetchArticle();
  }, [fetchArticle]);

  useEventListener({
    name: "FETCH-ARTICLE-DETAILS",
    callback() {
      fetchArticle();
    },
    register: true,
  });

  return { isLoading, newsArticle, refetch: fetchArticle };
};
