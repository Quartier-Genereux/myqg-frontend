import { useQueries, useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import {
  filterSuccessQueryResult,
  mergePaginatedResponse,
  pageIsLoading,
} from "../../common/utils/unwrap-pagination";
import { fetchMemos } from "../api/fetchMemos";

const PAGE_SIZE = 100;

export function useMemoSheets() {
  const { data } = useQuery({
    queryKey: ["memo-sheet", 1],
    queryFn: () => fetchMemos({ pageSize: PAGE_SIZE, page: 1 }),
  });

  const pageCount = data ? data.meta.pagination.pageCount : 0;
  const pages = useQueries({
    queries: Array.from({ length: pageCount }, (_, index) => {
      return {
        queryKey: ["memo-sheet", index + 1],
        queryFn: () => fetchMemos({ page: index + 1, pageSize: PAGE_SIZE }),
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
