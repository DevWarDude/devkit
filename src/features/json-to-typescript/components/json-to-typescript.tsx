"use client";

import { useState } from "react";
import { ArrowRight, Copy, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CodeEditor } from "@/components/editor/code-editor";
import { CodeViewer } from "@/components/editor/code-viewer";
import { generateTypeScript } from "../lib/type-generator";
import { ToolHeader } from "@/components/shared/tool-header";
import { toast } from "sonner";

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

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function updateInput(value: string) {
    setInput(value);
    setOutput("");
    setErrorMessage(null);
  }

  function convert() {
    setErrorMessage(null);

    try {
      const result = generateTypeScript(input);

      setOutput(result);

      toast.success("TypeScript generated successfully.");
    } catch (error) {
      setOutput("");

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to generate TypeScript.",
      );

      toast.error("Unable to generate TypeScript.");
    }
  }

  async function copyOutput() {
    if (!output) return;

    try {
      await navigator.clipboard.writeText(output);

      toast.success("Copied to clipboard.");
    } catch {
      toast.error("Unable to copy output.");
    }
  }
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-5 py-10 lg:px-8">
      <ToolHeader
        toolId="json-to-typescript"
        description="Generate TypeScript types from JSON data with automatic type inference and nested object support."
      />

      <section className="flex flex-wrap items-center gap-3">
        <Button onClick={convert}>
          Convert to TypeScript
          <ArrowRight className="size-4" />
        </Button>

        <Button variant="outline" onClick={() => updateInput(EXAMPLE_JSON)}>
          Load example
        </Button>
      </section>

        {errorMessage && (
          <div
            role="alert"
            className="rounded-lg border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive"
          >
            {errorMessage}
          </div>
        )}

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

          <CodeViewer
            label="TypeScript output"
            value={output}
            placeholder="Your generated TypeScript types will appear here..."
          />
        </div>
      </section>

      <p className="text-right text-xs text-muted-foreground">
        Processed locally · No data uploaded
      </p>
    </div>
  );
}
