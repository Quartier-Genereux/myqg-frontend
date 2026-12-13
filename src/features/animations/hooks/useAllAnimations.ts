import { useQueries, useQuery } from "@tanstack/react-query";
import { fetchAnimations } from "../api/fetchAnimations";
import { useMemo } from "react";
import {
  filterSuccessQueryResult,
  mergePaginatedResponse,
  pageIsLoading,
} from "../../common/utils/unwrap-pagination";

const PER_PAGE = 100;

export function useAnimationsBetweenDates({
  before,
  after,
}: {
  before: Date | null;
  after: Date | null;
}) {
  const { data } = useQuery({
    queryKey: ["animations", `before-${before}-after-${after}-${1}`],
    queryFn: () =>
      fetchAnimations({ pageSize: PER_PAGE, page: 1, before, after }),
    enabled: !!before && !!after,
  });

  const pageCount = data ? data.meta.pagination.pageCount : 0;
  const pages = useQueries({
    queries: Array.from({ length: pageCount }, (_, index) => {
      return {
        queryKey: ["animation-categories", index + 1],
        queryFn: () =>
          fetchAnimations({
            pageSize: PER_PAGE,
            page: index + 1,
            before,
            after,
          }),
        enabled: !!before && !!after && index > 0,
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
