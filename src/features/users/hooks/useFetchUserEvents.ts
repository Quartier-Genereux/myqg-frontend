import { useQuery } from "@tanstack/react-query";
import { fetchUserEvents } from "../api/fetchUserEvents";

export function useFetchUserEvents(
  filters: Parameters<typeof fetchUserEvents>[0],
  pagination: Parameters<typeof fetchUserEvents>[1],
) {
  return useQuery({
    queryKey: [
      "user-events",
      JSON.stringify(filters),
      `${pagination.pageSize}-${pagination.page}`,
    ],
    queryFn: () => fetchUserEvents(filters, pagination),
  });
}
