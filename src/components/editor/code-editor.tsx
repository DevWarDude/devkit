"use client";

import { lazy, Suspense, useState } from "react";
import { CodeXml } from "lucide-react";

import { Button } from "@/components/ui/button";

import type { CodeEditorProps } from "./monaco-editor";

const AdvancedEditor = lazy(() =>
  import("./monaco-editor").then((module) => ({
    default: module.MonacoEditor,
  })),
);

export function CodeEditor({
  value,
  onChange,
  language = "json",
  readOnly = false,
  height = "420px",
  label,
}: CodeEditorProps) {
  const [advanced, setAdvanced] = useState(false);

  return (
    <div style={{ height }} className="flex min-w-0 flex-col bg-background">
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-2">
        <span className="text-xs text-muted-foreground">
          {advanced ? "Advanced mode" : "Basic mode"}
        </span>

        <Button
          variant="outline"
          size="sm"
          aria-pressed={advanced}
          onClick={() => setAdvanced((previous) => !previous)}
        >
          <CodeXml aria-hidden="true" className="size-4" />
          Advanced editor
        </Button>
      </div>

      <div className="min-h-0 flex-1">
        {advanced ? (
          <Suspense
            fallback={
              <div
                role="status"
                className="flex h-full items-center justify-center text-sm text-muted-foreground"
              >
                Loading advanced editor...
              </div>
            }
          >
            <AdvancedEditor
              value={value}
              onChange={onChange}
              language={language}
              readOnly={readOnly}
              height="100%"
              label={label}
            />
          </Suspense>
        ) : (
          <textarea
            aria-label={label}
            value={value}
            readOnly={readOnly}
            onChange={(event) => onChange?.(event.target.value)}
            placeholder="Enter your code here..."
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="none"
            className="block h-full w-full resize-none bg-transparent p-4 font-mono text-sm leading-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
          />
        )}
      </div>
    </div>
  );
}
