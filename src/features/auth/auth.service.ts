import {
  LoginResponseSchema,
  UserWithVolunteerSchema,
  type LoginResponse,
  type UserWithVolunteerI,
} from "./schemas/User";

const API_URL = import.meta.env.VITE_API_URL;

export async function login(
  identifier: string,
  password: string,
): Promise<LoginResponse> {
  const response = await fetch(`${API_URL}/api/auth/local`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ identifier, password }),
  });

  if (!response.ok) {
    throw new Error("Identifiants incorrects");
  }

  const data = await response.json();
  const parsedResult = LoginResponseSchema.safeParse(data);
  if (!parsedResult.success) {
    throw new Error(parsedResult.error.message, parsedResult.error);
  }
  return parsedResult.data;
}

export async function getMe(jwt: string): Promise<UserWithVolunteerI> {
  const response = await fetch(`${API_URL}/api/users/me`, {
    headers: {
      Authorization: `Bearer ${jwt}`,
    },
  });

  if (!response.ok) {
    throw new Error("Session invalide");
  }

  const data = await response.json();
  const parsedResult = UserWithVolunteerSchema.safeParse(data);
  if (!parsedResult.success) {
    throw new Error(parsedResult.error.message, parsedResult.error);
  }
  return parsedResult.data;
}
