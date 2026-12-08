import { Me } from "../../../lib/api/types";
import useMembership from "../hooks/use.membership.event";
import useParticipants from "../hooks/use.participants";
import { Event } from "../types";
import JoinForm from "./join.form";
import { ParticipantList } from "./participants";

export function JoinEvent({
  isYourEvent,
  event,
  me,
}: {
  isYourEvent: boolean;
  event: Event;
  me?: Me;
}) {
  const { data: participants } = useParticipants(event.id);
  const { data: membership } = useMembership(event.id);

  const participantsLength = participants?.length ?? 0;
  const isLimitReached =
    event.maxParticipants !== null && participantsLength >= event.maxParticipants;
  const canLeave = Boolean(membership?.isJoined);

  const renderParticipationForm = () => {
    if (isLimitReached && !canLeave && !isYourEvent) {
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
    <div>
      <div className="mt-4 flex gap-4">
        <div className="w-[50%]">
          <h2 className="text-2xl font-bold">Event participants: {participantsLength}</h2>
          <ParticipantList isYourEvent={isYourEvent} eventId={event.id} />
        </div>
        <div className="w-[50%]">
          <div className="border-gray-100">{!isYourEvent && renderParticipationForm()}</div>
        </div>
      </div>
    </div>
  );
}
