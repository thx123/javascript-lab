import { test, expect } from "./fixture.js";

const tab = page => page.getByRole("navigation").getByRole("button", { name: "TypeScript" });
const stops = page => page.locator(".stops > li");

test("each stop links to the Handbook, its topic and its own code", async ({ page }) => {
  await page.goto("./#typescript");
  await expect(stops(page)).toHaveCount(9);
  for (const stop of await stops(page).all()) {
    await expect(stop.locator('a[href*="/docs/handbook/"]')).toHaveCount(1);
    await expect(stop.locator("pre i")).toHaveText(/^\/\/ Error/);
    const code = await stop.locator("pre").textContent();
    const tryIt = stop.getByRole("link", { name: "Try it" });
    if (code.includes("import ")) await expect(tryIt).toHaveCount(0);
    else {
      const { hash } = new URL(await tryIt.getAttribute("href"));
      expect(decodeURIComponent(hash.replace("#src=", ""))).toBe(code);
    }
  }
  await stops(page).nth(1).getByRole("button", { name: "Objects" }).click();
  await expect(page).toHaveURL(/#object-basics$/);
});

for (const width of [1280, 390]) {
  test(`a topic points to TypeScript after its lessons at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("./#first-steps");
    const pointer = page.locator(".next-typescript");
    await expect(pointer).toContainText("TypeScript remembers what kind of value");
    const seeAll = pointer.getByRole("button", { name: "See all 9" });
    // Only the tabs say which view is on.
    await expect(seeAll).not.toHaveAttribute("aria-pressed");
    await seeAll.click();
    await expect(page.getByRole("heading", { name: "Next: TypeScript" })).toBeInViewport();
    await expect(tab(page)).toBeFocused();
    await page.goBack();
    await expect(pointer).toBeVisible();
  });
}

test("a topic without a TypeScript stop has no pointer", async ({ page }) => {
  await page.goto("./#animation");
  await expect(page.locator("#detail .lessons li").first()).toBeVisible();
  await expect(page.locator(".next-typescript")).toHaveCount(0);
});

test("the promises stop opens the exercise in step 5, which leads back", async ({ page }) => {
  await page.goto("./#typescript");
  await page.getByRole("button", { name: "Exercise in step 5" }).click();
  await expect(page).toHaveURL(/#pair\/5$/);
  const summary = page.locator("#workshop .typescript > summary");
  await expect(summary).toBeFocused();
  await expect(summary).toBeInViewport();
  const seeMore = page.getByRole("button", { name: "See what else TypeScript adds" });
  await seeMore.click();
  await expect(page).toHaveURL(/#typescript$/);
  await page.goBack();
  await expect(seeMore).toBeVisible();
});

test("Back from TypeScript keeps the map's way back to its project", async ({ page }) => {
  await page.goto("./#path/3/1");
  await page.getByRole("button", { name: "Show on map" }).click();
  await page.getByRole("button", { name: "See all 9" }).click();
  // Opening another project in between must not change where the map leads.
  await page.getByRole("button", { name: "Project paths" }).click();
  await page.getByRole("button", { name: "Fetch data" }).click();
  await expect(page).toHaveURL(/#path\/1\/1$/);
  await page.goBack();
  await expect(page).toHaveURL(/#typescript$/);
  await page.goBack();
  await page.getByRole("button", { name: "Back to Save a draft, step 1" }).click();
  await expect(page).toHaveURL(/#path\/3\/1$/);
});

test("the last project and search lead to TypeScript", async ({ page }) => {
  const next = page.getByRole("button", { name: "Next: TypeScript" });
  await page.goto("./#path/4/1");
  await expect(page.locator("#project h2")).toBeVisible();
  await expect(next).toHaveCount(0);
  await page.goto("./#path/5/1");
  await next.click();
  await expect(page).toHaveURL(/#typescript$/);
  await page.getByRole("searchbox").fill("typescript");
  await expect(page.locator("#matches h2")).toHaveText("1 result");
  await next.click();
  await expect(stops(page).first()).toBeVisible();
  await expect(page.getByRole("searchbox")).toHaveValue("");
});
