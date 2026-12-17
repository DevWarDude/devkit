import * as monaco from "monaco-editor/editor";
import { loader } from "@monaco-editor/react";

import "monaco-editor/features/register.all";

import { jsonDefaults } from "monaco-editor/languages/features/json/register";

globalThis.MonacoEnvironment = {
  getWorker(_, label) {
    const filename = label === "json" ? "json.worker.js" : "editor.worker.js";

    return new Worker(`/monaco-workers/${filename}`, {
      type: "module",
    });
  },
};

jsonDefaults.setDiagnosticsOptions({
  validate: true,
  allowComments: false,
  trailingCommas: "error",
  enableSchemaRequest: false,
  schemaRequest: "ignore",
  schemaValidation: "ignore",
  schemas: [],
});

loader.config({ monaco });
