import { apiClient } from "../../../apiClient";
import {
  RefreshTokenResponseSchema,
  type RefreshTokenResponse,
} from "../schemas/User";

export async function refreshToken(): Promise<RefreshTokenResponse> {
  const response = await apiClient.post(`/auth/refresh`);
  const parsedResult = RefreshTokenResponseSchema.safeParse(response);
  if (!parsedResult.success) {
    throw new Error(parsedResult.error.message, parsedResult.error);
  }
  return parsedResult.data;
}
