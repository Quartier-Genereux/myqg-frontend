import qs from "qs";
import { apiClient } from "../../../apiClient";
import {
  CreateAnimationResponseSchema,
  type AnimationI,
  type CreateAnimationI,
} from "../schemas/Animation";

export async function createAnimation(
  payload: CreateAnimationI,
): Promise<AnimationI> {
  const query = qs.stringify({
    populate: {
      category: true,
      registrations: {
        populate: {
          volunteer: {
            populate: {
              user: true,
            },
          },
        },
      },
    },
  });
  const response = await apiClient.post(`/animations?${query}`, {
    status: "published",
    data: {
      title: payload.title,
      category: payload.category?.documentId,
      startTime: payload.startTime.format("YYYY-MM-DDTHH:mm:ss[Z]"),
      endTime: payload.endTime.format("YYYY-MM-DDTHH:mm:ss[Z]"),
      requirements: payload.requirements,
    },
  });

  const parseResult = CreateAnimationResponseSchema.safeParse(response);
  if (!parseResult.success) {
    console.log(parseResult.error);
    throw parseResult.error;
  }
  return parseResult.data.data;
}
