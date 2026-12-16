"use client";

import { useState } from "react";
import { Palette, Copy, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FavoriteButton } from "@/components/shared/favorite-button";

import { parseColor, formatColor } from "../lib/color-utils";

const DEFAULT_COLOR = "#8B5CF6";

const EXAMPLE_COLORS = [
  "#8B5CF6",
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#EC4899",
  "#18181B",
  "#FFFFFF",
];

function getConversion(input: string) {
  if (!input.trim()) {
    return {
      color: null,
      values: null,
      error: null,
    };
  }

  try {
    const color = parseColor(input);

    return {
      color,
      values: formatColor(color),
      error: null,
    };
  } catch (error) {
    return {
      color: null,
      values: null,
      error: error instanceof Error ? error.message : "Invalid color.",
    };
  }
}

export function ColorConverter() {
  const [input, setInput] = useState(DEFAULT_COLOR);

  const [feedback, setFeedback] = useState<{
    message: string;
    error: boolean;
  } | null>(null);

  const { color, values, error } = getConversion(input);

  function updateInput(value: string) {
    setInput(value);
    setFeedback(null);
  }

  function updatePicker(value: string) {
    const selected = parseColor(value);

    const nextColor = {
      ...selected,
      a: color?.a ?? 1,
    };

    updateInput(formatColor(nextColor).rgb);
  }

  function updateOpacity(value: number) {
    if (!color) return;

    const nextColor = {
      ...color,
      a: value,
    };

    updateInput(formatColor(nextColor).rgb);
  }

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);

      setFeedback({
        message: "Color copied to clipboard.",
        error: false,
      });
    } catch {
      setFeedback({
        message: "Unable to copy color.",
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
            <Palette className="size-6" />
          </div>

          <FavoriteButton toolId="color-converter" toolName="Color Converter" />
        </div>

        <h1 className="text-3xl font-semibold tracking-tight">
          Color Converter
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Convert HEX, RGB and HSL colors with live previews and opacity
          controls.
        </p>
      </section>

      {/* Color input */}
      <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <label htmlFor="color-input" className="text-sm font-medium">
            Color value
          </label>

          <Button variant="ghost" size="sm" onClick={() => updateInput("")}>
            <Trash2 className="size-4" />
            Clear
          </Button>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <input
            type="color"
            aria-label="Select a color"
            value={values?.hexRgb ?? "#000000"}
            onChange={(event) => updatePicker(event.target.value)}
            className="size-12 shrink-0 cursor-pointer rounded-lg border border-border bg-background p-1"
          />

          <input
            id="color-input"
            type="text"
            value={input}
            onChange={(event) => updateInput(event.target.value)}
            placeholder="#8B5CF6"
            spellCheck={false}
            autoComplete="off"
            maxLength={128}
            aria-invalid={Boolean(error)}
            className="h-12 min-w-0 flex-1 rounded-lg border border-border bg-background px-4 font-mono text-sm focus-visible:outline-2 focus-visible:outline-ring"
          />
        </div>

        <p className="mt-3 text-xs text-muted-foreground">
          Try #8B5CF6, rgb(139, 92, 246) or hsl(258, 90%, 66%).
        </p>

        {error && (
          <p role="status" className="mt-3 text-sm text-red-500">
            {error}
          </p>
        )}
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        {/* Color preview */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="text-sm font-medium">Color preview</h2>

          <div
            className="relative mt-4 h-64 overflow-hidden rounded-xl border border-border"
            style={{
              backgroundImage:
                "conic-gradient(#d4d4d8 25%, #ffffff 0 50%, #d4d4d8 0 75%, #ffffff 0)",
              backgroundSize: "24px 24px",
            }}
          >
            {values ? (
              <div
                role="img"
                aria-label={`Color preview: ${values.rgb}`}
                className="absolute inset-0"
                style={{
                  backgroundColor: values.rgb,
                }}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-muted text-sm text-muted-foreground">
                No valid color selected
              </div>
            )}
          </div>

          {/* Opacity */}
          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between">
              <label htmlFor="color-opacity" className="text-sm font-medium">
                Opacity
              </label>

              <span className="font-mono text-sm text-muted-foreground">
                {color ? Number((color.a * 100).toFixed(2)) : 100}%
              </span>
            </div>

            <input
              id="color-opacity"
              type="range"
              min={0}
              max={100}
              step={1}
              disabled={!color}
              value={color ? Math.round(color.a * 100) : 100}
              onChange={(event) =>
                updateOpacity(Number(event.target.value) / 100)
              }
              className="w-full cursor-pointer accent-primary disabled:opacity-50"
            />
          </div>
        </div>

        {/* Conversion results */}
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="border-b border-border p-5">
            <h2 className="text-sm font-medium">Color formats</h2>

            <p className="mt-1 text-xs text-muted-foreground">
              CSS-ready color values.
            </p>
          </div>

          {values ? (
            <div className="divide-y divide-border">
              {[
                {
                  label: "HEX",
                  value: values.hex,
                },
                {
                  label: "RGB / RGBA",
                  value: values.rgb,
                },
                {
                  label: "HSL / HSLA",
                  value: values.hsl,
                },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4 p-5">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-muted-foreground">
                      {item.label}
                    </p>

                    <code className="mt-2 block break-all font-mono text-sm">
                      {item.value}
                    </code>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label={`Copy ${item.label}`}
                    onClick={() => copy(item.value)}
                  >
                    <Copy className="size-4" />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-64 items-center justify-center p-6 text-center text-sm text-muted-foreground">
              Enter a valid color to view its formats.
            </div>
          )}
        </div>
      </section>

      {/* Example colors */}
      <section className="rounded-xl border border-border bg-card p-5">
        <h2 className="text-sm font-medium">Quick colors</h2>

        <p className="mt-1 text-xs text-muted-foreground">
          Select a preset color to get started.
        </p>

        <div className="mt-5 grid grid-cols-4 gap-3 sm:grid-cols-8">
          {EXAMPLE_COLORS.map((example) => (
            <button
              key={example}
              type="button"
              title={example}
              aria-label={`Select ${example}`}
              onClick={() => updateInput(example)}
              className="group space-y-2 rounded-lg focus-visible:outline-2 focus-visible:outline-ring"
            >
              <div
                className="h-16 rounded-lg border border-border transition-transform group-hover:scale-105"
                style={{
                  backgroundColor: example,
                }}
              />

              <span className="block text-center font-mono text-[10px] text-muted-foreground">
                {example}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Information */}
      <section className="rounded-xl border border-border bg-muted/30 p-5">
        <h2 className="text-sm font-medium">Understanding color formats</h2>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          HEX represents colors using hexadecimal values. RGB defines colors
          using red, green and blue channels, while HSL describes colors using
          hue, saturation and lightness. Alpha controls transparency.
        </p>
      </section>

      {/* Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <span
          role="status"
          className={
            error || feedback?.error
              ? "text-red-500"
              : feedback
                ? "text-emerald-500"
                : "text-muted-foreground"
          }
        >
          {error ?? feedback?.message ?? (values ? "Valid color" : "Ready")}
        </span>

        <span className="text-muted-foreground">
          Processed locally · No data uploaded
        </span>
      </div>
    </div>
  );
}
