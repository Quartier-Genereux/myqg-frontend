import z from "zod";
import {
  ApiPaginatedResponseSchema,
  ApiResponseSchema,
} from "../../common/shemas/ApiPaginatedResponse";

const CodeSchema = z.object({
  id: z.number(),
  documentId: z.string().brand<"CodeId">(),
  titre: z.string(),
  code: z.string().nullable().optional(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export const CodeResponseSchema = ApiPaginatedResponseSchema(CodeSchema);
export const CreateCodeResponseSchema = ApiResponseSchema(CodeSchema);
export type CodeResponseI = z.infer<typeof CodeResponseSchema>;
export type CodeI = z.infer<typeof CodeSchema>;

export interface CreateCodePayload {
  titre: string;
  code: string;
}
