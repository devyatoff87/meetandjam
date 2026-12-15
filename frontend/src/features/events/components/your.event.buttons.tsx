import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useDeleteEvent } from "../hooks/use.delete.event";
import { Edit, Trash } from "lucide-react";
import { Event } from "../types";

export function YourEventButtons({ event }: { event: Event }) {
  const mutation = useDeleteEvent();
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button size={"lg"} className="w-full sm:w-[200px]" asChild>
        <Link href={`/events/update/${event.id}`}>
          Update <Edit />
        </Link>
      </Button>
      <Button
        size={"lg"}
        className="w-full sm:w-[200px]"
        disabled={mutation.isPending}
        onClick={() => {
          mutation.mutate(event.id);
        }}
      >
        {mutation.isPending ? "Deleting..." : "Delete"} <Trash />
      </Button>
    </div>
  );
}
