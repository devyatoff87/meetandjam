"use client";

import { ChangeEvent, useState } from "react";
import { categories, filterNames } from "../constants";
import { useRouter, useSearchParams } from "next/navigation";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatLocalDate, shiftDate, toDatetimeLocal, validateTodayOrFuture } from "@/lib/utils";

export default function EventsFilter() {
  const params = useSearchParams();
  const router = useRouter();

  const today = new Date();
  const defaultFrom = formatLocalDate(today);
  const defaultTo = formatLocalDate(shiftDate(today, 1, "months"));

  const [search, setSearch] = useState(params.get("search") || "");
  const [location, setLocation] = useState(params.get("location") || "");
  const [dateFrom, setDateFrom] = useState(params.get("date-from") || defaultFrom);
  const [dateTo, setDateTo] = useState(params.get("date-to") || defaultTo);
  const [category, setCategory] = useState(params.get("category") || "jam");
  const [error, setError] = useState({
    show: false,
    message: "",
  });

  function filterHandle(e: ChangeEvent<HTMLFormElement>) {
    e.preventDefault();
    const val = e.target.value;

    switch (e.target.name) {
      case filterNames.search:
        setSearch(val);
        break;
      case filterNames.location:
        setLocation(val);
        break;
      case filterNames.dateFrom:
        setDateFrom(val);
        break;
      case filterNames.dateTo:
        setDateTo(val);
        break;
      case filterNames.categories:
        setCategory(val);
        break;
    }
  }

  function buildParams() {
    const nextParams = new URLSearchParams();

    const entries: Record<string, string> = {
      [filterNames.search]: search.trim(),
      [filterNames.location]: location.trim(),
      [filterNames.dateFrom]: dateFrom,
      [filterNames.dateTo]: dateTo,
      [filterNames.categories]: category,
    };

    Object.entries(entries).forEach(([key, value]) => {
      if (value) {
        nextParams.set(key, value);
      } else {
        nextParams.delete(key);
      }
    });
    return nextParams;
  }

  function submitHanlde(e: React.SubmitEvent<HTMLFormElement>): void {
    e.preventDefault();
    try {
      validateTodayOrFuture(dateFrom);
      validateTodayOrFuture(dateTo);
      const queryString = buildParams().toString();
      router.push(queryString ? `?${queryString}` : "?");
      setError({ show: false, message: "" });
    } catch (error: any) {
      setError({
        show: true,
        message: error.message as string,
      });
    }
  }

  return (
    <form className="mb-8 flex gap-4" onChange={filterHandle} onSubmit={submitHanlde}>
      <Field className="max-w-40">
        <FieldLabel htmlFor="search">Search</FieldLabel>
        <Input maxLength={64} placeholder="Search query" type="search" name={filterNames.search} />
      </Field>
      <Field className="max-w-40">
        <FieldLabel htmlFor="location">Location</FieldLabel>
        <Input maxLength={64} placeholder="Location" type="search" name={filterNames.location} />
        <FieldError />
      </Field>
      <Field className="max-w-40">
        <FieldLabel htmlFor="date">Date range</FieldLabel>
        <Input defaultValue={dateFrom} placeholder="Date" type="date" name={filterNames.dateFrom} />
        <Input defaultValue={dateTo} placeholder="Date" type="date" name={filterNames.dateTo} />
        {error && (
          <FieldError
            errors={[
              {
                message: error.message,
              },
            ]}
          />
        )}
      </Field>

      <Field className="max-w-40">
        <FieldLabel htmlFor="category">Category</FieldLabel>
        <select
          name={filterNames.categories}
          className="h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm"
        >
          {categories.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
        <FieldError />
      </Field>
      <Field>
        <FieldLabel className="invisible">Search!</FieldLabel>
        <Button className="max-w-40">Search</Button>
      </Field>
    </form>
  );
}
