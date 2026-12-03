import {
  useQueries,
  useQuery,
  type QueryObserverSuccessResult,
  type UseQueryResult,
} from "@tanstack/react-query";
import { getAnimationCategories } from "../api/getAnimationCategories";
import { useMemo } from "react";
import type {
  AnimationCategoryI,
  AnimationCategoryResponse,
} from "../schemas/Animation";

function filterSuccessQueryResult(
  page: UseQueryResult<AnimationCategoryResponse>,
): page is QueryObserverSuccessResult<AnimationCategoryResponse> {
  return page.isSuccess && page.isEnabled;
}

function pageIsLoading(page: UseQueryResult<AnimationCategoryResponse>) {
  return page.isLoading;
}

function mergePaginatedResponse(
  acc: AnimationCategoryI[],
  page: QueryObserverSuccessResult<AnimationCategoryResponse>,
): AnimationCategoryI[] {
  return [...acc, ...page.data.data];
}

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
