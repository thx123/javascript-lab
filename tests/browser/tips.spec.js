import { test, expect, openStep } from "./fixture.js";

const tooltip = page => page.getByRole("tooltip");
const phrase = page => page.getByRole("button", { name: "at least two seconds" });
const heading = page => page.locator("#workshop h2");

test("a tip opens on hover, stays after a click and closes with Escape", async ({ page }) => {
  await openStep(page, 3);
  await expect(tooltip(page)).toHaveCount(0);

  await phrase(page).hover();
  await expect(tooltip(page)).toContainText("waits for its turn");
  await expect(phrase(page)).toHaveAttribute("aria-expanded", "true");
  await tooltip(page).hover(); // The mouse can go into the box.
  await expect(tooltip(page)).toBeVisible();
  await page.mouse.move(0, 0);
  await expect(tooltip(page)).toHaveCount(0);

  await phrase(page).click();
  await page.mouse.move(0, 0);
  await expect(tooltip(page)).toBeVisible();
  await phrase(page).click();
  await expect(tooltip(page)).toHaveCount(0);
  await expect(phrase(page)).toHaveAttribute("aria-expanded", "false");

  await phrase(page).press("Enter");
  await expect(tooltip(page)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(tooltip(page)).toHaveCount(0);

  await phrase(page).click();
  await heading(page).click();
  await expect(tooltip(page)).toHaveCount(0);
  await expect(page).toHaveURL(/#pair\/3$/);
});

test("a tip that was clicked stays while the page scrolls, until its phrase is gone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 800, height: 500 });
  await openStep(page, 3);
  await phrase(page).click();
  for (const block of ["start", "end"]) {
    await phrase(page).evaluate((button, block) => button.scrollIntoView({ block }), block);
    await expect(tooltip(page)).toBeInViewport({ ratio: 1 });
  }
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(tooltip(page)).toHaveCount(0);
});

test("a tip left open doesn't stop the next ones after Back", async ({ page }) => {
  await openStep(page, 3);
  await page.getByRole("button", { name: "Next step" }).click();
  await page.getByRole("button", { name: "Topic map" }).click();
  await page.goto("./#pair/3");
  await phrase(page).click();
  await expect(tooltip(page)).toBeVisible();
  await page.goBack();
  await expect(tooltip(page)).toHaveCount(0);
  await page.goForward();
  await page.mouse.move(0, 0);
  await phrase(page).hover();
  await expect(tooltip(page)).toBeVisible();
});

test("a tip opens when the keyboard reaches its phrase", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Safari doesn't Tab to buttons by default.");
  await openStep(page, 3);
  await page.getByRole("button", { name: "Next step" }).focus();
  await page.keyboard.press("Tab");
  await expect(phrase(page)).toBeFocused();
  await expect(tooltip(page)).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(tooltip(page)).toHaveCount(0);
});

test.describe("with a touch screen", () => {
  test.use({ hasTouch: true });

  test("a tap opens and closes a tip", async ({ page }) => {
    await openStep(page, 3);
    await phrase(page).tap();
    await expect(tooltip(page)).toBeVisible();
    await phrase(page).tap();
    await expect(tooltip(page)).toHaveCount(0);
    await phrase(page).tap();
    await heading(page).tap();
    await expect(tooltip(page)).toHaveCount(0);
  });
});

test("every open tip stays on a 320px screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const link of ["#pair/3", "#data-types", "#data-storage"]) {
    await page.goto(`./${link}`);
    const phrases = page.locator(".tip-btn").filter({ visible: true });
    await expect(phrases).toHaveCount(1);
    await phrases.click();
    await expect(tooltip(page)).toBeVisible();
    const { left, right, extra } = await tooltip(page).evaluate(box => ({
      ...box.getBoundingClientRect().toJSON(),
      extra: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    }));
    expect(extra, link).toBe(0);
    expect(left, link).toBeGreaterThanOrEqual(0);
    expect(right, link).toBeLessThanOrEqual(320);
  }
});

test("links in a topic's rows lead to their lessons", async ({ page }) => {
  await page.goto("./#first-steps");
  const rows = page.locator("#detail .explain .pairs > li");
  await expect(rows).toHaveCount(4);
  await expect(rows.nth(1)).toHaveText(/^Conditions\s*decide what happens$/);
  await expect(rows.getByRole("link", { name: "Conditions" })).toHaveAttribute(
    "href",
    "https://javascript.info/ifelse",
  );
});
