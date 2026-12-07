import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createSheetCategory } from "../api/createSheetCategory";

export function useCreateSheetCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createSheetCategory,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["sheet-category"] });
    },
  });
}
