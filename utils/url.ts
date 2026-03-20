export type UrlTypes = "loginPageUrl";

type UrlList = Record<Partial<UrlTypes>, string>;

/**
 * Returns the specific expected url.
 * @param urlType - Type of URL requested
 * @returns Requested URL String
 */
export const getUrl = (urlType: UrlTypes): string => {
  let baseUrl;
  baseUrl = "https://myezra-staging.ezra.com";

  const urls = {
    loginPageUrl: `${baseUrl}/sign-in`,
  } as UrlList;

  return urls[urlType];
};
