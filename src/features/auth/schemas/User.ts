import z from "zod";
import {
  ApiPaginatedResponseSchema,
  ApiResponseSchema,
} from "../../common/shemas/ApiPaginatedResponse";

export const UserSchema = z.object({
  id: z.number(),
  documentId: z.string().brand<"UserId">(),
  username: z.string(),
  email: z.string(),
  confirmed: z.boolean(),
  blocked: z.boolean(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  publishedAt: z.coerce.date().nullable().optional(),
});

export const VolunteerSchema = z.object({
  id: z.number(),
  documentId: z.string().brand<"VolunteerId">(),
  firstName: z.string().nullable().optional(),
  lastName: z.string().nullable().optional(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  lastServiceDate: z.coerce.date().nullable().optional(),
  publishedAt: z.coerce.date().nullable().optional(),
  isActive: z.boolean(),
});

export const RoleSchema = z.object({
  id: z.number(),
  documentId: z.string(),
  name: z.string(),
});

export const VolunteerWithRoleShema = z.intersection(
  VolunteerSchema,
  z.object({
    roles: z.array(RoleSchema),
  }),
);
export const VolunteerFetchResponseSchema = ApiResponseSchema(
  VolunteerWithRoleShema,
);

export const UserWithVolunteerSchema = z.intersection(
  UserSchema,
  z.object({
    volunteer: VolunteerWithRoleShema.optional().nullable(),
  }),
);

export const LoginResponseSchema = z.object({
  jwt: z.string().brand<"AuthToken">(),
  user: UserWithVolunteerSchema,
});

export const RefreshTokenResponseSchema = z.object({
  jwt: z.string().brand<"AuthToken">(),
});

export const RoleResponseSchema = ApiPaginatedResponseSchema(RoleSchema);

export type LoginResponse = z.infer<typeof LoginResponseSchema>;
export type RefreshTokenResponse = z.infer<typeof RefreshTokenResponseSchema>;
export type UserWithVolunteerI = z.infer<typeof UserWithVolunteerSchema>;
export type VolunteerI = z.infer<typeof VolunteerWithRoleShema>;
export type RoleResponse = z.infer<typeof RoleResponseSchema>;
export type RoleI = z.infer<typeof RoleSchema>;
export type UserI = z.infer<typeof UserSchema>;
