import { expect, Locator, Page, FrameLocator } from "@playwright/test";

/**
 * Page Objects for the Payment Plan Page.
 * URL: /book-scan/reserve-appointment
 */

type selector = (page: Page) => Locator;
type FrameSelector = (page: Page) => FrameLocator;

// Page Elements
export const reserveYourAppointmentHeaderLink: selector = (page) =>
  page
    .locator(".step--selected .step__btn")
    .getByText("Reserve your appointment");

export const reserveYourAppointmentTitle: selector = (page) =>
  page.locator("h4", { hasText: "Reserve your appointment" });

export const paymentIframe: FrameSelector = (page) =>
  page.frameLocator('iframe[title="Secure payment input frame"]').first();

export const ccCardNumberInputBox: selector = (page) =>
  paymentIframe(page).locator("#payment-numberInput");

export const ccExpirationInputBox: selector = (page) =>
  paymentIframe(page).locator("#payment-expiryInput");

export const ccCvcInputBox: selector = (page) =>
  paymentIframe(page).locator("#payment-cvcInput");

export const ccZipCodeInputBox: selector = (page) =>
  paymentIframe(page).locator("#payment-postalCodeInput");

export const affirmOption: selector = (page) =>
  paymentIframe(page).locator('[data-value="affirm"]');

export const bankOption: selector = (page) =>
  paymentIframe(page).locator('[data-value="link"]');

export const continueButton: selector = (page) =>
  page.locator(".yellow").getByText("Continue").last();

// Common Actions
export async function validatePage(page: Page) {
  await reserveYourAppointmentHeaderLink(page).waitFor({
    state: "visible",
    timeout: 10000,
  });
  await expect(reserveYourAppointmentTitle(page)).toBeVisible();
  await expect(ccCardNumberInputBox(page)).toBeVisible();
  await expect(ccCvcInputBox(page)).toBeVisible();
  await expect(ccExpirationInputBox(page)).toBeVisible();

  await expect(ccZipCodeInputBox(page)).toBeVisible();
  await expect(affirmOption(page)).toBeVisible();
  await expect(bankOption(page)).toBeVisible();
}
