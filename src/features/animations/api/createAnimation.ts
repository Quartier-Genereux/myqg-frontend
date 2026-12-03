import { apiClient } from "../../../apiClient";
import { type CreateAnimationI } from "../schemas/Animation";

export async function createAnimation(payload: CreateAnimationI): Promise<unknown> {
  const response = await apiClient.post(`/animations`, {
    status: "published",
    data: {
      title: payload.title,
      category: payload.category?.documentId,
      startTime: payload.startTime.format("YYYY-MM-DDTHH:mm:ss[Z]"),
      endTime: payload.endTime.format("YYYY-MM-DDTHH:mm:ss[Z]"),
      requirements: payload.requirements,
    },
  });
  return response;
}
