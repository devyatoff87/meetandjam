"use client";

import { Badge } from "@/components/ui/badge";
import { Event } from "@/lib/api/types";
import { useMe } from "@/features/auth/hooks/use-me";
import Link from "next/link";
import { useDeleteEvent } from "@/features/events/hooks/use.delete.event";
import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";
import { Separator } from "@/components/ui/separator";
import { JoinEvent } from "./join.event";
import { Edit, Trash } from "lucide-react";
import { BackButton } from "../../../components/shared/back.button";

const JoinForm = dynamic(() => import("./join.form"), { ssr: false });

export function EventDetails({ event }: { event: Event }) {
  const { data: me, isLoading: isMeLoading } = useMe();
  const mutation = useDeleteEvent();
  const isYourEvent = me?.id === event.ownerId;
  const renderYourEventButtons = () => {
    return (
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button size={"lg"} className="w-full sm:w-[200px]" asChild>
          <Link href={`/events/update/${event.id}`}>
            Update <Edit />
          </Link>
        </Button>
        <Button
          size={"lg"}
          className="w-full sm:w-[200px]"
          disabled={mutation.isPending}
          onClick={() => {
            mutation.mutate(event.id);
          }}
        >
          {mutation.isPending ? "Deleting..." : "Delete"} <Trash />
        </Button>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <BackButton
        navVariant={isYourEvent ? "/events/my" : "/events/"}
        buttonLabel={isYourEvent ? "To your created events" : "To all events"}
      />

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
      {isYourEvent && renderYourEventButtons()}
      {<JoinEvent event={event} isYourEvent={isYourEvent} me={me} isMeLoading={isMeLoading} />}
    </div>
  );
}
