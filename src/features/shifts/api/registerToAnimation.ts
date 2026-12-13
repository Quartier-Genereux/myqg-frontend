import { apiClient } from "../../../apiClient";
import type { AnimationI } from "../../animations/schemas/Animation";

export async function registerToAnimation(
  animationId: AnimationI["documentId"],
  roleId: string,
): Promise<unknown> {
  const response = await apiClient.post(`/animations/${animationId}/register`, {
    roleId,
  });
  return response;
}
