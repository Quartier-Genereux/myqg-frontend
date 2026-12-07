import z from "zod";
import {
  RoleSchema,
  UserSchema,
  VolunteerSchema,
} from "../../auth/schemas/User";
import {
  ApiPaginatedResponseSchema,
  ApiResponseSchema,
} from "../../common/shemas/ApiPaginatedResponse";
import type { Dayjs } from "dayjs";
import type { CreateRequirementI } from "../../volunteer-requirements/schemas/CreateRequirement";
import { VolunteerRequirementSchema } from "../../volunteer-requirements/schemas/VolunteerRequirement";

const VolunteerWithUserShema = z.intersection(
  VolunteerSchema,
  z.object({
    user: UserSchema,
  }),
);

const ShiftRegistration = z.object({
  id: z.number(),
  documentId: z.string(),
  registrationStatus: z.enum(["confirmed", "cancelled", "waitlisted"]),
  registeredAt: z.coerce.date(),
  cancelledAt: z.coerce.date().nullable().optional(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  publishedAt: z.coerce.date().nullable().optional(),
  role: RoleSchema,
  volunteer: VolunteerWithUserShema,
});

export interface CreateShiftI {
  label: string;
  date: Dayjs;
  startTime: Dayjs;
  endTime: Dayjs;
  requirements: CreateRequirementI[];
}

const ShiftSchema = z.object({
  id: z.number(),
  documentId: z.string().brand<"ShiftId">(),
  label: z.string().nullable().optional(),
  startTime: z.coerce.date(),
  endTime: z.coerce.date(),
  shiftStatus: z.enum(["open", "cancelled", "closed"]),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  publishedAt: z.coerce.date(),
  requirements: z.array(VolunteerRequirementSchema),
  shift_registrations: z.array(ShiftRegistration),
});

export const ShiftResponseSchema = ApiPaginatedResponseSchema(ShiftSchema);
export const CreateShiftResponseSchema = ApiResponseSchema(ShiftSchema);

export type ShiftI = z.infer<typeof ShiftSchema>;
export type ShiftResponse = z.infer<typeof ShiftResponseSchema>;
