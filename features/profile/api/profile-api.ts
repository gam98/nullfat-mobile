import { api } from "@/lib/api";

import type { CreateProfileRequest, CreateProfileResponse } from "../types";

export async function createProfile(
  data: CreateProfileRequest
): Promise<CreateProfileResponse> {
  return api.post<CreateProfileResponse>("/user/profile", data);
}

export async function getProfile(): Promise<CreateProfileResponse> {
  return api.get<CreateProfileResponse>("/user/profile");
}
