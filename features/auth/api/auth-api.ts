import { api } from "@/lib/api";

import type {
    LoginRequest,
    LoginResponse,
    RegisterRequest,
    RegisterResponse,
    UserMeResponse,
} from "../types";

export async function login(data: LoginRequest): Promise<LoginResponse> {
  return api.post<LoginResponse>("/auth/login", data, { skipAuth: true });
}

export async function register(
  data: RegisterRequest
): Promise<RegisterResponse> {
  return api.post<RegisterResponse>("/auth/signup", data, { skipAuth: true });
}

export async function getMe(): Promise<UserMeResponse> {
  return api.get<UserMeResponse>("/users/me");
}
