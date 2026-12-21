import qs from "qs";
import { apiClient } from "../../../apiClient";
import {
  StockReportResponseSchema,
  type StockReportQuery,
  type StockReportResponse,
} from "../schemas/StockReport";
import type { PaginationI } from "../../common/shemas/Pagination";

export async function fetchStockReports(
  pagination: PaginationI & StockReportQuery,
): Promise<StockReportResponse> {
  const query = qs.stringify({
    populate: {
      volunteer: {
        populate: {
          user: true,
        },
      },
    },
    filters: {
      ...(typeof pagination.active === "boolean"
        ? { active: pagination.active }
        : {}),
      createdAt: {
        ...(pagination.before ? { $lte: pagination.before } : {}),
        ...(pagination.after ? { $gte: pagination.after } : {}),
      },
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
