# Ezra/Function Health - QA Take-Home Assessment

## Question 1:
List of the [Top 15 Test Cases.](https://docs.google.com/spreadsheets/d/1DJhFSZQFtbT3dgBRuZoKvrBTykFZE35XqL1po4j7M4E/edit?usp=sharing)
* Sheet1 has some notes.
* Sheet2 has the actual test cases, with explanations.


## Question 2 - Part 1 and Part 2
**GIVEN:** Two users are authenticated, User A and User B, each with a unique Medical Questionnaire ready to be started.

**WHEN:** User B attempts to access User A's submission data by manipulating the submission ID or authentication headers. The same vulnerability applies to User A attempting to access User B's data.

**THEN:** The system should deny access with a 403 Forbidden status.

### Test Implementation:
1. Login as User A on the browser.
2. Click the ‘Start button’ on a medical questionnaire.
3. Using Chrome’s DevTools, grab the “data” request which has a response with all the medical questionnaire responses.  For example here is an example of that request in the form of a curl command (but this is obviously expired):

```
curl 'https://stage-api.ezra.com/diagnostics/api/medicaldata/forms/mq/submissions/2935/data' \
  -H 'accept: application/json, text/plain, */*' \
  -H 'accept-language: en-US,en;q=0.9' \
  -H 'authorization: Bearer eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2Q0JDLUhTNTEyIiwidHlwIjoiYXQrand0IiwiY3R5IjoiSldUIn0.LOyGYeA4iBzIpK1DVVb7GvaW8KZDZ1zR-c0DcPeeTyklGPlhI7K5dUQ2xpQg50aT4fpVQcnS5PiopLPDA4_bv2aQeKs-0Io7.RJbX1leWtSIu6_2SvXQk-Q.FNTVB-ZWHwqbVRgqCvwFbzgF8D6pv16WOR1obdD94fnU7TdcEeTOI9VocP3G13y8dScddwqV8qHMGsAltZXrK5v8VcqU2d-i98ZC-adkQkkZ6ymOmHgJdn71ytdhCKVlGxYCnPrAol67PA0fprRtsgSV73vtCInl6V3AkPkPwpReQ6Z_VGpyo3yVjjweskv2Hsvb4ZijUDEIPGgnGAPJRyRnRgsGhHIXzp_YHOO1Y1Y2Oj63_hq_hjea6zItnfblr97u6WT42ILUR_XGI65b6VL3RXpJddhcS7ABm_T7yAqtVdZTsfkzZ6zUaUDjkMB_dQJ1qEbeP9LOKo6aw_8XmTfxPpYycBur3IYao80RgHmX4M9zlzgfrj8qLxkgcKZ15awlPyQuuKjcDcd7tkTN34BKsTGecgIWFGYLVXjAzTrxgtRNws7NShoU_TAokARAbcjvm3HN-Cc-Yhgw-Z0gb15H_dDHUGUhUAg6md9cJ4HjcLYdH91FHHGLXnblMJj0dUfSVC5GCrqMzMEsSyHOE-7Qcr7PHcZPg3jePWON0hXPq8h9tWc3YAKNvGkxF4s091v713oTdOENJE5q1_YDUpBIr4woODmRIn7bkG16siatCfVq8wch4Exwm17rxh3dOmPv65HLw72JFFipL8h0vK1oovzfEXqyavqJKYGA3YNfDqiQO3ZhZHNNyH_osoYxgOT5eEqP3kKhsLNaUo8cCqCXtnift3mwlmaMZZVexuYJ8o7O84Cj1Gy-fnhsPoLueKdizyjyRwUhZ6ETzy41-PbDCLwOlDts8p2mD5SmLi0VM055ObP8V1TjaJhSB45tjjnadRW1EgXs_OmYfCnzGu8NQ14-7ZUlS5xVGMHYFc1uEPCLGOx8hmkRzalCatq_Cp3jyPDGaRoUbaYDkIpI1DIdFgb_qD1sf5vwOoXSeL4Bb9lMM733r5V6LgpwLkt2lYuZXMXR-k6GLvvfado9sy_dC2gJro3EtGrWA7Gh1uXB9oG0XwDM2G4euL3WoW6ivNIih5Q0isNP0DQvBFEW-Hg_175nBYJtW7pErWU-5zZtKqsvZfJdrtAxZkbohT9nGLqIEkALT9J1wE2pQDyw6elKkoPsXuIarkZoCGNLkjuWZKPNtrLXPEApCuhYpL3_1IUiJCUwESmxDJbGGxphcQe3qoChVIfhD9cmKuKCVLE.vLLDlXlz4ZD7pyIAHC3O4gJbXdRaavhJYZGamcT0f40' \
  -H 'baggage: sentry-environment=stage,sentry-release=f97ad07721cb2ff1fdeab14c275519166d6eff19,sentry-public_key=dfd2428f9e0d58df5404bed162a34002,sentry-trace_id=9d149bc7fc3c47dc923672fb872e8953,sentry-transaction=Flow,sentry-sampled=true,sentry-sample_rand=0.7176450608905959,sentry-sample_rate=1' \
  -H 'origin: https://myezra-staging.ezra.com' \
  -H 'priority: u=1, i' \
  -H 'referer: https://myezra-staging.ezra.com/' \
  -H 'sec-ch-ua: "Not:A-Brand";v="99", "Google Chrome";v="145", "Chromium";v="145"' \
  -H 'sec-ch-ua-mobile: ?0' \
  -H 'sec-ch-ua-platform: "macOS"' \
  -H 'sec-fetch-dest: empty' \
  -H 'sec-fetch-mode: cors' \
  -H 'sec-fetch-site: same-site' \
  -H 'sentry-trace: 9d149bc7fc3c47dc923672fb872e8953-98f30b9318e005a3-1' \
  -H 'user-agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36'
```
4. Follow the same steps 1-3 for User B.  You will end up with another curl command, for example:

```
curl 'https://stage-api.ezra.com/diagnostics/api/medicaldata/forms/mq/submissions/2972/data' \
  -H 'accept: application/json, text/plain, */*' \
  -H 'accept-language: en-US,en;q=0.9' \
  -H 'authorization: Bearer eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2Q0JDLUhTNTEyIiwidHlwIjoiYXQrand0IiwiY3R5IjoiSldUIn0.NnOmPJYdG9ELP8jYcm8uVCGqyOsG4B6H-NYfiidD9n3gzKdI1IaRiB82jZDCvA3NLG9S2SKpl8gVQlZaN_ABYBPRFqd4vuww.2N2HAN148sZLUTQ0vRqKQQ.VuoKzqD5tYCGIy37panT88EG8mq00StUp01OMVycBHC_oVPwldMUjbeJSMGhWm0IYPaY35olV7IUtbzt5reGbJnUMJJbhRlVd1UByYtHpo07TrbJat9Cm9GNmf28hNcW8imIw_iRZSw24_5IZOQC7C6Aq_nfhqtf6fyGdTlFrEE4v5sH92edLbg1Vq60cvAzh507RzTiJ6_R5L9DoADkcAoW-xqC_3Gjk9QFFohjePh-S7eMQThcZWz9yD4oAHTYU4zYewUntTVMJLRq2-pc8agGFu3txI46IIRLOJAenkW_vAMIsS40XAYybf6LHuN2ykfpwxXsXMwsUakCvSATg1goMP525VTm4zipaEC9JXqhDDZ9mm2GMZ_xHhKqgkXhrwnqxMPmpolCR1J0UuLJI6rdRohbzwKl6e-PpTB-ELFS25KjyE8-iRCuJD_mA3uPR2IeX7jTF-6gk-i72JhszvHkrYKa_TRGfUoYYOduEIQgxxnPzomngsl1YmEST9kEYCj_ULeQTWIzL0LT5HIv0jFRYxMq8A4ndi6CWsQuHv41I79UuDPN1JyaboKTzp-qRZYYDpsIwoYkYESrREUVz3LTug0_GVAUnplkoUnd3SalQuoGZFK9dCPvXSRGrDixoB4kyediGz08QYrbI0n1r3WQOnSrpT_i_1R5-kZ4dTYl-V3zOt7xahmDemVhPk6V2BdMUbHvV8dxdrFl90G53papQF3QPsGwtY_zVYJvM4MW36wHCUfw9DYbD0vPuzNvMxLTAqlyLbGt2sBMsQxBNi2zQnHJiC3R2whLN0AuCHBoCYujEmQtbOQ2DsDLwA0ENpGF8I6qmO3m0MWzS5wR5RU5swPH9yfsiDNtUFhm5YvA9q3IcTAUdExRQ5_KFqOq0xcnINJdBw5AZXo5lEWyZw-W_qsT6Hz1hk7-cMrwkJhNSl58NFRU--cDNVHILpexv36x1PYrOpZPXQS2ZEyaOAjGFc5cF9DC2NXORGxeA0W0aW11AVAgu0QpANuosdVi8nlG4835ppVI-saV1A4X7q-LttXWA0Iqm4hQQXQC1pFT_JTeV43xC8YxykeTprdQFOL3_s6WYCZt7WZ-cq9trh83f4QGA-haqL-zX2Ut4gsc-XrIH7rBvsAii_BsBoIU_X6QTMXgdC3lHTXp6fJTYUx1jFD7k4eXus3tixGaHrM.GVdbYnu9oxetzBjAAIJQpl14-ouyYJAQ-da5JiAK0RE' \
  -H 'baggage: sentry-environment=stage,sentry-release=f97ad07721cb2ff1fdeab14c275519166d6eff19,sentry-public_key=dfd2428f9e0d58df5404bed162a34002,sentry-trace_id=1102d554a48c41909cfca162b166dbf5,sentry-replay_id=44c080fed4fc4715ad3e0bba9a86a65a,sentry-transaction=Flow,sentry-sampled=true,sentry-sample_rand=0.1745596345271797,sentry-sample_rate=1' \
  -H 'origin: https://myezra-staging.ezra.com' \
  -H 'priority: u=1, i' \
  -H 'referer: https://myezra-staging.ezra.com/' \
  -H 'sec-ch-ua: "Not:A-Brand";v="99", "Google Chrome";v="145", "Chromium";v="145"' \
  -H 'sec-ch-ua-mobile: ?0' \
  -H 'sec-ch-ua-platform: "macOS"' \
  -H 'sec-fetch-dest: empty' \
  -H 'sec-fetch-mode: cors' \
  -H 'sec-fetch-site: same-site' \
  -H 'sentry-trace: 1102d554a48c41909cfca162b166dbf5-ad2e5a21ad87c0b0-1' \
  -H 'user-agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36'

```
5. In the curl commands, replace the two ID’s in the url, for ex the user id for User A was …submissions/**2935**/data…. and for User B awas …submissions/**2972**/data… 
Switch these two ID’s with one another and rerun the curl command.  See if you can access the other user’s questionnaire responses in the response data.

6. You should get an error, a status code 403, and be blocked in accessing another user’s questionnaire responses.

## Question 2 - Part 3

* Endpoints that expose PHI/PII data should be encrypted.  
* Keys to decrypt the data should have several layers of authentication and protections.
* Data that might give insight in the url or query params should also be removed.
* Only a limited number of people will have access to the keys, and even then should only have minimal privileges.
* Headers that might reveal sensitive data should also be checked.
* Logs that expose data in these endpoints should be masked and/or have limited access to a small subset of key people.
Automated scanners should be in place to scan for vulnerabilities and be integrated in the CI/CD pipeline.
#### Drawbacks
* Testing would be difficult since verifying even simple responses would prove to be difficult when everything is locked down.
* Troubleshooting these endpoints in production would be difficult, since only a few people have access to the decrypted response, which could be a bottle neck.
* Ongoing maintenance resources must be dedicated to addressing vulnerabilities found by automated scanners.  (Not a one time effort)
* Could create a maintenance backlog that doesn't directly enhance product features and can occasionally hinder development velocity when frequent dependency updates are required. 
* Updating packages can be done very easily but is risky since the impact of version upgrades is often unknown, overlooked and is hard to troubleshoot since it isn't technincally a "code change" which is probably the first place you would look when troubleshooting.

## My Automation Solution
### Repo: https://github.com/Jenissi/ezra
## Running the Playwright Tests
Pre-requisite: Assuming Node is alreaedy. (^20.10.4, I used v24.14.0)
1. Clone or [download the zip of my repo.](https://github.com/Jenissi/ezra/archive/refs/heads/main.zip)
2.	Go to the ezra folder.

3. Run the following commands:
```sh
	# Install playwright pacakges
	npm install

	# Install playwright browsers
	npx playwright install

	# To run test1 only
	DEBUG=pw:api npx playwright test test1 --trace on --project chromium --headed

	# To run test2 only
	DEBUG=pw:api npx playwright test test2 --trace on --project chromium --headed

	# To show the report
	npx playwright show-report
```

## The Two Automated Tests

### Test 1 - Existing users should be able to book new scans and persist their questionnaire state.

#### Reason for choosing this test:
* This part of the highest priority test I listed in the list of [15 test cases](https://docs.google.com/spreadsheets/d/1DJhFSZQFtbT3dgBRuZoKvrBTykFZE35XqL1po4j7M4E/edit?usp=sharing).
* Focuses on specific subsets of the scenarios outlined in top test. (Row2 in the test cases).
* Gives a glimpse of my approach to test automation, framework architecture, and Playwright best practices.

#### Trade-offs and Assumptions
* By nature UI tests are fragile, I can see these tests needing maintenance.
* Locators likely to fail through time. Some rely on positional order on the page, which are susceptible to change.  
* Would prefer to locate using 'data-testid' for all elements, which is also a standard in Playwright.
* Having a pre-defined 'data-testid' enables automation to start earlier (even before dev is done), and makes it much easier write up locators and are more exact.
* I forsee these tests running long. Definitely needs to be run asynchronously.  Clever test design also helps, ie combine tests whenever possible for increased efficiency.
* Would definitely try to incorporate API requests to speed up the UI tests.  (For example answering the questionnaire using API requests)
* Or develop tools in the code to make UI testing easier.  (ie complete an entire questionnaire using one endpoint)
* If running tests asynchronously, would need unique test users to avoid overlap.
* I can see these UI tests becoming long monolithic tests, instead of short and quick tests. (More suceptible to failures and  ongoing maintenance)
* Other future work would be to create functions for common reoccurring actions, for ex selecting a scan, or filling out a payment method etc. Similar to what I did for the function **loginToEzra(page: Page, email: string, password: string)**


### Test 2 - Users should not be able to look up other users questionnaire responses.

#### Reason for choosing this test:
* Short and sweet, but stable and gives a clear signal, love these kind of tests.
* Wanted to show how tests can incorporate API requests in UI tests to increase the speed and make tests more robust.


#### Trade-offs and Assumptions
* I would typically veer away from UI tests and load up on API and Unit tests.  (Automation Pyramid).
* In cases where that is unavoidable, I'd try to minimize the actual UI tests, either by incorporating API into the tests, OR
* Choosing just a very small subset of happy cases, since they are costly to maintain.
* There are now AI frameworks with self-healing capability, which I've briefly looked into.
* In Test 2, I optimized the code by reusing the main code/test block. The advantage is that code is reused.  One disadvantage of this approach is the test report would lump them as one test.


