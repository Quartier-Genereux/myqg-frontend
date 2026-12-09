import { useMutation } from "@tanstack/react-query";
import type {
  VolunteerResponseI,
  VolunteerWithUserAndRoleI,
} from "../schemas/Volunteer";
import { updateVolunteer } from "../api/updateVolunteer";

export function useUpdateVolunteer(
  volunteerId: VolunteerWithUserAndRoleI["documentId"],
) {
  return useMutation({
    mutationKey: ["volunteerUpdate"],
    mutationFn: (payload: Parameters<typeof updateVolunteer>[1]) =>
      updateVolunteer(volunteerId, payload),
    onMutate: async (payload, context) => {
      // Cancel current queries for the todos list
      await context.client.cancelQueries({ queryKey: ["volunteers"] });

      context.client.setQueriesData(
        { queryKey: ["volunteers"] },
        (old: VolunteerResponseI) => {
          return {
            meta: old.meta,
            data: old.data.map((volunteer) =>
              volunteer.documentId === volunteerId
                ? { ...volunteer, ...payload }
                : volunteer,
            ),
          };
        },
      );

      // Return a result with the optimistic todo
      return null;
    },
    onSuccess: (result, _variables, _onMutateResult, context) => {
      // Replace optimistic todo in the todos list with the result
      context.client.setQueriesData(
        { queryKey: ["volunteers"] },
        (old: VolunteerResponseI) => ({
          meta: old.meta,
          data: old.data.map((volunteer) =>
            volunteer.documentId === result.documentId ? result : volunteer,
          ),
        }),
      );
    },
    onError: (_result, _payload, _onMutateResult, context) => {
      context.client.invalidateQueries({ queryKey: ["volunteers"] });
    },
  });
}
