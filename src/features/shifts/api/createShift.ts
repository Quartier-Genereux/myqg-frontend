import { apiClient } from "../../../apiClient";
import { type CreateShiftI } from "../schemas/Shift";

export async function createShift(payload: CreateShiftI): Promise<unknown> {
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

  const response = await apiClient.post(`/shifts`, {
    status: "published",
    data: {
      startTime: startTime.format("YYYY-MM-DDTHH:mm:ss[Z]"),
      endTime: endTime.format("YYYY-MM-DDTHH:mm:ss[Z]"),
      shiftStatus: "open",
      requirements: payload.requirements,
    },
  });
  return response;
  /*const parseResult = ShiftResponseSchema.safeParse(response);
  if (!parseResult.success) {
    console.log(parseResult.error);
    throw parseResult.error;
  }
  return parseResult.data;*/
}
