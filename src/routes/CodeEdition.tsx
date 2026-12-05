import { Navigate, useParams } from "react-router";
import type { CodeI } from "../features/codes/schemas/Code";
import { EditCode } from "../features/codes/components/EditCode";

export function CodeEdition() {
  const { codeId } = useParams<{ codeId: CodeI["documentId"] }>();
  if (!codeId) return <Navigate to="/codes" replace />;
  return <EditCode codeId={codeId} />;
}
