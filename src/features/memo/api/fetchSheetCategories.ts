import qs from "qs";

import { apiClient } from "../../../apiClient";
import type { PaginationI } from "../../common/shemas/Pagination";
import {
  SheetCategoryResponseSchema,
  type SheetCategoryResponse,
} from "../schemas/Memo";

export async function fetchSheetCategories(
  pagination: PaginationI,
): Promise<SheetCategoryResponse> {
  const query = qs.stringify({
    pagination: {
      pageSize: pagination.pageSize ?? 25,
      page: pagination.page,
    },
    sort: ["order:asc"],
  });

  const response = await apiClient.get(`/sheet-categories?${query}`);

  const parseResult = SheetCategoryResponseSchema.safeParse(response);
  if (!parseResult.success) {
    console.log(parseResult.error);
    throw parseResult.error;
  }
  return parseResult.data;
}
