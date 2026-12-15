"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addFavorite } from "../events.service";
import { getToken } from "@/lib/auth/token";

export function useAddFavorite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (eventId: string) => {
      const token = getToken();
      if (!token) throw new Error("No token");
      return addFavorite(eventId, token);
    },
    onSuccess: (_data, eventId) => {
      console.log(_data);
      queryClient.invalidateQueries({ queryKey: ["favorites", eventId] });
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
    onError: (error) => {
      console.log(error);
    },
  });
}
