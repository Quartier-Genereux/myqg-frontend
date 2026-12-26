import { apiClient } from "../../../apiClient";
import type { ClosingPeriodI } from "../schemas/ClosingPeriod";

export async function deleteClosingPeriod(
  closingPeriodId: ClosingPeriodI["documentId"],
) {
  await apiClient.delete(`/closing-periods/${closingPeriodId}`);
}
