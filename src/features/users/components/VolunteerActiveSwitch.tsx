import Switch from "@mui/material/Switch";
import type { VolunteerWithUserAndRoleI } from "../schemas/Volunteer";
import { useUpdateVolunteer } from "../hooks/useUpdateVolunteer";

interface Props {
  volunteer: VolunteerWithUserAndRoleI;
}

export function VolunteerActiveSwitch({ volunteer }: Props) {
  const { mutate } = useUpdateVolunteer(volunteer.documentId);
  return (
    <Switch
      checked={volunteer.isActive}
      onClick={(event) => event.stopPropagation()}
      onChange={(event, checked) => {
        event.stopPropagation();
        mutate({ isActive: checked });
      }}
    />
  );
}
