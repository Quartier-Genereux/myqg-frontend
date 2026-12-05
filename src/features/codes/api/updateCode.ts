import { apiClient } from "../../../apiClient";
import {
  CreateCodeResponseSchema,
  type CodeI,
  type CreateCodePayload,
} from "../schemas/Code";

export async function updateCode(codeId: CodeI["documentId"], payload: CreateCodePayload) {
  const response = await apiClient.put(`/codes/${codeId}`, {
    data: {
      titre: payload.titre,
      code: payload.code,
    },
  });
  const parseResult = CreateCodeResponseSchema.safeParse(response);
  if (!parseResult.success) {
    console.log(parseResult.error);
    throw parseResult.error;
  }
  return parseResult.data.data;
}
