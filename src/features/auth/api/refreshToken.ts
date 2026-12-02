import { apiClient } from "../../../apiClient";
import { LoginResponseSchema, type LoginResponse } from "../schemas/User";

export async function refreshToken(): Promise<LoginResponse> {
  const response = await apiClient.post(`/auth/refresh`);
  const parsedResult = LoginResponseSchema.safeParse(response);
  if (!parsedResult.success) {
    throw new Error(parsedResult.error.message, parsedResult.error);
  }
  return parsedResult.data;
}
