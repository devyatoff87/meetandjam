import { Me } from "@/lib/api/types";
import { cn } from "@/lib/utils";
import useMembership from "../hooks/use.membership.event";
import useParticipants from "../hooks/use.participants";
import { Event } from "../types";

export function ParticipantList({
  event,
  isYourEvent,
  me,
}: {
  event: Event;
  isYourEvent: boolean;
  me: Me | undefined;
}) {
  const { data: participants, isFetching, isError } = useParticipants(event.id);

  const { data: membership } = useMembership(event.id);

  const participantsLength = participants?.length ?? 0;
  const isLimitReached =
    event.maxParticipants !== null && participantsLength >= event.maxParticipants;

  const canLeave = Boolean(membership?.isJoined);

  if (isLimitReached && !canLeave) {
    return (
      <h2 className="text-2xl font-bold">
        Unfortunately the limit of participation on this event is reached
      </h2>
    );
  }

  if (isLimitReached && !canLeave) {
    return (
      <h2 className="text-2xl font-bold">
        Unfortunately the limit of participation on this event is reached
      </h2>
    );
  }

  if (isFetching) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Some error occured by loading the participants</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold">Event participants: {participantsLength}</h2>

      {participants && participants.length < 1 && !isYourEvent && (
        <div className="mt-1">This event has no participants yet. Feel free to join!</div>
      )}
      <ul className="mt-1">
        {participants?.map((p) => {
          return (
            <li className="list-circle list-inside list-disc py-1" key={p.id}>
              <span className={cn(p.id === me?.id && "font-bold")}>
                {p.name}: {p.note}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
