import type { UserEventI } from "../schemas/UserEvent";

interface Props {
  eventType: UserEventI["eventType"];
}

const eventTypeLabel: Record<UserEventI["eventType"], string> = {
  login: "Connexion",
  logout: "Déconnexion",
  token_refresh: "Session renouvelée",
  codes_access: "Accès aux codes",
};

export function UserEventType({ eventType }: Props) {
  return <span>{eventTypeLabel[eventType]}</span>;
}
