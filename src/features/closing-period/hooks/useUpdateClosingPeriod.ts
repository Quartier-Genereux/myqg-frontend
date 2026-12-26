import { useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  ClosingPeriodI,
  CreateClosingPeriodPayload,
} from "../schemas/ClosingPeriod";
import { updateClosingPeriod } from "../api/updateClosingPeriod";

export function useUpdateClosingPeriod(
  closingPeriodId: ClosingPeriodI["documentId"],
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateClosingPeriodPayload) =>
      updateClosingPeriod(closingPeriodId, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["closing-periods"] });
    },
  });
}
