export type RgbaColor = {
  r: number;
  g: number;
  b: number;
  a: number;
};

const MAX_INPUT_LENGTH = 128;

function parseNumber(value: string): number {
  if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(value)) {
    throw new Error("Invalid numeric color value.");
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    throw new Error("Invalid numeric color value.");
  }

  return number;
}

function validateRange(value: number, min: number, max: number): number {
  if (value < min || value > max) {
    throw new Error(`Color value must be between ${min} and ${max}.`);
  }

  return value;
}

function parseAlpha(value?: string): number {
  if (value === undefined) return 1;

  if (value.endsWith("%")) {
    return validateRange(parseNumber(value.slice(0, -1)), 0, 100) / 100;
  }

  return validateRange(parseNumber(value), 0, 1);
}

function parseRgbChannel(value: string): number {
  if (value.endsWith("%")) {
    const percentage = validateRange(parseNumber(value.slice(0, -1)), 0, 100);

    return Math.round((percentage * 255) / 100);
  }

  return Math.round(validateRange(parseNumber(value), 0, 255));
}

function parsePercentage(value: string): number {
  if (!value.endsWith("%")) {
    throw new Error("Saturation and lightness must be percentages.");
  }

  return validateRange(parseNumber(value.slice(0, -1)), 0, 100) / 100;
}

function parseHex(input: string): RgbaColor {
  let hex = input.slice(1);

  if (!/^[\da-f]+$/i.test(hex)) {
    throw new Error("Invalid HEX color.");
  }

  if (hex.length === 3 || hex.length === 4) {
    hex = [...hex].map((character) => character.repeat(2)).join("");
  }

  if (hex.length !== 6 && hex.length !== 8) {
    throw new Error("HEX colors must contain 3, 4, 6 or 8 digits.");
  }

  return {
    r: Number.parseInt(hex.slice(0, 2), 16),
    g: Number.parseInt(hex.slice(2, 4), 16),
    b: Number.parseInt(hex.slice(4, 6), 16),
    a: hex.length === 8 ? Number.parseInt(hex.slice(6, 8), 16) / 255 : 1,
  };
}

function parseArguments(body: string) {
  let channels: string[];
  let alpha: string | undefined;

  if (body.includes(",")) {
    const parts = body.split(",").map((part) => part.trim());

    channels = parts.slice(0, 3);
    alpha = parts[3];

    if (parts.length !== 3 && parts.length !== 4) {
      throw new Error("Invalid color arguments.");
    }
  } else {
    const parts = body.split("/");

    if (parts.length > 2) {
      throw new Error("Invalid opacity value.");
    }

    channels = parts[0].trim().split(/\s+/);
    alpha = parts[1]?.trim();
  }

  if (channels.length !== 3 || channels.some((channel) => !channel)) {
    throw new Error("Expected three color channels.");
  }

  return {
    channels,
    alpha: parseAlpha(alpha),
  };
}

function hslToRgb(
  hue: number,
  saturation: number,
  lightness: number,
  alpha: number,
): RgbaColor {
  const h = ((hue % 360) + 360) % 360;

  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;

  const x = chroma * (1 - Math.abs(((h / 60) % 2) - 1));

  const m = lightness - chroma / 2;

  let r = 0;
  let g = 0;
  let b = 0;

  if (h < 60) {
    r = chroma;
    g = x;
  } else if (h < 120) {
    r = x;
    g = chroma;
  } else if (h < 180) {
    g = chroma;
    b = x;
  } else if (h < 240) {
    g = x;
    b = chroma;
  } else if (h < 300) {
    r = x;
    b = chroma;
  } else {
    r = chroma;
    b = x;
  }

  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255),
    a: alpha,
  };
}

export function parseColor(input: string): RgbaColor {
  const value = input.trim().toLowerCase();

  if (!value) {
    throw new Error("Please enter a color.");
  }

  if (value.length > MAX_INPUT_LENGTH) {
    throw new Error("Color input is too long.");
  }

  if (value.startsWith("#")) {
    return parseHex(value);
  }

  const match = value.match(/^(rgba?|hsla?)\(([^()]*)\)$/);

  if (!match) {
    throw new Error("Enter a valid HEX, RGB or HSL color.");
  }

  const [, format, body] = match;

  const { channels, alpha } = parseArguments(body);

  if (format.startsWith("rgb")) {
    return {
      r: parseRgbChannel(channels[0]),
      g: parseRgbChannel(channels[1]),
      b: parseRgbChannel(channels[2]),
      a: alpha,
    };
  }

  return hslToRgb(
    parseNumber(channels[0].replace(/deg$/, "")),
    parsePercentage(channels[1]),
    parsePercentage(channels[2]),
    alpha,
  );
}

function rgbToHsl(color: RgbaColor) {
  const r = color.r / 255;
  const g = color.g / 255;
  const b = color.b / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  const lightness = (max + min) / 2;

  let hue = 0;
  let saturation = 0;

  if (delta !== 0) {
    saturation = delta / (1 - Math.abs(2 * lightness - 1));

    if (max === r) {
      hue = ((g - b) / delta) % 6;
    } else if (max === g) {
      hue = (b - r) / delta + 2;
    } else {
      hue = (r - g) / delta + 4;
    }

    hue = (hue * 60 + 360) % 360;
  }

  return {
    h: Number(hue.toFixed(2)) % 360,
    s: Number((saturation * 100).toFixed(2)),
    l: Number((lightness * 100).toFixed(2)),
  };
}

function toHex(value: number): string {
  return Math.round(value).toString(16).padStart(2, "0").toUpperCase();
}

export function formatColor(color: RgbaColor) {
  const { r, g, b, a } = color;
  const { h, s, l } = rgbToHsl(color);

  const hexRgb = `#${toHex(r)}${toHex(g)}${toHex(b)}`;

  return {
    hexRgb,

    hex: a === 1 ? hexRgb : `${hexRgb}${toHex(a * 255)}`,

    rgb: a === 1 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${a})`,

    hsl: a === 1 ? `hsl(${h}, ${s}%, ${l}%)` : `hsla(${h}, ${s}%, ${l}%, ${a})`,
  };
}
