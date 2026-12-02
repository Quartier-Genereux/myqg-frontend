import { useQueryClient } from "@tanstack/react-query";
import { registerToShift } from "../api/registerToShift";

export function useRegisterToShift() {
  const queryClient = useQueryClient();
  return async (...args: Parameters<typeof registerToShift>) => {
    const results = await registerToShift(...args);
    queryClient.invalidateQueries({ queryKey: ["shifts", "upcoming"] });
    return results;
  };
}
