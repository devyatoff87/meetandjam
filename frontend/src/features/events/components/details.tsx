"use client";

import { Badge } from "@/components/ui/badge";
import { Event } from "@/lib/api/types";
import { useMe } from "@/features/auth/hooks/use-me";
import Link from "next/link";
import { useDeleteEvent } from "@/features/events/hooks/use.delete.event";
import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";
import { Separator } from "@/components/ui/separator";
import { ParticipantList } from "./participants";
import useParticipants from "../hooks/use.participants";
import useMembership from "../hooks/use.membership.event";

const JoinForm = dynamic(() => import("./join.form"), { ssr: false });

export function EventDetails({ event }: { event: Event }) {
  const { data: me } = useMe();
  const isYourEvent = me?.id === event.ownerId;
  const mutation = useDeleteEvent();
  const { data: participants } = useParticipants(event.id);
  const { data: membership } = useMembership(event.id);

  const participantsLength = participants?.length ?? 0;
  const isLimitReached =
    event.maxParticipants !== null && participantsLength >= event.maxParticipants;
  const canLeave = Boolean(membership?.isJoined);

  const renderYourEventButtons = () => {
    return (
      <div className="flex gap-12">
        <Button asChild>
          <Link href={`/events/update/${event.id}`}>Update</Link>
        </Button>
        <Button
          disabled={mutation.isPending}
          onClick={() => {
            mutation.mutate(event.id);
          }}
        >
          {mutation.isPending ? "Deleting..." : "Delete"}
        </Button>
      </div>
    );
  };

  const renderParticipationForm = () => {
    if (isLimitReached && !canLeave) {
      return (
        <h2 className="text-2xl font-bold">
          Unfortunately the limit of participation on this event is reached
        </h2>
      );
    }
    return (
      <div>
        <h2 className="text-2xl font-bold">Join event as participant</h2>
        <JoinForm event={event} me={me} />
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <h1 className="text-3xl font-bold">{event.title}</h1>
        <div className="flex gap-2">
          {isYourEvent && <Badge variant="secondary">Your event</Badge>}
          {event.category && <Badge>{event.category}</Badge>}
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

      <div className="mt-4 flex gap-4">
        <div className="w-[50%]">
          <h2 className="text-2xl font-bold">Event participants: {participantsLength}</h2>
          <ParticipantList eventId={event.id} />
        </div>
        <div className="w-[50%]">
          <div className="border-gray-100">
            {isYourEvent && renderYourEventButtons()}
            {!isYourEvent && renderParticipationForm()}
          </div>
        </div>
      </div>
    </div>
  );
}
