import { apiClient } from "../../../apiClient";
import { getDefaultRank, getRankAfter } from "../../common/utils/string-rank";
import {
  CreateSheetCategoryResponseSchema,
  type CreateSheetCategoryPayload,
  type SheetCategoryI,
} from "../schemas/Memo";

export async function createSheetCategory(
  payload: CreateSheetCategoryPayload,
): Promise<SheetCategoryI> {
  const response = await apiClient.post(`/sheet-categories`, {
    data: {
      title: payload.title,
      order: payload.after
        ? getRankAfter(payload.after.order)
        : getDefaultRank(),
    },
  });
  const parseResult = CreateSheetCategoryResponseSchema.safeParse(response);
  if (!parseResult.success) {
    console.log(parseResult.error);
    throw parseResult.error;
  }
  return parseResult.data.data;
}
