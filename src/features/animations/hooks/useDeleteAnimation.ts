import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AnimationI } from "../schemas/Animation";
import { deleteAnimation } from "../api/deleteAnimation";

export function useDeleteAnimation(animationId: AnimationI["documentId"]) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => deleteAnimation(animationId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["animations"] });
    },
  });
}
