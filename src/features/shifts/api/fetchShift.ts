import qs from "qs";
import { apiClient } from "../../../apiClient";
import { CreateShiftResponseSchema, type ShiftI } from "../schemas/Shift";

export async function fetchShift(
  shiftId: ShiftI["documentId"],
): Promise<ShiftI> {
  const query = qs.stringify({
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
  });

  const response = await apiClient.get(`/shifts/${shiftId}?${query}`);

  return CreateShiftResponseSchema.parse(response).data;
}
