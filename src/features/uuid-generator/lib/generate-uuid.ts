export const MAX_UUID_COUNT = 100;

export function generateUuids(count: number): string[] {
  if (!Number.isInteger(count) || count < 1 || count > MAX_UUID_COUNT) {
    throw new Error(`Enter a whole number between 1 and ${MAX_UUID_COUNT}.`);
  }

  if (
    !globalThis.isSecureContext ||
    typeof globalThis.crypto?.randomUUID !== "function"
  ) {
    throw new Error("Secure UUID generation requires HTTPS or localhost.");
  }

  return Array.from({ length: count }, () => globalThis.crypto.randomUUID());
}
