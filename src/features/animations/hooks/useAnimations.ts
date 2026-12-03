import { useQuery } from "@tanstack/react-query";
import type { PaginationI } from "../../common/shemas/Pagination";
import { fetchIncomingAnimations } from "../api/fetchIncomingAnimations";

export function useAnimations(pagination: PaginationI) {
  return useQuery({
    queryKey: [
      "animations",
      "upcoming",
      `${pagination.page}-${pagination.pageSize}`,
    ],
    queryFn: () => fetchIncomingAnimations(pagination),
  });
}
