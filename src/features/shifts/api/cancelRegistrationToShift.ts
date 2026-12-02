import { apiClient } from "../../../apiClient";

export async function cancelRegistrationToShift(
  shiftId: string,
): Promise<unknown> {
  return await apiClient.delete(`/shifts/${shiftId}/register`);
}
