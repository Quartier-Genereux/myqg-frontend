import qs from "qs";

import { apiClient } from "../../../apiClient";
import type { PaginationI } from "../../common/shemas/Pagination";
import {
  AnimationResponseSchema,
  type AnimationResponse,
} from "../schemas/Animation";
import { formatQueryDate } from "../../shifts/utils/formatQueryDate";

export async function fetchAnimations(
  pagination: PaginationI & { after?: Date | null; before?: Date | null },
): Promise<AnimationResponse> {
  const query = qs.stringify(
    {
      filters: {
        ...(pagination.after
          ? {
              startTime: {
                $gte: formatQueryDate(pagination.after),
              },
            }
          : {}),
        ...(pagination.before
          ? {
              endTime: {
                $lte: formatQueryDate(pagination.before),
              },
            }
          : {}),
      },
      status: "published",
      sort: ["startTime:asc"],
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
