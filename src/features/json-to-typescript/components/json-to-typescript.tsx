"use client";

import { useState } from "react";
import { ArrowRight, Copy, FileCode, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CodeEditor } from "@/components/editor/code-editor";
import { FavoriteButton } from "@/components/shared/favorite-button";

import { generateTypeScript } from "../lib/type-generator";
import { ToolHeader } from "@/components/shared/tool-header";

const EXAMPLE_JSON = JSON.stringify(
  {
    id: 1,
    name: "DevKit",
    active: true,
    tags: ["developer", "utility"],
    author: {
      name: "WarDude",
      verified: true,
    },
  },
  null,
  2,
);

export function JsonToTypeScript() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const [feedback, setFeedback] = useState<{
    message: string;
    error: boolean;
  } | null>(null);

  function updateInput(value: string) {
    setInput(value);
    setOutput("");
    setFeedback(null);
  }

  function convert() {
    try {
      const result = generateTypeScript(input);

      setOutput(result);

      setFeedback({
        message: "TypeScript generated successfully.",
        error: false,
      });
    } catch (error) {
      setOutput("");

      setFeedback({
        message:
          error instanceof Error
            ? error.message
            : "Unable to generate TypeScript.",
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

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-5 py-10 lg:px-8">
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <FileCode className="size-6" />
          </div>

          <FavoriteButton
            toolId="json-to-typescript"
            toolName="JSON to TypeScript"
          />
        </div>

        <ToolHeader
          toolId="json-to-typescript"
          description="Generate TypeScript types from JSON data with automatic type inference and nested object support."
        />
      </section>

      <section className="flex flex-wrap items-center gap-3">
        <Button onClick={convert}>
          Convert to TypeScript
          <ArrowRight className="size-4" />
        </Button>

        <Button variant="outline" onClick={() => updateInput(EXAMPLE_JSON)}>
          Load example
        </Button>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        {/* JSON input */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex h-14 items-center justify-between border-b border-border px-4">
            <span className="text-sm font-medium">JSON Input</span>

            <Button variant="ghost" size="sm" onClick={() => updateInput("")}>
              <Trash2 className="size-4" />
              Clear
            </Button>
          </div>

          <CodeEditor
            label="JSON input"
            language="json"
            value={input}
            onChange={updateInput}
          />
        </div>

        {/* TypeScript output */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex h-14 items-center justify-between border-b border-border px-4">
            <span className="text-sm font-medium">TypeScript Output</span>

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

          <CodeEditor
            label="TypeScript output"
            language="plaintext"
            value={output}
            readOnly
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
