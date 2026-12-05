import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCode } from "../api/createCode";

export function useCreateCode() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCode,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["codes"] });
    },
  });
}
