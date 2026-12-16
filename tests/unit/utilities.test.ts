import { describe, expect, it } from "vitest";

import { convertTimestamp } from "@/features/timestamp/lib/timestamp-utils";

import {
  parseColor,
  formatColor,
} from "@/features/color-converter/lib/color-utils";

import {
  DEFAULT_CSS_SETTINGS,
  generateCssCode,
  generateCssProperties,
} from "@/features/css-playground/lib/css-utils";

describe("Timestamp Converter", () => {
  it("converts the Unix epoch", () => {
    const result = convertTimestamp("0", "seconds");

    expect(result.iso).toBe("1970-01-01T00:00:00.000Z");
  });

  it("converts Unix seconds", () => {
    const result = convertTimestamp("1704067200", "seconds");

    expect(result.milliseconds).toBe("1704067200000");
  });

  it("converts Unix milliseconds", () => {
    const result = convertTimestamp("1704067200000", "milliseconds");

    expect(result.seconds).toBe("1704067200");
  });

  it("supports negative timestamps", () => {
    const result = convertTimestamp("-1", "seconds");

    expect(result.iso).toBe("1969-12-31T23:59:59.000Z");
  });

  it("supports negative fractional seconds", () => {
    const result = convertTimestamp("-0.001", "seconds");

    expect(result.milliseconds).toBe("-1");
    expect(result.seconds).toBe("-0.001");
  });

  it("handles timezone offsets", () => {
    const result = convertTimestamp("2024-01-01T01:00:00+01:00", "iso");

    expect(result.iso).toBe("2024-01-01T00:00:00.000Z");
  });

  it("accepts valid leap-year dates", () => {
    expect(() => convertTimestamp("2024-02-29T00:00:00Z", "iso")).not.toThrow();
  });

  it("rejects invalid calendar dates", () => {
    expect(() => convertTimestamp("2025-02-29T00:00:00Z", "iso")).toThrow();
  });

  it("rejects ISO dates without timezone information", () => {
    expect(() => convertTimestamp("2024-01-01T00:00:00", "iso")).toThrow();
  });

  it("rejects timestamps outside the supported range", () => {
    expect(() =>
      convertTimestamp("8640000000000001", "milliseconds"),
    ).toThrow();
  });
});

describe("Color Converter", () => {
  it("parses hexadecimal colors", () => {
    expect(parseColor("#FF0000")).toEqual({
      r: 255,
      g: 0,
      b: 0,
      a: 1,
    });
  });

  it("supports shorthand HEX", () => {
    expect(formatColor(parseColor("#FFF")).hex).toBe("#FFFFFF");
  });

  it("converts RGB to HEX", () => {
    expect(formatColor(parseColor("rgb(255, 0, 0)")).hex).toBe("#FF0000");
  });

  it("converts HSL to HEX", () => {
    expect(formatColor(parseColor("hsl(120, 100%, 50%)")).hex).toBe("#00FF00");
  });

  it("converts RGB to HSL", () => {
    expect(formatColor(parseColor("#FF0000")).hsl).toBe("hsl(0, 100%, 50%)");
  });

  it("supports transparency", () => {
    expect(formatColor(parseColor("rgba(255, 0, 0, 0.5)")).hex).toBe(
      "#FF000080",
    );
  });

  it("supports modern CSS color syntax", () => {
    expect(parseColor("rgb(255 0 0 / 50%)").a).toBe(0.5);
  });

  it("rejects invalid HEX colors", () => {
    expect(() => parseColor("#ZZZZZZ")).toThrow();
  });

  it("rejects out-of-range RGB values", () => {
    expect(() => parseColor("rgb(300, 0, 0)")).toThrow();
  });

  it("rejects invalid opacity", () => {
    expect(() => parseColor("rgba(0, 0, 0, 2)")).toThrow();
  });
});

describe("CSS Playground", () => {
  it("generates the default gradient", () => {
    const properties = generateCssProperties(DEFAULT_CSS_SETTINGS);

    expect(properties.background).toBe(
      "linear-gradient(135deg, #6d28d9, #312e81)",
    );
  });

  it("supports solid backgrounds", () => {
    const properties = generateCssProperties({
      ...DEFAULT_CSS_SETTINGS,
      backgroundMode: "solid",
    });

    expect(properties.background).toBe(DEFAULT_CSS_SETTINGS.backgroundColor);
  });

  it("supports custom border radius", () => {
    const properties = generateCssProperties({
      ...DEFAULT_CSS_SETTINGS,
      borderRadius: 24,
    });

    expect(properties.borderRadius).toBe("24px");
  });

  it("disables shadows", () => {
    const properties = generateCssProperties({
      ...DEFAULT_CSS_SETTINGS,
      shadowEnabled: false,
    });

    expect(properties.boxShadow).toBe("none");
  });

  it("generates shadow opacity correctly", () => {
    const properties = generateCssProperties({
      ...DEFAULT_CSS_SETTINGS,
      shadowOpacity: 50,
    });

    expect(properties.boxShadow).toContain("rgba(0, 0, 0, 0.5)");
  });

  it("generates CSS declarations", () => {
    const css = generateCssCode(DEFAULT_CSS_SETTINGS);

    expect(css).toContain(".preview-card {");
    expect(css).toContain("border-radius: 16px;");
    expect(css).toContain("padding: 32px;");
    expect(css).toContain("box-shadow:");
  });
});
