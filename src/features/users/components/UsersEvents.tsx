import { useEffect, useState } from "react";
import type { PaginationI } from "../../common/shemas/Pagination";
import { useFetchUserEvents } from "../hooks/useFetchUserEvents";
import { DataGrid, useGridApiRef, type GridColDef } from "@mui/x-data-grid";
import type { UserEventI } from "../schemas/UserEvent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import { Loader } from "../../../components/Loader";
import { UserEventType } from "./UserEventType";
import { DateTimePicker } from "@mui/x-date-pickers";
import type { UserEventsFilters } from "../api/fetchUserEvents";
import { RotateCcw } from "lucide-react";
import { IconButton } from "@mui/material";
import { dataGridSlotProps } from "../../common/dataGridPaginationSlotProps";

const columns: GridColDef<UserEventI>[] = [
  {
    field: "createdAt",
    headerName: "Créé le",
    renderCell: ({ row }) => (
      <span>
        {row.createdAt.toLocaleDateString("fr-FR", {
          day: "2-digit",
          month: "2-digit",
          year: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        })}
      </span>
    ),
  },
  {
    field: "username",
    headerName: "Username",
    valueGetter: (_value, row) => row.user.username,
    sortable: false,
  },
  {
    field: "eventType",
    headerName: "Action",
    renderCell: ({ row }) => <UserEventType eventType={row.eventType} />,
  },
];

export function UsersEvents() {
  const apiRef = useGridApiRef();
  const [pagination, setPagination] = useState<PaginationI>({
    page: 1,
    pageSize: 100,
  });
  const [filters, setFilters] = useState<UserEventsFilters>({
    query: "",
    before: null,
    after: null,
  });
  const { data, isFetching } = useFetchUserEvents(filters, pagination);

  useEffect(() => {
    apiRef.current?.autosizeColumns({
      includeHeaders: true,
      includeOutliers: true,
    });
  }, [data]);

  return (
    <>
      <Stack
        sx={{
          justifyContent: "space-between",
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 2,
          alignItems: "center",
        }}
      >
        <Typography variant="h2">Historiques d'actions</Typography>
        <div style={{ flex: 1 }}></div>
        <TextField
          value={filters.query}
          variant="standard"
          placeholder="Filtrer les bénévoles…"
          sx={{ flex: "0 1 300px" }}
          margin="none"
          onChange={(event) =>
            setFilters({ ...filters, query: event.currentTarget.value })
          }
        />
      </Stack>

      <Stack
        sx={{
          gap: 2,
          flexDirection: "row",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "flex-end",
        }}
      >
        <DateTimePicker
          label="Après"
          value={filters.after}
          onChange={(newValue) => setFilters({ ...filters, after: newValue })}
          sx={{ flex: "0 1 300px" }}
          slotProps={{
            textField: {
              variant: "standard",
              margin: "none",
              startAdornment: filters.after && (
                <IconButton
                  onClick={(event) => {
                    event.stopPropagation();
                    event.preventDefault();
                    setFilters({ ...filters, after: null });
                  }}
                >
                  <RotateCcw size={20} />
                </IconButton>
              ),
            },
          }}
        />
        <DateTimePicker
          label="Avant"
          value={filters.before}
          onChange={(newValue) => setFilters({ ...filters, before: newValue })}
          sx={{ flex: "0 1 300px" }}
          slotProps={{
            textField: {
              variant: "standard",
              margin: "none",
              startAdornment: filters.before && (
                <IconButton
                  onClick={(event) => {
                    event.stopPropagation();
                    event.preventDefault();
                    setFilters({ ...filters, before: null });
                  }}
                >
                  <RotateCcw size={20} />
                </IconButton>
              ),
            },
          }}
        />
      </Stack>

      {data && (
        <DataGrid
          apiRef={apiRef}
          density="compact"
          rows={data.data}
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
          sortingMode="server"
          //sortModel={pagination.sortModel}
          //onSortModelChange={setSortModel}
          loading={isFetching}
          //checkboxSelection
          autosizeOptions={{
            columns: ["createdAt", "username", "eventType"],
            includeOutliers: true,
            includeHeaders: false,
          }}
          localeText={{
            noRowsLabel: "Aucun·e bénévole ne correspond à cette requête",
          }}
          sx={{ border: 0 }}
          slotProps={dataGridSlotProps}
        />
      )}
    </>
  );
}
