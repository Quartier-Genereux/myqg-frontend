import { apiClient } from "../../../apiClient";
import {
  AnimationCategoryResponseSchema,
  type AnimationCategoryResponse,
} from "../schemas/Animation";

export async function getAnimationCategories(
  page = 1,
): Promise<AnimationCategoryResponse> {
  const response = await apiClient.get(
    `/animation-categories?pagination[pageSize]=1&pagination[page]=${page}`,
  );
  const parseResult = AnimationCategoryResponseSchema.safeParse(response);
  if (!parseResult.success) {
    throw parseResult.error;
  }
  return parseResult.data;
}
