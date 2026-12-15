import { apiFetch } from "@/lib/api/client";
import type {
  Event,
  PaginatedEvents,
  EventsQuery,
  CreateEventInput,
  UpdateEventInput,
  MessageResponse,
  MembershipResponse,
  Participant,
  FavoriteStatus,
} from "@/lib/api/types";
import { queryParamsBuilder } from "../../lib/utils";
export function getEvents(query: EventsQuery = {}) {
  const suffix = queryParamsBuilder(query);
  return apiFetch<PaginatedEvents>(`/events/${suffix}`);
}

export function getEvent(eventId: string) {
  return apiFetch<Event>(`/events/${eventId}`);
}

export function getMyEvents(token: string, query: EventsQuery = {}) {
  const suffix = queryParamsBuilder(query);
  return apiFetch<PaginatedEvents>(`/events/me${suffix}`, { token });
}

export function getJoinedEvents(token: string) {
  return apiFetch<Event[]>("/events/joined", { token });
}

export function createEvent(input: CreateEventInput, token: string) {
  return apiFetch<Event>("/events/", {
    method: "POST",
    body: input,
    token,
  });
}

export function updateEvent(eventId: string, input: UpdateEventInput, token: string) {
  return apiFetch<Event>(`/events/${eventId}`, {
    method: "PATCH",
    body: input,
    token,
  });
}

export function deleteEvent(eventId: string, token: string) {
  return apiFetch<MessageResponse>(`/events/${eventId}`, {
    method: "DELETE",
    token,
  });
}

export function getMembership(eventId: string, token: string) {
  return apiFetch<MembershipResponse>(`/events/${eventId}/membership`, {
    token,
  });
}

export function joinEvent(eventId: string, note: string, token: string) {
  return apiFetch("/events/join", {
    method: "POST",
    body: {
      eventId,
      note,
    },
    token,
  });
}

export function leaveEvent(eventId: string, token: string) {
  return apiFetch("/events/leave", {
    method: "POST",
    body: {
      eventId,
    },
    token,
  });
}

export function getParticipants(eventId: string) {
  return apiFetch<Participant[]>(`/events/${eventId}/participants`);
}

export function getFavorite(eventId: string, token: string) {
  return apiFetch<FavoriteStatus>(`/events/${eventId}/favorite`, { token });
}

export function getFavorites(token: string) {
  return apiFetch<Event[]>(`/events/favorites`, { token });
}

export function addFavorite(eventId: string, token: string) {
  return apiFetch<FavoriteStatus>(`/events/${eventId}/favorite`, {
    method: "POST",
    body: {
      eventId,
    },
    token,
  });
}

export function removeFavorite(eventId: string, token: string) {
  return apiFetch<FavoriteStatus>(`/events/${eventId}/favorite`, {
    method: "DELETE",
    body: {
      eventId,
    },
    token,
  });
}
