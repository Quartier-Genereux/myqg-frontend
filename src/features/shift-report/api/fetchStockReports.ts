import qs from "qs";
import { apiClient } from "../../../apiClient";
import {
  StockReportResponseSchema,
  type StockReportResponse,
} from "../schemas/StockReport";
import type { PaginationI } from "../../common/shemas/Pagination";

export async function fetchStockReports(
  pagination: PaginationI,
): Promise<StockReportResponse> {
  const query = qs.stringify({
    populate: {},
    filters: {
      active: true,
    },
    pagination: {
      pageSize: pagination.pageSize ?? 25,
      page: pagination.page,
    },
    sort: ["createdAt:asc"],
  });

  const response = await apiClient.get(`/stock-reports?${query}`);

  return StockReportResponseSchema.parse(response);
}
