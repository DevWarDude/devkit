import Link from "next/link";

import {
  ArrowDown,
  ArrowUpRight,
  ShieldCheck,
  Layers3,
  Zap,
  Command,
} from "lucide-react";

import { toolGroups, tools } from "@/config/tools";
import { WorkspaceShortcuts } from "@/components/shared/workspace-shortcuts";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata(
  "/",
  siteConfig.title,
  siteConfig.description,
);
export default function HomePage() {
  const availableTools = tools.filter((tool) => tool.href);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-5 py-10 lg:px-8">
      {/* Welcome section */}
      <section className="relative isolate overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-24 -z-10 size-[420px] rounded-full bg-primary/15 blur-3xl"
        />

        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
          <Zap className="size-3.5" />
          Your developer workspace
        </div>

        <h1 className="mt-6 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
          Everything you need.
          <br />
          <span className="text-primary">Right in your browser.</span>
        </h1>

        <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          A collection of fast, privacy-focused developer utilities. Format,
          convert, generate and debug without leaving your workspace.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#all-tools"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-ring"
          >
            Explore tools
            <ArrowDown className="size-4" />
          </a>

          <div className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
            Quick search
            <kbd className="rounded border border-border bg-background px-2 py-1 font-mono">
              Ctrl / ⌘ + K
            </kbd>
          </div>
        </div>
      </section>

      {/* Workspace statistics */}
      <section
        aria-label="Workspace overview"
        className="grid gap-4 sm:grid-cols-3"
      >
        <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Layers3 className="size-5" />
          </div>

          <div>
            <p className="text-xs text-muted-foreground">Available tools</p>

            <p className="mt-1 text-2xl font-semibold">
              {availableTools.length}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="size-5" />
          </div>

          <div>
            <p className="text-xs text-muted-foreground">Processing</p>

            <p className="mt-1 text-lg font-semibold">Local-first</p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
            <Command className="size-5" />
          </div>

          <div>
            <p className="text-xs text-muted-foreground">Access</p>

            <p className="mt-1 text-lg font-semibold">No account required</p>
          </div>
        </div>
      </section>

      {/* Favorites and recently used tools */}
      <WorkspaceShortcuts />

      {/* All developer tools */}
      <section id="all-tools" className="scroll-mt-24 space-y-8">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            All developer tools
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Find the right utility for your workflow.
          </p>
        </div>

        {toolGroups.map((group) => (
          <section key={group.id} className="space-y-4">
            <div className="flex items-center gap-3">
              <h3 className="text-sm font-semibold">{group.name}</h3>

              <span className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                {group.tools.length}
              </span>

              <div className="h-px flex-1 bg-border" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {group.tools.map((tool) => {
                const Icon = tool.icon;

                const content = (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex size-11 items-center justify-center rounded-xl border border-border bg-background text-primary transition-colors group-hover:border-primary/30 group-hover:bg-primary/10">
                        <Icon className="size-5" />
                      </div>

                      {tool.href && (
                        <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-primary" />
                      )}
                    </div>

                    <h4 className="mt-5 font-semibold">{tool.name}</h4>

                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {tool.description}
                    </p>
                  </>
                );

                if (!tool.href) {
                  return (
                    <div
                      key={tool.id}
                      className="rounded-xl border border-border bg-card p-5 opacity-60"
                    >
                      {content}

                      <p className="mt-3 text-xs text-muted-foreground">
                        Coming soon
                      </p>
                    </div>
                  );
                }

                return (
                  <Link
                    key={tool.id}
                    href={tool.href}
                    prefetch={false}
                    className="group block rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-accent/30 focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    {content}
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </section>

      {/* Privacy information */}
      <section className="flex items-start gap-4 rounded-xl border border-border bg-muted/20 p-5">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-emerald-600 dark:text-emerald-400" />

        <div>
          <h2 className="text-sm font-semibold">Your data stays yours.</h2>

          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            DevKit processes tool inputs locally in your browser. Workspace
            preferences are saved locally so you can quickly return to your
            favorite tools.
          </p>
        </div>
      </section>
    </div>
  );
}
