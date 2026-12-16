"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid } from "lucide-react";

import { toolGroups } from "@/config/tools";
import { cn } from "@/lib/utils";

type AppSidebarProps = {
  collapsed?: boolean;
  onNavigate?: () => void;
};

export function AppSidebar({ collapsed = false, onNavigate }: AppSidebarProps) {
  const pathname = usePathname();

  function isActive(href: string) {
    const normalize = (path: string) => path.replace(/\/+$/, "") || "/";

    return normalize(pathname) === normalize(href);
  }

  function itemClassName(active: boolean) {
    return cn(
      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
      collapsed && "justify-center px-0",
      active
        ? "bg-accent font-medium text-accent-foreground"
        : "text-muted-foreground hover:bg-muted hover:text-foreground",
    );
  }

  return (
    <nav
      aria-label="Main navigation"
      className={cn(
        "min-h-0 flex-1 space-y-6 overflow-y-auto",
        collapsed ? "p-2" : "p-4",
      )}
    >
      <Link
        href="/"
        onClick={onNavigate}
        title={collapsed ? "Overview" : undefined}
        aria-current={isActive("/") ? "page" : undefined}
        className={itemClassName(isActive("/"))}
      >
        <LayoutGrid className="size-4 shrink-0" />

        <span className={cn(collapsed && "sr-only")}>Overview</span>
      </Link>

      {toolGroups.map((group) => (
        <div key={group.id}>
          <h2
            className={cn(
              "mb-2 px-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground",
              collapsed && "sr-only",
            )}
          >
            {group.name}
          </h2>

          <div className="space-y-1">
            {group.tools.map((tool) => {
              const Icon = tool.icon;

              if (!tool.href) {
                return (
                  <div
                    key={tool.id}
                    title={`${tool.name} — Coming soon`}
                    className={cn(
                      "flex cursor-default items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground opacity-50",
                      collapsed && "justify-center px-0",
                    )}
                  >
                    <Icon className="size-4 shrink-0" />

                    <span className={cn(collapsed && "sr-only")}>
                      {tool.name}
                    </span>

                    <span className="sr-only">Coming soon</span>
                  </div>
                );
              }

              const active = isActive(tool.href);

              return (
                <Link
                  key={tool.id}
                  href={tool.href}
                  onClick={onNavigate}
                  title={collapsed ? tool.name : undefined}
                  aria-current={active ? "page" : undefined}
                  className={itemClassName(active)}
                >
                  <Icon className="size-4 shrink-0" />

                  <span className={cn(collapsed && "sr-only")}>
                    {tool.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
