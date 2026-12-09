import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "../api/fetchUsers";

export function useFetchUsers(payload: Parameters<typeof fetchUsers>[0]) {
  return useQuery({
    queryKey: [
      "volunteers",
      `${payload.pageSize}-${payload.page}-${payload.query}-${JSON.stringify(payload.sortModel)}`,
    ],
    queryFn: () => fetchUsers(payload),
  });
}
