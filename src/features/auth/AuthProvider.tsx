import { useEffect, useState, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import { login, logout, register } from "./auth.service";
import type { LoginResponse, UserWithVolunteerI } from "./schemas/User";
import { setUnauthorizedHandler } from "../../apiClient";
import { resetPassword } from "./api/resetPassword";
import { refreshToken } from "./api/refreshToken";
import type { RegistrationPayload } from "./schemas/Register";
import { useFetchMe } from "./hooks/useFetchMe";

const TOKEN_KEY = import.meta.env.VITE_API_TOKEN_KEY;

interface Props {
  children: ReactNode;
}

export function AuthProvider({ children }: Props) {
  const [user, setUser] = useState<UserWithVolunteerI | null>(null);
  const { setEnabled, data, isFetching, error } = useFetchMe();
  const [isInitialized, setIsInitialized] = useState(false);
  const isLoading = !isInitialized || (!data && isFetching);

  useEffect(() => {
    if (data) {
      setUser(data);
      setIsInitialized(true);
    }
  }, [data]);

  useEffect(() => {
    if (error) {
      sessionStorage.removeItem(TOKEN_KEY);
      setUser(null);

      setIsInitialized(true);
    }
  }, [error]);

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
        setIsInitialized(true);
        return;
      }
      setEnabled(true);
    }

    restoreSession();
  }, []);

  async function handleLogin(identifier: string, password: string) {
    const result = await login(identifier, password);
    handleAuthResponse(result);
  }

  async function handleRegistration(payload: RegistrationPayload) {
    const result = await register(payload);
    handleAuthResponse(result);
  }

  async function handleResetPassword(
    ...args: Parameters<typeof resetPassword>
  ) {
    const result = await resetPassword(...args);
    handleAuthResponse(result);
  }

  async function handleLogout() {
    await logout();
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
        register: handleRegistration,
        resetPassword: handleResetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
