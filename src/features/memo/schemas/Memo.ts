import z from "zod";
import {
  ApiPaginatedResponseSchema,
  ApiResponseSchema,
} from "../../common/shemas/ApiPaginatedResponse";
import { MediaSchema } from "../../media/schemas/Media";

const SheetCategorySchema = z.object({
  id: z.number(),
  documentId: z.string().brand<"SheetCategoryId">(),
  title: z.string(),
  order: z.string(),
});

const EmbeddedVideoSchema = z.object({
  source: z.enum(["youtube", "peertube"]),
  videoId: z.string(),
  domainName: z.string().optional().nullable(),
});
export type EmbeddedVideoI = z.infer<typeof EmbeddedVideoSchema>;

const MemoSheetSchema = z.object({
  id: z.number(),
  documentId: z.string().brand<"MemoSheetId">(),
  title: z.string(),
  order: z.string(),
  category: SheetCategorySchema,
  file: MediaSchema.optional().nullable(),
  video: EmbeddedVideoSchema.optional().nullable(),
});

export type SheetCategoryI = z.infer<typeof SheetCategorySchema>;
export type MemoSheetI = z.infer<typeof MemoSheetSchema>;

export interface CreateMemoPayload {
  title: string;
  after: MemoSheetI | null;
  category: SheetCategoryI | null;
  video: EmbeddedVideoI;
}

export interface CreateSheetCategoryPayload {
  title: string;
  after: SheetCategoryI | null;
}

export const SheetCategoryResponseSchema =
  ApiPaginatedResponseSchema(SheetCategorySchema);
export const CreateSheetCategoryResponseSchema =
  ApiResponseSchema(SheetCategorySchema);

export type SheetCategoryResponse = z.infer<typeof SheetCategoryResponseSchema>;

export const MemoResponseSchema = ApiPaginatedResponseSchema(MemoSheetSchema);
export const CreateMemoResponseSchema = ApiResponseSchema(MemoSheetSchema);

export type MemoResponse = z.infer<typeof MemoResponseSchema>;

export type MemoType = "file" | "video";
