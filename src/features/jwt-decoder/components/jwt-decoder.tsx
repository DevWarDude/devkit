"use client";

import { useState } from "react";
import { ShieldCheck, ShieldAlert, Copy, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CodeEditor } from "@/components/editor/code-editor";
import { FavoriteButton } from "@/components/shared/favorite-button";

import { decodeJwt, type DecodedJwt } from "../lib/decode-jwt";
import { ToolHeader } from "@/components/shared/tool-header";

const EXAMPLE_TOKEN = "eyJhbGciOiJub25lIn0.eyJzdWIiOiIxMjMifQ.";

export function JwtDecoder() {
  const [input, setInput] = useState("");
  const [decoded, setDecoded] = useState<DecodedJwt | null>(null);

  const [feedback, setFeedback] = useState<{
    message: string;
    error: boolean;
  } | null>(null);

  function updateInput(value: string) {
    setInput(value);
    setDecoded(null);
    setFeedback(null);
  }

  function decode() {
    try {
      const result = decodeJwt(input);

      setDecoded(result);

      setFeedback({
        message: "Token decoded successfully. Not verified.",
        error: false,
      });
    } catch (error) {
      setDecoded(null);

      setFeedback({
        message:
          error instanceof Error ? error.message : "Unable to decode token.",
        error: true,
      });
    }
  }

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);

      setFeedback({
        message: "Copied to clipboard.",
        error: false,
      });
    } catch {
      setFeedback({
        message: "Unable to copy content.",
        error: true,
      });
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-5 py-10 lg:px-8">
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <ShieldCheck className="size-6" />
          </div>

          <FavoriteButton toolId="jwt-decoder" toolName="JWT Decoder" />
        </div>

        <ToolHeader
          toolId="jwt-decoder"
          description="Decode JSON Web Tokens and inspect their headers, payloads and signature segments without uploading sensitive data."
        />
      </section>

      {/* Security notice */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
        <ShieldAlert className="mt-0.5 size-5 shrink-0 text-amber-500" />

        <div>
          <p className="text-sm font-medium text-amber-600 dark:text-amber-500">
            Decoding is not verification
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            Decoded claims are untrusted. This tool does not verify signatures
            or token validity. Avoid pasting live credentials.
          </p>
        </div>
      </div>

      {/* Actions */}
      <section className="flex flex-wrap items-center gap-3">
        <Button onClick={decode}>Decode token</Button>

        <Button variant="outline" onClick={() => updateInput(EXAMPLE_TOKEN)}>
          Load example
        </Button>
      </section>

      {/* Token input */}
      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex h-14 items-center justify-between border-b border-border px-4">
          <label htmlFor="jwt-input" className="text-sm font-medium">
            Encoded token
          </label>

          <Button variant="ghost" size="sm" onClick={() => updateInput("")}>
            <Trash2 className="size-4" />
            Clear
          </Button>
        </div>

        <textarea
          id="jwt-input"
          value={input}
          onChange={(event) => updateInput(event.target.value)}
          placeholder="Paste your JWT here..."
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="none"
          className="h-44 w-full resize-y bg-transparent p-4 font-mono text-sm leading-relaxed focus-visible:outline-2 focus-visible:outline-ring"
        />
      </section>

      {/* Decoded result */}
      {decoded && (
        <>
          <section className="grid gap-4 xl:grid-cols-2">
            {/* Header */}
            <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card">
              <div className="flex h-14 items-center justify-between border-b border-border px-4">
                <span className="text-sm font-medium">Decoded header</span>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copy(decoded.header)}
                >
                  <Copy className="size-4" />
                  Copy
                </Button>
              </div>

              <CodeEditor
                label="Decoded JWT header"
                value={decoded.header}
                language="json"
                height="280px"
                readOnly
              />
            </div>

            {/* Payload */}
            <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card">
              <div className="flex h-14 items-center justify-between border-b border-border px-4">
                <span className="text-sm font-medium">Decoded payload</span>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copy(decoded.payload)}
                >
                  <Copy className="size-4" />
                  Copy
                </Button>
              </div>

              <CodeEditor
                label="Decoded JWT payload"
                value={decoded.payload}
                language="json"
                height="280px"
                readOnly
              />
            </div>
          </section>

          {/* Signature status */}
          <section className="rounded-xl border border-border bg-card p-5">
            <h2 className="font-medium">Signature</h2>

            <p className="mt-2 text-sm text-amber-600 dark:text-amber-500">
              {decoded.hasSignature
                ? "Signature present — not verified"
                : "No signature present"}
            </p>

            <p className="mt-2 text-xs text-muted-foreground">
              Cryptographic verification is not performed.
            </p>
          </section>
        </>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <span
          role="status"
          className={feedback?.error ? "text-red-500" : "text-muted-foreground"}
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
