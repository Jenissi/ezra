import { expect, Locator, Page } from "@playwright/test";

/**
 * Page Objects for the Dashboard Page.
 * URL: /
 */

type selector = (page: Page) => Locator;

// Page Elements
export const bookAScanButton: selector = (page) =>
  page.getByTestId("book-scan-btn").last();

export const appointmentsHeadingText: selector = (page) =>
  page.locator(".section-header").getByText("Appointments");

export const myTasksHeadingText: selector = (page) =>
  page.locator(".my-tasks").getByText("My Tasks");

export const homeLink: selector = (page) => page.getByText("Home");

export const reportsLink: selector = (page) => page.getByText("Reports");

export const invoicesLink: selector = (page) => page.getByText("Invoices");

export const accountLink: selector = (page) => page.getByText("Account");

export const signOutLink: selector = (page) =>
  page.locator("button.desktop-logout");

export const newMedicalQuestionnaireCardHeading: selector = (page) =>
  page
    .locator(".card.active .h4", { hasText: "Medical Questionnaire" })
    .first();

export const newMedicalQuestionnaireCardStartButton: selector = (page) =>
  page.locator(".card.active .mq-btn", { hasText: "Start" }).first();

export const newAppointmentCardTitle: selector = (page) =>
  page.locator(".card .title .h4").first();

export const newAppointmentCardDateTime: selector = (page) =>
  page.locator(".card .title p").nth(1);

// Common Actions
export async function validatePage(page: Page) {
  await bookAScanButton(page).waitFor({ state: "visible" });
  await expect(appointmentsHeadingText(page)).toBeVisible();
  await expect(myTasksHeadingText(page)).toBeVisible();
  await expect(homeLink(page)).toBeVisible();
  await expect(reportsLink(page)).toBeVisible();
  await expect(invoicesLink(page)).toBeVisible();
  await expect(accountLink(page)).toBeVisible();
  await expect(signOutLink(page)).toBeVisible();
}

export async function verifyNewMedicalQuestionnairCard(page: Page) {
  await expect(newMedicalQuestionnaireCardHeading(page)).toBeVisible();
  await expect(newMedicalQuestionnaireCardStartButton(page)).toBeVisible();
}

export async function getNewestAppointmentCardScanName(page: Page) {
  return newAppointmentCardTitle(page).textContent();
}

export async function getNewestAppointmentCardData(page: Page) {
  await newAppointmentCardDateTime(page).waitFor({ state: "visible" });
  const text = await newAppointmentCardDateTime(page).textContent();

  if (!text) {
    return {
      dashboardAppointmentCardName: "n/a",
      dashboardAppointmentCarDate: "n/a",
      dashboardAppointmentCardTime: "n/a",
    };
  }

  const cleanText = text.replace("Scheduled on ", "").replace(".", "");
  const [datePart, remaining] = cleanText.split(" • ");
  const [timeAndZone, namePart] = remaining.split(" at ");
  const timePart = timeAndZone.split(" ").slice(0, 2).join(" ");

  return {
    dashboardAppointmentCardName: namePart,
    dashboardAppointmentCarDate: datePart,
    dashboardAppointmentCardTime: timePart,
  };
}
