import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { EventCategory, EventsQuery } from "./api/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function convertToArray(value: unknown) {
  let valueToLog: Array<unknown> = [];
  if (Array.isArray(value)) {
    valueToLog = value;
  } else if (value instanceof Map || value instanceof URLSearchParams) {
    valueToLog = Array.from(value.entries());
  } else if (value instanceof Set) {
    valueToLog = Array.from(value.values());
  } else if (typeof value === "object" && value !== null) {
    valueToLog = Object.entries(value);
  } else valueToLog.push([value]);
  return valueToLog;
}

export function logAnything(arr: Array<any>) {
  arr.forEach(([k, v]: any) => {
    if (!v) {
      console.log(k);
      return;
    }
    console.log(k + ": " + v);
  });
}

type DateUnit = "years" | "months" | "days";

const pad2 = (n: number) => String(n).padStart(2, "0");

function startOfDay(date: Date): Date {
  const copy = new Date(date.getTime());
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function parseInputDate(input: Date | string | number): Date {
  if (input instanceof Date) {
    return new Date(input.getTime());
  }

  if (typeof input === "string") {
    const ymdMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(input.trim());
    if (ymdMatch) {
      const year = Number(ymdMatch[1]);
      const month = Number(ymdMatch[2]);
      const day = Number(ymdMatch[3]);
      return new Date(year, month - 1, day);
    }
  }

  return new Date(input);
}

function shiftCalendarMonth(date: Date, totalMonthsToAdd: number): Date {
  const result = new Date(date.getTime());
  const originalDay = result.getDate();
  const targetMonthIndex = result.getMonth() + totalMonthsToAdd;

  result.setDate(1);
  result.setMonth(targetMonthIndex);

  const lastDayOfMonth = new Date(result.getFullYear(), result.getMonth() + 1, 0).getDate();

  result.setDate(Math.min(originalDay, lastDayOfMonth));
  return result;
}

export function shiftDate(
  input: Date | string | number,
  amount: number,
  unit: DateUnit = "days",
): Date {
  const date = parseInputDate(input);

  if (Number.isNaN(date.getTime())) {
    throw new Error("Некорректная дата");
  }

  switch (unit) {
    case "years":
      return shiftCalendarMonth(date, amount * 12);
    case "months":
      return shiftCalendarMonth(date, amount);
    case "days": {
      const next = new Date(date.getTime());
      next.setDate(next.getDate() + amount);
      return next;
    }
  }
}

export function formatLocalDateWithOrder(
  date: Date,
  order: "YMD" | "DMY" | "MDY" = "YMD",
  separator = "-",
): string {
  const yyyy = String(date.getFullYear());
  const mm = pad2(date.getMonth() + 1);
  const dd = pad2(date.getDate());

  switch (order) {
    case "DMY":
      return [dd, mm, yyyy].join(separator);
    case "MDY":
      return [mm, dd, yyyy].join(separator);
    case "YMD":
    default:
      return [yyyy, mm, dd].join(separator);
  }
}
export function toDatetimeLocal(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) {
    throw new Error("Date format is not correct.");
  }
  return `${formatLocalDateWithOrder(d)}T${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

export function validateTodayOrFuture(userInput: string, maxYearsAhead = 3) {
  if (!userInput) return;

  const inputDate = parseInputDate(userInput);
  if (Number.isNaN(inputDate.getTime())) {
    throw new Error("Date format is not correct.");
  }

  const todayStart = startOfDay(new Date());
  const inputStart = startOfDay(inputDate);

  if (inputStart < todayStart) {
    throw new Error("Dates in the past are not allowed");
  }

  const maxAllowedStart = startOfDay(shiftDate(todayStart, maxYearsAhead, "years"));
  if (inputStart > maxAllowedStart) {
    throw new Error(`Remain in range of ${maxYearsAhead} years`);
  }
}

export const log = (info: [string, unknown]) => {
  console.log(info[0].toUpperCase() + ": ");
  console.log(info[1]);
  console.log("-------------------------------------------------");
};

export const queryParamsBuilder = (query: EventsQuery = {}) => {
  const qs = new URLSearchParams();
  if (query.page) qs.set("page", String(query.page));
  if (query.limit) qs.set("limit", String(query.limit));
  if (query.search) qs.set("search", query.search);
  if (query.category) qs.set("category", query.category);
  if (query.city) qs.set("city", query.city);
  if (query.dateFrom) qs.set("dateFrom", query.dateFrom);
  if (query.dateTo) qs.set("dateTo", query.dateTo);

  return qs.toString() ? `?${qs}` : "";
};

type TitleParams = {
  search?: string;
  city?: string;
  category?: EventCategory | string;
  dateFrom?: string;
  dateTo?: string;
};

const getDMYString = (dateString: string) => {
  return formatLocalDateWithOrder(parseInputDate(dateString), "DMY", ".");
};

export function getEventsTitle(params: TitleParams): string {
  let title = "All events";
  const filters: string[] = [];

  if (params.search) filters.push(`search: "${params.search}"`);
  if (params.city) filters.push(`in ${params.city}`);
  if (params.category) filters.push(`category: ${params.category}`);

  if (params.dateFrom && params.dateTo) {
    filters.push(`from ${getDMYString(params.dateFrom)} until ${getDMYString(params.dateTo)}`);
  } else if (params.dateFrom) {
    filters.push(`from ${getDMYString(params.dateFrom)}`);
  } else if (params.dateTo) {
    filters.push(`until ${getDMYString(params.dateTo)}`);
  }

  if (filters.length > 0) {
    title = `Events (${filters.join(", ")})`;
  }

  return title;
}
