"use client";

import { Event } from "../types";
import useMembership from "../hooks/use.membership.event";
import { Button } from "@/components/ui/button";
import useJoin from "../hooks/use.join.events";
import { useRouter } from "next/navigation";
import { Me } from "@/lib/api/types";
import { useEffect, useState } from "react";
import useLeave from "../hooks/use.leave.events";
import { cn } from "@/lib/utils";
import { SquareArrowUpRightExit, SquareArrowUpRightEnter } from "lucide-react";

type JoinButtonProps = {
  event: Event;
  me: Me | undefined;
};

export default function JoinForm({ event, me }: JoinButtonProps) {
  const router = useRouter();

  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const joinMutation = useJoin();
  const leaveMutation = useLeave();

  const { data, isError: isJoinedError, isLoading: isJoinedLoading } = useMembership(event.id);

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage("");
    }, 5000);

    return () => clearTimeout(timer);
  }, [message]);

  const isJoined = data?.isJoined;

  const handleSubmit = () => {
    if (isJoined === undefined) return;

    if (!isJoined) {
      const trimmedNote = note.trim();
      if (trimmedNote.length < 2 || trimmedNote.length > 64) {
        setMessage("Note must be between 2 and 64 characters");
        setError(true);
        return;
      }

      joinMutation.mutate(
        { eventId: event.id, note: trimmedNote },
        {
          onSuccess: () => {
            setError(false);
            setMessage("You joined the event successfully");
            setNote("");
            setTimeout(() => setMessage(""), 5000);
          },
          onError: () => {
            setError(true);
            setMessage("Failed to join event");
          },
        },
      );
      return;
    }

    leaveMutation.mutate(
      { eventId: event.id },
      {
        onSuccess: () => {
          setError(false);
          setMessage("You left the event");
        },
        onError: () => {
          setError(true);
          setMessage("Failed to leave event");
        },
      },
    );
  };

  if (!me)
    return (
      <Button
        onClick={() => {
          router.push("/login");
        }}
      >
        Join Event
      </Button>
    );

  if (me?.id === event.ownerId) return;

  if (isJoinedLoading) {
    return <Button disabled>Loading...</Button>;
  }

  if (isJoinedError) {
    return <Button disabled>Error occurred</Button>;
  }

  function renderJoinButtonContent() {
    if (isJoined !== undefined && !isJoined) {
      return (
        <>
          Join
          <SquareArrowUpRightEnter />
        </>
      );
    }
    return (
      <>
        Leave <SquareArrowUpRightExit />
      </>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold">{isJoined ? "Leave" : "Join"} event as participant</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        {!isJoined && (
          <fieldset className="mt-1">
            <label className="mb-1 block" htmlFor="note">
              Your role or props you'll bring with:
            </label>
            <input
              className={cn(
                "block w-[100%] rounded-sm border border-gray-200 p-1",
                error && "border-red-500",
              )}
              value={note}
              type="text"
              name="note"
              placeholder="guitarist / brushes / microphone / nothing..."
              onChange={(e) => {
                setNote(e.target.value);
              }}
            />
          </fieldset>
        )}
        <Button
          size={"lg"}
          className="mt-3 w-full"
          role="button"
          type="submit"
          disabled={note === "" && !isJoined}
        >
          {renderJoinButtonContent()}
        </Button>

        <div className={cn("mt-2", error ? "text-red-500" : "text-green-500")}>
          {message && message}
        </div>
      </form>
    </div>
  );
}
