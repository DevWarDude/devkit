import type { ReactNode } from "react";
import Link from "next/link";
import { LayoutGrid, ShieldCheck } from "lucide-react";

import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { toolGroups } from "@/config/tools";
import { CommandPalette } from "@/components/shared/command-palette";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh flex-col border-r border-sidebar-border bg-sidebar lg:flex">
        <div className="flex h-18 items-center border-b border-sidebar-border px-5">
          <Logo />
        </div>

        <nav
          aria-label="Main navigation"
          className="flex-1 space-y-7 overflow-y-auto p-4"
        >
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg bg-accent px-3 py-2.5 text-sm font-medium text-accent-foreground"
          >
            <LayoutGrid className="size-4" />
            Overview
          </Link>

          {toolGroups.map((group) => (
            <div key={group.id}>
              <h2 className="mb-2 px-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                {group.name}
              </h2>

              <div className="space-y-1">
                {group.tools.map((tool) => {
                  const Icon = tool.icon;

                  if (tool.href) {
                    return (
                      <Link
                        key={tool.id}
                        href={tool.href}
                        className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                      >
                        <Icon className="size-4 shrink-0" />
                        <span>{tool.name}</span>
                      </Link>
                    );
                  }

                  return (
                    <div
                      key={tool.id}
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground"
                    >
                      <Icon className="size-4 shrink-0" />
                      <span>{tool.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-sidebar-border p-5">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="size-4 text-emerald-500" />
            Privacy-first by design
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-20 flex h-18 items-center justify-between border-b border-border bg-background/90 px-5 backdrop-blur lg:px-8">
          <div className="lg:hidden">
            <Logo />
          </div>

          <div className="hidden text-sm font-medium lg:block">
            Developer workspace
          </div>

          <div className="flex items-center gap-3">
            <CommandPalette />
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-4 text-xs text-muted-foreground lg:px-8">
          <span>DevKit — Less switching. More building.</span>

          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-emerald-500" />
            Local-first architecture
          </span>
        </footer>
      </div>
    </div>
  );
}
