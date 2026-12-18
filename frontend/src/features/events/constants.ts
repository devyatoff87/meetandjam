import { EventCategory } from "./types";

export const categories = [
  { value: "jam", label: "Jam" },
  { value: "word", label: "Word" },
  { value: "theater", label: "Theater" },
  { value: "standup", label: "Standup" },
  { value: "dance", label: "Dance" },
  { value: "another", label: "Another" },
] as const;

export const filterNames = {
  search: "search",
  city: "city",
  dateFrom: "dateFrom",
  dateTo: "dateTo",
  category: "category",
} as const;

const mainPath = "/events";

export const mainNavItems = [
  { label: "All events", path: `${mainPath}` },
  { label: "Created", path: `${mainPath}/created` },
  { label: "Joined", path: `${mainPath}/joined` },
  { label: "Favorites", path: `${mainPath}/favorites` },
  { label: "Create event", path: `${mainPath}/create` },
] as const;

export const categoryColors: Record<EventCategory, string> = {
  jam: "bg-amber-200",
  word: "bg-blue-200",
  theater: "bg-purple-200",
  standup: "bg-pink-200",
  dance: "bg-emerald-200",
  another: "bg-slate-200",
};
