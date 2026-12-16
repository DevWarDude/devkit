"use client";

import { useState } from "react";
import { Binary, ArrowRight, ArrowLeftRight, Copy, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FavoriteButton } from "@/components/shared/favorite-button";

import {
  encodeBase64,
  decodeBase64,
  type Base64Variant,
} from "../lib/base64-utils";

type ConversionMode = "encode" | "decode";

export function Base64Converter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState<string | null>(null);

  const [mode, setMode] = useState<ConversionMode>("encode");

  const [variant, setVariant] = useState<Base64Variant>("standard");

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

  function updateMode(value: ConversionMode) {
    setMode(value);
    resetOutput();
  }

  function updateVariant(value: Base64Variant) {
    setVariant(value);
    resetOutput();
  }

  function convert() {
    try {
      const result =
        mode === "encode"
          ? encodeBase64(input, variant)
          : decodeBase64(input, variant);

      setOutput(result);

      setFeedback({
        message:
          mode === "encode"
            ? "Text encoded successfully."
            : "Text decoded successfully.",
        error: false,
      });
    } catch (error) {
      setOutput(null);

      setFeedback({
        message:
          error instanceof Error ? error.message : "Unable to convert input.",
        error: true,
      });
    }
  }

  function swap() {
    if (output === null) return;

    setInput(output);

    setMode(mode === "encode" ? "decode" : "encode");

    resetOutput();
  }

  function loadExample() {
    const example = "Hello, DevKit! 🚀";

    updateInput(mode === "encode" ? example : encodeBase64(example, variant));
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
            <Binary className="size-6" />
          </div>

          <FavoriteButton toolId="base64" toolName="Base64 Converter" />
        </div>

        <h1 className="text-3xl font-semibold tracking-tight">
          Base64 Converter
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Encode and decode Base64 strings directly in your browser.
        </p>
      </section>

      {/* Configuration */}
      <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <h2 className="font-medium">Configuration</h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Choose your conversion mode and encoding format.
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="base64-mode" className="text-sm font-medium">
              Conversion mode
            </label>

            <select
              id="base64-mode"
              value={mode}
              onChange={(event) =>
                updateMode(event.target.value as ConversionMode)
              }
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
            >
              <option value="encode">Encode text to Base64</option>

              <option value="decode">Decode Base64 to text</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="base64-variant" className="text-sm font-medium">
              Encoding format
            </label>

            <select
              id="base64-variant"
              value={variant}
              onChange={(event) =>
                updateVariant(event.target.value as Base64Variant)
              }
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
            >
              <option value="standard">Standard Base64</option>

              <option value="url-safe">Base64URL</option>
            </select>
          </div>
        </div>
      </section>

      {/* Actions */}
      <section className="flex flex-wrap items-center gap-3">
        <Button onClick={convert}>
          {mode === "encode" ? "Encode" : "Decode"}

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
        {/* Input */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex h-14 items-center justify-between border-b border-border px-4">
            <label htmlFor="base64-input" className="text-sm font-medium">
              {mode === "encode" ? "Plain text" : "Encoded input"}
            </label>

            <Button variant="ghost" size="sm" onClick={() => updateInput("")}>
              <Trash2 className="size-4" />
              Clear
            </Button>
          </div>

          <textarea
            id="base64-input"
            value={input}
            onChange={(event) => updateInput(event.target.value)}
            placeholder={
              mode === "encode"
                ? "Enter text to encode..."
                : "Paste Base64 to decode..."
            }
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="none"
            className="block h-[340px] w-full resize-y bg-transparent p-4 font-mono text-sm leading-relaxed focus-visible:outline-2 focus-visible:outline-ring"
          />

          <div className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
            {input.length.toLocaleString()} code units
          </div>
        </div>

        {/* Output */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex h-14 items-center justify-between border-b border-border px-4">
            <label htmlFor="base64-output" className="text-sm font-medium">
              {mode === "encode" ? "Encoded output" : "Decoded text"}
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
            id="base64-output"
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
        <h2 className="text-sm font-medium">About Base64</h2>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Base64 represents binary data using text characters. It is an encoding
          format, not encryption, and should not be used to protect sensitive
          information.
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
