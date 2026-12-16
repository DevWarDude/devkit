import { ArrowUpRight, ShieldCheck, Zap } from "lucide-react";
import { toolGroups, tools } from "@/config/tools";
import { FavoriteButton } from "@/components/shared/favorite-button";
import { WorkspaceShortcuts } from "@/components/shared/workspace-shortcuts";
import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-5 py-10 lg:px-8 lg:py-12">
      <section>
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground">
          <Zap className="size-3.5 text-primary" />
          Built for developers
        </div>

        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Your developer toolkit.
        </h1>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Everything you need. Right where you need it. A collection of everyday
          development utilities designed to run directly in your browser.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Planned tools</p>

          <p className="mt-2 text-3xl font-semibold">{tools.length}</p>

          <p className="mt-2 text-xs text-muted-foreground">
            Across {toolGroups.length} categories
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <ShieldCheck className="mb-3 size-5 text-emerald-500" />

          <p className="font-medium">Privacy first</p>

          <p className="mt-2 text-sm text-muted-foreground">
            Designed to process your data locally. No account required.
          </p>
        </div>
      </section>

      {toolGroups.map((group) => (
        <section key={group.id}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold tracking-tight">
              {group.name}
            </h2>

            <span className="text-xs text-muted-foreground">
              {group.tools.length} tools
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {group.tools.map((tool) => {
              const Icon = tool.icon;

              return (
                <article
                  key={tool.id}
                  className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
                >
                  <div className="mb-5 flex items-start justify-between">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                      <Icon className="size-5" />
                    </div>

                    {tool.href ? (
                      <FavoriteButton toolId={tool.id} toolName={tool.name} />
                    ) : (
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 text-muted-foreground"
                      />
                    )}
                  </div>

                  <h3 className="font-medium">{tool.name}</h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {tool.description}
                  </p>

                  {tool.href ? (
                    <Link
                      href={tool.href}
                      className="mt-4 inline-block text-sm font-medium text-primary hover:underline"
                    >
                      Open tool →
                    </Link>
                  ) : (
                    <span className="mt-4 inline-block text-xs text-muted-foreground">
                      Coming soon
                    </span>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      ))}
      <WorkspaceShortcuts />
    </div>
  );
}
