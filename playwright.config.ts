import { existsSync } from "node:fs";
import { defineConfig } from "@playwright/test";

const localChrome = existsSync("/Applications/Google Chrome.app");
const baseURL = "http://127.0.0.1:5190/ui/";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  workers: 3,
  timeout: 30_000,
  expect: { timeout: 6000 },
  reporter: "list",
  use: {
    baseURL,
    launchOptions: { args: ["--mute-audio"] },
    channel: localChrome ? "chrome" : undefined,
    locale: "en",
    colorScheme: "light",
    viewport: { width: 1360, height: 900 },
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: "pnpm --filter @wheelshed/docs preview --host 127.0.0.1 --port 5190 --strictPort",
    url: baseURL,
    reuseExistingServer: true,
    timeout: 30_000,
  },
});
