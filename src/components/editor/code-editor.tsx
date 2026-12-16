"use client";

import dynamic from "next/dynamic";

export const CodeEditor = dynamic(
  () => import("./monaco-editor").then((module) => module.MonacoEditor),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[420px] items-center justify-center text-sm text-muted-foreground">
        Loading editor...
      </div>
    ),
  },
);
