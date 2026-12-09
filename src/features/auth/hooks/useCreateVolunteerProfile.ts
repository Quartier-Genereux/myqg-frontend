import { useMutation } from "@tanstack/react-query";
import { createVolunteerProfile } from "../api/createVolunteerProfile";

export function useCreateVolunteerProfile() {
  return useMutation({
    mutationFn: createVolunteerProfile,
  });
}
