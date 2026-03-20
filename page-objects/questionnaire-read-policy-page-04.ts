import { expect, Locator, Page } from "@playwright/test";

/**
 * Page Objects for the Questionnaire - Read Policy Page.
 */

type selector = (page: Page) => Locator;

// Page Elements
export const questionText: selector = (page) =>
  page.locator(".h3", { hasText: "refund policy" });

export const readPolicyLink: selector = (page) =>
  page.locator("a span", { hasText: "Read Policy" });

export const iUnderstandButton: selector = (page) =>
  page.locator("button", { hasText: "I understand" });

export const iDoNotApproveButton: selector = (page) =>
  page.locator("button", { hasText: "I do not approve" });

// Common Actions
export async function validatePage(page: Page) {
  await questionText(page).waitFor({ state: "visible" });
  await expect(readPolicyLink(page)).toBeVisible();
  await expect(iUnderstandButton(page)).toBeVisible();
  await expect(iDoNotApproveButton(page)).toBeVisible();
}
