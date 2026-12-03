import { useEffect, useState, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import { getMe, login } from "./auth.service";
import type { LoginResponse, UserWithVolunteerI } from "./schemas/User";
import { setUnauthorizedHandler } from "../../apiClient";
import { resetPassword } from "./api/resetPassword";
import { refreshToken } from "./api/refreshToken";

const TOKEN_KEY = import.meta.env.VITE_API_TOKEN_KEY;

interface Props {
  children: ReactNode;
}

export function AuthProvider({ children }: Props) {
  const [user, setUser] = useState<UserWithVolunteerI | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  async function handleAuthResponse(response: LoginResponse) {
    sessionStorage.setItem(TOKEN_KEY, response.jwt);
    setUser(response.user);
  }

  useEffect(() => {
    setUnauthorizedHandler(async () => {
      try {
        const response = await refreshToken();
        sessionStorage.setItem(TOKEN_KEY, response.jwt);
      } catch (e) {
        setUser(null);
        throw e;
      }
    });

    return () => {
      setUnauthorizedHandler(async () => {});
    };
  }, [setUser]);

  // Restauration de la session au démarrage
  useEffect(() => {
    async function restoreSession() {
      const token = sessionStorage.getItem(TOKEN_KEY);

      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const currentUser = await getMe();
        setUser(currentUser);
      } catch {
        sessionStorage.removeItem(TOKEN_KEY);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    }

    restoreSession();
  }, []);

  async function handleLogin(identifier: string, password: string) {
    const result = await login(identifier, password);
    handleAuthResponse(result);
  }

  async function handleResetPassword(
    ...args: Parameters<typeof resetPassword>
  ) {
    const result = await resetPassword(...args);
    handleAuthResponse(result);
  }

  function handleLogout() {
    sessionStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        isLoading,
        login: handleLogin,
        logout: handleLogout,
        resetPassword: handleResetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
