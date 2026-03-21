# Ezra/Function Health - QA Take-Home Assessment

These are my Playwright tests for the take-home exercise for Ezra.

## Running the Playwright Tests
1. Go to the ezra folder.
2. Pre-requisite: Node is alreaedy installed. (^20.10.4, I used v24.14.0)
3. Run the following commands:
```sh
	# Install playwright pacakges
	npm install

	# Install playwright browsers
	npx playwright install

	#Runs the tests, headed and in debug mode
	DEBUG=pw:api npx playwright test e2e-test --project chromium --headed

	# To show the report
	npx playwright show-report
```
3. To run the tests individually:
```sh
	# To run test1 only
	DEBUG=pw:api npx playwright test e2e-test1 --project chromium --headed

	# To run test2 only
	DEBUG=pw:api npx playwright test e2e-test2 --project chromium --headed
```
## The Tests

### Test 1 - Existing users should be able to book new scans and persist their questionnaire state.

#### Reason for choosing this test:
* This part of the highest priority test I listed in the list of [15 test cases](https://docs.google.com/spreadsheets/d/1DJhFSZQFtbT3dgBRuZoKvrBTykFZE35XqL1po4j7M4E/edit?usp=sharing).
* Focuses on specific subsets of the scenarios outlined in top test. (Row2 of the [google sheets]((https://docs.google.com/spreadsheets/d/1DJhFSZQFtbT3dgBRuZoKvrBTykFZE35XqL1po4j7M4E/edit?usp=sharing))).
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


### Test 2 - Users should not be able to look up other users questionnaire responses.

#### Reason for choosing this test:
* Short and sweet, but stable and gives a clear signal, love these kind of tests.
* Wanted to show how users can incorporate API requests in UI tests to increase the speed and make tests more durable.


#### Trade-offs and Assumptions
* I would typically veer away from UI tests and load up more on API and Unit tests.  (Automation Pyramid).
* In cases where that in unavoidable, I'd try to minimize the actual UI tests, either by incorporating API into the tests.
* Or choosing just a very small subset of happy cases, since they are costly to maintain.
* There are now AI frameworks with self-healing capability, but haven't looked deeply into how well they work.
* Optimized the test by reusing the main code block. The advantage is that code is reused.  The disadvantage is test report would show as one test.


