"use client";

import { ShieldCheck } from "lucide-react";

import { tools } from "@/config/tools";

import { FavoriteButton } from "./favorite-button";

type ToolHeaderProps = {
  toolId: string;
  title?: string;
  description?: string;
};

export function ToolHeader({ toolId, title, description }: ToolHeaderProps) {
  const tool = tools.find((item) => item.id === toolId);

  if (!tool) {
    throw new Error(`Unknown DevKit tool: ${toolId}`);
  }

  const Icon = tool.icon;

  return (
    <header className="relative isolate overflow-hidden rounded-2xl border border-border bg-card p-5 sm:p-8">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 -z-10 size-72 rounded-full bg-primary/10 blur-3xl"
      />

      {/* Top row */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
          <Icon className="size-7" />
        </div>

        <FavoriteButton toolId={tool.id} toolName={tool.name} />
      </div>

      {/* Tool information */}
      <div className="mt-6">
        <div className="mb-3 flex items-center gap-2">
          <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
            DevKit
          </span>

          <span className="size-1 rounded-full bg-muted-foreground" />

          <span className="text-xs text-muted-foreground">Developer tools</span>
        </div>

        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
          {title ?? tool.name}
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description ?? tool.description}
        </p>
      </div>

      {/* Local processing indicator */}
      <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
        <ShieldCheck className="size-3.5" />
        Runs in your browser
      </div>
    </header>
  );
}
