import type { z } from "zod";
import type { eventSchema } from "../event.schema";
import { Event } from "../types";

type EventInput = z.input<typeof eventSchema>;

export const mockEventsSimple = {
  full: {
    title: "Jazz evening in the center",
    description: "Live jazz with local musicians. Cozy atmosphere.",
    address: "Bergmannstr. 10",
    startsAt: "2026-09-20T19:00",
    category: "jam",
    city: "Berlin",
    note: "Abc",
  },
  noTitle: {
    title: "",
    description: "Live jazz with local musicians. Cozy atmosphere.",
    address: "Bergmannstr. 10",
    startsAt: "2026-09-20T19:00",
    category: "jam",
    city: "Berlin",
    note: "Abc",
  },
  noDescription: {
    title: "Jazz evening in the center",
    description: "",
    address: "Bergmannstr. 10",
    startsAt: "2026-09-20T19:00",
    category: "jam",
    city: "Berlin",
    note: "Abc",
  },
  noAddress: {
    title: "Jazz evening in the center",
    description: "Live jazz with local musicians. Cozy atmosphere.",
    address: "",
    startsAt: "2026-09-20T19:00",
    category: "jam",
    city: "Berlin",
    note: "Abc",
  },
  noDate: {
    title: "Jazz evening in the center",
    description: "Live jazz with local musicians. Cozy atmosphere.",
    address: "Bergmannstr. 10",
    startsAt: "",
    category: "jam",
    city: "Berlin",
    note: "Abc",
  },
  noCity: {
    title: "Jazz evening in the center",
    description: "Live jazz with local musicians. Cozy atmosphere.",
    address: "Bergmannstr. 10",
    startsAt: "",
    category: "jam",
    city: "Berlin",
    note: "Abc",
  },
} satisfies Record<string, EventInput>;

export const mockEventsDumb = {
  titleToShort: {
    title: "Jazz e",
    description: "Live jazz with local musicians. Cozy atmosphere.",
    address: "Bergmannstr. 10",
    startsAt: "2026-09-20T19:00",
    category: "jam",
    city: "Berlin",
    note: "Abc",
  },
  titleToLong: {
    title:
      "Jazz evening in the center Jazz evening in the center Jazz evening in the center Jazz evening in the center Jazz evening in the center",
    description: "Live jazz with local musicians. Cozy atmosphere.",
    address: "Bergmannstr. 10",
    startsAt: "2026-09-20T19:00",
    category: "jam",
    city: "Berlin",
    note: "Abc",
  },
  descriptionToShort: {
    title: "Jazz evening in the center",
    description: "Live ja",
    address: "Bergmannstr. 10",
    startsAt: "2026-09-20T19:00",
    category: "jam",
    city: "Berlin",
    note: "Abc",
  },
  descriptionToLong: {
    title: "Jazz evening in the center",
    description:
      "Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere.Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere.Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere. Live jazz with local musicians. Cozy atmosphere.",
    address: "Bergmannstr. 10",
    startsAt: "2026-09-20T19:00",
    category: "jam",
    city: "Berlin",
    note: "Abc",
  },

  addressToShort: {
    title: "Jazz evening in the center",
    description: "Live jazz with local musicians. Cozy atmosphere.",
    address: "Bergma",
    startsAt: "2026-09-20T19:00",
    category: "jam",
    city: "Berlin",
    note: "Abc",
  },
  addressToLong: {
    title: "Jazz evening in the center",
    description: "Live jazz with local musicians. Cozy atmosphere.",
    address:
      "Bergma Bergmannstr. 10 Bergmannstr. 10 Bergmannstr. 10 Bergmannstr. 10 Bergma Bergmannstr. 10 Bergmannstr. 10 Bergmannstr. 10 Bergmannstr. 10",
    startsAt: "2026-09-20T19:00",
    category: "jam",
    city: "Berlin",
    note: "Abc",
  },
  cityToLong: {
    title: "Jazz evening in the center",
    description: "Live jazz with local musicians. Cozy atmosphere.",
    address: "Bergmannstr. 10",
    startsAt: "2026-09-20T19:00",
    category: "jam",
    city: "BerlinnnnnnnnnnnnnnnnnnnnnnnnnBerlinnnnnnnnnnnnnnnnnnnnnnnnnBerlinnnnnnnnnnnnnnnnnnnnnnnnn",
    note: "Abc",
  },
  cityToShort: {
    title: "Jazz evening in the center",
    description: "Live jazz with local musicians. Cozy atmosphere.",
    address: "Bergmannstr. 10",
    startsAt: "2026-09-20T19:00",
    category: "jam",
    city: "A",
    note: "Abc",
  },
} satisfies Record<string, EventInput>;

export const mockEventDetails: Event = {
  id: "event-123",
  ownerId: "user-owner-123",
  title: "Jazz evening in the center",
  description: "Live jazz with local musicians. Cozy atmosphere.",
  address: "Bergmannstr. 10",
  startsAt: "2026-09-20T19:00:00.000Z",
  category: "jam",
  city: "Berlin",
  maxParticipants: 20,
  contactInfo: "tg: @jazz_lover",
  entryPrice: 15,
  isDonationBased: false,
  donationInfo: null,
  createdAt: "2026-09-01T10:00:00.000Z",
  updatedAt: "2026-09-01T10:00:00.000Z",
};
