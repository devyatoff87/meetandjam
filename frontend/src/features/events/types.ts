import type {
  Event,
  EventCategory,
  CreateEventInput,
  UpdateEventInput,
  Participant,
} from "@/lib/api/types";
import { filterNames, mainNavItems } from "./constants";

export type { Event, EventCategory, CreateEventInput, UpdateEventInput, Participant };

export type EventsQuery = {
  page?: number;
  limit?: number;
  search?: string;
  category?: EventCategory;
};

export type EventUserOperation = "join" | "leave";

export type FilterName = (typeof filterNames)[keyof typeof filterNames];
export type CategoryId = string;

export interface EventFilters {
  [filterNames.search]: string;
  [filterNames.city]: string;
  [filterNames.dateFrom]: string;
  [filterNames.dateTo]: string;
  [filterNames.category]?: CategoryId | null;
}

export type MainNavItem = (typeof mainNavItems)[number];
