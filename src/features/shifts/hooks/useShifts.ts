import { useQuery } from "@tanstack/react-query";
import { getUpcomingShifts } from "../api/getShifts";
import type { PaginationI } from "../../common/shemas/Pagination";

export function useUpcomingShifts(pagination: PaginationI) {
  return useQuery({
    queryKey: [
      "shifts",
      "upcoming",
      `${pagination.page}-${pagination.pageSize}`,
    ],
    queryFn: () => getUpcomingShifts(pagination),
  });
}
