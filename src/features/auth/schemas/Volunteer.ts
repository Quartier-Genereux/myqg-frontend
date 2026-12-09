import type { Dayjs } from "dayjs";

export interface CreateVolunteerPayload {
  firstName: string;
  lastName: string;
  pronouns: string;
  birthday?: Dayjs;
  phone: string;
}
