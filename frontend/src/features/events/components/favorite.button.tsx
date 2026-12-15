import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFavorite } from "../hooks/use.favorite";
import { useAddFavorite } from "../hooks/use.favorite.add";
import { useDeleteFavorite } from "../hooks/use.favorite.delete";
import { useEffect, useState } from "react";

export function FavoriteButton({ eventId }: { eventId: string }) {
  const mutationAdd = useAddFavorite();
  const mutationDelete = useDeleteFavorite();
  const { data, isPending } = useFavorite(eventId);
  const isFavorite = data?.isFavorite ? true : false;
  const [notification, setShowNotification] = useState({
    show: false,
    notification: "",
  });

  useEffect(() => {
    if (mutationAdd.isSuccess)
      setShowNotification({
        show: true,
        notification: "Saved succesfully",
      });

    if (mutationDelete.isSuccess)
      setShowNotification({
        show: true,
        notification: "Removed succesfully",
      });

    setTimeout(() => {
      setShowNotification({
        show: false,
        notification: "",
      });
    }, 5000);
  }, [mutationAdd.isSuccess, mutationDelete.isSuccess]);

  function handleFavorite() {
    isFavorite ? mutationDelete.mutate(eventId) : mutationAdd.mutate(eventId);
  }

  return (
    <div className="relative flex flex-col items-end justify-end">
      <Button
        className={isFavorite === true ? "bg-green-600" : "bg-black"}
        onClick={handleFavorite}
      >
        <Heart />
      </Button>
      <div className="top-4 text-green-600">{notification.notification}</div>
    </div>
  );
}
