import qs from "qs";
import { apiClient } from "../../../apiClient";

import {
  CreateShiftResponseSchema,
  type CreateShiftI,
  type ShiftI,
} from "../schemas/Shift";

export async function updateShift(
  shiftId: ShiftI["documentId"],
  payload: CreateShiftI,
) {
  const startTime = payload.date
    .set("hour", payload.startTime.get("hour"))
    .set("minute", payload.startTime.get("minute"))
    .set("second", 0)
    .set("ms", 0);

  const endTime = payload.date
    .set("hour", payload.endTime.get("hour"))
    .set("minute", payload.endTime.get("minute"))
    .set("second", 0)
    .set("ms", 0)
    .add(payload.endTime.hour() < payload.startTime.hour() ? 1 : 0, "day");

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
  const response = await apiClient.put(`/shifts/${shiftId}?${query}`, {
    data: {
      label: payload.label,
      startTime: startTime.format("YYYY-MM-DDTHH:mm:ss[Z]"),
      endTime: endTime.format("YYYY-MM-DDTHH:mm:ss[Z]"),
      shiftStatus: "open",
      requirements: payload.requirements.map((requirement) => ({
        minVolunteers: requirement.minVolunteers,
        maxVolunteers: requirement.maxVolunteers,
        role: {
          connect: [requirement.role.documentId],
        },
      })),
    },
    published: true,
  });
  return CreateShiftResponseSchema.parse(response).data;
}
