import qs from "qs";
import { apiClient } from "../../../apiClient";

import {
  CreateAnimationResponseSchema,
  type CreateAnimationI,
  type AnimationI,
} from "../schemas/Animation";

export async function updateAnimation(
  animationId: AnimationI["documentId"],
  payload: CreateAnimationI,
) {
  const query = qs.stringify({
    populate: {
      category: true,
      requirements: {
        populate: {
          role: true,
        },
      },
      registrations: {
        populate: {
          role: true,
          volunteer: {
            populate: {
              user: true,
              roles: true,
            },
          },
        },
      },
    },
  });
  const response = await apiClient.put(`/animations/${animationId}?${query}`, {
    data: {
      title: payload.title,
      category: payload.category?.documentId,
      startTime: payload.startTime.format("YYYY-MM-DDTHH:mm:ss[Z]"),
      endTime: payload.endTime.format("YYYY-MM-DDTHH:mm:ss[Z]"),
      requirements: payload.requirements,
    },
    published: true,
  });
  return CreateAnimationResponseSchema.parse(response).data;
}
