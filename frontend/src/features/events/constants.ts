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
  dateFrom: "date-from",
  dateTo: "date-to",
  category: "category",
} as const;
