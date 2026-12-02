import { apiClient } from "../../../apiClient";
import { LoginResponseSchema, type LoginResponse } from "../schemas/User";

export async function resetPassword(payload: {
  code: string;
  password: string;
  passwordConfirmation: string;
}): Promise<LoginResponse> {
  const response = await apiClient.post(`/auth/reset-password`, payload);
  const parsedResult = LoginResponseSchema.safeParse(response);
  if (!parsedResult.success) {
    throw new Error(parsedResult.error.message, parsedResult.error);
  }
  return parsedResult.data;
}
