import qs from "qs";
import { apiClient } from "../../../apiClient";
import { CreateMemoResponseSchema, type MemoSheetI } from "../schemas/Memo";

export async function fetchMemo(
  memoId: MemoSheetI["documentId"],
): Promise<MemoSheetI> {
  const query = qs.stringify({
    populate: {
      category: true,
      file: true,
      video: true,
    },
  });

  const response = await apiClient.get(`/memo-sheets/${memoId}?${query}`);

  const parseResult = CreateMemoResponseSchema.safeParse(response);
  if (!parseResult.success) {
    throw parseResult.error;
  }
  return parseResult.data.data;
}
