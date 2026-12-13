import { Fragment, type ReactNode } from "react";

import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";
import TableCell from "@mui/material/TableCell";
import Typography from "@mui/material/Typography";

import { GraduationCap, UserRound, X } from "lucide-react";
import { useAuth } from "../../auth/AuthContext";
import type { RoleI } from "../../auth/schemas/User";
import type { AnimationI } from "../../animations/schemas/Animation";
import { useRegisterToAnimation } from "../hooks/useRegisterToAnimation";
import { useCancelRegistrationToAnimation } from "../hooks/useCancelRegistrationToAnimation";

const iconByName: Record<string, ReactNode> = {
  GO: <GraduationCap />,
  BG: <UserRound />,
};

const StyledButton = styled(Button)({
  textTransform: "none",
  whiteSpace: "nowrap",
});

interface Props {
  animation: AnimationI;
  role: RoleI;
}

export function AnimationRoleCell({ animation, role }: Props) {
  const { user } = useAuth();
  const registerToAnimation = useRegisterToAnimation();
  const cancelRegistration = useCancelRegistrationToAnimation();

  const requirement = animation.requirements?.find(
    (requirement) => requirement.role.documentId === role.documentId,
  );
  const registeredVolunteers = animation.registrations.filter(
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

  console.log("missingMinimalVolunteers", missingMinimalVolunteers);

  return (
    <TableCell key={role.documentId} align="center">
      <Stack sx={{ alignItems: "center" }}>
        {registeredVolunteers.map((registration) => (
          <Fragment key={registration.documentId}>
            <Typography>
              {registration.volunteer.user.username}
              {registration.volunteer.documentId ===
                user?.volunteer?.documentId && (
                <IconButton
                  onClick={() => cancelRegistration(animation.documentId)}
                >
                  <X />
                </IconButton>
              )}
            </Typography>
          </Fragment>
        ))}
        {(!shiftIsOpenForRegistration || !userCanRegister) &&
          Array.from({ length: missingMinimalVolunteers }).map((_v, index) => (
            <Typography key={index}>-</Typography>
          ))}
        {shiftIsOpenForRegistration && userCanRegister && (
          <StyledButton
            type="button"
            onClick={() =>
              registerToAnimation(animation.documentId, role.documentId)
            }
            startIcon={iconByName[role.name]}
          >
            Je m'inscris {role.name}
          </StyledButton>
        )}
      </Stack>
    </TableCell>
  );
}
