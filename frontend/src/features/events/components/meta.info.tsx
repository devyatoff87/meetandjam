import { Badge } from "@/components/ui/badge";
import { Event } from "../types";
import { categoryColors } from "../constants";
import { cn } from "@/lib/utils";

type MetaInfoProps = {
  event: Event;
  isYourEvent: boolean;
  showIsYourEvent?: boolean;
};

export function MetaInfo({ event, isYourEvent, showIsYourEvent = false }: MetaInfoProps) {
  return (
    <div className="flex gap-2">
      {event.category && (
        <Badge
          variant="outline"
          className={cn(categoryColors[event.category], "hover:bg-opacity-80 text-foreground")}
        >
          {event.category}
        </Badge>
      )}
      {isYourEvent && showIsYourEvent && <Badge variant="secondary">Your event</Badge>}
    </div>
  );
}
