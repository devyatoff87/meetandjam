import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { EventsQuery } from "./api/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const toDatetimeLocal = (iso: string) => {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

export function validateTodayOrFuture(userInput: string) {
  if (!userInput) return;

  const inputDate = new Date(userInput);
  if (Number.isNaN(inputDate.getTime())) {
    throw new Error("Date format is not correct.");
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const startOfInputDay = new Date(inputDate);
  startOfInputDay.setHours(0, 0, 0, 0);

  if (startOfInputDay < today) {
    throw new Error("Dates in the past are not allowed");
  }

  if (startOfInputDay.getTime() > today.getTime() + 100000000000) {
    throw new Error("Remain in range of 3 years");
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

  return qs.toString() ? `?${qs}` : "";
};
