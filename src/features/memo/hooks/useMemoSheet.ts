import { useQuery } from "@tanstack/react-query";
import type { MemoSheetI } from "../schemas/Memo";
import { fetchMemo } from "../api/fetchMemo";

export function useMemoSheet(memoId: MemoSheetI["documentId"]) {
  return useQuery({
    queryKey: ["memo-sheet", memoId],
    queryFn: () => fetchMemo(memoId),
  });
}
