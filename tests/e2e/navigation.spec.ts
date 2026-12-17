import { expect, test } from "@playwright/test";

const routes = [
  "json-formatter",
  "json-to-typescript",
  "jwt-decoder",
  "uuid-generator",
  "hash-generator",
  "base64",
  "url-encoder",
  "regex",
  "timestamp",
  "text-diff",
  "color-converter",
  "css-playground",
];

test.describe("DevKit navigation", () => {
  test("dashboard loads successfully", async ({ page }) => {
    const response = await page.goto("/");

    expect(response?.status()).toBe(200);

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  for (const route of routes) {
    test(`${route} loads successfully`, async ({ page }) => {
      const response = await page.goto(`/tools/${route}/`);

      expect(response?.status()).toBe(200);

      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    });
  }

  test("navigates from dashboard to a tool", async ({ page }) => {
    await page.goto("/");

    await page
      .getByRole("link", { name: /Timestamp Converter/i })
      .first()
      .click();

    await expect(page).toHaveURL(/\/tools\/timestamp\/?$/);

    await expect(
      page.getByRole("heading", {
        name: "Timestamp Converter",
        exact: true,
      }),
    ).toBeVisible();
  });

  test("unknown routes return 404", async ({ page }) => {
    const response = await page.goto("/tools/nonexistent-tool/");

    expect(response?.status()).toBe(404);
  });

  test("CSS Playground fits a mobile viewport", async ({ page }) => {
    await page.setViewportSize({
      width: 390,
      height: 844,
    });

    await page.goto("/tools/css-playground/");

    await expect(
      page.getByRole("heading", {
        name: "CSS Playground",
        exact: true,
      }),
    ).toBeVisible();

    await expect
      .poll(() =>
        page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth + 1,
        ),
      )
      .toBe(true);
  });
});
