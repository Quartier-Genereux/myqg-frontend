export interface ApiErrorOptions {
  status: number | null;
  strapiName?: string;
  details?: unknown;
  cause?: unknown;
}

export class ApiError extends Error {
  readonly status: number | null;
  readonly strapiName?: string;
  readonly details?: unknown;

  constructor(message: string, options: ApiErrorOptions) {
    super(message);

    this.name = "ApiError";
    this.status = options.status;
    this.strapiName = options.strapiName;
    this.details = options.details;

    if (options.cause !== undefined) {
      this.cause = options.cause;
    }
  }

  get isNetworkError(): boolean {
    return this.status === null;
  }

  get isUnauthorized(): boolean {
    return this.status === 401;
  }

  get isForbidden(): boolean {
    return this.status === 403;
  }

  get isValidationError(): boolean {
    return (
      this.strapiName === "ValidationError" ||
      (this.strapiName === "ApplicationError" && this.status === 400)
    );
  }
}

interface StrapiError {
  status?: number;
  name?: string;
  message?: string;
  details?: unknown;
}

interface StrapiErrorResponse {
  error?: StrapiError;
}

export async function parseApiError(response: Response): Promise<ApiError> {
  let body: unknown;

  try {
    body = await response.clone().json();
  } catch {
    // Réponse vide, HTML ou JSON invalide
  }

  const payload = body as StrapiErrorResponse | undefined;
  const error = payload?.error;

  return new ApiError(error?.message || `Erreur HTTP ${response.status}`, {
    status: response.status,
    strapiName: error?.name,
    details: error?.details,
  });
}
