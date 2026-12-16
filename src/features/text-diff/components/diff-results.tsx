import { cn } from "@/lib/utils";

import type { DiffLine, DiffResult } from "../lib/compare-text";

type DiffCellProps = {
  line: DiffLine | null;
  variant: "original" | "modified";
  changed: boolean;
};

function DiffCell({ line, variant, changed }: DiffCellProps) {
  const removed = changed && variant === "original" && line !== null;

  const added = changed && variant === "modified" && line !== null;

  return (
    <td
      className={cn(
        "align-top border-b border-border",
        !line && "bg-muted/30",
        removed && "bg-red-500/10",
        added && "bg-emerald-500/10",
      )}
    >
      {line && (
        <div className="flex items-start font-mono text-xs sm:text-sm">
          <span className="w-12 shrink-0 select-none px-2 py-2 text-right text-xs text-muted-foreground">
            {line.number}
          </span>

          <span
            className={cn(
              "w-5 shrink-0 select-none py-2 font-semibold",
              removed && "text-red-500",
              added && "text-emerald-500",
            )}
          >
            {removed ? "-" : added ? "+" : " "}
          </span>

          <div className="min-w-0 flex-1 py-2 pr-3">
            <span className="whitespace-pre-wrap break-all">{line.text}</span>

            {!line.hasNewline && (
              <span className="mt-1 block text-[10px] italic text-muted-foreground">
                No newline at end of text
              </span>
            )}
          </div>
        </div>
      )}
    </td>
  );
}

type DiffResultsProps = {
  result: DiffResult;
  changesOnly: boolean;
};

export function DiffResults({ result, changesOnly }: DiffResultsProps) {
  const visibleRows = changesOnly
    ? result.rows.filter((row) => row.changed)
    : result.rows;

  return (
    <div className="space-y-6">
      {/* Statistics */}
      <section className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 sm:p-5">
          <p className="text-xs text-muted-foreground">Additions</p>

          <p className="mt-2 text-2xl font-semibold text-emerald-600 dark:text-emerald-400">
            +{result.additions}
          </p>
        </div>

        <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 sm:p-5">
          <p className="text-xs text-muted-foreground">Deletions</p>

          <p className="mt-2 text-2xl font-semibold text-red-600 dark:text-red-400">
            -{result.deletions}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
          <p className="text-xs text-muted-foreground">Unchanged</p>

          <p className="mt-2 text-2xl font-semibold">{result.unchanged}</p>
        </div>
      </section>

      {/* Side-by-side comparison */}
      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="border-b border-border p-4">
          <h2 className="text-sm font-medium">Comparison results</h2>

          <p className="mt-1 text-xs text-muted-foreground">
            Removed lines are red. Added lines are green.
          </p>
        </div>

        {visibleRows.length === 0 ? (
          <div className="p-10 text-center text-sm text-muted-foreground">
            {result.additions === 0 && result.deletions === 0
              ? "No differences found."
              : "No lines to display."}
          </div>
        ) : (
          <div className="max-h-[600px] overflow-auto">
            <table className="w-full min-w-[600px] table-fixed border-collapse">
              <thead className="sticky top-0 z-10 bg-card">
                <tr>
                  <th
                    scope="col"
                    className="w-1/2 border-r border-b border-border px-4 py-3 text-left text-sm font-medium"
                  >
                    Original
                  </th>

                  <th
                    scope="col"
                    className="w-1/2 border-b border-border px-4 py-3 text-left text-sm font-medium"
                  >
                    Modified
                  </th>
                </tr>
              </thead>

              <tbody>
                {visibleRows.map((row, index) => (
                  <tr key={index} className="[&>td:first-child]:border-r">
                    <DiffCell
                      line={row.original}
                      variant="original"
                      changed={row.changed}
                    />

                    <DiffCell
                      line={row.modified}
                      variant="modified"
                      changed={row.changed}
                    />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
