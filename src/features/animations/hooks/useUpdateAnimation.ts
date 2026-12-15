import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateAnimation } from "../api/updateAnimation";
import type { AnimationI } from "../schemas/Animation";

export function useUpdateAnimation(animationId: AnimationI["documentId"]) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: Parameters<typeof updateAnimation>[1]) =>
      updateAnimation(animationId, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["animations"] });
    },
  });
}
