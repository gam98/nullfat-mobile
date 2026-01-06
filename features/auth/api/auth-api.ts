import { api } from "@/lib/api";

import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from "../types";

export async function login(data: LoginRequest): Promise<LoginResponse> {
  return api.post<LoginResponse>("/auth/login", data, { skipAuth: true });
}

export async function register(
  data: RegisterRequest
): Promise<RegisterResponse> {
  return api.post<RegisterResponse>("/auth/register", data, { skipAuth: true });
}
