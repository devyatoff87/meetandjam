"use client";
import { Search, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { categories, filterNames } from "../constants";
import { useRouter, useSearchParams } from "next/navigation";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatLocalDateWithOrder, shiftDate, validateTodayOrFuture } from "@/lib/utils";
export default function EventsFilter() {
  const params = useSearchParams();
  const router = useRouter();
  const [{ defaultFrom, defaultTo }] = useState(() => {
    const now = new Date();
    return {
      defaultFrom: formatLocalDateWithOrder(now),
      defaultTo: formatLocalDateWithOrder(shiftDate(now, 1, "months")),
    };
  });
  const [search, setSearch] = useState(params.get("search") || "");
  const [city, setCity] = useState(params.get("city") || "");

  const [dateFrom, setDateFrom] = useState(params.get("dateFrom") || defaultFrom);
  const [dateTo, setDateTo] = useState(params.get("dateTo") || defaultTo);
  const [category, setCategory] = useState(params.get("category") || "all");
  const [error, setError] = useState({
    show: false,
    message: "",
  });

  function getEntries() {
    const entries: Record<string, string> = {
      [filterNames.search]: search.trim(),
      [filterNames.city]: city.trim(),
      [filterNames.dateFrom]: dateFrom,
      [filterNames.dateTo]: dateTo,
      [filterNames.category]: category === "all" ? "" : category,
    };
    return entries;
  }

  function buildParams() {
    const nextParams = new URLSearchParams();
    const entries = getEntries();
    Object.entries(entries).forEach(([key, value]) => {
      if (value) {
        nextParams.set(key, value);
      } else {
        nextParams.delete(key);
      }
    });
    return nextParams;
  }

  useEffect(() => {
    setSearch(params.get(filterNames.search) || "");
    setCity(params.get(filterNames.city) || "");
    setDateFrom(params.get(filterNames.dateFrom) || defaultFrom);
    setDateTo(params.get(filterNames.dateTo) || defaultTo);
    setCategory(params.get(filterNames.category) || "all");
  }, [params, defaultFrom, defaultTo]);

  function handleClearFilters() {
    setCity("");
    setCategory("all");
    setDateFrom(defaultFrom);
    setDateTo(defaultTo);
    setSearch("");
    setError({ show: false, message: "" });
    router.push("?");
  }

  function submitHandle(e: React.FormEvent<HTMLFormElement>): void {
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
    <div className="mb-4">
      <form onSubmit={submitHandle} className="mb-8 flex gap-4">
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
          <FieldLabel htmlFor="city">City</FieldLabel>
          <Input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            maxLength={64}
            placeholder="City"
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
          {error.show && (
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
            onChange={(e) => {
              setCategory(e.target.value);
            }}
            value={category}
            name={filterNames.category}
            className="h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm"
          >
            {categories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
            <option value="all">All events</option>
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
            disabled={
              !search &&
              !city &&
              dateFrom === defaultFrom &&
              dateTo === defaultTo &&
              category === "all"
            }
            onClick={handleClearFilters}
            className="max-w-40"
          >
            <RotateCcw />
            Clear filter
          </Button>
        </Field>
      </form>
    </div>
  );
}
