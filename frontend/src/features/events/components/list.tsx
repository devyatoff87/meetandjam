import { EventCard } from "./card";
import type { Event } from "../types";
import { CardGrid } from "@/components/shared/card.grid";

export function EventList({ events }: { events: Event[] }) {
  if (events.length === 0) {
    return <p className="py-12 text-center text-muted-foreground">No events</p>;
  }

  return (
    <CardGrid>
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </CardGrid>
  );
}
