import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createAnimationCategory } from "../api/createAnimationCategory";

export function useCreateAnimationCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createAnimationCategory,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["animation-categories"],
      });
    },
  });
}
