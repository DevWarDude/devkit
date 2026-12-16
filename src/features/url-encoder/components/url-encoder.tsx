"use client";

import { useState } from "react";
import { Link2, ArrowRight, ArrowLeftRight, Copy, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FavoriteButton } from "@/components/shared/favorite-button";

import { encodeUrl, decodeUrl, type UrlEncodingMode } from "../lib/url-utils";

type Operation = "encode" | "decode";

const EXAMPLES: Record<UrlEncodingMode, string> = {
  component: "C# & .NET development",
  uri: "https://example.com/my page?q=hello world",
  form: "Hello + DevKit & friends",
};

const MODE_DESCRIPTIONS: Record<UrlEncodingMode, string> = {
  component: "Encode individual URL components and parameter values.",
  uri: "Encode a complete URI while preserving reserved delimiters.",
  form: "Encode individual form values using + for spaces.",
};

export function UrlEncoder() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState<string | null>(null);

  const [operation, setOperation] = useState<Operation>("encode");

  const [mode, setMode] = useState<UrlEncodingMode>("component");

  const [feedback, setFeedback] = useState<{
    message: string;
    error: boolean;
  } | null>(null);

  function resetOutput() {
    setOutput(null);
    setFeedback(null);
  }

  function updateInput(value: string) {
    setInput(value);
    resetOutput();
  }

  function convert() {
    try {
      const result =
        operation === "encode"
          ? encodeUrl(input, mode)
          : decodeUrl(input, mode);

      setOutput(result);

      setFeedback({
        message:
          operation === "encode"
            ? "Input encoded successfully."
            : "Input decoded successfully.",
        error: false,
      });
    } catch (error) {
      setOutput(null);

      setFeedback({
        message:
          error instanceof Error ? error.message : "Unable to process input.",
        error: true,
      });
    }
  }

  function swap() {
    if (output === null) return;

    setInput(output);

    setOperation((previous) => (previous === "encode" ? "decode" : "encode"));

    resetOutput();
  }

  function loadExample() {
    const example = EXAMPLES[mode];

    updateInput(operation === "encode" ? example : encodeUrl(example, mode));
  }

  async function copyOutput() {
    if (output === null) return;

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

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-5 py-10 lg:px-8">
      {/* Tool header */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <Link2 className="size-6" />
          </div>

          <FavoriteButton toolId="url-encoder" toolName="URL Encoder" />
        </div>

        <h1 className="text-3xl font-semibold tracking-tight">
          URL Encoder & Decoder
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Encode and decode URLs and query parameter values directly in your
          browser.
        </p>
      </section>

      {/* Configuration */}
      <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <h2 className="font-medium">Configuration</h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Choose your conversion operation and encoding mode.
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="url-operation" className="text-sm font-medium">
              Operation
            </label>

            <select
              id="url-operation"
              value={operation}
              onChange={(event) => {
                setOperation(event.target.value as Operation);
                resetOutput();
              }}
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
            >
              <option value="encode">Encode</option>
              <option value="decode">Decode</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="url-mode" className="text-sm font-medium">
              Encoding mode
            </label>

            <select
              id="url-mode"
              value={mode}
              onChange={(event) => {
                setMode(event.target.value as UrlEncodingMode);

                resetOutput();
              }}
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
            >
              <option value="component">URL Component</option>

              <option value="uri">Full URI</option>

              <option value="form">Form Value</option>
            </select>
          </div>
        </div>

        <p className="mt-4 text-xs text-muted-foreground">
          {MODE_DESCRIPTIONS[mode]}
        </p>
      </section>

      {/* Actions */}
      <section className="flex flex-wrap items-center gap-3">
        <Button onClick={convert}>
          {operation === "encode" ? "Encode" : "Decode"}

          <ArrowRight className="size-4" />
        </Button>

        <Button variant="outline" onClick={swap} disabled={output === null}>
          <ArrowLeftRight className="size-4" />
          Swap
        </Button>

        <Button variant="outline" onClick={loadExample}>
          Load example
        </Button>
      </section>

      {/* Input and output */}
      <section className="grid gap-4 xl:grid-cols-2">
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex h-14 items-center justify-between border-b border-border px-4">
            <label htmlFor="url-input" className="text-sm font-medium">
              {operation === "encode" ? "Original input" : "Encoded input"}
            </label>

            <Button variant="ghost" size="sm" onClick={() => updateInput("")}>
              <Trash2 className="size-4" />
              Clear
            </Button>
          </div>

          <textarea
            id="url-input"
            value={input}
            onChange={(event) => updateInput(event.target.value)}
            placeholder="Enter your URL or text..."
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="none"
            className="block h-[340px] w-full resize-y bg-transparent p-4 font-mono text-sm leading-relaxed focus-visible:outline-2 focus-visible:outline-ring"
          />

          <div className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
            {input.length.toLocaleString()} code units
          </div>
        </div>

        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex h-14 items-center justify-between border-b border-border px-4">
            <label htmlFor="url-output" className="text-sm font-medium">
              {operation === "encode" ? "Encoded output" : "Decoded output"}
            </label>

            <Button
              variant="ghost"
              size="sm"
              onClick={copyOutput}
              disabled={output === null}
            >
              <Copy className="size-4" />
              Copy
            </Button>
          </div>

          <textarea
            id="url-output"
            value={output ?? ""}
            readOnly
            spellCheck={false}
            placeholder="Your converted output will appear here..."
            className="block h-[340px] w-full resize-y bg-transparent p-4 font-mono text-sm leading-relaxed focus-visible:outline-2 focus-visible:outline-ring"
          />

          <div className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
            {(output?.length ?? 0).toLocaleString()} code units
          </div>
        </div>
      </section>

      {/* Information */}
      <section className="rounded-xl border border-border bg-muted/30 p-4">
        <h2 className="text-sm font-medium">About URL encoding</h2>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          URL encoding represents special characters using percent-encoded
          sequences. Use component encoding for individual query values and full
          URI encoding for complete, unencoded URIs. Avoid encoding already
          encoded content twice.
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
