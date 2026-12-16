import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { tools } from "@/config/tools";

describe("DevKit Tool Registry", () => {
  it("contains all twelve planned tools", () => {
    expect(tools).toHaveLength(12);
  });

  it("contains unique tool identifiers", () => {
    const ids = tools.map((tool) => tool.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it("contains unique tool routes", () => {
    const routes = tools.map((tool) => tool.href);

    expect(new Set(routes).size).toBe(routes.length);
  });

  it.each(tools)("$name has an existing page", (tool) => {
    expect(tool.href).toBe(`/tools/${tool.id}`);

    const page = new URL(
      `../../src/app/tools/${tool.id}/page.tsx`,
      import.meta.url,
    );

    expect(existsSync(page)).toBe(true);
  });
});
