import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { MemoSheetI } from "../schemas/Memo";
import { deleteMemo } from "../api/deleteMemo";

export function useDeleteMemo(memoId: MemoSheetI["documentId"]) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => deleteMemo(memoId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["memo-sheet"] });
    },
  });
}
