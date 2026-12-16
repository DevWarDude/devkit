export type UrlEncodingMode = "component" | "uri" | "form";

const MAX_INPUT_LENGTH = 1_000_000;

function validateInput(input: string): void {
  if (input.length > MAX_INPUT_LENGTH) {
    throw new Error("Input exceeds the maximum size.");
  }

  if (/[\uD800-\uDFFF]/u.test(input)) {
    throw new Error("Input contains invalid Unicode.");
  }
}

export function encodeUrl(
  input: string,
  mode: UrlEncodingMode = "component",
): string {
  validateInput(input);

  switch (mode) {
    case "component":
      return encodeURIComponent(input);

    case "uri":
      return encodeURI(input);

    case "form":
      return encodeURIComponent(input)
        .replace(
          /[!'()~]/g,
          (character) =>
            `%${character.charCodeAt(0).toString(16).toUpperCase()}`,
        )
        .replace(/%20/g, "+");

    default:
      throw new Error("Unsupported encoding mode.");
  }
}

export function decodeUrl(
  input: string,
  mode: UrlEncodingMode = "component",
): string {
  validateInput(input);

  try {
    switch (mode) {
      case "component":
        return decodeURIComponent(input);

      case "uri":
        return decodeURI(input);

      case "form":
        return decodeURIComponent(input.replace(/\+/g, " "));

      default:
        throw new Error("Unsupported encoding mode.");
    }
  } catch (error) {
    if (error instanceof URIError) {
      throw new Error("Invalid percent encoding or UTF-8 sequence.");
    }

    throw error;
  }
}
