import { test, Page, expect, BrowserContext } from "@playwright/test";
import { getPage } from "../utils/setup.ts";
import * as loginPage from "../page-objects/login-page.ts";
import * as dashboardPage from "../page-objects/dashboard-page.ts";
import * as selectPlanPage from "../page-objects/select-scan-page.ts";
import * as scheudlePlanPage from "../page-objects/schedule-scan-page.ts";
import * as paymentPlanPage from "../page-objects/payment-scan-page.ts";
import * as scanConfirmationPage from "../page-objects/scan-confirmation-page.ts";

import * as questionnaireLoadingPage from "../page-objects/questionnaire-loading-page-01.ts";
import * as questionnaireGeneralQuestionsPage from "../page-objects/questionnaire-general-questions-page-02.ts";
import * as questionnaireNavBar from "../page-objects/questionnaire-common-page.ts";
import * as questionnaireSelfOnBehalfPage from "../page-objects/questionnaire-booking-for-page-03.ts";
import * as questionnaireReadPolicyPage from "../page-objects/questionnaire-read-policy-page-04.ts";

test.describe("Existing Users", () => {
  let page: Page;
  let context: BrowserContext;

  test.beforeAll(async ({ browser }) => {
    ({ page, context } = await getPage(browser));
  });

  test.afterAll(async () => {
    if (page) {
      page.removeAllListeners();
      await page.close();
    }
    if (context) {
      await context.close();
    }
  });

  test("should be able to book new scans and continue from persisted state of quesitonnaire", async () => {
    const userEmail = "testC@example.com";
    const userPassword = "T3sterQa";

    //Login to Ezra.
    await loginPage.loginToEzra(page, userEmail, userPassword);

    //Start the 'Book a Scan' process from the Dashboard page.
    await dashboardPage.validatePage(page);
    await dashboardPage.bookAScanButton(page).click();

    //Book/Select the MRI Scan.
    await selectPlanPage.validatePage(page);
    await selectPlanPage.fillInDobAndSexIfNeeded(page);
    await selectPlanPage.mriScanCard(page).click({ position: { x: 5, y: 5 } });
    await selectPlanPage.verifyCardSelected(page, selectPlanPage.mriScanCard);
    const expectedScanTypeBooked =
      await selectPlanPage.getMriScanCardTitle(page);
    await selectPlanPage.continueButton(page).click();

    //Schedule the Scan using the recommended center and first available date and time.
    await scheudlePlanPage.validatePage(page);
    await scheudlePlanPage.recommendedScanCenterCard(page).click();
    const expectedScheduledScanCenterName =
      await scheudlePlanPage.getScanCenterName(page);
    await scheudlePlanPage.verifyCalendarIsVisible(page);
    await scheudlePlanPage.clickFirstAvailableDate(page);
    await scheudlePlanPage.clickFirstAvailableTime(page);
    // await page.waitForTimeout(5000);
    const { scheduledScanDate, scheduledScanTime } =
      await scheudlePlanPage.getScheduledDateAndTime(page);
    await scheudlePlanPage.continueButton(page).click();

    //On the payment page, pay the Scan with a new valid credit card.
    await paymentPlanPage.validatePage(page);
    await paymentPlanPage
      .ccCardNumberInputBox(page)
      .fill("4242 4242 4242 4242");
    await paymentPlanPage.ccExpirationInputBox(page).fill("01/36");
    await paymentPlanPage
      .ccCvcInputBox(page)
      .pressSequentially("321", { delay: 100 });
    await paymentPlanPage
      .ccZipCodeInputBox(page)
      .pressSequentially("90210", { delay: 100 });
    await paymentPlanPage.continueButton(page).click();

    //On the Scan Confirmation page, verify date, time, and center's name are reflected.
    await scanConfirmationPage.validatePage(page);
    const confirmedCenterName =
      await scanConfirmationPage.getScanCenterName(page);
    const { confirmedScanDate, confirmedScanTime } =
      await scanConfirmationPage.getScheduledDatetime(page);
    expect(expectedScheduledScanCenterName).toBe(confirmedCenterName);
    expect(scheduledScanDate).toBe(confirmedScanDate);
    expect(scheduledScanTime).toBe(confirmedScanTime);

    //Begin the questionnaire and only answer the first question, (responding as 'Myself')
    //After responding to the first question, stop at the Read Policy page and exit to the Dashboard.
    await scanConfirmationPage.beginMedicalQuetionnaireButton(page).click();
    await questionnaireLoadingPage.validatePage(page);
    await questionnaireGeneralQuestionsPage.validatePage(page);
    await questionnaireNavBar.validateTopNavBar(page);
    await questionnaireGeneralQuestionsPage.continueButton(page).click();
    await questionnaireSelfOnBehalfPage.validatePage(page);
    await questionnaireSelfOnBehalfPage.myselfButton(page).click();
    await questionnaireSelfOnBehalfPage.continueButton(page).click();
    await questionnaireReadPolicyPage.validatePage(page);

    await questionnaireNavBar.xExitButton(page).click();
    await dashboardPage.validatePage(page);

    //On the Dashboard page verify the Scan we just booked is displayed.
    await dashboardPage.verifyNewMedicalQuestionnairCard(page);

    const dashboardAppointmentCardScanName =
      await dashboardPage.getNewestAppointmentCardScanName(page);
    const {
      dashboardAppointmentCardName,
      dashboardAppointmentCarDate,
      dashboardAppointmentCardTime,
    } = await dashboardPage.getNewestAppointmentCardData(page);

    expect(expectedScheduledScanCenterName).toBe(dashboardAppointmentCardName);
    expect(scheduledScanDate).toBe(dashboardAppointmentCarDate);
    expect(scheduledScanTime).toBe(dashboardAppointmentCardTime);
    expect(expectedScanTypeBooked).toBe(dashboardAppointmentCardScanName);

    //Continue the Questionnaire to ensure the last questionnair state persisted,
    //Verify questionnaire continues from the Read Policy page.
    await dashboardPage.newMedicalQuestionnaireCardStartButton(page).click();
    await questionnaireLoadingPage.validatePage(page);
    await questionnaireReadPolicyPage.validatePage(page);
  });
});
