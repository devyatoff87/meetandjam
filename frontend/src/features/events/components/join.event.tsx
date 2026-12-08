import { Me } from "@/lib/api/types";
import useMembership from "../hooks/use.membership.event";
import useParticipants from "../hooks/use.participants";
import { Event } from "../types";
import JoinForm from "./join.form";
import { ParticipantList } from "./participants";

type JoinProps = {
  isYourEvent: boolean;
  me: Me | undefined;
  isMeLoading: boolean;
  event: Event;
};

export function JoinEvent(props: JoinProps) {
  const { isYourEvent, me, isMeLoading, event } = props;
  const { data: participants } = useParticipants(event.id);
  const { data: membership } = useMembership(event.id);

  const participantsLength = participants?.length ?? 0;
  const isLimitReached =
    event.maxParticipants !== null && participantsLength >= event.maxParticipants;

  const canLeave = Boolean(membership?.isJoined);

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
        <h2 className="mb-1 text-2xl font-bold">Join event as participant</h2>
        <JoinForm event={event} me={me} />
      </div>
    );
  };

  if (isMeLoading) {
    return null;
  }

  return (
    <div>
      <div className="mt-4 flex flex-col gap-5 md:flex-row">
        <div className="w-full sm:w-[50%]">
          <h2 className="text-2xl font-bold">Event participants: {participantsLength}</h2>
          <ParticipantList isYourEvent={isYourEvent} eventId={event.id} />
        </div>
        <div className="w-full sm:w-[50%]">
          <div className="border-gray-100">{!isYourEvent && renderParticipationForm()}</div>
        </div>
      </div>
    </div>
  );
}
