import { useQuery } from "@tanstack/react-query";
import type { PaginationI } from "../../common/shemas/Pagination";
import { fetchShiftReports } from "../api/fetchShiftReports";

export function useFetchShiftReports(pagination: PaginationI) {
  return useQuery({
    queryFn: () => fetchShiftReports(pagination),
    queryKey: ["shift-reports", `${pagination.pageSize}-${pagination.page}`],
  });
}
