import { useState } from "react";
import { useClosingPeriods } from "../hooks/useClosingPeriods";
import type { PaginationI } from "../../common/shemas/Pagination";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { userHasRole } from "../../auth/schemas/userHasRole";
import { useAuth } from "../../auth/AuthContext";
import Link from "@mui/material/Link";
import Button from "@mui/material/Button";
import { Plus } from "lucide-react";
import Skeleton from "@mui/material/Skeleton";
import Pagination from "@mui/material/Pagination";
import Alert from "@mui/material/Alert";
import TableContainer from "@mui/material/TableContainer";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableRow from "@mui/material/TableRow";
import { useNavigate } from "react-router";
import TableCell from "@mui/material/TableCell";
import { LocalDate } from "../../common/components/LocalDate";

export function ClosingPeriodsList() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const canEdit = user ? userHasRole(user, "Animation") : false;
  const [pagination, setPagination] = useState<PaginationI>({
    pageSize: 25,
    page: 1,
  });
  const { data, isPending } = useClosingPeriods(pagination);

  return (
    <>
      <Stack
        sx={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography variant="h2">Périodes de fermeture</Typography>
        {user && userHasRole(user, "Animation") && (
          <Link
            href="/closing-periods/create"
            component={Button}
            startIcon={<Plus size={20} />}
          >
            Ajouter
          </Link>
        )}
      </Stack>

      {isPending && (
        <Stack sx={{ gap: 0.125 }}>
          {Array.from({ length: 3 }).map((_value, index) => (
            <Skeleton variant="rounded" height={32} key={index} />
          ))}
        </Stack>
      )}

      {data && data.data.length === 0 && (
        <Alert severity="info">Aucune période de fermeture</Alert>
      )}

      {data && data.data.length > 0 && (
        <TableContainer>
          <Table aria-label="Tableau des périodes de fermeture" size="small">
            <TableBody>
              {data.data.map((closingPeriod) => (
                <TableRow
                  key={closingPeriod.documentId}
                  onClick={
                    canEdit
                      ? () =>
                          navigate(
                            `/closing-periods/${closingPeriod.documentId}`,
                          )
                      : undefined
                  }
                  sx={canEdit ? { cursor: "pointer" } : undefined}
                >
                  <TableCell variant="head">
                    <strong>{closingPeriod.name}</strong>
                  </TableCell>
                  <TableCell>
                    <LocalDate date={closingPeriod.from} />
                  </TableCell>
                  <TableCell>
                    <LocalDate date={closingPeriod.to} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      {data && data.meta.pagination.pageCount > 1 ? (
        <Pagination
          count={data.meta.pagination.pageCount}
          page={data.meta.pagination.page}
          onChange={(_event, page) => setPagination({ ...pagination, page })}
          sx={{ justifyContent: "center" }}
        />
      ) : null}
    </>
  );
}
