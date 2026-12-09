import qs from "qs";
import { apiClient } from "../../../apiClient";
import type { PaginationI } from "../../common/shemas/Pagination";
import {
  VolunteerResponseSchema,
  type VolunteerFilters,
} from "../schemas/Volunteer";

export async function fetchUsers(payload: PaginationI & VolunteerFilters) {
  const query = qs.stringify({
    ...(payload.query
      ? {
          filters: {
            $or: [
              {
                firstName: {
                  $containsi: payload.query,
                },
              },
              {
                lastName: {
                  $containsi: payload.query,
                },
              },
              {
                user: {
                  username: {
                    $containsi: payload.query,
                  },
                },
              },
            ],
          },
        }
      : {}),
    pagination: {
      pageSize: payload.pageSize ?? 25,
      page: payload.page,
    },
    sort: payload.sortModel.map((sort) => `${sort.field}:${sort.sort}`),
    populate: {
      user: true,
      roles: true,
    },
  });
  const data = await apiClient.get(`/volunteers?${query}`);
  return VolunteerResponseSchema.parse(data);
}
