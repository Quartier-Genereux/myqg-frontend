import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../AuthContext";
import { fetchVolunteer } from "../api/fetchVolunteer";

export function useVolunteer() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["user", user?.volunteer?.documentId],
    enabled: !!user?.volunteer,
    queryFn: () => fetchVolunteer(user!.volunteer!.documentId),
    refetchInterval: 5_000, // 5 seconds
  });
}
