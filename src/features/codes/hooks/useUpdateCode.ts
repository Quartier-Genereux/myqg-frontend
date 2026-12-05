import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CodeI, CreateCodePayload } from "../schemas/Code";
import { updateCode } from "../api/updateCode";

export function useUpdateCode(codeId: CodeI["documentId"]) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateCodePayload) => updateCode(codeId, payload),
    onSuccess: async () => {
      await Promise.allSettled([
        queryClient.invalidateQueries({ queryKey: ["codes"] }),
        queryClient.invalidateQueries({ queryKey: ["code", codeId] }),
      ]);
    },
  });
}
