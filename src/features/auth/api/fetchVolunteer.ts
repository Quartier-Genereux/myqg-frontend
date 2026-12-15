import qs from "qs";
import { apiClient } from "../../../apiClient";
import { VolunteerFetchResponseSchema, type VolunteerI } from "../schemas/User";

export async function fetchVolunteer(volunteerId: VolunteerI["documentId"]) {
  const query = qs.stringify({
    populate: {
      roles: true,
    },
    draft: true,
  });
  const response = await apiClient.get(`/volunteers/${volunteerId}?${query}`);
  const parseResult = VolunteerFetchResponseSchema.safeParse(response);
  if (!parseResult.success) {
    console.log(parseResult.error);
    throw parseResult.error;
  }
  return parseResult.data.data;
}
