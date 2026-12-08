import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import useParticipants from "../hooks/use.participants";
import { ParticipantList } from "../components/participants";

vi.mock("../hooks/use.participants", () => ({
  default: vi.fn(),
}));

function isYourEvent(flag: boolean = false) {
  return flag;
}

const eventId = "event-123";

function mockState({
  data = undefined,
  isFetching = false,
  isError = false,
}: {
  data?: any;
  isFetching?: boolean;
  isError?: boolean;
} = {}) {
  vi.mocked(useParticipants).mockReturnValue({
    data,
    isFetching,
    isError,
  } as any);
}

describe("ParticipantList", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows loading state", () => {
    mockState({ isFetching: true });
    render(<ParticipantList eventId={eventId} isYourEvent={isYourEvent()} />);

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it("shows error state", () => {
    mockState({ isError: true });
    render(<ParticipantList eventId={eventId} isYourEvent={isYourEvent()} />);

    expect(screen.getByText(/some error occured/i)).toBeInTheDocument();
  });

  it("shows empty state when there are no participants", () => {
    mockState({ data: [] });
    render(<ParticipantList eventId={eventId} isYourEvent={isYourEvent()} />);

    expect(screen.getByText(/this events has no participants yet/i)).toBeInTheDocument();
  });

  it("renders the list of participants with their names and notes", () => {
    const participants = [
      { id: "p1", name: "Alice", note: "Guitar", email: "a@test.com", joinedAt: "" },
      { id: "p2", name: "Bob", note: "Drums", email: "b@test.com", joinedAt: "" },
    ];
    mockState({ data: participants });
    render(<ParticipantList eventId={eventId} isYourEvent={isYourEvent()} />);

    expect(screen.getByText(/Alice: Guitar/i)).toBeInTheDocument();
    expect(screen.getByText(/Bob: Drums/i)).toBeInTheDocument();
  });
});
