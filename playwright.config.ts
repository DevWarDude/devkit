import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",

  fullyParallel: true,

  forbidOnly: Boolean(process.env.CI),

  retries: process.env.CI ? 2 : 0,

  workers: 2,

  timeout: 30_000,

  reporter: [["list"], ["html", { open: "never" }]],

  use: {
    baseURL: "http://127.0.0.1:4173",

    trace: "retain-on-failure",

    screenshot: "only-on-failure",

    timezoneId: "Africa/Lagos",
  },

  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
      },
    },
  ],

  webServer: {
    command:
      "npm run build && python3 -m http.server 4173 --bind 127.0.0.1 --directory out",

    url: "http://127.0.0.1:4173",

    reuseExistingServer: false,

    timeout: 240_000,
  },
});
