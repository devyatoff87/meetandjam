"use client";
import { Event } from "@/lib/api/types";
import { useMe } from "@/features/auth/hooks/use-me";
import dynamic from "next/dynamic";
import { Separator } from "@/components/ui/separator";
import { JoinEvent } from "./join.event";
import { BackButton } from "@/components/shared/back.button";
import { FavoriteButton } from "./favorite.button";
import { MetaInfo } from "./meta.info";
import { YourEventButtons } from "./your.event.buttons";

const JoinForm = dynamic(() => import("./join.form"), { ssr: false });

export function EventDetails({ event }: { event: Event }) {
  const { data: me, isLoading: isMeLoading } = useMe();
  const isYourEvent = me?.id === event.ownerId;

  return (
    <div className="space-y-6">
      <BackButton
        navVariant={isYourEvent ? "/events/my" : "/events/"}
        buttonLabel={isYourEvent ? "Created events" : "All events"}
      />
      <div>
        <div className="flex items-start justify-between">
          <h1 className="text-3xl font-bold">{event.title}</h1>
          <FavoriteButton eventId={event.id} />
        </div>

        <div className="mt-2 flex gap-2">
          <MetaInfo event={event} isYourEvent={isYourEvent} showIsYourEvent={true} />
        </div>
      </div>

      <div className="grid gap-4 text-sm sm:grid-cols-2">
        <div>
          <p className="text-muted-foreground">When</p>
          <p>{new Date(event.startsAt).toLocaleString()}</p>
        </div>
        <div>
          <p className="text-muted-foreground">Where</p>
          <p>
            {event.address}, {event.city}
          </p>
        </div>
        {event.entryPrice !== null && (
          <div>
            <p className="text-muted-foreground">Price</p>
            <p>{event.entryPrice} EUR</p>
          </div>
        )}
        {event.maxParticipants !== null && (
          <div>
            <p className="text-muted-foreground">Max participants</p>
            <p>{event.maxParticipants}</p>
          </div>
        )}
      </div>

      <div>
        <p className="text-sm text-muted-foreground">About</p>
        <p className="whitespace-pre-wrap">{event.description}</p>
      </div>

      {event.contactInfo && (
        <div>
          <p className="text-sm text-muted-foreground">Contact</p>
          <p>{event.contactInfo}</p>
        </div>
      )}
      <Separator />
      {isYourEvent && <YourEventButtons event={event} />}
      {<JoinEvent event={event} isYourEvent={isYourEvent} me={me} isMeLoading={isMeLoading} />}
    </div>
  );
}
