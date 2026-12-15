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
  { label: "Created", path: `${mainPath}/my` },
  { label: "Joined", path: `${mainPath}/joined` },
  { label: "Favourites", path: `${mainPath}/favourits` },
] as const;
