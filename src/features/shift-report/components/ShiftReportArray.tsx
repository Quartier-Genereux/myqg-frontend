import { useEffect, useState } from "react";
import { useFetchShiftReports } from "../hooks/useFetchShiftReports";
import type { PaginationI } from "../../common/shemas/Pagination";
import { Loader } from "../../../components/Loader";
import { DataGrid, useGridApiRef, type GridColDef } from "@mui/x-data-grid";
import type { ShiftReportI } from "../schemas/ShiftReport";
import Alert from "@mui/material/Alert";
import { dataGridSlotProps } from "../../common/dataGridPaginationSlotProps";

const columns: GridColDef<ShiftReportI>[] = [
  {
    field: "createdAt",
    headerName: "Créé le",
    renderCell: ({ row }) => (
      <span>
        {row.createdAt.toLocaleDateString("fr-FR", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })}
      </span>
    ),
  },
  {
    field: "deposedInSafeAmount",
    headerName: "Déposé",
    renderCell: ({ row }) => (
      <span>
        {row.deposedInSafeAmount.toLocaleString("fr-FR", {
          style: "currency",
          currency: "EUR",
          currencySign: "standard",
        })}
      </span>
    ),
  },
  {
    field: "envelopeNumber",
    headerName: "Pochette",
    renderCell: ({ row }) => <span>{row.envelopeNumber}</span>,
  },
  {
    field: "cashFloatServiceStart",
    headerName: "Fond de caisse début",
    renderCell: ({ row }) => (
      <span>
        {typeof row.cashFloatServiceStart === "number"
          ? row.cashFloatServiceStart.toLocaleString("fr-FR", {
              style: "currency",
              currency: "EUR",
              currencySign: "standard",
            })
          : "-"}
      </span>
    ),
  },
  {
    field: "cashFloatServiceEnd",
    headerName: "Fond de caisse fin",
    renderCell: ({ row }) => (
      <span>
        {typeof row.cashFloatServiceEnd === "number"
          ? row.cashFloatServiceEnd.toLocaleString("fr-FR", {
              style: "currency",
              currency: "EUR",
              currencySign: "standard",
            })
          : "-"}
      </span>
    ),
  },
  {
    field: "user",
    headerName: "Bénévole",
    renderCell: ({ row }) => <span>{row.volunteer.user.username}</span>,
  },
];

function getRowId(row: ShiftReportI) {
  return row.documentId;
}

export function ShiftReportArray() {
  const apiRef = useGridApiRef();
  const [pagination, setPagination] = useState<PaginationI>({
    page: 1,
    pageSize: 25,
  });
  const { data, error, isFetching } = useFetchShiftReports(pagination);

  useEffect(() => {
    apiRef.current?.autosizeColumns({
      includeHeaders: true,
      includeOutliers: true,
    });
  }, [data]);

  if (error) {
    return <Alert severity="error">{error.message}</Alert>;
  }
  if (!data) return <Loader />;
  return (
    <DataGrid
      apiRef={apiRef}
      density="compact"
      rows={data.data}
      getRowId={getRowId}
      columns={columns}
      initialState={{
        pagination: {
          paginationModel: {
            page: pagination.page - 1,
            pageSize: pagination.pageSize,
          },
        },
        sorting: {
          sortModel: [{ field: "createdAt", sort: "desc" }],
        },
      }}
      pageSizeOptions={[10, 25, 50, 100]}
      pagination
      rowCount={data?.meta.pagination.total}
      paginationMode="server"
      onPaginationModelChange={(model) =>
        setPagination({
          ...pagination,
          page: model.page + 1,
          pageSize: model.pageSize,
        })
      }
      slots={{ loadingOverlay: Loader }}
      loading={isFetching}
      autosizeOptions={{
        columns: [
          "createdAt",
          "deposedInSafeAmount",
          "envelopeNumber",
          "cashFloatServiceStart",
          "cashFloatServiceEnd",
          "user",
        ],
        includeOutliers: true,
        includeHeaders: false,
      }}
      localeText={{
        noRowsLabel: "Aucun·e rapport de service ne correspond à cette requête",
      }}
      sx={{ border: 0 }}
      slotProps={dataGridSlotProps}
    />
  );
}
