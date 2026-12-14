import qs from "qs";
import type { Dayjs } from "dayjs";
import { apiClient } from "../../../apiClient";
import type { PaginationI } from "../../common/shemas/Pagination";

import { UserEventResponseSchema } from "../schemas/UserEvent";
import type { UserI } from "../../auth/schemas/User";

export interface UserEventsFilters {
  userId?: UserI["documentId"];
  query?: string;
  after?: Dayjs | null;
  before?: Dayjs | null;
}

export async function fetchUserEvents(
  filters: UserEventsFilters,
  payload: PaginationI,
) {
  const query = qs.stringify({
    filters: {
      ...(filters.userId ? { user: { documentId: filters.userId } } : {}),
      ...(filters.after || filters.before
        ? {
            createdAt: {
              ...(filters.after ? { $gte: filters.after.toISOString() } : {}),
              ...(filters.before ? { $lte: filters.before.toISOString() } : {}),
            },
          }
        : {}),
      ...(filters.query
        ? {
            $or: [
              {
                user: {
                  volunteer: {
                    firstName: {
                      $containsi: filters.query,
                    },
                  },
                },
              },
              {
                user: {
                  volunteer: {
                    lastName: {
                      $containsi: filters.query,
                    },
                  },
                },
              },
              {
                user: {
                  username: {
                    $containsi: filters.query,
                  },
                },
              },
            ],
          }
        : {}),
    },
    sort: [`createdAt:desc`],
    pagination: {
      pageSize: payload.pageSize ?? 25,
      page: payload.page,
    },
    populate: {
      user: {
        populate: {
          volunteer: {
            populate: {
              roles: true,
            },
          },
        },
      },
    },
  });
  const data = await apiClient.get(`/user-events?${query}`);
  return UserEventResponseSchema.parse(data);
}
