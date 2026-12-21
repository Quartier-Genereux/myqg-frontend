import { apiClient } from "../../../apiClient";
import type { ShiftI } from "../../shifts/schemas/Shift";

export async function createStockReport(payload: {
  itemName: string;
  shiftId?: ShiftI["documentId"];
}) {
  await apiClient.post(`/stock-report/create`, {
    data: { ...payload, active: true },
  });
}
