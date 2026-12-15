import Stack from "@mui/material/Stack";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import { PartyPopper } from "lucide-react";
import type { RoleI } from "../../auth/schemas/User";
import { LocalTime } from "../../common/components/LocalTime";
import type { AnimationI } from "../../animations/schemas/Animation";
import { AnimationRoleCell } from "./AnimationRoleCell";

interface Props {
  animation: AnimationI;
  roles: RoleI[];
  disableRegistration?: boolean;
  onClick?: () => void;
}

export function AnimationRow({
  animation,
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
            <PartyPopper />
          </Stack>
        </TableCell>
      )}
      <TableCell component="th" scope="row">
        <Typography sx={{ fontWeight: 500 }}>
          {animation.category.name}
        </Typography>
        {animation.title && (
          <Typography sx={{ fontStyle: "italic" }}>
            {animation.title}
          </Typography>
        )}
      </TableCell>
      <TableCell align="left">
        <Stack>
          <Typography>
            <LocalTime date={animation.startTime} />
          </Typography>
          <Typography>
            <LocalTime date={animation.endTime} />
          </Typography>
        </Stack>
      </TableCell>
      {!disableRegistration &&
        roles.map((role) =>
          animation.requirements?.some(
            (requirement) => requirement.role.documentId === role.documentId,
          ) ? (
            <AnimationRoleCell
              key={role.documentId}
              role={role}
              animation={animation}
            />
          ) : (
            <TableCell key={role.documentId} align="center">
              -
            </TableCell>
          ),
        )}
    </TableRow>
  );
}
