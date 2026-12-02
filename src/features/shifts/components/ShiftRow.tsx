import Stack from "@mui/material/Stack"
import TableCell from "@mui/material/TableCell"
import TableRow from "@mui/material/TableRow"

import type { RoleI, ShiftI } from "../schemas/Shift";
import { GraduationCap, UserRound } from "lucide-react";
import { ShiftRoleCell } from "./ShiftRoleCell";

interface Props {
  shift: ShiftI;
  roles: RoleI[];
}

export function ShiftRow({ shift, roles }: Props) {
  return (
    <TableRow sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
      <TableCell>
        <Stack direction="row" sx={{ gap: 1 }}>
          <GraduationCap />
          <UserRound />
        </Stack>
      </TableCell>
      <TableCell component="th" scope="row">
        Service
      </TableCell>
      <TableCell align="left">
        {shift.startTime.toLocaleTimeString("fr-FR", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "UTC",
        })}{" "}
        {shift.endTime.toLocaleTimeString("fr-FR", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "UTC",
        })}
      </TableCell>
      {roles.map((role) => (
        <ShiftRoleCell key={role.documentId} role={role} shift={shift} />
      ))}
    </TableRow>
  );
}
