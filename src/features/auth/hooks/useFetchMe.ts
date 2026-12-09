import { useQuery } from "@tanstack/react-query";
import { fetchMe } from "../api/fetchMe";
import { useState } from "react";

export function useFetchMe() {
  const [enabled, setEnabled] = useState(false);
  const result = useQuery({
    queryKey: ["me"],
    queryFn: fetchMe,
    enabled,
  });
  return { ...result, setEnabled };
}
