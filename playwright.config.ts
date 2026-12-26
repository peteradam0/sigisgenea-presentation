import { defineConfig, devices } from "@playwright/test";

const localAddress = "http://localhost:8788";

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env["CI"]),
  use: { baseURL: localAddress, trace: "retain-on-failure" },
  projects: [
    {
      name: "chrome",
      use: { ...devices["Desktop Chrome"], channel: "chrome" },
    },
  ],
  webServer: {
    command: "npm run build && npx wrangler dev --port 8788",
    url: `${localAddress}/en/`,
    reuseExistingServer: !process.env["CI"],
    timeout: 120_000,
  },
});
