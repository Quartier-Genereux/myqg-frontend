import { Navigate, useParams } from "react-router";
import type { AnimationI } from "../features/animations/schemas/Animation";
import { EditAnimation } from "../features/animations/components/EditAnimation";

export function AnimationEdition() {
  const { animationId } = useParams<{
    animationId: AnimationI["documentId"];
  }>();
  if (!animationId) return <Navigate to="/programmation" replace />;
  return <EditAnimation animationId={animationId} />;
}
