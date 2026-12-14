import { apiClient } from "../../apiClient";
import type { RegistrationPayload } from "./schemas/Register";
import {
  LoginResponseSchema,
  UserWithVolunteerSchema,
  type LoginResponse,
  type UserWithVolunteerI,
} from "./schemas/User";

export async function login(
  identifier: string,
  password: string,
): Promise<LoginResponse> {
  const response = await apiClient.post(`/auth/local`, {
    identifier,
    password,
  });
  const parsedResult = LoginResponseSchema.safeParse(response);
  if (!parsedResult.success) {
    throw new Error(parsedResult.error.message, parsedResult.error);
  }
  return parsedResult.data;
}

export async function register(payload: RegistrationPayload) {
  const response = await apiClient.post(`/auth/local/register`, payload);
  const parsedResult = LoginResponseSchema.safeParse(response);
  if (!parsedResult.success) {
    throw new Error(parsedResult.error.message, parsedResult.error);
  }
  return parsedResult.data;
}

export async function logout() {
  await apiClient.post(`/auth/logout`);
  return true;
}

export async function getMe(): Promise<UserWithVolunteerI> {
  const response = await apiClient.get(`/users/me`);
  const parsedResult = UserWithVolunteerSchema.safeParse(response);
  if (!parsedResult.success) {
    throw new Error(parsedResult.error.message, parsedResult.error);
  }
  return parsedResult.data;
}
