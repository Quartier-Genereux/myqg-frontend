import Typography from "@mui/material/Typography";
import { ShiftReportArray } from "../features/shift-report/components/ShiftReportArray";

export function Finances() {
  return (
    <>
      <Typography variant="h2">Rapports de service</Typography>
      <ShiftReportArray />
    </>
  );
}
