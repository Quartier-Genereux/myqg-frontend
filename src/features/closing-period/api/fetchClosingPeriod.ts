import { apiClient } from "../../../apiClient";
import {
  CreateClosingPeriodResponseSchema,
  type ClosingPeriodI,
} from "../schemas/ClosingPeriod";

export async function fetchClosingPeriod(
  closingPeriodId: ClosingPeriodI["documentId"],
): Promise<ClosingPeriodI> {
  const response = await apiClient.get(`/closing-periods/${closingPeriodId}`);

  return CreateClosingPeriodResponseSchema.parse(response).data;
}
