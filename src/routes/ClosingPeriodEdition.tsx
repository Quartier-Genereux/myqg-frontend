import { Navigate, useParams } from "react-router";
import type { ClosingPeriodI } from "../features/closing-period/schemas/ClosingPeriod";
import { EditClosingPeriod } from "../features/closing-period/components/EditClosingPeriod";

export function ClosingPeriodEdition() {
  const { closingPeriodId } = useParams<{
    closingPeriodId: ClosingPeriodI["documentId"];
  }>();
  if (!closingPeriodId) return <Navigate to="/closing-periods" replace />;
  return <EditClosingPeriod closingPeriodId={closingPeriodId} />;
}
