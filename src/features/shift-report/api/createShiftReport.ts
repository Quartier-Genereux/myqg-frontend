import { apiClient } from "../../../apiClient";
import type { ShiftI } from "../../shifts/schemas/Shift";
import type { CreateShiftReportPayload } from "../schemas/CreateShiftReport";

export async function createShiftReport(
  payload: CreateShiftReportPayload,
  shiftId?: ShiftI["documentId"],
) {
  await apiClient.post(`/shift-report/create`, {
    data: { ...payload, shiftId },
  });
}
