import z from "zod";
import { ApiPaginatedResponseSchema } from "../../common/shemas/ApiPaginatedResponse";
import { UserSchema, VolunteerSchema } from "../../auth/schemas/User";

export const VolunteerWithUserShema = z.intersection(
  VolunteerSchema,
  z.object({
    user: UserSchema,
  }),
);

const StockReportSchema = z.object({
  documentId: z.string().brand<"StockReportId">(),
  itemName: z.string(),
  active: z.boolean(),
  createdAt: z.coerce.date(),
  volunteer: VolunteerWithUserShema,
});

export const StockReportResponseSchema =
  ApiPaginatedResponseSchema(StockReportSchema);
export type StockReportResponse = z.infer<typeof StockReportResponseSchema>;
export type StockReportI = z.infer<typeof StockReportSchema>;

export interface StockReportQuery {
  active?: boolean;
  after?: Date | null;
  before?: Date | null;
}
