import { expect, Locator, Page } from "@playwright/test";

/**
 * Page Objects for the Schedule Scan Page.
 * URL: /book-scan/schedule-scan
 */

type selector = (page: Page) => Locator;

// Page Elements
export const scheduleYourScanHeaderLink: selector = (page) =>
  page.locator(".step--selected .step__btn", { hasText: "Schedule your scan" });

export const scheduleYourScanTitle: selector = (page) =>
  page.getByText("Schedule your scan");

export const stateDropDown: selector = (page) =>
  page.locator(".multiselect__tags");

export const citySelectLink: selector = (page) =>
  page.locator(".city__auto-select");

export const scanCenterCards: selector = (page) =>
  page.locator(".location-cards");

export const recommendedScanCenterCard: selector = (page) =>
  page.locator(".location-cards").getByText("Recommended");

export const selectedCenterCard: selector = (page) =>
  scanCenterCards(page).locator(".--selected");

export const calendar: selector = (page) => page.locator(".calendar");

export const availableTimesList: selector = (page) =>
  page.locator(".appointments__list");

export const selectedTime: selector = (page) =>
  page.locator(".appointments__individual-appointment input:checked");

export const continueButton: selector = (page) =>
  page.locator(".yellow").getByText("Continue").last();

// Common Actions
export async function validatePage(page: Page) {
  await citySelectLink(page).waitFor({ state: "visible" });
  await expect(scheduleYourScanHeaderLink(page)).toBeVisible();
  await expect(stateDropDown(page)).toBeVisible();
  await expect(citySelectLink(page)).toBeVisible();
}

export async function verifyCalendarIsVisible(page: Page) {
  await calendar(page).waitFor({ state: "visible" });
  await calendar(page).scrollIntoViewIfNeeded();
}

export async function clickFirstAvailableDate(page: Page) {
  const monthView = page.locator(".month-view");
  await monthView.waitFor({ state: "visible", timeout: 15000 });
  const firstAvailableDay = monthView
    .locator('[class*="vuecal__cell--day"]:not([class*="disabled"])')
    .first();
  firstAvailableDay.click();
}

export async function clickFirstAvailableTime(page: Page) {
  await availableTimesList(page).waitFor({ state: "visible" });
  availableTimesList(page)
    .locator(".appointments__individual-appointment")
    .first()
    .click();
}

export async function getScheduledDateAndTime(page: Page) {
  const idWithDatetime = await selectedTime(page).getAttribute("id");
  const dt = idWithDatetime ? idWithDatetime.slice(0, 24) : "";
  const date = new Date(dt);
  const datePart = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const timePart = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return { scheduledScanDate: datePart, scheduledScanTime: timePart };
}

export async function getScanCenterName(page: Page) {
  await selectedCenterCard(page).waitFor({ state: "visible" });
  const centerName = await selectedCenterCard(page)
    .locator(".location-card__name")
    .textContent();
  return centerName;
}
