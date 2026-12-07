import qs from "qs";
import { apiClient } from "../../../apiClient";
import {
  CreateMemoResponseSchema,
  type MemoSheetI,
  type CreateMemoPayload,
} from "../schemas/Memo";
import type { MediaI } from "../../media/schemas/Media";

export async function updateMemo(
  memoId: MemoSheetI["documentId"],
  payload: CreateMemoPayload & { file?: MediaI | null },
) {
  const query = qs.stringify({
    populate: {
      category: true,
      file: true,
      video: true,
    },
  });
  const response = await apiClient.put(`/memo-sheets/${memoId}?${query}`, {
    data: {
      title: payload.title,
      category: payload.category?.documentId,
      file: payload.file
        ? {
            connect: [payload.file.documentId],
          }
        : null,
      video: !payload.file && payload.video.videoId ? payload.video : null,
    },
  });
  const parseResult = CreateMemoResponseSchema.safeParse(response);
  if (!parseResult.success) {
    console.log(parseResult.error);
    throw parseResult.error;
  }
  return parseResult.data.data;
}
