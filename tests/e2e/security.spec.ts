import { expect, test } from "@playwright/test";

test.use({
  serviceWorkers: "block",
});

test.describe("DevKit security and privacy", () => {
  test("processes regex input without external requests", async ({
    page,
    context,
    baseURL,
  }) => {
    if (!baseURL) {
      throw new Error("Playwright baseURL is missing.");
    }

    const origin = new URL(baseURL).origin;
    const privateInput = "DevKit-Private-Test-123";

    const unexpectedRequests: string[] = [];

    await context.route(/^https?:\/\//, async (route) => {
      const request = route.request();
      const url = new URL(request.url());

      const containsPrivateInput =
        url.href.includes(privateInput) ||
        Boolean(request.postData()?.includes(privateInput));

      const unexpected =
        url.origin !== origin ||
        !["GET", "HEAD"].includes(request.method()) ||
        containsPrivateInput;

      if (unexpected) {
        unexpectedRequests.push(request.url());
        await route.abort();
        return;
      }

      await route.continue();
    });

    await page.goto("/tools/regex/");

    await page.getByLabel("Regular expression").fill("DevKit");

    await page.getByLabel("Test text").fill(privateInput);

    await page.getByRole("button", { name: "Run regex" }).click();

    await expect(page.locator("mark")).toHaveText("DevKit");

    const storage = await page.evaluate(() => ({
      local: JSON.stringify(localStorage),
      session: JSON.stringify(sessionStorage),
      cookies: document.cookie,
    }));

    expect(JSON.stringify(storage)).not.toContain(privateInput);

    await page.reload();

    await expect(page.getByLabel("Test text")).toHaveValue("");

    expect(unexpectedRequests).toEqual([]);
  });

  test("renders HTML input as text rather than markup", async ({ page }) => {
    await page.goto("/tools/regex/");

    const input = '<img src="/devkit-security-probe.png">';

    await page.getByLabel("Regular expression").fill(".+");

    await page.getByLabel("Test text").fill(input);

    await page.getByRole("button", { name: "Run regex" }).click();

    await expect(page.locator("mark")).toHaveText(input);

    await expect(
      page.locator('img[src="/devkit-security-probe.png"]'),
    ).toHaveCount(0);
  });
});
