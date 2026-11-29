import { categories } from "../constants";

export default function EventsFilter() {
  return (
    <div>
      <form action="">
        <input placeholder="Search query" type="search" name="event-search" id="event-search" />
        <input placeholder="Location" type="search" name="locaction-search" id="locaction-search" />
        <input placeholder="Date" type="date" name="date-search" id="date-search" />
        <select>
          {categories.map((c) => {
            return <option>{c.label}</option>;
          })}
        </select>
        <button>Search</button>
      </form>
    </div>
  );
}
