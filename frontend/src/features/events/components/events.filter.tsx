"use client";

import { Search, RotateCcw } from "lucide-react";
import { useState } from "react";
import { categories, filterNames } from "../constants";
import { useRouter, useSearchParams } from "next/navigation";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatLocalDateWithOrder, shiftDate, validateTodayOrFuture } from "@/lib/utils";

export default function EventsFilter() {
  const params = useSearchParams();
  const router = useRouter();

  const today = new Date();
  const defaultFrom = formatLocalDateWithOrder(today);
  const defaultTo = formatLocalDateWithOrder(shiftDate(today, 1, "months"));

  const [search, setSearch] = useState(params.get("search") || "");
  const [city, setCity] = useState(params.get("city") || "");
  const [dateFrom, setDateFrom] = useState(params.get("dateFrom") || defaultFrom);
  const [dateTo, setDateTo] = useState(params.get("dateTo") || defaultTo);
  const [category, setCategory] = useState(params.get("category") || "jam");
  const [error, setError] = useState({
    show: false,
    message: "",
  });

  function handleClearFilters() {
    setCity("");
    setCategory("jam");
    setDateFrom(defaultFrom);
    setDateTo(defaultTo);
    setSearch("");
    setError({ show: false, message: "" });
    router.push("?");
  }

  function buildParams() {
    const nextParams = new URLSearchParams();

    const entries: Record<string, string> = {
      [filterNames.search]: search.trim(),
      [filterNames.city]: city.trim(),
      [filterNames.dateFrom]: dateFrom,
      [filterNames.dateTo]: dateTo,
      [filterNames.category]: category,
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
      const queryString = buildParams().toString();
      validateTodayOrFuture(dateFrom);
      validateTodayOrFuture(dateTo);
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
    <div className="mb-4">
      <form onSubmit={submitHanlde} className="mb-8 flex gap-4">
        <Field className="max-w-40">
          <FieldLabel htmlFor="search">Search</FieldLabel>
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            maxLength={64}
            placeholder="Search query"
            type="search"
            name={filterNames.search}
          />
        </Field>
        <Field className="max-w-40">
          <FieldLabel htmlFor="city">city</FieldLabel>
          <Input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            maxLength={64}
            placeholder="city"
            type="search"
            name={filterNames.city}
          />
          <FieldError />
        </Field>
        <Field className="max-w-40">
          <FieldLabel htmlFor="date">Date range</FieldLabel>
          <Input
            onChange={(e) => setDateFrom(e.target.value)}
            value={dateFrom}
            placeholder="Date"
            type="date"
            name={filterNames.dateFrom}
          />
          <Input
            onChange={(e) => setDateTo(e.target.value)}
            value={dateTo}
            placeholder="Date"
            type="date"
            name={filterNames.dateTo}
          />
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
            onChange={(e) => setCategory(e.target.value)}
            name={filterNames.category}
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
          <Button type="submit" className="max-w-40">
            <Search />
            Search
          </Button>
          <Button
            type="button"
            disabled={!search && !city && dateFrom == defaultFrom && dateTo == defaultTo}
            onClick={(e) => {
              handleClearFilters();
            }}
            className="max-w-40"
          >
            <RotateCcw />
            Clear filter
          </Button>
        </Field>
      </form>
      <h2 className="text-2xl">
        Events in category <span className="font-bold">{category}</span> between{" "}
        {formatLocalDateWithOrder(new Date(dateFrom), "DMY", ".")} and{" "}
        {formatLocalDateWithOrder(new Date(dateTo), "DMY", ".")}
      </h2>
    </div>
  );
}
