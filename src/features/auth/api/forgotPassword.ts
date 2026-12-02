import { apiClient } from "../../../apiClient";

export async function forgotPassword(email: string): Promise<unknown> {
  const response = await apiClient.post(`/auth/forgot-password`, {
    email,
  });
  return response;
}
