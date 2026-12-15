import { useQuery } from "@tanstack/react-query";
import type { UserI } from "../../auth/schemas/User";
import { fetchUser } from "../api/fetchUser";

export function useFetchUser(userId: UserI["documentId"]) {
  return useQuery({
    queryKey: ["user", userId],
    queryFn: () => fetchUser(userId),
  });
}
