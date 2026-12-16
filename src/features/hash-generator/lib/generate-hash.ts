export const HASH_ALGORITHMS = ["SHA-256", "SHA-384", "SHA-512"] as const;

export type HashAlgorithm = (typeof HASH_ALGORITHMS)[number];

export type HashResult = {
  algorithm: HashAlgorithm;
  hex: string;
  base64: string;
};

const MAX_INPUT_LENGTH = 250_000;

export async function generateHash(
  input: string,
  algorithm: HashAlgorithm,
): Promise<HashResult> {
  if (!HASH_ALGORITHMS.includes(algorithm)) {
    throw new Error("Unsupported hash algorithm.");
  }

  if (input.length > MAX_INPUT_LENGTH) {
    throw new Error("Input exceeds the maximum size.");
  }

  if (!globalThis.isSecureContext || !globalThis.crypto?.subtle) {
    throw new Error("Hash generation requires HTTPS or localhost.");
  }

  const data = new TextEncoder().encode(input);

  const buffer = await globalThis.crypto.subtle.digest(algorithm, data);

  const bytes = new Uint8Array(buffer);

  const hex = Array.from(bytes, (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");

  const base64 = btoa(String.fromCharCode(...bytes));

  return {
    algorithm,
    hex,
    base64,
  };
}
