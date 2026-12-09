import { apiClient } from "../../../apiClient";
import type { CreateVolunteerPayload } from "../schemas/Volunteer";

export async function createVolunteerProfile(
  payload: CreateVolunteerPayload,
): Promise<unknown> {
  return await apiClient.post(`/volunteers/me`, { data: payload });
}
