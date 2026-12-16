import type { ReactNode } from "react";

import type { RegexMatch, RegexResult } from "../lib/run-regex";

function HighlightedText({
  text,
  matches,
}: {
  text: string;
  matches: RegexMatch[];
}) {
  const parts: ReactNode[] = [];

  let cursor = 0;

  matches.forEach((match, index) => {
    parts.push(text.slice(cursor, match.start));

    if (match.start === match.end) {
      parts.push(
        <span
          key={index}
          title={`Empty match at position ${match.start}`}
          aria-label={`Empty match at position ${match.start}`}
          className="border-l-2 border-amber-500"
        >
          &#8203;
        </span>,
      );
    } else {
      parts.push(
        <mark
          key={index}
          className="rounded-sm bg-primary/25 text-foreground ring-1 ring-primary/40"
        >
          {text.slice(match.start, match.end)}
        </mark>,
      );
    }

    cursor = match.end;
  });

  parts.push(text.slice(cursor));

  return (
    <pre className="min-h-40 whitespace-pre-wrap break-all p-5 font-mono text-sm leading-relaxed">
      {parts}
    </pre>
  );
}

type RegexResultsProps = {
  text: string;
  result: RegexResult;
};

export function RegexResults({ text, result }: RegexResultsProps) {
  return (
    <div className="space-y-6">
      {/* Highlighted preview */}
      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4">
          <h2 className="text-sm font-medium">Highlighted matches</h2>

          <span className="rounded-full bg-accent px-3 py-1 text-xs text-accent-foreground">
            {result.matches.length} matches displayed
          </span>
        </div>

        <HighlightedText text={text} matches={result.matches} />

        {result.limited && (
          <div className="border-t border-border p-4 text-xs text-amber-600 dark:text-amber-500">
            Result limit reached. More matches may exist.
          </div>
        )}
      </section>

      {/* Match details */}
      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="border-b border-border p-4">
          <h2 className="text-sm font-medium">Match details</h2>

          <p className="mt-1 text-xs text-muted-foreground">
            Inspect matching values, positions and capture groups.
          </p>
        </div>

        {result.matches.length === 0 ? (
          <div className="p-8 text-center text-sm text-muted-foreground">
            {result.limited
              ? "No matches could be displayed within the result limit."
              : "No matches found."}
          </div>
        ) : (
          <div className="max-h-[600px] divide-y divide-border overflow-y-auto">
            {result.matches.map((match, index) => (
              <details key={index} className="p-4">
                <summary className="cursor-pointer">
                  <span className="mr-3 text-xs text-muted-foreground">
                    #{index + 1}
                  </span>

                  <code className="break-all font-mono text-sm">
                    {match.value === "" ? "(empty match)" : match.value}
                  </code>

                  <span className="ml-3 text-xs text-muted-foreground">
                    [{match.start}, {match.end})
                  </span>
                </summary>

                <div className="mt-4 space-y-4 rounded-lg bg-muted/50 p-4">
                  <div>
                    <p className="mb-2 text-xs font-medium">
                      Numbered captures
                    </p>

                    {match.captures.length === 0 ? (
                      <p className="text-xs text-muted-foreground">
                        No capture groups.
                      </p>
                    ) : (
                      <pre className="overflow-x-auto whitespace-pre-wrap break-all font-mono text-xs">
                        {JSON.stringify(match.captures, null, 2)}
                      </pre>
                    )}
                  </div>

                  <div>
                    <p className="mb-2 text-xs font-medium">Named captures</p>

                    {match.namedGroups.length === 0 ? (
                      <p className="text-xs text-muted-foreground">
                        No named capture groups.
                      </p>
                    ) : (
                      <pre className="overflow-x-auto whitespace-pre-wrap break-all font-mono text-xs">
                        {JSON.stringify(match.namedGroups, null, 2)}
                      </pre>
                    )}
                  </div>
                </div>
              </details>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
