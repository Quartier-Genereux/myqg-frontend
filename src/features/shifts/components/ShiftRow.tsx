import Stack from "@mui/material/Stack";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import type { ShiftI } from "../schemas/Shift";
import { GraduationCap, UserRound, type LucideIcon } from "lucide-react";
import { ShiftRoleCell } from "./ShiftRoleCell";
import type { RoleI } from "../../auth/schemas/User";
import { LocalTime } from "../../common/components/LocalTime";

interface Props {
  shift: ShiftI;
  roles: RoleI[];
  disableRegistration?: boolean;
  onClick?: () => void;
}

const iconPerRole: Record<string, LucideIcon> = {
  BG: UserRound,
  GO: GraduationCap,
};

export function ShiftRow({
  shift,
  roles,
  disableRegistration,
  onClick,
}: Props) {
  return (
    <TableRow
      sx={{
        "&:last-child td, &:last-child th": { border: 0 },
        cursor: onClick ? "pointer" : "default",
      }}
      onClick={onClick}
    >
      {!disableRegistration && (
        <TableCell width={24}>
          <Stack sx={{ gap: 0, justifyContent: "center" }}>
            {roles.map((role) => {
              const Icon = iconPerRole[role.name];
              if (!Icon) return null;

              const requirement = shift.requirements.find(
                (requirement) =>
                  requirement.role.documentId === role.documentId,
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
                <Typography
                  key={role.documentId}
                  color={shiftHasMinRequirements ? "success" : "error"}
                >
                  <Icon />
                </Typography>
              );
            })}
          </Stack>
        </TableCell>
      )}
      <TableCell component="th" scope="row">
        {shift.label ?? "Service"}
      </TableCell>
      <TableCell align="left">
        <Stack>
          <Typography>
            <LocalTime date={shift.startTime} />
          </Typography>
          <Typography>
            <LocalTime date={shift.endTime} />
          </Typography>
        </Stack>
      </TableCell>
      {!disableRegistration &&
        roles.map((role) =>
          shift.requirements.some(
            (requirement) => requirement.role.documentId === role.documentId,
          ) ? (
            <ShiftRoleCell key={role.documentId} role={role} shift={shift} />
          ) : (
            <TableCell key={role.documentId} align="center">
              -
            </TableCell>
          ),
        )}
    </TableRow>
  );
}
