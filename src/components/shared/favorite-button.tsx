"use client";

import { Star } from "lucide-react";

import { cn } from "@/lib/utils";
import { useWorkspaceStore } from "@/stores/workspace-store";

type FavoriteButtonProps = {
  toolId: string;
  toolName: string;
};

export function FavoriteButton({ toolId, toolName }: FavoriteButtonProps) {
  const isFavorite = useWorkspaceStore((state) =>
    state.favoriteIds.includes(toolId),
  );

  const toggleFavorite = useWorkspaceStore((state) => state.toggleFavorite);

  const label = isFavorite
    ? `Remove ${toolName} from favorites`
    : `Add ${toolName} to favorites`;

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(toolId)}
      aria-label={`Favorite ${toolName}`}
      aria-pressed={isFavorite}
      title={label}
      className={cn(
        "flex size-8 items-center justify-center rounded-md transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring",
        isFavorite
          ? "text-amber-500"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      <Star className={cn("size-4", isFavorite && "fill-current")} />
    </button>
  );
}
