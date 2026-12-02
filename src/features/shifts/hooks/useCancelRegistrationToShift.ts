import { useQueryClient } from "@tanstack/react-query";
import { cancelRegistrationToShift } from "../api/cancelRegistrationToShift";

export function useCancelRegistrationToShift() {
  const queryClient = useQueryClient();
  return async (...args: Parameters<typeof cancelRegistrationToShift>) => {
    const results = await cancelRegistrationToShift(...args);
    queryClient.invalidateQueries({ queryKey: ["shifts", "upcoming"] });
    return results;
  };
}
