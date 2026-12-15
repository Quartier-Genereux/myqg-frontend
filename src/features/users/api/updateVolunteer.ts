import qs from "qs";
import { apiClient } from "../../../apiClient";
import type { VolunteerI } from "../../auth/schemas/User";

import {
  VolunteerApiResponseSchema,
  type UpdateVolunteerPayload,
  type VolunteerWithUserAndRoleI,
} from "../schemas/Volunteer";

export async function updateVolunteer(
  volunteerId: VolunteerI["documentId"],
  payload: UpdateVolunteerPayload,
): Promise<VolunteerWithUserAndRoleI> {
  const query = qs.stringify({
    populate: {
      user: true,
      roles: true,
    },
  });

  const response = await apiClient.put(`/volunteers/${volunteerId}?${query}`, {
    data: {
      ...payload,
      ...(payload.roles
        ? { roles: { set: payload.roles.map((role) => role.documentId) } }
        : {}),
    },
  });
  return VolunteerApiResponseSchema.parse(response).data;
}
