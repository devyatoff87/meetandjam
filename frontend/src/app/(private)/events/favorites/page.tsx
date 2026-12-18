"use client";

import { Container } from "@/components/shared/container";
import { useFavorites } from "@/features/events/hooks/use.favorites";
import { EventList } from "@/features/events/components/list";

export default function Favorites() {
  const { data: events, isError, isLoading } = useFavorites();

  if (events && events?.length === 0) {
    <h2>"You have not saved any event yet"</h2>;
  }

  return (
    <Container>
      <h1 className="mb-6 text-3xl font-bold">Saved favorites</h1>
      {events && <EventList events={events} />}
    </Container>
  );
}
