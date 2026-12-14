import { Navigate, useParams } from "react-router";
import type { ShiftI } from "../features/shifts/schemas/Shift";
import { EditShift } from "../features/shifts/components/EditShift";

export function ShiftEdition() {
  const { shiftId } = useParams<{ shiftId: ShiftI["documentId"] }>();
  if (!shiftId) return <Navigate to="/planning" replace />;
  return <EditShift shiftId={shiftId} />;
}
