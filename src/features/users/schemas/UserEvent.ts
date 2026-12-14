import z from "zod";
import { ApiPaginatedResponseSchema } from "../../common/shemas/ApiPaginatedResponse";
import { UserWithVolunteerSchema } from "../../auth/schemas/User";

export const UserEventSchema = z.object({
  id: z.number(),
  documentId: z.string().brand<"UserEventId">(),
  eventType: z.enum(["login", "logout", "token_refresh", "codes_access"]),
  sessionId: z.string().nullable().optional(),
  userAgent: z.string().nullable().optional(),
  ipAddress: z.string().nullable().optional(),
  createdAt: z.coerce.date(),
  user: UserWithVolunteerSchema,
});

export const UserEventResponseSchema =
  ApiPaginatedResponseSchema(UserEventSchema);

export type UserEventI = z.infer<typeof UserEventSchema>;
