"use client";

import { useState } from "react";

import { Diff, ArrowLeftRight, ArrowRight, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FavoriteButton } from "@/components/shared/favorite-button";

import { compareText, type DiffResult } from "../lib/compare-text";

import { DiffResults } from "./diff-results";

const EXAMPLE_ORIGINAL = `{
  "name": "DevKit",
  "version": "1.0.0",
  "active": true,
  "tools": 9
}
`;

const EXAMPLE_MODIFIED = `{
  "name": "DevKit",
  "version": "1.1.0",
  "active": true,
  "tools": 10,
  "privacyFirst": true
}
`;

export function TextDiff() {
  const [original, setOriginal] = useState("");
  const [modified, setModified] = useState("");

  const [result, setResult] = useState<DiffResult | null>(null);

  const [changesOnly, setChangesOnly] = useState(false);

  const [feedback, setFeedback] = useState<{
    message: string;
    error: boolean;
  } | null>(null);

  function resetResults() {
    setResult(null);
    setFeedback(null);
  }

  function updateOriginal(value: string) {
    setOriginal(value);
    resetResults();
  }

  function updateModified(value: string) {
    setModified(value);
    resetResults();
  }

  function compare() {
    try {
      const comparison = compareText(original, modified);

      setResult(comparison);

      const identical =
        comparison.additions === 0 && comparison.deletions === 0;

      setFeedback({
        message: identical
          ? "No differences found after line-ending normalization."
          : "Comparison completed successfully.",
        error: false,
      });
    } catch (error) {
      setResult(null);

      setFeedback({
        message:
          error instanceof Error ? error.message : "Unable to compare text.",
        error: true,
      });
    }
  }

  function swap() {
    setOriginal(modified);
    setModified(original);

    resetResults();
  }

  function loadExample() {
    setOriginal(EXAMPLE_ORIGINAL);
    setModified(EXAMPLE_MODIFIED);

    resetResults();
  }

  function clear() {
    setOriginal("");
    setModified("");

    resetResults();
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-5 py-10 lg:px-8">
      {/* Tool header */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <Diff className="size-6" />
          </div>

          <FavoriteButton toolId="text-diff" toolName="Text Diff" />
        </div>

        <h1 className="text-3xl font-semibold tracking-tight">
          Text Diff Checker
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Compare text, identify changes and inspect additions and deletions
          directly in your browser.
        </p>
      </section>

      {/* Actions */}
      <section className="flex flex-wrap items-center gap-3">
        <Button onClick={compare}>
          Compare text
          <ArrowRight className="size-4" />
        </Button>

        <Button variant="outline" onClick={swap}>
          <ArrowLeftRight className="size-4" />
          Swap
        </Button>

        <Button variant="outline" onClick={loadExample}>
          Load example
        </Button>

        <Button variant="ghost" onClick={clear}>
          <Trash2 className="size-4" />
          Clear all
        </Button>
      </section>

      {/* Text editors */}
      <section className="grid gap-4 xl:grid-cols-2">
        {/* Original */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex h-14 items-center justify-between border-b border-border px-4">
            <label htmlFor="diff-original" className="text-sm font-medium">
              Original text
            </label>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => updateOriginal("")}
            >
              <Trash2 className="size-4" />
              Clear
            </Button>
          </div>

          <textarea
            id="diff-original"
            value={original}
            onChange={(event) => updateOriginal(event.target.value)}
            placeholder="Paste the original text..."
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="none"
            className="block h-[340px] w-full resize-y bg-transparent p-4 font-mono text-sm leading-relaxed focus-visible:outline-2 focus-visible:outline-ring"
          />

          <div className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
            {original.length.toLocaleString()} code units
          </div>
        </div>

        {/* Modified */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex h-14 items-center justify-between border-b border-border px-4">
            <label htmlFor="diff-modified" className="text-sm font-medium">
              Modified text
            </label>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => updateModified("")}
            >
              <Trash2 className="size-4" />
              Clear
            </Button>
          </div>

          <textarea
            id="diff-modified"
            value={modified}
            onChange={(event) => updateModified(event.target.value)}
            placeholder="Paste the modified text..."
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="none"
            className="block h-[340px] w-full resize-y bg-transparent p-4 font-mono text-sm leading-relaxed focus-visible:outline-2 focus-visible:outline-ring"
          />

          <div className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
            {modified.length.toLocaleString()} code units
          </div>
        </div>
      </section>

      {/* Results */}
      {result ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">Differences</h2>

            <label className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
              <input
                type="checkbox"
                checked={changesOnly}
                onChange={(event) => setChangesOnly(event.target.checked)}
                className="size-4 accent-primary"
              />
              Show only changes
            </label>
          </div>

          <DiffResults result={result} changesOnly={changesOnly} />
        </>
      ) : (
        <section className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-border bg-card p-6 text-center">
          <Diff className="mb-4 size-10 text-muted-foreground" />

          <p className="font-medium">No comparison results yet</p>

          <p className="mt-2 text-sm text-muted-foreground">
            Enter your original and modified text, then click Compare text.
          </p>
        </section>
      )}

      {/* Information */}
      <section className="rounded-xl border border-border bg-muted/30 p-5">
        <h2 className="text-sm font-medium">About text comparison</h2>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          DevKit compares text line by line. Changed lines are represented as
          deletions and additions. Spaces and indentation are significant, while
          Windows and Unix line endings are normalized. Each input supports up
          to 1,000 lines and 100,000 code units.
        </p>
      </section>

      {/* Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <span
          role="status"
          className={
            feedback?.error
              ? "text-red-500"
              : feedback
                ? "text-emerald-500"
                : "text-muted-foreground"
          }
        >
          {feedback?.message ?? "Ready"}
        </span>

        <span className="text-muted-foreground">
          Processed locally · No data uploaded
        </span>
      </div>
    </div>
  );
}
