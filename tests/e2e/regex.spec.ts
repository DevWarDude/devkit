import { expect, test } from "@playwright/test";

test.describe("Regex Playground", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/tools/regex/");
  });

  test("highlights matches from the example", async ({ page }) => {
    await page.getByRole("button", { name: "Load example" }).click();

    await page.getByRole("button", { name: "Run regex" }).click();

    await expect(page.locator("mark")).toHaveText([
      "JSON",
      "JWT",
      "UUID",
      "json",
    ]);

    await expect(
      page.getByText("4 matches found.", { exact: true }),
    ).toBeVisible();
  });

  test("reports an invalid regular expression", async ({ page }) => {
    await page.getByLabel("Regular expression").fill("(");

    await page.getByLabel("Test text").fill("Hello World");

    await page.getByRole("button", { name: "Run regex" }).click();

    await expect(page.getByText(/Invalid regular expression/i)).toBeVisible();
  });

  test("handles Unicode matches", async ({ page }) => {
    await page.getByLabel("Regular expression").fill("😀");

    await page.getByLabel("Test text").fill("😀 Hello 😀");

    await page.getByRole("button", { name: "Run regex" }).click();

    await expect(page.locator("mark")).toHaveText(["😀", "😀"]);
  });

  test("terminates an unresponsive worker and recovers", async ({ page }) => {
    const workerRoute = "**/workers/regex.worker.js";

    // Simulate a worker that receives requests but never responds.
    await page.route(workerRoute, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/javascript",
        headers: {
          "cache-control": "no-store",
        },
        body: `
          self.addEventListener("message", () => {});
        `,
      });
    });

    await page.getByRole("button", { name: "Load example" }).click();

    await page.getByRole("button", { name: "Run regex" }).click();

    await expect(
      page.getByText(
        "Evaluation timed out. Try a simpler pattern or shorter text.",
        { exact: true },
      ),
    ).toBeVisible();

    await expect
      .poll(
        () =>
          page
            .workers()
            .filter((worker) =>
              worker.url().endsWith("/workers/regex.worker.js"),
            ).length,
      )
      .toBe(0);

    // Restore the actual worker.
    await page.unroute(workerRoute);

    await page.getByRole("button", { name: "Run regex" }).click();

    await expect(page.locator("mark")).toHaveCount(4);
  });
});
