import { useQueryClient } from "@tanstack/react-query";
import { cancelRegistrationToAnimation } from "../api/cancelRegistrationToAnimation";

export function useCancelRegistrationToAnimation() {
  const queryClient = useQueryClient();
  return async (...args: Parameters<typeof cancelRegistrationToAnimation>) => {
    const results = await cancelRegistrationToAnimation(...args);
    queryClient.invalidateQueries({ queryKey: ["animations"] });
    return results;
  };
}
