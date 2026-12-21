import { useParams } from "react-router";
import { CreateShiftReport } from "../features/shift-report/components/CreateShiftReport";
import type { ShiftI } from "../features/shifts/schemas/Shift";

export function ShiftReportCreation() {
  const { shiftId } = useParams<{ shiftId: ShiftI["documentId"] }>();

  return <CreateShiftReport shiftId={shiftId} />;
}
