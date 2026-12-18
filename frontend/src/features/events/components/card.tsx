"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Event } from "../types";
import { FavoriteButton } from "./favorite.button";
import { MetaInfo } from "./meta.info";
import { useMe } from "../../auth/hooks/use.me";

export function EventCard({ event }: { event: Event }) {
  const { data: me, isLoading: isMeLoading } = useMe();
  const isYourEvent = me?.id === event.ownerId;
  return (
    <Link href={`/events/${event.id}`}>
      <Card className="h-full transition-colors hover:bg-muted/50">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="line-clamp-2">{event.title}</CardTitle>
            <FavoriteButton eventId={event.id}></FavoriteButton>
          </div>
          <MetaInfo event={event} isYourEvent={isYourEvent} />
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p className="line-clamp-2">{event.description}</p>
          <p>{new Date(event.startsAt).toLocaleDateString()}</p>
          <p className="line-clamp-1">{event.city}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
