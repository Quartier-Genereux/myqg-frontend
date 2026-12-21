import z from "zod";
import { UserSchema, VolunteerSchema } from "../../auth/schemas/User";
import { ApiPaginatedResponseSchema } from "../../common/shemas/ApiPaginatedResponse";

export const VolunteerWithUserShema = z.intersection(
  VolunteerSchema,
  z.object({
    user: UserSchema,
  }),
);

const ShiftReportSchema = z.object({
  documentId: z.string().brand<"ShiftReportId">(),
  deposedInSafeAmount: z.number(),
  envelopeNumber: z.number().nullable().optional(),
  cashFloatServiceStart: z.number().nullable().optional(),
  cashFloatServiceEnd: z.number().nullable().optional(),
  comment: z.string().nullable().optional(),
  createdAt: z.coerce.date(),
  volunteer: VolunteerWithUserShema,
});

export const ShiftReportResponseSchema =
  ApiPaginatedResponseSchema(ShiftReportSchema);
export type ShiftReportResponse = z.infer<typeof ShiftReportResponseSchema>;
export type ShiftReportI = z.infer<typeof ShiftReportSchema>;
