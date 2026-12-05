import z from "zod";
import type { Dayjs } from "dayjs";
import { ApiPaginatedResponseSchema, ApiResponseSchema } from "../../common/shemas/ApiPaginatedResponse";
import type { CreateRequirementI } from "../../volunteer-requirements/schemas/CreateRequirement";

const AnimationCategorySchema = z.object({
  id: z.number(),
  documentId: z.string().brand<"AnimationCategoryId">(),
  name: z.string().nullable().optional(),
  type: z.enum(["public", "private", "internal", "external"]),
});
export const AnimationCategoryResponseSchema = ApiPaginatedResponseSchema(
  AnimationCategorySchema,
);
export type AnimationCategoryResponse = z.infer<
  typeof AnimationCategoryResponseSchema
>;

export type AnimationCategoryI = z.infer<typeof AnimationCategorySchema>;

export interface CreateAnimationCategoryI {
  name: string;
  type: AnimationCategoryI["type"];
}

export interface CreateAnimationI {
  title?: string;
  category: AnimationCategoryI | null;
  startTime: Dayjs;
  endTime: Dayjs;
  requirements: CreateRequirementI[];
}

const AnimationSchema = z.object({
  id: z.number(),
  documentId: z.string().brand<"AnimationId">(),
  title: z.string().nullable().optional(),
  category: AnimationCategorySchema,
  startTime: z.coerce.date(),
  endTime: z.coerce.date(),
});

export const AnimationResponseSchema = ApiPaginatedResponseSchema(AnimationSchema);
export const CreateAnimationResponseSchema = ApiResponseSchema(AnimationSchema);

export type AnimationI = z.infer<typeof AnimationSchema>;
export type AnimationResponse = z.infer<typeof AnimationResponseSchema>;
