import qs from "qs";
import { apiClient } from "../../../apiClient";
import {
  CreateAnimationResponseSchema,
  type AnimationI,
} from "../schemas/Animation";

export async function fetchAnimation(
  animationId: AnimationI["documentId"],
): Promise<AnimationI> {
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

  const response = await apiClient.get(`/animations/${animationId}?${query}`);

  return CreateAnimationResponseSchema.parse(response).data;
}
