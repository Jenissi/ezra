import { expect, Locator, Page } from "@playwright/test";

/**
 * Page Objects for the Questionnaire - Booking For Page.
 */

type selector = (page: Page) => Locator;

// Page Elements
export const questionText: selector = (page) =>
  page.locator(".h3", { hasText: "intend to get the scan for yourself" });

export const myselfButton: selector = (page) =>
  page.locator("button", { hasText: "Myself" });

export const anotherPersonButton: selector = (page) =>
  page.locator("button", { hasText: "Another person" });

export const backButton: selector = (page) =>
  page.locator("button", { hasText: "Back" });

export const continueButton: selector = (page) =>
  page.locator("button", { hasText: "continue" });

// Common Actions
export async function validatePage(page: Page) {
  await questionText(page).waitFor({ state: "visible" });
  await expect(myselfButton(page)).toBeVisible();
  await expect(anotherPersonButton(page)).toBeVisible();
  await expect(backButton(page)).toBeVisible();
  await expect(continueButton(page)).toBeVisible();
}
