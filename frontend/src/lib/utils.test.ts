import { getEventsTitle, toDatetimeLocal } from "./utils";

describe("toDatetimeLocal", () => {
  it("converts UTC ISO to datetime-local in UTC timezone", () => {
    expect(toDatetimeLocal("2024-03-10T02:30:00.000Z")).toBe("2024-03-10T02:30");
  });

  it("pads month, day, hour and minute with leading zero", () => {
    const iso = new Date(2024, 0, 5, 4, 7).toISOString();
    expect(toDatetimeLocal(iso)).toBe("2024-01-05T04:07");
  });

  it("handles midnight", () => {
    const iso = new Date(2024, 5, 15, 0, 0).toISOString();
    expect(toDatetimeLocal(iso)).toBe("2024-06-15T00:00");
  });

  it("handles end of day", () => {
    const iso = new Date(2024, 5, 15, 23, 59).toISOString();
    expect(toDatetimeLocal(iso)).toBe("2024-06-15T23:59");
  });
});

describe("getEventsTitle", () => {
  it("returns 'All events' when no filters are applied", () => {
    expect(getEventsTitle({})).toBe("All events");
  });

  it("includes search query", () => {
    expect(getEventsTitle({ search: "jazz" })).toBe('Events (search: "jazz")');
  });

  it("includes city", () => {
    expect(getEventsTitle({ city: "Berlin" })).toBe("Events (in Berlin)");
  });

  it("includes category", () => {
    expect(getEventsTitle({ category: "jam" })).toBe("Events (category: jam)");
  });

  it("combines multiple filters in order", () => {
    const title = getEventsTitle({
      search: "jazz",
      city: "Berlin",
      category: "jam",
    });
    expect(title).toBe('Events (search: "jazz", in Berlin, category: jam)');
  });

  it("handles date range correctly", () => {
    const title = getEventsTitle({
      dateFrom: "2026-12-01",
      dateTo: "2026-12-31",
    });
    expect(title).toBe("Events (from 01.12.2026 until 31.12.2026)");
  });

  it("handles only dateFrom", () => {
    const title = getEventsTitle({ dateFrom: "2026-12-01" });
    expect(title).toBe("Events (from 01.12.2026)");
  });

  it("handles only dateTo", () => {
    const title = getEventsTitle({ dateTo: "2026-12-31" });
    expect(title).toBe("Events (until 31.12.2026)");
  });
});
