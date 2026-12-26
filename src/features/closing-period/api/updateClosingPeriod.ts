import { apiClient } from "../../../apiClient";

import {
  CreateClosingPeriodResponseSchema,
  type ClosingPeriodI,
  type CreateClosingPeriodPayload,
} from "../schemas/ClosingPeriod";

export async function updateClosingPeriod(
  closingPeriodId: ClosingPeriodI["documentId"],
  payload: CreateClosingPeriodPayload,
) {
  const response = await apiClient.put(`/closing-periods/${closingPeriodId}`, {
    data: payload,
  });
  return CreateClosingPeriodResponseSchema.parse(response).data;
}
