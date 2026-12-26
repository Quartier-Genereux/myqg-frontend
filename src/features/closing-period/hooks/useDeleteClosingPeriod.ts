import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ClosingPeriodI } from "../schemas/ClosingPeriod";
import { deleteClosingPeriod } from "../api/deleteClosingPeriod";

export function useDeleteClosingPeriod(
  closingPeriodId: ClosingPeriodI["documentId"],
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => deleteClosingPeriod(closingPeriodId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["closing-periods"] });
    },
  });
}
