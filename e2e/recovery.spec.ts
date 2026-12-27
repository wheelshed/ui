import { expect, test } from "@playwright/test";
import { componentHref } from "../apps/docs/src/docs/registry";

// These tests deliberately fail HTTP requests, so they don't use the console-error fixture.
test("one lost lazy chunk reloads the latest HTML and preserves the deep link", async ({
  page,
}) => {
  let failed = false;
  const navigations: string[] = [];
  page.on("request", (request) => {
    if (request.isNavigationRequest()) navigations.push(request.url());
  });
  await page.route(/\/assets\/combobox-[^/]+\.js$/, async (route) => {
    if (failed) return route.continue();
    failed = true;
    await route.fulfill({ status: 404, contentType: "text/plain", body: "Gone" });
  });
  const href = `${componentHref("combobox")}?section=ex-multiple`;
  await page.goto(href, { waitUntil: "commit" });
  await expect(page.locator("#ex-multiple")).toBeInViewport();
  await expect(page.getByRole("heading", { name: "Combobox", level: 1 })).toBeVisible();
  await expect(page).toHaveURL(href);
  expect(failed).toBeTruthy();
  expect(navigations).toHaveLength(2);
  expect(navigations[1]).toContain("_ws_retry=");
});

test("a persistent missing entry stops after one retry, with a keyboard recovery action", async ({
  page,
}) => {
  let requests = 0;
  const entry = /\/assets\/index-[^/]+\.js$/;
  await page.route(entry, async (route) => {
    requests++;
    await route.fulfill({ status: 404, body: "Gone" });
  });
  await page.addInitScript(() => localStorage.setItem("ws-ui-locale", "zh"));
  const href = componentHref("slider");
  await page.goto(href, { waitUntil: "commit" });
  const retry = page.getByRole("button", { name: "重新载入" });
  await expect(retry).toBeFocused();
  await expect(page).toHaveURL(href);
  expect(requests).toBe(2);
  await page.unroute(entry);
  await retry.press("Enter");
  await expect(page.getByRole("heading", { level: 1, name: /Slider/ })).toBeVisible();
  expect(requests).toBe(2);
});
