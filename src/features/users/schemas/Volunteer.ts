import z from "zod";
import {
  UserSchema,
  VolunteerWithRoleShema,
  type RoleI,
} from "../../auth/schemas/User";
import {
  ApiPaginatedResponseSchema,
  ApiResponseSchema,
} from "../../common/shemas/ApiPaginatedResponse";
import type { CreateVolunteerPayload } from "../../auth/schemas/Volunteer";
import type { GridSortModel } from "@mui/x-data-grid/models";

const VolunteerWithUserAndRoleSchema = z.intersection(
  VolunteerWithRoleShema,
  z.object({
    user: UserSchema,
  }),
);

export const VolunteerResponseSchema = ApiPaginatedResponseSchema(
  VolunteerWithUserAndRoleSchema,
);
export type VolunteerResponseI = z.infer<typeof VolunteerResponseSchema>;

export type VolunteerWithUserAndRoleI = z.infer<
  typeof VolunteerWithUserAndRoleSchema
>;

export const VolunteerApiResponseSchema = ApiResponseSchema(
  VolunteerWithUserAndRoleSchema,
);

export type UpdateVolunteerPayload = Partial<CreateVolunteerPayload> & {
  roles?: RoleI[];
  isActive?: boolean;
};

export interface VolunteerFilters {
  query: string;
  sortModel: GridSortModel;
}
