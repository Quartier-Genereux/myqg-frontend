import { useQuery } from "@tanstack/react-query";
import type { ShiftI } from "../schemas/Shift";
import { fetchShift } from "../api/fetchShift";

export function useShift(shiftId: ShiftI["documentId"]) {
  return useQuery({
    queryKey: ["shifts", shiftId],
    queryFn: () => fetchShift(shiftId),
  });
}
