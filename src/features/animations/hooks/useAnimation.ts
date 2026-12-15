import { useQuery } from "@tanstack/react-query";
import type { AnimationI } from "../schemas/Animation";
import { fetchAnimation } from "../api/fetchAnimation";

export function useAnimation(animationId: AnimationI["documentId"]) {
  return useQuery({
    queryKey: ["animations", animationId],
    queryFn: () => fetchAnimation(animationId),
  });
}
