import { useQuery } from "@tanstack/react-query";
import { fetchClosingPeriod } from "../api/fetchClosingPeriod";
import type { ClosingPeriodI } from "../schemas/ClosingPeriod";

export function useFetchClosingPeriod(
  closingPeriodId: ClosingPeriodI["documentId"],
) {
  return useQuery({
    queryFn: () => fetchClosingPeriod(closingPeriodId),
    queryKey: ["closing-periods", closingPeriodId],
  });
}
