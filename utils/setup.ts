import { Browser, BrowserContext, Page } from "@playwright/test";
import { getUrl, UrlTypes } from "./url";

export const getPage = async (
  browser: Browser,
  destinationUrl: UrlTypes = "loginPageUrl",
): Promise<{ page: Page; context: BrowserContext }> => {
  const context = await browser.newContext({ ignoreHTTPSErrors: true });
  const page = await context.newPage();

  await page.goto(getUrl(destinationUrl));
  return { page, context };
};
