import qs from "qs";
import { apiClient } from "../../../apiClient";
import { VolunteerResponseSchema } from "../schemas/Volunteer";
import type { UserI } from "../../auth/schemas/User";

export async function fetchUser(userId: UserI["documentId"]) {
  const query = qs.stringify({
    filters: {
      user: {
        documentId: userId,
      },
    },
    status: "draft",
    pagination: {
      pageSize: 25,
      page: 1,
    },
    populate: {
      user: true,
      roles: true,
    },
  });
  const data = await apiClient.get(`/volunteers?${query}`);
  return VolunteerResponseSchema.parse(data).data[0];
}
