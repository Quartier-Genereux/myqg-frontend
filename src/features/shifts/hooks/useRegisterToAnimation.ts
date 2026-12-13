import { useQueryClient } from "@tanstack/react-query";
import { registerToAnimation } from "../api/registerToAnimation";

export function useRegisterToAnimation() {
  const queryClient = useQueryClient();
  return async (...args: Parameters<typeof registerToAnimation>) => {
    const results = await registerToAnimation(...args);
    queryClient.invalidateQueries({ queryKey: ["animations"] });
    return results;
  };
}
