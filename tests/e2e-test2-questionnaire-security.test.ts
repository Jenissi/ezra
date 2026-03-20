import { test, Page, expect, BrowserContext } from "@playwright/test";
import { getPage } from "../utils/setup.ts";
import * as loginPage from "../page-objects/login-page.ts";
import * as dashboardPage from "../page-objects/dashboard-page.ts";

import * as questionnaireLoadingPage from "../page-objects/questionnaire-loading-page-01.ts";
import * as questionnaireNavBar from "../page-objects/questionnaire-common-page.ts";
import * as questionnaireReadPolicyPage from "../page-objects/questionnaire-read-policy-page-04.ts";

test.describe("Access to Questionnaire Responses", () => {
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

  test("A user should not be able to access different user's questionnaire responses", async () => {
    const userEmailA = "testA@example.com";
    const userPasswordA = "T3sterQa";

    const userEmailB = "testB@example.com";
    const userPasswordB = "T3sterQa";

    const {
      url: urlA,
      submissionId: submissionIdA,
      headers: headersA,
      postData: postDataA,
      method: methodA,
    } = await getQuestionnaireDataAndMakeRequests(
      page,
      userEmailA,
      userPasswordA,
    );
    const {
      url: urlB,
      submissionId: submissionIdB,
      headers: headersB,
      postData: postDataB,
      method: methodB,
    } = await getQuestionnaireDataAndMakeRequests(
      page,
      userEmailB,
      userPasswordB,
    );

    // Make User A's questionnaire request to use User B's ID
    const swtichedUrlA = urlA.replace(submissionIdA, submissionIdB);
    // Make User B's questionnaire request to use User A's ID
    const swtichedUrlB = urlB.replace(submissionIdB, submissionIdA);

    const apiResponseA = await page.request.fetch(swtichedUrlA, {
      method: methodA,
      headers: headersA,
      data: postDataA,
    });

    const apiResponseB = await page.request.fetch(swtichedUrlB, {
      method: methodB,
      headers: headersB,
      data: postDataB,
    });

    const responseA = JSON.parse(await apiResponseA.text());
    const responseB = JSON.parse(await apiResponseB.text());

    expect(apiResponseA.status()).toBe(403);
    expect(responseA.message).toBe("Authentication failed");
    console.log(
      `Status code of ${userEmailA}'s using ${userEmailB}'s id: ${apiResponseA.status()}`,
    );
    console.log(
      `Response message of ${userEmailA}'s using ${userEmailB}'s id : ${responseA.message}` +
        "\n",
    );

    expect(apiResponseB.status()).toBe(403);
    expect(responseB.message).toBe("Authentication failed");
    console.log(
      `Status code of ${userEmailB}'s using ${userEmailA}'s id: ${apiResponseB.status()}`,
    );
    console.log(
      `Response message of ${userEmailB}'s using ${userEmailA}'s id: ${responseB.message}`,
    );
  });
});

async function getQuestionnaireDataAndMakeRequests(
  page: Page,
  email: string,
  password: string,
) {
  //Login to Ezra.
  await loginPage.loginToEzra(page, email, password);
  await dashboardPage.validatePage(page);

  const requestToWaitFor = page.waitForRequest(
    (req) =>
      req.url().includes("diagnostics/api/medicaldata/forms/mq/submissions/") &&
      req.url().includes("/data"),
  );

  //Start questionnaire to trigger url above that we're listening for
  await dashboardPage.newMedicalQuestionnaireCardStartButton(page).click();

  //Wait and get the request
  const requestData = await requestToWaitFor;

  //Gather data to make the request
  const url = requestData.url();

  const urlParts = url.split("/");
  const questionnaireSubmissionId = urlParts[urlParts.length - 2];

  const headers = await requestData.allHeaders();
  const method = requestData.method();
  const postData = requestData.postData() || "";

  const parsedHeaders = getCleanHeaders(headers);

  //Make the actual request
  const apiResponse = await page.request.fetch(url, {
    method: method,
    headers: parsedHeaders,
    data: postData,
  });

  //Verify response
  const responseStatusCode = apiResponse.status();
  console.log(`Request made to url: ${url}`);
  console.log(`Status code received for ${email}: ${responseStatusCode}`);

  //Test that status code was a 200 and check response was not empty
  const responseBody = await apiResponse.json();
  expect(apiResponse.status()).toBe(200);
  expect(responseBody.length).toBeGreaterThan(0);
  expect(responseBody[0].key).toBe("abnormalFindingDescription");

  console.log(
    `Questionnaire submission ID for ${email}: ${questionnaireSubmissionId}` +
      "\n",
  );
  await logoutOfEzra(page);

  return {
    url: url,
    submissionId: questionnaireSubmissionId,
    headers: parsedHeaders,
    postData: postData,
    method: method,
  };
}

//Remove headers that start with ':' and the 'accept-encoding' header
function getCleanHeaders(headers: any) {
  let filteredHeaders = {};
  let key: string;

  for (key in headers) {
    if (!key.startsWith(":") && key.toLowerCase() !== "accept-encoding") {
      filteredHeaders[key] = headers[key];
    }
  }
  return filteredHeaders;
}

async function logoutOfEzra(page: Page) {
  await questionnaireLoadingPage.validatePage(page);
  await questionnaireReadPolicyPage.validatePage(page);
  await questionnaireNavBar.xExitButton(page).click();
  await dashboardPage.validatePage(page);
  await dashboardPage.signOutLink(page).click();
  await loginPage.validatePage(page);
}
