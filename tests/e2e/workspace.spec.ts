import { expect, test } from "@playwright/test";

test.describe("DevKit workspace", () => {
  test("favorite preferences persist after reloading", async ({ page }) => {
    await page.goto("/tools/css-playground/");

    const favorite = page.getByRole("button", {
      name: "Favorite CSS Playground",
      exact: true,
    });

    await expect(favorite).toHaveAttribute("aria-pressed", "false");

    await favorite.click();

    await expect(favorite).toHaveAttribute("aria-pressed", "true");

    await page.reload();

    await expect(favorite).toHaveAttribute("aria-pressed", "true");

    await favorite.click();

    await expect(favorite).toHaveAttribute("aria-pressed", "false");
  });

  test("does not persist regex test input in web storage", async ({ page }) => {
    await page.goto("/tools/regex/");

    const privateInput = "DevKit-private-regression-test-123";

    await page.getByLabel("Regular expression").fill("DevKit");

    await page.getByLabel("Test text").fill(privateInput);

    await page.getByRole("button", { name: "Run regex" }).click();

    await expect(page.locator("mark")).toHaveText("DevKit");

    const storage = await page.evaluate(() => ({
      local: JSON.stringify(localStorage),
      session: JSON.stringify(sessionStorage),
    }));

    expect(storage.local).not.toContain(privateInput);
    expect(storage.session).not.toContain(privateInput);

    await page.reload();

    await expect(page.getByLabel("Test text")).toHaveValue("");
  });
});
