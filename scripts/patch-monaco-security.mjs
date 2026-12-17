import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";

const EXPECTED_MONACO_VERSION = "0.58.0";
const EXPECTED_DOMPURIFY_VERSION = "3.5.1";

const packageUrl = new URL(
  "../node_modules/monaco-editor/package.json",
  import.meta.url,
);

const sanitizerUrl = new URL(
  "../node_modules/monaco-editor/esm/vs/base/browser/dompurify/dompurify.js",
  import.meta.url,
);

const monacoPackage = JSON.parse(await readFile(packageUrl, "utf8"));

if (monacoPackage.version !== EXPECTED_MONACO_VERSION) {
  throw new Error(
    "Monaco version changed. Review the security patch before continuing.",
  );
}

const requireFromMonaco = createRequire(sanitizerUrl);
const dompurify = requireFromMonaco("dompurify");

if (dompurify.version !== EXPECTED_DOMPURIFY_VERSION) {
  throw new Error(`Unexpected DOMPurify version: ${dompurify.version}`);
}

const replacement = [
  "// DevKit temporary security patch.",
  "// GHSA-qm7q-q8h9-jg8q",
  "// GHSA-hrxw-jjj6-2g2j",
  'export { default } from "dompurify";',
  "",
].join("\n");

const currentSource = await readFile(sanitizerUrl, "utf8");

if (currentSource !== replacement) {
  if (!currentSource.includes("3.4.17")) {
    throw new Error(
      "Unexpected Monaco sanitizer source. Review before patching.",
    );
  }

  await writeFile(sanitizerUrl, replacement, "utf8");
}

const { default: patchedSanitizer } = await import(sanitizerUrl.href);

if (patchedSanitizer.version !== EXPECTED_DOMPURIFY_VERSION) {
  throw new Error("Monaco sanitizer verification failed.");
}

console.log(
  `[DevKit Security] Monaco DOMPurify verified: ${patchedSanitizer.version}`,
);
