import { applyEdits, createScanner, format } from "jsonc-parser";

export type Indentation = 2 | 4;

export function validateJson(input: string): void {
  if (!input.trim()) {
    throw new Error("Please enter some JSON.");
  }

  if (input.length > 250_000) {
    throw new Error("JSON exceeds the current input size limit.");
  }

  JSON.parse(input);
}

export function formatJson(
  input: string,
  indentation: Indentation = 2,
): string {
  validateJson(input);

  const edits = format(input, undefined, {
    tabSize: indentation,
    insertSpaces: true,
    eol: "\n",
  });

  return applyEdits(input, edits);
}

export function minifyJson(input: string): string {
  validateJson(input);

  const scanner = createScanner(input, true);
  const tokens: string[] = [];

  while (true) {
    scanner.scan();

    const length = scanner.getTokenLength();

    if (length === 0) {
      break;
    }

    const offset = scanner.getTokenOffset();

    tokens.push(input.slice(offset, offset + length));
  }

  return tokens.join("");
}
