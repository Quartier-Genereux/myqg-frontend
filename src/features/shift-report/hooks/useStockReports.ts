import { useQueries, useQuery } from "@tanstack/react-query";
import { fetchStockReports } from "../api/fetchStockReports";
import { useMemo } from "react";
import {
  filterSuccessQueryResult,
  mergePaginatedResponse,
  pageIsLoading,
} from "../../common/utils/unwrap-pagination";

const PER_PAGE = 100;

export function useStockReports() {
  const { data } = useQuery({
    queryKey: ["stock-reports", `${1}`],
    queryFn: () => fetchStockReports({ pageSize: PER_PAGE, page: 1 }),
  });

  const pageCount = data ? data.meta.pagination.pageCount : 0;
  const pages = useQueries({
    queries: Array.from({ length: pageCount }, (_, index) => {
      return {
        queryKey: ["animation-categories", index + 1],
        queryFn: () =>
          fetchStockReports({
            pageSize: PER_PAGE,
            page: index + 1,
          }),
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
