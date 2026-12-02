import { apiClient } from "../../../apiClient";

export async function registerToShift(
  shiftId: string,
  roleId: string,
): Promise<unknown> {
  const response = await apiClient.post(`/shifts/${shiftId}/register`, {
    roleId,
  });
  return response;
}
