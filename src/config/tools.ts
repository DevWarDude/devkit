import {
  Braces,
  FileCode,
  Diff,
  ShieldCheck,
  Binary,
  Link2,
  Fingerprint,
  Hash,
  Regex,
  Clock,
  Palette,
  CodeXml,
  type LucideIcon,
} from "lucide-react";

type Tool = {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  href?: string;
};

type ToolGroup = {
  id: string;
  name: string;
  tools: Tool[];
};

export const toolGroups: ToolGroup[] = [
  {
    id: "data",
    name: "Data tools",
    tools: [
      {
        id: "json-formatter",
        name: "JSON Formatter",
        description: "Format, validate and minify JSON.",
        icon: Braces,
        href: "/tools/json-formatter",
      },
      {
        id: "json-to-typescript",
        name: "JSON to TypeScript",
        description: "Convert JSON into TypeScript types.",
        icon: FileCode,
        href: "/tools/json-to-typescript",
      },
      {
        id: "text-diff",
        name: "Text Diff",
        description: "Compare text and identify additions and deletions.",
        icon: Diff,
        href: "/tools/text-diff",
      },
    ],
  },
  {
    id: "encoding",
    name: "Encoding & security",
    tools: [
      {
        id: "jwt-decoder",
        name: "JWT Decoder",
        description: "Inspect JWT headers and payloads.",
        icon: ShieldCheck,
        href: "/tools/jwt-decoder",
      },
      {
        id: "base64",
        name: "Base64 Converter",
        description: "Encode and decode Base64 strings.",
        icon: Binary,
        href: "/tools/base64",
      },
      {
        id: "url-encoder",
        name: "URL Encoder",
        description: "Encode and decode URLs and query parameter values.",
        icon: Link2,
        href: "/tools/url-encoder",
      },
    ],
  },
  {
    id: "generators",
    name: "Generators",
    tools: [
      {
        id: "uuid-generator",
        name: "UUID Generator",
        description: "Generate unique identifiers.",
        icon: Fingerprint,
        href: "/tools/uuid-generator",
      },
      {
        id: "hash-generator",
        name: "Hash Generator",
        description: "Generate cryptographic hashes.",
        icon: Hash,
        href: "/tools/hash-generator",
      },
    ],
  },
  {
    id: "utilities",
    name: "Utilities",
    tools: [
      {
        id: "regex",
        name: "Regex Playground",
        description:
          "Test patterns, highlight matches and inspect capture groups.",
        icon: Regex,
        href: "/tools/regex",
      },
      {
        id: "timestamp",
        name: "Timestamp Converter",
        description: "Convert Unix timestamps, ISO dates, UTC and local time.",
        icon: Clock,
        href: "/tools/timestamp",
      },
      {
        id: "color-converter",
        name: "Color Converter",
        description: "Convert HEX, RGB and HSL color formats.",
        icon: Palette,
        href: "/tools/color-converter",
      },
      {
        id: "css-playground",
        name: "CSS Playground",
        description: "Experiment with CSS properties and live previews.",
        icon: CodeXml,
        href: "/tools/css-playground",
      },
    ],
  },
];

export const tools = toolGroups.flatMap((group) => group.tools);
