import { useAuth } from "../features/auth/AuthContext";
import { CreateVolunteerProfile } from "../features/auth/components/CreateVolunteerProfile";
import { Outlet } from "react-router";
import { VolunteerPendingActivation } from "../features/auth/components/VolunteerPendingActivation";

export function RegistrationCompleteGuard() {
  const { user } = useAuth();

  if (!user?.volunteer) return <CreateVolunteerProfile />;

  if (!user.volunteer.isActive || user.volunteer.roles.length === 0)
    return <VolunteerPendingActivation />;
  return <Outlet />;
}
