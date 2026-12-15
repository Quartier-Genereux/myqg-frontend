import qs from "qs";

import { getYesterday } from "../utils/getYesterday";
import { apiClient } from "../../../apiClient";
import { ShiftResponseSchema, type ShiftResponse } from "../schemas/Shift";
import type { PaginationI } from "../../common/shemas/Pagination";

export async function getUpcomingShifts(
  pagination: PaginationI,
): Promise<ShiftResponse> {
  const query = qs.stringify(
    {
      filters: {
        startTime: {
          $gte: getYesterday(),
        },
        shiftStatus: { $ne: "cancelled" },
      },
      status: "published",
      pagination: {
        pageSize: pagination.pageSize ?? 25,
        page: pagination.page,
      },
      sort: ["startTime:asc"],
      populate: {
        requirements: {
          populate: {
            role: true,
          },
        },
        shift_registrations: {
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
    },
    {
      encodeValuesOnly: true,
    },
  );

  const response = await apiClient.get(`/shifts?${query}`);

  const parseResult = ShiftResponseSchema.safeParse(response);
  if (!parseResult.success) {
    console.log(parseResult.error);
    throw parseResult.error;
  }
  return parseResult.data;
}
