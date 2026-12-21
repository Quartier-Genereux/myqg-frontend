import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateStockReport } from "../api/updateStockReport";
import type { StockReportI } from "../schemas/StockReport";

export function useUpdateStockReport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      stockReportId,
      ...payload
    }: {
      stockReportId: StockReportI["documentId"];
      active: boolean;
    }) => updateStockReport(stockReportId, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["stock-reports"] });
    },
  });
}
