import { apiClient } from "../../../apiClient";
import type { AnimationI } from "../schemas/Animation";

export async function deleteAnimation(animationId: AnimationI["documentId"]) {
  await apiClient.delete(`/animations/${animationId}`);
}
