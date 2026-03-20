import { expect, Locator, Page } from "@playwright/test";

/**
 * Page Objects for the Questionnaire - General Questions Page.
 */

type selector = (page: Page) => Locator;

// Page Elements
export const generalQuestionText: selector = (page) =>
  page.locator("h3", { hasText: "General Questions" });

export const continueButton: selector = (page) => page.locator("button#next");

// Common Actions
export async function validatePage(page: Page) {
  await generalQuestionText(page).waitFor({ state: "visible", timeout: 10000 });
  await expect(continueButton(page)).toBeVisible();
}
