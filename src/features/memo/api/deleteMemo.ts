import { apiClient } from "../../../apiClient";
import { type MemoSheetI } from "../schemas/Memo";

export async function deleteMemo(
  memoId: MemoSheetI["documentId"],
): Promise<void> {
  await apiClient.delete(`/memo-sheets/${memoId}`);
}
