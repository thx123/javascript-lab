import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.PORT ?? 8123);
// Set LAB_URL to test a deployed copy instead of the local files.
const deployed = process.env.LAB_URL;

export default defineConfig({
  testDir: "tests/browser",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { baseURL: deployed ?? `http://127.0.0.1:${port}/` },
  webServer: deployed
    ? undefined
    : {
        command: "node scripts/serve.js",
        env: { PORT: String(port) },
        url: `http://127.0.0.1:${port}/`,
      },
  projects: [
    { name: "chrome", use: devices["Desktop Chrome"] },
    { name: "firefox", use: devices["Desktop Firefox"] },
    { name: "safari", use: devices["Desktop Safari"] },
  ],
});
