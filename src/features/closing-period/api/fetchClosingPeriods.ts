import qs from "qs";

import { apiClient } from "../../../apiClient";
import type { PaginationI } from "../../common/shemas/Pagination";
import {
  ClosingPeriodResponseSchema,
  type ClosingPeriodResponseI,
} from "../schemas/ClosingPeriod";
import { formatQueryDate } from "../../shifts/utils/formatQueryDate";

export async function fetchClosingPeriods(
  pagination: PaginationI,
): Promise<ClosingPeriodResponseI> {
  const query = qs.stringify({
    filters: {
      to: {
        $gte: formatQueryDate(new Date()),
      },
    },
    pagination: {
      pageSize: pagination.pageSize ?? 25,
      page: pagination.page,
    },
    sort: ["from:asc"],
  });

  const response = await apiClient.get(`/closing-periods?${query}`);

  return ClosingPeriodResponseSchema.parse(response);
}
