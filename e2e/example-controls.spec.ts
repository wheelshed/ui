import { readFile } from "node:fs/promises";
import { strFromU8, unzipSync } from "fflate";
import { configure, controls, type Settings } from "../apps/docs/src/docs/controls";
import { componentHref } from "../apps/docs/src/docs/registry";
import { localizeExample } from "../scripts/localize-example";
import { expect, test } from "./fixture";

test("every setting edits exactly one typed default in both standalone translations", async () => {
  for (const [id, fields] of Object.entries(controls)) {
    const source = await readFile(`apps/docs/src/examples/${id}.tsx`, "utf8");
    for (const locale of ["en", "zh"] as const) {
      const code = await localizeExample(source, locale);
      const settings: Settings = {};
      for (const { prop, initial, values } of fields) {
        const target = `${prop} = ${JSON.stringify(initial)}`;
        expect(code.split(target), `${id} ${locale} ${prop}`).toHaveLength(2);
        settings[prop] = values?.find((value) => value !== initial) ?? !initial;
      }
      const edited = configure(code, fields, settings);
      for (const [prop, value] of Object.entries(settings)) {
        expect(edited).toContain(`${prop} = ${JSON.stringify(value)}`);
      }
    }
  }
});

test("preview, clipboard and Vite download agree after editing and switching import mode", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: async (text: string) => document.body.setAttribute("data-copy", text) },
    });
  });
  await page.goto(componentHref("button"));
  const frame = page.locator('[data-example="button"]');
  const demo = frame.getByRole("button", { name: "Add to project" });
  await expect(demo).toHaveCSS("height", "32px");
  await frame.getByLabel("Variant").selectOption("destructive");
  await frame.getByRole("button", { name: "lg", exact: true }).click();
  await expect(demo).toHaveCSS("height", "40px");
  await expect(demo).toHaveCSS("background-color", "rgb(172, 35, 53)");
  const loading = frame.getByRole("switch", { name: "Loading" });
  await loading.press("Space");
  await expect(demo).toHaveAttribute("aria-busy", "true");
  await expect(demo).toBeDisabled();
  await loading.press("Space");
  await frame.getByRole("switch", { name: "Disabled" }).click();
  await expect(demo).toBeDisabled();
  await expect(frame.locator(".example-usage code")).toHaveText(
    '<Button variant="destructive" size="lg" disabled>Add to project</Button>',
  );
  await frame.getByRole("button", { name: "Copy JSX snippet" }).click();
  await expect(page.locator("body")).toHaveAttribute(
    "data-copy",
    '<Button variant="destructive" size="lg" disabled>Add to project</Button>',
  );
  await page.getByRole("button", { name: "Copy Markdown" }).click();
  await expect(page.locator("body")).toHaveAttribute("data-copy", /variant = "destructive"/);
  const link = frame.getByRole("link", { name: /Download example project|下载示例项目/ });
  await frame.getByRole("tab", { name: "Code", exact: true }).click();
  for (const local of [true, false]) {
    if (!local) {
      await page.setViewportSize({ width: 320, height: 760 });
      await frame.getByLabel("Import from").selectOption("package");
      await page.getByRole("button", { name: /切换到简体中文/ }).click();
    }
    const snippet = frame.locator("pre code");
    await expect(snippet).toContainText(local ? "@/components/ui/button" : "@wheelshed/ui/button");
    await expect(snippet).toContainText(local ? "Add to project" : "加入项目");
    const code = (await snippet.textContent())!;
    expect(code).toContain('variant = "destructive"');
    expect(code).toContain('size = "lg"');
    expect(code).toContain("disabled = true");
    await frame.getByRole("button", { name: /Copy example code|复制示例代码/ }).click();
    await expect(page.locator("body")).toHaveAttribute("data-copy", code);
    await expect(link).toHaveAttribute("href", /^blob:/);
    const [download] = await Promise.all([page.waitForEvent("download"), link.click()]);
    const files = unzipSync(await readFile(await download.path()));
    expect(strFromU8(files["wheelshed-button/src/example.tsx"]!).trimEnd()).toBe(code);
    expect(!!files["wheelshed-button/src/components/ui/button.tsx"]).toBe(local);
  }
  await frame.getByRole("tab", { name: "预览", exact: true }).click();
  await frame.getByRole("button", { name: "重置示例" }).click();
  await expect(frame.getByRole("button", { name: "加入项目" })).toBeEnabled();
  await expect(frame.getByRole("button", { name: "md", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(link).toHaveAttribute("href", "/ui/projects/zh/package/wheelshed-button.zip");
});

test("switch defaults remount the live example, while disabled preserves the user's state", async ({
  page,
}) => {
  await page.goto(componentHref("switch"));
  const frame = page.locator('[data-example="switch"]');
  const demo = frame.getByRole("switch", { name: "Autosave" });
  await expect(demo).toBeChecked();
  await frame.getByRole("switch", { name: "Start checked" }).click();
  await expect(demo).not.toBeChecked();
  await demo.press("Space");
  await frame.getByRole("switch", { name: "Disabled" }).click();
  await expect(demo).toBeChecked();
  await expect(demo).toHaveAttribute("data-disabled", "");
});

test("an invalid project only offers retry, never a stale original or edited ZIP", async ({
  page,
}) => {
  await page.route(
    "**/projects/**/*.zip",
    (route) => route.fulfill({ body: "invalid zip", contentType: "application/zip" }),
    { times: 1 },
  );
  await page.goto(componentHref("button"));
  const frame = page.locator('[data-example="button"]');
  await frame.getByLabel("Variant").selectOption("danger");
  const retry = frame.getByRole("button", { name: /Retry/ });
  await expect(retry).toBeVisible();
  await expect(frame.locator("a[download]")).toHaveCount(0);
  await retry.click();
  await expect(frame.locator("a[download]")).toHaveAttribute("href", /^blob:/);
});
