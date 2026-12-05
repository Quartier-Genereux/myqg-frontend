import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { createShift } from "../api/createShift";

export function useCreateShift() {
  const queryClient = useQueryClient();
  return useCallback(
    async (...args: Parameters<typeof createShift>) => {
      const result = await createShift(...args);
      await queryClient.invalidateQueries({ queryKey: ["shifts"] });
      return result;
    },
    [queryClient],
  );
}
