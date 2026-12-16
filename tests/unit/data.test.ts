import { describe, expect, it } from "vitest";

import {
  formatJson,
  minifyJson,
  validateJson,
} from "@/features/json-formatter/lib/json-utils";

import { generateTypeScript } from "@/features/json-to-typescript/lib/type-generator";
import { compareText } from "@/features/text-diff/lib/compare-text";

describe("JSON Formatter", () => {
  it("formats JSON using two spaces", () => {
    expect(formatJson('{"name":"DevKit"}', 2)).toBe('{\n  "name": "DevKit"\n}');
  });

  it("supports four-space indentation", () => {
    expect(formatJson('{"id":1}', 4)).toBe('{\n    "id": 1\n}');
  });

  it("preserves large integers", () => {
    expect(formatJson('{"id":9007199254740993}')).toContain("9007199254740993");
  });

  it("preserves duplicate property names", () => {
    expect(minifyJson('{ "id": 1, "id": 2 }')).toBe('{"id":1,"id":2}');
  });

  it("minifies without changing string contents", () => {
    expect(minifyJson('{ "message": "Hello World" }')).toBe(
      '{"message":"Hello World"}',
    );
  });

  it("rejects invalid JSON", () => {
    expect(() => validateJson('{"name":}')).toThrow();
  });

  it("rejects trailing commas", () => {
    expect(() => validateJson('{"id":1,}')).toThrow();
  });

  it("rejects empty input", () => {
    expect(() => validateJson("")).toThrow();
  });

  it("rejects oversized input", () => {
    expect(() => validateJson(" ".repeat(250_001) + "1")).toThrow();
  });
});

describe("JSON to TypeScript", () => {
  it("infers primitive property types", () => {
    const result = generateTypeScript('{"name":"DevKit","id":1,"active":true}');

    expect(result).toContain("name: string;");
    expect(result).toContain("id: number;");
    expect(result).toContain("active: boolean;");
  });

  it("supports null values", () => {
    expect(generateTypeScript('{"email":null}')).toContain("email: null;");
  });

  it("supports arrays", () => {
    expect(generateTypeScript("[1,2,3]")).toBe("type Root = Array<number>;");
  });

  it("supports mixed arrays", () => {
    expect(generateTypeScript('[1,"hello",true]')).toBe(
      "type Root = Array<number | string | boolean>;",
    );
  });

  it("supports empty arrays", () => {
    expect(generateTypeScript("[]")).toBe("type Root = Array<unknown>;");
  });

  it("quotes unusual property names", () => {
    expect(generateTypeScript('{"first-name":"Alex"}')).toContain(
      '"first-name": string;',
    );
  });

  it("supports nested objects", () => {
    expect(generateTypeScript('{"user":{"id":1}}')).toContain("id: number;");
  });

  it("rejects excessively nested objects", () => {
    const input = "[".repeat(50) + "0" + "]".repeat(50);

    expect(() => generateTypeScript(input)).toThrow();
  });

  it("rejects invalid JSON", () => {
    expect(() => generateTypeScript("{invalid}")).toThrow();
  });
});

describe("Text Diff Checker", () => {
  it("detects identical text", () => {
    const result = compareText("Hello", "Hello");

    expect(result.additions).toBe(0);
    expect(result.deletions).toBe(0);
    expect(result.unchanged).toBe(1);
  });

  it("detects added lines", () => {
    const result = compareText("a\n", "a\nb\n");

    expect(result.additions).toBe(1);
    expect(result.deletions).toBe(0);
  });

  it("detects removed lines", () => {
    const result = compareText("a\nb\n", "a\n");

    expect(result.deletions).toBe(1);
  });

  it("detects replacements", () => {
    const result = compareText("version 1", "version 2");

    expect(result.additions).toBe(1);
    expect(result.deletions).toBe(1);
  });

  it("normalizes Windows line endings", () => {
    const result = compareText("a\r\nb\r\n", "a\nb\n");

    expect(result.additions).toBe(0);
    expect(result.deletions).toBe(0);
  });

  it("detects missing final newlines", () => {
    const result = compareText("Hello", "Hello\n");

    expect(result.additions).toBe(1);
    expect(result.deletions).toBe(1);
  });

  it("handles empty inputs", () => {
    expect(compareText("", "")).toMatchObject({
      additions: 0,
      deletions: 0,
      unchanged: 0,
    });
  });

  it("rejects oversized input", () => {
    expect(() => compareText("a".repeat(100_001), "")).toThrow();
  });
});
