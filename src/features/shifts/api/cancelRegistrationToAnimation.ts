import { apiClient } from "../../../apiClient";
import type { AnimationI } from "../../animations/schemas/Animation";

export async function cancelRegistrationToAnimation(
  animationId: AnimationI["documentId"],
): Promise<unknown> {
  return await apiClient.delete(`/animations/${animationId}/register`);
}
