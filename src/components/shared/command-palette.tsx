"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Search, LayoutGrid, Moon, Sun, Monitor } from "lucide-react";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";

import { toolGroups } from "@/config/tools";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { setTheme } = useTheme();

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.key.toLowerCase() === "k" &&
        (event.metaKey || event.ctrlKey) &&
        !event.altKey &&
        !event.shiftKey
      ) {
        event.preventDefault();
        event.stopPropagation();

        if (!event.repeat) {
          setOpen((previous) => !previous);
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown, true);

    return () => {
      window.removeEventListener("keydown", handleKeyDown, true);
    };
  }, []);

  function navigate(href: string) {
    setOpen(false);
    router.push(href);
  }

  function changeTheme(theme: "light" | "dark" | "system") {
    setTheme(theme);
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search tools"
        aria-keyshortcuts="Control+K Meta+K"
        className="flex h-9 items-center gap-3 rounded-lg border border-border bg-card px-3 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring md:w-64"
      >
        <Search className="size-4 shrink-0" />

        <span className="hidden flex-1 text-left md:block">
          Search tools...
        </span>

        <kbd className="hidden rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] md:inline-flex">
          Ctrl K
        </kbd>
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search tools and commands..." />

        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>

          <CommandGroup heading="Navigation">
            <CommandItem
              value="overview home dashboard"
              onSelect={() => navigate("/")}
            >
              <LayoutGrid className="size-4" />
              <span>Overview</span>
            </CommandItem>
          </CommandGroup>

          {toolGroups.map((group) => {
            const availableTools = group.tools.filter((tool) => tool.href);

            if (availableTools.length === 0) {
              return null;
            }

            return (
              <CommandGroup key={group.id} heading={group.name}>
                {availableTools.map((tool) => {
                  const Icon = tool.icon;

                  return (
                    <CommandItem
                      key={tool.id}
                      value={`${tool.name} ${tool.description}`}
                      onSelect={() => {
                        if (tool.href) {
                          navigate(tool.href);
                        }
                      }}
                    >
                      <Icon className="size-4" />
                      <span>{tool.name}</span>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            );
          })}

          <CommandSeparator />

          <CommandGroup heading="Appearance">
            <CommandItem onSelect={() => changeTheme("light")}>
              <Sun className="size-4" />
              <span>Light theme</span>
            </CommandItem>

            <CommandItem onSelect={() => changeTheme("dark")}>
              <Moon className="size-4" />
              <span>Dark theme</span>
            </CommandItem>

            <CommandItem onSelect={() => changeTheme("system")}>
              <Monitor className="size-4" />
              <span>System theme</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
