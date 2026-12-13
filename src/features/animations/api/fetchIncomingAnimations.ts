import qs from "qs";

import { apiClient } from "../../../apiClient";
import { getYesterday } from "../../shifts/utils/getYesterday";
import type { PaginationI } from "../../common/shemas/Pagination";
import {
  AnimationResponseSchema,
  type AnimationResponse,
} from "../schemas/Animation";

export async function fetchIncomingAnimations(
  pagination: PaginationI,
): Promise<AnimationResponse> {
  const query = qs.stringify(
    {
      filters: {
        startTime: {
          $gte: getYesterday(),
        },
      },
      status: "published",
      sort: ["startTime:asc"],
      populate: {
        category: true,
        registrations: {
          populate: {
            role: true,
            volunteer: {
              populate: {
                user: true,
              },
            },
          },
        },
      },
      pagination: {
        pageSize: pagination.pageSize ?? 25,
        page: pagination.page,
      },
    },
    {
      encodeValuesOnly: true,
    },
  );

  const response = await apiClient.get(`/animations?${query}`);

  const parseResult = AnimationResponseSchema.safeParse(response);
  if (!parseResult.success) {
    console.error(parseResult.error);
    throw parseResult.error;
  }
  return parseResult.data;
}
