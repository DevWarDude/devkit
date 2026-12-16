"use client";

import Editor from "@monaco-editor/react";
import { useTheme } from "next-themes";

import "@/lib/monaco";

export type CodeEditorProps = {
  value: string;
  onChange?: (value: string) => void;
  language?: "json" | "plaintext";
  readOnly?: boolean;
  height?: string;
  label: string;
};

export function MonacoEditor({
  value,
  onChange,
  language = "json",
  readOnly = false,
  height = "420px",
  label,
}: CodeEditorProps) {
  const { resolvedTheme } = useTheme();

  return (
    <Editor
      height={height}
      language={language}
      value={value}
      theme={resolvedTheme === "light" ? "vs" : "vs-dark"}
      onChange={(value) => onChange?.(value ?? "")}
      loading={
        <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
          Loading editor...
        </div>
      }
      options={{
        ariaLabel: label,
        readOnly,
        domReadOnly: readOnly,
        automaticLayout: true,
        fontSize: 14,
        fontFamily: "Geist Mono, monospace",
        lineHeight: 24,
        lineNumbers: "on",
        tabSize: 2,
        insertSpaces: true,
        scrollBeyondLastLine: false,
        wordWrap: "on",
        folding: true,
        links: false,
        formatOnPaste: false,
        minimap: {
          enabled: false,
        },
        padding: {
          top: 16,
          bottom: 16,
        },
        scrollbar: {
          verticalScrollbarSize: 8,
          horizontalScrollbarSize: 8,
        },
      }}
    />
  );
}
