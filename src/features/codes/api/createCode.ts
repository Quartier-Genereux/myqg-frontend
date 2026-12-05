import { apiClient } from "../../../apiClient";
import {
  CreateCodeResponseSchema,
  type CreateCodePayload,
} from "../schemas/Code";

export async function createCode(payload: CreateCodePayload) {
  const response = await apiClient.post(`/codes`, {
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
