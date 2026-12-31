import { test as base, expect } from "@playwright/test";

// Every test also fails if the page reports a script error. A test that breaks the network on
// purpose adds the errors that it expects to allowedErrors.
export const test = base.extend({
  allowedErrors: async ({}, use) => use([]),
  page: async ({ page, allowedErrors }, use) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await use(page);
    const unexpected = errors.filter(error => !allowedErrors.some(allowed => allowed.test(error)));
    expect(unexpected, "script errors on the page").toEqual([]);
  },
});

export { expect };

export async function openStep(page, number) {
  await page.goto(`./#pair/${number}`);
  await expect(page.getByText(`Step ${number} of 8`)).toBeVisible();
}
