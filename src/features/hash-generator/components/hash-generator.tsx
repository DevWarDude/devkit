"use client";

import { useState } from "react";
import { Hash, Copy, RefreshCw, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FavoriteButton } from "@/components/shared/favorite-button";

import {
  generateHash,
  HASH_ALGORITHMS,
  type HashAlgorithm,
  type HashResult,
} from "../lib/generate-hash";
import { ToolHeader } from "@/components/shared/tool-header";

type OutputFormat = "hex" | "base64";

export function HashGenerator() {
  const [input, setInput] = useState("");
  const [algorithm, setAlgorithm] = useState<HashAlgorithm>("SHA-256");

  const [outputFormat, setOutputFormat] = useState<OutputFormat>("hex");

  const [result, setResult] = useState<HashResult | null>(null);
  const [pending, setPending] = useState(false);

  const [feedback, setFeedback] = useState<{
    message: string;
    error: boolean;
  } | null>(null);

  const output = result?.[outputFormat] ?? "";

  function updateInput(value: string) {
    setInput(value);
    setResult(null);
    setFeedback(null);
  }

  function updateAlgorithm(value: HashAlgorithm) {
    setAlgorithm(value);
    setResult(null);
    setFeedback(null);
  }

  async function generate() {
    if (pending) return;

    setPending(true);
    setResult(null);
    setFeedback(null);

    try {
      const hash = await generateHash(input, algorithm);

      setResult(hash);

      setFeedback({
        message: `${algorithm} hash generated successfully.`,
        error: false,
      });
    } catch (error) {
      setFeedback({
        message:
          error instanceof Error ? error.message : "Unable to generate hash.",
        error: true,
      });
    } finally {
      setPending(false);
    }
  }

  async function copyOutput() {
    if (!output) return;

    try {
      await navigator.clipboard.writeText(output);

      setFeedback({
        message: "Copied to clipboard.",
        error: false,
      });
    } catch {
      setFeedback({
        message: "Unable to copy hash.",
        error: true,
      });
    }
  }

  function clear() {
    setInput("");
    setResult(null);
    setFeedback(null);
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-5 py-10 lg:px-8">
      {/* Tool header */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <Hash className="size-6" />
          </div>

          <FavoriteButton toolId="hash-generator" toolName="Hash Generator" />
        </div>

        <ToolHeader
          toolId="hash-generator"
          description="Generate SHA-256, SHA-384 and SHA-512 cryptographic hashes using the browser's Web Crypto API."
        />
      </section>

      {/* Configuration */}
      <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <h2 className="font-medium">Configuration</h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Choose your hashing algorithm and output format.
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="hash-algorithm" className="text-sm font-medium">
              Algorithm
            </label>

            <select
              id="hash-algorithm"
              value={algorithm}
              disabled={pending}
              onChange={(event) =>
                updateAlgorithm(event.target.value as HashAlgorithm)
              }
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
            >
              {HASH_ALGORITHMS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="hash-format" className="text-sm font-medium">
              Output format
            </label>

            <select
              id="hash-format"
              value={outputFormat}
              onChange={(event) =>
                setOutputFormat(event.target.value as OutputFormat)
              }
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
            >
              <option value="hex">Hexadecimal</option>
              <option value="base64">Base64</option>
            </select>
          </div>
        </div>
      </section>

      {/* Input */}
      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex h-14 items-center justify-between border-b border-border px-4">
          <label htmlFor="hash-input" className="text-sm font-medium">
            Input text
          </label>

          <Button variant="ghost" size="sm" onClick={clear} disabled={pending}>
            <Trash2 className="size-4" />
            Clear
          </Button>
        </div>

        <textarea
          id="hash-input"
          value={input}
          disabled={pending}
          onChange={(event) => updateInput(event.target.value)}
          placeholder="Enter text to generate a hash..."
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="none"
          className="block h-56 w-full resize-y bg-transparent p-4 font-mono text-sm leading-relaxed focus-visible:outline-2 focus-visible:outline-ring"
        />

        <div className="flex items-center justify-between border-t border-border px-4 py-3 text-xs text-muted-foreground">
          <span>{input.length} UTF-16 code units</span>
          <span>UTF-8 encoding</span>
        </div>
      </section>

      {/* Actions */}
      <section className="flex flex-wrap items-center gap-3">
        <Button onClick={generate} disabled={pending}>
          <RefreshCw className={pending ? "size-4 animate-spin" : "size-4"} />

          {pending ? "Generating..." : "Generate hash"}
        </Button>

        <Button
          variant="outline"
          disabled={pending}
          onClick={() => updateInput("Hello, DevKit!")}
        >
          Load example
        </Button>
      </section>

      {/* Output */}
      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border p-4">
          <div>
            <h2 className="text-sm font-medium">Generated hash</h2>

            <p className="mt-1 text-xs text-muted-foreground">
              {result
                ? `${result.algorithm} · ${outputFormat.toUpperCase()}`
                : "Waiting for input"}
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={copyOutput}
            disabled={!output || pending}
          >
            <Copy className="size-4" />
            Copy
          </Button>
        </div>

        {result ? (
          <div className="p-5">
            <code className="block select-all break-all rounded-lg border border-border bg-background p-4 font-mono text-sm leading-relaxed">
              {output}
            </code>

            <p className="mt-3 text-xs text-muted-foreground">
              Output length: {output.length} characters
            </p>
          </div>
        ) : (
          <div className="flex min-h-48 flex-col items-center justify-center p-6 text-center">
            <Hash className="mb-4 size-10 text-muted-foreground" />

            <p className="font-medium">No hash generated</p>

            <p className="mt-2 text-sm text-muted-foreground">
              Your generated hash will appear here.
            </p>
          </div>
        )}
      </section>

      {/* Information */}
      <section className="rounded-xl border border-border bg-muted/30 p-4">
        <h2 className="text-sm font-medium">About cryptographic hashing</h2>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Hashing produces a fixed-size, one-way digest of your input. Unlike
          encryption, hashes cannot be directly decrypted. This tool is intended
          for development and data integrity checks, not password storage.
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
