import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

import { useAuthStore } from "@/store/auth-store";

import { getMe } from "../api/auth-api";

export function useUser() {
  const { session, user, setUser } = useAuthStore();

  const { data, isLoading, error } = useQuery({
    queryKey: ["user", "me"],
    queryFn: getMe,
    enabled: !!session,
    staleTime: 1000 * 60 * 60, // 1 hora
  });

  useEffect(() => {
    if (data) {
      setUser(data);
    }
  }, [data, setUser]);

  return {
    user: user || data,
    isLoading: isLoading && !user,
    error,
  };
}
