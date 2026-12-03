import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "./AuthContext";
import { Loader } from "../../components/Loader";

export function RequireAuth() {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <Loader />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
