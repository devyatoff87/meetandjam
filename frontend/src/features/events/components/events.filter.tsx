"use client";

import { ChangeEvent, useState } from "react";
import { categories, filterNames } from "../constants";
import { useRouter, useSearchParams } from "next/navigation";

export default function EventsFilter() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [date, setDate] = useState(searchParams.get("date") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "jam");
  const [error, setError] = useState({ show: false, msg: "" });

  function validateTodayOrFuture(userInput: string) {
    const inputDate = new Date(userInput);

    if (Number.isNaN(inputDate.getTime())) {
      throw new Error("Некорректный формат даты");
    }

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const startOfInputDay = new Date(
      inputDate.getFullYear(),
      inputDate.getMonth(),
      inputDate.getDate(),
    );

    if (startOfInputDay.getTime() < startOfToday.getTime()) {
      setError({
        show: true,
        msg: "The date is not correct",
      });
    }

    return inputDate;
  }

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
      case filterNames.date:
        setDate(val);
        break;
      case filterNames.categories:
        setCategory(val);
        break;
    }
  }

  function submitHanlde(e: React.SubmitEvent<HTMLFormElement>): void {
    e.preventDefault();
    validateTodayOrFuture(date);
  }

  return (
    <div>
      <form onChange={filterHandle} onSubmit={submitHanlde}>
        <input placeholder="Search query" type="search" name={filterNames.search} />
        <input placeholder="Location" type="search" name={filterNames.location} />
        <input placeholder="Date" type="date" name={filterNames.date} />
        {error.show && error.msg}
        <select name={filterNames.categories}>
          {categories.map((c, i) => {
            return <option key={i}>{c.label}</option>;
          })}
        </select>
        <button>Search</button>
      </form>
    </div>
  );
}
