import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableRow from "@mui/material/TableRow";

import type { AnimationI } from "../schemas/Animation";
import { LocalDate } from "../../common/components/LocalDate";
import { LocalTime } from "../../common/components/LocalTime";
import { Alert, Stack } from "@mui/material";

interface Props {
  animations: AnimationI[];
}

export function AnimationTable({ animations }: Props) {
  if (animations.length === 0) return <Alert severity="info">Aucune animation</Alert>;
  return (
    <TableContainer>
      <Table aria-label="Tableau des animations" size="small">
        <TableBody>
          {animations.map((animation) => (
            <TableRow key={animation.documentId}>
              <TableCell>
                <LocalDate date={animation.startTime} />
              </TableCell>
              <TableCell>
                <Stack>
                  <LocalTime date={animation.startTime} />
                  <LocalTime date={animation.endTime} />
                </Stack>
              </TableCell>
              <TableCell>
                <strong>
                  {animation.category.name}
                  {animation.title && <span>&nbsp;: </span>}
                </strong>
                {animation.title && <span>{animation.title}</span>}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
