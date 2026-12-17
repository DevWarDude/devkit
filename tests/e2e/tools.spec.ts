import { expect, test } from "@playwright/test";

test.describe("Timestamp Converter", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/tools/timestamp/");
  });

  test("converts Unix seconds", async ({ page }) => {
    await page.getByLabel("Timestamp or date").fill("1704067200");

    await page
      .getByRole("button", {
        name: "Convert",
        exact: true,
      })
      .click();

    await expect(
      page.getByText("1704067200000", { exact: true }),
    ).toBeVisible();

    await expect(
      page.getByText("2024-01-01T00:00:00.000Z", {
        exact: true,
      }),
    ).toBeVisible();

    await expect(page.getByText("Africa/Lagos", { exact: true })).toBeVisible();
  });

  test("rejects an invalid timestamp", async ({ page }) => {
    await page.getByLabel("Timestamp or date").fill("invalid");

    await page
      .getByRole("button", {
        name: "Convert",
        exact: true,
      })
      .click();

    await expect(
      page.getByText(
        "Enter valid Unix seconds with up to three decimal places.",
        { exact: true },
      ),
    ).toBeVisible();
  });

  test("generates the current timestamp", async ({ page }) => {
    await page.getByRole("button", { name: "Use current time" }).click();

    await expect(page.getByLabel("Input format")).toHaveValue("milliseconds");

    await expect(page.getByLabel("Timestamp or date")).toHaveValue(/^\d{13}$/);

    await expect(
      page.getByText("Timestamp converted successfully."),
    ).toBeVisible();
  });
});

test.describe("Text Diff Checker", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/tools/text-diff/");
  });

  test("displays additions and deletions", async ({ page }) => {
    await page
      .getByLabel("Original text", { exact: true })
      .fill("alpha\nold\n");

    await page
      .getByLabel("Modified text", { exact: true })
      .fill("alpha\nnew\nextra\n");

    await page.getByRole("button", { name: "Compare text" }).click();

    await expect(page.getByRole("cell", { name: /old/ })).toBeVisible();

    await expect(page.getByRole("cell", { name: /new/ })).toBeVisible();

    await expect(page.getByRole("cell", { name: /extra/ })).toBeVisible();

    await page.getByRole("checkbox", { name: "Show only changes" }).check();

    await expect(page.getByRole("cell", { name: /alpha/ })).toHaveCount(0);
  });

  test("swaps the original and modified text", async ({ page }) => {
    await page.getByLabel("Original text", { exact: true }).fill("A");
    await page.getByLabel("Modified text", { exact: true }).fill("B");

    await page.getByRole("button", { name: "Swap", exact: true }).click();

    await expect(page.getByLabel("Original text", { exact: true })).toHaveValue(
      "B",
    );

    await expect(page.getByLabel("Modified text", { exact: true })).toHaveValue(
      "A",
    );
  });
});

test.describe("Color Converter", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/tools/color-converter/");
  });

  test("converts RGB to hexadecimal", async ({ page }) => {
    await page
      .getByLabel("Color value", { exact: true })
      .fill("rgb(255, 0, 0)");

    await expect(page.getByText("#FF0000", { exact: true })).toBeVisible();

    await expect(
      page.getByText("hsl(0, 100%, 50%)", {
        exact: true,
      }),
    ).toBeVisible();
  });

  test("rejects invalid colors", async ({ page }) => {
    const input = page.getByLabel("Color value", {
      exact: true,
    });

    await input.fill("#ZZZZZZ");

    await expect(input).toHaveAttribute("aria-invalid", "true");

    await expect(
      page.getByText("Enter a valid color to view its formats."),
    ).toBeVisible();
  });

  test("supports transparent colors", async ({ page }) => {
    await page
      .getByLabel("Color value", { exact: true })
      .fill("rgba(255, 0, 0, 0.5)");

    await expect(page.getByText("#FF000080", { exact: true })).toBeVisible();
  });
});

test.describe("CSS Playground", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/tools/css-playground/");
  });

  test("updates generated CSS when settings change", async ({ page }) => {
    const code = page.locator("pre code");

    await expect(code).toContainText("border-radius: 16px;");

    await page.getByRole("slider", { name: /Border radius/i }).press("Home");

    await expect(code).toContainText("border-radius: 0px;");

    await page.getByRole("checkbox", { name: "Enable shadow" }).uncheck();

    await expect(code).toContainText("box-shadow: none;");
  });

  test("resets settings", async ({ page }) => {
    await page.getByRole("slider", { name: /Border radius/i }).press("Home");

    await page.getByRole("button", { name: "Reset settings" }).click();

    await expect(page.locator("pre code")).toContainText(
      "border-radius: 16px;",
    );
  });

  test("copies generated CSS to the clipboard", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);

    await page
      .getByRole("button", {
        name: "Copy CSS",
        exact: true,
      })
      .click();

    await expect(page.getByText("CSS copied to clipboard.")).toBeVisible();

    const copied = await page.evaluate(() => navigator.clipboard.readText());

    expect(copied).toContain(".preview-card {");
    expect(copied).toContain("border-radius: 16px;");
  });
});
