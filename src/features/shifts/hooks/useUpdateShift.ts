import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ShiftI } from "../schemas/Shift";
import { updateShift } from "../api/updateShift";

export function useUpdateShift(shiftId: ShiftI["documentId"]) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: Parameters<typeof updateShift>[1]) =>
      updateShift(shiftId, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["shifts"] });
    },
  });
}
