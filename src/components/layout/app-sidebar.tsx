"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { LayoutDashboard, ShieldCheck } from "lucide-react";

import { toolGroups } from "@/config/tools";
import { cn } from "@/lib/utils";

type AppSidebarProps = {
  collapsed?: boolean;
  onNavigate?: () => void;
};

export function AppSidebar({ collapsed = false, onNavigate }: AppSidebarProps) {
  const pathname = usePathname();

  function normalizePath(path: string) {
    return path.replace(/\/+$/, "") || "/";
  }

  function isActive(href: string) {
    return normalizePath(pathname ?? "/") === normalizePath(href);
  }

  const navigationClass = cn(
    "flex items-center rounded-lg border border-transparent text-sm transition-colors",
    "focus-visible:outline-2 focus-visible:outline-ring",
    collapsed ? "mx-auto size-10 justify-center" : "min-h-10 gap-3 px-3 py-2",
  );

  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      {/* Navigation */}
      <nav
        aria-label="Developer tools navigation"
        className={cn(
          "min-h-0 flex-1 space-y-6 overflow-x-hidden overflow-y-auto py-4",
          collapsed ? "px-2" : "px-3",
        )}
      >
        {/* Dashboard */}
        <div>
          {!collapsed && (
            <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Workspace
            </p>
          )}

          <Link
            href="/"
            onClick={onNavigate}

            aria-label="Dashboard"
            aria-current={isActive("/") ? "page" : undefined}
            title={collapsed ? "Dashboard" : undefined}
            className={cn(
              navigationClass,
              isActive("/")
                ? "border-primary/20 bg-primary/10 font-medium text-primary"
                : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            <LayoutDashboard className="size-[18px] shrink-0" />

            {!collapsed && <span>Dashboard</span>}
          </Link>
        </div>

        {/* Tool categories */}
        {toolGroups.map((group) => (
          <div key={group.id}>
            {collapsed ? (
              <div className="mx-auto mb-3 h-px w-6 bg-border" />
            ) : (
              <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                {group.name}
              </p>
            )}

            <div className="space-y-1">
              {group.tools.map((tool) => {
                const Icon = tool.icon;

                if (!tool.href) {
                  return (
                    <div
                      key={tool.id}
                      aria-disabled="true"
                      title={`${tool.name} — Coming soon`}
                      className={cn(
                        navigationClass,
                        "cursor-not-allowed text-muted-foreground opacity-40",
                      )}
                    >
                      <Icon className="size-[18px] shrink-0" />

                      {!collapsed && (
                        <span className="truncate">{tool.name}</span>
                      )}
                    </div>
                  );
                }

                const active = isActive(tool.href);

                return (
                  <Link
                    key={tool.id}
                    href={tool.href}
                    prefetch={false}
                    onClick={onNavigate}
                    aria-label={tool.name}
                    aria-current={active ? "page" : undefined}
                    title={collapsed ? tool.name : undefined}
                    className={cn(
                      navigationClass,
                      active
                        ? "border-primary/20 bg-primary/10 font-medium text-primary"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground",
                    )}
                  >
                    <Icon
                      className={cn(
                        "size-[18px] shrink-0",
                        active && "text-primary",
                      )}
                    />

                    {!collapsed && (
                      <>
                        <span className="min-w-0 flex-1 truncate">
                          {tool.name}
                        </span>

                        {active && (
                          <span
                            aria-hidden="true"
                            className="size-1.5 shrink-0 rounded-full bg-primary"
                          />
                        )}
                      </>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Sidebar footer */}
      <div
        className={cn(
          "shrink-0 border-t border-border p-3",
          collapsed && "flex justify-center",
        )}
      >
        {collapsed ? (
          <div
            title="Local-first workspace"
            className="flex size-9 items-center justify-center rounded-lg bg-emerald-500/10"
          >
            <ShieldCheck className="size-4 text-emerald-600 dark:text-emerald-400" />
          </div>
        ) : (
          <div className="rounded-lg border border-border bg-muted/30 p-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-emerald-600 dark:text-emerald-400" />

              <span className="text-xs font-medium">Privacy by design</span>
            </div>

            <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
              Tool inputs are processed on your device.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
