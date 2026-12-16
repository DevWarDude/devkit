import { Buffer } from "node:buffer";
import { describe, expect, it } from "vitest";

import { encodeBase64, decodeBase64 } from "@/features/base64/lib/base64-utils";

import { encodeUrl, decodeUrl } from "@/features/url-encoder/lib/url-utils";

import { decodeJwt } from "@/features/jwt-decoder/lib/decode-jwt";

describe("Base64 Converter", () => {
  it("encodes plain text", () => {
    expect(encodeBase64("Hello")).toBe("SGVsbG8=");
  });

  it("decodes Base64", () => {
    expect(decodeBase64("SGVsbG8=")).toBe("Hello");
  });

  it("supports Unicode and emojis", () => {
    const input = "Hello 🚀 你好";

    expect(decodeBase64(encodeBase64(input))).toBe(input);
  });

  it("supports Base64URL", () => {
    expect(encodeBase64("😀", "url-safe")).toBe("8J-YgA");

    expect(decodeBase64("8J-YgA", "url-safe")).toBe("😀");
  });

  it("supports unpadded Base64", () => {
    expect(decodeBase64("SGVsbG8")).toBe("Hello");
  });

  it("handles empty input", () => {
    expect(encodeBase64("")).toBe("");
    expect(decodeBase64("")).toBe("");
  });

  it("preserves the Unicode BOM character", () => {
    const input = "\uFEFFHello";

    expect(decodeBase64(encodeBase64(input))).toBe(input);
  });

  it("rejects malformed Base64", () => {
    expect(() => decodeBase64("@@@")).toThrow();
  });

  it("rejects noncanonical Base64 encoding", () => {
    expect(() => decodeBase64("Zh==")).toThrow();
  });

  it("rejects invalid UTF-8 text", () => {
    expect(() => decodeBase64("/w==")).toThrow();
  });
});

describe("URL Encoder", () => {
  it("encodes URL components", () => {
    expect(encodeUrl("C# & .NET")).toBe("C%23%20%26%20.NET");
  });

  it("decodes URL components", () => {
    expect(decodeUrl("Hello%20World")).toBe("Hello World");
  });

  it("preserves full URI delimiters", () => {
    expect(encodeUrl("https://example.com/my page", "uri")).toBe(
      "https://example.com/my%20page",
    );
  });

  it("supports form encoding", () => {
    expect(encodeUrl("a+b c", "form")).toBe("a%2Bb+c");
  });

  it("decodes form values", () => {
    expect(decodeUrl("a%2Bb+c", "form")).toBe("a+b c");
  });

  it("preserves plus signs in component mode", () => {
    expect(decodeUrl("Hello+World")).toBe("Hello+World");
  });

  it("supports Unicode", () => {
    expect(encodeUrl("🚀")).toBe("%F0%9F%9A%80");
  });

  it("rejects invalid percent encoding", () => {
    expect(() => decodeUrl("%ZZ")).toThrow();
  });

  it("rejects invalid Unicode", () => {
    expect(() => encodeUrl("\uD800")).toThrow();
  });
});

describe("JWT Decoder", () => {
  const example = "eyJhbGciOiJub25lIn0.eyJzdWIiOiIxMjMifQ.";

  it("decodes the header and payload", () => {
    const result = decodeJwt(example);

    expect(JSON.parse(result.header)).toEqual({
      alg: "none",
    });

    expect(JSON.parse(result.payload)).toEqual({
      sub: "123",
    });

    expect(result.hasSignature).toBe(false);
  });

  it("detects a signature segment without verifying it", () => {
    const result = decodeJwt(`${example}c2ln`);

    expect(result.hasSignature).toBe(true);
  });

  it("supports Unicode claims", () => {
    const header = Buffer.from(JSON.stringify({ alg: "none" })).toString(
      "base64url",
    );

    const payload = Buffer.from(JSON.stringify({ name: "你好 🚀" })).toString(
      "base64url",
    );

    const result = decodeJwt(`${header}.${payload}.`);

    expect(JSON.parse(result.payload)).toEqual({
      name: "你好 🚀",
    });
  });

  it("rejects malformed tokens", () => {
    expect(() => decodeJwt("invalid-token")).toThrow();
  });

  it("rejects encrypted JWTs", () => {
    expect(() => decodeJwt("a.b.c.d.e")).toThrow(/encrypted/i);
  });

  it("rejects invalid signature encoding", () => {
    expect(() => decodeJwt(`${example}@@@`)).toThrow();
  });

  it("rejects empty input", () => {
    expect(() => decodeJwt("")).toThrow();
  });
});
