import z from "zod";
import { RoleSchema } from "../../auth/schemas/User";

export const VolunteerRequirementSchema = z.object({
  id: z.number(),
  minVolunteers: z.coerce.number().default(0),
  maxVolunteers: z.number().nullable().optional(),
  role: RoleSchema,
});
