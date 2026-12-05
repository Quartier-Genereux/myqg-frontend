import { useQuery } from "@tanstack/react-query";
import type { CodeI } from "../schemas/Code";
import { fetchCode } from "../api/fetchCode";

export function useCode(codeId: CodeI["documentId"]) {
  return useQuery({
    queryKey: ["code", codeId],
    queryFn: () => fetchCode(codeId),
  });
}
