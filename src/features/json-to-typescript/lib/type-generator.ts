const MAX_INPUT_LENGTH = 250_000;
const MAX_OUTPUT_LENGTH = 500_000;
const MAX_DEPTH = 40;

function formatPropertyName(name: string): string {
  const isValidIdentifier = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(name);

  return isValidIdentifier ? name : JSON.stringify(name);
}

function inferType(value: unknown, depth = 0, level = 0): string {
  if (depth > MAX_DEPTH) {
    throw new Error("JSON exceeds the maximum nesting depth.");
  }

  if (value === null) {
    return "null";
  }

  if (Array.isArray(value)) {
    if (value.length === 0) {
      return "Array<unknown>";
    }

    const itemTypes = [
      ...new Set(value.map((item) => inferType(item, depth + 1, level))),
    ];

    return `Array<${itemTypes.join(" | ")}>`;
  }

  if (typeof value === "object") {
    const entries = Object.entries(value);

    if (entries.length === 0) {
      return "Record<string, never>";
    }

    const indentation = "  ".repeat(level);
    const propertyIndentation = "  ".repeat(level + 1);

    const properties = entries.map(([key, item]) => {
      const propertyName = formatPropertyName(key);
      const propertyType = inferType(item, depth + 1, level + 1);

      return `${propertyIndentation}${propertyName}: ${propertyType};`;
    });

    return `{\n${properties.join("\n")}\n${indentation}}`;
  }

  switch (typeof value) {
    case "string":
      return "string";

    case "number":
      return "number";

    case "boolean":
      return "boolean";

    default:
      return "unknown";
  }
}

export function generateTypeScript(input: string): string {
  if (!input.trim()) {
    throw new Error("Please enter some JSON.");
  }

  if (input.length > MAX_INPUT_LENGTH) {
    throw new Error("JSON exceeds the maximum input size.");
  }

  const value: unknown = JSON.parse(input);
  const inferredType = inferType(value);

  const output = `type Root = ${inferredType};`;

  if (output.length > MAX_OUTPUT_LENGTH) {
    throw new Error("Generated TypeScript exceeds the output size limit.");
  }

  return output;
}
