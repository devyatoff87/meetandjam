import { getEvents } from "@/features/events/events.service";
import type { EventCategory } from "@/features/events/types";
import EventsFilter from "@/features/events/components/events.filter";
import { EventList } from "@/features/events/components/list";
import { formatLocalDateWithOrder } from "../../../lib/utils";

type SearchParams = {
  page?: string;
  category?: string;
  search?: string;
  city?: string;
  dateFrom?: string;
  dateTo?: string;
};

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  const page = Number(params.page ?? 1);
  const data = await getEvents({
    page,
    limit: 10,
    category: params.category as EventCategory | undefined,
    search: params.search,
    city: params.city,
    dateFrom: params.dateFrom,
    dateTo: params.dateTo,
  });

  let info = "All events";
  const filters: string[] = [];

  if (params.search) filters.push(`search: "${params.search}"`);
  if (params.city) filters.push(`${params.city}`);
  if (params.category) filters.push(`category "${params.category}"`);
  if (params.dateFrom && params.dateTo) {
    filters.push(
      `${formatLocalDateWithOrder(new Date(params.dateFrom), "DMY", ".")}
      - ${formatLocalDateWithOrder(new Date(params.dateTo), "DMY", ".")}`,
    );
  }

  if (filters.length > 0) {
    info = `Events ${filters.join(" | ")}`;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="mb-6 text-3xl font-bold">Events</h1>
      <EventsFilter />
      <h2 className="mb-2 text-2xl">{info}</h2>
      <EventList events={data.events} />
    </div>
  );
}
