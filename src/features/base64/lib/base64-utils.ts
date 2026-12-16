export type Base64Variant = "standard" | "url-safe";

const MAX_INPUT_LENGTH = 1_000_000;

function validateInputSize(input: string): void {
  if (input.length > MAX_INPUT_LENGTH) {
    throw new Error("Input exceeds the maximum size.");
  }
}

export function encodeBase64(
  input: string,
  variant: Base64Variant = "standard",
): string {
  validateInputSize(input);

  if (/[\uD800-\uDFFF]/u.test(input)) {
    throw new Error("Input contains invalid Unicode.");
  }

  const bytes = new TextEncoder().encode(input);

  let binary = "";

  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  const encoded = btoa(binary);

  if (variant === "url-safe") {
    return encoded.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  return encoded;
}

export function decodeBase64(
  input: string,
  variant: Base64Variant = "standard",
): string {
  validateInputSize(input);

  const cleaned = input.replace(/[ \t\r\n\f]/g, "");

  const validPattern =
    variant === "url-safe"
      ? /^[A-Za-z0-9_-]*={0,2}$/
      : /^[A-Za-z0-9+/]*={0,2}$/;

  if (!validPattern.test(cleaned)) {
    throw new Error("Invalid Base64 characters.");
  }

  if (cleaned.includes("=") && cleaned.length % 4 !== 0) {
    throw new Error("Invalid Base64 padding.");
  }

  const normalized = cleaned.replace(/-/g, "+").replace(/_/g, "/");

  if (normalized.length % 4 === 1) {
    throw new Error("Invalid Base64 length.");
  }

  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");

  const binary = atob(padded);

  if (btoa(binary) !== padded) {
    throw new Error("Invalid Base64 encoding.");
  }

  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));

  try {
    return new TextDecoder("utf-8", {
      fatal: true,
      ignoreBOM: true,
    }).decode(bytes);
  } catch {
    throw new Error("Decoded data is not valid UTF-8 text.");
  }
}
