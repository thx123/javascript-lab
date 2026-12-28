import { test as base, expect } from "@playwright/test";

// Every test also fails if the page reports a script error.
export const test = base.extend({
  page: async ({ page }, use) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await use(page);
    expect(errors, "script errors on the page").toEqual([]);
  },
});

export { expect };

export async function openStep(page, number) {
  await page.goto(`./#pair/${number}`);
  await expect(page.getByText(`Step ${number} of 8`)).toBeVisible();
}
