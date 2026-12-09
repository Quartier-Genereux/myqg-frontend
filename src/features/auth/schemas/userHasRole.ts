import type { RoleI, UserWithVolunteerI } from "./User";

export function userHasRole(
  user: UserWithVolunteerI,
  roleName: string,
): boolean;
export function userHasRole(user: UserWithVolunteerI, role: RoleI): boolean;
export function userHasRole(user: UserWithVolunteerI, role: RoleI | string) {
  if (!user.volunteer) return false;
  if (typeof role === "string") {
    return user.volunteer.roles.some((r) => r.name === role);
  }
  return user.volunteer.roles.some((r) => r.documentId === role.documentId);
}
