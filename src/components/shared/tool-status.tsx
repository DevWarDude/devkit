import { CircleCheck, CircleAlert, CircleDot, ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";

type ToolStatusProps = {
  message?: string;
  tone?: "neutral" | "success" | "error";
  detail?: string;
};

export function ToolStatus({
  message = "Ready",
  tone = "neutral",
  detail = "Local processing",
}: ToolStatusProps) {
  const StatusIcon =
    tone === "success"
      ? CircleCheck
      : tone === "error"
        ? CircleAlert
        : CircleDot;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card/50 px-4 py-3">
      <div
        role="status"
        aria-atomic="true"
        className={cn(
          "flex min-w-0 items-center gap-2 text-xs",
          tone === "neutral" && "text-muted-foreground",
          tone === "success" && "text-emerald-700 dark:text-emerald-400",
          tone === "error" && "text-red-700 dark:text-red-400",
        )}
      >
        <StatusIcon aria-hidden="true" className="size-4 shrink-0" />

        <span className="break-words">{message}</span>
      </div>

      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <ShieldCheck aria-hidden="true" className="size-3.5" />

        <span>{detail}</span>
      </div>
    </div>
  );
}
