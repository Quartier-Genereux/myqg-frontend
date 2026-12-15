import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ShiftI } from "../schemas/Shift";
import { deleteShift } from "../api/deleteShift";

export function useDeleteShift(shiftId: ShiftI["documentId"]) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => deleteShift(shiftId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["shifts"] });
    },
  });
}
