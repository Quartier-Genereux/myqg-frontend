import qs from "qs";

import { getYesterday } from "../utils/getYesterday";
import { apiClient } from "../../../apiClient";
import { ShiftResponseSchema, type ShiftResponse } from "../schemas/Shift";

export async function getUpcomingShifts(): Promise<ShiftResponse> {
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
