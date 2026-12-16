import { formatJson } from "@/features/json-formatter/lib/json-utils";

const MAX_TOKEN_LENGTH = 250_000;

export type DecodedJwt = {
  header: string;
  payload: string;
  hasSignature: boolean;
};

function decodeBase64Url(segment: string): Uint8Array {
  if (!segment || /[^A-Za-z0-9_-]/.test(segment) || segment.length % 4 === 1) {
    throw new Error("Invalid Base64URL encoding.");
  }

  const base64 = segment.replace(/-/g, "+").replace(/_/g, "/");

  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");

  const binary = atob(padded);

  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function decodeJsonSegment(segment: string, name: string): string {
  try {
    const bytes = decodeBase64Url(segment);

    const json = new TextDecoder("utf-8", {
      fatal: true,
    }).decode(bytes);

    const parsed: unknown = JSON.parse(json);

    if (
      parsed === null ||
      typeof parsed !== "object" ||
      Array.isArray(parsed)
    ) {
      throw new Error("Expected a JSON object.");
    }

    return formatJson(json);
  } catch {
    throw new Error(`Invalid JWT ${name}.`);
  }
}

export function decodeJwt(input: string): DecodedJwt {
  const token = input.trim();

  if (!token) {
    throw new Error("Please enter a JWT.");
  }

  if (token.length > MAX_TOKEN_LENGTH) {
    throw new Error("Token exceeds the maximum size.");
  }

  const segments = token.split(".");

  if (segments.length === 5) {
    throw new Error("Encrypted JWTs (JWE) are not supported.");
  }

  if (segments.length !== 3) {
    throw new Error("Expected a JWT containing three segments.");
  }

  const [header, payload, signature] = segments;

  if (signature) {
    try {
      decodeBase64Url(signature);
    } catch {
      throw new Error("Invalid signature encoding.");
    }
  }

  return {
    header: decodeJsonSegment(header, "header"),
    payload: decodeJsonSegment(payload, "payload"),
    hasSignature: signature.length > 0,
  };
}
