"use client";

import { useState } from "react";
import { Fingerprint, Copy, RefreshCw, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ToolHeader } from "@/components/shared/tool-header";

import { generateUuids, MAX_UUID_COUNT } from "../lib/generate-uuid";

export function UuidGenerator() {
  const [count, setCount] = useState("1");
  const [uppercase, setUppercase] = useState(false);
  const [uuids, setUuids] = useState<string[]>([]);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const formattedUuids = uuids.map((uuid) =>
    uppercase ? uuid.toUpperCase() : uuid,
  );

  function generate() {
    setErrorMessage(null);

    try {
      const result = generateUuids(Number(count));

      setUuids(result);

      toast.success(
        `${result.length} UUID${result.length === 1 ? "" : "s"} generated successfully.`,
      );
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to generate UUIDs.",
      );

      toast.error("Unable to generate UUIDs.");
    }
  }

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);

      toast.success("Copied to clipboard.");
    } catch {
      toast.error("Unable to copy UUID.");
    }
  }

  function clear() {
    setUuids([]);
    setErrorMessage(null);
  }
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-5 py-10 lg:px-8">
      {/* Tool header */}
      <ToolHeader
        toolId="uuid-generator"
        description="Generate cryptographically secure UUID v4 identifiers individually or in batches."
      />

      {/* Configuration */}
      <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <h2 className="font-medium">Configuration</h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Customize your generated identifiers.
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          <div className="space-y-2">
            <label htmlFor="uuid-version" className="text-sm font-medium">
              UUID version
            </label>

            <Input id="uuid-version" value="Version 4 (Random)" readOnly />
          </div>

          <div className="space-y-2">
            <label htmlFor="uuid-count" className="text-sm font-medium">
              Quantity
            </label>

            <Input
              id="uuid-count"
              type="number"
              min={1}
              max={MAX_UUID_COUNT}
              step={1}
              value={count}
              onChange={(event) => {
                setCount(event.target.value);
                setErrorMessage(null);
              }}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="uuid-case" className="text-sm font-medium">
              Output format
            </label>

            <select
              id="uuid-case"
              value={uppercase ? "uppercase" : "lowercase"}
              onChange={(event) =>
                setUppercase(event.target.value === "uppercase")
              }
              className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm"
            >
              <option value="lowercase">Lowercase</option>
              <option value="uppercase">Uppercase</option>
            </select>
          </div>
        </div>

        <div className="mt-6">
          <Button onClick={generate}>
            <RefreshCw className="size-4" />
            Generate UUIDs
          </Button>
          {errorMessage && (
            <div
              role="alert"
              className="mt-4 rounded-lg border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive"
            >
              {errorMessage}
            </div>
          )}
        </div>
      </section>

      {/* Generated output */}
      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4">
          <div>
            <h2 className="text-sm font-medium">Generated UUIDs</h2>

            <p className="mt-1 text-xs text-muted-foreground">
              {uuids.length} generated
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={!uuids.length}
              onClick={() => copy(formattedUuids.join("\n"))}
            >
              <Copy className="size-4" />
              Copy all
            </Button>

            <Button
              variant="ghost"
              size="sm"
              disabled={!uuids.length}
              onClick={clear}
            >
              <Trash2 className="size-4" />
              Clear
            </Button>
          </div>
        </div>

        {uuids.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center p-6 text-center">
            <Fingerprint className="mb-4 size-10 text-muted-foreground" />

            <p className="font-medium">No UUIDs generated</p>

            <p className="mt-2 text-sm text-muted-foreground">
              Configure your preferences and generate your first UUID.
            </p>
          </div>
        ) : (
          <div className="max-h-[480px] divide-y divide-border overflow-y-auto">
            {formattedUuids.map((uuid, index) => (
              <div
                key={index}
                className="flex items-center gap-4 px-4 py-3 transition-colors hover:bg-muted/50"
              >
                <span className="w-6 shrink-0 text-xs text-muted-foreground">
                  {index + 1}
                </span>

                <code className="min-w-0 flex-1 break-all font-mono text-sm">
                  {uuid}
                </code>

                <Button
                  variant="ghost"
                  size="sm"
                  aria-label={`Copy UUID ${index + 1}`}
                  onClick={() => copy(uuid)}
                >
                  <Copy className="size-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </section>

      <p className="text-right text-xs text-muted-foreground">
        Processed locally · No data uploaded
      </p>
    </div>
  );
}
