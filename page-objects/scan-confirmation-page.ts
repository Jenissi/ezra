import { expect, Locator, Page } from "@playwright/test";

/**
 * Page Objects for the Scan Confirmation Page.
 * URL: /book-scan/scan-confirm
 */

type selector = (page: Page) => Locator;

// Page Elements
export const goToDashboardLink: selector = (page) =>
  page.getByText("Go to Dashboard");

export const beginMedicalQuetionnaireButton: selector = (page) =>
  page.getByText("Begin Medical Questionnaire");

export const scanCenterName: selector = (page) =>
  page.locator(".scan-details__row").first().locator(".b2");

export const scheduleScanDatetime: selector = (page) =>
  page.locator(".scan-details__row").last().locator(".b2");


// Common Actions
export async function validatePage(page: Page) {
  await goToDashboardLink(page).waitFor({ state: "visible", timeout: 10000 });
  await expect(beginMedicalQuetionnaireButton(page)).toBeVisible();
}

export async function getScanCenterName(page: Page) {
  return await scanCenterName(page).textContent();
}

export async function getScheduledDatetime(page: Page) {
  const dateTime = (await scheduleScanDatetime(page).textContent()) || "";
  const parts = dateTime?.split("•");
  const datePart = parts[0]?.trim() || "n/a";
  const timePart = parts[1]?.trim().split(" ").slice(0, 2).join(" ") || "n/a";
  return { confirmedScanDate: datePart, confirmedScanTime: timePart };
}
