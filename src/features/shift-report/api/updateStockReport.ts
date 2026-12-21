import { apiClient } from "../../../apiClient";
import type { StockReportI } from "../schemas/StockReport";

export async function updateStockReport(
  stockReportId: StockReportI["documentId"],
  payload: { active: boolean },
) {
  return apiClient.put(`/stock-reports/${stockReportId}`, { data: payload });
}
