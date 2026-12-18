import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFavorite } from "../hooks/use.favorite";
import { useAddFavorite } from "../hooks/use.favorite.add";
import { useDeleteFavorite } from "../hooks/use.favorite.delete";
import { useMe } from "../../auth/hooks/use.me";
import { useRouter } from "next/navigation";

export function FavoriteButton({ eventId }: { eventId: string }) {
  const mutationAdd = useAddFavorite();
  const mutationDelete = useDeleteFavorite();
  const { data, isPending } = useFavorite(eventId);
  const isFavorite = data?.isFavorite ? true : false;
  const { data: me, isLoading: isMeLoading } = useMe();
  const router = useRouter();

  function handleFavorite(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();
    if (!me) {
      router.push("/login/");
    }

    isFavorite ? mutationDelete.mutate(eventId) : mutationAdd.mutate(eventId);
  }

  return (
    <div className="relative flex flex-col items-end justify-end">
      <Button
        size="lg"
        variant="ghost"
        onClick={handleFavorite}
        disabled={mutationDelete.isPending || mutationAdd.isPending}
      >
        <Heart className={isFavorite ? "fill-green-700 stroke-green-700" : "stroke-gray-300"} />
      </Button>
    </div>
  );
}
