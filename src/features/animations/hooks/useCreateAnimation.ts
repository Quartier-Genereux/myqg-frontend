import { useCallback } from "react";
import { createAnimation } from "../api/createAnimation";
import { useQueryClient } from "@tanstack/react-query";

export function useCreateAnimation() {
  const queryClient = useQueryClient();
  return useCallback(
    async (...args: Parameters<typeof createAnimation>) => {
      await createAnimation(...args);
      await queryClient.invalidateQueries({ queryKey: ["animations"] });
    },
    [queryClient],
  );
}
