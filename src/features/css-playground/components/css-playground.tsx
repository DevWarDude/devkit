"use client";

import { useState } from "react";

import { CodeXml, Copy, RotateCcw, SlidersHorizontal, Eye } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FavoriteButton } from "@/components/shared/favorite-button";

import {
  DEFAULT_CSS_SETTINGS,
  generateCssCode,
  generateCssProperties,
  type CssSettings,
} from "../lib/css-utils";

type RangeControlProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  unit?: string;
  onChange: (value: number) => void;
};

function RangeControl({
  label,
  value,
  min,
  max,
  unit = "px",
  onChange,
}: RangeControlProps) {
  return (
    <label className="block space-y-3">
      <span className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium">{label}</span>

        <span className="rounded-md bg-muted px-2 py-1 font-mono text-xs text-muted-foreground">
          {value}
          {unit}
        </span>
      </span>

      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full cursor-pointer accent-primary"
      />
    </label>
  );
}

type ColorControlProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

function ColorControl({ label, value, onChange }: ColorControlProps) {
  return (
    <label className="flex items-center justify-between gap-3">
      <span className="text-sm font-medium">{label}</span>

      <span className="flex items-center gap-3">
        <span className="font-mono text-xs text-muted-foreground">
          {value.toUpperCase()}
        </span>

        <input
          type="color"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="size-9 cursor-pointer rounded-md border border-border bg-background p-1"
        />
      </span>
    </label>
  );
}

export function CssPlayground() {
  const [settings, setSettings] = useState<CssSettings>(DEFAULT_CSS_SETTINGS);

  const [feedback, setFeedback] = useState<{
    message: string;
    error: boolean;
  } | null>(null);

  const previewStyle = generateCssProperties(settings);
  const cssCode = generateCssCode(settings);

  function update<K extends keyof CssSettings>(key: K, value: CssSettings[K]) {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));

    setFeedback(null);
  }

  function reset() {
    setSettings({ ...DEFAULT_CSS_SETTINGS });

    setFeedback({
      message: "Settings reset successfully.",
      error: false,
    });
  }

  async function copyCss() {
    try {
      await navigator.clipboard.writeText(cssCode);

      setFeedback({
        message: "CSS copied to clipboard.",
        error: false,
      });
    } catch {
      setFeedback({
        message: "Unable to copy CSS.",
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
            <CodeXml className="size-6" />
          </div>

          <FavoriteButton toolId="css-playground" toolName="CSS Playground" />
        </div>

        <h1 className="text-3xl font-semibold tracking-tight">
          CSS Playground
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Experiment with CSS properties, preview changes instantly and generate
          reusable CSS code.
        </p>
      </section>

      {/* Actions */}
      <section className="flex flex-wrap items-center gap-3">
        <Button onClick={copyCss}>
          <Copy className="size-4" />
          Copy CSS
        </Button>

        <Button variant="outline" onClick={reset}>
          <RotateCcw className="size-4" />
          Reset settings
        </Button>
      </section>

      {/* Playground workspace */}
      <div className="grid items-start gap-5 xl:grid-cols-[340px_minmax(0,1fr)]">
        {/* Settings panel */}
        <section className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex items-center gap-2 border-b border-border p-5">
            <SlidersHorizontal className="size-4 text-primary" />

            <h2 className="font-medium">CSS properties</h2>
          </div>

          <div className="divide-y divide-border">
            {/* Background */}
            <div className="space-y-5 p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Background
              </h3>

              <div className="space-y-2">
                <label
                  htmlFor="background-mode"
                  className="text-sm font-medium"
                >
                  Background type
                </label>

                <select
                  id="background-mode"
                  value={settings.backgroundMode}
                  onChange={(event) =>
                    update(
                      "backgroundMode",
                      event.target.value === "gradient" ? "gradient" : "solid",
                    )
                  }
                  className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                >
                  <option value="solid">Solid color</option>

                  <option value="gradient">Linear gradient</option>
                </select>
              </div>

              <ColorControl
                label="Background color"
                value={settings.backgroundColor}
                onChange={(value) => update("backgroundColor", value)}
              />

              {settings.backgroundMode === "gradient" && (
                <>
                  <ColorControl
                    label="Gradient color"
                    value={settings.gradientColor}
                    onChange={(value) => update("gradientColor", value)}
                  />

                  <RangeControl
                    label="Gradient angle"
                    value={settings.gradientAngle}
                    min={0}
                    max={360}
                    unit="°"
                    onChange={(value) => update("gradientAngle", value)}
                  />
                </>
              )}

              <ColorControl
                label="Text color"
                value={settings.textColor}
                onChange={(value) => update("textColor", value)}
              />
            </div>

            {/* Border */}
            <div className="space-y-5 p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Border
              </h3>

              <RangeControl
                label="Border radius"
                value={settings.borderRadius}
                min={0}
                max={100}
                onChange={(value) => update("borderRadius", value)}
              />

              <RangeControl
                label="Border width"
                value={settings.borderWidth}
                min={0}
                max={12}
                onChange={(value) => update("borderWidth", value)}
              />

              <ColorControl
                label="Border color"
                value={settings.borderColor}
                onChange={(value) => update("borderColor", value)}
              />
            </div>

            {/* Spacing */}
            <div className="space-y-5 p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Spacing
              </h3>

              <RangeControl
                label="Padding"
                value={settings.padding}
                min={0}
                max={48}
                onChange={(value) => update("padding", value)}
              />
            </div>

            {/* Shadow */}
            <div className="space-y-5 p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Box shadow
              </h3>

              <label className="flex cursor-pointer items-center justify-between gap-3">
                <span className="text-sm font-medium">Enable shadow</span>

                <input
                  type="checkbox"
                  checked={settings.shadowEnabled}
                  onChange={(event) =>
                    update("shadowEnabled", event.target.checked)
                  }
                  className="size-4 accent-primary"
                />
              </label>

              {settings.shadowEnabled && (
                <>
                  <RangeControl
                    label="Horizontal offset"
                    value={settings.shadowX}
                    min={-50}
                    max={50}
                    onChange={(value) => update("shadowX", value)}
                  />

                  <RangeControl
                    label="Vertical offset"
                    value={settings.shadowY}
                    min={-50}
                    max={50}
                    onChange={(value) => update("shadowY", value)}
                  />

                  <RangeControl
                    label="Blur radius"
                    value={settings.shadowBlur}
                    min={0}
                    max={100}
                    onChange={(value) => update("shadowBlur", value)}
                  />

                  <RangeControl
                    label="Spread radius"
                    value={settings.shadowSpread}
                    min={-20}
                    max={40}
                    onChange={(value) => update("shadowSpread", value)}
                  />

                  <RangeControl
                    label="Shadow opacity"
                    value={settings.shadowOpacity}
                    min={0}
                    max={100}
                    unit="%"
                    onChange={(value) => update("shadowOpacity", value)}
                  />
                </>
              )}
            </div>
          </div>
        </section>

        {/* Preview workspace */}
        <div className="min-w-0 space-y-5 xl:sticky xl:top-24">
          {/* Live preview */}
          <section className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between gap-3 border-b border-border p-5">
              <div className="flex items-center gap-2">
                <Eye className="size-4 text-primary" />

                <h2 className="font-medium">Live preview</h2>
              </div>

              <span className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="size-2 rounded-full bg-emerald-500" />
                Live
              </span>
            </div>

            <div className="flex min-h-[380px] items-center justify-center overflow-hidden bg-muted/30 p-8 sm:p-12">
              <div style={previewStyle} className="w-full max-w-xs break-words">
                <div className="mb-4 flex size-10 items-center justify-center rounded-lg border border-current">
                  <CodeXml className="size-5" />
                </div>

                <h3 className="text-xl font-semibold">Design something.</h3>

                <p className="mt-3 text-sm leading-relaxed opacity-80">
                  Explore CSS properties and bring your ideas to life, one
                  adjustment at a time.
                </p>
              </div>
            </div>
          </section>

          {/* Generated code */}
          <section className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between gap-3 border-b border-border p-5">
              <div>
                <h2 className="font-medium">Generated CSS</h2>

                <p className="mt-1 text-xs text-muted-foreground">
                  Ready to use in your stylesheet.
                </p>
              </div>

              <Button variant="outline" size="sm" onClick={copyCss}>
                <Copy className="size-4" />
                Copy
              </Button>
            </div>

            <pre className="overflow-x-auto bg-background p-5 font-mono text-sm leading-relaxed">
              <code>{cssCode}</code>
            </pre>
          </section>
        </div>
      </div>

      {/* Information */}
      <section className="rounded-xl border border-border bg-muted/30 p-5">
        <h2 className="text-sm font-medium">About CSS Playground</h2>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Adjust CSS properties using the controls and see the results
          immediately. The generated CSS contains the configurable properties,
          ready to apply to your own components.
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
