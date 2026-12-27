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
import type { AnimationI } from "../../animations/schemas/Animation";
import { AnimationRow } from "./AnimationRow";
import { useAuth } from "../../auth/AuthContext";
import { userHasRole } from "../../auth/schemas/userHasRole";
import { useNavigate } from "react-router";

interface Props {
  shifts: ShiftI[];
  animations?: AnimationI[];
  label: string;
  disableRegistration?: boolean;
}

export function ShiftsTable({
  shifts,
  animations = [],
  label,
  disableRegistration,
}: Props) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const canEditShifts = !!user && userHasRole(user, "Capitainerie");
  const canEditAnimations = !!user && userHasRole(user, "Animation");

  const animationsRequirements = animations.flatMap(
    (animation) => animation.requirements ?? [],
  );
  const shiftsRequirements = shifts.flatMap((shift) => shift.requirements);
  const roles = [...animationsRequirements, ...shiftsRequirements]
    .reduce((acc: Array<RoleI>, requirement) => {
      if (!acc.some((role) => role.id === requirement.role.id)) {
        acc.push(requirement.role);
      }
      return acc;
    }, [])
    .sort((role1, role2) => {
      if (role1.id < role2.id) return 1;
      if (role1.id > role2.id) return -1;
      return 0;
    });

  const shiftPerDay =
    shifts.reduce(
      (acc: Record<string, ShiftI[]>, shift: ShiftI) => {
        const date = new Date(shift.startTime.getTime() + 6 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0];
        if (acc[date]) {
          acc[date].push(shift);
        } else {
          acc[date] = [shift];
        }
        return acc;
      },
      {} as Record<string, ShiftI[]>,
    ) ?? {};

  const animationsPerDay = animations.reduce(
    (acc: Record<string, AnimationI[]>, animation: AnimationI) => {
      const date = animation.startTime.toISOString().split("T")[0];
      if (acc[date]) {
        acc[date].push(animation);
      } else {
        acc[date] = [animation];
      }
      return acc;
    },
    {},
  );

  const days = Array.from(
    new Set([...Object.keys(shiftPerDay), ...Object.keys(animationsPerDay)]),
  ).sort();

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

              {animationsPerDay[day]?.map((animation) => (
                <AnimationRow
                  key={animation.documentId}
                  animation={animation}
                  roles={roles}
                  disableRegistration={disableRegistration}
                  onClick={
                    canEditAnimations
                      ? () => navigate(`/programmation/${animation.documentId}`)
                      : undefined
                  }
                />
              ))}

              {shiftPerDay[day]?.map((shift) => (
                <ShiftRow
                  shift={shift}
                  roles={roles}
                  key={shift.documentId}
                  disableRegistration={disableRegistration}
                  onClick={
                    canEditShifts
                      ? () => navigate(`/shifts/${shift.documentId}`)
                      : undefined
                  }
                />
              ))}
            </Fragment>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
