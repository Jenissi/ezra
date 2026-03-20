import { expect, Locator, Page } from "@playwright/test";

/**
 * Common page elements for the Quesitonnaire Pages.
 */

type selector = (page: Page) => Locator;

// Page Elements
export const ezraButton: selector = (page) =>
  page.locator('nav.mq-navbar a[href="/"] svg').first();

export const generalInformationTopNavLink: selector = (page) =>
  page.locator("button.step__btn").getByText("01. General Information");

export const medicalHistoryTopNavLink: selector = (page) =>
  page.locator("button.step__btn").getByText("02. Medical History");

export const scanSafetyTopNavLink: selector = (page) =>
  page.locator("button.step__btn").getByText("03. Scan Safety");

export const xExitButton: selector = (page) => page.locator("a.exit-btn");

export const progressBar: selector = (page) => page.locator("#progress-bar");

// Common Actions
export async function validateTopNavBar(page: Page) {
  await ezraButton(page).waitFor({ state: "visible", timeout: 10000 });
  await expect(ezraButton(page)).toBeVisible();
  await expect(generalInformationTopNavLink(page)).toBeVisible();
  await expect(medicalHistoryTopNavLink(page)).toBeVisible();
  await expect(scanSafetyTopNavLink(page)).toBeVisible();
  await expect(xExitButton(page)).toBeVisible();
  await expect(progressBar(page)).toBeVisible();
}
