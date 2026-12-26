import z from "zod";
import {
  ApiPaginatedResponseSchema,
  ApiResponseSchema,
} from "../../common/shemas/ApiPaginatedResponse";
import type { Dayjs } from "dayjs";

const ClosingPeriodSchema = z.object({
  documentId: z.string().brand<"CloringPeriodId">(),
  name: z.string().nullable().optional(),
  from: z.coerce.date(),
  to: z.coerce.date(),
});

export const ClosingPeriodResponseSchema =
  ApiPaginatedResponseSchema(ClosingPeriodSchema);
export const CreateClosingPeriodResponseSchema =
  ApiResponseSchema(ClosingPeriodSchema);
export type ClosingPeriodResponseI = z.infer<
  typeof ClosingPeriodResponseSchema
>;
export type ClosingPeriodI = z.infer<typeof ClosingPeriodSchema>;

export interface CreateClosingPeriodPayload {
    name: string;
    from: Dayjs;
    to: Dayjs;
}