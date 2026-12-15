"use client";

import { useQuery } from "@tanstack/react-query";
import { getFavorites } from "../events.service";
import { getToken } from "@/lib/auth/token";

export function useFavorites() {
  const token = getToken();
  return useQuery({
    queryKey: ["favorites"],
    queryFn: () => getFavorites(token!),
    enabled: Boolean(token),
  });
}
