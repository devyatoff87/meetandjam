import { Badge } from "@/components/ui/badge";
import { Event } from "../types";
import { categoryColors } from "../constants";
import { cn } from "@/lib/utils";

export function MetaInfo({ event, isYourEvent }: { event: Event; isYourEvent: boolean }) {
  return (
    <>
      {event.category && (
        <Badge
          variant="outline"
          className={cn(categoryColors[event.category], "hover:bg-opacity-80 text-foreground")}
        >
          {event.category}
        </Badge>
      )}
      {isYourEvent && <Badge variant="secondary">Your event</Badge>}
    </>
  );
}
