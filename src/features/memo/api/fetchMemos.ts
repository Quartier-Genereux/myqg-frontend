import qs from "qs";

import { apiClient } from "../../../apiClient";
import type { PaginationI } from "../../common/shemas/Pagination";
import { MemoResponseSchema, type MemoResponse } from "../schemas/Memo";

export async function fetchMemos(
  pagination: PaginationI,
): Promise<MemoResponse> {
  const query = qs.stringify({
    pagination: {
      pageSize: pagination.pageSize ?? 25,
      page: pagination.page,
    },
    populate: {
      category: true,
      file: true,
      video: true,
    },
    sort: ["order:asc"],
  });

  const response = await apiClient.get(`/memo-sheets?${query}`);

  const parseResult = MemoResponseSchema.safeParse(response);
  if (!parseResult.success) {
    console.log(parseResult.error);
    throw parseResult.error;
  }
  return parseResult.data;
}
