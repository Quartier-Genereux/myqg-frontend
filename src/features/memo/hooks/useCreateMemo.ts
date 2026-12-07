import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createMemo } from "../api/createMemo";

export function useCreateMemo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createMemo,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["memo-sheet"] });
    },
  });
}
