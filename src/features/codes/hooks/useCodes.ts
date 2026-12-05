import { useQuery } from "@tanstack/react-query";
import type { PaginationI } from "../../common/shemas/Pagination";
import { fetchCodes } from "../api/fetchCodes";

export function useCodes(pagination: PaginationI) {
  return useQuery({
    queryKey: ["codes", `${pagination.page}-${pagination.pageSize}`],
    queryFn: () => fetchCodes(pagination),
  });
}
