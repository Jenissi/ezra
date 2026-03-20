import { Locator, Page } from "@playwright/test";

/**
 * Page Objects for the Quesitonnaire Loading Page.
 */

type selector = (page: Page) => Locator;

// Page Elements
export const questionnaireLoadingPageText: selector = (page) =>
  page.getByText("Your medical questionnaire data is loading please wait.");

// Common Actions
export async function validatePage(page: Page) {
  await questionnaireLoadingPageText(page).waitFor({ state: "visible" });
}
