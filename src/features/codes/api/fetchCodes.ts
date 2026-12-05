import qs from "qs";

import { apiClient } from "../../../apiClient";
import type { PaginationI } from "../../common/shemas/Pagination";
import { CodeResponseSchema, type CodeResponseI } from "../schemas/Code";

export async function fetchCodes(
  pagination: PaginationI,
): Promise<CodeResponseI> {
  const query = qs.stringify({
    pagination: {
      pageSize: pagination.pageSize ?? 25,
      page: pagination.page,
    },
    //sort: ["startTime:asc"],
  });

  const response = await apiClient.get(`/codes?${query}`);

  const parseResult = CodeResponseSchema.safeParse(response);
  if (!parseResult.success) {
    console.log(parseResult.error);
    throw parseResult.error;
  }
  return parseResult.data;
}
