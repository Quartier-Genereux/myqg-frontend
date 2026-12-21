import qs from "qs";
import { apiClient } from "../../../apiClient";

import type { PaginationI } from "../../common/shemas/Pagination";
import {
  ShiftReportResponseSchema,
  type ShiftReportResponse,
} from "../schemas/ShiftReport";

export async function fetchShiftReports(
  pagination: PaginationI,
): Promise<ShiftReportResponse> {
  const query = qs.stringify({
    populate: {
      volunteer: {
        populate: {
          user: true,
        },
      },
      shift: true,
    },
    pagination: {
      pageSize: pagination.pageSize ?? 25,
      page: pagination.page,
    },
    sort: ["createdAt:desc"],
  });

  const response = await apiClient.get(`/shift-reports?${query}`);

  return ShiftReportResponseSchema.parse(response);
}
