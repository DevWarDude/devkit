"use client";

import { useState } from "react";
import { Braces, Copy, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  formatJson,
  minifyJson,
  validateJson,
  type Indentation,
} from "../lib/json-utils";

export function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [indentation, setIndentation] = useState<Indentation>(2);

  const [feedback, setFeedback] = useState<{
    message: string;
    error: boolean;
  } | null>(null);

  function run(action: "format" | "minify" | "validate") {
    try {
      if (action === "format") {
        setOutput(formatJson(input, indentation));
      } else if (action === "minify") {
        setOutput(minifyJson(input));
      } else {
        validateJson(input);
      }

      setFeedback({
        message: "Valid JSON",
        error: false,
      });
    } catch (error) {
      setOutput("");

      setFeedback({
        message:
          error instanceof Error ? error.message : "Unable to process JSON.",
        error: true,
      });
    }
  }

  async function copyOutput() {
    try {
      await navigator.clipboard.writeText(output);

      setFeedback({
        message: "Copied to clipboard.",
        error: false,
      });
    } catch {
      setFeedback({
        message: "Unable to copy output.",
        error: true,
      });
    }
  }

  function clear() {
    setInput("");
    setOutput("");
    setFeedback(null);
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-5 py-10 lg:px-8">
      <section>
        <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
          <Braces className="size-6" />
        </div>

        <h1 className="text-3xl font-semibold tracking-tight">
          JSON Formatter
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Format, validate and minify JSON directly in your browser.
        </p>
      </section>

      <section className="flex flex-wrap items-center gap-3">
        <Button onClick={() => run("format")}>Format</Button>

        <Button variant="outline" onClick={() => run("minify")}>
          Minify
        </Button>

        <Button variant="outline" onClick={() => run("validate")}>
          Validate
        </Button>

        <label className="flex items-center gap-2 text-sm text-muted-foreground sm:ml-auto">
          Indentation
          <select
            value={indentation}
            onChange={(event) =>
              setIndentation(event.target.value === "4" ? 4 : 2)
            }
            className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground"
          >
            <option value={2}>2 spaces</option>
            <option value={4}>4 spaces</option>
          </select>
        </label>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex h-14 items-center justify-between border-b border-border px-4">
            <label htmlFor="json-input" className="text-sm font-medium">
              Input
            </label>

            <Button variant="ghost" size="sm" onClick={clear}>
              <Trash2 className="size-4" />
              Clear
            </Button>
          </div>

          <textarea
            id="json-input"
            value={input}
            onChange={(event) => {
              setInput(event.target.value);
              setOutput("");
              setFeedback(null);
            }}
            placeholder="Paste your JSON here..."
            spellCheck={false}
            maxLength={250_000}
            className="h-[420px] w-full resize-y bg-transparent p-4 font-mono text-sm leading-relaxed focus-visible:outline-2 focus-visible:outline-ring"
          />
        </div>

        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex h-14 items-center justify-between border-b border-border px-4">
            <label htmlFor="json-output" className="text-sm font-medium">
              Output
            </label>

            <Button
              variant="ghost"
              size="sm"
              onClick={copyOutput}
              disabled={!output}
            >
              <Copy className="size-4" />
              Copy
            </Button>
          </div>

          <textarea
            id="json-output"
            value={output}
            readOnly
            spellCheck={false}
            placeholder="Your processed JSON will appear here..."
            className="h-[420px] w-full resize-y bg-transparent p-4 font-mono text-sm leading-relaxed focus-visible:outline-2 focus-visible:outline-ring"
          />
        </div>
      </section>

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
