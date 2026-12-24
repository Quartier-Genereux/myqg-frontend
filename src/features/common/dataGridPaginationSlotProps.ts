import type { DataGrid } from "@mui/x-data-grid";
import type { ComponentProps } from "react";

export const dataGridSlotProps = {
  basePagination: {
    // @ts-ignore
    labelRowsPerPage: "Lignes par page :",
    // @ts-ignore
    labelDisplayedRows: ({
      from,
      to,
      count,
    }: {
      from: number;
      to: number;
      count: number;
      page: number;
    }) => `${from}-${to} sur ${count}`,
  },
} as ComponentProps<typeof DataGrid>["slotProps"];
