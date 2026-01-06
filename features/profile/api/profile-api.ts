import { api } from "@/lib/api";

import type { CreateProfileResponse } from "../types";

export async function getProfile(): Promise<CreateProfileResponse> {
  return api.get<CreateProfileResponse>("/user/profile");
}
