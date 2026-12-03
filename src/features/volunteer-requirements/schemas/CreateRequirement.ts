import type { RoleI } from "../../auth/schemas/User";

export interface CreateRequirementI {
  role: RoleI;
  minVolunteers: number;
  maxVolunteers?: number;
}
