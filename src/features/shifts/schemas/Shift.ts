import z from "zod";
import {
  RoleSchema,
  UserSchema,
  VolunteerSchema,
} from "../../auth/schemas/User";
import { ApiResponseSchema } from "../../common/shemas/ApiPaginatedResponse";
import type { Dayjs } from "dayjs";

const ShiftRequirement = z.object({
  id: z.number(),
  minVolunteers: z.coerce.number().default(0),
  maxVolunteers: z.number().nullable().optional(),
  role: RoleSchema,
});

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

export interface CreateRequirementI {
  role: RoleI;
  minVolunteers: number;
  maxVolunteers?: number;
}

export interface CreateShiftI {
  date: Dayjs;
  startTime: Dayjs;
  endTime: Dayjs;
  requirements: CreateRequirementI[];
}

const ShiftSchema = z.object({
  id: z.number(),
  documentId: z.string(),
  startTime: z.coerce.date(),
  endTime: z.coerce.date(),
  shiftStatus: z.enum(["open", "cancelled", "closed"]),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  publishedAt: z.coerce.date(),
  requirements: z.array(ShiftRequirement),
  shift_registrations: z.array(ShiftRegistration),
});

export const ShiftResponseSchema = ApiResponseSchema(ShiftSchema);

export type RoleI = z.infer<typeof RoleSchema>;
export type ShiftI = z.infer<typeof ShiftSchema>;
export type ShiftResponse = z.infer<typeof ShiftResponseSchema>;
