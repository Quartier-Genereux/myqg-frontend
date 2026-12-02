import { useQuery } from "@tanstack/react-query";
import { getUserRoles } from "../api/getUserRoles";

export function useUserRoles() {
  return useQuery({
    queryKey: ["user-roles"],
    queryFn: getUserRoles,
  });
}
