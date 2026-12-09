import { apiClient } from "../../../apiClient";
import { UserWithVolunteerSchema } from "../schemas/User";

export async function fetchMe() {
  const response = await apiClient.get(`/users/me`);
  const parsedResult = UserWithVolunteerSchema.safeParse(response);
  if (!parsedResult.success) {
    throw new Error(parsedResult.error.message, parsedResult.error);
  }
  return parsedResult.data;
}
