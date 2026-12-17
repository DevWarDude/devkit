"use client";

import { useState } from "react";
import { Copy, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { CodeEditor } from "@/components/editor/code-editor";
import { CodeViewer } from "@/components/editor/code-viewer";
import { ToolHeader } from "@/components/shared/tool-header";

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

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function updateInput(value: string) {
    setInput(value);
    setOutput("");
    setErrorMessage(null);
  }

  function run(action: "format" | "minify" | "validate") {
    setErrorMessage(null);

    try {
      switch (action) {
        case "format":
          setOutput(formatJson(input, indentation));
          toast.success("JSON formatted successfully.");
          break;

        case "minify":
          setOutput(minifyJson(input));
          toast.success("JSON minified successfully.");
          break;

        case "validate":
          validateJson(input);
          toast.success("Valid JSON.");
          break;
      }
    } catch (error) {
      setOutput("");

      setErrorMessage(
        error instanceof Error ? error.message : "Unable to process JSON.",
      );

      toast.error("Unable to process JSON.");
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

  function clear() {
    updateInput("");
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-5 py-10 lg:px-8">
      <ToolHeader
        toolId="json-formatter"
        description="Format, validate and minify JSON with an interactive code editor, directly in your browser."
      />

      {/* Actions */}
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

      {/* Persistent validation error */}
      {errorMessage && (
        <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive">
          {errorMessage}
        </div>
      )}

      {/* Editors */}
      <section className="grid gap-4 xl:grid-cols-2">
        {/* Input */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex h-14 items-center justify-between border-b border-border px-4">
            <span className="text-sm font-medium">Input</span>

            <Button variant="ghost" size="sm" onClick={clear}>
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

        {/* Output */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex h-14 items-center justify-between border-b border-border px-4">
            <span className="text-sm font-medium">Output</span>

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
            label="JSON output"
            value={output}
            placeholder="Your formatted JSON will appear here..."
          />
        </div>
      </section>

      {/* Privacy indicator */}
      <p className="text-right text-xs text-muted-foreground">
        Processed locally · No data uploaded
      </p>
    </div>
  );
}
