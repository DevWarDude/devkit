"use client";

import { useEffect, useRef, useState } from "react";

import { Regex, Play, Square, Copy, Trash2, LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FavoriteButton } from "@/components/shared/favorite-button";
import { cn } from "@/lib/utils";

import { runRegex, type RegexResult } from "../lib/run-regex";

import { RegexResults } from "./regex-results";

const FLAGS = [
  { value: "g", description: "Global search" },
  { value: "i", description: "Case insensitive" },
  { value: "m", description: "Multiline" },
  { value: "s", description: "Dot matches newline" },
  { value: "u", description: "Unicode" },
  { value: "y", description: "Sticky matching" },
] as const;

const EXAMPLE_PATTERN = "(?<tool>JSON|JWT|UUID)";

const EXAMPLE_TEXT = [
  "JSON Formatter",
  "JWT Decoder",
  "UUID Generator",
  "json to typescript",
].join("\n");

export function RegexPlayground() {
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState("g");
  const [text, setText] = useState("");

  const [result, setResult] = useState<RegexResult | null>(null);

  const [pending, setPending] = useState(false);

  const [feedback, setFeedback] = useState<{
    message: string;
    error: boolean;
  } | null>(null);

  const activeRun = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      activeRun.current?.abort();
      activeRun.current = null;
    };
  }, []);

  function cancelRun() {
    const controller = activeRun.current;

    activeRun.current = null;

    controller?.abort();

    setPending(false);
  }

  function resetResults() {
    cancelRun();
    setResult(null);
    setFeedback(null);
  }

  function updatePattern(value: string) {
    resetResults();
    setPattern(value);
  }

  function updateText(value: string) {
    resetResults();
    setText(value);
  }

  function toggleFlag(flag: string) {
    resetResults();

    setFlags((previous) =>
      previous.includes(flag) ? previous.replace(flag, "") : previous + flag,
    );
  }

  async function evaluate() {
    cancelRun();

    const controller = new AbortController();

    activeRun.current = controller;

    setPending(true);
    setResult(null);
    setFeedback(null);

    try {
      const response = await runRegex(
        {
          pattern,
          flags,
          text,
        },
        controller.signal,
      );

      if (activeRun.current !== controller) return;

      setResult(response);

      setFeedback({
        message: response.limited
          ? `${response.matches.length} matches displayed. Result limit reached.`
          : `${response.matches.length} matches found.`,
        error: false,
      });
    } catch (error) {
      if (activeRun.current !== controller) return;

      setFeedback({
        message:
          error instanceof Error
            ? error.message
            : "Unable to evaluate regular expression.",
        error: true,
      });
    } finally {
      if (activeRun.current === controller) {
        activeRun.current = null;
        setPending(false);
      }
    }
  }

  function stop() {
    cancelRun();

    setFeedback({
      message: "Evaluation stopped.",
      error: false,
    });
  }

  function loadExample() {
    resetResults();

    setPattern(EXAMPLE_PATTERN);
    setFlags("gi");
    setText(EXAMPLE_TEXT);
  }

  function clear() {
    resetResults();

    setPattern("");
    setFlags("g");
    setText("");
  }

  async function copyResults() {
    if (!result) return;

    try {
      await navigator.clipboard.writeText(JSON.stringify(result, null, 2));

      setFeedback({
        message: "Results copied to clipboard.",
        error: false,
      });
    } catch {
      setFeedback({
        message: "Unable to copy results.",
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
            <Regex className="size-6" />
          </div>

          <FavoriteButton toolId="regex" toolName="Regex Playground" />
        </div>

        <h1 className="text-3xl font-semibold tracking-tight">
          Regex Playground
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Build, test and debug JavaScript regular expressions directly in your
          browser.
        </p>
      </section>

      {/* Regular expression */}
      <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <label htmlFor="regex-pattern" className="text-sm font-medium">
          Regular expression
        </label>

        <div className="mt-3 flex items-center gap-2 rounded-lg border border-border bg-background px-4">
          <span className="font-mono text-lg text-primary">/</span>

          <input
            id="regex-pattern"
            value={pattern}
            onChange={(event) => updatePattern(event.target.value)}
            placeholder="Enter your pattern..."
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="none"
            className="min-w-0 flex-1 bg-transparent py-4 font-mono text-sm focus:outline-none"
          />

          <span className="font-mono text-lg text-primary">/</span>

          <span className="font-mono text-sm text-primary">{flags}</span>
        </div>

        <p className="mt-2 text-xs text-muted-foreground">
          Enter the pattern without surrounding slashes. An empty pattern can
          match empty positions.
        </p>

        {/* Regex flags */}
        <div className="mt-6">
          <p className="mb-3 text-sm font-medium">Flags</p>

          <div className="flex flex-wrap gap-2">
            {FLAGS.map((flag) => {
              const selected = flags.includes(flag.value);

              return (
                <button
                  key={flag.value}
                  type="button"
                  title={flag.description}
                  aria-label={flag.description}
                  aria-pressed={selected}
                  onClick={() => toggleFlag(flag.value)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg border px-3 py-2 text-xs transition-colors",
                    "focus-visible:outline-2 focus-visible:outline-ring",
                    selected
                      ? "border-primary/50 bg-primary/10 text-foreground"
                      : "border-border text-muted-foreground hover:bg-muted",
                  )}
                >
                  <span className="font-mono font-semibold">{flag.value}</span>

                  <span>{flag.description}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Test text */}
      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex h-14 items-center justify-between border-b border-border px-4">
          <label htmlFor="regex-text" className="text-sm font-medium">
            Test text
          </label>

          <Button variant="ghost" size="sm" onClick={() => updateText("")}>
            <Trash2 className="size-4" />
            Clear text
          </Button>
        </div>

        <textarea
          id="regex-text"
          value={text}
          onChange={(event) => updateText(event.target.value)}
          placeholder="Enter the text you want to test..."
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="none"
          className="block h-64 w-full resize-y bg-transparent p-4 font-mono text-sm leading-relaxed focus-visible:outline-2 focus-visible:outline-ring"
        />

        <div className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
          {text.length.toLocaleString()} / 50,000 code units
        </div>
      </section>

      {/* Actions */}
      <section className="flex flex-wrap items-center gap-3">
        <Button onClick={evaluate} disabled={pending}>
          {pending ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <Play className="size-4" />
          )}

          {pending ? "Evaluating..." : "Run regex"}
        </Button>

        {pending && (
          <Button variant="outline" onClick={stop}>
            <Square className="size-4" />
            Stop
          </Button>
        )}

        <Button variant="outline" onClick={loadExample}>
          Load example
        </Button>

        <Button variant="ghost" onClick={clear}>
          <Trash2 className="size-4" />
          Clear all
        </Button>

        <Button
          variant="outline"
          disabled={!result}
          onClick={copyResults}
          className="sm:ml-auto"
        >
          <Copy className="size-4" />
          Copy results
        </Button>
      </section>

      {/* Results */}
      {result ? (
        <RegexResults text={text} result={result} />
      ) : (
        <section className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-border bg-card p-6 text-center">
          <Regex className="mb-4 size-10 text-muted-foreground" />

          <p className="font-medium">
            {pending ? "Evaluating expression" : "No evaluation results yet"}
          </p>

          <p className="mt-2 text-sm text-muted-foreground">
            Your highlighted matches and capture groups will appear here.
          </p>
        </section>
      )}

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
          {pending ? "Evaluating..." : (feedback?.message ?? "Ready")}
        </span>

        <span className="text-muted-foreground">
          Processed locally · Worker execution
        </span>
      </div>
    </div>
  );
}
