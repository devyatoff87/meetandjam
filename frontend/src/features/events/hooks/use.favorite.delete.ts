"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeFavorite } from "../events.service";
import { getToken } from "@/lib/auth/token";

export function useDeleteFavorite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (eventId: string) => {
      const token = getToken();
      if (!token) throw new Error("No token");
      return removeFavorite(eventId, token);
    },
    onSuccess: (_data, eventId) => {
      queryClient.invalidateQueries({ queryKey: ["favorites", eventId] });
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
    onError: (error) => {
      console.log(error);
    },
  });
}
