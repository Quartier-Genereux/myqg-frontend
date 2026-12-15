import { ApiError, parseApiError } from "./ApiError";

export const API_URL = import.meta.env.VITE_API_URL;

type UnauthorizedHandler = () => Promise<void>;

let unauthorizedHandler: UnauthorizedHandler | null = null;

export function setUnauthorizedHandler(handler: UnauthorizedHandler) {
  unauthorizedHandler = handler;
}

export const apiClient = {
  async get(path: string) {
    return request(path, { method: "GET" });
  },

  async post(path: string, body?: unknown) {
    return request(path, {
      method: "POST",
      body: JSON.stringify(body),
      credentials: "include",
    });
  },

  async postFormData(path: string, body?: FormData) {
    return request(path, {
      method: "POST",
      body,
      credentials: "include",
    });
  },

  async put(path: string, body?: unknown) {
    return request(path, {
      method: "PUT",
      body: JSON.stringify(body),
    });
  },

  async patch(path: string, body?: unknown) {
    return request(path, {
      method: "PATCH",
      body: JSON.stringify(body),
    });
  },

  async delete(path: string) {
    return request(path, { method: "DELETE" });
  },
};

async function request(
  path: string,
  options: RequestInit,
  noRetry: boolean = false,
) {
  const token = sessionStorage.getItem("token");
  let response: Response | null = null;
  try {
    response = await fetch(`${API_URL}/api${path}`, {
      ...options,
      headers: {
        ...(options.method === "POST" && typeof options.body !== "string"
          ? {}
          : { "Content-Type": "application/json" }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
  } catch (e) {
    throw new ApiError(
      "Impossible de contacter le serveur. Vérifiez votre connexion.",
      {
        status: null,
        cause: e,
      },
    );
  }

  if (response.status === 401) {
    sessionStorage.removeItem("token");

    // Don't trigger the global handler for login failures.
    if (path !== "/auth/local" && path !== "/auth/refresh") {
      if (unauthorizedHandler) {
        await unauthorizedHandler();
        if (!noRetry) {
          return await request(path, options, true);
        }
      }
    }
  }

  if (!response.ok) {
    throw await parseApiError(response);
  }

  if (options.method === "DELETE") return;

  return await response.json();
}
