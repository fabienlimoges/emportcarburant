import { defineConfig } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";

const url = "http://localhost:4173";

export default defineConfig({
  testDir: defineBddConfig({ features: "e2e/features/*.feature", steps: "e2e/*.steps.js" }),
  // Show each scenario with its requirement ID, in CI too (the default there is one dot per test)
  reporter: "list",
  // Installed Chrome (also present on GitHub ubuntu runners): no browser to download
  use: { baseURL: url, channel: "chrome" },
  webServer: { command: "npm run build && npm run preview -- --port 4173 --strictPort", url },
});
