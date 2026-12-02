import Stack from "@mui/material/Stack";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import type { RoleI, ShiftI } from "../schemas/Shift";
import { GraduationCap, UserRound, type LucideIcon } from "lucide-react";
import { ShiftRoleCell } from "./ShiftRoleCell";

interface Props {
  shift: ShiftI;
  roles: RoleI[];
}

const iconPerRole: Record<string, LucideIcon> = {
  BG: UserRound,
  GO: GraduationCap,
};

export function ShiftRow({ shift, roles }: Props) {
  return (
    <TableRow sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
      <TableCell width={24}>
        <Stack sx={{ gap: 0, justifyContent: "center" }}>
          {roles.map((role) => {
            const Icon = iconPerRole[role.name];
            if (!Icon) return null;

            const requirement = shift.requirements.find(
              (requirement) => requirement.role.documentId === role.documentId,
            );

            const registeredVolunteers = shift.shift_registrations.filter(
              (registration) =>
                registration.role.documentId === role.documentId &&
                registration.registrationStatus === "confirmed",
            );
            const shiftHasMinRequirements =
              !requirement ||
              registeredVolunteers.length >= requirement.minVolunteers;
            return (
              <Typography color={shiftHasMinRequirements ? "success" : "error"}>
                <Icon />
              </Typography>
            );
          })}
        </Stack>
      </TableCell>
      <TableCell component="th" scope="row">
        Service
      </TableCell>
      <TableCell align="left">
        <Stack>
          <Typography>
            {shift.startTime.toLocaleTimeString("fr-FR", {
              hour: "2-digit",
              minute: "2-digit",
              timeZone: "UTC",
            })}
          </Typography>
          <Typography>
            {shift.endTime.toLocaleTimeString("fr-FR", {
              hour: "2-digit",
              minute: "2-digit",
              timeZone: "UTC",
            })}
          </Typography>
        </Stack>
      </TableCell>
      {roles.map((role) => (
        <ShiftRoleCell key={role.documentId} role={role} shift={shift} />
      ))}
    </TableRow>
  );
}
