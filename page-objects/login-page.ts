import { expect, Locator, Page } from "@playwright/test";

/**
 * Page Objects for the Login Page.
 * URL: /sign-in
 */

type selector = (page: Page) => Locator;

// Page Elements
export const emailInput: selector = (page) => page.locator("#email");

export const passwordInput: selector = (page) => page.locator("#password");

export const submitButton: selector = (page) =>
  page.locator("button.submit-btn");

export const acceptCacheButton: selector = (page) =>
  page.locator('[data-tid="banner-accept"]');

// Common Actions
export async function validatePage(page: Page) {
  await emailInput(page).waitFor({ state: "visible" });
  await expect(passwordInput(page)).toBeVisible();
}

export async function loginToEzra(page: Page, email: string, password: string) {
  await validatePage(page);
  if (await acceptCacheButton(page).isVisible()) {
    await acceptCacheButton(page).click();
  }
  await enterEmail(page, email);
  await enterPassword(page, password);
  await submitButton(page).click();
}

export async function enterEmail(page: Page, email: string) {
  await emailInput(page).fill(email);
}

export async function enterPassword(page: Page, pw: string) {
  await passwordInput(page).fill(pw);
}
