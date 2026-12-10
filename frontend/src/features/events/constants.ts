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

export type FilterName = (typeof filterNames)[keyof typeof filterNames];
export type CategoryId = string;

export interface EventFilters {
  [filterNames.search]: string;
  [filterNames.city]: string;
  [filterNames.dateFrom]: string;
  [filterNames.dateTo]: string;
  [filterNames.category]?: CategoryId | null;
}
