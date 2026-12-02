import { createContext, useContext } from "react";
import type { UserWithVolunteerI } from "./schemas/User";
import type { resetPassword } from "./api/resetPassword";

interface AuthContextValue {
  user: UserWithVolunteerI | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (identifier: string, password: string) => Promise<void>;
  resetPassword: (...args: Parameters<typeof resetPassword>) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
