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

  if (isMeLoading) {
    return null;
  }

  return (
    <div>
      <div className="mt-4 flex flex-col gap-5 md:flex-row">
        <div className="w-full sm:w-[50%]">
          <ParticipantList isYourEvent={isYourEvent} me={me} event={event} />
        </div>
        <div className="w-full sm:w-[50%]">
          <div className="border-gray-100">
            {!isYourEvent && <JoinForm event={event} me={me} />}
          </div>
        </div>
      </div>
    </div>
  );
}
