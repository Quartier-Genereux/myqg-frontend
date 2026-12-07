import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { MemoSheetI } from "../schemas/Memo";
import { updateMemo } from "../api/updateMemo";

export function useUpdateMemo(memoId: MemoSheetI["documentId"]) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: Parameters<typeof updateMemo>[1]) =>
      updateMemo(memoId, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["memo-sheet"] });
    },
  });
}
