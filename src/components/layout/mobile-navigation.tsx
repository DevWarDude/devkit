"use client";

import { useEffect, useState } from "react";
import { Menu, ShieldCheck } from "lucide-react";

import { AppSidebar } from "./app-sidebar";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function MobileNavigation() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    function handleResize(event: MediaQueryListEvent) {
      if (event.matches) {
        setOpen(false);
      }
    }

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open navigation"
        className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring lg:hidden"
      >
        <Menu className="size-5" />
      </SheetTrigger>

      <SheetContent
        side="left"
        className="flex w-72 max-w-[calc(100vw-2rem)] flex-col gap-0 bg-sidebar p-0 sm:max-w-72"
      >
        <SheetHeader className="border-b border-sidebar-border p-5">
          <SheetTitle>DevKit</SheetTitle>

          <SheetDescription>Developer workspace</SheetDescription>
        </SheetHeader>

        <AppSidebar onNavigate={() => setOpen(false)} />

        <div className="flex items-center gap-2 border-t border-sidebar-border p-5 text-xs text-muted-foreground">
          <ShieldCheck className="size-4 text-emerald-500" />
          Privacy-first by design
        </div>
      </SheetContent>
    </Sheet>
  );
}
