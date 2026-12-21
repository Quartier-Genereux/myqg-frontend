import { Fragment, type ReactNode } from "react";

import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";
import TableCell from "@mui/material/TableCell";
import Typography from "@mui/material/Typography";

import type { ShiftI } from "../schemas/Shift";
import { GraduationCap, UserRound, X } from "lucide-react";
import { useRegisterToShift } from "../hooks/useRegisterToShift";
import { useCancelRegistrationToShift } from "../hooks/useCancelRegistrationToShift";
import { useAuth } from "../../auth/AuthContext";
import type { RoleI } from "../../auth/schemas/User";
import { Link } from "react-router";

const iconByName: Record<string, ReactNode> = {
  GO: <GraduationCap />,
  BG: <UserRound />,
};

const StyledButton = styled(Button)({
  textTransform: "none",
  whiteSpace: "nowrap",
});

interface Props {
  shift: ShiftI;
  role: RoleI;
}

export function ShiftRoleCell({ shift, role }: Props) {
  const { user } = useAuth();
  const registerToShift = useRegisterToShift();
  const cancelRegistration = useCancelRegistrationToShift();

  const requirement = shift.requirements.find(
    (requirement) => requirement.role.documentId === role.documentId,
  );
  const registeredVolunteers = shift.shift_registrations.filter(
    (registration) =>
      registration.role.documentId === role.documentId &&
      registration.registrationStatus === "confirmed",
  );

  const shiftIsOpenForRegistration =
    !requirement ||
    requirement.maxVolunteers === null ||
    requirement.maxVolunteers === undefined ||
    requirement.maxVolunteers > registeredVolunteers.length;
  const userIsRegistered = registeredVolunteers.some(
    (registration) =>
      registration.volunteer?.documentId === user?.volunteer?.documentId,
  );
  const userCanRegister =
    user &&
    !userIsRegistered &&
    user.volunteer?.roles.some((r) => r.documentId === role.documentId);

  const missingMinimalVolunteers = Math.max(
    0,
    (requirement?.minVolunteers ?? 0) - registeredVolunteers.length,
  );

  return (
    <TableCell key={role.documentId} align="center">
      <Stack sx={{ alignItems: "center" }}>
        {registeredVolunteers.map((registration) => {
          const isCurrentUser =
            registration.volunteer.documentId === user?.volunteer?.documentId;
          return (
            <Stack key={registration.documentId}>
              <Typography>
                {registration.volunteer.user.username}
                {isCurrentUser && (
                  <IconButton
                    onClick={(event) => {
                      event.stopPropagation();
                      cancelRegistration(shift.documentId);
                    }}
                  >
                    <X />
                  </IconButton>
                )}
              </Typography>
              {isCurrentUser && registration.role.name === "GO" && (
                <Link
                  onClick={(event) => event.stopPropagation()}
                  to={`/reports/create/${shift.documentId}`}
                >
                  <Button variant="contained" size="small">
                    Faire le rapport
                  </Button>
                </Link>
              )}
            </Stack>
          );
        })}
        {(!shiftIsOpenForRegistration || !userCanRegister) &&
          Array.from({ length: missingMinimalVolunteers }).map((_v, index) => (
            <Typography key={index}>-</Typography>
          ))}
        {shiftIsOpenForRegistration && userCanRegister && (
          <StyledButton
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              registerToShift(shift.documentId, role.documentId);
            }}
            startIcon={iconByName[role.name]}
          >
            Je m'inscris {role.name}
          </StyledButton>
        )}
      </Stack>
    </TableCell>
  );
}
