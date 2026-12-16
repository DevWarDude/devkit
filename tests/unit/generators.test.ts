import { webcrypto } from "node:crypto";

import { beforeEach, describe, expect, it, vi } from "vitest";

import { generateUuids } from "@/features/uuid-generator/lib/generate-uuid";
import { generateHash } from "@/features/hash-generator/lib/generate-hash";

beforeEach(() => {
  vi.stubGlobal("crypto", webcrypto);
  vi.stubGlobal("isSecureContext", true);
});

describe("UUID Generator", () => {
  it("generates the requested quantity", () => {
    expect(generateUuids(10)).toHaveLength(10);
  });

  it("generates valid UUID v4 identifiers", () => {
    const [uuid] = generateUuids(1);

    expect(uuid).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
    );
  });

  it("generates distinct identifiers", () => {
    const uuids = generateUuids(100);

    expect(new Set(uuids).size).toBe(100);
  });

  it.each([0, -1, 101, 1.5, NaN])("rejects invalid quantity %s", (quantity) => {
    expect(() => generateUuids(quantity)).toThrow();
  });

  it("requires a secure context", () => {
    vi.stubGlobal("isSecureContext", false);

    expect(() => generateUuids(1)).toThrow(/HTTPS/);
  });
});

describe("Hash Generator", () => {
  it("generates the known SHA-256 hash of abc", async () => {
    const result = await generateHash("abc", "SHA-256");

    expect(result.hex).toBe(
      "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    );
  });

  it("generates the known SHA-256 hash of empty text", async () => {
    const result = await generateHash("", "SHA-256");

    expect(result.hex).toBe(
      "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    );
  });

  it("supports SHA-384", async () => {
    const result = await generateHash("DevKit", "SHA-384");

    expect(result.hex).toHaveLength(96);
  });

  it("supports SHA-512", async () => {
    const result = await generateHash("DevKit", "SHA-512");

    expect(result.hex).toHaveLength(128);
  });

  it("produces deterministic results", async () => {
    const first = await generateHash("DevKit", "SHA-256");
    const second = await generateHash("DevKit", "SHA-256");

    expect(first.hex).toBe(second.hex);
  });

  it("returns equivalent hexadecimal and Base64 digests", async () => {
    const result = await generateHash("DevKit", "SHA-256");

    expect(Buffer.from(result.base64, "base64").toString("hex")).toBe(
      result.hex,
    );
  });

  it("rejects oversized input", async () => {
    await expect(
      generateHash("a".repeat(250_001), "SHA-256"),
    ).rejects.toThrow();
  });

  it("requires a secure context", async () => {
    vi.stubGlobal("isSecureContext", false);

    await expect(generateHash("abc", "SHA-256")).rejects.toThrow(/HTTPS/);
  });
});
