import { Navigate, useParams } from "react-router";
import type { MemoSheetI } from "../features/memo/schemas/Memo";
import { EditMemo } from "../features/memo/components/EditMemo";

export function MemoEdition() {
  const { memoId } = useParams<{ memoId: MemoSheetI["documentId"] }>();
  if (!memoId) return <Navigate to="/memo" replace />;
  return <EditMemo memoId={memoId} />;
}
