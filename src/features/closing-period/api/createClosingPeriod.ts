import { apiClient } from "../../../apiClient";
import {
  CreateClosingPeriodResponseSchema,
  type CreateClosingPeriodPayload,
} from "../schemas/ClosingPeriod";

export async function createClosingPeriod(payload: CreateClosingPeriodPayload) {
  const response = await apiClient.post(`/closing-periods`, {
    data: payload,
  });
  return CreateClosingPeriodResponseSchema.parse(response).data;
}
