import qs from "qs";
import { apiClient } from "../../../apiClient";
import { getDefaultRank, getRankAfter } from "../../common/utils/string-rank";
import type { MediaI } from "../../media/schemas/Media";
import {
  CreateMemoResponseSchema,
  type CreateMemoPayload,
  type MemoSheetI,
} from "../schemas/Memo";

export async function createMemo(
  payload: CreateMemoPayload & { file?: MediaI },
): Promise<MemoSheetI> {
  const query = qs.stringify({
    populate: {
      category: true,
    },
  });
  const response = await apiClient.post(`/memo-sheets?${query}`, {
    data: {
      title: payload.title,
      order: payload.after
        ? getRankAfter(payload.after.order)
        : getDefaultRank(),
      category: payload.category?.documentId,
      file: payload.file
        ? {
            connect: [payload.file.documentId],
          }
        : undefined,
      video: !payload.file && payload.video.videoId ? payload.video : undefined,
    },
  });
  const parseResult = CreateMemoResponseSchema.safeParse(response);
  if (!parseResult.success) {
    console.log(parseResult.error);
    throw parseResult.error;
  }
  return parseResult.data.data;
}
