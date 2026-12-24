import { useEffect, useState } from "react";
import ReactTimeAgo from "react-time-ago";
import {
  DataGrid,
  useGridApiRef,
  type GridColDef,
  type GridSortModel,
} from "@mui/x-data-grid";
import { IconButton, Stack, TextField, Typography } from "@mui/material";
import { useFetchUsers } from "../features/users/hooks/useFetchUsers";
import type { VolunteerWithUserAndRoleI } from "../features/users/schemas/Volunteer";
import { VolunteerActiveSwitch } from "../features/users/components/VolunteerActiveSwitch";
import { VolunteerRolePicker } from "../features/users/components/VolunteerRolePicker";
import { Loader } from "../components/Loader";
import { useAuth } from "../features/auth/AuthContext";
import { userHasRole } from "../features/auth/schemas/userHasRole";
import { useNavigate } from "react-router";
import { RotateCcwClock } from "lucide-react";
import { dataGridSlotProps } from "../features/common/dataGridPaginationSlotProps";

const columns: GridColDef<VolunteerWithUserAndRoleI>[] = [
  {
    field: "username",
    headerName: "Username",
    valueGetter: (_value, row) => row.user.username,
    sortable: false,
  },
  {
    field: "firstName",
    headerName: "Prénom",
  },
  {
    field: "lastName",
    headerName: "Nom",
  },
  {
    field: "roles",
    headerName: "Rôles",
    sortable: false,
    renderCell: ({ row }) => (
      <Stack
        sx={{
          gap: 1,
          flexDirection: "row",
          alignItems: "center",
          justifySelf: "stretch",
          height: "100%",
        }}
      >
        <VolunteerRolePicker volunteer={row} />
      </Stack>
    ),
  },
  {
    field: "isActive",
    headerName: "Actif·ve",
    renderCell: ({ row }) => <VolunteerActiveSwitch volunteer={row} />,
  },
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
    field: "lastServiceDate",
    headerName: "Dernier service",
    renderCell: ({ row }) =>
      row.lastServiceDate ? (
        <ReactTimeAgo date={row.lastServiceDate} locale="fr" />
      ) : (
        "-"
      ),
  },
];

export function Users() {
  const apiRef = useGridApiRef();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user ? userHasRole(user, "Administratif") : false;
  const [pagination, setPagination] = useState<
    Parameters<typeof useFetchUsers>[0]
  >({
    pageSize: 25,
    page: 1,
    query: "",
    sortModel: [{ field: "createdAt", sort: "desc" }],
  });
  const setSortModel = (sortModel: GridSortModel) =>
    setPagination({ ...pagination, sortModel });
  const { data, isFetching } = useFetchUsers(pagination);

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
        <Typography variant="h2">Bénévoles</Typography>
        {isAdmin && (
          <IconButton onClick={() => navigate("/users/events")}>
            <RotateCcwClock />
          </IconButton>
        )}
        <div style={{ flex: 1 }}></div>
        <TextField
          value={pagination.query}
          variant="standard"
          placeholder="Filtrer les bénévoles…"
          sx={{ flex: "0 1 300px" }}
          margin="none"
          onChange={(event) =>
            setPagination({ ...pagination, query: event.currentTarget.value })
          }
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
          sortModel={pagination.sortModel}
          onSortModelChange={setSortModel}
          loading={isFetching}
          //checkboxSelection
          autosizeOptions={{
            columns: ["username", "firstName", "lastName", "roles", "isActive"],
            includeOutliers: true,
            includeHeaders: false,
          }}
          localeText={{
            noRowsLabel: "Aucun·e bénévole ne correspond à cette requête",
          }}
          onRowClick={({ row }) => {
            if (isAdmin) {
              navigate(`/users/${row.user.documentId}`);
            }
          }}
          sx={{ border: 0 }}
          slotProps={dataGridSlotProps}
        />
      )}
    </>
  );
}
