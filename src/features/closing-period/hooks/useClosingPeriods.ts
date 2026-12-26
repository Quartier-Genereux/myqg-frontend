import { useQuery } from "@tanstack/react-query";
import { fetchClosingPeriods } from "../api/fetchClosingPeriods";
import type { PaginationI } from "../../common/shemas/Pagination";

export function useClosingPeriods(pagination: PaginationI) {
  return useQuery({
    queryFn: () => fetchClosingPeriods(pagination),
    queryKey: ["closing-periods", `${pagination.pageSize}-${pagination.page}`],
  });
}
