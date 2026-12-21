import { useMutation } from "@tanstack/react-query";
import { createShiftReport } from "../api/createShiftReport";
import type { ShiftI } from "../../shifts/schemas/Shift";

export function useCreateShiftReport(shiftId?: ShiftI["documentId"]) {
  return useMutation({
    mutationFn: (payload: Parameters<typeof createShiftReport>[0]) =>
      createShiftReport(payload, shiftId),
  });
}
