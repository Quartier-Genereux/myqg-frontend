import { apiClient } from "../../../apiClient";
import {
  CreateAnimationCategoryResponseSchema,
  type AnimationCategoryI,
  type CreateAnimationCategoryPayload,
} from "../schemas/Animation";

export async function createAnimationCategory(
  payload: CreateAnimationCategoryPayload,
): Promise<AnimationCategoryI> {
  const response = await apiClient.post(`/animation-categories?`, {
    data: {
      name: payload.title,
      type: payload.type,
    },
  });

  const parseResult = CreateAnimationCategoryResponseSchema.safeParse(response);
  if (!parseResult.success) {
    console.log(parseResult.error);
    throw parseResult.error;
  }
  return parseResult.data.data;
}
