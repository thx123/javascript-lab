import { test, expect } from "./fixture.js";

const helpButton = page => page.getByRole("button", { name: "New here? How to use this page" });
const guide = page => page.getByRole("dialog", { name: "How to use this page" });

test("the guide opens without moving the lesson and stays on screen", async ({ page }) => {
  for (const width of [1350, 820, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./");
    const lessonTop = () => page.locator("#ladder").evaluate(el => el.getBoundingClientRect().top);
    const before = await lessonTop();
    await helpButton(page).click();
    await expect(guide(page)).toBeVisible();
    expect(await lessonTop()).toBe(before);
    const box = await guide(page).boundingBox();
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(width);
    await page.keyboard.press("Escape");
    await expect(guide(page)).toBeHidden();
  }
});

test("the guide button is bright until its first click, then stays quiet", async ({ page }) => {
  const yellow = "rgb(247, 223, 30)";
  await page.goto("./");
  await expect(helpButton(page)).toHaveCSS("background-color", yellow);
  await page.reload();
  await expect(helpButton(page)).toHaveCSS("background-color", yellow);
  await helpButton(page).click();
  await guide(page).getByRole("button", { name: "Close" }).click();
  await expect(guide(page)).toBeHidden();
  await expect(helpButton(page)).toHaveCSS("background-color", "rgb(20, 24, 32)");
  await page.reload();
  await expect(helpButton(page)).toHaveCSS("background-color", "rgb(20, 24, 32)");
});

test("the guide button changes at once with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  await helpButton(page).click();
  await expect(helpButton(page)).toHaveCSS("transition-duration", "0s");
});

test("the page starts dark and remembers a new theme", async ({ page }) => {
  const theme = page.getByRole("combobox", { name: "Color theme" });
  await page.goto("./");
  await expect(theme).toHaveValue("dark");
  await theme.selectOption("light");
  await page.reload();
  await expect(theme).toHaveValue("light");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("the page works when storage is blocked", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("Blocked");
      },
    });
  });
  await page.goto("./");
  await expect(page.locator("#workshop h2")).toBeVisible();
  await helpButton(page).click();
  await expect(guide(page)).toBeVisible();
});

test("the tabs and search box fit at every width", async ({ page }) => {
  await page.goto("./#typescript");
  for (let width = 320; width <= 1400; width += 9) {
    await page.setViewportSize({ width, height: 900 });
    const { extra, search } = await page.evaluate(() => ({
      extra: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      search: document.querySelector("#q").offsetWidth,
    }));
    expect(extra, `sideways scroll at ${width}px`).toBe(0);
    expect(search, `search box at ${width}px`).toBeGreaterThan(90);
  }
});

for (const width of [1280, 1009, 820, 700, 390, 320]) {
  test(`nothing scrolls sideways at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const link of ["#pair/1", "#pair/5", "#pair/8", "#path/5/1", "#async", "#typescript"]) {
      await page.goto(`./${link}`);
      // Open every folded part, because hidden text can't be too wide.
      await page.evaluate(() => {
        for (const part of document.querySelectorAll("details")) part.open = true;
      });
      const extra = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(extra, link).toBe(0);
    }
  });
}
