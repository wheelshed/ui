import { expect, test as playwright } from "@playwright/test";

export const test = playwright.extend({
  page: async ({ page }, use) => {
    // Native speech can bypass the browser's muted audio stream on macOS.
    await page.addInitScript(() => {
      if ("speechSynthesis" in window) speechSynthesis.speak = () => {};
    });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    await use(page);
    expect(errors, "Browser console").toEqual([]);
  },
});
export { expect };
