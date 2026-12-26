import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createClosingPeriod } from "../api/createClosingPeriod";

export function useCreateClosingPeriod() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createClosingPeriod,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["closing-periods"] });
    },
  });
}
