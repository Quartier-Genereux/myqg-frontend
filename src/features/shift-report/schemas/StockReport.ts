import z from "zod";
import { ApiPaginatedResponseSchema } from "../../common/shemas/ApiPaginatedResponse";

const StockReportSchema = z.object({
  documentId: z.string().brand<"StockReportId">(),
  itemName: z.string(),
  active: z.boolean(),
  createdAt: z.coerce.date(),
});

export const StockReportResponseSchema =
  ApiPaginatedResponseSchema(StockReportSchema);
export type StockReportResponse = z.infer<typeof StockReportResponseSchema>;
export type StockReportI = z.infer<typeof StockReportSchema>;
