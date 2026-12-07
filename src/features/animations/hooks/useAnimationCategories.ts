import { useQueries, useQuery } from "@tanstack/react-query";
import { getAnimationCategories } from "../api/getAnimationCategories";
import { useMemo } from "react";
import {
  filterSuccessQueryResult,
  mergePaginatedResponse,
  pageIsLoading,
} from "../../common/utils/unwrap-pagination";

export function useAnimationCategories() {
  const { data } = useQuery({
    queryKey: ["animation-categories", 1],
    queryFn: () => getAnimationCategories(1),
  });

  const pageCount = data ? data.meta.pagination.pageCount : 0;
  const pages = useQueries({
    queries: Array.from({ length: pageCount }, (_, index) => {
      return {
        queryKey: ["animation-categories", index + 1],
        queryFn: () => getAnimationCategories(index + 1),
        enabled: index > 0,
      };
    }),
  });

  return useMemo(() => {
    if (!data) return { loading: true, data: [] };
    return {
      loading: pages.some(pageIsLoading),
      data: pages
        .filter(filterSuccessQueryResult)
        .reduce(mergePaginatedResponse, data.data),
    };
  }, [data, pages]);
}
