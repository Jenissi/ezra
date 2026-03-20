import { expect, Locator, Page } from "@playwright/test";

/**
 * Page Objects for the Select Scan Page.
 * URL: /book-scan/select-plan
 */

type selector = (page: Page) => Locator;

// Page Elements
export const reviewYourPlanHeaderLink: selector = (page) =>
  page
    .locator(".step--selected .step__btn")
    .getByText(/(Select|Review) your plan/);

export const reviewYourScanTitle: selector = (page) =>
  page.getByText(/(Select|Review) your plan/);

export const mriScanCard: selector = (page) =>
  page.getByTestId("FB30-encounter-card");

export const mriScanWithSpineCard: selector = (page) =>
  page.getByTestId("FB60-encounter-card");

export const mriScanWithSkeletalAndNeurologicalAssessmentCard: selector = (
  page,
) => page.getByTestId("BLUEPRINTNR-encounter-card");

export const heartCtScanCard: selector = (page) =>
  page.getByTestId("GATEDCAC-encounter-card");

export const lungCtScanCard: selector = (page) =>
  page.getByTestId("LUNG-encounter-card");

export const lungCtScanAddOnCard: selector = (page) =>
  page.getByTestId("lung-addon-card");

export const heartCtScanAddOnCard: selector = (page) =>
  page.getByTestId("gatedcac-addon-card");

export const cancelButton: selector = (page) =>
  page.getByTestId("select-plan-cancel-btn");

export const continueButton: selector = (page) =>
  page.getByTestId("select-plan-submit-btn");

export const dobContainer: selector = (page) =>
  page.locator('.dob-sex-form div[data-name="dob"]');

export const dobInputBox: selector = (page) =>
  dobContainer(page).locator('input#dob');

export const sexOption: selector = (page) =>
  page.locator(".dob-sex-form .container.black-white").nth(1);

export const sexOptionMale: selector = (page) =>
  sexOption(page).locator(".multiselect__element").nth(0);

// Common Actions
export async function validatePage(page: Page) {
  await reviewYourScanTitle(page).waitFor({ state: "visible" });
  await expect(reviewYourPlanHeaderLink(page)).toBeVisible();
  await expect(mriScanCard(page)).toBeVisible();
  await expect(mriScanWithSpineCard(page)).toBeVisible();
  await expect(
    mriScanWithSkeletalAndNeurologicalAssessmentCard(page),
  ).toBeVisible();
  await expect(heartCtScanCard(page)).toBeVisible();
  await expect(lungCtScanCard(page)).toBeVisible();
  await expect(cancelButton(page)).toBeVisible();
  await expect(continueButton(page)).toBeVisible();
}

export async function verifyCardSelected(
  page: Page,
  cardSelector: (p: Page) => Locator,
) {
  const activeCard = cardSelector(page).filter({
    has: page.locator(".encounter-card.__active"),
  });

  await expect(activeCard).toBeVisible();
}

export async function getMriScanCardTitle(page: Page) {
  return mriScanCard(page).locator(".encounter-title").textContent();
}

export async function fillInDobAndSexIfNeeded(
  page: Page,
  dob: string = "01-01-1967",
) {
  if (await dobContainer(page).isVisible() && await sexOption(page).isVisible()) {
    const dobNotFilledErrorExists = await dobContainer(page).getAttribute("data-has-errors");
    if (dobNotFilledErrorExists) {
      dobInputBox(page).fill(dob);
    }
    const sexNotFilledErrorExists = await sexOption(page).getAttribute("data-has-errors");
    if (sexNotFilledErrorExists) {
      sexOption(page).click();
      await page.waitForTimeout(500);
      sexOptionMale(page).click();
    }
  }
}
