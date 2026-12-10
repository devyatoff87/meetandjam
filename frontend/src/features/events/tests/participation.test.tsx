import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import useParticipants from "../hooks/use.participants";
import useMembership from "../hooks/use.membership.event";
import { ParticipantList } from "../components/participants";
import { mockEventDetails } from "./mocks";
import { Participant } from "../types";

vi.mock("../hooks/use.participants", () => ({
  default: vi.fn(),
}));
vi.mock("../hooks/use.membership.event", () => ({
  default: vi.fn(),
}));

const me = {
  id: "abc1",
  email: "abc1@mail.com",
  name: "Lili",
  createdAt: "2026-12-11",
  updatedAt: "2026-12-11",
};

const event = mockEventDetails;

function mockState({
  participants = [] as Participant[],
  isFetching = false,
  isError = false,
  isJoined = false,
} = {}) {
  vi.mocked(useParticipants).mockReturnValue({
    data: participants,
    isFetching,
    isError,
  } as any);

  vi.mocked(useMembership).mockReturnValue({
    data: { isJoined },
  } as any);
}

describe("ParticipantList", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows loading state", () => {
    mockState({ isFetching: true });
    render(<ParticipantList event={event} me={undefined} isYourEvent={false} />);

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it("shows error state", () => {
    mockState({ isError: true });
    render(<ParticipantList event={event} me={undefined} isYourEvent={false} />);

    expect(screen.getByText(/some error occured/i)).toBeInTheDocument();
  });

  it("renders the list of participants with their names and notes", () => {
    const participants = [
      { id: "p1", name: "Alice", note: "Guitar", email: "a@test.com", joinedAt: "" },
      { id: "p2", name: "Bob", note: "Drums", email: "b@test.com", joinedAt: "" },
    ];
    mockState({ participants });
    render(<ParticipantList event={event} me={undefined} isYourEvent={false} />);

    expect(screen.getByText(/Alice: Guitar/i)).toBeInTheDocument();
    expect(screen.getByText(/Bob: Drums/i)).toBeInTheDocument();
  });

  it("highlights the current user in the list", () => {
    const participants = [
      { id: me.id, name: "Lili", note: "Vocals", email: "abc1@mail.com", joinedAt: "" },
    ];
    mockState({ participants });
    render(<ParticipantList event={event} me={me} isYourEvent={false} />);

    const userName = screen.getByText(/Lili: Vocals/i);
    expect(userName).toHaveClass("font-bold");
  });

  it("does not highlight the current user in the list because I am not the current user", () => {
    const participants = [
      { id: me.id, name: "Lili", note: "Vocals", email: "abc1@mail.com", joinedAt: "" },
    ];
    mockState({ participants });
    render(<ParticipantList event={event} me={undefined} isYourEvent={false} />);

    const userName = screen.getByText(/Lili: Vocals/i);
    expect(userName).not.toHaveClass("font-bold");
  });

  it("shows limit reached message when max participants is hit and user cannot leave", () => {
    const limitedEvent = { ...event, maxParticipants: 1 };
    mockState({
      participants: [{ id: "p1", name: "Alice", note: "Guitar", email: "", joinedAt: "" }],
      isJoined: false,
    });

    render(<ParticipantList event={limitedEvent} me={undefined} isYourEvent={false} />);

    expect(
      screen.getByText(/the limit of participation on this event is reached/i),
    ).toBeInTheDocument();
  });

  it("does not show limit message if user is already joined", () => {
    const limitedEvent = { ...event, maxParticipants: 1 };
    mockState({
      participants: [{ id: me.id, name: "Lili", note: "Keys", email: "", joinedAt: "" }],
      isJoined: true,
    });

    render(<ParticipantList event={limitedEvent} me={me} isYourEvent={false} />);

    expect(
      screen.queryByText(/the limit of participation on this event is reached/i),
    ).not.toBeInTheDocument();
  });
});
