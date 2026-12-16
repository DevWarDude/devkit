"use client";

import { useState } from "react";
import { Clock, Copy, RefreshCw, ArrowRight, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FavoriteButton } from "@/components/shared/favorite-button";

import {
  convertTimestamp,
  type TimestampMode,
  type TimestampResult,
} from "../lib/timestamp-utils";

const MODES: {
  value: TimestampMode;
  label: string;
  example: string;
}[] = [
  {
    value: "seconds",
    label: "Unix seconds",
    example: "1704067200",
  },
  {
    value: "milliseconds",
    label: "Unix milliseconds",
    example: "1704067200000",
  },
  {
    value: "iso",
    label: "ISO 8601",
    example: "2024-01-01T00:00:00Z",
  },
  {
    value: "local",
    label: "Local date and time",
    example: "2024-01-01T00:00:00",
  },
];

const OUTPUT_FIELDS: {
  key: keyof TimestampResult;
  label: string;
}[] = [
  { key: "seconds", label: "Unix seconds" },
  { key: "milliseconds", label: "Unix milliseconds" },
  { key: "iso", label: "ISO 8601" },
  { key: "utc", label: "UTC date and time" },
  { key: "local", label: "Local date and time" },
  { key: "timezone", label: "Browser timezone" },
];

export function TimestampConverter() {
  const [input, setInput] = useState("");

  const [mode, setMode] = useState<TimestampMode>("seconds");

  const [result, setResult] = useState<TimestampResult | null>(null);

  const [feedback, setFeedback] = useState<{
    message: string;
    error: boolean;
  } | null>(null);

  const selectedMode = MODES.find((item) => item.value === mode);

  function resetOutput() {
    setResult(null);
    setFeedback(null);
  }

  function updateInput(value: string) {
    setInput(value);
    resetOutput();
  }

  function convert(value = input, selectedMode = mode) {
    try {
      const converted = convertTimestamp(value, selectedMode);

      setResult(converted);

      setFeedback({
        message: "Timestamp converted successfully.",
        error: false,
      });
    } catch (error) {
      setResult(null);

      setFeedback({
        message:
          error instanceof Error
            ? error.message
            : "Unable to convert timestamp.",
        error: true,
      });
    }
  }

  function useCurrentTime() {
    const now = String(Date.now());

    setMode("milliseconds");
    setInput(now);

    convert(now, "milliseconds");
  }

  function loadExample() {
    if (selectedMode) {
      updateInput(selectedMode.example);
    }
  }

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);

      setFeedback({
        message: "Copied to clipboard.",
        error: false,
      });
    } catch {
      setFeedback({
        message: "Unable to copy result.",
        error: true,
      });
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-5 py-10 lg:px-8">
      {/* Tool header */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <Clock className="size-6" />
          </div>

          <FavoriteButton toolId="timestamp" toolName="Timestamp Converter" />
        </div>

        <h1 className="text-3xl font-semibold tracking-tight">
          Timestamp Converter
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Convert Unix timestamps, ISO dates, UTC and local time directly in
          your browser.
        </p>
      </section>

      {/* Configuration and input */}
      <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <h2 className="font-medium">Timestamp configuration</h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Choose an input format and enter your timestamp.
        </p>

        <div className="mt-6 space-y-5">
          <div className="space-y-2">
            <label htmlFor="timestamp-mode" className="text-sm font-medium">
              Input format
            </label>

            <select
              id="timestamp-mode"
              value={mode}
              onChange={(event) => {
                setMode(event.target.value as TimestampMode);

                resetOutput();
              }}
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
            >
              {MODES.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="timestamp-input" className="text-sm font-medium">
              Timestamp or date
            </label>

            <input
              id="timestamp-input"
              type="text"
              value={input}
              onChange={(event) => updateInput(event.target.value)}
              placeholder={selectedMode?.example}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="none"
              className="h-12 w-full rounded-lg border border-border bg-background px-4 font-mono text-sm focus-visible:outline-2 focus-visible:outline-ring"
            />

            <p className="text-xs text-muted-foreground">
              Example: {selectedMode?.example}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button onClick={() => convert()}>
            Convert
            <ArrowRight className="size-4" />
          </Button>

          <Button variant="outline" onClick={useCurrentTime}>
            <RefreshCw className="size-4" />
            Use current time
          </Button>

          <Button variant="outline" onClick={loadExample}>
            Load example
          </Button>

          <Button variant="ghost" onClick={() => updateInput("")}>
            <Trash2 className="size-4" />
            Clear
          </Button>
        </div>
      </section>

      {/* Results */}
      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="border-b border-border p-5">
          <h2 className="font-medium">Conversion results</h2>

          <p className="mt-1 text-xs text-muted-foreground">
            The same instant represented in different formats.
          </p>
        </div>

        {result ? (
          <div className="divide-y divide-border">
            {OUTPUT_FIELDS.map((field) => (
              <div key={field.key} className="flex items-center gap-4 p-5">
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted-foreground">{field.label}</p>

                  <code className="mt-2 block break-all font-mono text-sm">
                    {result[field.key]}
                  </code>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  aria-label={`Copy ${field.label}`}
                  onClick={() => copy(result[field.key])}
                >
                  <Copy className="size-4" />
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex min-h-64 flex-col items-center justify-center p-6 text-center">
            <Clock className="mb-4 size-10 text-muted-foreground" />

            <p className="font-medium">No conversion results</p>

            <p className="mt-2 text-sm text-muted-foreground">
              Enter a timestamp or use the current time to get started.
            </p>
          </div>
        )}
      </section>

      {/* Information */}
      <section className="rounded-xl border border-border bg-muted/30 p-5">
        <h2 className="text-sm font-medium">Understanding Unix timestamps</h2>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Unix timestamps measure time relative to January 1, 1970, at midnight
          UTC. Local time depends on your browser&apos;s timezone settings,
          while UTC provides a consistent reference across different regions.
        </p>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          During daylight saving transitions, some local times may be ambiguous
          or nonexistent. Use an explicit timezone offset for precise
          conversion.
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
