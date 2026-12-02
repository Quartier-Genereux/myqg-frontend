import { useQuery } from "@tanstack/react-query";
import { getUpcomingShifts } from "../api/getShifts";

export function useUpcomingShifts() {
  return useQuery({
    queryKey: ["shifts", "upcoming"],
    queryFn: getUpcomingShifts,
  });
}
