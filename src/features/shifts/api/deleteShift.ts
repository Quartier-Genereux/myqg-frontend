import { apiClient } from "../../../apiClient";

import { type ShiftI } from "../schemas/Shift";

export async function deleteShift(shiftId: ShiftI["documentId"]) {
  await apiClient.put(`/shifts/${shiftId}`, {
    data: {
      shiftStatus: "cancelled",
    },
    published: true,
  });
}
