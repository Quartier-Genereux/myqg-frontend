import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import { Fragment } from "react";

import type { ShiftI } from "../schemas/Shift";
import { LocalDate } from "../../common/components/LocalDate";
import { ShiftRow } from "./ShiftRow";
import type { RoleI } from "../../auth/schemas/User";

interface Props {
  shifts: ShiftI[];
  label: string;
  disableRegistration?: boolean;
}

export function ShiftsTable({ shifts, label, disableRegistration }: Props) {
  const roles = shifts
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
    });

  const shiftPerDay =
    shifts.reduce(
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

  return (
    <TableContainer>
      <Table aria-label={label} size="small">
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
                  disableRegistration={disableRegistration}
                />
              ))}
            </Fragment>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
