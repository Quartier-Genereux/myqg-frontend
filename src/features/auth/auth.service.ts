import { apiClient } from "../../apiClient";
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

export async function getMe(): Promise<UserWithVolunteerI> {
  const response = await apiClient.get(`/users/me`);
  const parsedResult = UserWithVolunteerSchema.safeParse(response);
  if (!parsedResult.success) {
    throw new Error(parsedResult.error.message, parsedResult.error);
  }
  return parsedResult.data;
}
