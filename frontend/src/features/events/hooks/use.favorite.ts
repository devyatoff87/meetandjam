"use client";

import { useQuery } from "@tanstack/react-query";
import { getFavorite } from "../events.service";
import { getToken } from "@/lib/auth/token";

export function useFavorite(eventId: string) {
  const token = getToken();
  return useQuery({
    queryKey: ["favorites", eventId],
    queryFn: () => getFavorite(eventId, token!),
    enabled: Boolean(token && eventId),
  });
}
