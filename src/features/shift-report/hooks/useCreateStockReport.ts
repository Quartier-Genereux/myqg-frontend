import { useMutation } from "@tanstack/react-query";
import { createStockReport } from "../api/createStockReport";
import type { ShiftI } from "../../shifts/schemas/Shift";

export function useCreateStockReport(shiftId?: ShiftI["documentId"]) {
  return useMutation({
    mutationFn: (itemName: string) => createStockReport({ itemName, shiftId }),
  });
}
