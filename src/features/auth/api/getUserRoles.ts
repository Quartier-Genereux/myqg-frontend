import { apiClient } from "../../../apiClient";
import { RoleResponseSchema, type RoleResponse } from "../schemas/User";

export async function getUserRoles(): Promise<RoleResponse> {
  const response = await apiClient.get(`/user-roles`);
  const parseResult = RoleResponseSchema.safeParse(response);
  if (!parseResult.success) {
    console.log(parseResult.error);
    throw parseResult.error;
  }
  return parseResult.data;
}
