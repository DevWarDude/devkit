"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

import {
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
  Terminal,
} from "lucide-react";

import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { CommandPalette } from "@/components/shared/command-palette";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { tools } from "@/config/tools";
import { cn } from "@/lib/utils";

import { AppSidebar } from "./app-sidebar";
import { MobileNavigation } from "./mobile-navigation";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const collapsed = useWorkspaceStore((state) => state.sidebarCollapsed);

  const toggleSidebar = useWorkspaceStore((state) => state.toggleSidebar);

  const pathname = usePathname();

  useEffect(() => {
    let active = true;

    async function syncWorkspace() {
      if (!useWorkspaceStore.persist.hasHydrated()) {
        await useWorkspaceStore.persist.rehydrate();
      }

      if (!active || !pathname) return;

      const normalize = (path: string) => path.replace(/\/+$/, "") || "/";

      const currentTool = tools.find(
        (tool) => tool.href && normalize(tool.href) === normalize(pathname),
      );

      if (currentTool) {
        useWorkspaceStore.getState().recordVisit(currentTool.id);
      }
    }

    void syncWorkspace();

    return () => {
      active = false;
    };
  }, [pathname]);

  const SidebarIcon = collapsed ? PanelLeftOpen : PanelLeftClose;

  return (
    <div
      className={cn(
        "min-h-dvh lg:grid",
        collapsed
          ? "lg:grid-cols-[64px_minmax(0,1fr)]"
          : "lg:grid-cols-[248px_minmax(0,1fr)]",
      )}
    >
      <a
        href="#main-content"
        className="sr-only z-[100] rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to main content
      </a>
      {/* Desktop sidebar */}
      <aside
        id="desktop-sidebar"
        className="sticky top-0 hidden h-dvh flex-col border-r border-sidebar-border bg-sidebar lg:flex"
      >
        <div
          className={cn(
            "flex h-18 shrink-0 items-center border-b border-sidebar-border",
            collapsed ? "justify-center" : "px-5",
          )}
        >
          {collapsed ? (
            <Link
              href="/"
              aria-label="DevKit overview"
              className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground"
            >
              <Terminal className="size-5" />
            </Link>
          ) : (
            <Logo />
          )}
        </div>

        <AppSidebar collapsed={collapsed} />

        <div
          className={cn(
            "flex items-center gap-2 border-t border-sidebar-border p-5 text-xs text-muted-foreground",
            collapsed && "justify-center px-0",
          )}
          title="Privacy-first by design"
        >
          <ShieldCheck className="size-4 shrink-0 text-emerald-500" />

          <span className={cn(collapsed && "sr-only")}>
            Privacy-first by design
          </span>
        </div>
      </aside>

      {/* Main application */}
      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-20 flex h-18 items-center justify-between gap-3 border-b border-border bg-background/90 px-4 backdrop-blur lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <MobileNavigation />

            <Link
              href="/"
              className="text-base font-semibold tracking-tight lg:hidden"
            >
              DevKit
            </Link>

            <button
              type="button"
              onClick={toggleSidebar}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-expanded={!collapsed}
              aria-controls="desktop-sidebar"
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="hidden size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring lg:flex"
            >
              <SidebarIcon className="size-4" />
            </button>

            <span className="hidden text-sm font-medium lg:block">
              Developer workspace
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <CommandPalette />
            <ThemeToggle />
          </div>
        </header>

        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1">
          {children}
        </main>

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
