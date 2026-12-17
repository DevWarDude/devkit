import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/tools/json-formatter/",
  "/tools/json-to-typescript/",
  "/tools/jwt-decoder/",
  "/tools/uuid-generator/",
  "/tools/hash-generator/",
  "/tools/base64/",
  "/tools/url-encoder/",
  "/tools/regex/",
  "/tools/timestamp/",
  "/tools/text-diff/",
  "/tools/color-converter/",
  "/tools/css-playground/",
];

const themes = ["light", "dark"] as const;

for (const theme of themes) {
  test.describe(`${theme} mode accessibility`, () => {
    test.beforeEach(async ({ page }) => {
      await page.addInitScript((selectedTheme) => {
        localStorage.setItem("theme", selectedTheme);
      }, theme);
    });

    for (const route of routes) {
      test(`${route} has no detectable accessibility violations`, async ({
        page,
      }) => {
        await page.goto(route);

        await expect(page.locator("html")).toHaveClass(
          new RegExp(`\\b${theme}\\b`),
        );

        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

        if (
          route === "/tools/json-formatter/" ||
          route === "/tools/json-to-typescript/"
        ) {
          await expect(
            page.getByRole("textbox", {
              name: "JSON input",
              exact: true,
            }),
          ).toBeVisible();
        }

        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();

        const violations = results.violations.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          description: violation.description,
          elements: violation.nodes.map((node) => node.target),
        }));

        expect(violations).toEqual([]);
      });
    }
  });
}

test("command palette is keyboard accessible", async ({ page }) => {
  await page.goto("/");

  await page.keyboard.press("Control+k");

  const dialog = page.getByRole("dialog");

  await expect(dialog).toBeVisible();

  const input = dialog.getByRole("combobox");

  await expect(input).toBeFocused();

  await input.fill("Timestamp Converter");

  await expect(
    dialog.getByRole("option", {
      name: /Timestamp Converter/i,
    }),
  ).toBeVisible();

  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/\/tools\/timestamp\/?$/);

  await expect(dialog).not.toBeVisible();
});

test("loads Monaco when advanced mode is enabled", async ({ page }) => {
  await page.goto("/tools/json-formatter/");

  await expect(page.locator(".monaco-editor")).toHaveCount(0);

  await page.getByRole("button", { name: "Advanced editor" }).click();

  await expect(page.locator(".monaco-editor").first()).toBeVisible();
});
