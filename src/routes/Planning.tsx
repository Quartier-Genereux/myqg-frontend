import { Fragment, useState } from "react";

import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import { useUpcomingShifts } from "../features/shifts/hooks/useShifts";
import type { ShiftI } from "../features/shifts/schemas/Shift";
import { ShiftRow } from "../features/shifts/components/ShiftRow";
import { Plus } from "lucide-react";
import { userHasRole } from "../features/auth/schemas/userHasRole";
import { useAuth } from "../features/auth/AuthContext";
import type { RoleI } from "../features/auth/schemas/User";
import { LocalDate } from "../features/common/components/LocalDate";
import type { PaginationI } from "../features/common/shemas/Pagination";
import Pagination from "@mui/material/Pagination";
import Skeleton from "@mui/material/Skeleton";

export function Planning() {
  const { user } = useAuth();
  const [pagination, setPagination] = useState<PaginationI>({
    pageSize: 25,
    page: 1,
  });
  const { data } = useUpcomingShifts(pagination);
  const shiftPerDay =
    data?.data.reduce(
      (acc: Record<string, ShiftI[]>, shift: ShiftI) => {
        const date = shift.startTime.toISOString().split("T")[0];
        if (acc[date]) {
          acc[date].push(shift);
        } else {
          acc[date] = [shift];
        }
        return acc;
      },
      {} as Record<string, ShiftI[]>,
    ) ?? {};
  const days = Object.keys(shiftPerDay).sort();
  const roles =
    data?.data
      .flatMap((shift) => shift.requirements)
      .reduce((acc: Array<RoleI>, requirement) => {
        if (!acc.some((role) => role.id === requirement.role.id)) {
          acc.push(requirement.role);
        }
        return acc;
      }, [])
      .sort((role1, role2) => {
        if (role1.id < role2.id) return -1;
        if (role1.id > role2.id) return 1;
        return 0;
      }) ?? [];
  return (
    <Container sx={{ marginTop: 2 }}>
      <Stack sx={{ gap: 4 }}>
        <Stack
          sx={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="h2">Créneaux bénévoles</Typography>
          {user && userHasRole(user, "Capitainerie") && (
            <Link
              href="/shift/create"
              component={Button}
              startIcon={<Plus size={20} />}
            >
              Ajouter
            </Link>
          )}
        </Stack>
        <TableContainer>
          <Table aria-label="Tableau des créneaux bénévoles" size="small">
            <TableBody>
              {days.map((day) => (
                <Fragment key={day}>
                  <TableRow>
                    <TableCell colSpan={3 + roles.length}>
                      <Typography variant="h4">
                        <LocalDate date={new Date(day)} />
                      </Typography>
                    </TableCell>
                  </TableRow>

                  {shiftPerDay[day].map((shift) => (
                    <ShiftRow
                      shift={shift}
                      roles={roles}
                      key={shift.documentId}
                    />
                  ))}
                </Fragment>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {data ? (
          <Pagination
            count={data.meta.pagination.pageCount}
            page={data.meta.pagination.page}
            onChange={(_event, page) => setPagination({ ...pagination, page })}
            sx={{ justifyContent: "center" }}
          />
        ) : (
          <Skeleton variant="rounded" height={32} />
        )}
      </Stack>
    </Container>
  );
}
