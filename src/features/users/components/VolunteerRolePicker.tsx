import { useUpdateVolunteer } from "../hooks/useUpdateVolunteer";
import type { VolunteerWithUserAndRoleI } from "../schemas/Volunteer";
import { SelectUserRole } from "./SelectUserRole";

interface Props {
  volunteer: VolunteerWithUserAndRoleI;
}
export function VolunteerRolePicker({ volunteer }: Props) {
  const { mutate } = useUpdateVolunteer(volunteer.documentId);
  return (
    <SelectUserRole
      value={volunteer.roles}
      onChange={(roles) => {
        console.log("onChange", roles);
        mutate({ roles });
      }}
    />
  );
}
