import { expect } from "@playwright/test";
import { createBdd } from "playwright-bdd";

const { Before, Given, When, Then } = createBdd();

Before(async ({ page }) => {
  // No external call (aerodrome base, map tiles): the tests must not depend on the network
  await page.route(url => url.hostname !== "localhost", route => route.abort());
  await page.goto("/");
});

const CHARACTERISTICS = ["#conso", "#inut", "#capa"];

Given("{int} L of fuel on board", ({ page }, litres) => page.locator("#fob").fill(String(litres)));

When("the application opens", ({ page }) => page.goto("/"));

When("the pilot selects the aircraft {string}", ({ page }, registration) =>
  page.getByLabel("Avion").selectOption(registration));

Then("the \"Avion\" field lists {string}", ({ page }, registrations) =>
  expect(page.getByLabel("Avion").locator("option")).toHaveText(registrations.split(", ")));

Then("the selected aircraft is {string}", ({ page }, registration) =>
  expect(page.getByLabel("Avion")).toHaveValue(registration));

Then("the system displays a consumption of {int} L\\/h, {int} L of unusable fuel and a capacity of {int} L",
  async ({ page }, ...values) => {
    for (const [i, selector] of CHARACTERISTICS.entries())
      await expect(page.locator(selector)).toHaveText(String(values[i]));
  });

Then("these characteristics cannot be edited", async ({ page }) => {
  for (const selector of CHARACTERISTICS)
    await expect(page.locator(`${selector}:not(input, select, textarea, [contenteditable])`)).toBeVisible();
});

Then("the usable fuel is {string}", ({ page }, text) => expect(page.locator("#usable")).toHaveText(text));

Then("the endurance is {string}", ({ page }, text) => expect(page.locator("#endurance")).toHaveText(text));

Then("the verdict reports that {int} L exceeds the {int} L capacity", async ({ page }, onBoard, capacity) => {
  await expect(page.locator("#verdict")).toContainText(`Quantité saisie (${onBoard} L) supérieure à la capacité`);
  await expect(page.locator("#verdict")).toContainText(`(${capacity} L)`);
});
