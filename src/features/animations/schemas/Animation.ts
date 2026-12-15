import z from "zod";
import type { Dayjs } from "dayjs";
import {
  ApiPaginatedResponseSchema,
  ApiResponseSchema,
} from "../../common/shemas/ApiPaginatedResponse";
import type { CreateRequirementI } from "../../volunteer-requirements/schemas/CreateRequirement";
import { VolunteerRequirementSchema } from "../../volunteer-requirements/schemas/VolunteerRequirement";
import {
  RoleSchema,
  UserSchema,
  VolunteerSchema,
} from "../../auth/schemas/User";

const AnimationCategorySchema = z.object({
  id: z.number(),
  documentId: z.string().brand<"AnimationCategoryId">(),
  name: z.string().nullable().optional(),
  type: z.enum(["public", "private", "internal", "external"]),
});
export const AnimationCategoryResponseSchema = ApiPaginatedResponseSchema(
  AnimationCategorySchema,
);
export const CreateAnimationCategoryResponseSchema = ApiResponseSchema(
  AnimationCategorySchema,
);
export type AnimationCategoryResponse = z.infer<
  typeof AnimationCategoryResponseSchema
>;

export type AnimationCategoryI = z.infer<typeof AnimationCategorySchema>;

export interface CreateAnimationCategoryPayload {
  title: string;
  type: AnimationCategoryI["type"];
}

export interface CreateAnimationCategoryI {
  name: string;
  type: AnimationCategoryI["type"];
}

export interface CreateAnimationI {
  title?: string;
  category: AnimationCategoryI | null;
  startTime: Dayjs;
  endTime: Dayjs;
  requirements: CreateRequirementI[];
}

export type PendingCreationAnimationPayload = Omit<
  CreateAnimationI,
  "startTime" | "endTime"
> & {
  startTime: Dayjs | null;
  endTime: Dayjs | null;
};

const VolunteerWithUserShema = z.intersection(
  VolunteerSchema,
  z.object({
    user: UserSchema,
  }),
);

const AnimationRegistration = z.object({
  id: z.number(),
  documentId: z.string().brand<"AnimationRegistrationId">(),
  registrationStatus: z.enum(["confirmed", "cancelled", "waitlisted"]),
  registeredAt: z.coerce.date(),
  cancelledAt: z.coerce.date().nullable().optional(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  publishedAt: z.coerce.date().nullable().optional(),
  role: RoleSchema,
  volunteer: VolunteerWithUserShema,
});

const AnimationSchema = z.object({
  id: z.number(),
  documentId: z.string().brand<"AnimationId">(),
  title: z.string().nullable().optional(),
  category: AnimationCategorySchema,
  startTime: z.coerce.date(),
  endTime: z.coerce.date(),
  requirements: z.array(VolunteerRequirementSchema).optional().nullable(),
  registrations: z.array(AnimationRegistration),
});

export const AnimationResponseSchema =
  ApiPaginatedResponseSchema(AnimationSchema);
export const CreateAnimationResponseSchema = ApiResponseSchema(AnimationSchema);

export type AnimationI = z.infer<typeof AnimationSchema>;
export type AnimationResponse = z.infer<typeof AnimationResponseSchema>;
