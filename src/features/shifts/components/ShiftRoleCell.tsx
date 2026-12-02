import { Fragment, type ReactNode } from "react";

import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";
import TableCell from "@mui/material/TableCell";
import Typography from "@mui/material/Typography";

import type { RoleI, ShiftI } from "../schemas/Shift";
import { GraduationCap, UserRound, X } from "lucide-react";
import { useRegisterToShift } from "../hooks/useRegisterToShift";
import { useCancelRegistrationToShift } from "../hooks/useCancelRegistrationToShift";
import { useAuth } from "../../auth/AuthContext";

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

  console.log("user", user);

  const requirement = shift.requirements.find(
    (requirement) => requirement.role.documentId === role.documentId,
  );
  const registeredVolunteers = shift.shift_registrations.filter(
    (registration) =>
      registration.role.documentId === role.documentId &&
      registration.registrationStatus === "confirmed",
  );

  console.log(
    user &&
      user.volunteer.roles.some((role) => role.documentId === role.documentId),
  );

  return (
    <TableCell key={role.documentId}>
      <Stack sx={{ alignItems: "center" }}>
        {registeredVolunteers.map((registration) => (
          <Fragment key={registration.documentId}>
            <Typography>
              {registration.volunteer.user.username}
              {registration.volunteer.documentId ===
                user?.volunteer.documentId && (
                <IconButton
                  onClick={() => cancelRegistration(shift.documentId)}
                >
                  <X />
                </IconButton>
              )}
            </Typography>
          </Fragment>
        ))}
        {(!requirement ||
          requirement.maxVolunteers === null ||
          requirement.maxVolunteers === undefined ||
          requirement.maxVolunteers > registeredVolunteers.length) &&
          user &&
          user.volunteer.roles.some(
            (role) => role.documentId === role.documentId,
          ) && (
            <StyledButton
              type="button"
              onClick={() => registerToShift(shift.documentId, role.documentId)}
              startIcon={iconByName[role.name]}
            >
              Je m'inscris {role.name}
            </StyledButton>
          )}
      </Stack>
    </TableCell>
  );
}
