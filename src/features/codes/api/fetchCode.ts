import { apiClient } from "../../../apiClient";
import { CreateCodeResponseSchema, type CodeI } from "../schemas/Code";

export async function fetchCode(codeId: CodeI["documentId"]): Promise<CodeI> {
  const response = await apiClient.get(`/codes/${codeId}`);

  const parseResult = CreateCodeResponseSchema.safeParse(response);
  if (!parseResult.success) {
    throw parseResult.error;
  }
  return parseResult.data.data;
}
