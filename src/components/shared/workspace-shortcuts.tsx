"use client";

import Link from "next/link";
import { Star, History, ArrowRight } from "lucide-react";

import { tools } from "@/config/tools";
import { useWorkspaceStore } from "@/stores/workspace-store";

function ToolLinks({ ids }: { ids: string[] }) {
  return (
    <div className="space-y-1">
      {ids.map((id) => {
        const tool = tools.find((item) => item.id === id);

        if (!tool?.href) return null;

        const Icon = tool.icon;

        return (
          <Link
            key={tool.id}
            href={tool.href}
            prefetch={false}
            className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-muted"
          >
            <Icon className="size-4 shrink-0 text-muted-foreground" />

            <span className="flex-1">{tool.name}</span>

            <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        );
      })}
    </div>
  );
}

export function WorkspaceShortcuts() {
  const favoriteIds = useWorkspaceStore((state) => state.favoriteIds);

  const recentIds = useWorkspaceStore((state) => state.recentIds);

  const clearRecent = useWorkspaceStore((state) => state.clearRecent);

  return (
    <section className="grid gap-4 lg:grid-cols-2">
      {/* Favorites */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="mb-4 flex items-center gap-2">
          <Star className="size-4 text-amber-500" />

          <h2 className="font-medium">Favorites</h2>

          <span className="ml-auto text-xs text-muted-foreground">
            {favoriteIds.length}
          </span>
        </div>

        {favoriteIds.length > 0 ? (
          <ToolLinks ids={favoriteIds} />
        ) : (
          <div className="rounded-lg border border-dashed border-border px-4 py-8 text-center">
            <Star className="mx-auto mb-3 size-6 text-muted-foreground" />

            <p className="text-sm font-medium">No favorites yet</p>

            <p className="mt-1 text-xs text-muted-foreground">
              Star a tool to keep it within reach.
            </p>
          </div>
        )}
      </div>

      {/* Recent tools */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="mb-4 flex items-center gap-2">
          <History className="size-4 text-primary" />

          <h2 className="font-medium">Recently opened</h2>

          {recentIds.length > 0 && (
            <button
              type="button"
              onClick={clearRecent}
              className="ml-auto text-xs text-muted-foreground hover:text-foreground"
            >
              Clear history
            </button>
          )}
        </div>

        {recentIds.length > 0 ? (
          <ToolLinks ids={recentIds} />
        ) : (
          <div className="rounded-lg border border-dashed border-border px-4 py-8 text-center">
            <History className="mx-auto mb-3 size-6 text-muted-foreground" />

            <p className="text-sm font-medium">No recent tools</p>

            <p className="mt-1 text-xs text-muted-foreground">
              Your recently opened tools will appear here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
