import { useAuthStore } from "@/store/auth-store";

import { env } from "./env";

const API_BASE_URL = env.API_BASE_URL;

interface ApiErrorData {
  error?: string;
  message?: string;
  statusCode?: number;
  [key: string]: unknown;
}

interface RequestConfig extends RequestInit {
  params?: Record<string, string>;
  skipAuth?: boolean; // For endpoints that don't require auth (login, register)
}

class ApiError extends Error {
  public code: string;
  public data: ApiErrorData | undefined;

  constructor(
    public status: number,
    public statusText: string,
    data?: unknown
  ) {
    const errorData = data as ApiErrorData | undefined;
    const errorCode = errorData?.error ?? "UNKNOWN_ERROR";
    const errorMessage =
      errorData?.message ?? `API Error: ${status} ${statusText}`;

    super(errorMessage);
    this.name = "ApiError";
    this.code = errorCode;
    this.data = errorData;
  }
}

async function request<T>(
  endpoint: string,
  config: RequestConfig = {}
): Promise<T> {
  const { params, skipAuth, ...fetchConfig } = config;

  let url = `${API_BASE_URL}${endpoint}`;

  if (params) {
    const searchParams = new URLSearchParams(params);
    url += `?${searchParams.toString()}`;
  }

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...config.headers,
  };

  // Add Bearer token if authenticated and not skipping auth
  if (!skipAuth) {
    const session = useAuthStore.getState().session;
    if (session) {
      (headers as Record<string, string>)[
        "Authorization"
      ] = `Bearer ${session}`;
    }
  }

  const response = await fetch(url, {
    ...fetchConfig,
    headers,
  });

  if (!response.ok) {
    let errorData: unknown;
    try {
      errorData = await response.json();
    } catch {
      errorData = undefined;
    }
    throw new ApiError(response.status, response.statusText, errorData);
  }

  // Handle 204 No Content
  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export const api = {
  get: <T>(endpoint: string, config?: RequestConfig) =>
    request<T>(endpoint, { ...config, method: "GET" }),

  post: <T>(endpoint: string, data?: unknown, config?: RequestConfig) =>
    request<T>(endpoint, {
      ...config,
      method: "POST",
      body: data ? JSON.stringify(data) : undefined,
    }),

  put: <T>(endpoint: string, data?: unknown, config?: RequestConfig) =>
    request<T>(endpoint, {
      ...config,
      method: "PUT",
      body: data ? JSON.stringify(data) : undefined,
    }),

  patch: <T>(endpoint: string, data?: unknown, config?: RequestConfig) =>
    request<T>(endpoint, {
      ...config,
      method: "PATCH",
      body: data ? JSON.stringify(data) : undefined,
    }),

  delete: <T>(endpoint: string, config?: RequestConfig) =>
    request<T>(endpoint, { ...config, method: "DELETE" }),
};

export { ApiError };
