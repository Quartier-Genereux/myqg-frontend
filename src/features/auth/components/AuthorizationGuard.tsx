import { Navigate, Outlet } from "react-router";
import { useAuth } from "../AuthContext";

interface Props {
  role: string;
}
export function AuthorizationGuard({ role }: Props) {
  const { user, isLoading } = useAuth();
  if (isLoading) {
    return null;
  }
  if (!user || !user.volunteer?.roles.some((userRole) => userRole.name === role))
    return <Navigate to="/" />;
  return <Outlet />;
}
