import type { UserI } from "../features/auth/schemas/User";
import { Navigate, useParams } from "react-router";
import { UserDetails } from "../features/users/components/UserDetails";

export function User() {
  const { userId } = useParams<{
    userId: UserI["documentId"];
  }>();
  if (!userId) return <Navigate to="/users" />;
  return <UserDetails userId={userId} />;
}
